import mongoose, { MongooseError } from "mongoose";
import dotenv from "dotenv";

dotenv.config();

export const dbConnection = async () => {
  try {
    const uri =
      process.env.NODE_ENV === "production"
        ? process.env.MONGODB_URI!
        : "mongodb://127.0.0.1:27017/chat";

    await mongoose.connect(uri);

    console.log("mongodb connected successfully");
  } catch (error) {
    if (error instanceof MongooseError) {
      console.log(`mongodb connection error: ${error.message}`);
    } else {
      console.log(`mongodb connection error: ${error}`);
    }
  }
};