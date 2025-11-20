const express = require('express');
const router = express.Router();
const { authMiddleware, roleMiddleware } = require('../middlewares/auth');
const partnerController = require('../controllers/partnerController');

router.post('/onboard', authMiddleware, roleMiddleware('partner'), partnerController.onboard.bind(partnerController));
router.get('/leads', authMiddleware, roleMiddleware('partner'), partnerController.getLeads.bind(partnerController));
router.post('/portfolio', authMiddleware, roleMiddleware('partner'), partnerController.addPortfolio.bind(partnerController));
router.put('/portfolio/:idx/reorder', authMiddleware, roleMiddleware('partner'), partnerController.reorderPortfolio.bind(partnerController));

module.exports = router;
