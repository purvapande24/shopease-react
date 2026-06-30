import { useParams, Link } from "react-router-dom";
import { useContext } from "react";
import Navbar from "../components/Navbar";
import products from "../data/products";
import { CartContext } from "../context/CartContext";

function ProductDetails() {
  const { id } = useParams();

  const { addToCart } = useContext(CartContext);

  const product = products.find(
    (item) => item.id === parseInt(id)
  );

  if (!product) {
    return (
      <>
        <Navbar />
        <div className="container mt-5">
          <h2>Product not found</h2>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />

      <div className="container py-5">

        <div className="row">

          <div className="col-lg-6 mb-4">

            <div
              className="card border-0 shadow p-4"
              style={{ borderRadius: "20px" }}
            >
              <img
                src={product.image}
                alt={product.name}
                style={{
                  width: "100%",
                  height: "420px",
                  objectFit: "contain",
                }}
              />
            </div>

          </div>

          <div className="col-lg-6">

            <h2 className="fw-bold">
              {product.name}
            </h2>

            <p className="text-muted">
              Category : {product.category}
            </p>

            <h4 className="text-warning">
              ⭐⭐⭐⭐⭐ (4.8)
            </h4>

            <h2
              className="text-success fw-bold my-3"
            >
              ₹{product.price}
            </h2>

            <p>
              Experience premium quality and excellent
              performance with this product.
              Carefully selected to provide durability,
              reliability and value for money.
            </p>

            <hr />

            <p>
              🚚 Free Delivery within 3-5 Days
            </p>

            <p>
              🔄 7 Days Easy Return
            </p>

            <p>
              🔒 100% Secure Payment
            </p>

            <button
              className="btn btn-primary btn-lg me-3"
              onClick={() => addToCart(product)}
            >
              🛒 Add to Cart
            </button>

            <Link
              to="/products"
              className="btn btn-outline-secondary btn-lg"
            >
              Back
            </Link>

          </div>

        </div>

      </div>
    </>
  );
}

export default ProductDetails;