const subscriptionService = require('./subscription.service');

const listPlans = (req, res) => {
  res.json({ plans: subscriptionService.getPlans() });
};

const subscribe = (req, res, next) => {
  try {
    const result = subscriptionService.subscribe({ userId: req.user.id, planId: req.body.planId });
    res.status(201).json(result);
  } catch (error) {
    next(error);
  }
};

const mySubscriptions = (req, res) => {
  res.json({ subscriptions: subscriptionService.getUserSubscriptions(req.user.id) });
};

module.exports = { listPlans, subscribe, mySubscriptions };
