const express = require('express');
const { getLocations, getInventory, reserveStock } = require('./warehouse.controller');
const { authenticate, authorize } = require('../../middlewares/auth');

const router = express.Router();

router.get('/locations', authenticate, authorize('admin', 'seller'), getLocations);
router.get('/inventory', authenticate, authorize('admin', 'seller'), getInventory);
router.post('/inventory/reserve', authenticate, authorize('admin', 'seller'), reserveStock);

module.exports = router;
