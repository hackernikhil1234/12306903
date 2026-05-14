const express = require('express');
const { sendNotification, getNotificationStatus } = require('../controllers/notificationController');

const router = express.Router();

router.post('/send', sendNotification);
router.get('/:id/status', getNotificationStatus);

module.exports = router;
