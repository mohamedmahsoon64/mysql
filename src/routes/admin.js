const express = require('express');
const router = express.Router();
module.exports = (db) => {
  router.use((req, res, next) => {
    const key = process.env.ADMIN_API_KEY;
    if (!key || req.get('x-admin-key') !== key) return res.status(401).json({ message: 'Unauthorized: valid x-admin-key required' });
    next();
  });
  router.post('/products/add-category', async (_req, res, next) => {
    try { await db.query('ALTER TABLE Products ADD COLUMN Category VARCHAR(100) NULL'); res.json({ message: 'Category column added' }); } catch (e) { next(e); }
  });
  router.delete('/products/remove-category', async (_req, res, next) => {
    try { await db.query('ALTER TABLE Products DROP COLUMN Category'); res.json({ message: 'Category column removed' }); } catch (e) { next(e); }
  });
  router.patch('/suppliers/contact-number-type', async (_req, res, next) => {
    try { await db.query('ALTER TABLE Suppliers MODIFY COLUMN ContactNumber VARCHAR(15)'); res.json({ message: 'ContactNumber changed to VARCHAR(15)' }); } catch (e) { next(e); }
  });
  router.patch('/products/product-name-not-null', async (_req, res, next) => {
    try {
      await db.query("UPDATE Products SET ProductName = 'Unnamed Product' WHERE ProductName IS NULL");
      await db.query('ALTER TABLE Products MODIFY COLUMN ProductName VARCHAR(255) NOT NULL');
      res.json({ message: 'ProductName is now NOT NULL' });
    } catch (e) { next(e); }
  });
  return router;
};
