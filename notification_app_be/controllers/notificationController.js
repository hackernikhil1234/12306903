const { getPriorityInbox } = require('../services/notificationService');

async function getPriorityNotifications(req, res, next) {
  try {
    const topNotifications = await getPriorityInbox();
    res.json({
      success: true,
      data: topNotifications
    });
  } catch (error) {
    if (error.response) {
      const status = error.response.status;
      const message = error.response.data.message || 'External API Error';
      const err = new Error(`Failed to fetch notifications: ${message}`);
      err.status = status;
      return next(err);
    }
    next(error);
  }
}

module.exports = {
  getPriorityNotifications
};
