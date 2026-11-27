import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import Loader from "../components/Loader";
import { categories } from "../data/categories";
import { getBestDeals, getTopRated } from "../services/products.service";

const budgets = [25, 50, 100]

function Home() {
    const [data, setData] = useState({ topRated: [], deals: [] })
    const [loading, setLoading] = useState(true)
    const [failed, setFailed] = useState(false)

    useEffect(() => {
        Promise.all([getTopRated(8), getBestDeals(6)])
            .then(([topRated, deals]) => setData({ topRated, deals }))
            .catch(() => setFailed(true))
            .finally(() => setLoading(false))
    }, [])

    return (
        <>
            <header className="home-hero">
                <div className="container">
                    <div className="row align-items-center g-4 g-lg-5">
                        <div className="col-lg-5">
                            <h1 className="home-title">Pick an aisle and fill your basket.</h1>
                            <p className="home-text">
                                Over 190 products in eight departments. Delivery is free
                                on orders over $75, and you pay when it arrives.
                            </p>
                            <div className="d-flex flex-wrap gap-2">
                                <Link to="/category/all" className="btn btn-brand btn-lg px-4">Shop all products</Link>
                                <Link to="/category/all?deals=1" className="btn btn-outline-dark btn-lg px-4">See what is on sale</Link>
                            </div>
                        </div>

                        <div className="col-lg-7">
                            <div className="dept-grid">
                                {categories.map(cat => (
                                    <Link key={cat.slug} to={`/category/${cat.slug}`}
                                        className={`dept-block dept-${cat.slug}`}
                                        style={{ background: cat.color }}>
                                        <i className={`bi ${cat.icon}`}></i>
                                        <span className="dept-name">{cat.name}</span>
                                        <span className="dept-blurb">{cat.blurb}</span>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </header>

            {loading && <Loader />}

            {failed && (
                <div className="container">
                    <div className="alert alert-warning">
                        We could not load the products. Check your internet connection and refresh the page.
                    </div>
                </div>
            )}

            {data.deals.length > 0 && (
                <section className="container my-5">
                    <div className="d-flex justify-content-between align-items-end mb-3">
                        <h2 className="section-title mb-0">Marked down this week</h2>
                        <Link to="/category/all?deals=1&sort=discount" className="fw-semibold">All deals</Link>
                    </div>
                    <div className="strip">
                        {data.deals.map(product => (
                            <div className="strip-item" key={product.id}>
                                <ProductCard product={product} />
                            </div>
                        ))}
                    </div>
                </section>
            )}

            <section className="budget-band">
                <div className="container d-flex flex-wrap align-items-center gap-3">
                    <h2 className="h4 mb-0 me-2">Shopping on a budget?</h2>
                    {budgets.map(amount => (
                        <Link key={amount} to={`/category/all?max=${amount}&sort=price-asc`} className="budget-chip">
                            Under ${amount}
                        </Link>
                    ))}
                </div>
            </section>

            {data.topRated.length > 0 && (
                <section className="container my-5">
                    <div className="d-flex justify-content-between align-items-end mb-3">
                        <h2 className="section-title mb-0">Shoppers love these</h2>
                        <Link to="/category/all?sort=rating" className="fw-semibold">See more</Link>
                    </div>
                    <div className="row g-4">
                        {data.topRated.map(product => (
                            <div className="col-6 col-md-4 col-lg-3" key={product.id}>
                                <ProductCard product={product} />
                            </div>
                        ))}
                    </div>
                </section>
            )}
        </>
    );
}

export default Home;
