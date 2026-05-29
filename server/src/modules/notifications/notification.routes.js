const express = require('express');
const { randomUUID } = require('crypto');
const { notifications } = require('../../data/store');

const router = express.Router();

router.get('/', (req, res) => {
  res.json(notifications.slice(-30).reverse());
});

router.post('/', (req, res) => {
  const notification = {
    id: randomUUID(),
    userId: req.body.userId || 'broadcast',
    title: req.body.title || 'Notifikasi',
    body: req.body.body || '',
    read: false,
    createdAt: new Date().toISOString(),
  };
  notifications.push(notification);
  res.status(201).json(notification);
});

module.exports = router;
