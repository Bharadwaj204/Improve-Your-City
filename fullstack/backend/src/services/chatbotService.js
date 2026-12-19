const Complaint = require('../models/Complaint');

const processQuery = async (query, userId) => {
  try {
    // Check if query is asking for complaint status
    const complaintIdMatch = query.match(/CMP-\d{4}-\d{5}/);
    
    if (complaintIdMatch) {
      const complaintId = complaintIdMatch[0];
      
      // Find complaint
      const complaint = await Complaint.findOne({ complaintId });
      
      if (!complaint) {
        return "I couldn't find a complaint with that ID. Please check the ID and try again.";
      }
      
      // Check if user has access to this complaint
      if (complaint.userId.toString() !== userId.toString() && complaint.status !== 'resolved') {
        return "You don't have permission to view this complaint.";
      }
      
      return `Complaint ${complaint.complaintId} is currently ${complaint.status}. ${complaint.statusHistory.length > 0 ? `Last update: ${complaint.statusHistory[complaint.statusHistory.length - 1].comment}` : ''}`;
    }
    
    // Handle common queries
    if (query.toLowerCase().includes('help')) {
      return "I can help you check the status of your complaints. Just provide me with the complaint ID (e.g., CMP-2025-12345).";
    }
    
    if (query.toLowerCase().includes('create') || query.toLowerCase().includes('submit')) {
      return "To create a new complaint, please go to the 'Create Complaint' page and fill out the form with details about the issue.";
    }
    
    if (query.toLowerCase().includes('view') || query.toLowerCase().includes('see')) {
      return "You can view your complaints in the 'My Complaints' section of your dashboard.";
    }
    
    return "I'm not sure how to help with that. You can ask me about the status of a specific complaint by providing its ID (e.g., CMP-2025-12345).";
  } catch (error) {
    return "Sorry, I encountered an error processing your request.";
  }
};

module.exports = {
  processQuery
};