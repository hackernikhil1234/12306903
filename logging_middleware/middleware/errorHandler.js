const { logMessage } = require('../utils/logger');

/**
 * Global error handling middleware
 */
function errorHandler(err, req, res, next) {
  const status = err.status || 500;
  const message = err.message || 'Internal Server Error';

  logMessage('error', 'middleware', `Global Error Handler: ${message}`, {
    method: req.method,
    url: req.url,
    status,
    stackTrace: err.stack
  });

  res.status(status).json({
    success: false,
    error: message
  });
}

module.exports = errorHandler;
