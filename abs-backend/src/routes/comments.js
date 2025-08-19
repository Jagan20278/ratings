import { Router } from "express";
import { z } from "zod";
import { auth } from "../middleware/auth.js";
import { Comment } from "../models/Comment.js";

const router = Router();
const createSchema = z.object({
  contentId: z.string(),
  text: z.string().min(1).max(1000)
});

router.post("/", auth, async (req, res) => {
  try {
    const { contentId, text } = createSchema.parse(req.body);
    const doc = await Comment.create({ user: req.user._id, content: contentId, text });
    res.status(201).json(doc);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

router.get("/:contentId", async (req, res) => {
  const { contentId } = req.params;
  const comments = await Comment.find({ content: contentId })
    .sort({ createdAt: -1 })
    .limit(200)
    .populate("user", "phone username")
    .lean();
  res.json(comments);
});

export default router;
