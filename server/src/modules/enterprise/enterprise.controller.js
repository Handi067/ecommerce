const enterpriseService = require('./enterprise.service');

const getSummary = (req, res) => {
  res.json(enterpriseService.getEnterpriseSummary());
};

module.exports = { getSummary };
