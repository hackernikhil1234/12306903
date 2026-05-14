const logService = require('../services/logService');
const { HTTP_STATUS } = require('../constants/statusCodes');

const createLog = async (req, res, next) => {
    try {
        const logData = req.body;
        const result = await logService.processAndStoreLog(logData);
        
        res.status(HTTP_STATUS.CREATED).json({
            success: true,
            data: result
        });
    } catch (error) {
        next(error);
    }
};

const getLogs = async (req, res, next) => {
    try {
        const logs = await logService.retrieveRecentLogs();
        res.status(HTTP_STATUS.OK).json({
            success: true,
            data: logs
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    createLog,
    getLogs
};
