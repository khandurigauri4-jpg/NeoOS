const multer = require('multer');
const path = require('path');
const crypto = require('crypto');
const fs = require('fs');
const uploadDir = path.join(__dirname, '..', 'uploads');
fs.mkdirSync(uploadDir, { recursive: true });
const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, uploadDir),
  filename: (_req, file, cb) => cb(null, `${crypto.randomUUID()}${path.extname(file.originalname).slice(0, 20)}`)
});
module.exports = multer({ storage, limits: { fileSize: 20 * 1024 * 1024, files: 1 } });
