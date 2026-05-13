const express = require('express');
const mongoose = require('mongoose');
const studentRoutes = require('./routes/students');
const logger = require('./middleware/logger');
const errorHandler = require('./middleware/errorHandler');

const app = express();
const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/pcit18';

app.use(express.json());
app.use(logger);
app.use('/api/students', studentRoutes);

app.get('/', (req, res) => {
  res.send('Welcome to express');
});

app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

app.use(errorHandler);

mongoose.connect(mongoUri)
  .then(() => {
    console.log('Connected to MongoDB');
  })
  .catch((error) => {
    console.warn('MongoDB connection failed:', error.message);
  })
  .finally(() => {
    app.listen(5000, () => {
      console.log('Server running on port 5000');
    });
  });
