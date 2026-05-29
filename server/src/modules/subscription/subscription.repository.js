const { subscriptionPlans, subscriptions, users } = require('../../data/store');

const findPlan = (planId) => subscriptionPlans.find((plan) => plan.id === planId);
const listPlans = () => subscriptionPlans;
const listSubscriptions = (userId) => subscriptions.filter((item) => item.userId === userId);
const saveSubscription = (subscription) => {
  subscriptions.push(subscription);
  return subscription;
};

module.exports = { findPlan, listPlans, listSubscriptions, saveSubscription, users };
