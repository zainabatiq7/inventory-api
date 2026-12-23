const express = require('express');

const app = express();
app.use(express.json());

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok', message: 'Inventory API is running' });
});

app.post('/stock', (req, res) => {
  const { quantity, sold } = req.body || {};

  const validQty = typeof quantity === 'number' && Number.isInteger(quantity) && quantity >= 0;
  const validSold = typeof sold === 'number' && Number.isInteger(sold) && sold >= 0;

  if (!validQty || !validSold) {
    return res.status(400).json({ error: 'quantity and sold must be non-negative integers' });
  }

  if (sold > quantity) {
    return res.status(400).json({ error: 'sold cannot exceed quantity' });
  }

  return res.status(200).json({ remainingStock: quantity - sold });
});

module.exports = app;