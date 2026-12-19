const express = require('express');
const { handleQuery } = require('../controllers/chatbot.controller');
const { protect } = require('../middleware/auth.middleware');

const router = express.Router();

router.post('/query', protect, handleQuery);

module.exports = router;