import mongoose from "mongoose";

const authSchema = mongoose.Schema({
  fullName: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
  },
  password: {
    type: String,
  },
}, { timestamps: true });

const Auth = mongoose.model("Auth", authSchema);

export default Auth;


