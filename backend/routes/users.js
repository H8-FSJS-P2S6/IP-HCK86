const router = require('express').Router();
const ctrl = require('../controllers/userController');

router.get('/', ctrl.list);
router.get('/:id', ctrl.get);
router.delete('/:id', ctrl.remove);

module.exports = router;
