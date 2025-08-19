import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  phone: { type: String, unique: true, required: true, index: true },
  username: { type: String },
}, { timestamps: true });

export const User = mongoose.model("User", userSchema);
