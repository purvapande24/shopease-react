import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';

function OrderConfirmation() {
  return (
    <>
      <Navbar />

      <div className="container text-center mt-5">
        <h1 className="text-success">
          🎉 Order Confirmed!
        </h1>

        <p className="mt-4 fs-5">
          Thank you for shopping with ShopEase.
          Your order has been placed successfully.
        </p>

        <Link
          to="/products"
          className="btn btn-primary mt-3"
        >
          Continue Shopping
        </Link>
      </div>
    </>
  );
}

export default OrderConfirmation;