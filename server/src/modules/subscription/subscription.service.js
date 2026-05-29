const { randomUUID } = require('crypto');
const { findPlan, listPlans, listSubscriptions, saveSubscription } = require('./subscription.repository');

const getPlans = () => listPlans();

const subscribe = ({ userId, planId }) => {
  const plan = findPlan(planId);
  if (!plan) {
    const error = new Error('Plan tidak ditemukan');
    error.status = 404;
    throw error;
  }

  const subscription = {
    id: randomUUID(),
    userId,
    planId: plan.id,
    price: plan.price,
    currency: plan.currency,
    status: 'active',
    startedAt: new Date().toISOString(),
    expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
  };
  return saveSubscription(subscription);
};

const getUserSubscriptions = (userId) => listSubscriptions(userId);

module.exports = { getPlans, subscribe, getUserSubscriptions };
