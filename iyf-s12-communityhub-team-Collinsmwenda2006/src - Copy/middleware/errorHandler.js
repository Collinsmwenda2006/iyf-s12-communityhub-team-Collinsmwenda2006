// Express recognises an error handler by its four arguments.
const errorHandler = (err, req, res, next) => {
    // express.json() sets err.status (400) for badly formed JSON
    const status = err.statusCode || err.status || 500;

    if (status >= 500) console.error(err.stack);

    // Do not leak internal error details in production
    const hide = status >= 500 && process.env.NODE_ENV === 'production';
    const message = hide ? 'Internal Server Error' : err.message || 'Internal Server Error';

    res.status(status).json({ error: { message, status } });
};

module.exports = errorHandler;
