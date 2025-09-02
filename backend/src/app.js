const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json());

// Import routes
const userRoutes = require('./routes/users');
const testCaseRoutes = require('./routes/testcases');
const testResultRoutes = require('./routes/testresults');

// Use routes
app.use('/api/users', userRoutes);
app.use('/api/testcases', testCaseRoutes);
app.use('/api/testresults', testResultRoutes);

app.get('/', (req, res) => {
  res.send('Virtual Lab Management API is running');
});

module.exports = app;