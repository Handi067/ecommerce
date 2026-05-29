const express = require('express');
const { config } = require('../../config/env');

const router = express.Router();

router.post('/rates', (req, res) => {
  const weight = Number(req.body.weight || 1000);
  const base = Math.ceil(weight / 1000) * 9000;

  res.json({
    mode: config.rajaOngkirKey ? 'rajaongkir-adapter-ready' : 'mock',
    origin: req.body.origin || 'jakarta',
    destination: req.body.destination || 'bandung',
    rates: [
      { courier: 'jne', service: 'REG', etd: '2-3 hari', price: base + 9000 },
      { courier: 'sicepat', service: 'BEST', etd: '1 hari', price: base + 16000 },
      { courier: 'anteraja', service: 'ECO', etd: '3-5 hari', price: base + 5000 },
    ],
  });
});

module.exports = router;
