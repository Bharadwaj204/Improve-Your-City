const express = require('express');
const { upload, uploadImages } = require('../controllers/upload.controller');
const { protect } = require('../middleware/auth.middleware');

const router = express.Router();

router.post('/', protect, upload, uploadImages);

module.exports = router;