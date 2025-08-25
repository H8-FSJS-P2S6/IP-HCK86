const router = require('express').Router();
const multer = require('multer');
const upload = multer({ dest: 'uploads/' });
const ctrl = require('../controllers/aiController');

router.post('/tts', ctrl.tts);
router.post('/stt', upload.single('audio'), ctrl.stt);

module.exports = router;
