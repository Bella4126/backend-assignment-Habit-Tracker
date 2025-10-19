const trackingService = require('../services/trackingService');

class TrackingController {
  // habit complete mark karo
  async trackHabit(req, res) {
    try {
      const userId = req.user.userId;
      const habitId = req.params.id;

      const log = await trackingService.trackHabit(habitId, userId);

      res.status(201).json({
        message: 'Habit tracked successfully',
        log
      });
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  // habit ka history fetch karo
  async getHabitHistory(req, res) {
    try {
      const userId = req.user.userId;
      const habitId = req.params.id;

      const history = await trackingService.getHabitHistory(habitId, userId);

      res.status(200).json(history);
    } catch (error) {
      res.status(404).json({ error: error.message });
    }
  }
}

module.exports = new TrackingController();
