const cloudinary = require('cloudinary').v2;
const fs = require('fs');
const storageConfig = require('../config/storage.config');

// Configure Cloudinary with your credentials from storage.config.js
cloudinary.config({
    cloud_name: storageConfig.cloudName,
    api_key: storageConfig.apiKey,
    api_secret: storageConfig.apiSecret
});

/**
 * Storage Service
 * Handles uploading local files and Base64 strings to permanent cloud storage.
 */
class StorageService {
    
    /**
     * Uploads a file from a local path (used for Admin uploads)
     * @param {string} filePath - Path to the temp file saved by Multer
     */
    async uploadImage(filePath) {
        try {
            const result = await cloudinary.uploader.upload(filePath, {
                folder: 'tryon/products',
                use_filename: true
            });

            // Delete the temporary file from the server to save space
            if (fs.existsSync(filePath)) {
                fs.unlinkSync(filePath);
            }

            return result.secure_url;
        } catch (error) {
            console.error("Cloudinary Upload Error (File):", error);
            throw new Error("Failed to upload image to cloud storage.");
        }
    }

    /**
     * Uploads a Base64 string (used for AI-generated results)
     * @param {string} base64String - The data returned from Gemini
     */
    async uploadBase64(base64String) {
        try {
            // Prepend the data URI header if not present
            const uploadStr = `data:image/jpeg;base64,${base64String}`;
            
            const result = await cloudinary.uploader.upload(uploadStr, {
                folder: 'tryon/previews',
                format: 'jpg'
            });

            return result.secure_url;
        } catch (error) {
            console.error("Cloudinary Upload Error (Base64):", error);
            throw new Error("Failed to upload AI preview to cloud storage.");
        }
    }
}

module.exports = new StorageService();