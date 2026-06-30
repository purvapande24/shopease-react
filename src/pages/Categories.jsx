import { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import products from '../data/products';

function Categories() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Electronics', 'Accessories'];

  const filteredProducts =
    selectedCategory === 'All'
      ? products
      : products.filter(
          (product) =>
            product.category === selectedCategory
        );

  return (
    <>
      <Navbar />

      <div className="container mt-5">
        <h2>Shop by Category</h2>

        <div className="mb-4">
          {categories.map((category) => (
            <button
              key={category}
              className={`btn me-2 ${
                selectedCategory === category
                  ? 'btn-primary'
                  : 'btn-outline-primary'
              }`}
              onClick={() =>
                setSelectedCategory(category)
              }
            >
              {category}
            </button>
          ))}
        </div>

        <div className="row">
          {filteredProducts.map((product) => (
            <div
              className="col-md-4 mb-4"
              key={product.id}
            >
              <div className="card h-100">
                <img
                  src={product.image}
                  className="card-img-top"
                  alt={product.name}
                />

                <div className="card-body">
                  <h5>{product.name}</h5>

                  <p>₹{product.price}</p>

                  <Link
                    to={`/product/${product.id}`}
                    className="btn btn-primary"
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

export default Categories;