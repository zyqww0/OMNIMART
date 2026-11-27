const jwt = require('jsonwebtoken')

// Put this before any route that needs a logged in user.
// The React app sends:  Authorization: Bearer <token>
function AuthMiddleware(req, res, next) {
    const authHeader = req.headers.authorization
    const token = authHeader && authHeader.split(' ')[1]

    if (!token) {
        return res.status(401).json({ error: 'Token is required' })
    }

    try {
        req.user = jwt.verify(token, process.env.JWT_SECRET)
        next()
    } catch (err) {
        res.status(403).json({ error: 'Session expired, please log in again' })
    }
}

module.exports = {
    AuthMiddleware
}
