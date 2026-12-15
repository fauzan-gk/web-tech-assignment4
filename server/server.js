import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import "dotenv/config";
import productRoutes from "./routes/products.js";

const app = express();
const PORT = process.env.PORT || 5000;
const MONGO_URI =
  process.env.MONGO_URI || "mongodb://127.0.0.1:27017/product_management";

// Middleware
app.use(cors());
app.use(express.json());

// API routes
app.use("/api/products", productRoutes);

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", database: mongoose.connection.name });
});

// Unknown API route
app.use("/api", (req, res) => {
  res.status(404).json({ message: "API route not found" });
});

// Connect to MongoDB, then start the HTTP server
mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log("MongoDB connected:", mongoose.connection.name);
    app.listen(PORT, () =>
      console.log(`Server running on http://localhost:${PORT}`)
    );
  })
  .catch((err) => {
    console.error("MongoDB connection failed:", err.message);
    process.exit(1);
  });
