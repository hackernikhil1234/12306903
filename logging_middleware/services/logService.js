const axios = require('axios');

const LOG_API_URL = process.env.LOG_API_URL || 'http://4.224.186.213/evaluation-service/logs';

/**
 * Pushes log data to the external logging API
 */
async function sendLogToAPI(logPayload) {
  try {
    const response = await axios.post(LOG_API_URL, logPayload);
    return response.data;
  } catch (error) {
    // Graceful failure handling: do not crash the app if the log API is down
    console.error(`[LogService API Error] Failed to send log: ${error.message}`);
    // Returning null or undefined so the caller knows it failed gracefully
    return null;
  }
}

module.exports = {
  sendLogToAPI
};
