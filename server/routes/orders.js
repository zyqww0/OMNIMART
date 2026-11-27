const express = require('express')
const router = express.Router()
const Order = require('../models/order')
const { AuthMiddleware } = require('../middlewares/auth.middleware')

// Same rule as the React app (client/src/utils/price.js)
const FREE_SHIPPING_OVER = 75
const SHIPPING_FEE = 5.99

router.use(AuthMiddleware)

// Place a new order
router.post('/', async (req, res) => {
    const { items, shipping } = req.body

    if (!Array.isArray(items) || items.length === 0) {
        return res.status(400).json({ error: 'Your cart is empty' })
    }
    const { fullName, phone, address, city } = shipping || {}
    if (!fullName || !phone || !address || !city) {
        return res.status(400).json({ error: 'Please fill in all the shipping fields' })
    }

    // Totals are calculated here, not trusted from the browser
    const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0)
    const shippingFee = subtotal >= FREE_SHIPPING_OVER ? 0 : SHIPPING_FEE
    const total = subtotal + shippingFee

    const order = await Order.create({
        user: req.user.userId,
        items,
        shipping,
        subtotal: Number(subtotal.toFixed(2)),
        shippingFee,
        total: Number(total.toFixed(2))
    })

    res.status(201).json({ order })
})

// My orders, newest first
router.get('/', async (req, res) => {
    const orders = await Order.find({ user: req.user.userId }).sort({ createdAt: -1 })
    res.json({ orders })
})

module.exports = router
