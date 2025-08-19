import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import rateLimit from "express-rate-limit";
import { connectDB } from "./src/config/db.js";
import authRoutes from "./src/routes/auth.js";
import contentRoutes from "./src/routes/content.js";
import ratingRoutes from "./src/routes/ratings.js";
import commentRoutes from "./src/routes/comments.js";
import searchRoutes from "./src/routes/search.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

// Basic security and CORS
app.use(helmet());
app.use(cors({ origin: process.env.CORS_ORIGIN?.split(",") || "*", credentials: true }));
app.use(express.json({ limit: "1mb" }));
app.use(morgan("dev"));

const limiter = rateLimit({ windowMs: 60 * 1000, max: 120 });
app.use(limiter);

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/content", contentRoutes);
app.use("/api/ratings", ratingRoutes);
app.use("/api/comments", commentRoutes);
app.use("/api/search", searchRoutes);

app.get("/", (req, res) => res.json({ ok: true, service: "abs-backend" }));

// DB then start
connectDB().then(() => {
  app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`));
}).catch(err => {
  console.error("DB connection failed", err);
  process.exit(1);
});
