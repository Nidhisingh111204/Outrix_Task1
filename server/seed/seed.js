const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('../models/Product');
const connectDB = require('../config/db');

dotenv.config();
connectDB();

const seedProducts = async () => {
  try {
    await Product.deleteMany();

    const sampleProducts = [
      { name: 'iPhone 15', price: 120000, category: 'Mobile', description: 'Latest iPhone', image: 'iphone.jpg' },
      { name: 'Samsung Galaxy S23', price: 80000, category: 'Mobile', description: 'Flagship Samsung', image: 'samsung.jpg' },
      { name: 'Dell Laptop', price: 60000, category: 'Laptop', description: 'Powerful Laptop', image: 'dell.jpg' },
    ];

    await Product.insertMany(sampleProducts);
    console.log('Sample products inserted!');
    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

seedProducts();

