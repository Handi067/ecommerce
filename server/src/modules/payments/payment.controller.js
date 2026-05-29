const { createPayment } = require('./payment.service');

const create = (provider) => async (req, res, next) => {
  try {
    res.status(201).json(await createPayment(provider, req.body));
  } catch (error) {
    next(error);
  }
};

module.exports = { create };
