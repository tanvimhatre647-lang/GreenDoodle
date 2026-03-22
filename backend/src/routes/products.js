const express = require('express');
const Product = require('../models/Product');

const router = express.Router();

// Get all products
router.get('/', async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.json({ products });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Get single product
router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.json({ product });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Seed products (for initial setup)
router.post('/seed', async (req, res) => {
  try {
    const products = [
      {
        name: "Eco Stationery Bundle",
        category: "Stationery",
        price: "$32.99",
        originalPrice: "$45.00",
        image: "/assets/bundle-set.jpg",
        rating: 4.9,
        reviews: 124,
        isEcoFriendly: true,
        description: "Complete set of recycled paper notebooks, bamboo pens, and eco-friendly accessories.",
        badge: "Best Seller"
      },
      {
        name: "Sustainable Desk Decor",
        category: "Decor",
        price: "$28.50",
        image: "/assets/decor-items.jpg",
        rating: 4.8,
        reviews: 89,
        isEcoFriendly: true,
        description: "Beautiful bamboo organizers and natural planters to brighten your workspace.",
        badge: "New"
      },
      {
        name: "Recycled Paper Collection",
        category: "Stationery",
        price: "$19.99",
        image: "/assets/bundle-set.jpg",
        rating: 4.7,
        reviews: 156,
        isEcoFriendly: true,
        description: "Premium recycled paper notebooks with artistic hand-drawn covers.",
        badge: "Eco Choice"
      }
    ];

    await Product.insertMany(products);
    res.json({ message: 'Products seeded successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;