// app/db/connectDb.js or li
import mongoose from "mongoose";
let isConnected = false;

const connectDB = async () => {
  if (isConnected) {
    // Prevent multiple connections in development
    console.log("Using existing MongoDB connection");
    return;
  }

  try {
    const db = await mongoose.connect('mongodb://localhost:27017/Chai', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    isConnected = true;
    console.log(`MongoDB Connected: ${db.connection.host}`);
  } catch (error) {
    console.error("MongoDB connection error:", error.message);
    throw new Error("Failed to connect to MongoDB");
  }
};

export default connectDB;
