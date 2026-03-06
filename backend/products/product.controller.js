const Product = require('../models/product.model');
const aiController = require('../ai-tryon/ai.controller');

const productController = {

createProduct: async (req, res) => {
try {
const { name, price, category } = req.body;
const originalImage = req.file.path;

const newProduct = new Product({
name,
price,
category,
originalImage,
status: 'processing'
});

await newProduct.save();

aiController.generateTryOn(newProduct._id, originalImage, category);

res.status(201).json({ success: true, product: newProduct });
} catch (error) {
res.status(500).json({ success: false, message: error.message });
}
},

getAllProducts: async (req, res) => {
try {
const products = await Product.find().sort({ createdAt: -1 });
res.status(200).json(products);
} catch (error) {
res.status(500).json({ success: false, message: error.message });
}
}

};

module.exports = productController;