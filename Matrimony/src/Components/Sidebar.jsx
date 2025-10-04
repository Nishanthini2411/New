import { Users, Home, Settings } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Sidebar({ activeSection, setActiveSection }) {
  const navigate = useNavigate();

  const handleClick = (section, path) => {
    setActiveSection(section);
    navigate(path); // Navigate to the route
  };

  return (
    <div className="bg-dark text-white vh-100 p-3" style={{ width: "220px" }}>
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
          onClick={() => handleClick("settings", "/premiumuser")}
          style={{ cursor: "pointer" }}
        >
          <Settings size={18} className="me-2" /> Admin Settings
        </li>
      </ul>
    </div>
  );
}
