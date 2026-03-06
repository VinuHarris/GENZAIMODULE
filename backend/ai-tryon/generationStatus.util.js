/**
 * Generation Status Utility
 * Standardizes the status responses for the AI Try-On process.
 */

const STATUS = {
    PENDING: 'pending',       // Initial upload successful
    PROCESSING: 'processing', // Currently being handled by Gemini
    COMPLETED: 'completed',   // Image generated and stored
    FAILED: 'failed'          // Something went wrong
};

/**
 * Formats a status response for the frontend
 * @param {string} productId - The MongoDB ID of the product
 * @param {string} currentStatus - Use the STATUS constants above
 * @param {string|null} imageUrl - The URL of the generated image (if completed)
 */
const createStatusResponse = (productId, currentStatus, imageUrl = null) => {
    return {
        productId,
        status: currentStatus,
        isReady: currentStatus === STATUS.COMPLETED,
        previewUrl: imageUrl,
        timestamp: new Date().toISOString(),
        message: getStatusMessage(currentStatus)
    };
};

/**
 * Internal helper to provide human-readable messages
 */
function getStatusMessage(status) {
    switch (status) {
        case STATUS.PENDING: return "Product added to queue.";
        case STATUS.PROCESSING: return "Chitti is stitching your dress onto the model...";
        case STATUS.COMPLETED: return "Virtual try-on image is ready!";
        case STATUS.FAILED: return "Image generation failed. Please check the dress image quality.";
        default: return "Unknown status.";
    }
}

module.exports = {
    STATUS,
    createStatusResponse
};