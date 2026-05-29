const express = require('express');
const { products } = require('../../data/store');

const router = express.Router();

router.get('/recommendations', (req, res) => {
  const q = String(req.query.q || '').toLowerCase();
  const category = req.query.category;

  const recommendations = products
    .map((product) => {
      let score = product.sold * 0.4 + product.rating * 100 + product.reviewCount * 0.2;
      if (category && product.category === category) score += 300;
      if (q && product.tags.some((tag) => tag.includes(q))) score += 250;
      return { ...product, recommendationScore: Math.round(score) };
    })
    .sort((a, b) => b.recommendationScore - a.recommendationScore)
    .slice(0, 8);

  res.json({ mode: 'heuristic-ai-ready', recommendations });
});

module.exports = router;
