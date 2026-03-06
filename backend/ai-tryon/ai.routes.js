const express = require('express');
const router = express.Router();
const aiController = require('./ai.controller');
const multer = require('multer');
const path = require('path');

// 1. Setup Multer for temporary local storage before uploading to Cloudinary/S3
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/'); // Ensure this folder exists or use /tmp for Render
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname));
    }
});

const upload = multer({ 
    storage: storage,
    limits: { fileSize: 5 * 1024 * 1024 } // Limit: 5MB
});

/**
 * ROUTE: POST /api/ai-tryon/upload
 * DESC: Admin uploads a new dress; triggers database entry and AI queue
 */
router.post('/upload', upload.single('dressImage'), aiController.processNewProductTryOn);

/**
 * ROUTE: GET /api/ai-tryon/status/:productId
 * DESC: Frontend polls this to see if the AI image is ready
 */
router.get('/status/:productId', aiController.getGenerationStatus);

module.exports = router;