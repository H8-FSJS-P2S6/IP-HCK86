const router = require('express').Router();
const ctrl = require('../controllers/authController');

/**
 * @swagger
 * /auth/register:
 *   post:
 *     summary: Register
 */
router.post('/register', ctrl.register);
/**
 * @swagger
 * /auth/login:
 *   post:
 *     summary: Login
 */
router.post('/login', ctrl.login);

/**
 * @swagger
 * /auth/google:
 *   post:
 *     summary: Google Sign-in
 */
router.post('/google', ctrl.googleLogin);

module.exports = router;
