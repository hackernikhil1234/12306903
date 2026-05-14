const { generateSchedule } = require('../services/schedulerService');

async function handleGetSchedule(req, res, next) {
  try {
    const schedule = await generateSchedule();
    res.json(schedule);
  } catch (error) {
    // If the external APIs throw 401 or similar, handle gracefully
    if (error.response) {
      const status = error.response.status;
      const message = error.response.data.message || 'External API Error';
      const err = new Error(`Failed to fetch external data: ${message}`);
      err.status = status;
      return next(err);
    }
    next(error);
  }
}

module.exports = {
  handleGetSchedule
};
