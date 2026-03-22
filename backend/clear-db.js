const mongoose = require('mongoose');
require('dotenv').config();

mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    console.log('Connected to MongoDB');
    const Product = require('./src/models/Product');
    await Product.deleteMany({});
    console.log('Products cleared');
    process.exit(0);
  })
  .catch(err => {
    console.error(err);
    process.exit(1);
  });
