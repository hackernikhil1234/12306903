require('dotenv').config();
const express = require('express');
const cors = require('cors');

const notificationRoute = require('./routes/notificationRoute');
const errorHandler = require('./middleware/errorHandler');

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/notifications', notificationRoute);

app.get('/', (req, res) => {
  res.json({ message: 'Campus Notifications backend is running' });
});

// Global Error Handler
app.use(errorHandler);

const PORT = process.env.PORT || 3002;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
