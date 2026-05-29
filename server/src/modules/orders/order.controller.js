const service = require('./order.service');

const checkout = async (req, res, next) => {
  try {
    res.status(201).json(await service.checkout(req.user?.id || 'guest', req.body));
  } catch (error) {
    next(error);
  }
};

const list = (req, res) => res.json(service.listOrders(req.user?.id || 'guest', req.user?.role || 'buyer'));
const getOrder = (req, res, next) => {
  try {
    res.json(service.getOrder(req.user?.id || 'guest', req.user?.role || 'buyer', req.params.id));
  } catch (error) {
    next(error);
  }
};

const tracking = (req, res, next) => {
  try {
    res.json(service.tracking(req.params.id));
  } catch (error) {
    next(error);
  }
};

module.exports = { checkout, list, getOrder, tracking };
