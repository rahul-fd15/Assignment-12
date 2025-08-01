const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config(); // for MongoDB URI

const app = express();
const PORT = 3000;

// Middleware to parse JSON
app.use(express.json());

// Middleware to log request method and URL
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

// Route GET /
app.get('/', (req, res) => {
  res.send('Inventory API is Running');
});

// Route GET /health
app.get('/health', (req, res) => {
  res.json({ status: 'Server is healthy' });
});

// const Item = require('./models/items');
const Item =require('./models/item')

// Route POST /items
app.post('/items', async (req, res) => {
  try {
    const newItem = new Item(req.body);
    const savedItem = await newItem.save();
    res.status(201).json(savedItem);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Route GET /items
app.get('/items', async (req, res) => {
  try {
    const items = await Item.find();
    res.json(items);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Middleware for 404 error
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// MongoDB connection and start server
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('Connected to MongoDB');
    app.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error('Error connecting to MongoDB:', error);
  });
