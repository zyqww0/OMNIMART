import api from "./api"

// Cart + wish list saved in the database
export async function getUserData() {
    return await api.get("/user/data")
}

export async function saveCart(cart) {
    return await api.put("/user/cart", { cart })
}

export async function saveWishlist(wishlist) {
    return await api.put("/user/wishlist", { wishlist })
}
