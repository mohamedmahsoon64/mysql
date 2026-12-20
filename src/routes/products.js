const express = require('express');
const router = express.Router();

module.exports = (db) => {
  router.post('/', async (req, res, next) => {
    try {
      const { ProductName, Price, StockQuantity, SupplierID } = req.body;
      if (Price == null || StockQuantity == null || !SupplierID) return res.status(400).json({ message: 'Price, StockQuantity and SupplierID are required' });
      const [result] = await db.execute('INSERT INTO Products (ProductName, Price, StockQuantity, SupplierID) VALUES (?, ?, ?, ?)', [ProductName ?? null, Price, StockQuantity, SupplierID]);
      const [rows] = await db.execute('SELECT * FROM Products WHERE ProductID = ?', [result.insertId]);
      res.status(201).json(rows[0]);
    } catch (e) { next(e); }
  });

  router.get('/', async (_req, res, next) => {
    try { const [rows] = await db.query('SELECT p.*, s.SupplierName FROM Products p JOIN Suppliers s ON s.SupplierID = p.SupplierID ORDER BY p.ProductID'); res.json(rows); }
    catch (e) { next(e); }
  });

  // Assignment-specific operation: update Bread's price to 25.00.
  router.patch('/by-name/bread/price', async (_req, res, next) => {
    try {
      const [r] = await db.execute("UPDATE Products SET Price = 25.00 WHERE ProductName = 'Bread'");
      if (!r.affectedRows) return res.status(404).json({ message: 'Bread product not found' });
      const [rows] = await db.query("SELECT * FROM Products WHERE ProductName = 'Bread'");
      res.json(rows);
    } catch (e) { next(e); }
  });

  // Assignment-specific operation: delete Eggs by name.
  router.delete('/by-name/eggs', async (_req, res, next) => {
    try {
      const [r] = await db.execute("DELETE FROM Products WHERE ProductName = 'Eggs'");
      if (!r.affectedRows) return res.status(404).json({ message: 'Eggs product not found' });
      res.json({ message: 'Eggs product deleted successfully' });
    } catch (e) { next(e); }
  });

  router.get('/:id', async (req, res, next) => {
    try {
      const [rows] = await db.execute('SELECT * FROM Products WHERE ProductID = ?', [req.params.id]);
      if (!rows.length) return res.status(404).json({ message: 'Product not found' });
      res.json(rows[0]);
    } catch (e) { next(e); }
  });

  router.put('/:id', async (req, res, next) => {
    try {
      const allowed = ['ProductName', 'Price', 'StockQuantity', 'SupplierID'];
      const fields = allowed.filter((key) => req.body[key] !== undefined);
      if (!fields.length) return res.status(400).json({ message: 'Provide at least one field to update' });
      const values = fields.map((key) => req.body[key]);
      const setClause = fields.map((key) => `\`${key}\` = ?`).join(', ');
      const [result] = await db.execute(`UPDATE Products SET ${setClause} WHERE ProductID = ?`, [...values, req.params.id]);
      if (!result.affectedRows) return res.status(404).json({ message: 'Product not found' });
      const [rows] = await db.execute('SELECT * FROM Products WHERE ProductID = ?', [req.params.id]);
      res.json(rows[0]);
    } catch (e) { next(e); }
  });

  router.delete('/:id', async (req, res, next) => {
    try {
      const [result] = await db.execute('DELETE FROM Products WHERE ProductID = ?', [req.params.id]);
      if (!result.affectedRows) return res.status(404).json({ message: 'Product not found' });
      res.json({ message: 'Product deleted successfully' });
    } catch (e) { next(e); }
  });
  return router;
};
