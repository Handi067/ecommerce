const { listLocations, listInventory, reserveStock } = require('./warehouse.repository');

const getLocations = () => listLocations();
const getInventory = () => listInventory();
const reserve = (payload) => reserveStock(payload);

module.exports = { getLocations, getInventory, reserve };
