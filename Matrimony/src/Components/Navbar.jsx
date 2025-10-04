import { NavLink, Link } from "react-router-dom";
import { Heart } from "lucide-react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

export default function Navbar() {
  return (
    <>
      <nav className="navbar navbar-expand-lg bg-light shadow-sm fixed-top custom-navbar">
        <div className="container">
          {/* Brand */}
          <Link to="/" className="navbar-brand d-flex align-items-center gap-2 fw-bold">
            <Heart size={18} className="text-danger" /> PerfectMatch
          </Link>

          {/* Toggle button for mobile */}
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          {/* Links */}
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto gap-2">
              <li className="nav-item">
                <NavLink
                  to="/dashboard"
                  className={({ isActive }) =>
                    `nav-link fw-semibold text-dark ${isActive ? "active text-danger" : ""}`
                  }
                >
                  Dashboard
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink
                  to="/search"
                  className={({ isActive }) =>
                    `nav-link fw-semibold text-dark ${isActive ? "active text-danger" : ""}`
                  }
                >
                  Search
                </NavLink>
              </li>
               <li className="nav-item">
                <NavLink
                  to="/profile"
                  className={({ isActive }) =>
                    `nav-link fw-semibold text-dark ${isActive ? "active text-danger" : ""}`
                  }
                >
                  My Profile
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink
                  to="/premiumuser"
                  className={({ isActive }) =>
                    `nav-link fw-semibold text-dark ${isActive ? "active text-danger" : ""}`
                  }
                >
                  PremiumUsers
                </NavLink>
              </li>
             
              {/* Horoscope Matching Link */}
              <li className="nav-item">
                <NavLink
                  to="/horoscope-matching"
                  className={({ isActive }) =>
                    `nav-link fw-semibold text-dark ${isActive ? "active text-danger" : ""}`
                  }
                >
                  Horoscope Matching
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink
                  to="/"
                  className={({ isActive }) =>
                    `nav-link fw-semibold text-dark ${isActive ? "active text-danger" : ""}`
                  }
                >
                  Logout
                </NavLink>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Inline CSS for navbar */}
      <style>{`
        .custom-navbar {
          padding-top: 0.3rem !important;
          padding-bottom: 0.3rem !important;
          font-size: 0.9rem;
        }
        .custom-navbar .navbar-brand {
          font-size: 1rem;
        }
        .custom-navbar .nav-link {
          padding: 0.4rem 0.6rem !important;
        }
        .custom-navbar .navbar-toggler {
          padding: 0.25rem 0.5rem;
        }
      `}</style>
    </>
  );
}
