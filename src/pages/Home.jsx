import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";

function Home() {
  return (
    <>
      <Navbar />

      {/* Hero Section */}
      <div
        className="container py-5"
        style={{ minHeight: "75vh" }}
      >
        <div className="row align-items-center">

          <div className="col-md-6">
            <h1
              className="fw-bold"
              style={{
                fontSize: "55px",
                color: "#1E3A8A",
              }}
            >
              Shop Smart.
              <br />
              Shop Better.
            </h1>

            <p
              className="lead mt-4"
              style={{ color: "#555" }}
            >
              Welcome to <strong>ShopEase</strong>, your one-stop destination
              for premium electronics, gadgets and accessories at
              affordable prices.
            </p>

            <Link
              to="/products"
              className="btn btn-primary btn-lg mt-3 px-4"
              style={{
                borderRadius: "30px",
              }}
            >
              Shop Now →
            </Link>
          </div>

          <div className="col-md-6 text-center">
            <img
              src="https://cdn-icons-png.flaticon.com/512/869/869636.png"
              alt="Shopping"
              className="img-fluid"
              style={{
                maxHeight: "420px",
              }}
            />
          </div>

        </div>
      </div>

      {/* Features */}

      <div
        className="container pb-5"
      >

        <h2 className="text-center fw-bold mb-5">
          Why Choose ShopEase?
        </h2>

        <div className="row g-4">

          <div className="col-md-4">
            <div
              className="card border-0 shadow h-100 text-center p-4"
              style={{ borderRadius: "20px" }}
            >
              <h1>🚚</h1>

              <h4>Fast Delivery</h4>

              <p>
                Quick and reliable delivery
                right to your doorstep.
              </p>
            </div>
          </div>

          <div className="col-md-4">
            <div
              className="card border-0 shadow h-100 text-center p-4"
              style={{ borderRadius: "20px" }}
            >
              <h1>💳</h1>

              <h4>Secure Payments</h4>

              <p>
                Safe online transactions
                with trusted payment methods.
              </p>
            </div>
          </div>

          <div className="col-md-4">
            <div
              className="card border-0 shadow h-100 text-center p-4"
              style={{ borderRadius: "20px" }}
            >
              <h1>⭐</h1>

              <h4>Premium Quality</h4>

              <p>
                Carefully selected products
                from trusted brands.
              </p>
            </div>
          </div>

        </div>

      </div>

      {/* Footer */}

      <footer
        className="text-center py-4"
        style={{
          background: "#F8F9FA",
          borderTop: "1px solid #ddd",
        }}
      >
        <h5 style={{ color: "#1E3A8A" }}>
          ShopEase
        </h5>

        <p className="text-muted mb-0">
          © 2026 ShopEase | Built with React.js & Bootstrap
        </p>
      </footer>
    </>
  );
}

export default Home;