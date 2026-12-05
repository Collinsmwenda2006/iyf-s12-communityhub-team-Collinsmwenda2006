const mongoose = require('mongoose');

async function connectDatabase(uri = process.env.MONGODB_URI || process.env.MONGO_URI) {
    if (!uri) {
        throw new Error('MONGODB_URI is required to start the API');
    }

    await mongoose.connect(uri);
    console.log(`MongoDB connected: ${mongoose.connection.host}`);
}

module.exports = connectDatabase;
