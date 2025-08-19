import mongoose from "mongoose";

const contentSchema = new mongoose.Schema({
  type: { type: String, enum: ["movie", "series", "anime"], required: true, index: true },
  title: { type: String, required: true, index: true },
  normalizedTitle: { type: String, index: true },
  year: Number,
  languages: [{ type: String, index: true }],
  tags: [{ type: String, index: true }],
  description: String,
  posterUrl: String
}, { timestamps: true });

contentSchema.index({ title: "text", tags: "text" });

export const Content = mongoose.model("Content", contentSchema);
