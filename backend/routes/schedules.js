const router = require('express').Router();
const ctrl = require('../controllers/scheduleController');

/**
 * @swagger
 * /schedules/departures:
 *   get:
 *     summary: Get real-time CGK departures
 */
// REal Time flight data
router.get('/departures', ctrl.departures);
// After get from API then create to db
router.post('/sync', ctrl.syncDepartures); 

/**
 * @swagger
 * /schedules/arrivals:
 *   get:
 *     summary: Get real-time CGK arrivals
 */
// router.get('/arrivals', ctrl.arrivals);


/**
 * @swagger
 * /schedules/flight/{flightNumber}:
 *   get:
 *     summary: Get specific flight details
 */
// router.get('/flight/:flightNumber', ctrl.flightDetails);

// Traditional CRUD operations
router.get('/', ctrl.list);
router.post('/', ctrl.create);
// router.get('/:id', ctrl.get);
router.put('/:id', ctrl.update);
router.delete('/:id', ctrl.remove);

module.exports = router;