const adminService = require('../services/adminService');

class AdminController {
  async getVerifications(req, res) {
    try {
      const result = await adminService.getPendingVerifications();
      return res.json(result);
    } catch (err) {
      return res.status(400).json({ error: err.message });
    }
  }

  async verifyPartner(req, res) {
    try {
      const { id } = req.params;
      const result = await adminService.verifyPartner(id, req.body);
      return res.json(result);
    } catch (err) {
      const status = err.message === 'profile not found' ? 404 : 400;
      return res.status(status).json({ error: err.message });
    }
  }

  async getStats(req, res) {
    try {
      const result = await adminService.getStats();
      return res.json(result);
    } catch (err) {
      return res.status(400).json({ error: err.message });
    }
  }
}

module.exports = new AdminController();
