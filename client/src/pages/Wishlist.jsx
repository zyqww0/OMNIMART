import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import { useWishlist } from "../context/WishlistContext";

function Wishlist() {
    const { wishlist, clearWishlist } = useWishlist()

    if (wishlist.length === 0) {
        return (
            <div className="container text-center py-5 my-5">
                <i className="bi bi-heart display-1 text-secondary"></i>
                <h1 className="h3 fw-bold mt-3">Nothing saved yet</h1>
                <p className="text-secondary">Tap the heart on any product to keep it here for later.</p>
                <Link to="/category/all" className="btn btn-brand px-4">Browse products</Link>
            </div>
        )
    }

    return (
        <>
            <div className="container py-4">
                <div className="d-flex justify-content-between align-items-end mb-3">
                    <h1 className="section-title mb-0">Saved items ({wishlist.length})</h1>
                    <button className="btn btn-link text-danger p-0" onClick={clearWishlist}>Clear all</button>
                </div>

                <div className="row g-4">
                    {wishlist.map(product => (
                        <div className="col-6 col-md-4 col-lg-3" key={product.id}>
                            <ProductCard product={product} />
                        </div>
                    ))}
                </div>
            </div>
        </>
    );
}

export default Wishlist;
