const Product = require('../models/product.model');
const geminiService = require('./gemini.service');
const storageService = require('./storage.service');
const queueService = require('./ai.queue.service');
const { createStatus } = require('./generationStatus.util');

/**
 * Handles the logic for uploading a new dress and triggering the AI Try-On
 */
exports.processNewProductTryOn = async (req, res) => {
    try {
        const { name, price, category, description } = req.body;
        const dressImageFile = req.file; // Provided by Multer middleware

        if (!dressImageFile) {
            return res.status(400).json({ success: false, message: "No dress image uploaded." });
        }

        // 1. Upload the original flat dress image to storage (Cloudinary/S3)
        const originalImageUrl = await storageService.uploadImage(dressImageFile.path);

        // 2. Create a preliminary Product record in MongoDB
        const newProduct = await Product.create({
            name,
            price,
            category,
            description,
            originalImage: originalImageUrl,
            aiPreviewImage: null, // This will be updated once AI finishes
            status: 'processing'
        });

        // 3. Add the AI task to the Queue Service
        // We use a queue so the Admin doesn't have to wait for the 5-sec AI process 
        // to get a "Success" message for the initial upload.
        queueService.addToQueue({
            productId: newProduct._id,
            dressUrl: originalImageUrl,
            category: category
        });

        // 4. Return immediate response to Admin
        return res.status(201).json({
            success: true,
            message: "Product uploaded. AI image generation started in background.",
            productId: newProduct._id,
            statusUrl: `/api/ai-tryon/status/${newProduct._id}`
        });

    } catch (error) {
        console.error("Error in ai.controller.js:", error);
        return res.status(500).json({
            success: false,
            message: "Internal Server Error during product processing."
        });
    }
};

/**
 * Allows the frontend to poll for the status of the AI generation
 */
exports.getGenerationStatus = async (req, res) => {
    try {
        const { productId } = req.params;
        const product = await Product.findById(productId).select('aiPreviewImage status');

        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }

        res.json({
            status: product.status,
            previewUrl: product.aiPreviewImage
        });
    } catch (error) {
        res.status(500).json({ message: "Error fetching status" });
    }
};