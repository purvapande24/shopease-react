import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import products from "../data/products";

function Products() {
  return (
    <>
      <Navbar />

      <div className="container py-5">

        <h2
          className="text-center fw-bold mb-5"
          style={{ color: "#1E3A8A" }}
        >
          Our Products
        </h2>

        <div className="row">

          {products.map((product) => (

            <div
              className="col-lg-4 col-md-6 mb-4"
              key={product.id}
            >

              <div
                className="card h-100 border-0 shadow"
                style={{
                  borderRadius: "20px",
                  overflow: "hidden",
                  transition: "0.3s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-8px)";
                  e.currentTarget.style.boxShadow =
                    "0 15px 30px rgba(0,0,0,0.2)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "";
                }}
              >

                <div
                  style={{
                    height: "250px",
                    background: "#f8f9fa",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    padding: "15px",
                  }}
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    style={{
                      maxHeight: "220px",
                      maxWidth: "100%",
                      objectFit: "contain",
                    }}
                  />
                </div>

                <div className="card-body d-flex flex-column">

                  <h5 className="fw-bold">
                    {product.name}
                  </h5>

                  <p className="text-muted">
                    {product.category}
                  </p>

                  <h4
                    className="fw-bold"
                    style={{ color: "#198754" }}
                  >
                    ₹{product.price}
                  </h4>

                  <Link
                    to={`/product/${product.id}`}
                    className="btn btn-primary mt-auto"
                    style={{
                      borderRadius: "30px",
                    }}
                  >
                    View Details
                  </Link>

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>
    </>
  );
}

export default Products;