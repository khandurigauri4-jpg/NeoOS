const multer = require('multer');
const path = require('path');
const crypto = require('crypto');
const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, path.join(__dirname, '..', 'uploads')),
  filename: (_req, file, cb) => {
    const safeExt = path.extname(file.originalname).slice(0, 20);
    cb(null, `${crypto.randomUUID()}${safeExt}`);
  }
});
module.exports = multer({ storage, limits: { fileSize: 20 * 1024 * 1024 } });
