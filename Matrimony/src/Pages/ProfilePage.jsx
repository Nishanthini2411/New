import { useState, useEffect } from "react";
import { Edit, Camera, MapPin, Calendar, Briefcase, Bell, X } from "lucide-react";
import "../Styles/ProfilePage.css";

export default function ProfilePage() {
  const [profile, setProfile] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [showNotificationModal, setShowNotificationModal] = useState(false);
  const [notificationText, setNotificationText] = useState("");
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      setLoading(true);
      const demoProfile = {
        id: 1,
        firstName: "Priya",
        lastName: "Sharma",
        email: "priya.sharma@email.com",
        phone: "+94 74765 43210",
        age: 26,
        gender: "Female",
        height: "5'4\"",
        religion: "Hindu",
        caste: "Brahmin",
        maritalStatus: "Never Married",
        occupation: "Software Engineer",
        education: "B.Tech in Computer Science, IIT Delhi",
        city: "Bangalore",
        state: "Karnataka",
        country: "India",
        bio: "I'm a passionate software engineer who loves traveling, reading, and cooking. Looking for a life partner who shares similar values and interests.",
         profileImage: "https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg?auto=compress&cs=tinysrgb&w=400",
        partnerAgeMin: 24,
        partnerAgeMax: 30,
        partnerLocation: "Bangalore, Delhi, Mumbai",
        // verified: true,
        fatherName: "Ramesh Sharma",
        fatherOccupation: "Businessman",
        motherName: "Sita Sharma",
        motherOccupation: "Homemaker",
        siblings: 1,
        familyType: "Nuclear",
        familyValues: "Traditional",
        familyIncome: "15 LPA",
      };
      setProfile(demoProfile);
    } catch (error) {
      console.error("Error fetching profile:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = () => {
    setIsEditing(false);
    alert("Profile updated successfully!");
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => setProfile((prev) => ({ ...prev, profileImage: e.target.result }));
      reader.readAsDataURL(file);
    }
  };

  const handleSendNotification = () => {
    if (notificationText.trim() === "") return;
    setNotifications((prev) => [...prev, notificationText]);
    setNotificationText("");
    setShowNotificationModal(false);
    alert("Notification sent to admin!");
  };

  const editableClass = isEditing ? "bg-light border-primary" : "";

  if (loading) {
    return (
      <div className="min-h-screen bg-light d-flex align-items-center justify-content-center">
        <div className="text-center">
          <div className="spinner-border text-pink-600" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-3 text-muted">Loading profile...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-light position-relative">
      <div className="container py-4">
        <div className="row">
          {/* Profile Header */}
          <div className="col-12 mb-4">
            <div className="card border-0 shadow-sm">
              <div className="card-body p-4">
                <div className="row align-items-center">
                  <div className="col-md-3 text-center">
                    <div className="position-relative d-inline-block">
                      <img src={profile?.profileImage} alt="Profile" className="rounded-circle shadow profile-img" />
                      {isEditing && (
                        <div className="position-absolute bottom-0 end-0">
                          <label className="btn btn-pink-600 text-white btn-sm rounded-circle p-2" htmlFor="profileImage">
                            <Camera size={16} />
                          </label>
                          <input type="file" id="profileImage" className="d-none" accept="image/*" onChange={handleImageUpload} />
                        </div>
                      )}
                      {profile?.verified && <div className="position-absolute top-0 end-0"><span className="badge bg-success rounded-circle p-2">✓</span></div>}
                    </div>
                  </div>

                  <div className="col-md-6">
                    <h3 className="fw-bold mb-2">
                      <input
                        type="text"
                        className={`form-control border-0 fw-bold fs-4 p-0 ${editableClass}`}
                        value={profile?.firstName}
                        disabled={!isEditing}
                        onChange={(e) => setProfile({ ...profile, firstName: e.target.value })}
                      />{" "}
                      <input
                        type="text"
                        className={`form-control border-0 fw-bold fs-4 p-0 ${editableClass}`}
                        value={profile?.lastName}
                        disabled={!isEditing}
                        onChange={(e) => setProfile({ ...profile, lastName: e.target.value })}
                      />
                      {profile?.verified && <span className="badge bg-success ms-2">Verified</span>}
                    </h3>
                    <div className="text-muted mb-3">
                      <div className="d-flex align-items-center mb-1"><Calendar size={16} className="me-2" /> {profile?.age} years old</div>
                      <div className="d-flex align-items-center mb-1"><MapPin size={16} className="me-2" /> {profile?.city}, {profile?.state}</div>
                      <div className="d-flex align-items-center"><Briefcase size={16} className="me-2" /> {profile?.occupation}</div>
                    </div>
                    <textarea
                      className={`form-control border-0 p-0 text-muted ${editableClass}`}
                      rows="2"
                      value={profile?.bio}
                      disabled={!isEditing}
                      onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                    ></textarea>
                  </div>

                  <div className="col-md-3 text-end">
                    <button className={`btn ${isEditing ? "btn-success" : "btn-outline-pink-600"} mb-2 me-2`} onClick={isEditing ? handleSave : () => setIsEditing(true)}>
                      {isEditing ? "Save Changes" : <><Edit size={16} className="me-1" /> Edit Profile</>}
                    </button>
                    {isEditing && <button className="btn btn-outline-secondary ms-2 mb-2" onClick={() => setIsEditing(false)}>Cancel</button>}
                    <button className="btn btn-outline-warning mb-2" onClick={() => setShowNotificationModal(true)}>
                      <Bell size={16} className="me-1" /> Notification
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Profile Details */}
          <div className="col-12 mb-4">
            <div className="card border-0 shadow-sm">
              <div className="card-body p-4">
                {/* <h4 className="fw-bold mb-3">Profile Details</h4> */}

                {/* Personal Information */}
                <h5 className="fw-bold mb-3">Personal Information</h5>
                <div className="row g-3 mb-4">
                  {[
                    { label: "Email", value: "email" },
                    { label: "Phone", value: "phone" },
                    { label: "Height", value: "height" },
                    { label: "Religion", value: "religion" },
                    { label: "Caste", value: "caste" },
                  ].map((field, i) => (
                    <div className="col-12 col-md-12 col-lg-12" key={i}>
                      <label className="form-label fw-medium">{field.label}</label>
                      <input
                        type="text"
                        className={`form-control ${editableClass}`}
                        value={profile?.[field.value]}
                        disabled={!isEditing}
                        onChange={(e) => setProfile({ ...profile, [field.value]: e.target.value })}
                      />
                    </div>
                  ))}
                </div>

                {/* Professional Information */}
                <h5 className="fw-bold mb-3">Professional Information</h5>
                <div className="row g-3 mb-4">
                  {[
                    { label: "Occupation", value: "occupation" },
                    { label: "Education", value: "education" },
                  ].map((field, i) => (
                    <div className="col-12 col-md-12" key={i}>
                      <label className="form-label fw-medium">{field.label}</label>
                      <input
                        type="text"
                        className={`form-control ${editableClass}`}
                        value={profile?.[field.value]}
                        disabled={!isEditing}
                        onChange={(e) => setProfile({ ...profile, [field.value]: e.target.value })}
                      />
                    </div>
                  ))}
                </div>

                {/* About Me */}
                <h5 className="fw-bold mb-3">About Me</h5>
                <textarea
                  className={`form-control mb-12 ${editableClass}`}
                  rows="3"
                  value={profile?.bio}
                  disabled={!isEditing}
                  onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                ></textarea>

                {/* Family Details */}
                <h5 className="fw-bold mb-3">Family Details</h5>
                <div className="row g-3 mb-12">
                  {[
                    { label: "Father's Name", value: "fatherName" },
                    { label: "Father's Occupation", value: "fatherOccupation" },
                    { label: "Mother's Name", value: "motherName" },
                    { label: "Mother's Occupation", value: "motherOccupation" },
                    { label: "Siblings", value: "siblings", type: "number" },
                    { label: "Family Type", value: "familyType" },
                    { label: "Family Values", value: "familyValues" },
                    { label: "Family Income", value: "familyIncome" },
                  ].map((field, i) => (
                    <div className="col-12 col-md-12 col-lg-12" key={i}>
                      <label className="form-label fw-medium">{field.label}</label>
                      <input
                        type={field.type || "text"}
                        className={`form-control ${editableClass}`}
                        value={profile?.[field.value]}
                        disabled={!isEditing}
                        onChange={(e) => setProfile({ ...profile, [field.value]: e.target.value })}
                      />
                    </div>
                  ))}
                </div>

                {/* Partner Preferences */}
                <h5 className="fw-bold mb-3">Partner Preferences</h5>
                <div className="row g-3">
                  {[
                    { label: "Age Min", value: "partnerAgeMin", type: "number" },
                    { label: "Age Max", value: "partnerAgeMax", type: "number" },
                  ].map((field, i) => (
                    <div className="col-12 col-md-12" key={i}>
                      <label className="form-label fw-medium">{field.label}</label>
                      <input
                        type={field.type || "text"}
                        className={`form-control ${editableClass}`}
                        value={profile?.[field.value]}
                        disabled={!isEditing}
                        onChange={(e) => setProfile({ ...profile, [field.value]: e.target.value })}
                      />
                    </div>
                  ))}
                  <div className="col-12">
                    <label className="form-label fw-medium">Preferred Locations</label>
                    <textarea
                      className={`form-control ${editableClass}`}
                      rows="1"
                      value={profile?.partnerLocation}
                      disabled={!isEditing}
                      onChange={(e) => setProfile({ ...profile, partnerLocation: e.target.value })}
                    ></textarea>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Notifications */}
          {notifications.length > 0 && (
            <div className="col-12 mb-4">
              <div className="card border-0 shadow-sm">
                <div className="card-body p-4">
                  <h5 className="fw-bold mb-3">Sent Notifications</h5>
                  <ul className="list-group">
                    {notifications.map((n, i) => (
                      <li key={i} className="list-group-item">{n}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Notification Modal */}
      {showNotificationModal && (
        <div className="fixed-top d-flex justify-content-center p-3" style={{ zIndex: 1050 }}>
          <div className="bg-white shadow rounded p-3" style={{ width: "400px" }}>
            <div className="d-flex justify-content-between align-items-center mb-2">
              <h5 className="mb-0">Send Notification to Admin</h5>
              <button className="btn btn-sm btn-light" onClick={() => setShowNotificationModal(false)}><X /></button>
            </div>
            <textarea
              className="form-control mb-2"
              rows="3"
              value={notificationText}
              onChange={(e) => setNotificationText(e.target.value)}
              placeholder="Type your message..."
            ></textarea>
            <button className="btn btn-primary w-100" onClick={handleSendNotification}>Send</button>
          </div>
        </div>
      )}
    </div>
  );
}
