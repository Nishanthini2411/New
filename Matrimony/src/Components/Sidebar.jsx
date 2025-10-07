// Sidebar.jsx
import { Users, Home, Settings, LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Sidebar({ activeSection, setActiveSection }) {
  const navigate = useNavigate();

  const handleClick = (section, path) => {
    setActiveSection(section);
    navigate(path);
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    sessionStorage.clear();
    navigate("/login");
  };

  return (
    <div
      className="bg-dark text-white vh-100 p-3 d-flex flex-column justify-content-between"
      style={{
        width: "220px",
        position: "fixed",
        top: 0,
        left: 0,
        overflowY: "auto",
      }}
    >
      <div>
        <h3 className="mb-4">Admin Panel</h3>
        <ul className="list-unstyled">
          <li
            className={`mb-2 p-2 rounded ${activeSection === "home" ? "bg-danger" : ""}`}
            onClick={() => handleClick("home", "/dashboardhome")}
            style={{ cursor: "pointer" }}
          >
            <Home size={18} className="me-2" /> Dashboard Home
          </li>

          <li
            className={`mb-2 p-2 rounded ${activeSection === "users" ? "bg-danger" : ""}`}
            onClick={() => handleClick("users", "/usermanagement")}
            style={{ cursor: "pointer" }}
          >
            <Users size={18} className="me-2" /> User Management
          </li>

          <li
            className={`mb-2 p-2 rounded ${activeSection === "settings" ? "bg-danger" : ""}`}
            onClick={() => handleClick("settings", "/adminsettings")}
            style={{ cursor: "pointer" }}
          >
            <Settings size={18} className="me-2" /> Admin Settings
          </li>
        </ul>
      </div>

      <div>
        <hr className="text-secondary" />
        <button
          onClick={handleLogout}
          className="btn btn-outline-light w-100 d-flex align-items-center justify-content-center gap-2"
        >
          <LogOut size={18} /> Logout
        </button>
      </div>
    </div>
  );
}
