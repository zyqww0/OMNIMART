import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { FREE_SHIPPING_OVER, getShippingFee, money } from "../utils/price";

function Cart() {
    const { cart, increaseQty, decreaseQty, removeFromCart, clearCart, totalItems, subtotal } = useCart()
    const { user } = useAuth()
    const navigate = useNavigate()

    const shippingFee = getShippingFee(subtotal)
    const total = subtotal + shippingFee
    const progress = Math.min(100, Math.round((subtotal / FREE_SHIPPING_OVER) * 100))

    if (cart.length === 0) {
        return (
            <div className="container text-center py-5 my-5">
                <i className="bi bi-basket3 display-1 text-secondary"></i>
                <h1 className="h3 fw-bold mt-3">Your basket is empty</h1>
                <p className="text-secondary">Add something you like and it will show up here.</p>
                <Link to="/category/all" className="btn btn-brand px-4">Start shopping</Link>
            </div>
        )
    }

    return (
        <>
            <div className="container py-4">
                <div className="d-flex justify-content-between align-items-end mb-3">
                    <h1 className="section-title mb-0">Your basket ({totalItems})</h1>
                    <button className="btn btn-link text-danger p-0" onClick={clearCart}>Empty basket</button>
                </div>

                <div className="row g-4 g-lg-5">
                    <div className="col-lg-7">
                        {cart.map(item => (
                            <div className="cart-row" key={item.id}>
                                <Link to={`/product/${item.id}`}>
                                    <img src={item.thumbnail} alt={item.title} />
                                </Link>

                                <div className="flex-grow-1">
                                    <Link to={`/product/${item.id}`} className="product-title">{item.title}</Link>
                                    <div className="text-secondary small">{item.brand}</div>
                                    <div className="mt-1">
                                        <span className="fw-semibold">{money(item.price)}</span>
                                        {item.oldPrice && <span className="price-old ms-2">{money(item.oldPrice)}</span>}
                                    </div>
                                    <button className="btn btn-link btn-sm text-secondary p-0 mt-1"
                                        onClick={() => removeFromCart(item.id)}>
                                        <i className="bi bi-x-lg me-1"></i>Remove
                                    </button>
                                </div>

                                <div className="d-flex flex-column align-items-end gap-2">
                                    <div className="qty-box">
                                        <button onClick={() => decreaseQty(item.id)} aria-label="Decrease quantity">
                                            <i className="bi bi-dash"></i></button>
                                        <span>{item.qty}</span>
                                        <button onClick={() => increaseQty(item.id)} aria-label="Increase quantity">
                                            <i className="bi bi-plus"></i></button>
                                    </div>
                                    <div className="fw-bold">{money(item.price * item.qty)}</div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="col-lg-5">
                        <div className="receipt">
                            <h2 className="h5 fw-bold mb-3">Your receipt</h2>

                            {cart.map(item => (
                                <div className="receipt-line small" key={item.id}>
                                    <span>{item.qty} × {item.title}</span>
                                    <span className="leader"></span>
                                    <span>{money(item.price * item.qty)}</span>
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

                            {shippingFee > 0 ? (
                                <div className="my-3">
                                    <div className="progress" role="progressbar" aria-label="Progress to free delivery"
                                        aria-valuenow={progress} aria-valuemin="0" aria-valuemax="100">
                                        <div className="progress-bar" style={{ width: `${progress}%` }}></div>
                                    </div>
                                    <small className="text-secondary">
                                        Add {money(FREE_SHIPPING_OVER - subtotal)} more for free delivery.
                                    </small>
                                </div>
                            ) : (
                                <p className="small text-success fw-semibold my-3">
                                    <i className="bi bi-check-circle me-1"></i>You get free delivery.
                                </p>
                            )}

                            <div className="receipt-sep"></div>

                            <div className="receipt-line receipt-total">
                                <span>Total</span><span className="leader"></span><span>{money(total)}</span>
                            </div>

                            <button className="btn btn-brand btn-lg w-100 mt-4"
                                onClick={() => navigate("/checkout")}>
                                {user ? "Go to checkout" : "Log in to checkout"}
                            </button>
                            <Link to="/category/all" className="btn btn-link w-100 mt-2">Keep shopping</Link>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default Cart;
