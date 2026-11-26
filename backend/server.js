require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const apiRoutes = require('./routes');

const app = express();
const PORT = Number(process.env.PORT) || 5001;

app.use(cors({ origin: process.env.CLIENT_ORIGIN ? process.env.CLIENT_ORIGIN.split(',') : true }));
app.use(express.json({ limit: '2mb' }));
app.use(express.urlencoded({ extended: true }));
app.use('/uploads', express.static('uploads'));

app.get('/', (_req, res) => res.json({ name: 'NeoOS API', health: '/api/health' }));
app.use('/api', apiRoutes);
app.use((req, res) => res.status(404).json({ success: false, message: 'API route not found' }));
app.use((err, req, res, next) => {
  console.error(err);
  const status = err.status || 500;
  res.status(status).json({ success: false, message: err.message || 'Internal server error' });
});

connectDB().then(() => {
  app.listen(PORT, () => console.log(`NeoOS API listening at http://localhost:${PORT}`));
}).catch(err => {
  console.error('Database connection failed:', err.message);
  process.exit(1);
});
