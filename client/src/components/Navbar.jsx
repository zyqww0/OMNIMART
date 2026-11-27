import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { categories } from "../data/categories";

function Navbar() {
    const { user, logout } = useAuth()
    const { totalItems, clearCart } = useCart()
    const { wishlist, clearWishlist } = useWishlist()
    const navigate = useNavigate()

    const [term, setTerm] = useState("")
    const [open, setOpen] = useState(false)

    const closeMenu = () => setOpen(false)

    const handleSearch = (e) => {
        e.preventDefault()
        if (!term.trim()) return
        navigate(`/search?q=${encodeURIComponent(term.trim())}`)
        setTerm("")
        closeMenu()
    }

    const handleLogout = () => {
        logout()
        // the next person on this browser should not see this cart
        clearCart()
        clearWishlist()
        closeMenu()
        navigate("/")
    }

    return (
        <>
            <header className="site-header sticky-top">
                <nav className="navbar navbar-expand-lg py-2">
                    <div className="container">
                        <Link className="brand" to="/" onClick={closeMenu}>
                            <i className="bi bi-shop"></i> Omni-Mart
                        </Link>

                        <button className="navbar-toggler border-0 px-1" type="button"
                            aria-label="Toggle navigation"
                            onClick={() => setOpen(!open)}>
                            <i className={`bi ${open ? "bi-x-lg" : "bi-list"} fs-2`}></i>
                        </button>

                        <div className={`collapse navbar-collapse ${open ? "show" : ""}`}>
                            <form className="site-search my-3 my-lg-0 mx-lg-auto" onSubmit={handleSearch} role="search">
                                <i className="bi bi-search"></i>
                                <input type="search" placeholder="Search products"
                                    aria-label="Search products"
                                    value={term} onChange={(e) => setTerm(e.target.value)} />
                            </form>

                            <ul className="navbar-nav align-items-lg-center gap-lg-2">
                                <li className="nav-item dropdown">
                                    <a className="nav-link dropdown-toggle" href="#" role="button"
                                        data-bs-toggle="dropdown" aria-expanded="false">
                                        Departments
                                    </a>
                                    <ul className="dropdown-menu">
                                        <li>
                                            <Link className="dropdown-item" to="/category/all" onClick={closeMenu}>
                                                All products
                                            </Link>
                                        </li>
                                        <li><hr className="dropdown-divider" /></li>
                                        {categories.map(cat => (
                                            <li key={cat.slug}>
                                                <Link className="dropdown-item" to={`/category/${cat.slug}`} onClick={closeMenu}>
                                                    <span className="dot me-2" style={{ background: cat.color }}></span>{cat.name}
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>
                                </li>

                                <li className="nav-item">
                                    <NavLink className="nav-link" to="/wishlist" onClick={closeMenu}>
                                        <i className="bi bi-heart me-1"></i>Saved
                                        {wishlist.length > 0 && <span className="count">{wishlist.length}</span>}
                                    </NavLink>
                                </li>

                                <li className="nav-item">
                                    <NavLink className="nav-link" to="/cart" onClick={closeMenu}>
                                        <i className="bi bi-basket3 me-1"></i>Basket
                                        {totalItems > 0 && <span className="count">{totalItems}</span>}
                                    </NavLink>
                                </li>

                                {user ? (
                                    <li className="nav-item dropdown">
                                        <a className="nav-link dropdown-toggle" href="#" role="button"
                                            data-bs-toggle="dropdown" aria-expanded="false">
                                            <i className="bi bi-person-circle me-1"></i>{user.username}
                                        </a>
                                        <ul className="dropdown-menu dropdown-menu-end">
                                            <li><span className="dropdown-item-text small text-secondary">{user.email}</span></li>
                                            <li><hr className="dropdown-divider" /></li>
                                            <li>
                                                <Link className="dropdown-item" to="/orders" onClick={closeMenu}>
                                                    <i className="bi bi-box-seam me-2"></i>My orders
                                                </Link>
                                            </li>
                                            <li>
                                                <button className="dropdown-item" onClick={handleLogout}>
                                                    <i className="bi bi-box-arrow-right me-2"></i>Log out
                                                </button>
                                            </li>
                                        </ul>
                                    </li>
                                ) : (
                                    <li className="nav-item d-flex align-items-center gap-2 mt-2 mt-lg-0">
                                        <Link className="nav-link" to="/login" onClick={closeMenu}>Log in</Link>
                                        <Link className="btn btn-brand btn-sm px-3" to="/register" onClick={closeMenu}>Sign up</Link>
                                    </li>
                                )}
                            </ul>
                        </div>
                    </div>
                </nav>
                <div className="awning" aria-hidden="true"></div>
            </header>
        </>
    );
}

export default Navbar;
