import express from "express";
import Product from "../models/Product.js";

const router = express.Router();

// GET /api/products -> return every product, newest first
router.get("/", async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.status(200).json(products);
  } catch (err) {
    res.status(500).json({
      message: "Could not load products",
      error: err.message,
    });
  }
});

// POST /api/products -> validate and store a new product
router.post("/", async (req, res) => {
  try {
    const { name, price, category } = req.body;
    const product = await Product.create({ name, price, category });
    res.status(201).json(product);
  } catch (err) {
    if (err.name === "ValidationError") {
      const errors = Object.values(err.errors).map((e) => e.message);
      return res.status(400).json({ message: "Invalid product data", errors });
    }
    res.status(500).json({ message: "Could not add product", error: err.message });
  }
});

// DELETE /api/products/:id -> remove one product by its MongoDB _id
router.delete("/:id", async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.status(200).json({ message: "Product deleted", id: product._id });
  } catch (err) {
    res.status(500).json({
      message: "Could not delete product",
      error: err.message,
    });
  }
});

export default router;
