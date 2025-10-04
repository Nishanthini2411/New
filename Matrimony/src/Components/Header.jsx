import { LogOut } from "lucide-react";

export default function Header() {
  return (
    <div className="d-flex justify-content-between align-items-center bg-light p-3 shadow-sm">
      <h4>Admin Dashboard</h4>
      <div>
        <span className="me-3">Hello, Admin</span>
        <button className="btn btn-outline-danger btn-sm">
          <LogOut size={16} className="me-1" /> Logout
        </button>
      </div>
    </div>
  );
}
