const express = require('express');
const router = express.Router();
const habitController = require('../controllers/habitController');
const trackingController = require('../controllers/trackingController');
const authenticateToken = require('../middleware/auth');
const rateLimiter = require('../middleware/rateLimiter');

// saare routes ko JWT se protect karo
router.use(authenticateToken);
router.use(rateLimiter);

// habit management routes
router.post('/', habitController.createHabit);
router.get('/', habitController.getAllHabits);
router.get('/:id', habitController.getHabitById);
router.put('/:id', habitController.updateHabit);
router.delete('/:id', habitController.deleteHabit);

// habit tracking routes
router.post('/:id/track', trackingController.trackHabit);
router.get('/:id/history', trackingController.getHabitHistory);

module.exports = router;
