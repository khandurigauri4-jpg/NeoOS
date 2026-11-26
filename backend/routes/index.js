const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const upload = require('../middleware/upload');
const authController = require('../controllers/auth.controller');
const profile = require('../controllers/profile.controller');
const notes = require('../controllers/notes.controller');
const settings = require('../controllers/settings.controller');
const files = require('../controllers/files.controller');
const search = require('../controllers/search.controller');

router.get('/health', (_req,res)=>res.json({success:true,message:'NeoOS backend is running!',service:'NeoOS API',status:'healthy'}));
router.post('/auth/signup', authController.signup);
router.post('/auth/login', authController.login);
router.get('/auth/me', auth, authController.me);

router.get('/profile', auth, profile.getProfile);
router.put('/profile', auth, profile.updateProfile);

router.get('/notes', auth, notes.list);
router.post('/notes', auth, notes.create);
router.put('/notes/:id', auth, notes.update);
router.delete('/notes/:id', auth, notes.remove);
router.get('/notes/trash', auth, notes.trash);
router.patch('/notes/:id/restore', auth, notes.restore);

router.get('/settings', auth, settings.get);
router.put('/settings', auth, settings.save);

router.get('/files', auth, files.list);
router.get('/files/trash', auth, files.trash);
router.post('/files/upload', auth, upload.single('file'), files.upload);
router.get('/files/:id/download', auth, files.download);
router.patch('/files/:id/rename', auth, files.rename);
router.delete('/files/:id', auth, files.remove);
router.patch('/files/:id/restore', auth, files.restore);
router.delete('/files/:id/purge', auth, files.purge);

router.get('/search', auth, search.search);
module.exports = router;
