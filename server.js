const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// In-memory database (for demo - using simple JS objects)
let users = [];
let products = [
  { id: 1, name: 'Laptop', price: 999, description: 'High-performance laptop', image: 'laptop.jpg', stock: 5 },
  { id: 2, name: 'Phone', price: 599, description: 'Latest smartphone', image: 'phone.jpg', stock: 10 },
  { id: 3, name: 'Headphones', price: 199, description: 'Wireless headphones', image: 'headphones.jpg', stock: 15 },
  { id: 4, name: 'Tablet', price: 399, description: 'Portable tablet device', image: 'tablet.jpg', stock: 8 },
];
let orders = [];
let carts = {};

const bcryptjs = require('bcryptjs');
const jwt = require('jsonwebtoken');
const JWT_SECRET = 'your_jwt_secret_key_change_in_production';

// ============ AUTHENTICATION ROUTES ============

// Register User
app.post('/api/auth/register', async (req, res) => {
  const { email, password, name } = req.body;
  
  if (!email || !password || !name) {
    return res.status(400).json({ message: 'All fields are required' });
  }
  
  if (users.find(u => u.email === email)) {
    return res.status(400).json({ message: 'User already exists' });
  }
  
  const hashedPassword = await bcryptjs.hash(password, 10);
  const user = { id: users.length + 1, email, password: hashedPassword, name };
  users.push(user);
  carts[user.id] = [];
  
  res.status(201).json({ message: 'User registered successfully', userId: user.id });
});

// Login User
app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body;
  
  const user = users.find(u => u.email === email);
  if (!user) {
    return res.status(400).json({ message: 'Invalid email or password' });
  }
  
  const validPassword = await bcryptjs.compare(password, user.password);
  if (!validPassword) {
    return res.status(400).json({ message: 'Invalid email or password' });
  }
  
  const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, { expiresIn: '24h' });
  res.json({ token, userId: user.id, name: user.name, email: user.email });
});

// Verify Token Middleware
const verifyToken = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) {
    return res.status(401).json({ message: 'No token provided' });
  }
  
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.userId = decoded.id;
    next();
  } catch (error) {
    res.status(401).json({ message: 'Invalid token' });
  }
};

// ============ PRODUCT ROUTES ============

// Get all products
app.get('/api/products', (req, res) => {
  res.json(products);
});

// Get single product
app.get('/api/products/:id', (req, res) => {
  const product = products.find(p => p.id === parseInt(req.params.id));
  if (!product) {
    return res.status(404).json({ message: 'Product not found' });
  }
  res.json(product);
});

// ============ CART ROUTES ============

// Get cart
app.get('/api/cart', verifyToken, (req, res) => {
  const cart = carts[req.userId] || [];
  res.json(cart);
});

// Add to cart
app.post('/api/cart', verifyToken, (req, res) => {
  const { productId, quantity } = req.body;
  const product = products.find(p => p.id === productId);
  
  if (!product) {
    return res.status(404).json({ message: 'Product not found' });
  }
  
  if (!carts[req.userId]) {
    carts[req.userId] = [];
  }
  
  const cartItem = carts[req.userId].find(item => item.id === productId);
  if (cartItem) {
    cartItem.quantity += quantity;
  } else {
    carts[req.userId].push({ ...product, quantity });
  }
  
  res.json({ message: 'Added to cart', cart: carts[req.userId] });
});

// Remove from cart
app.delete('/api/cart/:productId', verifyToken, (req, res) => {
  const productId = parseInt(req.params.productId);
  carts[req.userId] = carts[req.userId].filter(item => item.id !== productId);
  res.json({ message: 'Removed from cart', cart: carts[req.userId] });
});

// Update cart quantity
app.put('/api/cart/:productId', verifyToken, (req, res) => {
  const { quantity } = req.body;
  const productId = parseInt(req.params.productId);
  const cartItem = carts[req.userId].find(item => item.id === productId);
  
  if (!cartItem) {
    return res.status(404).json({ message: 'Item not in cart' });
  }
  
  if (quantity <= 0) {
    carts[req.userId] = carts[req.userId].filter(item => item.id !== productId);
  } else {
    cartItem.quantity = quantity;
  }
  
  res.json({ message: 'Cart updated', cart: carts[req.userId] });
});

// ============ ORDER ROUTES ============

// Create order
app.post('/api/orders', verifyToken, (req, res) => {
  const { shippingAddress, paymentMethod } = req.body;
  const cart = carts[req.userId];
  
  if (!cart || cart.length === 0) {
    return res.status(400).json({ message: 'Cart is empty' });
  }
  
  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  
  const order = {
    id: orders.length + 1,
    userId: req.userId,
    items: cart,
    total,
    shippingAddress,
    paymentMethod,
    status: 'pending',
    createdAt: new Date()
  };
  
  orders.push(order);
  carts[req.userId] = [];
  
  res.status(201).json({ message: 'Order created successfully', order });
});

// Get user orders
app.get('/api/orders', verifyToken, (req, res) => {
  const userOrders = orders.filter(o => o.userId === req.userId);
  res.json(userOrders);
});

// ============ START SERVER ============

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
