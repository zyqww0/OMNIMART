import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { getDepartment } from "../data/categories";
import { getPrices, money } from "../utils/price";
import Rating from "./Rating";

function ProductCard({ product }) {
    const { addToCart } = useCart()
    const { isInWishlist, toggleWishlist } = useWishlist()
    const [added, setAdded] = useState(false)

    const { price, oldPrice, discount } = getPrices(product)
    const wished = isInWishlist(product.id)
    const outOfStock = product.stock === 0
    const department = getDepartment(product.category)

    const handleAdd = () => {
        addToCart(product)
        setAdded(true)
        setTimeout(() => setAdded(false), 1200)
    }

    return (
        <>
            <div className="pcard h-100">
                <div className="pcard-img">
                    <Link to={`/product/${product.id}`}>
                        <img src={product.thumbnail} alt={product.title} loading="lazy" />
                    </Link>
                    {discount > 0 && <span className="sticker">-{discount}%</span>}
                    <button className="wish-btn" onClick={() => toggleWishlist(product)}
                        aria-label={wished ? "Remove from saved items" : "Save for later"}>
                        <i className={`bi ${wished ? "bi-heart-fill text-danger" : "bi-heart"}`}></i>
                    </button>
                </div>

                <div className="pcard-body">
                    {department && (
                        <div className="pcard-dept">
                            <span className="dot" style={{ background: department.color }}></span>
                            {department.name}
                        </div>
                    )}
                    <Link to={`/product/${product.id}`} className="product-title">
                        {product.title}
                    </Link>
                    {product.rating > 0 && <div className="mt-1"><Rating value={product.rating} /></div>}

                    <div className="pcard-price">
                        <span className="price-now">{money(price)}</span>
                        {oldPrice && <span className="price-old">{money(oldPrice)}</span>}
                    </div>

                    <button className={`btn btn-add ${added ? "added" : ""}`}
                        onClick={handleAdd} disabled={outOfStock}>
                        {outOfStock ? "Sold out" : added ? "Added to basket" : "Add to basket"}
                    </button>
                </div>
            </div>
        </>
    );
}

export default ProductCard;
