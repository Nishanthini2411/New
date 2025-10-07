import { useState } from "react";
import { X } from "lucide-react";

export default function UserManagement() {
  const [users, setUsers] = useState([
    { id: 1, name: "Priya Sharma", email: "priya@example.com", status: "Active" },
    { id: 2, name: "Arjun Kumar", email: "arjun@example.com", status: "Pending" },
    { id: 3, name: "Sneha Rao", email: "sneha@example.com", status: "Active" },
  ]);

  const [selectedUser, setSelectedUser] = useState(null);
  const [newStatus, setNewStatus] = useState("");

  const handleEdit = (user) => {
    setSelectedUser(user);
    setNewStatus(user.status);
  };

  const handleSave = () => {
    setUsers((prev) =>
      prev.map((u) =>
        u.id === selectedUser.id ? { ...u, status: newStatus } : u
      )
    );
    setSelectedUser(null);
  };

  const handleClose = () => {
    setSelectedUser(null);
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
                  className="btn btn-danger btn-sm me-2"
                  onClick={() =>
                    setUsers(users.filter((user) => user.id !== u.id))
                  }
                >
                  Delete
                </button>
                <button
                  className="btn btn-primary btn-sm"
                  onClick={() => handleEdit(u)}
                >
                  Edit
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Modal */}
      {selectedUser && (
        <div
          className="position-fixed top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center"
          style={{ background: "rgba(0,0,0,0.6)", zIndex: 1050 }}
        >
          <div
            className="card shadow-lg p-4"
            style={{ width: "350px", borderRadius: "12px" }}
          >
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h5 className="m-0">Edit User</h5>
              <X
                style={{ cursor: "pointer" }}
                onClick={handleClose}
              />
            </div>

            <p>
              <strong>Name:</strong> {selectedUser.name}
            </p>
            <p>
              <strong>Email:</strong> {selectedUser.email}
            </p>

            <div className="mb-3">
              <label className="form-label fw-bold">Status</label>
              <select
                className="form-select"
                value={newStatus}
                onChange={(e) => setNewStatus(e.target.value)}
              >
                <option>Active</option>
                <option>Pending</option>
                <option>Blocked</option>
              </select>
            </div>

            <div className="d-flex justify-content-end gap-2">
              <button className="btn btn-secondary" onClick={handleClose}>
                Cancel
              </button>
              <button className="btn btn-success" onClick={handleSave}>
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
