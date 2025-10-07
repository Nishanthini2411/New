import { Heart, Shield, Users, Search, Star, ArrowRight, Menu, User } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function HomePage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();
  

  // Simulated login status (you can replace this with context or auth state)
  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";

  const features = [
    {
      icon: <Shield className="w-8 h-8 text-pink-600" />,
      title: "Verified Profiles",
      description: "All profiles are manually verified for authenticity and security"
    },
    {
      icon: <Search className="w-8 h-8 text-pink-600" />,
      title: "Advanced Search",
      description: "Find your perfect match with detailed filters and preferences"
    },
    {
      icon: <Heart className="w-8 h-8 text-pink-600" />,
      title: "Privacy Protection",
      description: "Your personal information is secure and protected"
    }
  ];

  const testimonials = [
    {
      name: "Priya & Arjun",
      location: "Mumbai",
      story: "We found each other through this platform and got married last year. Thank you for helping us find true love!",
      image: "https://images.pexels.com/photos/1024993/pexels-photo-1024993.jpeg?auto=compress&cs=tinysrgb&w=400"
    },
    {
      name: "Sneha & Rahul",
      location: "Delhi",
      story: "The detailed profiles and advanced search helped us find our perfect match. Highly recommended!",
      image: "https://images.pexels.com/photos/1024992/pexels-photo-1024992.jpeg?auto=compress&cs=tinysrgb&w=400"
    }
  ];

  // Handle search button click
  const handleBrowseProfiles = () => {
    if (isLoggedIn) {
      navigate("/search");
    } else {
      alert("Please login first to browse profiles!");
      navigate("/login");
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm fixed-top">
        <div className="container">
          <a className="navbar-brand fw-bold text-pink-600" href="/">
            <Heart className="d-inline-block me-2" size={24} />
            PerfectMatch
          </a>
          <button
            className="navbar-toggler border-0"
            type="button"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <Menu size={24} />
          </button>
          <div className={`collapse navbar-collapse ${isMenuOpen ? "show" : ""}`}>
            <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
              <li className="nav-item"><a className="nav-link" href="/">Home</a></li>
              <li className="nav-item"><a className="nav-link" href="/storiespage">Success Stories</a></li>
              <li className="nav-item"><a className="nav-link" href="/login">Login</a></li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-pink-50 to-purple-50 pt-5 mt-5">
        <div className="container py-5">
          <div className="row align-items-end">
            {/* Left Text */}
            <div className="col-lg-6 d-flex align-items-end">
              <div className="pb-4">
                <h1 className="display-4 fw-bold text-dark mb-4">
                  Find Your Perfect <span className="text-pink-600">Life Partner</span>
                </h1>
                <p className="lead text-muted mb-4">
                  Join thousands of verified profiles and find your soulmate.
                </p>
                <div className="d-flex flex-column flex-sm-row gap-3">
                  <a href="/register" className="btn btn-pink-600 btn-lg text-white px-4 py-3">
                    Register Free <ArrowRight className="ms-2" size={20} />
                  </a>
                  <button
                    onClick={handleBrowseProfiles}
                    className="btn btn-outline-pink-600 btn-lg px-4 py-3"
                  >
                    Browse Profiles
                  </button>
                </div>
              </div>
            </div>
            {/* Right Image */}
            <div className="col-lg-5 text-center">
              <img
                src="https://images.pexels.com/photos/1024993/pexels-photo-1024993.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Happy couple"
                className="img-fluid rounded-3 shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-5">
        <div className="container">
          <div className="d-flex justify-content-center flex-wrap gap-5">
            {features.map((feature, index) => (
              <div
                key={index}
                className="card border-0 shadow-sm text-center"
                style={{ width: "250px" }}
              >
                <div className="card-body">
                  {feature.icon}
                  <h5 className="fw-bold mt-3">{feature.title}</h5>
                  <p className="text-muted">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="py-5 bg-light">
        <div className="container">
          <div className="d-flex justify-content-center flex-wrap gap-4">
            {testimonials.map((t, i) => (
              <div
                key={i}
                className="card shadow-sm h-100 border-0"
                style={{ flex: "1 1 45%", minWidth: "300px" }}
              >
                <div className="card-body">
                  <div className="d-flex align-items-center mb-3">
                    <img
                      src={t.image}
                      alt={t.name}
                      className="rounded-circle me-3"
                      width="60"
                      height="60"
                    />
                    <div>
                      <h6 className="fw-bold mb-0">{t.name}</h6>
                      <small className="text-muted">{t.location}</small>
                    </div>
                  </div>
                  <p className="text-muted">"{t.story}"</p>
                  <div className="text-warning">
                    {[...Array(5)].map((_, j) => (
                      <Star key={j} size={16} fill="currentColor" />
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-dark text-light py-5">
        <div className="container">
          <div className="row">
            <div className="col-lg-4">
              <h5 className="fw-bold text-white">
                <Heart className="me-2" size={20} />
                PerfectMatch
              </h5>
              <p className="text-light opacity-75">Connecting hearts since 2020.</p>
            </div>
            <div className="col-lg-2">
              <h6 className="fw-bold text-white">Quick Links</h6>
              <ul className="list-unstyled">
                <li><a href="/" className="text-light opacity-75">Home</a></li>
                <li><a href="/login" className="text-light opacity-75">Login</a></li>
                <li><a href="/register" className="text-light opacity-75">Register</a></li>
              </ul>
            </div>
            <div className="col-lg-3">
              <h6 className="fw-bold text-white">Support</h6>
              <ul className="list-unstyled">
                <li><a href="/help" className="text-light opacity-75">Help Center</a></li>
                <li><a href="/contact" className="text-light opacity-75">Contact Us</a></li>
                <li><a href="/privacy" className="text-light opacity-75">Privacy Policy</a></li>
                <li><a href="/terms" className="text-light opacity-75">Terms of Service</a></li>
              </ul>
            </div>
            <div className="col-lg-3">
              <h6 className="fw-bold text-white">Contact Info</h6>
              <p className="text-light opacity-75">support@perfectmatch.com</p>
              <p className="text-light opacity-75">+91 98765 43210</p>
              <p className="text-light opacity-75">Available 24/7</p>
            </div>
          </div>
          <hr className="border-light opacity-50" />
          <p className="text-center text-light opacity-75 mb-0">© 2025 PerfectMatch. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
