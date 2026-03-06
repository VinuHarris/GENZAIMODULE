const mongoose = require('mongoose');

/**
 * Product Schema
 * This model stores the product details along with Cloudinary URLs 
 * for both the raw garment and the AI-generated try-on result.
 */
const ProductSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Product name is required'],
        trim: true,
        maxlength: [100, 'Name cannot exceed 100 characters']
    },
    price: {
        type: Number,
        required: [true, 'Please enter product price'],
        default: 0.0
    },
    description: {
        type: String,
        required: [true, 'Please enter product description'],
    },
    category: {
        type: String,
        required: [true, 'Category is required (e.g., T-Shirt, Kurti)'],
        index: true // Indexed for faster searching in the shop
    },
    // The link to the flat garment image (from Cloudinary)
    originalImage: {
        type: String,
        required: [true, 'Original garment image URL is required']
    },
    // The link to the Gemini AI-generated preview (from Cloudinary)
    aiPreviewImage: {
        type: String,
        default: null
    },
    // Tracking the AI process state
    status: {
        type: String,
        enum: {
            values: ['pending', 'processing', 'completed', 'failed'],
            message: 'Please select a valid status'
        },
        default: 'pending'
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
}, {
    // Automatically creates 'createdAt' and 'updatedAt' fields
    timestamps: true 
});

// Create an index for faster category-based lookups
ProductSchema.index({ category: 'text', name: 'text' });

module.exports = mongoose.model('Product', ProductSchema);