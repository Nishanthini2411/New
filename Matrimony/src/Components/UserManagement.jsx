import { useState } from "react";

export default function UserManagement() {
  // Mock user data
  const [users, setUsers] = useState([
    { id: 1, name: "Priya Sharma", email: "priya@example.com", status: "Active" },
    { id: 2, name: "Arjun Kumar", email: "arjun@example.com", status: "Pending" },
    { id: 3, name: "Sneha Rao", email: "sneha@example.com", status: "Active" },
  ]);

  const handleAction = (userId, action) => {
    alert(`${action} action on user ID: ${userId} (frontend-only)`);
  };

  return (
    <div>
      <h5 className="mb-3">User Management</h5>
      <table className="table table-bordered table-hover">
        <thead className="table-dark">
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u.id}>
              <td>{u.id}</td>
              <td>{u.name}</td>
              <td>{u.email}</td>
              <td>{u.status}</td>
              <td>
                <button
                  className="btn btn-success btn-sm me-2"
                  onClick={() => handleAction(u.id, "Approve")}
                >
                  Approve
                </button>
                <button
                  className="btn btn-danger btn-sm me-2"
                  onClick={() => handleAction(u.id, "Delete")}
                >
                  Delete
                </button>
                <button
                  className="btn btn-primary btn-sm"
                  onClick={() => handleAction(u.id, "Edit")}
                >
                  Edit
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
