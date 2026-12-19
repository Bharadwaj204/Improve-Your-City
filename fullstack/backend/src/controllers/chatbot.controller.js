const { processQuery } = require('../services/chatbotService');

// @desc    Process chatbot query
// @route   POST /api/chatbot/query
// @access  Private
const handleQuery = async (req, res) => {
  const { query } = req.body;
  
  try {
    const response = await processQuery(query, req.user._id);
    res.json({ response });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  handleQuery
};