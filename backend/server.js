require('dotenv').config();
const path = require('path');
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const apiRoutes = require('./routes');

const app = express();
const PORT = Number(process.env.PORT) || 5001;
const allowedOrigins = (process.env.CLIENT_ORIGIN || '').split(',').map(s => s.trim()).filter(Boolean);
app.use(cors({ origin: allowedOrigins.length ? allowedOrigins : true }));
app.use(express.json({ limit: '2mb' }));
app.use(express.urlencoded({ extended: true }));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
app.get('/', (_req, res) => res.json({ name: 'NeoOS API', health: '/api/health' }));
app.use('/api', apiRoutes);
app.use((req, res) => res.status(404).json({ success: false, message: 'API route not found' }));
app.use((err, req, res, next) => {
  if (res.headersSent) return next(err);
  console.error('[NeoOS API]', err.message || err);
  const status = err.status || (err.name === 'ValidationError' ? 400 : err.code === 'LIMIT_FILE_SIZE' ? 413 : err.code === 'LIMIT_FILE_COUNT' ? 400 : 500);
  res.status(status).json({ success: false, message: status >= 500 ? 'Server error. Check backend terminal.' : status === 413 ? 'File is too large. Maximum upload size is 20 MB.' : err.message || 'Request failed' });
});

async function start() {
  if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 24) {
    console.error('JWT_SECRET missing or too short. Set a long secret in backend/.env');
    process.exit(1);
  }
  await connectDB();
  const server = app.listen(PORT, () => console.log(`NeoOS API listening at http://localhost:${PORT}`));
  server.on('error', err => {
    if (err.code === 'EADDRINUSE') console.error(`Port ${PORT} is already in use. NeoOS backend may already be running; do not start a second copy.`);
    else console.error('Server startup error:', err.message);
    process.exitCode = 1;
  });
}
start().catch(err => { console.error('NeoOS startup failed:', err.message); process.exit(1); });
module.exports = app;
