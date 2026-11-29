require('dotenv').config({ quiet: true }); // must run before anything reads process.env

const app = require('./src/app');

const PORT = process.env.PORT || 3000;
const NODE_ENV = process.env.NODE_ENV || 'development';

app.listen(PORT, (error) => {
    if (error) throw error; // e.g. the port is already in use
    console.log(`Running in ${NODE_ENV} mode`);
    console.log(`Server running at http://localhost:${PORT}`);
});
