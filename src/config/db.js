import mongoose from "mongoose";

async function connectDB() {
  await mongoose.connect(process.env.MONGO_DB_CONNECT_STRING);
}

export default connectDB;
