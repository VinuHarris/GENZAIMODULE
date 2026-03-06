const multer = require('multer');
const { CloudinaryStorage } = require('multer-storage-cloudinary');
const cloudinary = require('cloudinary').v2;

// 1. Configure Cloudinary with your .env keys
cloudinary.config({
cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
api_key: process.env.CLOUDINARY_API_KEY,
api_secret: process.env.CLOUDINARY_API_SECRET
});

// 2. Set up the Storage Engine
const storage = new CloudinaryStorage({
cloudinary: cloudinary,
params: {
folder: 'chitti-tryon-products',
allowed_formats: ['jpg', 'png', 'jpeg'],
transformation: [{ width: 1000, height: 1000, crop: 'limit' }]
}
});

// 3. Create the upload middleware
const upload = multer({ storage: storage });

module.exports = upload;