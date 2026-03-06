const { GoogleGenerativeAI } = require("@google/generative-ai");
const fs = require('fs');
const axios = require('axios');
const geminiConfig = require('../config/gemini.config');
const baseModelConfig = require('./baseModel.config');
const promptTemplate = require('./prompt.template');

// Initialize the Gemini API with your Key
const genAI = new GoogleGenerativeAI(geminiConfig.apiKey);

/**
 * Gemini Service
 * Handles the communication with Google Gemini for Image Editing
 */
exports.generateTryOnImage = async (dressUrl, category) => {
    try {
        // 1. Get the correct base model and mask based on product category
        const modelData = baseModelConfig.getModelByCategory(category);

        // 2. Fetch the images (Base Model, Mask, and the New Dress) 
        // Gemini needs them as base64 or Buffer for the API call
        const [baseModelImg, maskImg, dressImg] = await Promise.all([
            fetchImageAsBase64(modelData.image_url),
            fetchImageAsBase64(modelData.mask_url),
            fetchImageAsBase64(dressUrl)
        ]);

        // 3. Construct the prompt using our template
        const finalPrompt = promptTemplate.generateTryOnPrompt(category);

        // 4. Initialize the Model (using the vision/editing capable model)
        // Note: As of current versions, you'd use the 'gemini-1.5-flash' or specialized vision models
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

        // 5. Create the Payload
        // We provide the model image, the mask, and the dress as context
        const result = await model.generateContent([
            finalPrompt,
            { inlineData: { data: baseModelImg, mimeType: "image/jpeg" } },
            { inlineData: { data: maskImg, mimeType: "image/png" } },
            { inlineData: { data: dressImg, mimeType: "image/jpeg" } }
        ]);

        const response = await result.response;
        
        /** * LOGIC NOTE: Gemini returns the generated image. 
         * We then need to upload THIS generated image to your storage (Cloudinary)
         * and return the NEW URL.
         */
        const generatedImageBase64 = response.candidates[0].content.parts[0].inlineData.data;
        
        // This helper would save the AI result to your cloud storage
        const finalStoredUrl = await storageService.uploadBase64(generatedImageBase64);

        return finalStoredUrl;

    } catch (error) {
        console.error("Gemini AI Processing Error:", error);
        throw new Error("Failed to generate virtual try-on image.");
    }
};

/**
 * Helper: Downloads an image from a URL and converts to Base64
 */
async function fetchImageAsBase64(url) {
    const response = await axios.get(url, { responseType: 'arraybuffer' });
    return Buffer.from(response.data, 'binary').toString('base64');
}