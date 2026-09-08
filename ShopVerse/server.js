require('dotenv').config();
const express = require('express');
const session = require('express-session');
const MongoStore = require('connect-mongo');
const path = require('path');
const connectDB = require('./server/db');

// Import routes
const authRoutes = require('./routes/authRoutes');
const productRoutes = require('./routes/productRoutes');
const cartRoutes = require('./routes/cartRoutes');
const orderRoutes = require('./routes/orderRoutes');

// Connect to MongoDB
connectDB();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Session configuration - stores cart and login info
app.use(
  session({
    secret: process.env.SESSION_SECRET || 'ecommerce_secret_key',
    resave: false,
    saveUninitialized: false,
    store: MongoStore.create({
      mongoUrl: process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/ecommerce_store',
    }),
    cookie: {
      maxAge: 1000 * 60 * 60 * 24, // 24 hours
      httpOnly: true,
    },
  })
);

// Serve static files (CSS, JS, images)
app.use(express.static(path.join(__dirname, 'public')));

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/cart', cartRoutes);
app.use('/api/orders', orderRoutes);

// Serve HTML pages from views folder
const viewsPath = path.join(__dirname, 'views');

app.get('/', (req, res) => res.sendFile(path.join(viewsPath, 'index.html')));
app.get('/login', (req, res) => res.sendFile(path.join(viewsPath, 'login.html')));
app.get('/register', (req, res) => res.sendFile(path.join(viewsPath, 'register.html')));
app.get('/products', (req, res) => res.sendFile(path.join(viewsPath, 'products.html')));
app.get('/product/:id', (req, res) => res.sendFile(path.join(viewsPath, 'product-detail.html')));
app.get('/cart', (req, res) => res.sendFile(path.join(viewsPath, 'cart.html')));
app.get('/checkout', (req, res) => res.sendFile(path.join(viewsPath, 'checkout.html')));
app.get('/orders', (req, res) => res.sendFile(path.join(viewsPath, 'orders.html')));

// 404 handler
app.use((req, res) => {
  res.status(404).sendFile(path.join(viewsPath, 'index.html'));
});

const server = app.listen(PORT, () => {
  const url = `http://localhost:${PORT}`;
  console.log(`Server running at ${url}`);
  console.log('Press Ctrl+C to stop the server');

  // Auto-open browser on Windows
  if (process.platform === 'win32') {
    require('child_process').exec(`start ${url}`);
  }
});

// Handle port already in use error
server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.error(`\nPort ${PORT} is already in use!`);
    console.error('Close the other terminal running the server, then try again.');
    console.error('Or kill the process: netstat -ano | findstr :3000\n');
  } else {
    console.error('Server error:', err.message);
  }
  process.exit(1);
});
