const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    console.log('MongoDB connected');

    // Seed products if none exist
    const Product = require('./models/Product');
    await Product.deleteMany({}); // Clear existing products
    console.log('Clearing old products and seeding new ones...');
      const products = [
        {
          name: "Eco Stationery Bundle",
          category: "Stationery",
          price: "₹2738",
          originalPrice: "₹3735",
          image: "https://m.media-amazon.com/images/I/812dlDRaFQL.jpg",
          rating: 4.9,
          reviews: 124,
          isEcoFriendly: true,
          description: "Complete set of recycled paper notebooks, bamboo pens, and eco-friendly accessories.",
          badge: "Best Seller"
        },
        {
          name: "Sustainable Desk Decor",
          category: "Decor",
          price: "₹2366",
          image: "https://images.openai.com/static-rsc-3/t4UTovg05kqphESdAmfw7r0u9ns5NkQFWDheTQ3c-8ypKjzJ_Mrp-cggQxv6ti0VjZhC4hwoSDKVEEuVU_rmZt7-NKwjpXX5e2gFjEQ2uVI?purpose=fullsize&v=1",
          rating: 4.8,
          reviews: 89,
          isEcoFriendly: true,
          description: "Beautiful bamboo organizers and natural planters to brighten your workspace.",
          badge: "New"
        },
        {
          name: "Recycled Paper Collection",
          category: "Stationery",
          price: "₹1660",
          image: "https://www.rescript.in/cdn/shop/files/Mood_SustainableKit_13502.jpg?v=1754046096",
          rating: 4.7,
          reviews: 156,
          isEcoFriendly: true,
          description: "Premium recycled paper notebooks with artistic hand-drawn covers.",
          badge: "Eco Choice"
        },
        {
          name: "Bamboo Pen Set",
          category: "Writing",
          price: "₹1327",
          originalPrice: "₹1826",
          image: "https://m.media-amazon.com/images/I/51IT-ZQUbwL._AC_UF1000%2C1000_QL80_.jpg",
          rating: 4.6,
          reviews: 98,
          isEcoFriendly: true,
          description: "Set of 5 eco-friendly bamboo pens with natural finishes.",
          badge: "Popular"
        },
        {
          name: "Natural Plant Pots",
          category: "Decor",
          price: "₹2074",
          image: "https://exclusivelane.com/cdn/shop/products/EL-021-081_A_6a752504-c9cb-4409-9be6-cf175b4ed743_800x.jpg?v=1740398368",
          rating: 4.8,
          reviews: 112,
          isEcoFriendly: true,
          description: "Eco-friendly plant pots made from recycled ceramic materials.",
          badge: "Trending"
        },
        {
          name: "Organic Cotton Desk Pad",
          category: "Accessories",
          price: "₹2904",
          image: "https://m.media-amazon.com/images/I/81i3keF5snL._AC_UF1000%2C1000_QL80_.jpg",
          rating: 4.7,
          reviews: 67,
          isEcoFriendly: true,
          description: "Soft organic cotton desk pad with eco-friendly design prints.",
          badge: "New"
        },
        {
          name: "Eco Notebook Set",
          category: "Stationery",
          price: "₹2240",
          image: "https://www.rescript.in/cdn/shop/files/NotebookUnruled_2.jpg?",
          rating: 4.5,
          reviews: 143,
          isEcoFriendly: true,
          description: "Collection of 3 beautiful eco-friendly notebooks made from sustainable materials.",
          badge: "Best Seller"
        },
        {
          name: "Wooden Desk Organizer",
          category: "Decor",
          price: "₹3570",
          image: "https://m.media-amazon.com/images/I/71grjI1w7wL._AC_UF1000%2C1000_QL80_.jpg",
          rating: 4.9,
          reviews: 201,
          isEcoFriendly: true,
          description: "Premium wooden desk organizer with multiple compartments.",
          badge: "Eco Choice"
        }
      ];
      await Product.insertMany(products);
      console.log('Products seeded successfully');
  })
  .catch(err => console.error('MongoDB connection error:', err));

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/products', require('./routes/products'));
app.use('/api/cart', require('./routes/cart'));

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'GreenDoodle API is running' });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});