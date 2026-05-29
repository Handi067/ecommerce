const { searchProducts, voiceSearch, imageSearch } = require('./search.repository');

const pageData = (items, page, limit) => {
  const pageNumber = Number(page) || 1;
  const pageLimit = Number(limit) || 12;
  const start = (pageNumber - 1) * pageLimit;
  const paged = items.slice(start, start + pageLimit);
  return {
    items: paged,
    meta: {
      page: pageNumber,
      limit: pageLimit,
      total: items.length,
      hasNextPage: start + pageLimit < items.length,
    },
  };
};

const catalogSearch = (params) => {
  const results = searchProducts(params);
  return pageData(results, params.page, params.limit);
};

const voiceSearchQuery = (transcript) => ({ query: voiceSearch({ transcript }) });
const imageSearchQuery = (payload) => ({ query: imageSearch(payload) });

module.exports = { catalogSearch, voiceSearchQuery, imageSearchQuery };
