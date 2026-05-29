const { products, categories, reviews, vouchers } = require('../../data/store');
const { ApiError } = require('../../utils/apiError');
const db = require('../../utils/db');
const cache = require('../../utils/cache');

const enrichProduct = (product) => ({
  ...product,
  salePrice: product.price,
  sellerName: product.sellerName || 'Seller Nusantara',
  freeShipping: product.price >= 50000,
  cashback: Math.floor(product.price * 0.01),
  trendingScore: product.sold * 0.55 + product.rating * 100 + product.reviewCount * 0.15,
});

const normalizeProductRow = (row) => ({
  id: row.id,
  sellerId: row.sellerid || row.sellerId,
  name: row.name,
  slug: row.slug,
  description: row.description,
  price: row.price,
  oldPrice: row.old_price || row.oldPrice,
  stock: row.stock,
  sold: row.sold,
  rating: Number(row.rating) || 0,
  reviewCount: row.review_count || row.reviewCount || 0,
  discount: row.discount,
  badge: row.badge,
  location: row.location,
  tags: row.tags || [],
  createdAt: row.created_at || row.createdAt,
  sellerName: row.sellername || row.sellerName,
});

const buildSearchFilter = (keyword, category, minPrice, maxPrice) => {
  const filters = [];
  const params = [];

  if (keyword) {
    filters.push(`(search_vector @@ plainto_tsquery('simple', $${params.length + 1}) OR lower(name) LIKE $${params.length + 1})`);
    params.push(`%${keyword.toLowerCase()}%`);
  }

  if (category && category !== 'all') {
    filters.push(`category_id = $${params.length + 1}`);
    params.push(category);
  }

  if (minPrice) {
    filters.push(`price >= $${params.length + 1}`);
    params.push(Number(minPrice));
  }

  if (maxPrice) {
    filters.push(`price <= $${params.length + 1}`);
    params.push(Number(maxPrice));
  }

  return { filters, params };
};

const listProducts = async ({ q = '', category = 'all', sort = 'popular', page = 1, limit = 12, minPrice, maxPrice }) => {
  const keyword = String(q).trim().toLowerCase();
  const currentPage = Math.max(1, Number(page));
  const pageSize = Math.min(50, Math.max(1, Number(limit)));

  const cacheKey = `products:${keyword}:${category}:${sort}:${currentPage}:${pageSize}`;
  const cachedData = await cache.get(cacheKey);
  if (cachedData) return JSON.parse(cachedData);

  let output;

  if (db.isAvailable()) {
    const { filters, params } = buildSearchFilter(keyword, category, minPrice, maxPrice);
    const whereClause = filters.length ? `WHERE ${filters.join(' AND ')}` : '';

    const orderClauses = {
      popular: 'ORDER BY sold DESC',
      newest: 'ORDER BY created_at DESC',
      rating: 'ORDER BY rating DESC',
      'price-low': 'ORDER BY price ASC',
      'price-high': 'ORDER BY price DESC',
      trending: 'ORDER BY (sold * 0.55 + rating * 100 + review_count * 0.15) DESC',
    };

    const query = `SELECT p.id, p.seller_id, p.name, p.slug, p.description, p.price, p.old_price, p.stock, p.sold, p.rating, p.review_count, p.discount, p.badge, p.location, p.tags, p.created_at, u.name AS seller_name FROM products p LEFT JOIN users u ON p.seller_id = u.id ${whereClause} ${orderClauses[sort] || orderClauses.popular} LIMIT $ OFFSET $`;
    const countQuery = `SELECT COUNT(*) FROM products p ${whereClause}`;
    const countResult = await db.query(countQuery, params);
    const total = Number(countResult.rows[0].count || 0);
    const result = await db.query(query, [...params, pageSize, (currentPage - 1) * pageSize]);

    output = {
      items: result.rows.map((row) => enrichProduct(normalizeProductRow(row))),
      meta: {
        page: currentPage,
        limit: pageSize,
        total,
        totalPages: Math.ceil(total / pageSize),
        hasNextPage: currentPage * pageSize < total,
      },
    };
  } else {
    const result = products.filter((product) => {
      const searchText = [product.name, product.category, product.location, product.badge, ...product.tags].join(' ').toLowerCase();
      const categoryMatch = category === 'all' || product.category === category;
      const keywordMatch = !keyword || searchText.includes(keyword);
      const minMatch = !minPrice || product.price >= Number(minPrice);
      const maxMatch = !maxPrice || product.price <= Number(maxPrice);
      return categoryMatch && keywordMatch && minMatch && maxMatch;
    });

    const sorters = {
      popular: (a, b) => b.sold - a.sold,
      newest: (a, b) => new Date(b.createdAt) - new Date(a.createdAt),
      rating: (a, b) => b.rating - a.rating,
      'price-low': (a, b) => a.price - b.price,
      'price-high': (a, b) => b.price - a.price,
      trending: (a, b) => enrichProduct(b).trendingScore - enrichProduct(a).trendingScore,
    };

    const sorted = result.sort(sorters[sort] || sorters.popular);
    const total = sorted.length;
    const items = sorted.slice((currentPage - 1) * pageSize, currentPage * pageSize).map(enrichProduct);

    output = {
      items,
      meta: {
        page: currentPage,
        limit: pageSize,
        total,
        totalPages: Math.ceil(total / pageSize),
        hasNextPage: currentPage * pageSize < total,
      },
    };
  }

  await cache.set(cacheKey, JSON.stringify(output), 300);
  return output;
};

