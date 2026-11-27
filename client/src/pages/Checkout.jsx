import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { getErrorMessage } from "../services/api";
import { placeOrder } from "../services/orders.service";
import { getShippingFee, money } from "../utils/price";

function Checkout() {
    const { user } = useAuth()
    const { cart, clearCart, subtotal } = useCart()
    const navigate = useNavigate()

    const [form, setForm] = useState({
        fullName: user.username, phone: "", address: "", city: "", notes: ""
    })
    const [error, setError] = useState("")
    const [sending, setSending] = useState(false)

    const shippingFee = getShippingFee(subtotal)

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError("")
        setSending(true)

        // only send what the server needs
        const items = cart.map(({ id, title, price, thumbnail, qty }) =>
            ({ id, title, price, thumbnail, qty }))

        try {
            await placeOrder(items, form)
            clearCart()
            navigate("/orders", { state: { placed: true } })
        } catch (err) {
            setError(getErrorMessage(err))
            setSending(false)
        }
    }

    if (cart.length === 0) {
        return (
            <div className="container text-center py-5 my-5">
                <i className="bi bi-basket3 display-1 text-secondary"></i>
                <h1 className="h3 fw-bold mt-3">There is nothing to check out</h1>
                <Link to="/category/all" className="btn btn-brand px-4 mt-2">Start shopping</Link>
            </div>
        )
    }

    return (
        <>
            <div className="container py-4">
                <h1 className="section-title">Checkout</h1>

                <div className="row g-4 g-lg-5">
                    <div className="col-lg-7">
                        <form className="panel" onSubmit={handleSubmit}>
                            <h2 className="h5 fw-bold mb-3">Delivery details</h2>

                            {error && <div className="alert alert-danger">{error}</div>}

                            <div className="row g-3">
                                <div className="col-md-6">
                                    <label htmlFor="fullName" className="form-label">Full name</label>
                                    <input id="fullName" name="fullName" className="form-control" required
                                        value={form.fullName} onChange={handleChange} />
                                </div>
                                <div className="col-md-6">
                                    <label htmlFor="phone" className="form-label">Phone number</label>
                                    <input id="phone" name="phone" type="tel" className="form-control" required
                                        placeholder="01xxxxxxxxx"
                                        value={form.phone} onChange={handleChange} />
                                </div>
                                <div className="col-12">
                                    <label htmlFor="address" className="form-label">Street address</label>
                                    <input id="address" name="address" className="form-control" required
                                        value={form.address} onChange={handleChange} />
                                </div>
                                <div className="col-md-6">
                                    <label htmlFor="city" className="form-label">City</label>
                                    <input id="city" name="city" className="form-control" required
                                        value={form.city} onChange={handleChange} />
                                </div>
                                <div className="col-12">
                                    <label htmlFor="notes" className="form-label">
                                        Notes for the courier <span className="text-secondary">(optional)</span>
                                    </label>
                                    <textarea id="notes" name="notes" rows="2" className="form-control"
                                        value={form.notes} onChange={handleChange}></textarea>
                                </div>
                            </div>

                            <h2 className="h5 fw-bold mt-4 mb-3">Payment</h2>
                            <div className="form-check payment-option">
                                <input className="form-check-input" type="radio" id="cod" checked readOnly />
                                <label className="form-check-label" htmlFor="cod">
                                    <strong>Cash on delivery</strong>
                                    <span className="d-block small text-secondary">Pay the courier when your order arrives.</span>
                                </label>
                            </div>

                            <button className="btn btn-brand btn-lg w-100 mt-4" type="submit" disabled={sending}>
                                {sending ? "Placing your order..." : `Place order · ${money(subtotal + shippingFee)}`}
                            </button>
                        </form>
                    </div>

                    <div className="col-lg-5">
                        <div className="receipt">
                            <h2 className="h5 fw-bold mb-3">Your items</h2>
                            {cart.map(item => (
                                <div className="d-flex gap-3 align-items-center mb-3" key={item.id}>
                                    <img src={item.thumbnail} alt="" className="mini-img" />
                                    <div className="flex-grow-1 small">
                                        <div className="fw-semibold">{item.title}</div>
                                        <div className="text-secondary">Qty {item.qty}</div>
                                    </div>
                                    <div className="fw-semibold">{money(item.price * item.qty)}</div>
                                </div>
                            ))}
                            <div className="receipt-sep"></div>
                            <div className="receipt-line">
                                <span>Items</span><span className="leader"></span><span>{money(subtotal)}</span>
                            </div>
                            <div className="receipt-line">
                                <span>Delivery</span><span className="leader"></span>
                                <span>{shippingFee === 0 ? "Free" : money(shippingFee)}</span>
                            </div>
                            <div className="receipt-sep"></div>
                            <div className="receipt-line receipt-total">
                                <span>Total</span><span className="leader"></span><span>{money(subtotal + shippingFee)}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default Checkout;
