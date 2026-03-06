/**
 * Prompt Template Utility - V2 (Enhanced Accuracy)
 * Optimized for strict garment replacement while preserving model and background integrity.
 */

const PROMPT_ENGINEER = {
    /**
     * @param {string} category - The type of clothing (e.g., 'T-Shirt', 'Kurti', 'Hoodie')
     * @returns {string} - The finalized strict instruction set for Gemini API
     */
    generateTryOnPrompt: (category) => {
        const role = `You are a professional fashion image editor specializing in precise garment replacement for e-commerce photography.`;
        
        const task = `Replace ONLY the masked garment area of the base model image with the provided ${category} reference image.`;

        const constraints = `
        STRICT REQUIREMENTS:
        - Modify pixels ONLY inside the masked region. Do NOT alter any pixels outside the masked area.
        - The model’s face, hair, body shape, skin tone, pose, proportions, and background must remain IDENTICAL to the base image.
        - Preserve the original lighting direction, shadow intensity, color grading, and exposure exactly as in the base image.
        - Do NOT smooth skin, adjust facial features, recolor background, or enhance other visual elements.
        - The ${category} must align naturally with the torso and arm positioning.
        - Ensure realistic fabric draping, folds, stretching, and gravity behavior according to the model’s posture.
        - Maintain accurate scale and perspective of the garment relative to the body.
        - Preserve all garment details including texture, stitching, logos, patterns, and color accuracy from the reference image.
        - Ensure seamless blending at the neckline and sleeve edges without visible artifacts.
        - Do NOT introduce new accessories, patterns, branding, or stylistic changes.`;

        const output = `Output a high-resolution, photorealistic image suitable for professional e-commerce display.`;

        // Concatenate all parts into a single, powerful instruction string
        return `${role}\n\n${task}\n\n${constraints}\n\n${output}`;
    }
};

module.exports = PROMPT_ENGINEER;