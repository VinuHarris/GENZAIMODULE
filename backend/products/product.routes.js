const express = require('express');
const router = express.Router();
const productController = require('./product.controller');
const upload = require('../middlewares/upload.middleware');

// POST: /api/products/add
// This uses Multer (upload.single) to grab the image before hitting the controller
router.post('/add', upload.single('image'), productController.createProduct);

// GET: /api/products
// To fetch all products for your product.html page
router.get('/', productController.getAllProducts);

module.exports = router;