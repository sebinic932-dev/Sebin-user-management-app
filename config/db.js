/**
 * Database Connection
 *
 * This file connects our application to MongoDB using Mongoose.
 * Mongoose is an ODM (Object Data Modeling) library that makes
 * working with MongoDB easier in Node.js.
 */

const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error('MongoDB connection error:', error.message);
    process.exit(1);
  }
};

module.exports = connectDB;
