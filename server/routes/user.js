const express = require('express')
const router = express.Router()
const User = require('../models/user')
const { AuthMiddleware } = require('../middlewares/auth.middleware')

router.use(AuthMiddleware)

// Cart + wish list of the logged in user
router.get('/data', async (req, res) => {
    const user = await User.findById(req.user.userId)
    if (!user) {
        return res.status(404).json({ error: 'User not found' })
    }
    res.json({ cart: user.cart, wishlist: user.wishlist })
})

router.put('/cart', async (req, res) => {
    if (!Array.isArray(req.body.cart)) {
        return res.status(400).json({ error: 'cart must be an array' })
    }
    const user = await User.findByIdAndUpdate(req.user.userId,
        { cart: req.body.cart }, { new: true, runValidators: true })
    res.json({ cart: user.cart })
})

router.put('/wishlist', async (req, res) => {
    if (!Array.isArray(req.body.wishlist)) {
        return res.status(400).json({ error: 'wishlist must be an array' })
    }
    const user = await User.findByIdAndUpdate(req.user.userId,
        { wishlist: req.body.wishlist }, { new: true, runValidators: true })
    res.json({ wishlist: user.wishlist })
})

module.exports = router
