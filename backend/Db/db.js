import mongoose from "mongoose";

 const connectDB = async()=>{
 try {
   const DB_URI = process.env.MONGODB_URL;
  await mongoose.connect(DB_URI)
  console.log("mongodb connected");
  
 } catch (error) {
  console.log(error);
  process.exit(1)
  
 }

 }

 export default connectDB;