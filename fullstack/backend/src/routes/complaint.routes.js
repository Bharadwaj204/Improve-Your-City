const express = require('express');
const { 
  createComplaint,
  getComplaints,
  getComplaintById,
  updateComplaintStatus,
  getUserComplaints,
  upvoteComplaint,
  getResolvedComplaints
} = require('../controllers/complaint.controller');
const { protect } = require('../middleware/auth.middleware');
const { admin } = require('../middleware/admin.middleware');

const router = express.Router();

router.route('/')
  .post(protect, createComplaint)
  .get(protect, getComplaints);

router.route('/resolved')
  .get(getResolvedComplaints);

router.route('/:id')
  .get(protect, getComplaintById);

router.route('/:id/status')
  .patch(protect, admin, updateComplaintStatus);

router.route('/user/:userId')
  .get(protect, getUserComplaints);

router.route('/:id/upvote')
  .post(protect, upvoteComplaint);

module.exports = router;