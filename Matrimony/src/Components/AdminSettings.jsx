import { useState, useEffect } from "react";
import { Bell, X } from "lucide-react";

export default function AdminSettings() {
  const [showModal, setShowModal] = useState(false);
  const [notifications, setNotifications] = useState([]);

  // Simulate fetching notifications from users
  useEffect(() => {
    // Example user notifications
    const demoNotifications = [
      { id: 1, name: "Priya Sharma", message: "Updated profile info", date: "2025-10-07 08:30" },
      { id: 2, name: "Arjun Kumar", message: "Sent a message to admin", date: "2025-10-06 17:45" },
      { id: 3, name: "Ananya Verma", message: "Requested premium feature", date: "2025-10-05 12:10" },
    ];
    setNotifications(demoNotifications);
  }, []);

  const handleDeleteNotification = (id) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  return (
    <div className="container py-5 text-center">
      <h2 className="mb-4 d-flex align-items-center justify-content-center gap-2">
        <Bell size={24} /> User Notifications
      </h2>

      <button
        className="btn btn-danger"
        onClick={() => setShowModal(true)}
      >
        View Notifications
      </button>

      {/* Modal */}
      {showModal && (
        <div
          className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center"
          style={{
            backgroundColor: "rgba(0, 0, 0, 0.5)",
            zIndex: 9999,
          }}
        >
          <div className="card p-4 shadow-lg" style={{ width: "500px", maxHeight: "80vh", overflowY: "auto" }}>
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h5 className="m-0 d-flex align-items-center gap-2">
                <Bell size={18} /> Notifications
              </h5>
              <button
                className="btn btn-sm btn-outline-secondary"
                onClick={() => setShowModal(false)}
              >
                <X size={16} />
              </button>
            </div>

            {notifications.length === 0 && (
              <p className="text-muted text-center">No notifications available</p>
            )}

            {notifications.map((n) => (
              <div
                key={n.id}
                className="d-flex justify-content-between align-items-start mb-3 p-2 border rounded"
              >
                <div className="text-start">
                  <strong>{n.name}</strong>
                  <p className="mb-1">{n.message}</p>
                  <small className="text-muted">{n.date}</small>
                </div>
                <button
                  className="btn btn-sm btn-outline-danger"
                  onClick={() => handleDeleteNotification(n.id)}
                >
                  <X size={14} />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
