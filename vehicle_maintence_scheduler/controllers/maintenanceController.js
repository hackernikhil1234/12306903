const maintenanceService = require('../services/maintenanceService');
const { HTTP_STATUS } = require('../constants/statusCodes');

const scheduleMaintenance = async (req, res, next) => {
    try {
        const payload = req.body;
        const result = await maintenanceService.createSchedule(payload);
        
        res.status(HTTP_STATUS.CREATED).json({
            success: true,
            data: result
        });
    } catch (error) {
        next(error);
    }
};

const getSchedules = async (req, res, next) => {
    try {
        const schedules = await maintenanceService.getAllSchedules();
        res.status(HTTP_STATUS.OK).json({
            success: true,
            data: schedules
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    scheduleMaintenance,
    getSchedules
};
