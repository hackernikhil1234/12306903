const express = require('express');
const { scheduleMaintenance, getSchedules } = require('../controllers/maintenanceController');

const router = express.Router();

router.post('/schedule', scheduleMaintenance);
router.get('/schedules', getSchedules);

module.exports = router;
