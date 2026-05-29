const service = require('./catalog.service');

const listProducts = async (req, res, next) => {
  try {
    const result = await service.listProducts(req.query);
    res.json(result);
  } catch (error) {
    next(error);
  }
};

const getProduct = async (req, res, next) => {
  try {
    const result = await service.getProduct(req.params.id);
    res.json(result);
  } catch (error) {
    next(error);
  }
};

const categories = (req, res) => res.json(service.categories);
const flashSale = async (req, res, next) => {
  try {
    const result = await service.getFlashSale();
    res.json(result);
  } catch (error) {
    next(error);
  }
};
const vouchers = (req, res) => res.json(service.vouchers);

module.exports = { categories, flashSale, getProduct, listProducts, vouchers };
