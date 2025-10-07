// DashboardHome.jsx
import { useState } from "react";

export default function DashboardHome() {
  const stats = [
    { title: "Total Users", value: 1500, key: "total", color: "primary" },
    { title: "Active Today", value: 320, key: "active", color: "success" },
    { title: "New Registrations", value: 45, key: "new", color: "info" },
    { title: "Divorce Users", value: 12, key: "divorce", color: "warning" },
    { title: "Premium Users", value: 85, key: "premium", color: "danger" },
  ];

  const recentUsers = [
    { id: 1, name: "Priya Sharma", status: "Active", type: "premium", date: "2025-10-05" },
    { id: 2, name: "Arjun Kumar", status: "Divorced", type: "divorce", date: "2025-10-04" },
    { id: 3, name: "Ananya Verma", status: "New", type: "new", date: "2025-10-07" },
    { id: 4, name: "Rohit Singh", status: "Active", type: "total", date: "2025-10-06" },
    { id: 5, name: "Sneha Patel", status: "Premium", type: "premium", date: "2025-10-03" },
  ];

  const [selectedStat, setSelectedStat] = useState("total");
  const [selectedUser, setSelectedUser] = useState(null);

  const filteredUsers = recentUsers.filter((user) => {
    if (selectedStat === "total") return true;
    if (selectedStat === "active") return user.status === "Active";
    if (selectedStat === "new") return user.status === "New";
    if (selectedStat === "divorce") return user.type === "divorce";
    if (selectedStat === "premium") return user.type === "premium";
    return true;
  });

  return (
    <div style={{ marginLeft: "240px", padding: "20px" }}>
      {/* Dashboard Cards */}
      <div className="row g-3 mb-4">
        {stats.map((stat, idx) => (
          <div key={idx} className="col-md-3 col-sm-6">
            <div
              className={`card text-center p-3 shadow-sm border-${stat.color} ${
                selectedStat === stat.key ? "bg-light" : ""
              }`}
              style={{ cursor: "pointer", transition: "transform 0.2s" }}
              onClick={() => setSelectedStat(stat.key)}
              onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
              onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
            >
              <h6 className={`text-${stat.color} mb-2`}>{stat.title}</h6>
              <h3 className={`fw-bold text-${stat.color}`}>{stat.value}</h3>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Users Section */}
      <h5 className="fw-bold mb-3">
        Recent Users <span className="text-muted">({selectedStat.toUpperCase()})</span>
      </h5>
      {filteredUsers.length === 0 ? (
        <p className="text-muted">No users found for this category.</p>
      ) : (
        <div className="d-flex gap-3 overflow-auto pb-3">
          {filteredUsers.map((user) => (
            <div
              key={user.id}
              className={`card flex-shrink-0 p-3 shadow-sm ${
                selectedUser?.id === user.id ? "border-primary" : ""
              }`}
              style={{ width: "220px", cursor: "pointer" }}
              onClick={() => setSelectedUser(user)}
            >
              <div className="text-center mb-2">
                <div
                  className="rounded-circle bg-secondary mb-2"
                  style={{ width: "60px", height: "60px", lineHeight: "60px" }}
                >
                  {user.name[0]}
                </div>
                <h6 className="fw-bold mb-1">{user.name}</h6>
                <span
                  className={`badge ${
                    user.status === "Active"
                      ? "bg-success"
                      : user.status === "New"
                      ? "bg-info"
                      : user.status === "Premium"
                      ? "bg-danger"
                      : user.status === "Divorced"
                      ? "bg-warning text-dark"
                      : "bg-secondary"
                  }`}
                >
                  {user.status}
                </span>
              </div>
              <p className="text-center text-muted mb-0">Registered: {user.date}</p>
            </div>
          ))}
        </div>
      )}

      {/* Selected User Details */}
      {selectedUser && (
        <div className="card shadow-sm mt-4">
          <div className="card-body">
            <h5 className="fw-bold mb-3">User Details</h5>
            <p>
              <strong>Name:</strong> {selectedUser.name}
            </p>
            <p>
              <strong>Status:</strong>{" "}
              <span
                className={`badge ${
                  selectedUser.status === "Active"
                    ? "bg-success"
                    : selectedUser.status === "New"
                    ? "bg-info"
                    : selectedUser.status === "Premium"
                    ? "bg-danger"
                    : selectedUser.status === "Divorced"
                    ? "bg-warning text-dark"
                    : "bg-secondary"
                }`}
              >
                {selectedUser.status}
              </span>
            </p>
            <p>
              <strong>Date Registered:</strong> {selectedUser.date}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
