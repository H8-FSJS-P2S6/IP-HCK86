const router = require('express').Router();
const ctrl = require('../controllers/passengerController');

router.get('/', ctrl.list);
router.post('/', ctrl.create);
router.get('/lookup', ctrl.lookupByBarcode);
router.get('/:id', ctrl.get);
router.put('/:id', ctrl.update);
router.delete('/:id', ctrl.remove);

module.exports = router;
