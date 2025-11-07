
import express from "express";
import { products } from "../data/products.js";

const router = express.Router();


let cart = [];


router.get("/", (req, res) => {
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  res.json({ cart, total });
});


router.post("/", (req, res) => {
  const { productId, qty } = req.body;

  const product = products.find((p) => p.id === productId);
  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  const existingItem = cart.find((item) => item.id === productId);
  if (existingItem) {
    existingItem.qty += qty;
  } else {
    cart.push({ ...product, qty });
  }

  res.json({ message: "Item added to cart", cart });
});


router.delete("/:id", (req, res) => {
  const id = parseInt(req.params.id);
  cart = cart.filter((item) => item.id !== id);
  res.json({ message: "Item removed from cart", cart });
});


router.post("/checkout", (req, res) => {
  const { cartItems } = req.body;

  const total = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);
  const receipt = {
    total,
    timestamp: new Date().toISOString(),
  };

  cart = [];

  res.json({
    message: "Checkout successful",
    receipt,
  });
});

export default router;
