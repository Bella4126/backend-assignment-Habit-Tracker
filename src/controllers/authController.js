const authService = require('../services/authService');

class AuthController {
  // user registration handle karo
  async register(req, res) {
    try {
      const { name, email, password } = req.body;

      const user = await authService.register(name, email, password);

      res.status(201).json({
        message: 'User registered successfully',
        user
      });
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  // user login handle karo
  async login(req, res) {
    try {
      const { email, password } = req.body;

      const result = await authService.login(email, password);

      res.status(200).json({
        message: 'Login successful',
        token: result.token,
        user: result.user
      });
    } catch (error) {
      res.status(401).json({ error: error.message });
    }
  }
}

module.exports = new AuthController();
