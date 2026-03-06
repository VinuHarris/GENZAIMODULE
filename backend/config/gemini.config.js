require('dotenv').config();

/**
 * Gemini AI Configuration
 * Centralizes the settings for the Google Generative AI SDK.
 */
const geminiConfig = {
    // Pulls the key from your .env file
    apiKey: process.env.GEMINI_API_KEY,

    // Default model to use for vision/image tasks
    modelName: "gemini-1.5-flash",

    // Safety settings to prevent the AI from generating inappropriate content
    // Useful for maintaining a clean e-commerce store
    safetySettings: [
        {
            category: "HARM_CATEGORY_HARASSMENT",
            threshold: "BLOCK_MEDIUM_AND_ABOVE",
        },
        {
            category: "HARM_CATEGORY_HATE_SPEECH",
            threshold: "BLOCK_MEDIUM_AND_ABOVE",
        }
    ],

    // Configuration for the generation behavior
    generationConfig: {
        temperature: 0.4, // Low temperature = more consistent, less "random" results
        topP: 1,
        topK: 32,
        maxOutputTokens: 4096,
    }
};

// Validation: Stop the server early if the API key is missing
if (!geminiConfig.apiKey) {
    console.error("CRITICAL ERROR: GEMINI_API_KEY is missing in .env file!");
    process.exit(1);
}

module.exports = geminiConfig;