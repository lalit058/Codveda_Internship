const express = require('express');
const mongoose = require('mongoose');
const Product = require('./productModel');

const app = express();
app.use(express.json()); // Middleware to parse JSON bodies

const cors = require('cors');
app.use(cors()); // Place this before your routes

// Connect to your local MongoDB Community Server
mongoose.connect('mongodb://localhost:27017/codveda_tasks')
    .then(() => console.log('MongoDB Connected'))
    .catch(err => console.log(err));

// --- API ROUTES ---

// 1. CREATE: Add a new product
app.post('/api/products', async (req, res) => {
    try {
        const product = new Product(req.body);
        await product.save();
        res.status(201).json(product);
    } catch (error) {
        res.status(400).json({ message: error.message }); // Proper error handling [cite: 55]
    }
});

// 2. READ: Get all products
app.get('/api/products', async (req, res) => {
    const products = await Product.find();
    res.json(products);
});

// 3. UPDATE: Update a product by ID
app.put('/api/products/:id', async (req, res) => {
    try {
        const updatedProduct = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(updatedProduct);
    } catch (error) {
        res.status(404).json({ message: "Product not found" });
    }
});

// 4. DELETE: Remove a product
app.delete('/api/products/:id', async (req, res) => {
    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: "Product deleted" });
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));