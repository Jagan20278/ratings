import mongoose from "mongoose";

const commentSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
  content: { type: mongoose.Schema.Types.ObjectId, ref: "Content", required: true, index: true },
  text: { type: String, required: true, maxlength: 1000 }
}, { timestamps: true });

export const Comment = mongoose.model("Comment", commentSchema);
