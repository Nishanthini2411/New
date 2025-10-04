import { useState, useEffect } from "react";
import {
  Edit,
  Camera,
  MapPin,
  Calendar,
  Briefcase,
  GraduationCap,
  Phone,
  Mail,
} from "lucide-react";
import "../Styles/ProfilePage.css";

export default function ProfilePage() {
  const [profile, setProfile] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      setLoading(true);
      // Demo profile data (replace with actual API call)
      const demoProfile = {
        id: 1,
        firstName: "Priya",
        lastName: "Sharma",
        email: "priya.sharma@email.com",
        phone: "+91 98765 43210",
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
        verified: true,

        // Family Details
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

  const handleSave = async () => {
    try {
      setIsEditing(false);
      // Here you can send profile to backend via fetch/axios
      alert("Profile updated successfully!");
    } catch (error) {
      console.error("Error saving profile:", error);
      alert("Error saving profile. Please try again.");
    }
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setProfile((prev) => ({ ...prev, profileImage: e.target.result }));
      };
      reader.readAsDataURL(file);
    }
  };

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
    <div className="min-h-screen bg-light">
      <div className="container py-4">
        <div className="row">
          {/* Profile Header */}
          <div className="col-12 mb-4">
            <div className="card border-0 shadow-sm">
              <div className="card-body p-4">
                <div className="row align-items-center">
                  <div className="col-md-3 text-center">
                    <div className="position-relative d-inline-block">
                      <img
                        src={profile?.profileImage}
                        alt="Profile"
                        className="rounded-circle shadow profile-img"
                      />
                      {isEditing && (
                        <div className="position-absolute bottom-0 end-0">
                          <label
                            className="btn btn-pink-600 text-white btn-sm rounded-circle p-2"
                            htmlFor="profileImage"
                          >
                            <Camera size={16} />
                          </label>
                          <input
                            type="file"
                            id="profileImage"
                            className="d-none"
                            accept="image/*"
                            onChange={handleImageUpload}
                          />
                        </div>
                      )}
                      {profile?.verified && (
                        <div className="position-absolute top-0 end-0">
                          <span className="badge bg-success rounded-circle p-2">✓</span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="col-md-6">
                    <h3 className="fw-bold mb-2">
                      {profile?.firstName} {profile?.lastName}
                      {profile?.verified && (
                        <span className="badge bg-success ms-2">Verified</span>
                      )}
                    </h3>
                    <div className="text-muted mb-3">
                      <div className="d-flex align-items-center mb-1">
                        <Calendar size={16} className="me-2" /> {profile?.age} years old
                      </div>
                      <div className="d-flex align-items-center mb-1">
                        <MapPin size={16} className="me-2" /> {profile?.city},{" "}
                        {profile?.state}
                      </div>
                      <div className="d-flex align-items-center">
                        <Briefcase size={16} className="me-2" /> {profile?.occupation}
                      </div>
                    </div>
                    <p className="text-muted mb-0">{profile?.bio}</p>
                  </div>

                  <div className="col-md-3 text-end">
                    <button
                      className={`btn ${isEditing ? "btn-success" : "btn-outline-pink-600"} mb-2`}
                      onClick={isEditing ? handleSave : () => setIsEditing(true)}
                    >
                      {isEditing ? "Save Changes" : <><Edit size={16} className="me-1" /> Edit Profile</>}
                    </button>
                    {isEditing && (
                      <button
                        className="btn btn-outline-secondary ms-2"
                        onClick={() => setIsEditing(false)}
                      >
                        Cancel
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Profile Details Card */}
          <div className="col-12 mb-4">
            <div className="card border-0 shadow-sm">
              <div className="card-body p-4">
                <h4 className="fw-bold mb-3">Profile Details</h4>

                {/* Personal Info */}
                <h5 className="fw-bold mb-3">Personal Information</h5>
                <div className="row g-3 mb-4">
                  <div className="col-6">
                    <label className="form-label fw-medium">Email</label>
                    <input
                      type="email"
                      className="form-control"
                      value={profile?.email || ""}
                      disabled={!isEditing}
                      onChange={(e) =>
                        setProfile((prev) => ({ ...prev, email: e.target.value }))
                      }
                    />
                  </div>
                  <div className="col-6">
                    <label className="form-label fw-medium">Phone</label>
                    <input
                      type="tel"
                      className="form-control"
                      value={profile?.phone || ""}
                      disabled={!isEditing}
                      onChange={(e) =>
                        setProfile((prev) => ({ ...prev, phone: e.target.value }))
                      }
                    />
                  </div>
                  <div className="col-4">
                    <label className="form-label fw-medium">Height</label>
                    <input
                      type="text"
                      className="form-control"
                      value={profile?.height || ""}
                      disabled={!isEditing}
                      onChange={(e) =>
                        setProfile((prev) => ({ ...prev, height: e.target.value }))
                      }
                    />
                  </div>
                  <div className="col-4">
                    <label className="form-label fw-medium">Religion</label>
                    <input
                      type="text"
                      className="form-control"
                      value={profile?.religion || ""}
                      disabled={!isEditing}
                      onChange={(e) =>
                        setProfile((prev) => ({ ...prev, religion: e.target.value }))
                      }
                    />
                  </div>
                  <div className="col-4">
                    <label className="form-label fw-medium">Caste</label>
                    <input
                      type="text"
                      className="form-control"
                      value={profile?.caste || ""}
                      disabled={!isEditing}
                      onChange={(e) =>
                        setProfile((prev) => ({ ...prev, caste: e.target.value }))
                      }
                    />
                  </div>
                </div>

                {/* Professional Info */}
                <h5 className="fw-bold mb-3">Professional Information</h5>
                <div className="row g-3 mb-4">
                  <div className="col-6">
                    <label className="form-label fw-medium">Occupation</label>
                    <input
                      type="text"
                      className="form-control"
                      value={profile?.occupation || ""}
                      disabled={!isEditing}
                      onChange={(e) =>
                        setProfile((prev) => ({ ...prev, occupation: e.target.value }))
                      }
                    />
                  </div>
                  <div className="col-6">
                    <label className="form-label fw-medium">Education</label>
                    <input
                      type="text"
                      className="form-control"
                      value={profile?.education || ""}
                      disabled={!isEditing}
                      onChange={(e) =>
                        setProfile((prev) => ({ ...prev, education: e.target.value }))
                      }
                    />
                  </div>
                </div>

                {/* About Me */}
                <h5 className="fw-bold mb-3">About Me</h5>
                <textarea
                  className="form-control mb-4"
                  rows="4"
                  value={profile?.bio || ""}
                  disabled={!isEditing}
                  onChange={(e) =>
                    setProfile((prev) => ({ ...prev, bio: e.target.value }))
                  }
                ></textarea>

                {/* Family Details */}
                <h5 className="fw-bold mb-3">Family Details</h5>
                <div className="row g-3 mb-4">
                  <div className="col-6">
                    <label className="form-label fw-medium">Father's Name</label>
                    <input
                      type="text"
                      className="form-control"
                      value={profile?.fatherName || ""}
                      disabled={!isEditing}
                      onChange={(e) =>
                        setProfile((prev) => ({ ...prev, fatherName: e.target.value }))
                      }
                    />
                  </div>
                  <div className="col-6">
                    <label className="form-label fw-medium">Father's Occupation</label>
                    <input
                      type="text"
                      className="form-control"
                      value={profile?.fatherOccupation || ""}
                      disabled={!isEditing}
                      onChange={(e) =>
                        setProfile((prev) => ({ ...prev, fatherOccupation: e.target.value }))
                      }
                    />
                  </div>
                  <div className="col-6">
                    <label className="form-label fw-medium">Mother's Name</label>
                    <input
                      type="text"
                      className="form-control"
                      value={profile?.motherName || ""}
                      disabled={!isEditing}
                      onChange={(e) =>
                        setProfile((prev) => ({ ...prev, motherName: e.target.value }))
                      }
                    />
                  </div>
                  <div className="col-6">
                    <label className="form-label fw-medium">Mother's Occupation</label>
                    <input
                      type="text"
                      className="form-control"
                      value={profile?.motherOccupation || ""}
                      disabled={!isEditing}
                      onChange={(e) =>
                        setProfile((prev) => ({ ...prev, motherOccupation: e.target.value }))
                      }
                    />
                  </div>
                  <div className="col-4">
                    <label className="form-label fw-medium">Siblings</label>
                    <input
                      type="number"
                      className="form-control"
                      value={profile?.siblings || ""}
                      disabled={!isEditing}
                      onChange={(e) =>
                        setProfile((prev) => ({ ...prev, siblings: e.target.value }))
                      }
                    />
                  </div>
                  <div className="col-4">
                    <label className="form-label fw-medium">Family Type</label>
                    <input
                      type="text"
                      className="form-control"
                      value={profile?.familyType || ""}
                      disabled={!isEditing}
                      onChange={(e) =>
                        setProfile((prev) => ({ ...prev, familyType: e.target.value }))
                      }
                    />
                  </div>
                  <div className="col-4">
                    <label className="form-label fw-medium">Family Values</label>
                    <input
                      type="text"
                      className="form-control"
                      value={profile?.familyValues || ""}
                      disabled={!isEditing}
                      onChange={(e) =>
                        setProfile((prev) => ({ ...prev, familyValues: e.target.value }))
                      }
                    />
                  </div>
                  <div className="col-12">
                    <label className="form-label fw-medium">Family Income</label>
                    <input
                      type="text"
                      className="form-control"
                      value={profile?.familyIncome || ""}
                      disabled={!isEditing}
                      onChange={(e) =>
                        setProfile((prev) => ({ ...prev, familyIncome: e.target.value }))
                      }
                    />
                  </div>
                </div>

                {/* Partner Preferences */}
                <h5 className="fw-bold mb-3">Partner Preferences</h5>
                <div className="row g-3">
                  <div className="col-6">
                    <label className="form-label fw-medium">Age Min</label>
                    <input
                      type="number"
                      className="form-control"
                      value={profile?.partnerAgeMin || ""}
                      disabled={!isEditing}
                      onChange={(e) =>
                        setProfile((prev) => ({ ...prev, partnerAgeMin: e.target.value }))
                      }
                    />
                  </div>
                  <div className="col-6">
                    <label className="form-label fw-medium">Age Max</label>
                    <input
                      type="number"
                      className="form-control"
                      value={profile?.partnerAgeMax || ""}
                      disabled={!isEditing}
                      onChange={(e) =>
                        setProfile((prev) => ({ ...prev, partnerAgeMax: e.target.value }))
                      }
                    />
                  </div>
                  <div className="col-12">
                    <label className="form-label fw-medium">Preferred Locations</label>
                    <textarea
                      className="form-control"
                      rows="3"
                      value={profile?.partnerLocation || ""}
                      disabled={!isEditing}
                      onChange={(e) =>
                        setProfile((prev) => ({ ...prev, partnerLocation: e.target.value }))
                      }
                    ></textarea>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* END Profile Details Card */}
        </div>
      </div>
    </div>
  );
}
