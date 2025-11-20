const inquiryService = require('../services/inquiryService');

class InquiryController {
  async createInquiry(req, res) {
    try {
      const result = await inquiryService.createInquiry(req.user._id, req.body);
      return res.json(result);
    } catch (err) {
      return res.status(400).json({ error: err.message });
    }
  }

  async getMyInquiries(req, res) {
    try {
      const result = await inquiryService.getClientInquiries(req.user._id);
      return res.json(result);
    } catch (err) {
      return res.status(400).json({ error: err.message });
    }
  }

  async getMatchedInquiries(req, res) {
    try {
      const result = await inquiryService.getMatchedInquiries(req.user._id);
      return res.json(result);
    } catch (err) {
      return res.status(400).json({ error: err.message });
    }
  }
}

module.exports = new InquiryController();
