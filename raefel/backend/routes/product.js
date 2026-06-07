import express from "express";
import Product from "../models/Product.js";
const router = express.Router();

router.get("/", async (req, res) => {
  const produtos = await Product.find();
  res.json(produtos);
});

export default router;
