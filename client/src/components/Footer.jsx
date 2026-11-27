import { Link } from "react-router-dom";
import { categories } from "../data/categories";

function Footer() {
    return (
        <>
            <footer className="site-footer mt-5">
                <div className="container py-5">
                    <div className="row g-4">
                        <div className="col-lg-5">
                            <h5 className="brand mb-3"><i className="bi bi-shop"></i> Omni-Mart</h5>
                            <p className="mb-0 footer-text">
                                One shop with eight departments. Made with React, Bootstrap,
                                Express and MongoDB for our DEPI graduation project.
                            </p>
                        </div>
                        <div className="col-6 col-lg-3">
                            <h6 className="mb-3">Departments</h6>
                            <ul className="list-unstyled footer-text mb-0">
                                {categories.slice(0, 5).map(cat => (
                                    <li key={cat.slug} className="mb-1">
                                        <Link to={`/category/${cat.slug}`}>{cat.name}</Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="col-6 col-lg-4">
                            <h6 className="mb-3">Your account</h6>
                            <ul className="list-unstyled footer-text mb-0">
                                <li className="mb-1"><Link to="/cart">Basket</Link></li>
                                <li className="mb-1"><Link to="/wishlist">Saved items</Link></li>
                                <li className="mb-1"><Link to="/orders">My orders</Link></li>
                                <li className="mb-1"><Link to="/login">Log in</Link></li>
                            </ul>
                        </div>
                    </div>
                    <hr className="footer-line my-4" />
                    <p className="footer-text small mb-0">
                        © 2026 Omni-Mart. Product data comes from the free DummyJSON API.
                    </p>
                </div>
            </footer>
        </>
    );
}

export default Footer;
