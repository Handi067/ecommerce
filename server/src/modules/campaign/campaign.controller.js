const campaignService = require('./campaign.service');

const listCampaigns = (req, res) => {
  res.json({ campaigns: campaignService.getCampaigns() });
};

const createCampaign = (req, res, next) => {
  try {
    const result = campaignService.createNewCampaign(req.body);
    res.status(201).json(result);
  } catch (error) {
    next(error);
  }
};

const campaignPerformance = (req, res, next) => {
  try {
    res.json(campaignService.getCampaignPerformance(req.params.id));
  } catch (error) {
    next(error);
  }
};

module.exports = { listCampaigns, createCampaign, campaignPerformance };
