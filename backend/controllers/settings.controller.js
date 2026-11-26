const UserSettings = require('../models/UserSettings');
exports.get = async (req, res, next) => { try { let doc = await UserSettings.findOne({user:req.user._id}); res.json({success:true,settings:doc ? doc.settings : {}}); } catch(e){ next(e); } };
exports.save = async (req, res, next) => { try { const doc = await UserSettings.findOneAndUpdate({user:req.user._id},{$set:{settings:req.body || {}}},{new:true,upsert:true}); res.json({success:true,settings:doc.settings}); } catch(e){ next(e); } };
