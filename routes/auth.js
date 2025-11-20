const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

router.post('/signup', authController.signup.bind(authController));
router.post('/login', authController.login.bind(authController));
router.post('/request-otp', authController.requestOtp.bind(authController));
router.post('/verify-otp', authController.verifyOtp.bind(authController));

module.exports = router;
