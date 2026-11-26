const mongoose = require('mongoose');
const noteSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  title: { type: String, trim: true, maxlength: 200, default: 'Untitled' },
  content: { type: String, default: '' },
  pinned: { type: Boolean, default: false },
  deletedAt: { type: Date, default: null }
}, { timestamps: true });
module.exports = mongoose.model('Note', noteSchema);
