const searchService = require('./search.service');

const searchCatalog = (req, res) => {
  const payload = {
    q: req.query.q,
    category: req.query.category,
    sort: req.query.sort,
    minPrice: req.query.minPrice,
    maxPrice: req.query.maxPrice,
    page: req.query.page,
    limit: req.query.limit,
  };
  const data = searchService.catalogSearch(payload);
  res.json(data);
};

const voiceSearch = (req, res) => {
  const transcript = req.body.transcript || req.body.query || '';
  res.json(searchService.voiceSearchQuery(transcript));
};

const imageSearch = (req, res) => {
  res.json(searchService.imageSearchQuery(req.body));
};

module.exports = { searchCatalog, voiceSearch, imageSearch };
