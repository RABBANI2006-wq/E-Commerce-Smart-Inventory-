import mongoose from "mongoose";
const productSchema = new mongoose.Schema({
  name: String, category: String, price: Number, emoji: String,
  stock: { type: Number, default: 0 },
  reorderLevel: { type: Number, default: 10 },   // alert threshold
  dailySales: { type: Number, default: 3 },      // used for days-of-stock forecast
});
const orderSchema = new mongoose.Schema({
  items: [{ product: mongoose.Schema.Types.ObjectId, name: String, qty: Number, price: Number }],
  total: Number, createdAt: { type: Date, default: Date.now },
});
export const Product = mongoose.model("Product", productSchema);
export const Order = mongoose.model("Order", orderSchema);
