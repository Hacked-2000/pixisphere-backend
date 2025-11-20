const express = require('express');
const router = express.Router();
const { authMiddleware, roleMiddleware } = require('../middlewares/auth');
const inquiryController = require('../controllers/inquiryController');

router.post('/', authMiddleware, roleMiddleware('client'), inquiryController.createInquiry.bind(inquiryController));
router.get('/my', authMiddleware, roleMiddleware('client'), inquiryController.getMyInquiries.bind(inquiryController));
router.get('/matched', authMiddleware, roleMiddleware('partner'), inquiryController.getMatchedInquiries.bind(inquiryController));

module.exports = router;
