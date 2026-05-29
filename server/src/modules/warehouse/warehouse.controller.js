const warehouseService = require('./warehouse.service');

const getLocations = (req, res) => res.json({ locations: warehouseService.getLocations() });
const getInventory = (req, res) => res.json({ inventory: warehouseService.getInventory() });
const reserveStock = (req, res, next) => {
  try {
    const result = warehouseService.reserve({ productId: req.body.productId, quantity: Number(req.body.quantity) });
    res.json(result);
  } catch (error) {
    next(error);
  }
};

module.exports = { getLocations, getInventory, reserveStock };
