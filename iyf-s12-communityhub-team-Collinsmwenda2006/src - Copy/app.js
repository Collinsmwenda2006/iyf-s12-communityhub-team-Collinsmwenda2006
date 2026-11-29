const express = require('express');
const logger = require('./middleware/logger');
const addRequestTime = require('./middleware/requestTime');
const notFound = require('./middleware/notFound');
const errorHandler = require('./middleware/errorHandler');
const routes = require('./routes');

const app = express();

// Middleware (order matters: logger first so every request is logged)
app.use(logger);
app.use(addRequestTime);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

// Page routes
app.get('/', (req, res) => {
    res.send('Welcome to CommunityHub API');
});

app.get('/about', (req, res) => {
    res.send('CommunityHub - A community platform');
});

// API routes
app.use('/api', routes);

// These two must come last
app.use(notFound);
app.use(errorHandler);

module.exports = app;
