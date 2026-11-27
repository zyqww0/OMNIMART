const express = require('express')
const router = express.Router()
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const User = require('../models/user')
const { AuthMiddleware } = require('../middlewares/auth.middleware')

// What we send back to React (never the password)
const publicUser = (user) => ({
    id: user._id,
    username: user.username,
    email: user.email,
    role: user.role
})

const signToken = (user) => {
    return jwt.sign({ userId: user._id, role: user.role },
        process.env.JWT_SECRET, { expiresIn: '7d' })
}

router.post('/register', async (req, res) => {
    const { username, email, password } = req.body

    if (!username || username.trim().length < 2) {
        return res.status(400).json({ error: 'Name must be at least 2 characters' })
    }
    if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
        return res.status(400).json({ error: 'Please enter a valid email' })
    }
    if (!password || password.length < 8) {
        return res.status(400).json({ error: 'Password must be at least 8 characters' })
    }

    const existingUser = await User.findOne({ email: email.toLowerCase().trim() })
    if (existingUser) {
        return res.status(409).json({ error: 'This email is already registered' })
    }

    const hashedPassword = await bcrypt.hash(password, 10)
    const user = await User.create({ username, email, password: hashedPassword })

    res.status(201).json({ token: signToken(user), user: publicUser(user) })
})

router.post('/login', async (req, res) => {
    const { email, password } = req.body

    const user = email && await User.findOne({ email: email.toLowerCase().trim() })

    if (!user || !(await bcrypt.compare(password || '', user.password))) {
        return res.status(401).json({ error: 'Invalid email or password' })
    }

    res.status(200).json({ token: signToken(user), user: publicUser(user) })
})

// Used by React on page refresh to find out who is logged in
router.get('/me', AuthMiddleware, async (req, res) => {
    const user = await User.findById(req.user.userId)
    if (!user) {
        return res.status(404).json({ error: 'User not found' })
    }
    res.json({ user: publicUser(user) })
})

module.exports = router
