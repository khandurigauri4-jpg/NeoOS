exports.getProfile = (req, res) => res.json({ success: true, profile: { id: req.user._id, name: req.user.name, email: req.user.email, avatar: req.user.avatar } });
exports.updateProfile = async (req, res, next) => {
  try {
    const { name, avatar } = req.body;
    if (name !== undefined) req.user.name = String(name).trim().slice(0, 80);
    if (avatar !== undefined) req.user.avatar = String(avatar);
    await req.user.save();
    res.json({ success: true, profile: { id: req.user._id, name: req.user.name, email: req.user.email, avatar: req.user.avatar } });
  } catch (e) { next(e); }
};
