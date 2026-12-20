const express = require('express');
const router = express.Router();
module.exports = (db) => {
  router.post('/', async (req, res, next) => {
    try {
      const { ProductID, QuantitySold, SaleDate } = req.body;
      if (!ProductID || !Number.isInteger(Number(QuantitySold)) || Number(QuantitySold) <= 0 || !SaleDate) return res.status(400).json({ message: 'ProductID, positive integer QuantitySold and SaleDate are required' });
      const [r] = await db.execute('INSERT INTO Sales (ProductID, QuantitySold, SaleDate) VALUES (?, ?, ?)', [ProductID, QuantitySold, SaleDate]);
      const [rows] = await db.execute('SELECT * FROM Sales WHERE SaleID = ?', [r.insertId]);
      res.status(201).json(rows[0]);
    } catch (e) { next(e); }
  });
  router.get('/', async (_req, res, next) => {
    try { const [rows] = await db.query('SELECT * FROM Sales ORDER BY SaleDate DESC, SaleID DESC'); res.json(rows); } catch (e) { next(e); }
  });
  router.get('/product/:productId', async (req, res, next) => {
    try { const [rows] = await db.execute('SELECT * FROM Sales WHERE ProductID = ? ORDER BY SaleDate DESC', [req.params.productId]); res.json(rows); } catch (e) { next(e); }
  });
  return router;
};
