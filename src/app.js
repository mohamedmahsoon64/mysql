const express = require('express');
const cors = require('cors');
const products = require('./routes/products');
const suppliers = require('./routes/suppliers');
const sales = require('./routes/sales');
const reports = require('./routes/reports');
const admin = require('./routes/admin');

module.exports = (db) => {
  const app = express();
  app.use(cors());
  app.use(express.json());
  app.get('/', (_req, res) => res.json({ message: 'Retail Store API is running' }));
  app.use('/products', products(db));
  app.use('/suppliers', suppliers(db));
  app.use('/sales', sales(db));
  app.use('/reports', reports(db));
  app.use('/admin', admin(db));
  app.use((err, _req, res, _next) => {
    console.error(err);
    if (err.code === 'ER_NO_REFERENCED_ROW_2') return res.status(400).json({ message: 'Referenced record does not exist' });
    if (err.code === 'ER_ROW_IS_REFERENCED_2' || err.code === 'ER_ROW_IS_REFERENCED') return res.status(409).json({ message: 'Cannot delete this record because related records exist' });
    if (err.code === 'ER_DUP_FIELDNAME' || err.code === 'ER_CANT_DROP_FIELD_OR_KEY') return res.status(409).json({ message: err.message });
    res.status(500).json({ message: 'Internal server error', error: err.message });
  });
  return app;
};
