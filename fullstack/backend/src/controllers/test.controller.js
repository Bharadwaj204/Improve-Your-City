// Simple test controller to verify setup
const testConnection = (req, res) => {
  res.json({ 
    message: 'Backend API is working correctly!',
    timestamp: new Date().toISOString()
  });
};

module.exports = {
  testConnection
};