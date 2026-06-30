import Navbar from "../components/Navbar";

function Contact() {
  return (
    <>
      <Navbar />

      <div className="container py-5">

        <div className="text-center mb-5">
          <h1 className="fw-bold" style={{ color: "#1E3A8A" }}>
            Contact Us
          </h1>

          <p className="text-muted">
            We'd love to hear from you. Get in touch with us anytime.
          </p>
        </div>

        <div className="row">

          {/* Contact Information */}
          <div className="col-md-5 mb-4">
            <div className="card border-0 shadow p-4 h-100">

              <h4 className="mb-4">Get in Touch</h4>

              <p>📍 Akola, Maharashtra, India</p>

              <p>📞 +91 98765 43210</p>

              <p>📧 support@shopease.com</p>

              <p>🕒 Mon - Sat | 9:00 AM - 7:00 PM</p>

            </div>
          </div>

          {/* Contact Form */}
          <div className="col-md-7">
            <div className="card border-0 shadow p-4">

              <h4 className="mb-4">Send us a Message</h4>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  alert("Thank you! Your message has been sent successfully.");
                }}
              >
                <div className="mb-3">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Your Name"
                    required
                  />
                </div>

                <div className="mb-3">
                  <input
                    type="email"
                    className="form-control"
                    placeholder="Your Email"
                    required
                  />
                </div>

                <div className="mb-3">
                  <textarea
                    className="form-control"
                    rows="5"
                    placeholder="Your Message"
                    required
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="btn btn-primary"
                >
                  Send Message
                </button>

              </form>

            </div>
          </div>

        </div>

      </div>
    </>
  );
}

export default Contact;