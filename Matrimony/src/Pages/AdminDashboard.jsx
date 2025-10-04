import { useState } from "react";
import Sidebar from "../Components/Sidebar";
import Header from "../Components/Header";
import DashboardHome from "../Components/DashboardHome";
import UserManagement from "../Components/UserManagement";

export default function AdminDashboard() {
  const [activeSection, setActiveSection] = useState("home"); // "home" or "users"

  const renderSection = () => {
    switch (activeSection) {
      case "home":
        return <DashboardHome />;
      case "users":
        return <UserManagement />;
      default:
        return <DashboardHome />;
    }
  };

  return (
    <div className="d-flex">
      {/* Sidebar */}
      <Sidebar activeSection={activeSection} setActiveSection={setActiveSection} />

      {/* Main content */}
      <div className="flex-grow-1">
        <Header />
        <div className="p-4">{renderSection()}</div>
      </div>
    </div>
  );
}
