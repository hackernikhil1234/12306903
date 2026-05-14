const logger = require('../utils/logger');

const dispatchNotification = async (notificationData) => {
    logger.info(`Dispatching notification to: ${notificationData.recipient}`);
    // Simulated delivery process
    return { 
        id: Math.floor(Math.random() * 100000).toString(), 
        status: 'dispatched', 
        timestamp: new Date().toISOString() 
    };
};

const checkStatus = async (id) => {
    // Simulated database query
    logger.info(`Checking status for notification ID: ${id}`);
    if (id === '0') return null; // Simulate not found
    return { id, status: 'delivered', deliveredAt: new Date().toISOString() };
};

module.exports = {
    dispatchNotification,
    checkStatus
};
