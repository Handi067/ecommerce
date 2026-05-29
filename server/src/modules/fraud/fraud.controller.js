const fraudService = require('./fraud.service');

const getAlerts = (req, res) => {
  res.json(fraudService.getAlerts());
};

module.exports = { getAlerts };
