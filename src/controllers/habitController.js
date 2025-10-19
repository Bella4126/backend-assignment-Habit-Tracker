const habitService = require('../services/habitService');

class HabitController {
  // naya habit create karo
  async createHabit(req, res) {
    try {
      const userId = req.user.userId;
      const habit = await habitService.createHabit(userId, req.body);

      res.status(201).json({
        message: 'Habit created successfully',
        habit
      });
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  // user ke saare habits fetch karo
  async getAllHabits(req, res) {
    try {
      const userId = req.user.userId;
      const filters = {
        tag: req.query.tag,
        page: req.query.page,
        limit: req.query.limit
      };

      const habits = await habitService.getUserHabits(userId, filters);

      res.status(200).json({
        habits,
        count: habits.length
      });
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  // specific habit fetch karo
  async getHabitById(req, res) {
    try {
      const userId = req.user.userId;
      const habitId = req.params.id;

      const habit = await habitService.getHabitById(habitId, userId);

      res.status(200).json({ habit });
    } catch (error) {
      res.status(404).json({ error: error.message });
    }
  }

  // habit update karo
  async updateHabit(req, res) {
    try {
      const userId = req.user.userId;
      const habitId = req.params.id;

      const habit = await habitService.updateHabit(habitId, userId, req.body);

      res.status(200).json({
        message: 'Habit updated successfully',
        habit
      });
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  // habit delete karo
  async deleteHabit(req, res) {
    try {
      const userId = req.user.userId;
      const habitId = req.params.id;

      const result = await habitService.deleteHabit(habitId, userId);

      res.status(200).json(result);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }
}

module.exports = new HabitController();
