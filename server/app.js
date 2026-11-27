const express = require('express')
const cors = require('cors')
const morgan = require('morgan')

const app = express()

app.use(morgan('dev'))
app.use(cors({ origin: (process.env.CLIENT_URL || 'http://localhost:5173').split(',') }))
app.use(express.json())

app.get('/api/health', (req, res) => res.json({ status: 'ok' }))

app.use('/api/auth', require('./routes/auth'))
app.use('/api/user', require('./routes/user'))
app.use('/api/orders', require('./routes/orders'))

app.use((req, res) => {
    res.status(404).json({ error: 'Route not found' })
})

// Any error thrown inside a route ends up here (Express 5 handles async errors)
app.use((err, req, res, next) => {
    console.error(err)
    res.status(500).json({ error: err.message || 'Something went wrong' })
})

module.exports = app
