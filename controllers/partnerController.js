const partnerService = require('../services/partnerService');

class PartnerController {
  async onboard(req, res) {
    try {
      const result = await partnerService.submitOnboarding(req.user._id, req.body);
      return res.json(result);
    } catch (err) {
      return res.status(400).json({ error: err.message });
    }
  }

  async getLeads(req, res) {
    try {
      const result = await partnerService.getAssignedLeads(req.user._id);
      return res.json(result);
    } catch (err) {
      return res.status(400).json({ error: err.message });
    }
  }

  async addPortfolio(req, res) {
    try {
      const result = await partnerService.addPortfolioItem(req.user._id, req.body);
      return res.json(result);
    } catch (err) {
      return res.status(400).json({ error: err.message });
    }
  }

  async reorderPortfolio(req, res) {
    try {
      const { idx } = req.params;
      const { newIndex } = req.body;
      const result = await partnerService.reorderPortfolioItem(
        req.user._id, 
        parseInt(idx), 
        newIndex
      );
      return res.json(result);
    } catch (err) {
      return res.status(400).json({ error: err.message });
    }
  }
}

module.exports = new PartnerController();
