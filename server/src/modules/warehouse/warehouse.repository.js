const { warehouseLocations, warehouseInventory } = require('../../data/store');

const listLocations = () => warehouseLocations;
const listInventory = () => warehouseInventory;
const reserveStock = ({ productId, quantity }) => {
  const item = warehouseInventory.find((entry) => entry.productId === productId);
  if (!item) {
    const error = new Error('Inventory item tidak ditemukan');
    error.status = 404;
    throw error;
  }
  if (item.available < quantity) {
    const error = new Error('Stok tidak mencukupi');
    error.status = 400;
    throw error;
  }
  item.reserved += quantity;
  item.available -= quantity;
  return item;
};

module.exports = { listLocations, listInventory, reserveStock };
