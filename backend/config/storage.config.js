require('dotenv').config();
const cloudinary = require('cloudinary').v2;

const storageConfig = {
cloudName: process.env.CLOUDINARY_CLOUD_NAME,
apiKey: process.env.CLOUDINARY_API_KEY,
apiSecret: process.env.CLOUDINARY_API_SECRET
};

const requiredKeys = ['cloudName', 'apiKey', 'apiSecret'];
const missingKeys = requiredKeys.filter(key => !storageConfig[key]);

if (missingKeys.length > 0) {
console.error('CRITICAL ERROR: Missing Cloudinary keys');
}

cloudinary.config({
cloud_name: storageConfig.cloudName,
api_key: storageConfig.apiKey,
api_secret: storageConfig.apiSecret
});

module.exports = { storageConfig, cloudinary };