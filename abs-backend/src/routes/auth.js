import { Router } from "express";
import { z } from "zod";
import jwt from "jsonwebtoken";
import { Otp } from "../models/Otp.js";
import { User } from "../models/User.js";
import { sendSMS } from "../utils/sms.js";

const router = Router();
const phoneSchema = z.object({ phone: z.string().min(8).max(20) });
const verifySchema = z.object({
  phone: z.string().min(8).max(20),
  code: z.string().length(6)
});

router.post("/send-otp", async (req, res) => {
  try {
    const { phone } = phoneSchema.parse(req.body);
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    const expiresAt = new Date(Date.now() + 5 * 60 * 1000);
    await Otp.create({ phone, code, expiresAt });
    await sendSMS(phone, `Your login code is ${code}`);
    res.json({ ok: true });
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

router.post("/verify-otp", async (req, res) => {
  try {
    const { phone, code } = verifySchema.parse(req.body);
    const otp = await Otp.findOne({ phone }).sort({ createdAt: -1 });
    if (!otp || otp.expiresAt < new Date() || otp.code !== code) {
      return res.status(400).json({ error: "Invalid code" });
    }
    let user = await User.findOne({ phone });
    if (!user) user = await User.create({ phone });
    const token = jwt.sign({ id: user._id, phone: user.phone }, process.env.JWT_SECRET, { expiresIn: "30d" });
    res.json({ token, user: { id: user._id, phone: user.phone } });
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

export default router;
