const express = require('express');
const { getStats } = require('../controllers/analytics.controller');
const { protect } = require('../middleware/auth.middleware');
const { admin } = require('../middleware/admin.middleware');

const router = express.Router();

router.route('/stats')
  .get(protect, admin, getStats);

module.exports = router;