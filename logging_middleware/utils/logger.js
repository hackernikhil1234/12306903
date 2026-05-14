const { validateLogData } = require('./loggerValidation');
const { sendLogToAPI } = require('../services/logService');

/**
 * Reusable logger utility
 * @param {string} level - Log level (e.g., debug, info, warn, error, fatal)
 * @param {string} pkg - Package name (e.g., service, controller, middleware)
 * @param {string} message - The log message
 * @param {object} meta - Additional metadata object
 */
async function logMessage(level, pkg, message, meta = {}) {
  try {
    const stack = 'backend'; // Default to backend since this is a backend service
    
    // Validate inputs before creating payload
    validateLogData(stack, level, pkg);

    const logPayload = {
      stack,
      level,
      package: pkg,
      message,
      meta,
      timestamp: new Date().toISOString()
    };

    // Always log locally for development visibility
    console.log(`[${level.toUpperCase()}] [${pkg}] - ${message}`);

    // Send to external API asynchronously
    await sendLogToAPI(logPayload);
  } catch (error) {
    console.error(`[Logger Utility Error] Failed to process log: ${error.message}`);
  }
}

module.exports = {
  logMessage
};
