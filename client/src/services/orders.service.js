import api from "./api"

export async function placeOrder(items, shipping) {
    return await api.post("/orders", { items, shipping })
}

export async function getMyOrders() {
    return await api.get("/orders")
}
