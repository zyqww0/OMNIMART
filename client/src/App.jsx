import React, { Suspense, useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import Loader from "./components/Loader";
import ProtectedRoute from "./components/ProtectedRoute";

const Home = React.lazy(() => import("./pages/Home"))
const Products = React.lazy(() => import("./pages/Products"))
const Details = React.lazy(() => import("./pages/Details"))
const Cart = React.lazy(() => import("./pages/Cart"))
const Wishlist = React.lazy(() => import("./pages/Wishlist"))
const Checkout = React.lazy(() => import("./pages/Checkout"))
const Orders = React.lazy(() => import("./pages/Orders"))
const Login = React.lazy(() => import("./pages/Login"))
const Register = React.lazy(() => import("./pages/Register"))
const NotMatch = React.lazy(() => import("./components/NotMatch"))

// every new page should start from the top
function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

function App() {
  return (
    <>
      <ScrollToTop />
      <div className="d-flex flex-column min-vh-100">
        <Navbar />
        <main className="flex-grow-1">
          <Suspense fallback={<Loader />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/category/:slug" element={<Products />} />
              <Route path="/search" element={<Products />} />
              <Route path="/product/:id" element={<Details />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/wishlist" element={<Wishlist />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />

              {/* only for logged in users */}
              <Route path="/checkout" element={<ProtectedRoute><Checkout /></ProtectedRoute>} />
              <Route path="/orders" element={<ProtectedRoute><Orders /></ProtectedRoute>} />

              <Route path="*" element={<NotMatch />} />
            </Routes>
          </Suspense>
        </main>
        <Footer />
      </div>
    </>
  );
}

export default App;
