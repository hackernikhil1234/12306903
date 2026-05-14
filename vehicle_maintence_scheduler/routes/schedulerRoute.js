const express = require('express');
const router = express.Router();
const { handleGetSchedule } = require('../controllers/schedulerController');

router.get('/schedule', handleGetSchedule);

module.exports = router;
