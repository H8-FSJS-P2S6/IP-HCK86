const router = require('express').Router();
const ctrl = require('../controllers/qrcodeController');

router.post('/:id', ctrl.generate);

module.exports = router;
