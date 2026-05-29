const express = require('express');
const { listCampaigns, createCampaign, campaignPerformance } = require('./campaign.controller');
const { authenticate, authorize } = require('../../middlewares/auth');

const router = express.Router();

router.get('/', authenticate, authorize('admin', 'seller'), listCampaigns);
router.post('/', authenticate, authorize('seller', 'admin'), createCampaign);
router.get('/:id/performance', authenticate, authorize('seller', 'admin'), campaignPerformance);

module.exports = router;
