const router = require('express').Router();
const ctrl = require('../controllers/externalController');

// Public routes - no authentication required
router.get('/weather/global', ctrl.getWeatherPublic);

module.exports = router;
