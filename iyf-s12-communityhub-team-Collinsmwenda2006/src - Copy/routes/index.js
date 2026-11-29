const express = require('express');
const postsRoutes = require('./posts');
const usersRoutes = require('./users');
const requireAuth = require('../middleware/requireAuth');
const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');

const router = express.Router();

router.use('/posts', postsRoutes);
router.use('/users', usersRoutes);

router.get('/health', (req, res) => {
    res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

router.get('/time', (req, res) => {
    res.json({ currentTime: new Date().toISOString(), requestTime: req.requestTime });
});

// Route-specific middleware (Task 20.1)
router.get('/protected', requireAuth, (req, res) => {
    res.json({ message: 'This is protected data' });
});

// Error handling demo (Task 20.2)
router.get('/error-test', (req, res, next) => {
    next(new ApiError('Something went wrong', 500));
});

router.get('/async-error-test', asyncHandler(async () => {
    throw new ApiError('Async operation failed', 500);
}));

module.exports = router;
