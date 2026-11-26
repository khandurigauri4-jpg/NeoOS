const Note = require('../models/Note');
const File = require('../models/File');
exports.search = async (req, res, next) => {
  try {
    const q = String(req.query.q || '').trim();
    if (!q) return res.json({success:true,notes:[],files:[]});
    const regex = new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
    const [notes,files] = await Promise.all([
      Note.find({user:req.user._id,deletedAt:null,$or:[{title:regex},{content:regex}]}).limit(50),
      File.find({user:req.user._id,deletedAt:null,originalName:regex}).limit(50)
    ]);
    res.json({success:true,notes,files});
  } catch(e){ next(e); }
};
