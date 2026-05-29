const { products } = require('../../data/store');

const normalizeText = (value) => String(value || '').toLowerCase();

const searchProducts = ({ q, category, sort, minPrice, maxPrice }) => {
  const query = normalizeText(q);
  return products
    .filter((product) => {
      const matchesQuery =
        !query ||
        normalizeText(product.name).includes(query) ||
        normalizeText(product.tags.join(' ')).includes(query) ||
        normalizeText(product.description || '').includes(query);
      const matchesCategory = !category || category === 'all' || product.category === category;
      const matchesPrice =
        (!minPrice || product.price >= Number(minPrice)) && (!maxPrice || product.price <= Number(maxPrice));
      return matchesQuery && matchesCategory && matchesPrice;
    })
    .sort((a, b) => {
      if (sort === 'trending') return b.sold - a.sold;
      if (sort === 'rating') return b.rating - a.rating;
      if (sort === 'price-low') return a.price - b.price;
      if (sort === 'price-high') return b.price - a.price;
      return b.sold - a.sold;
    });
};

const voiceSearch = ({ transcript }) => {
  const q = normalizeText(transcript);
  return searchProducts({ q, sort: 'trending' }).slice(0, 12);
};

const imageSearch = ({ labels = [], colors = [] }) => {
  const query = normalizeText(labels.join(' '));
  return products
    .filter((product) => {
      const matchesLabel = !query || normalizeText(product.tags.join(' ')).includes(query);
      const matchesColor = !colors.length || colors.some((color) => normalizeText(product.name).includes(color));
      return matchesLabel && matchesColor;
    })
    .slice(0, 12);
};

module.exports = { searchProducts, voiceSearch, imageSearch };
