const { randomUUID } = require('crypto');
const { listCampaigns, findCampaign, createCampaign } = require('./campaign.repository');

const getCampaigns = () => listCampaigns();

const createNewCampaign = ({ name, type, budget, startAt, endAt }) => {
  const campaign = {
    id: randomUUID(),
    name,
    type,
    budget: Number(budget) || 0,
    startAt: startAt || new Date().toISOString(),
    endAt: endAt || new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
    status: 'active',
    impressions: 0,
    clicks: 0,
    revenue: 0,
    createdAt: new Date().toISOString(),
  };
  return createCampaign(campaign);
};

const getCampaignPerformance = (campaignId) => {
  const campaign = findCampaign(campaignId);
  if (!campaign) {
    const error = new Error('Campaign tidak ditemukan');
    error.status = 404;
    throw error;
  }
  return {
    ...campaign,
    ctr: campaign.impressions ? Number((campaign.clicks / campaign.impressions) * 100).toFixed(2) : '0.00',
    roi: campaign.budget ? Number((campaign.revenue / campaign.budget) * 100).toFixed(2) : '0.00',
  };
};

module.exports = { getCampaigns, createNewCampaign, getCampaignPerformance };
