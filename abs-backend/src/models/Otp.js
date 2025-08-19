import mongoose from "mongoose";

const otpSchema = new mongoose.Schema({
  phone: { type: String, index: true },
  code: { type: String, required: true },
  expiresAt: { type: Date, index: true },
  attempts: { type: Number, default: 0 }
}, { timestamps: true });

otpSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 }); // TTL

export const Otp = mongoose.model("Otp", otpSchema);
