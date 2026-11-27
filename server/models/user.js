const mongoose = require('mongoose')

// A small copy of the product data. We save it with the user so the cart and
// the wish list can be shown again without calling the products API for each item.
const productSnapshot = new mongoose.Schema({
    id: { type: Number, required: true },
    title: { type: String, required: true },
    price: { type: Number, required: true },
    oldPrice: Number,
    thumbnail: String,
    brand: String,
    category: String,
    qty: { type: Number, min: 1, default: 1 }
}, { _id: false })

const userSchema = new mongoose.Schema({
    username: { type: String, required: true, trim: true, minlength: 2 },
    email: {
        type: String, required: true, unique: true,
        lowercase: true, trim: true
    },
    password: { type: String, required: true },
    role: { type: String, enum: ['user', 'admin'], default: 'user' },
    cart: { type: [productSnapshot], default: [] },
    wishlist: { type: [productSnapshot], default: [] }
}, {
    timestamps: true
})

module.exports = mongoose.model('User', userSchema)
