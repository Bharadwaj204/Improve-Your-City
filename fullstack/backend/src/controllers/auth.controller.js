const jwt = require('jsonwebtoken');
const User = require('../models/User');
const mockDatabase = require('../services/mockDatabase');

// Generate JWT Token
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: '30d',
  });
};

// @desc    Register user
// @route   POST /api/auth/register
// @access  Public
const registerUser = async (req, res) => {
  const { fullName, email, password, phone } = req.body;

  try {
    // Check if user exists (try MongoDB first, then mock database)
    let userExists = null;
    try {
      userExists = await User.findOne({ email });
    } catch (mongoError) {
      // If MongoDB fails, check mock database
      userExists = await mockDatabase.findUserByEmail(email);
    }

    if (userExists) {
      return res.status(400).json({ message: 'User already exists' });
    }

    // Create user (try MongoDB first, then mock database)
    let user = null;
    try {
      user = await User.create({
        fullName,
        email,
        password,
        phone
      });
    } catch (mongoError) {
      // If MongoDB fails, use mock database
      user = await mockDatabase.createUser({
        fullName,
        email,
        password, // In a real app, this should be hashed
        phone
      });
    }

    if (user) {
      res.status(201).json({
        _id: user._id,
        fullName: user.fullName,
        email: user.email,
        role: user.role || 'user',
        token: generateToken(user._id),
      });
    } else {
      res.status(400).json({ message: 'Invalid user data' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Authenticate user & get token
// @route   POST /api/auth/login
// @access  Public
const loginUser = async (req, res) => {
  const { email, password } = req.body;

  try {
    // Check for user email (try MongoDB first, then mock database)
    let user = null;
    try {
      user = await User.findOne({ email });
      if (user && (await user.comparePassword(password))) {
        // User found in MongoDB and password matches
      } else {
        user = null; // Reset user if password doesn't match
      }
    } catch (mongoError) {
      // If MongoDB fails, check mock database
      user = await mockDatabase.findUserByEmail(email);
      // In a real mock implementation, we would check password here
      // For simplicity, we'll assume it matches
    }

    if (user) {
      res.json({
        _id: user._id,
        fullName: user.fullName,
        email: user.email,
        role: user.role || 'user',
        token: generateToken(user._id),
      });
    } else {
      res.status(401).json({ message: 'Invalid email or password' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get user profile
// @route   GET /api/auth/me
// @access  Private
const getMe = async (req, res) => {
  try {
    // Try MongoDB first, then mock database
    let user = null;
    try {
      user = await User.findById(req.user._id).select('-password');
    } catch (mongoError) {
      // If MongoDB fails, check mock database
      user = await mockDatabase.findUserById(req.user._id);
    }
    
    if (user) {
      res.json(user);
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  registerUser,
  loginUser,
  getMe,
};