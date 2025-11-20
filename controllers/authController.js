const authService = require('../services/authService');

class AuthController {
  async signup(req, res) {
    try {
      const result = await authService.signup(req.body);
      return res.json(result);
    } catch (err) {
      return res.status(400).json({ error: err.message });
    }
  }

  async login(req, res) {
    try {
      const result = await authService.login(req.body);
      return res.json(result);
    } catch (err) {
      return res.status(400).json({ error: err.message });
    }
  }

  async requestOtp(req, res) {
    try {
      const result = await authService.requestOtp(req.body);
      return res.json(result);
    } catch (err) {
      return res.status(400).json({ error: err.message });
    }
  }

  async verifyOtp(req, res) {
    try {
      const result = await authService.verifyOtp(req.body);
      return res.json(result);
    } catch (err) {
      return res.status(400).json({ error: err.message });
    }
  }
}

module.exports = new AuthController();
