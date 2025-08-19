import { Router } from "express";
import { z } from "zod";
import { auth } from "../middleware/auth.js";
import { Rating } from "../models/Rating.js";

const router = Router();
const schema = z.object({
  contentId: z.string(),
  value: z.number().min(1).max(10)
});

router.post("/", auth, async (req, res) => {
  try {
    const { contentId, value } = schema.parse(req.body);
    const doc = await Rating.findOneAndUpdate(
      { user: req.user._id, content: contentId },
      { $set: { value } },
      { upsert: true, new: true }
    );
    res.status(201).json(doc);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

router.get("/:contentId/summary", async (req, res) => {
  const contentId = req.params.contentId;
  const agg = await Rating.aggregate([
    { $match: { content: new (await import("mongoose")).default.Types.ObjectId(contentId) } },
    { $group: { _id: "$content", avg: { $avg: "$value" }, count: { $sum: 1 } } }
  ]);
  res.json(agg[0] || { avg: null, count: 0 });
});

export default router;
