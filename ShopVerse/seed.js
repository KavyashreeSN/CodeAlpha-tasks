require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/Product');
const connectDB = require('./server/db');

// Sample product data for the store
const sampleProducts = [
  {
    name: 'Wireless Bluetooth Headphones',
    description: 'Premium noise-cancelling headphones with 30-hour battery life. Crystal clear sound quality for music lovers.',
    price: 2499,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop',
    category: 'Electronics',
  },
  {
    name: 'Smart Watch Pro',
    description: 'Track fitness, heart rate, and receive notifications. Water-resistant with AMOLED display.',
    price: 4999,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop',
    category: 'Electronics',
  },
  {
    name: 'Classic Denim Jacket',
    description: 'Stylish blue denim jacket for all seasons. Comfortable fit with premium stitching.',
    price: 1899,
    image: 'https://images.unsplash.com/photo-1576995853123-5a10305d93fa?w=400&h=400&fit=crop',
    category: 'Fashion',
  },
  {
    name: 'Running Shoes',
    description: 'Lightweight running shoes with cushioned sole. Perfect for daily workouts and marathons.',
    price: 3299,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop',
    category: 'Fashion',
  },
  {
    name: 'Organic Green Tea',
    description: 'Premium organic green tea leaves. Rich in antioxidants with a refreshing taste.',
    price: 349,
    image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400&h=400&fit=crop',
    category: 'Groceries',
  },
  {
    name: 'Extra Virgin Olive Oil',
    description: 'Cold-pressed extra virgin olive oil imported from Italy. Perfect for cooking and salads.',
    price: 599,
    image: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=400&h=400&fit=crop',
    category: 'Groceries',
  },
  {
    name: 'Programming in Java',
    description: 'Comprehensive guide to Java programming for beginners and intermediate developers.',
    price: 450,
    image: 'https://images.unsplash.com/photo-1532012197268-da84dff1270a?w=400&h=400&fit=crop',
    category: 'Books',
  },
  {
    name: 'Data Structures & Algorithms',
    description: 'Master DSA with practical examples and interview preparation tips.',
    price: 550,
    image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&h=400&fit=crop',
    category: 'Books',
  },
  {
    name: 'Ceramic Coffee Mug Set',
    description: 'Set of 4 elegant ceramic mugs. Microwave and dishwasher safe.',
    price: 799,
    image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca71?w=400&h=400&fit=crop',
    category: 'Home',
  },
  {
    name: 'LED Desk Lamp',
    description: 'Adjustable LED desk lamp with 3 brightness levels. USB charging port included.',
    price: 1299,
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&h=400&fit=crop',
    category: 'Home',
  },
  {
    name: 'Portable Bluetooth Speaker',
    description: 'Waterproof portable speaker with 360° sound. 12-hour playtime.',
    price: 1999,
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=400&fit=crop',
    category: 'Electronics',
  },
  {
    name: 'Leather Wallet',
    description: 'Genuine leather bifold wallet with RFID blocking technology.',
    price: 899,
    image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=400&h=400&fit=crop',
    category: 'Fashion',
  },
];

const seedProducts = async () => {
  try {
    await connectDB();

    // Clear existing products and insert sample data
    await Product.deleteMany({});
    await Product.insertMany(sampleProducts);

    console.log('Sample products seeded successfully!');
    console.log(`${sampleProducts.length} products added to database.`);
    process.exit(0);
  } catch (error) {
    console.error('Error seeding products:', error.message);
    process.exit(1);
  }
};

seedProducts();
