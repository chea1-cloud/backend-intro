//why make it
//it talks to mongodb and connect to it
import mongoose from "mongoose";

// async is smt when we want some task to finish before we do smt else
const connectDB = async ()=>{
    try {
      const connectionInstance = await mongoose.connect
      (process.env.MONGODB_URI);
      console.log(`\n MongoDB connected !!!
        ${connectionInstance.connection.host}`);
    } catch (error) {
  console.log("MongoDB connection failed", error);
}
}
export default connectDB;