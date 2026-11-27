// Same rule as the backend (server/routes/orders.js)
export const FREE_SHIPPING_OVER = 75
export const SHIPPING_FEE = 5.99

// A product only counts as "on sale" when the discount is 5% or more
const MIN_DISCOUNT = 5

export const money = (number) => `$${Number(number).toFixed(2)}`

// Works with a product from the API (has discountPercentage)
// and also with a saved cart / wish list item (has oldPrice).
export function getPrices(product) {
    if (product.discountPercentage === undefined) {
        const oldPrice = product.oldPrice || null
        return {
            price: product.price,
            oldPrice,
            discount: oldPrice ? Math.round((1 - product.price / oldPrice) * 100) : 0
        }
    }

    const discount = Math.round(product.discountPercentage || 0)
    if (discount >= MIN_DISCOUNT) {
        const price = Math.round(product.price * (1 - discount / 100) * 100) / 100
        return { price, oldPrice: product.price, discount }
    }
    return { price: product.price, oldPrice: null, discount: 0 }
}

// The small object we keep in the cart, the wish list and the database
export function toSnapshot(product) {
    const { price, oldPrice } = getPrices(product)
    return {
        id: product.id,
        title: product.title,
        price,
        oldPrice,
        thumbnail: product.thumbnail,
        brand: product.brand || "",
        category: product.category || ""
    }
}

export function getShippingFee(subtotal) {
    if (subtotal === 0) return 0
    return subtotal >= FREE_SHIPPING_OVER ? 0 : SHIPPING_FEE
}
