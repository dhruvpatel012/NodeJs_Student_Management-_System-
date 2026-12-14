const mongoose = require("mongoose");

// Database connection function
const connectDB = async () => {
  try {
    // Connect Node.js with MongoDB
    const conn = await mongoose.connect(process.env.MONGO_URI);

    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.log("Database Connection Failed:", error.message);

    // Stop application if database connection fails
    process.exit(1);
  }  
};

// Export function
module.exports = connectDB;
