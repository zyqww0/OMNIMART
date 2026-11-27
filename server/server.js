require('dotenv').config()

const app = require('./app')
const { connectDatabase } = require('./config/db')

const port = process.env.PORT || 4000

connectDatabase().then(() => {
    app.listen(port, () => console.log(`Server running on http://localhost:${port}`))
})
