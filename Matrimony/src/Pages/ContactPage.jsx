import { useState } from "react";
import { Mail, Phone, MapPin, Send } from "lucide-react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Thank you ${formData.name}, we have received your message!`);
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <div className="min-vh-100 bg-light">
      {/* Hero Section */}
      <section
        className="py-5 text-center"
        style={{
          background: "linear-gradient(135deg, #ff6ec4, #7873f5, #42e695)",
          backgroundSize: "400% 400%",
          animation: "gradientAnim 15s ease infinite",
          color: "#fff",
        }}
      >
        <div className="container">
          <h1 className="display-5 fw-bold">Contact Us</h1>
          <p className="lead">
            We'd love to hear from you. Reach out with your queries or feedback!
          </p>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-5">
        <div className="container">
          <div className="row g-5">
            {/* Left - Form */}
            <div className="col-lg-7">
              <div
                className="card shadow-lg border-0 rounded-4 overflow-hidden"
                style={{
                  background: "linear-gradient(135deg, #ff9a9e, #fad0c4, #fbc2eb)",
                  backgroundSize: "300% 300%",
                  animation: "gradientAnim 20s ease infinite",
                }}
              >
                <div className="card-body p-5">
                  <h4 className="fw-bold mb-4 text-dark">Send us a message</h4>
                  <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                      <label className="form-label fw-semibold">Your Name</label>
                      <input
                        type="text"
                        className="form-control shadow-sm rounded-pill"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        placeholder="John Doe"
                        style={{
                          border: "2px solid #ff6ec4",
                          boxShadow: "0 0 10px rgba(255,110,196,0.5)",
                        }}
                      />
                    </div>
                    <div className="mb-3">
                      <label className="form-label fw-semibold">Your Email</label>
                      <input
                        type="email"
                        className="form-control shadow-sm rounded-pill"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        placeholder="example@email.com"
                        style={{
                          border: "2px solid #42e695",
                          boxShadow: "0 0 10px rgba(66,230,149,0.5)",
                        }}
                      />
                    </div>
                    <div className="mb-3">
                      <label className="form-label fw-semibold">Message</label>
                      <textarea
                        className="form-control shadow-sm rounded-3"
                        rows="5"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        placeholder="Write your message here..."
                        style={{
                          border: "2px solid #7873f5",
                          boxShadow: "0 0 10px rgba(120,115,245,0.5)",
                        }}
                      ></textarea>
                    </div>
                    <button
                      type="submit"
                      className="btn btn-lg text-white fw-bold d-flex align-items-center justify-content-center"
                      style={{
                        background: "linear-gradient(to right, #ff6ec4, #42e695, #7873f5)",
                        padding: "0.75rem 2rem",
                        borderRadius: "50px",
                        fontSize: "1.1rem",
                        boxShadow: "0 0 15px rgba(0,0,0,0.2)",
                        transition: "0.3s",
                      }}
                      onMouseOver={(e) =>
                        (e.currentTarget.style.background =
                          "linear-gradient(to right, #7873f5, #ff6ec4, #42e695)")
                      }
                      onMouseOut={(e) =>
                        (e.currentTarget.style.background =
                          "linear-gradient(to right, #ff6ec4, #42e695, #7873f5)")
                      }
                    >
                      Send Message <Send size={18} className="ms-2" />
                    </button>
                  </form>
                </div>
              </div>
            </div>

            {/* Right - Contact Info */}
            <div className="col-lg-5">
              <div
                className="p-5 shadow-lg rounded-4 text-white text-center"
                style={{
                  background: "linear-gradient(135deg, #42e695, #ff6ec4, #fbc2eb)",
                  backgroundSize: "300% 300%",
                  animation: "gradientAnim 18s ease infinite",
                }}
              >
                <h5 className="fw-bold mb-4">Get in touch</h5>
                <p className="d-flex align-items-center justify-content-center mb-3">
                  <span className="me-2 bg-white text-dark rounded-circle p-2">
                    <Mail />
                  </span>{" "}
                  support@perfectmatch.com
                </p>
                <p className="d-flex align-items-center justify-content-center mb-3">
                  <span className="me-2 bg-white text-dark rounded-circle p-2">
                    <Phone />
                  </span>{" "}
                  +91 98765 43210
                </p>
                <p className="d-flex align-items-center justify-content-center mb-3">
                  <span className="me-2 bg-white text-dark rounded-circle p-2">
                    <MapPin />
                  </span>{" "}
                  Chennai, Tamil Nadu, India
                </p>
                <hr className="border-white" />
                <p className="small">
                  Available 24/7. Our support team will respond to you as soon as possible.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gradient Animation Keyframes */}
      <style>{`
        @keyframes gradientAnim {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
      `}</style>
    </div>
  );
}
