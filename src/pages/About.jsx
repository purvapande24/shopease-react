import Navbar from "../components/Navbar";

function About() {
  return (
    <>
      <Navbar />

      <div className="container py-5">

        <div className="text-center mb-5">
          <h1 className="fw-bold" style={{ color: "#1E3A8A" }}>
            About ShopEase
          </h1>

          <p className="lead text-muted">
            ShopEase is your trusted online shopping destination for
            quality electronics, gadgets and accessories at affordable prices.
          </p>
        </div>

        <div className="row g-4">

          <div className="col-md-4">
            <div className="card border-0 shadow text-center p-4 h-100">
              <h1>🎯</h1>
              <h4>Our Mission</h4>
              <p>Deliver quality products with a simple and secure shopping experience.</p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card border-0 shadow text-center p-4 h-100">
              <h1>🌍</h1>
              <h4>Our Vision</h4>
              <p>To be a trusted destination for online shopping.</p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card border-0 shadow text-center p-4 h-100">
              <h1>⭐</h1>
              <h4>Why Choose Us?</h4>
              <p>Fast Delivery • Secure Payments • Premium Quality</p>
            </div>
          </div>

        </div>

      </div>
    </>
  );
}

export default About;