import { useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { getErrorMessage } from "../services/api";

function Login() {
    const { user, login } = useAuth()
    const navigate = useNavigate()
    const location = useLocation()

    // where to go after login (set by ProtectedRoute), or the home page
    const from = location.state && location.state.from ? location.state.from.pathname : "/"

    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [error, setError] = useState("")
    const [sending, setSending] = useState(false)

    if (user) return <Navigate to={from} replace />

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError("")
        setSending(true)
        try {
            await login(email, password)
            navigate(from, { replace: true })
        } catch (err) {
            setError(getErrorMessage(err))
            setSending(false)
        }
    }

    return (
        <>
            <div className="container py-5">
                <div className="auth-card mx-auto">
                    <h1 className="h3 fw-bold mb-1">Welcome back</h1>
                    <p className="text-secondary mb-4">Log in to see your basket, saved items and orders.</p>

                    {location.state && location.state.from && (
                        <div className="alert alert-info py-2">Please log in to continue.</div>
                    )}
                    {error && <div className="alert alert-danger py-2">{error}</div>}

                    <form onSubmit={handleSubmit}>
                        <div className="mb-3">
                            <label htmlFor="email" className="form-label">Email</label>
                            <input id="email" type="email" className="form-control" required
                                autoComplete="email"
                                value={email} onChange={(e) => setEmail(e.target.value)} />
                        </div>
                        <div className="mb-4">
                            <label htmlFor="password" className="form-label">Password</label>
                            <input id="password" type="password" className="form-control" required
                                autoComplete="current-password"
                                value={password} onChange={(e) => setPassword(e.target.value)} />
                        </div>
                        <button className="btn btn-brand btn-lg w-100" type="submit" disabled={sending}>
                            {sending ? "Logging in..." : "Log in"}
                        </button>
                    </form>

                    <p className="text-center mt-4 mb-0">
                        New to Omni-Mart? <Link to="/register" state={location.state}>Create an account</Link>
                    </p>
                </div>
            </div>
        </>
    );
}

export default Login;
