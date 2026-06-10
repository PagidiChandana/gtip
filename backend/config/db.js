import mongoose from "mongoose";

const connectDB = async () => {
  const uri = process.env.MONGO_URI;

  if (!uri) {
    console.error("==================================================================");
    console.error("CRITICAL ERROR: MONGO_URI environment variable is not defined!");
    console.error("Please set MONGO_URI in your Render Environment Variables.");
    console.error("==================================================================");
    // Give console/logs time to flush before exiting
    setTimeout(() => {
      process.exit(1);
    }, 1000);
    return;
  }

  if (uri.includes("127.0.0.1") || uri.includes("localhost")) {
    console.warn("==================================================================");
    console.warn("WARNING: MONGO_URI points to localhost / 127.0.0.1.");
    console.warn("This will fail on Render because there is no local MongoDB running");
    console.warn("inside the Render container. Please use a hosted MongoDB service");
    console.warn("like MongoDB Atlas and set its URI in your Render Env Variables.");
    console.warn("==================================================================");
  }

  try {
    await mongoose.connect(uri);
    console.log("MongoDB Connected successfully");
  } catch (error) {
    console.error("==================================================================");
    console.error("CRITICAL ERROR: Failed to connect to MongoDB!");
    console.error(error);
    console.error("==================================================================");
    // Give console/logs time to flush before exiting
    setTimeout(() => {
      process.exit(1);
    }, 1000);
  }
};

export default connectDB;