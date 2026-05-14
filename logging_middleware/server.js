require('dotenv').config();
const express = require('express');
const cors = require('cors');

const requestLogger = require('./middleware/requestLogger');
const errorHandler = require('./middleware/errorHandler');
const sampleRoute = require('./routes/sampleRoute');
const { logMessage } = require('./utils/logger');

const app = express();

// Global Middleware
app.use(cors());
app.use(express.json());

// Request Logging Middleware
app.use(requestLogger);

// Setup Routes
app.use('/api', sampleRoute);

app.get('/', (req, res) => {
  res.json({ message: 'Logging Middleware service is running' });
});

// Global Error Handling Middleware (must be after routes)
app.use(errorHandler);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  logMessage('info', 'config', `Server started successfully on port ${PORT}`);
  console.log(`Server is running on port ${PORT}`);
});
