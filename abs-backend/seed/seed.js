import dotenv from "dotenv";
import { connectDB } from "../src/config/db.js";
import { Content } from "../src/models/Content.js";
import { normalize } from "../src/utils/normalize.js";

dotenv.config();
await connectDB();

const items = [
  { type: "anime", title: "Naruto", year: 2002, languages: ["ja","en"], tags: ["ninja","shonen"], posterUrl: "https://example.com/naruto.jpg" },
  { type: "anime", title: "Naruto: Shippuden", year: 2007, languages: ["ja","en"], tags: ["ninja","shonen"] },
  { type: "series", title: "Breaking Bad", year: 2008, languages: ["en"], tags: ["crime","drama"] },
  { type: "movie", title: "Spirited Away", year: 2001, languages: ["ja","en"], tags: ["fantasy","ghibli"] }
];

for (const i of items) {
  i.normalizedTitle = normalize(i.title);
}

await Content.deleteMany({});
await Content.insertMany(items);
console.log("Seeded content:", items.map(i => i.title));
process.exit(0);
