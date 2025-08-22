const router = require('express').Router();
const auth = require('../middlewares/authentication');
const authorization = require('../middlewares/authorization');

router.use('/auth', require('./auth'));
/**
 * @swagger
 * /passengers:
 *   get:
 *     summary: List passengers
 */
router.use('/passengers', auth, require('./passengers'));
router.use('/schedules', auth, require('./schedules'));
router.use('/users', auth, authorization(['admin']), require('./users'));
router.use('/chatlogs', auth, require('./chatlogs'));
router.use('/external', auth, require('./external'));
router.use('/ai', auth, require('./ai'));
router.use('/qrcode', auth, require('./qrcode'));

module.exports = router;
