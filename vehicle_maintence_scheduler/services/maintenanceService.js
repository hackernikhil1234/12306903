const logger = require('../utils/logger');

const createSchedule = async (scheduleData) => {
    logger.info(`Creating maintenance schedule for vehicle: ${scheduleData.vehicleId}`);
    // Simulated logic to store schedule
    return { 
        id: Math.floor(Math.random() * 10000), 
        ...scheduleData, 
        status: 'scheduled',
        createdAt: new Date().toISOString() 
    };
};

const getAllSchedules = async () => {
    // Simulated database query
    return [
        { id: 101, vehicleId: "V-100", status: "scheduled", scheduledDate: "2026-06-01" }
    ];
};

module.exports = {
    createSchedule,
    getAllSchedules
};
