const express = require('express');
const router = express.Router();
const { handleSampleRequest } = require('../controllers/sampleController');
const { logMessage } = require('../utils/logger');

logMessage('debug', 'route', 'Initializing sample routes');

router.get('/sample', handleSampleRequest);

module.exports = router;
