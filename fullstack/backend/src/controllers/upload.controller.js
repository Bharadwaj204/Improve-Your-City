const multer = require('multer');
const cloudinary = require('../config/cloudinary');
const { CloudinaryStorage } = require('multer-storage-cloudinary');

// Configure multer storage with Cloudinary
const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: 'imc_complaints',
    allowed_formats: ['jpg', 'png', 'jpeg', 'gif']
  }
});

const parser = multer({ storage: storage });

// @desc    Upload images to Cloudinary
// @route   POST /api/upload
// @access  Private
const uploadImages = async (req, res) => {
  try {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ message: 'No files uploaded' });
    }

    const images = req.files.map(file => ({
      url: file.path,
      publicId: file.filename
    }));

    res.status(201).json(images);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  upload: parser.array('images', 5), // Max 5 images
  uploadImages
};