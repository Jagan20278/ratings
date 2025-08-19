import { Router } from "express";
import { Content } from "../models/Content.js";
import { normalize } from "../utils/normalize.js";

const router = Router();

router.get("/", async (req, res) => {
  const q = String(req.query.q || "").trim();
  if (!q) return res.json([]);
  const rx = new RegExp("^" + normalize(q), "i");
  const results = await Content.aggregate([
    { $addFields: { _nt: "$normalizedTitle" } },
    { $match: { $or: [ { title: rx }, { _nt: rx } ] } },
    { $project: { title: 1, type: 1, year: 1, posterUrl: 1 } },
    { $limit: 10 }
  ]);
  res.json(results);
});

export default router;
