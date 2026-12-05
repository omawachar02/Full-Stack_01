const express = require("express");
const router = express.Router();
const products = require("../data");

let cart = []; // तात्पुरती कार्ट

// १. कार्टमधील सर्व वस्तू आणि एकूण बिल पहा
router.get("/", (req, res) => {
  const totalAmount = cart.reduce((sum, item) => sum + item.price, 0);
  res.json({
    totalItems: cart.length,
    totalAmount: `₹${totalAmount}`,
    items: cart,
  });
});

// २. कार्टमध्ये नवीन वस्तू जोडा (POST Request)
router.post("/add/:productId", (req, res) => {
  const productId = parseInt(req.params.productId);
  const product = products.find((p) => p.id === productId);

  if (!product) {
    return res.status(404).json({ message: "वस्तू सापडली नाही" });
  }

  cart.push(product);
  res.status(201).json({
    message: `${product.name} कार्टमध्ये जोडली गेली आहे!`,
    cartCount: cart.length,
  });
});

// ३. कार्टमधून वस्तू काढून टाका (DELETE Request)
router.delete("/remove/:productId", (req, res) => {
  const productId = parseInt(req.params.productId);
  cart = cart.filter((item) => item.id !== productId);
  res.json({ message: "वस्तू कार्टमधून काढली गेली आहे.", cart });
});

module.exports = router;
