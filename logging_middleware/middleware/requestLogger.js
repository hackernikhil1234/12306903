const { logMessage } = require('../utils/logger');

/**
 * Middleware to log incoming requests and their completion
 */
function requestLogger(req, res, next) {
  const start = Date.now();

  logMessage('info', 'middleware', `Incoming Request: ${req.method} ${req.url}`, {
    method: req.method,
    url: req.url,
    ip: req.ip
  });

  res.on('finish', () => {
    const duration = Date.now() - start;
    const level = res.statusCode >= 400 ? 'warn' : 'info';
    
    logMessage(level, 'middleware', `Response Finished: ${req.method} ${req.url} - Status: ${res.statusCode}`, {
      method: req.method,
      url: req.url,
      status: res.statusCode,
      durationMs: duration
    });
  });

  next();
}

module.exports = requestLogger;
