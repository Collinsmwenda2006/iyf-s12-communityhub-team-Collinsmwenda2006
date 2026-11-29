const fs = require('fs');
const path = require('path');

const LOG_DIR = path.join(__dirname, '..', '..', 'logs');
const LOG_FILE = path.join(LOG_DIR, 'requests.log');

fs.mkdirSync(LOG_DIR, { recursive: true });

// Logs timestamp, method, URL, status and response time to console and file.
const logger = (req, res, next) => {
    const start = process.hrtime.bigint();
    const timestamp = new Date().toISOString();

    // 'finish' fires after the response is sent, so we can measure the time
    res.on('finish', () => {
        const ms = Number(process.hrtime.bigint() - start) / 1e6;
        const line = `${timestamp} - ${req.method} ${req.originalUrl} ${res.statusCode} ${ms.toFixed(1)}ms`;

        console.log(line);
        fs.appendFile(LOG_FILE, line + '\n', (err) => {
            if (err) console.error('Could not write log file:', err.message);
        });
    });

    next();
};

module.exports = logger;
