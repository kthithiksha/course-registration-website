const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const connStr = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/course-registration';
    
    // Set strictQuery to prepare for Mongoose upgrades
    mongoose.set('strictQuery', false);

    const conn = await mongoose.connect(connStr, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log(`🚀 MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`❌ Database connection failure: ${error.message}`);
    // Do not crash the server in dev, but print the stack trace
    console.error(error);
  }
};

module.exports = connectDB;
