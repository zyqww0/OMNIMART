const mongoose = require('mongoose')

const connectDatabase = async () => {
    try {
        await mongoose.connect(process.env.DB_URL)
        console.log('Database Connected')
    } catch (err) {
        console.error('Could not connect to the database:', err.message)
        process.exit(1)
    }
}

module.exports = {
    connectDatabase
}
