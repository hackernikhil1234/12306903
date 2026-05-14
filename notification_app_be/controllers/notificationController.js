const notificationService = require('../services/notificationService');
const { HTTP_STATUS } = require('../constants/statusCodes');

const sendNotification = async (req, res, next) => {
    try {
        const payload = req.body;
        const result = await notificationService.dispatchNotification(payload);
        
        res.status(HTTP_STATUS.CREATED).json({
            success: true,
            data: result
        });
    } catch (error) {
        next(error);
    }
};

const getNotificationStatus = async (req, res, next) => {
    try {
        const { id } = req.params;
        const status = await notificationService.checkStatus(id);
        
        if (!status) {
            return res.status(HTTP_STATUS.NOT_FOUND).json({
                success: false,
                error: { message: 'Notification not found' }
            });
        }

        res.status(HTTP_STATUS.OK).json({
            success: true,
            data: status
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    sendNotification,
    getNotificationStatus
};
