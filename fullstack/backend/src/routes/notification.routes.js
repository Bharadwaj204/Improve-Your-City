const express = require('express');
const { getNotifications, markAsRead, getUnreadCount } = require('../controllers/notification.controller');
const { protect } = require('../middleware/auth.middleware');

const router = express.Router();

router.route('/')
  .get(protect, getNotifications);

router.route('/unread')
  .get(protect, getUnreadCount);

router.route('/:id/read')
  .patch(protect, markAsRead);

module.exports = router;