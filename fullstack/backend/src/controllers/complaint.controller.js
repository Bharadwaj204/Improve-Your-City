const Complaint = require('../models/Complaint');
const User = require('../models/User');
const Notification = require('../models/Notification');
const generateComplaintId = require('../utils/generateComplaintId');
const { sendComplaintSubmittedEmail, sendStatusUpdateEmail } = require('../services/emailService');

// @desc    Create new complaint
// @route   POST /api/complaints
// @access  Private
const createComplaint = async (req, res) => {
  const { title, description, category, location, photos } = req.body;

  try {
    const complaintId = generateComplaintId();
    
    const complaint = await Complaint.create({
      complaintId,
      userId: req.user._id,
      title,
      description,
      category,
      location,
      photos
    });

    // Get user email
    const user = await User.findById(req.user._id);

    // Send email notification
    await sendComplaintSubmittedEmail(user.email, complaint.complaintId);

    // Create notification for user
    await Notification.create({
      userId: req.user._id,
      complaintId: complaint._id,
      type: 'complaint_submitted',
      title: 'Complaint Submitted',
      message: `Your complaint ${complaint.complaintId} has been submitted successfully`
    });

    res.status(201).json(complaint);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all complaints
// @route   GET /api/complaints
// @access  Private
const getComplaints = async (req, res) => {
  try {
    const pageSize = parseInt(req.query.pageSize) || 10;
    const page = parseInt(req.query.page) || 1;
    
    const status = req.query.status;
    const category = req.query.category;
    
    const query = {};
    
    if (status) {
      query.status = status;
    }
    
    if (category) {
      query.category = category;
    }
    
    if (req.user.role !== 'admin') {
      query.userId = req.user._id;
    }
    
    const complaints = await Complaint.find(query)
      .limit(pageSize)
      .skip(pageSize * (page - 1))
      .sort({ createdAt: -1 });
      
    const count = await Complaint.countDocuments(query);
    
    res.json({
      complaints,
      page,
      pages: Math.ceil(count / pageSize),
      total: count
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get complaint by ID
// @route   GET /api/complaints/:id
// @access  Private
const getComplaintById = async (req, res) => {
  try {
    const complaint = await Complaint.findById(req.params.id)
      .populate('userId', 'fullName email')
      .populate('upvotedBy', 'fullName');
      
    if (!complaint) {
      return res.status(404).json({ message: 'Complaint not found' });
    }
    
    // Check if user is owner or admin
    if (complaint.userId.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized' });
    }
    
    res.json(complaint);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update complaint status
// @route   PATCH /api/complaints/:id/status
// @access  Private/Admin
const updateComplaintStatus = async (req, res) => {
  const { status, comment, resolutionPhotos } = req.body;
  
  try {
    const complaint = await Complaint.findById(req.params.id).populate('userId');
    
    if (!complaint) {
      return res.status(404).json({ message: 'Complaint not found' });
    }
    
    // Save previous status
    const previousStatus = complaint.status;
    
    // Update complaint
    complaint.status = status;
    
    if (resolutionPhotos && resolutionPhotos.length > 0) {
      complaint.resolutionPhotos = resolutionPhotos;
    }
    
    // Add to status history
    complaint.statusHistory.push({
      status,
      updatedBy: req.user._id,
      comment
    });
    
    // Set resolved date if status is resolved
    if (status === 'resolved') {
      complaint.resolvedAt = Date.now();
    }
    
    const updatedComplaint = await complaint.save();
    
    // Send email notification
    await sendStatusUpdateEmail(
      complaint.userId.email, 
      complaint.complaintId, 
      status, 
      comment
    );

    // Create notification for user
    await Notification.create({
      userId: complaint.userId._id,
      complaintId: complaint._id,
      type: 'status_updated',
      title: 'Complaint Status Updated',
      message: `Your complaint ${complaint.complaintId} status has been updated to ${status}`
    });
    
    res.json(updatedComplaint);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get user complaints
// @route   GET /api/complaints/user/:userId
// @access  Private
const getUserComplaints = async (req, res) => {
  try {
    const complaints = await Complaint.find({ userId: req.params.userId })
      .sort({ createdAt: -1 });
      
    res.json(complaints);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Upvote complaint
// @route   POST /api/complaints/:id/upvote
// @access  Private
const upvoteComplaint = async (req, res) => {
  try {
    const complaint = await Complaint.findById(req.params.id);
    
    if (!complaint) {
      return res.status(404).json({ message: 'Complaint not found' });
    }
    
    // Check if user already upvoted
    if (complaint.upvotedBy.includes(req.user._id)) {
      return res.status(400).json({ message: 'Already upvoted' });
    }
    
    complaint.upvotes += 1;
    complaint.upvotedBy.push(req.user._id);
    
    const updatedComplaint = await complaint.save();
    
    res.json({
      upvotes: updatedComplaint.upvotes
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get resolved complaints for public view
// @route   GET /api/complaints/resolved
// @access  Public
const getResolvedComplaints = async (req, res) => {
  try {
    const pageSize = parseInt(req.query.pageSize) || 10;
    const page = parseInt(req.query.page) || 1;
    const category = req.query.category;
    
    const query = { status: 'resolved' };
    
    if (category) {
      query.category = category;
    }
    
    const complaints = await Complaint.find(query)
      .limit(pageSize)
      .skip(pageSize * (page - 1))
      .sort({ resolvedAt: -1 });
      
    const count = await Complaint.countDocuments(query);
    
    res.json({
      complaints,
      page,
      pages: Math.ceil(count / pageSize),
      total: count
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createComplaint,
  getComplaints,
  getComplaintById,
  updateComplaintStatus,
  getUserComplaints,
  upvoteComplaint,
  getResolvedComplaints
};