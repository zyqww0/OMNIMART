import { useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { getErrorMessage } from "../services/api";

function Register() {
    const { user, register } = useAuth()
    const navigate = useNavigate()
    const location = useLocation()
    const from = location.state && location.state.from ? location.state.from.pathname : "/"

    const [form, setForm] = useState({ username: "", email: "", password: "", confirm: "" })
    const [error, setError] = useState("")
    const [sending, setSending] = useState(false)

    if (user) return <Navigate to={from} replace />

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError("")

        if (form.password.length < 8) {
            return setError("Password must be at least 8 characters")
        }
        if (form.password !== form.confirm) {
            return setError("The two passwords do not match")
        }

        setSending(true)
        try {
            await register(form.username, form.email, form.password)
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
                    <h1 className="h3 fw-bold mb-1">Create your account</h1>
                    <p className="text-secondary mb-4">It takes less than a minute.</p>

                    {error && <div className="alert alert-danger py-2">{error}</div>}

                    <form onSubmit={handleSubmit}>
                        <div className="mb-3">
                            <label htmlFor="username" className="form-label">Name</label>
                            <input id="username" name="username" className="form-control" required
                                autoComplete="name"
                                value={form.username} onChange={handleChange} />
                        </div>
                        <div className="mb-3">
                            <label htmlFor="email" className="form-label">Email</label>
                            <input id="email" name="email" type="email" className="form-control" required
                                autoComplete="email"
                                value={form.email} onChange={handleChange} />
                        </div>
                        <div className="mb-3">
                            <label htmlFor="password" className="form-label">Password</label>
                            <input id="password" name="password" type="password" className="form-control" required
                                autoComplete="new-password" minLength={8}
                                value={form.password} onChange={handleChange} />
                            <div className="form-text">At least 8 characters.</div>
                        </div>
                        <div className="mb-4">
                            <label htmlFor="confirm" className="form-label">Confirm password</label>
                            <input id="confirm" name="confirm" type="password" className="form-control" required
                                autoComplete="new-password"
                                value={form.confirm} onChange={handleChange} />
                        </div>
                        <button className="btn btn-brand btn-lg w-100" type="submit" disabled={sending}>
                            {sending ? "Creating account..." : "Sign up"}
                        </button>
                    </form>

                    <p className="text-center mt-4 mb-0">
                        Already have an account? <Link to="/login" state={location.state}>Log in</Link>
                    </p>
                </div>
            </div>
        </>
    );
}

export default Register;
