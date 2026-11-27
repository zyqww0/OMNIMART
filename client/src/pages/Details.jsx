import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Loader from "../components/Loader";
import ProductCard from "../components/ProductCard";
import Rating from "../components/Rating";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { getDepartment } from "../data/categories";
import { getProduct, getRelated } from "../services/products.service";
import { getPrices, money } from "../utils/price";

// The wrapper gives each product its own state (quantity, selected image),
// so it resets when you open another product from "You may also like"
function Details() {
    const { id } = useParams()
    return <ProductView key={id} id={id} />
}

function ProductView({ id }) {
    const { addToCart } = useCart()
    const { isInWishlist, toggleWishlist } = useWishlist()

    const [result, setResult] = useState({ id: "", product: null, related: [], failed: false })
    const [activeImage, setActiveImage] = useState(0)
    const [qty, setQty] = useState(1)
    const [added, setAdded] = useState(false)

    const loading = result.id !== id

    useEffect(() => {
        let ignore = false

        getProduct(id)
            .then(async (product) => {
                const related = await getRelated(product.category, id).catch(() => [])
                if (!ignore) setResult({ id, product, related, failed: false })
            })
            .catch(() => { if (!ignore) setResult({ id, product: null, related: [], failed: true }) })

        return () => { ignore = true }
    }, [id])

    if (loading) return <Loader />

    if (result.failed) {
        return (
            <div className="container text-center py-5 my-5">
                <i className="bi bi-emoji-frown display-1 text-secondary"></i>
                <h1 className="h3 fw-bold mt-3">We could not find this product</h1>
                <Link to="/category/all" className="btn btn-brand mt-2">Browse all products</Link>
            </div>
        )
    }

    const { product, related } = result
    const { price, oldPrice, discount } = getPrices(product)
    const wished = isInWishlist(product.id)
    const outOfStock = product.stock === 0
    const department = getDepartment(product.category)
    const images = product.images && product.images.length > 0 ? product.images : [product.thumbnail]

    const handleAdd = () => {
        addToCart(product, qty)
        setAdded(true)
        setTimeout(() => setAdded(false), 1500)
    }

    return (
        <>
            <div className="container py-4">
                <nav aria-label="breadcrumb">
                    <ol className="breadcrumb small">
                        <li className="breadcrumb-item"><Link to="/">Home</Link></li>
                        <li className="breadcrumb-item">
                            {department
                                ? <Link to={`/category/${department.slug}`}>{department.name}</Link>
                                : <Link to="/category/all">Products</Link>}
                        </li>
                        <li className="breadcrumb-item active" aria-current="page">{product.title}</li>
                    </ol>
                </nav>

                <div className="row g-4 g-lg-5">
                    <div className="col-lg-6">
                        <div className="gallery">
                            {images.length > 1 && (
                                <div className="gallery-thumbs">
                                    {images.map((img, index) => (
                                        <button key={img} onClick={() => setActiveImage(index)}
                                            className={`gallery-thumb ${index === activeImage ? "active" : ""}`}
                                            aria-label={`Show image ${index + 1}`}>
                                            <img src={img} alt="" />
                                        </button>
                                    ))}
                                </div>
                            )}
                            <div className="gallery-main">
                                <img src={images[activeImage]} alt={product.title} />
                            </div>
                        </div>
                    </div>

                    <div className="col-lg-6">
                        {department && (
                            <div className="pcard-dept mb-1">
                                <span className="dot" style={{ background: department.color }}></span>
                                {department.name}{product.brand && ` · ${product.brand}`}
                            </div>
                        )}
                        <h1 className="h2 fw-bold">{product.title}</h1>
                        <div className="mb-3 d-flex align-items-center gap-2">
                            <Rating value={product.rating} />
                            {product.reviews && <span className="text-secondary small">({product.reviews.length} reviews)</span>}
                        </div>

                        <div className="d-flex align-items-center gap-3 mb-3">
                            <span className="price-big">{money(price)}</span>
                            {oldPrice && <span className="price-old fs-5">{money(oldPrice)}</span>}
                            {discount > 0 && <span className="sticker static">-{discount}%</span>}
                        </div>

                        <p>{product.description}</p>

                        <p className={`fw-semibold ${outOfStock ? "text-danger" : "text-success"}`}>
                            <i className={`bi ${outOfStock ? "bi-x-circle" : "bi-check-circle"} me-1`}></i>
                            {outOfStock ? "Out of stock" :
                                product.stock < 10 ? `Only ${product.stock} left` : "In stock"}
                        </p>

                        <div className="d-flex flex-wrap gap-3 align-items-center my-4">
                            <div className="qty-box">
                                <button onClick={() => setQty(Math.max(1, qty - 1))} aria-label="Decrease quantity">
                                    <i className="bi bi-dash"></i></button>
                                <span>{qty}</span>
                                <button onClick={() => setQty(qty + 1)} aria-label="Increase quantity">
                                    <i className="bi bi-plus"></i></button>
                            </div>

                            <button className={`btn btn-lg px-4 ${added ? "btn-success" : "btn-brand"}`}
                                onClick={handleAdd} disabled={outOfStock}>
                                <i className={`bi ${added ? "bi-check2" : "bi-basket3"} me-2`}></i>
                                {added ? "Added to basket" : "Add to basket"}
                            </button>

                            <button className="btn btn-lg btn-outline-dark" onClick={() => toggleWishlist(product)}>
                                <i className={`bi ${wished ? "bi-heart-fill text-danger" : "bi-heart"} me-2`}></i>
                                {wished ? "Saved" : "Save for later"}
                            </button>
                        </div>

                        <dl className="facts">
                            <div><dt>Department</dt><dd className="text-capitalize">{product.category.replace("-", " ")}</dd></div>
                            {product.sku && <div><dt>SKU</dt><dd>{product.sku}</dd></div>}
                            {product.shippingInformation && <div><dt>Shipping</dt><dd>{product.shippingInformation}</dd></div>}
                            {product.warrantyInformation && <div><dt>Warranty</dt><dd>{product.warrantyInformation}</dd></div>}
                            {product.returnPolicy && <div><dt>Returns</dt><dd>{product.returnPolicy}</dd></div>}
                        </dl>
                    </div>
                </div>

                {product.reviews && product.reviews.length > 0 && (
                    <section className="mt-5">
                        <h2 className="section-title">What buyers say</h2>
                        <div className="row g-4">
                            {product.reviews.map((review, index) => (
                                <div className="col-md-4" key={index}>
                                    <blockquote className="review">
                                        <Rating value={review.rating} />
                                        <p className="my-2">{review.comment}</p>
                                        <footer className="text-secondary small">
                                            {review.reviewerName}, {new Date(review.date).toLocaleDateString()}
                                        </footer>
                                    </blockquote>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {related.length > 0 && (
                    <section className="mt-5">
                        <h2 className="section-title">You may also like</h2>
                        <div className="row g-4">
                            {related.map(item => (
                                <div className="col-6 col-lg-3" key={item.id}>
                                    <ProductCard product={item} />
                                </div>
                            ))}
                        </div>
                    </section>
                )}
            </div>
        </>
    );
}

export default Details;
