const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    console.log('Attempting to connect to MongoDB with URI:', process.env.MONGODB_URI);
    
    if (!process.env.MONGODB_URI) {
      throw new Error('MONGODB_URI is not defined in environment variables');
    }
    
    // Try to connect but don't block the server startup
    mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    })
    .then(() => {
      console.log(`MongoDB Connected: ${mongoose.connection.host}`);
    })
    .catch((error) => {
      console.error(`MongoDB Connection Error: ${error.message}`);
      console.log('Server will continue running without database connection');
    });
  } catch (error) {
    console.error(`Error: ${error.message}`);
    console.log('Server will continue running without database connection');
  }
};

module.exports = connectDB;