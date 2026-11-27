import { Link } from "react-router-dom";

function NotMatch() {
    return (
        <>
            <div className="container text-center py-5 my-5">
                <i className="bi bi-signpost-split display-1 text-secondary"></i>
                <h1 className="fw-bold mt-3">This aisle does not exist</h1>
                <p className="text-secondary">The page you are looking for was moved or never existed.</p>
                <Link to="/" className="btn btn-brand px-4">Back to the shop</Link>
            </div>
        </>
    );
}

export default NotMatch;
