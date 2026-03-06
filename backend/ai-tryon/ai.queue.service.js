const geminiService = require('./gemini.service');
const Product = require('../models/product.model');

/**
 * AI Queue Service
 * Handles background processing of image generation to prevent 
 * blocking the main API thread.
 */
class AIQueueService {
    constructor() {
        this.queue = [];
        this.isProcessing = false;
    }

    /**
     * Adds a new generation task to the queue
     * @param {Object} task - Contains productId, dressUrl, and category
     */
    async addToQueue(task) {
        this.queue.push(task);
        console.log(`[Queue] Task added for Product: ${task.productId}. Queue length: ${this.queue.length}`);
        
        // Start processing if not already running
        if (!this.isProcessing) {
            this.processNext();
        }
    }

    /**
     * The "Worker" loop that processes tasks one by one
     */
    async processNext() {
        if (this.queue.length === 0) {
            this.isProcessing = false;
            console.log("[Queue] All tasks completed.");
            return;
        }

        this.isProcessing = true;
        const currentTask = this.queue.shift();

        try {
            console.log(`[Queue] Processing AI generation for: ${currentTask.productId}`);

            // 1. Call Gemini Service to generate the "Model wearing dress" image
            const generatedImageUrl = await geminiService.generateTryOnImage(
                currentTask.dressUrl, 
                currentTask.category
            );

            // 2. Update the Product in MongoDB with the new image and 'completed' status
            await Product.findByIdAndUpdate(currentTask.productId, {
                aiPreviewImage: generatedImageUrl,
                status: 'completed'
            });

            console.log(`[Queue] Successfully updated Product: ${currentTask.productId}`);

        } catch (error) {
            console.error(`[Queue] Failed to process Product ${currentTask.productId}:`, error.message);
            
            // Update DB to reflect the failure so the frontend can show an error
            await Product.findByIdAndUpdate(currentTask.productId, {
                status: 'failed'
            });
        }

        // Move to the next item in the queue
        this.processNext();
    }
}

// Export as a Singleton so all parts of the app use the same queue
module.exports = new AIQueueService();