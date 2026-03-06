/**
 * Base Model Configuration
 * Stores references to the static models used for AI Try-On.
 * * PRO-TIP: Use high-resolution URLs from Cloudinary/S3 
 * rather than local paths to ensure compatibility with Render.
 */

const BASE_MODELS = {
    // Default model for general apparel
    MALE_DEFAULT: {
        id: "model_m_01",
        image_url: "https://your-storage.com/assets/base-model-male.jpg",
        mask_url: "https://your-storage.com/assets/base-mask-male.png",
        pose_description: "Front-facing, standing, neutral pose",
        gender: "male"
    },
    
    FEMALE_DEFAULT: {
        id: "model_f_01",
        image_url: "https://your-storage.com/assets/base-model-female.jpg",
        mask_url: "https://your-storage.com/assets/base-mask-female.png",
        pose_description: "Front-facing, standing, neutral pose",
        gender: "female"
    }
};

/**
 * Helper to select the correct model based on category
 */
const getModelByCategory = (category) => {
    const cat = category.toLowerCase();
    
    if (cat.includes('women') || cat.includes('female') || cat.includes('kurti')) {
        return BASE_MODELS.FEMALE_DEFAULT;
    }
    
    // Default to Male if category is ambiguous
    return BASE_MODELS.MALE_DEFAULT;
};

module.exports = {
    BASE_MODELS,
    getModelByCategory
};