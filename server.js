import "dotenv/config"; import express from "express"; import cors from "cors"; import mongoose from "mongoose";
import { Product, Order } from "./models.js"; import { SAMPLE } from "./seedData.js";
const app = express(); app.use(cors()); app.use(express.json());

app.get("/api/products", async (_, res) => res.json(await Product.find().sort("name")));

// Checkout: atomic stock decrement, rolls back if any item is out of stock
app.post("/api/orders", async (req, res) => {
  const done = [];
  try {
    let total = 0; const items = [];
    for (const { id, qty } of req.body.items) {
      const p = await Product.findOneAndUpdate({ _id: id, stock: { $gte: qty } }, { $inc: { stock: -qty } }, { new: true });
      if (!p) throw new Error("Insufficient stock for one of the items");
      done.push({ id, qty }); total += p.price * qty;
      items.push({ product: p._id, name: p.name, qty, price: p.price });
    }
    res.json(await Order.create({ items, total }));
  } catch (e) {
    for (const d of done) await Product.findByIdAndUpdate(d.id, { $inc: { stock: d.qty } });
    res.status(409).json({ error: e.message });
  }
});

// Smart inventory: days-of-stock forecast + reorder suggestion
const insight = (p) => {
  const daysLeft = +(p.stock / Math.max(p.dailySales, 0.1)).toFixed(1);
  const status = p.stock <= p.reorderLevel / 2 ? "critical" : p.stock <= p.reorderLevel ? "low" : "healthy";
  return { id: p._id, name: p.name, stock: p.stock, daysLeft, status, suggestReorder: status === "healthy" ? 0 : Math.ceil(p.dailySales * 14 - p.stock) };
};
app.get("/api/insights", async (_, res) => res.json((await Product.find()).map(insight)));

// Chatbot: intent matching grounded in live inventory data
app.post("/api/chat", async (req, res) => {
  const q = (req.body.message || "").toLowerCase(); const qw = q.split(/[^a-z0-9]+/).map((w) => w.replace(/s$/, "")); const all = await Product.find();
  const hit = all.find((p) => p.name.toLowerCase().split(/[^a-z0-9]+/).some((w) => w.length > 3 && qw.includes(w.replace(/s$/, ""))));
  let reply = "I can check stock, prices, low-stock alerts or suggest something. Try “what’s running low?”";
  if (/low|running out|reorder|alert/.test(q)) {
    const low = all.map(insight).filter((i) => i.status !== "healthy");
    reply = low.length ? "Needs attention: " + low.map((i) => `${i.name} (${i.stock} left, ~${i.daysLeft} days)`).join("; ") : "All stock levels are healthy.";
  } else if (hit && /price|cost|how much/.test(q)) reply = `${hit.name} costs $${hit.price.toFixed(2)}.`;
  else if (hit) reply = hit.stock > 0 ? `${hit.name}: ${hit.stock} in stock at $${hit.price.toFixed(2)}.` : `${hit.name} is out of stock.`;
  else if (/recommend|suggest|popular|best|top/.test(q)) { const t = [...all].sort((a, b) => b.dailySales - a.dailySales)[0]; reply = `Top seller right now: ${t.emoji} ${t.name}.`; }
  else if (/\b(hi|hello|hey)\b/.test(q)) reply = "Hi! I’m StockBot. Ask me about stock, prices or what’s running low.";
  res.json({ reply });
});

const URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/smartstock";
mongoose.connect(URI, { serverSelectionTimeoutMS: 5000 })
  .then(async () => { if ((await Product.countDocuments()) === 0) { await Product.insertMany(SAMPLE); console.log("Empty database: loaded sample products"); } })
  .then(() => app.listen(process.env.PORT || 5000, () => console.log("API running on port " + (process.env.PORT || 5000))))
  .catch((e) => { console.error("MongoDB connection failed:", e.message, "\nStart MongoDB or set MONGO_URI (e.g. a MongoDB Atlas string) in server/.env"); process.exit(1); });
