const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const { appConfig } = require('./config/appConfig');
const requestLogger = require('./middleware/requestLogger');
const errorHandler = require('./middleware/errorHandler');
const maintenanceRoutes = require('./routes/maintenanceRoutes');
const logger = require('./utils/logger');

// Load environment variables
dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(requestLogger);

// Routes
app.use('/api/v1/maintenance', maintenanceRoutes);

// Health check endpoint
app.get('/health', (req, res) => {
    res.status(200).json({ status: 'UP', service: 'vehicle_maintence_scheduler' });
});

// Centralized error handling
app.use(errorHandler);

const PORT = appConfig.port || 3002;

app.listen(PORT, () => {
    logger.info(`Vehicle Maintenance Scheduler service is running on port ${PORT}`);
});
