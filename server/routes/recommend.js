const express = require("express");
const router = express.Router();

const products = require("../data/products");

router.post("/", (req, res) => {
  const { city, interest } = req.body;

  const recommendations = products
    .map((product) => {
      let score = 0;

      // City match gets higher priority
      if (
        city &&
        product.city.toLowerCase() === city.toLowerCase()
      ) {
        score += 2;
      }

      // Interest match
      if (
        interest &&
        product.category.toLowerCase().includes(interest.toLowerCase())
      ) {
        score += 1;
      }

      return {
        ...product,
        score,
      };
    })
    // Recommend only products that match the city
    .filter((product) => product.score >= 2)
    .sort((a, b) => b.score - a.score)
    // Remove the score before sending the response
    .map(({ score, ...product }) => product);

  res.json(recommendations);
});

module.exports = router;