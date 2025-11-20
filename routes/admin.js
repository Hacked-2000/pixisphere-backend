const express = require('express');
const router = express.Router();
const { authMiddleware, roleMiddleware } = require('../middlewares/auth');
const adminController = require('../controllers/adminController');

router.get('/verifications', authMiddleware, roleMiddleware('admin'), adminController.getVerifications.bind(adminController));
router.put('/verify/:id', authMiddleware, roleMiddleware('admin'), adminController.verifyPartner.bind(adminController));
router.get('/stats', authMiddleware, roleMiddleware('admin'), adminController.getStats.bind(adminController));

module.exports = router;
