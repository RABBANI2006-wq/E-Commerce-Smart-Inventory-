import "dotenv/config"; import mongoose from "mongoose"; import { Product } from "./models.js"; import { SAMPLE } from "./seedData.js";
await mongoose.connect(process.env.MONGO_URI || "mongodb://127.0.0.1:27017/smartstock");
await Product.deleteMany({}); await Product.insertMany(SAMPLE);
console.log("Seeded", SAMPLE.length, "products"); process.exit(0);
