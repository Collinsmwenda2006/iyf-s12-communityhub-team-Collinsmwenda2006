require('dotenv').config({ quiet: true }); // must run before anything reads process.env

const app = require('./src/app');
const connectDatabase = require('./src/config/database');

const PORT = process.env.PORT || 3000;
const NODE_ENV = process.env.NODE_ENV || 'development';

async function startServer() {
    await connectDatabase();

    const server = app.listen(PORT, () => {
        console.log(`Running in ${NODE_ENV} mode`);
        console.log(`Server running at http://localhost:${PORT}`);
    });

    server.on('error', (error) => {
        console.error('Server failed to start:', error.message);
        process.exitCode = 1;
    });
}

startServer().catch((error) => {
    console.error('Database connection failed:', error.message);
    process.exitCode = 1;
});
