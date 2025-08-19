import mongoose from "mongoose";

const ratingSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
  content: { type: mongoose.Schema.Types.ObjectId, ref: "Content", required: true, index: true },
  value: { type: Number, min: 1, max: 10, required: true }
}, { timestamps: true });

ratingSchema.index({ user: 1, content: 1 }, { unique: true });

export const Rating = mongoose.model("Rating", ratingSchema);
