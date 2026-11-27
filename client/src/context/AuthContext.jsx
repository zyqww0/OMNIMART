import { createContext, useContext, useEffect, useState } from "react";
import { getMe, loginUser, registerUser } from "../services/auth.service";

const AuthContext = createContext(null)

export const AuthProvider = ({ children }) => {

    const [user, setUser] = useState(null)
    // if there is a saved token we must check it before we decide who the user is
    const [loading, setLoading] = useState(() => !!localStorage.getItem("token"))

    useEffect(() => {
        if (!localStorage.getItem("token")) return

        getMe()
            .then(res => setUser(res.data.user))
            .catch(() => localStorage.removeItem("token"))
            .finally(() => setLoading(false))
    }, [])

    const login = async (email, password) => {
        const res = await loginUser(email, password)
        localStorage.setItem("token", res.data.token)
        setUser(res.data.user)
    }

    const register = async (username, email, password) => {
        const res = await registerUser(username, email, password)
        localStorage.setItem("token", res.data.token)
        setUser(res.data.user)
    }

    const logout = () => {
        localStorage.removeItem("token")
        setUser(null)
    }

    return (
        <AuthContext.Provider value={{ user, loading, login, register, logout }}>
            {children}
        </AuthContext.Provider>
    )
}

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => {
    return useContext(AuthContext)
}
