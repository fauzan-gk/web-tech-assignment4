import mongoose from "mongoose";
import "dotenv/config";
import Product from "./models/Product.js";

const MONGO_URI =
  process.env.MONGO_URI || "mongodb://127.0.0.1:27017/product_management";

const sampleProducts = [
  { name: "Dell Inspiron 15 Laptop", price: 185000, category: "Electronics" },
  { name: "Wireless Headphones", price: 6500, category: "Electronics" },
  { name: "Cotton Casual Shirt", price: 2200, category: "Clothing" },
  { name: "Calculus Textbook", price: 1450, category: "Books" },
];

await mongoose.connect(MONGO_URI);
await Product.deleteMany({});
const saved = await Product.insertMany(sampleProducts);
console.log(`Seeded ${saved.length} products into ${mongoose.connection.name}`);
await mongoose.disconnect();
