const VALID_STACKS = ['backend', 'frontend'];
const VALID_LEVELS = ['debug', 'info', 'warn', 'error', 'fatal'];
const VALID_PACKAGES = [
  'cache', 'controller', 'cron_job', 'db', 'domain', 'handler', 
  'repository', 'route', 'service', 'auth', 'config', 'middleware', 'utils'
];

/**
 * Validates the log data against accepted values
 */
function validateLogData(stack, level, pkg) {
  if (!VALID_STACKS.includes(stack)) {
    throw new Error(`Invalid stack: ${stack}. Must be one of: ${VALID_STACKS.join(', ')}`);
  }
  if (!VALID_LEVELS.includes(level)) {
    throw new Error(`Invalid level: ${level}. Must be one of: ${VALID_LEVELS.join(', ')}`);
  }
  if (!VALID_PACKAGES.includes(pkg)) {
    throw new Error(`Invalid package: ${pkg}. Must be one of: ${VALID_PACKAGES.join(', ')}`);
  }
  return true;
}

module.exports = {
  validateLogData,
  VALID_STACKS,
  VALID_LEVELS,
  VALID_PACKAGES
};
