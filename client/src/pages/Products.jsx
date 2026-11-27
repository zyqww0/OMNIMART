import { useEffect, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import Pagination from "../components/Pagination";
import Loader from "../components/Loader";
import { categories } from "../data/categories";
import { getProducts } from "../services/products.service";
import { getPrices } from "../utils/price";

const PER_PAGE = 12
const priceLimits = [25, 50, 100, 250]

// Used for both  /category/:slug  and  /search?q=...
function Products() {
    const { slug = "all" } = useParams()
    const [params, setParams] = useSearchParams()

    // the filters live in the url, so the back button and shared links work
    const q = params.get("q") || ""
    const sort = params.get("sort") || "default"
    const dealsOnly = params.get("deals") === "1"
    const maxPrice = Number(params.get("max")) || 0
    const page = Number(params.get("page")) || 1

    const [showFilters, setShowFilters] = useState(false)

    const key = `${slug}|${q}`
    const [result, setResult] = useState({ key: "", items: [], failed: false })
    const loading = result.key !== key

    useEffect(() => {
        let ignore = false

        getProducts(slug, q)
            .then(items => { if (!ignore) setResult({ key, items, failed: false }) })
            .catch(() => { if (!ignore) setResult({ key, items: [], failed: true }) })

        // if the user clicks another category before this one finishes
        return () => { ignore = true }
    }, [slug, q, key])

    const updateParams = (changes) => {
        const next = new URLSearchParams(params)
        Object.entries(changes).forEach(([name, value]) => {
            if (value) next.set(name, value)
            else next.delete(name)
        })
        setParams(next)
    }

    const category = categories.find(c => c.slug === slug)
    let title = "All products"
    if (q) title = `Results for "${q}"`
    else if (category) title = category.name

    // filter -> sort -> cut the page
    // while the new list is loading, do not show the old one
    let visible = loading ? [] : result.items
    if (dealsOnly) {
        visible = visible.filter(p => getPrices(p).discount > 0)
    }
    if (maxPrice) {
        visible = visible.filter(p => getPrices(p).price <= maxPrice)
    }
    visible = [...visible]
    if (sort === "price-asc") visible.sort((a, b) => getPrices(a).price - getPrices(b).price)
    if (sort === "price-desc") visible.sort((a, b) => getPrices(b).price - getPrices(a).price)
    if (sort === "rating") visible.sort((a, b) => b.rating - a.rating)
    if (sort === "discount") visible.sort((a, b) => getPrices(b).discount - getPrices(a).discount)

    const totalPages = Math.ceil(visible.length / PER_PAGE)
    const currentPage = Math.min(page, totalPages || 1)
    const pageItems = visible.slice((currentPage - 1) * PER_PAGE, currentPage * PER_PAGE)

    const changePage = (newPage) => {
        updateParams({ page: newPage === 1 ? "" : newPage })
        window.scrollTo({ top: 0 })
    }

    // keep the price / sale / sort filters when the user changes department
    const keepFilters = () => {
        const keep = new URLSearchParams()
        ;["sort", "deals", "max"].forEach(name => {
            if (params.get(name)) keep.set(name, params.get(name))
        })
        const text = keep.toString()
        return text ? `?${text}` : ""
    }

    return (
        <>
            <div className="container py-4">
                <nav aria-label="breadcrumb">
                    <ol className="breadcrumb small mb-2">
                        <li className="breadcrumb-item"><Link to="/">Home</Link></li>
                        <li className="breadcrumb-item active" aria-current="page">{title}</li>
                    </ol>
                </nav>

                <div className="d-flex flex-wrap justify-content-between align-items-end gap-3 mb-4">
                    <div>
                        <h1 className="section-title mb-0">{title}</h1>
                        {!loading && <small className="text-secondary">{visible.length} products</small>}
                    </div>

                    <div className="d-flex align-items-center gap-2">
                        <button className="btn btn-outline-dark d-lg-none"
                            onClick={() => setShowFilters(!showFilters)}>
                            <i className="bi bi-sliders me-1"></i>Filters
                        </button>
                        <select className="form-select w-auto" aria-label="Sort products" value={sort}
                            onChange={(e) => updateParams({ sort: e.target.value === "default" ? "" : e.target.value, page: "" })}>
                            <option value="default">Sort: featured</option>
                            <option value="price-asc">Price: low to high</option>
                            <option value="price-desc">Price: high to low</option>
                            <option value="rating">Top rated</option>
                            <option value="discount">Biggest discount</option>
                        </select>
                    </div>
                </div>

                <div className="row g-4">
                    <aside className={`col-lg-3 ${showFilters ? "" : "d-none"} d-lg-block`}>
                        <div className="filters">
                            {!q && (
                                <>
                                    <h2 className="filter-title">Departments</h2>
                                    <ul className="list-unstyled mb-4">
                                        <li>
                                            <Link to={`/category/all${keepFilters()}`}
                                                className={`filter-link ${slug === "all" ? "active" : ""}`}>
                                                All products
                                            </Link>
                                        </li>
                                        {categories.map(cat => (
                                            <li key={cat.slug}>
                                                <Link to={`/category/${cat.slug}${keepFilters()}`}
                                                    className={`filter-link ${slug === cat.slug ? "active" : ""}`}>
                                                    <span className="dot" style={{ background: cat.color }}></span>
                                                    {cat.name}
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>
                                </>
                            )}

                            <h2 className="filter-title">Price</h2>
                            <div className="form-check">
                                <input className="form-check-input" type="radio" name="price" id="price-any"
                                    checked={!maxPrice} onChange={() => updateParams({ max: "", page: "" })} />
                                <label className="form-check-label" htmlFor="price-any">Any price</label>
                            </div>
                            {priceLimits.map(limit => (
                                <div className="form-check" key={limit}>
                                    <input className="form-check-input" type="radio" name="price" id={`price-${limit}`}
                                        checked={maxPrice === limit}
                                        onChange={() => updateParams({ max: limit, page: "" })} />
                                    <label className="form-check-label" htmlFor={`price-${limit}`}>Under ${limit}</label>
                                </div>
                            ))}

                            <h2 className="filter-title mt-4">Deals</h2>
                            <div className="form-check form-switch">
                                <input className="form-check-input" type="checkbox" role="switch" id="dealsOnly"
                                    checked={dealsOnly}
                                    onChange={(e) => updateParams({ deals: e.target.checked ? "1" : "", page: "" })} />
                                <label className="form-check-label" htmlFor="dealsOnly">On sale only</label>
                            </div>
                        </div>
                    </aside>

                    <div className="col-lg-9">
                        {loading && <Loader />}

                        {!loading && result.failed && (
                            <div className="alert alert-warning">
                                We could not load the products. Check your internet connection and try again.
                            </div>
                        )}

                        {!loading && !result.failed && pageItems.length === 0 && (
                            <div className="text-center py-5">
                                <i className="bi bi-search display-3 text-secondary"></i>
                                <h2 className="h4 mt-3">Nothing matches that</h2>
                                <p className="text-secondary">Try another word, or loosen the filters.</p>
                                <Link to="/category/all" className="btn btn-brand">Browse all products</Link>
                            </div>
                        )}

                        <div className="row g-4">
                            {pageItems.map(product => (
                                <div className="col-6 col-md-4" key={product.id}>
                                    <ProductCard product={product} />
                                </div>
                            ))}
                        </div>

                        <Pagination page={currentPage} totalPages={totalPages} onChange={changePage} />
                    </div>
                </div>
            </div>
        </>
    );
}

export default Products;
