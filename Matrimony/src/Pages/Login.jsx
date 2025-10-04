import { useState, useEffect } from "react";
import { Heart, Mail, Lock, ArrowRight } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import "../Styles/Login.css";

export default function LoginPage() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [showSuccess, setShowSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get("registered") === "true") {
      setShowSuccess(true);
    }
  }, []);

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

 const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    // simulate login success (replace with your API call)
    setTimeout(() => {
      localStorage.setItem("role", formData.email === "harnisha@gmail.com" ? "admin" : "user");
      navigate("/dashboard");
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <div className="login-row">
          <div className="login-card">
            {/* Left side: form */}
            <div className="login-left p-4">
              <div className="login-logo mb-3">
                <Link to="/" className="d-flex align-items-center text-decoration-none">
                  <Heart size={32} className="me-2 text-danger" />
                  <span className="fs-4 fw-bold">PerfectMatch</span>
                </Link>
              </div>

              {showSuccess && (
                <div className="alert alert-success">
                  <strong>Registration successful!</strong> Please log in.
                </div>
              )}

              <h2 className="mb-2">Welcome Back</h2>
              <p className="mb-4">Sign in to continue your journey</p>

              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label">Email Address</label>
                  <div className="input-group">
                    <span className="input-group-text">
                      <Mail size={18} />
                    </span>
                    <input
                      type="email"
                      className="form-control"
                      placeholder="Enter your email"
                      value={formData.email}
                      onChange={(e) => handleInputChange("email", e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="mb-3">
                  <label className="form-label">Password</label>
                  <div className="input-group">
                    <span className="input-group-text">
                      <Lock size={18} />
                    </span>
                    <input
                      type="password"
                      className="form-control"
                      placeholder="Enter your password"
                      value={formData.password}
                      onChange={(e) => handleInputChange("password", e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="d-flex justify-content-between align-items-center mb-4">
                  <div className="form-check">
                    <input className="form-check-input" type="checkbox" id="rememberMe" />
                    <label className="form-check-label" htmlFor="rememberMe">
                      Remember me
                    </label>
                  </div>
                  <Link to="/forgot-password">Forgot Password?</Link>
                </div>

                <button
                  type="submit"
                  className="btn btn-danger w-100 d-flex justify-content-center align-items-center"
                  disabled={loading}
                >
                  {loading ? "Signing In..." : "Sign In"}{" "}
                  <ArrowRight size={18} className="ms-2" />
                </button>
              </form>

              <div className="mt-4 text-center">
                <span>Don't have an account? </span>
                <Link to="/register">Create Account</Link>
              </div>
            </div>

            {/* Right side: image */}
            <div className="login-right position-relative">
              <img
                src="https://images.pexels.com/photos/1024992/pexels-photo-1024992.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Happy couple"
                className="w-100 h-100 object-fit-cover"
              />
              <div className="login-overlay position-absolute top-0 start-0 w-100 h-100 d-flex flex-column justify-content-center align-items-center text-white text-center p-3">
                <h3>Find Your Perfect Match</h3>
                <p>Join thousands of couples who found love through our platform.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
