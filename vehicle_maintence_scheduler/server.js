require('dotenv').config();
const express = require('express');
const cors = require('cors');

const schedulerRoute = require('./routes/schedulerRoute');
const errorHandler = require('./middleware/errorHandler');

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use('/api', schedulerRoute);

app.get('/', (req, res) => {
  res.json({ message: 'Vehicle Maintenance Scheduler service is running' });
});

// Error handling middleware
app.use(errorHandler);

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
