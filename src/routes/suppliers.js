const express = require('express');
const router = express.Router();
module.exports = (db) => {
  router.post('/', async (req, res, next) => {
    try {
      const { SupplierName, ContactNumber } = req.body;
      if (!SupplierName) return res.status(400).json({ message: 'SupplierName is required' });
      const [r] = await db.execute('INSERT INTO Suppliers (SupplierName, ContactNumber) VALUES (?, ?)', [SupplierName, ContactNumber ?? null]);
      const [rows] = await db.execute('SELECT * FROM Suppliers WHERE SupplierID = ?', [r.insertId]);
      res.status(201).json(rows[0]);
    } catch (e) { next(e); }
  });
  router.get('/', async (_req, res, next) => {
    try { const [rows] = await db.query('SELECT * FROM Suppliers ORDER BY SupplierID'); res.json(rows); } catch (e) { next(e); }
  });
  router.put('/:id', async (req, res, next) => {
    try {
      const fields = ['SupplierName', 'ContactNumber'].filter(k => req.body[k] !== undefined);
      if (!fields.length) return res.status(400).json({ message: 'Provide SupplierName or ContactNumber' });
      const set = fields.map(k => `\`${k}\` = ?`).join(', ');
      const [r] = await db.execute(`UPDATE Suppliers SET ${set} WHERE SupplierID = ?`, [...fields.map(k => req.body[k]), req.params.id]);
      if (!r.affectedRows) return res.status(404).json({ message: 'Supplier not found' });
      const [rows] = await db.execute('SELECT * FROM Suppliers WHERE SupplierID = ?', [req.params.id]);
      res.json(rows[0]);
    } catch (e) { next(e); }
  });
  router.delete('/:id', async (req, res, next) => {
    try {
      const [r] = await db.execute('DELETE FROM Suppliers WHERE SupplierID = ?', [req.params.id]);
      if (!r.affectedRows) return res.status(404).json({ message: 'Supplier not found' });
      res.json({ message: 'Supplier deleted successfully' });
    } catch (e) { next(e); }
  });
  return router;
};
