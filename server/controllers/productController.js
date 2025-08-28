const Product = require('../models/Product');

// GET all products
const getProducts = async (req, res) => {
  try {
    const { search, category, sort } = req.query;

    let query = {};

    if (search) {
      query.name = { $regex: search, $options: 'i' }; // case-insensitive search
    }

    if (category) {
      query.category = category;
    }

    let products = Product.find(query);

    if (sort === 'lowtohigh') {
      products = products.sort({ price: 1 });
    } else if (sort === 'hightolow') {
      products = products.sort({ price: -1 });
    }

    const result = await products;
    res.json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getProducts };
