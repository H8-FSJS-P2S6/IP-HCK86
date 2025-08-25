const router = require('express').Router();
const ctrl = require('../controllers/externalController');

// Public routes - no authentication required
router.get('/weather/global', ctrl.getWeatherPublic);

// Protected routes - authentication required
router.get('/weather', ctrl.weather);           // ?passengerId=1
router.get('/sightseeing', ctrl.sightseeing);   // ?passengerId=1  
router.get('/dining', ctrl.dining);             // ?passengerId=1
router.get('/passenger/:boardingBarcode', ctrl.passengerInfo);

module.exports = router;
