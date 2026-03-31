import mongoose from "mongoose";

export const connectDB = async () => {
  const mongoConnectionString =
    process.env.MONGODB_CONNECTION_STRING || process.env.MONGO_URI;

  if (!mongoConnectionString) {
    console.error(
      "MongoDB connection string is missing. Set MONGODB_CONNECTION_STRING or MONGO_URI in .env"
    );
    process.exit(1);
  }

  try {
    await mongoose.connect(mongoConnectionString);

    console.log("Connected to MongoDB successfully");
  } catch (error) {
    console.error("Error connecting to MongoDB:", error);
    process.exit(1); // exit with error
  }
};
