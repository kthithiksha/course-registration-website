const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const registrationRoutes = require('./routes/registrationRoutes');

// Load environment variables
dotenv.config();

// Connect to MongoDB
connectDB();

const app = express();

// Configure Middleware
app.use(cors({
  origin: '*', // Allow all origins in development, customize in production
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve API Routes
app.use('/api', registrationRoutes);

// Health check and root route
app.get('/', (req, res) => {
  res.json({
    message: 'Welcome to the Course Registration API Service!',
    status: 'Operational',
    timestamp: new Date()
  });
});

// Graceful fallback for non-existing endpoints
app.use((req, res, next) => {
  res.status(404).json({
    success: false,
    message: 'API route not found. Please verify standard endpoint URLs.'
  });
});

// Global Express error handler
app.use((err, req, res, next) => {
  console.error(`💥 Internal Unhandled Exception: ${err.message}`);
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: 'An unexpected unhandled error occurred on the server.',
    error: process.env.NODE_ENV === 'development' ? err.message : {}
  });
});

// Configure listening port
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`================================================`);
  console.log(`🔥 SERVER RUNNING ON PORT: http://localhost:${PORT}`);
  console.log(`⚙️  Environment mode: ${process.env.NODE_ENV || 'development'}`);
  console.log(`================================================`);
});
