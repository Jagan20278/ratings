import { Router } from "express";
import { z } from "zod";
import { Content } from "../models/Content.js";
import { admin } from "../middleware/admin.js";
import { normalize } from "../utils/normalize.js";

const router = Router();

const createSchema = z.object({
  type: z.enum(["movie", "series", "anime"]),
  title: z.string().min(1),
  year: z.number().int().min(1900).max(2100).optional(),
  languages: z.array(z.string()).default([]),
  tags: z.array(z.string()).default([]),
  description: z.string().optional(),
  posterUrl: z.string().url().optional()
});

router.post("/", admin, async (req, res) => {
  try {
    const data = createSchema.parse(req.body);
    data.normalizedTitle = normalize(data.title);
    const doc = await Content.create(data);
    res.status(201).json(doc);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

router.get("/", async (req, res) => {
  const { type, lang, tag, q, page = 1, limit = 20 } = req.query;
  const filter = {};
  if (type) filter.type = type;
  if (lang) filter.languages = { $in: [lang] };
  if (tag) filter.tags = { $in: [tag] };
  if (q) {
    const rx = new RegExp("^" + String(q).trim().toLowerCase(), "i");
    filter.$or = [
      { title: rx },
      { normalizedTitle: rx },
      { tags: { $in: [rx] } }
    ];
  }
  const skip = (Number(page) - 1) * Number(limit);
  const [items, total] = await Promise.all([
    Content.find(filter).sort({ createdAt: -1 }).skip(skip).limit(Number(limit)).lean(),
    Content.countDocuments(filter)
  ]);
  res.json({ items, total, page: Number(page), pages: Math.ceil(total / Number(limit)) });
});

router.get("/:id", async (req, res) => {
  const { Content } = await import("../models/Content.js");
  const { Rating } = await import("../models/Rating.js");
  const item = await Content.findById(req.params.id).lean();
  if (!item) return res.status(404).json({ error: "Not found" });
  const summary = await Rating.aggregate([
    { $match: { content: item._id } },
    { $group: { _id: "$content", avg: { $avg: "$value" }, count: { $sum: 1 } } }
  ]);
  res.json({ ...item, ratingSummary: summary[0] || { avg: null, count: 0 } });
});

export default router;
