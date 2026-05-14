const express = require('express');
const router = express.Router();
const { getPriorityNotifications } = require('../controllers/notificationController');

// GET /api/notifications/priority
router.get('/priority', getPriorityNotifications);

module.exports = router;
