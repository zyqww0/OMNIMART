import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import Loader from "../components/Loader";
import { getErrorMessage } from "../services/api";
import { getMyOrders } from "../services/orders.service";
import { money } from "../utils/price";

const statusColors = {
    placed: "text-bg-warning",
    shipped: "text-bg-info",
    delivered: "text-bg-success",
    cancelled: "text-bg-secondary"
}

function Orders() {
    const location = useLocation()
    const [orders, setOrders] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")

    useEffect(() => {
        getMyOrders()
            .then(res => setOrders(res.data.orders))
            .catch(err => setError(getErrorMessage(err)))
            .finally(() => setLoading(false))
    }, [])

    return (
        <>
            <div className="container py-4">
                <h1 className="section-title">My orders</h1>

                {location.state && location.state.placed && (
                    <div className="alert alert-success">
                        <i className="bi bi-check-circle me-2"></i>
                        Thank you! Your order was placed. You will pay the courier when it arrives.
                    </div>
                )}

                {loading && <Loader />}
                {error && <div className="alert alert-danger">{error}</div>}

                {!loading && !error && orders.length === 0 && (
                    <div className="text-center py-5">
                        <i className="bi bi-box-seam display-1 text-secondary"></i>
                        <h2 className="h4 mt-3">No orders yet</h2>
                        <Link to="/category/all" className="btn btn-brand px-4 mt-2">Start shopping</Link>
                    </div>
                )}

                {orders.map(order => (
                    <div className="panel mb-3" key={order._id}>
                        <div className="d-flex flex-wrap justify-content-between gap-2 mb-3">
                            <div>
                                <div className="fw-bold">Order #{order._id.slice(-6).toUpperCase()}</div>
                                <small className="text-secondary">
                                    {new Date(order.createdAt).toLocaleDateString(undefined,
                                        { year: "numeric", month: "long", day: "numeric" })}
                                </small>
                            </div>
                            <div className="text-end">
                                <span className={`badge ${statusColors[order.status]} text-capitalize`}>{order.status}</span>
                                <div className="fw-bold mt-1">{money(order.total)}</div>
                            </div>
                        </div>

                        {order.items.map(item => (
                            <div className="d-flex gap-3 align-items-center mb-2" key={item.id}>
                                <img src={item.thumbnail} alt="" className="mini-img" />
                                <Link to={`/product/${item.id}`} className="flex-grow-1 small">{item.title}</Link>
                                <span className="small text-secondary">{item.qty} × {money(item.price)}</span>
                            </div>
                        ))}

                        <hr />
                        <small className="text-secondary">
                            <i className="bi bi-geo-alt me-1"></i>
                            {order.shipping.address}, {order.shipping.city}
                        </small>
                    </div>
                ))}
            </div>
        </>
    );
}

export default Orders;
