const { logMessage } = require('../utils/logger');

/**
 * Sample service demonstrating business logic and logging
 */
async function performSampleTask(data) {
  await logMessage('debug', 'service', 'Starting sample task in service', { data });

  if (!data || !data.id) {
    await logMessage('warn', 'service', 'Validation failed: Missing id in task data');
    const error = new Error('Data must contain an id parameter');
    error.status = 400; // Bad request
    throw error;
  }

  // Simulate some business logic
  const result = { 
    success: true, 
    processedId: data.id, 
    message: 'Task completed successfully' 
  };
  
  await logMessage('info', 'service', 'Sample task completed', { result });
  
  return result;
}

module.exports = {
  performSampleTask
};
