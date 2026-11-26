const mongoose = require('mongoose');
const fileSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', index: true, required: true },
  originalName: { type: String, required: true },
  storedName: { type: String, required: true },
  mimeType: { type: String, required: true },
  size: { type: Number, required: true },
  deletedAt: { type: Date, default: null }
}, { timestamps: true });
module.exports = mongoose.model('File', fileSchema);
