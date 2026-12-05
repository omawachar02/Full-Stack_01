const express = require("express");
const router = express.Router();
const products = require("../data");

// १. सर्व वस्तू दाखवा किंवा कॅटेगरीनुसार फिल्टर करा
// उदाहरण: http://localhost:3000/products किंवा http://localhost:3000/products?category=electronics
router.get("/", (req, res) => {
  const category = req.query.category;

  if (category) {
    const filtered = products.filter(
      (p) => p.category === category.toLowerCase(),
    );
    return res.json(filtered);
  }

  res.json(products);
});

// २. एका विशिष्ट वस्तूची माहिती (Route Parameter वापरून)
// उदाहरण: http://localhost:3000/products/2
router.get("/:id", (req, res) => {
  const productId = parseInt(req.params.id);
  const product = products.find((p) => p.id === productId);

  if (!product) {
    return res.status(404).json({ message: "ही वस्तू उपलब्ध नाही!" });
  }

  res.json(product);
});

module.exports = router;
