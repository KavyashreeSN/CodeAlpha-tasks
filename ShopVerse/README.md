# ShopVerse - E-Commerce Store

A full-stack e-commerce web application built for a college assignment using **HTML, CSS, JavaScript**, **Node.js**, **Express.js**, and **MongoDB**.

## Features

- **User Authentication** — Register, Login, Logout with bcrypt password hashing
- **Product Management** — Browse products, view details, search, filter by category
- **Shopping Cart** — Add, remove, update quantity, calculate total
- **Order Processing** — Checkout, place orders, view order history
- **Modern UI** — Responsive design, toast notifications, loading states, smooth animations

## Tech Stack

| Layer    | Technology                          |
|----------|-------------------------------------|
| Frontend | HTML, CSS, JavaScript               |
| Backend  | Node.js, Express.js                 |
| Database | MongoDB with Mongoose               |
| Auth     | express-session, bcryptjs             |

## Project Structure

```
ecommerce-store/
├── server/
│   └── db.js              # MongoDB connection
├── models/
│   ├── User.js            # User schema
│   ├── Product.js         # Product schema
│   └── Order.js           # Order schema
├── routes/
│   ├── authRoutes.js      # Auth API routes
│   ├── productRoutes.js   # Product API routes
│   ├── cartRoutes.js      # Cart API routes
│   └── orderRoutes.js     # Order API routes
├── controllers/
│   ├── authController.js
│   ├── productController.js
│   ├── cartController.js
│   └── orderController.js
├── middleware/
│   └── authMiddleware.js  # Route protection
├── public/
│   ├── css/style.css      # All styles
│   ├── js/                # Frontend JavaScript
│   └── images/            # Static images
├── views/                 # HTML pages
├── seed.js                # Sample product data
├── server.js              # Entry point
├── package.json
└── .env.example
```

## Prerequisites

Before running the project, make sure you have installed:

1. **Node.js** (v16 or higher) — [Download](https://nodejs.org/)
2. **MongoDB** (v5 or higher) — [Download](https://www.mongodb.com/try/download/community)

## Setup Instructions

### Step 1: Install Dependencies

Open a terminal in the project folder and run:

```bash
npm install
```

### Step 2: Configure Environment

Copy the example environment file and update if needed:

```bash
copy .env.example .env
```

Default values in `.env`:

```
PORT=3000
MONGODB_URI=mongodb://127.0.0.1:27017/ecommerce_store
SESSION_SECRET=your_super_secret_session_key_change_this
```

### Step 3: Start MongoDB

Make sure MongoDB is running on your machine:

```bash
# Windows (if installed as a service, it starts automatically)
# Or run manually:
mongod
```

### Step 4: Seed Sample Products

Populate the database with sample products:

```bash
npm run seed
```

This adds 12 sample products across categories: Electronics, Fashion, Groceries, Books, and Home.

### Step 5: Start the Server

```bash
npm start
```

Open your browser and visit: **http://localhost:3000**

## Usage Guide

1. **Browse Products** — Visit the home page or `/products` to see all items
2. **Search & Filter** — Use the search bar and category pills on the products page
3. **Register/Login** — Create an account or login to place orders
4. **Add to Cart** — Click "Add to Cart" on any product
5. **Checkout** — Go to cart → Proceed to Checkout → Fill shipping details → Place Order
6. **View Orders** — Check "My Orders" page for order history

## API Endpoints

| Method | Endpoint                    | Description          |
|--------|-----------------------------|----------------------|
| POST   | /api/auth/register          | Register user        |
| POST   | /api/auth/login             | Login user           |
| POST   | /api/auth/logout            | Logout user          |
| GET    | /api/auth/me                | Get current user     |
| GET    | /api/products               | Get all products     |
| GET    | /api/products/:id           | Get product by ID    |
| GET    | /api/products/categories    | Get categories       |
| GET    | /api/cart                   | Get cart             |
| POST   | /api/cart/add               | Add to cart          |
| PUT    | /api/cart/update/:productId | Update quantity      |
| DELETE | /api/cart/remove/:productId | Remove from cart     |
| POST   | /api/orders/place           | Place order (auth)   |
| GET    | /api/orders/my-orders       | Order history (auth) |

## Database Collections

### Users
- name, email, password (hashed)

### Products
- name, description, price, image, category

### Orders
- userId, products[], totalAmount, orderDate, status, shippingAddress

---

Built for **BE Computer Science** college assignment.
