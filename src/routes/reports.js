const express = require('express');
const router = express.Router();
module.exports = (db) => {
  router.get('/total-quantity-sold', async (_req, res, next) => {
    try {
      const [rows] = await db.query(`SELECT p.ProductID, p.ProductName, COALESCE(SUM(s.QuantitySold), 0) AS TotalQuantitySold
        FROM Products p LEFT JOIN Sales s ON s.ProductID = p.ProductID
        GROUP BY p.ProductID, p.ProductName ORDER BY p.ProductID`);
      res.json(rows);
    } catch (e) { next(e); }
  });
  router.get('/highest-stock', async (_req, res, next) => {
    try { const [rows] = await db.query('SELECT * FROM Products ORDER BY StockQuantity DESC LIMIT 1'); res.json(rows[0] || null); } catch (e) { next(e); }
  });
  router.get('/suppliers-starting-f', async (_req, res, next) => {
    try { const [rows] = await db.query("SELECT * FROM Suppliers WHERE SupplierName LIKE 'F%'"); res.json(rows); } catch (e) { next(e); }
  });
  router.get('/never-sold', async (_req, res, next) => {
    try { const [rows] = await db.query(`SELECT p.* FROM Products p LEFT JOIN Sales s ON s.ProductID = p.ProductID WHERE s.SaleID IS NULL`); res.json(rows); } catch (e) { next(e); }
  });
  router.get('/sales-details', async (_req, res, next) => {
    try { const [rows] = await db.query(`SELECT p.ProductName, s.QuantitySold, s.SaleDate FROM Sales s INNER JOIN Products p ON p.ProductID = s.ProductID ORDER BY s.SaleDate DESC`); res.json(rows); } catch (e) { next(e); }
  });
  return router;
};
