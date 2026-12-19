const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./src/config/database');

// Load env vars
dotenv.config();

// Connect to database
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Routes
app.use('/api/auth', require('./src/routes/auth.routes'));
app.use('/api/complaints', require('./src/routes/complaint.routes'));
app.use('/api/upload', require('./src/routes/upload.routes'));
app.use('/api/notifications', require('./src/routes/notification.routes'));
app.use('/api/analytics', require('./src/routes/analytics.routes'));
app.use('/api/chatbot', require('./src/routes/chatbot.routes'));
app.use('/api', require('./src/routes/test.routes'));

app.get('/', (req, res) => {
  res.json({ message: 'Improve My City API Running' });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Something went wrong!' });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});