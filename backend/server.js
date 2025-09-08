import app from "./src/app.js";
import dotenv from 'dotenv';
import connectDB from "./Db/db.js";
dotenv.config();

const PORT = process.env.PORT || 3001

connectDB();

app.listen(PORT,()=>{
  console.log(`server is listen on port ${PORT}`);
  
})