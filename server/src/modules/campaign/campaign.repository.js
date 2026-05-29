const { campaigns } = require('../../data/store');

const listCampaigns = () => campaigns;
const findCampaign = (campaignId) => campaigns.find((campaign) => campaign.id === campaignId);
const createCampaign = (campaign) => {
  campaigns.push(campaign);
  return campaign;
};

module.exports = { listCampaigns, findCampaign, createCampaign };
