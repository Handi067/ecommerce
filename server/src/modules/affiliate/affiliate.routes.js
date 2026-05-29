const express = require('express');
const { randomUUID } = require('crypto');
const { affiliates } = require('../../data/store');

const router = express.Router();

router.post('/click', (req, res) => {
  const click = {
    id: randomUUID(),
    code: req.body.code,
    productId: req.body.productId,
    source: req.body.source || 'web',
    commissionRate: 3,
    createdAt: new Date().toISOString(),
  };
  affiliates.push(click);
  res.status(201).json(click);
});

router.get('/report/:code', (req, res) => {
  const clicks = affiliates.filter((item) => item.code === req.params.code);
  res.json({ code: req.params.code, clicks: clicks.length, estimatedCommission: clicks.length * 1500 });
});

module.exports = router;