const getProduct = async (idOrSlug) => {
  if (db.isAvailable()) {
    const query = `SELECT p.id, p.seller_id, p.name, p.slug, p.description, p.price, p.old_price, p.stock, p.sold, p.rating, p.review_count, p.discount, p.badge, p.location, p.tags, p.created_at, u.name AS seller_name FROM products p LEFT JOIN users u ON p.seller_id = u.id WHERE p.id::text = $1 OR p.slug = $1 LIMIT 1`;
    const result = await db.query(query, [idOrSlug]);
    const row = result.rows[0];

    if (!row) {
      throw new ApiError(404, 'Produk tidak ditemukan');
    }

    const product = normalizeProductRow(row);
    const reviewRows = await db.query('SELECT id, product_id, user_id, rating, comment, created_at FROM reviews WHERE product_id = $1 ORDER BY created_at DESC', [row.id]);

    return {
      ...enrichProduct(product),
      reviews: reviewRows.rows.map((review) => ({
        id: review.id,
        productId: review.product_id,
        userId: review.user_id,
        rating: review.rating,
        comment: review.comment,
        createdAt: review.created_at,
      })),
    };
  }

  const product = products.find((item) => item.id === Number(idOrSlug) || item.slug === idOrSlug);

  if (!product) {
    throw new ApiError(404, 'Produk tidak ditemukan');
  }

  return {
    ...enrichProduct(product),
    reviews: reviews.filter((review) => review.productId === product.id),
  };
};

const getFlashSale = async () => {
  if (db.isAvailable()) {
    const query = `SELECT p.id, p.seller_id, p.name, p.slug, p.description, p.price, p.old_price, p.stock, p.sold, p.rating, p.review_count, p.discount, p.badge, p.location, p.tags, p.created_at, u.name AS seller_name FROM products p LEFT JOIN users u ON p.seller_id = u.id WHERE p.discount >= 35 ORDER BY p.discount DESC LIMIT 8`;
    const result = await db.query(query);
    return result.rows.map((row) => enrichProduct(normalizeProductRow(row)));
  }

  return products
    .filter((product) => product.discount >= 35)
    .sort((a, b) => b.discount - a.discount)
    .slice(0, 8)
    .map(enrichProduct);
};

module.exports = { categories, getFlashSale, getProduct, listProducts, vouchers };