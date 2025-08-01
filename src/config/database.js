const mongoose = require('mongoose')

class Database {
    constructor(config) {
        this.config = config
    }

    async connect() {
        try {
            console.log("mongo uri", this.config.mongoUri)
            await mongoose.connect(this.config.mongoUri)
            console.log('MongoDB connected successfully')
        } catch (error) {
            console.log('MongoDB failed to connect:', error)
            process.exit(1);
        }
    }

    async disconnect() {
        await mongoose.disconnect();
    }
}

module.exports = Database