require('dotenv').config();
const { initializeDatabase } = require('./db');
const createApp = require('./app');
(async () => {
  try {
    const db = await initializeDatabase();
    const app = createApp(db);
    const port = Number(process.env.PORT || 3000);
    app.listen(port, () => console.log(`API listening on http://localhost:${port}`));
  } catch (error) {
    console.error('Failed to start API:', error);
    process.exit(1);
  }
})();
