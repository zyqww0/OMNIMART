import api from "./api"

export async function registerUser(username, email, password) {
    return await api.post("/auth/register", { username, email, password })
}

export async function loginUser(email, password) {
    return await api.post("/auth/login", { email, password })
}

export async function getMe() {
    return await api.get("/auth/me")
}
