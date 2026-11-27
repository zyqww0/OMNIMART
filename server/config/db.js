const mongoose = require('mongoose')

// Used when the server runs on your computer (server.js)
const connectDatabase = async () => {
    try {
        await mongoose.connect(process.env.DB_URL)
        console.log('Database Connected')
    } catch (err) {
        console.error('Could not connect to the database:', err.message)
        process.exit(1)
    }
}

// Used on Vercel: there is no always-running server, every request may start
// fresh, so we connect on demand and reuse the connection when it is still open.
let connecting = null

const ensureConnection = async () => {
    if (mongoose.connection.readyState === 1) return

    if (!connecting) {
        connecting = mongoose.connect(process.env.DB_URL).catch(err => {
            connecting = null
            throw err
        })
    }
    await connecting
}

module.exports = {
    connectDatabase,
    ensureConnection
}
