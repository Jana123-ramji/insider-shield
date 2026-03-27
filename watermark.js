const fs = require('fs');
const path = require('path');

/**
 * Appends a watermark (user ID and timestamp) to a file before download.
 * @param {string} originalFilePath - Path to the original file
 * @param {string} userId - User ID to watermark
 * @returns {string} - Path to the watermarked temp file
 */
const applyWatermark = (originalFilePath, userId) => {
    try {
        if (!fs.existsSync(originalFilePath)) {
            // Create dummy file for demo if not exists
            fs.writeFileSync(originalFilePath, 'CONFIDENTIAL DATA: Q3 Earnings Report.\n');
        }

        const fileContent = fs.readFileSync(originalFilePath, 'utf8');
        const watermark = `\n[WATERMARK] Accessed by User: ${userId} at ${new Date().toISOString()}`;
        
        const tempFileName = `watermarked_${Date.now()}_` + path.basename(originalFilePath);
        const tempFilePath = path.join(__dirname, '..', 'temp', tempFileName);
        
        // Ensure temp dir exists
        if (!fs.existsSync(path.join(__dirname, '..', 'temp'))) {
            fs.mkdirSync(path.join(__dirname, '..', 'temp'));
        }

        fs.writeFileSync(tempFilePath, fileContent + watermark);
        return tempFilePath;
    } catch (error) {
        console.error('Error applying watermark:', error);
        return originalFilePath;
    }
};

module.exports = { applyWatermark };
