import axios from "axios"

// Our own backend (Express + MongoDB)
const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || "http://localhost:4000/api"
})

// Add the token to every request if the user is logged in
api.interceptors.request.use((config) => {
    const token = localStorage.getItem("token")
    if (token) {
        config.headers.Authorization = `Bearer ${token}`
    }
    return config
})

// Turn an axios error into text we can show to the user
export function getErrorMessage(err) {
    if (err.response && err.response.data && err.response.data.error) {
        return err.response.data.error
    }
    return "Cannot reach the server. Make sure the backend is running."
}

export default api
