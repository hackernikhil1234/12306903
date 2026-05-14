require('dotenv').config();

const appConfig = {
    port: process.env.PORT || 3002,
    env: process.env.NODE_ENV || 'development',
    logLevel: process.env.LOG_LEVEL || 'info'
};

module.exports = { appConfig };
