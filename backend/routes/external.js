const router = require('express').Router();
const ctrl = require('../controllers/externalController');

router.get('/weather', ctrl.weather);
router.get('/sightseeing', ctrl.sightseeing);
router.get('/dining', ctrl.dining);

module.exports = router;
