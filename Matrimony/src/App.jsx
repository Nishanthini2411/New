import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./Components/Navbar";
import Sidebar from "./Components/Sidebar";
import LoginPage from "./Pages/Login";
import RegisterPage from "./Pages/Rejester.jsx";
import DashboardPage from "./Pages/DashboardPage";
import SearchPage from "./Pages/SearchPage";
import ProfilePage from "./Pages/ProfilePage";
import HomePage from "./Pages/Home.jsx";
import StoriesPage from "./Pages/StoriesPage.jsx";
import PremiumUsers from "./Pages/PremiumUsers";
// import HoroscopeMatching from "./Pages/HoroscopeMatching.jsx";
import { useState } from "react";
import DashboardHome from "./Components/DashboardHome.jsx";
import UserManagement from "./Components/UserManagement.jsx";
import AdminSettings from "./Components/AdminSettings.jsx";

// Layout component
function Layout({ children }) {
  const location = useLocation();
  const publicRoutes = ["/", "/login", "/register", "/storiespage"];

  const showLayout = !publicRoutes.includes(location.pathname);

  // Get role from localStorage or context (after login)
  const role = localStorage.getItem("role"); // "admin" or "user"

  const [activeSection, setActiveSection] = useState("home"); // for sidebar

  return (
    <>
      {showLayout && role === "admin" && (
        <div className="d-flex">
          <Sidebar activeSection={activeSection} setActiveSection={setActiveSection} />
          <div className="flex-grow-1 p-3">{children}</div>
        </div>
      )}

      {showLayout && role === "user" && <Navbar />}
      {(!showLayout || role === "user") && <div>{children}</div>}
    </>
  );
}

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          {/* Public Pages */}
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/storiespage" element={<StoriesPage/>} />

          {/* Protected Pages */}
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/premiumuser" element={<PremiumUsers />} />
          {/* <Route path="/horoscope-matching" element={<HoroscopeMatching />} /> */}

          {/* admin */}

          <Route path="/dashboardhome" element={<DashboardHome />} />
          <Route path="/usermanagement" element={<UserManagement />} />
          <Route path="/adminsettings" element={<AdminSettings />} />



        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
