const router = require('express').Router();
const auth = require('../middlewares/authentication');
const authorization = require('../middlewares/authorization');

// Public routes - no authentication required
router.use('/auth', require('./auth'));
router.use('/external', require('./external')); // For getWeatherPublic
// router.use('/schedules', require('./schedules'));

/**
 * @swagger
 * /passengers:
 *   get:
 *     summary: List passengers
 */
// Protected routes  
router.use('/passenger-services', auth, require('./passengerServices'));
router.use('/passengers', auth, require('./passengers'));
router.use('/passengers', auth, require('./passengers'));
router.use('/schedules', auth, require('./schedules'));
router.use('/users', auth, authorization(['admin']), require('./users'));
router.use('/chatlogs', auth, require('./chatlogs'));
router.use('/ai', auth, require('./ai'));
router.use('/qrcode', auth, require('./qrcode'));

module.exports = router;
