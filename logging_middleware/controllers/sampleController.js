const { performSampleTask } = require('../services/sampleService');
const { logMessage } = require('../utils/logger');

/**
 * Sample controller demonstrating route handling and logging
 */
async function handleSampleRequest(req, res, next) {
  try {
    await logMessage('info', 'controller', 'Received sample request in controller');
    
    // Using query parameters for GET request demonstration
    const data = req.query; 
    
    const result = await performSampleTask(data);
    
    res.json({
      success: true,
      data: result
    });
  } catch (error) {
    // Pass to global error handler
    next(error);
  }
}

module.exports = {
  handleSampleRequest
};
