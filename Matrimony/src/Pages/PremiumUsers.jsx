import { useState, useEffect } from "react";
import { Crown, Lock } from "lucide-react";

export default function PremiumUsers() {
  const [premiumProfiles, setPremiumProfiles] = useState([]);
  const [isPremiumUser, setIsPremiumUser] = useState(false); // 🔑 simulate premium login

  useEffect(() => {
    // Sample Premium Profiles (contact details intentionally excluded)
    setPremiumProfiles([
      {
        id: 101,
        name: "Anita Verma",
        age: 27,
        city: "Chennai",
        occupation: "Doctor",
        education: "MBBS",
        caste: "Brahmin",
         image:
           "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=400",
      },
      {
        id: 102,
        name: "Rohit Malhotra",
        age: 30,
        city: "Bangalore",
        occupation: "Software Engineer",
        education: "M.Tech",
        caste: "Punjabi",
         image:
         "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=400",
       },
    ]);
  }, []);

  const handleUpgrade = () => {
    alert("Redirect to payment/upgrade page to become Premium!");
  };

  return (
    <div className="container my-5" style={{ marginTop: "100px" }}>
      <h1 className="text-center mb-4" style={{ color: "#E91E63" }}>
        <Crown className="me-2 text-warning" size={32} /> Premium Members
      </h1>

      <div className="row g-4">
        {premiumProfiles.map((profile) => (
          <div className="col-md-6" key={profile.id}>
            <div
              className="card shadow-lg border-0"
              style={{
                borderRadius: "15px",
                border: "3px solid gold",
              }}
            >
              <div className="row g-0 position-relative">
                {/* Left - Image */}
                <div className="col-md-5 position-relative">
                  <img
                    src={profile.image}
                    alt={profile.name}
                    className="img-fluid"
                    style={{
                      height: "100%",
                      objectFit: "cover",
                      borderRadius: "15px 0 0 15px",
                      filter: isPremiumUser ? "none" : "blur(5px)",
                    }}
                  />
                  {!isPremiumUser && (
                    <div
                      style={{
                        position: "absolute",
                        top: "50%",
                        left: "50%",
                        transform: "translate(-50%, -50%)",
                        color: "white",
                        fontSize: "24px",
                        fontWeight: "bold",
                        textAlign: "center",
                      }}
                    >
                      <Lock size={36} /> Premium
                    </div>
                  )}
                </div>

                {/* Right - Details */}
                <div className="col-md-7">
                  <div className="card-body">
                    <h4
                      className="card-title mb-2"
                      style={{ color: "#E91E63", fontWeight: "bold" }}
                    >
                      {isPremiumUser ? profile.name : "Premium User"}{" "}
                      <Crown className="text-warning ms-2" size={20} />
                    </h4>
                    <p className="mb-1">
                      <strong>Age:</strong> {isPremiumUser ? profile.age : "??"}
                    </p>
                    <p className="mb-1">
                      <strong>City:</strong> {isPremiumUser ? profile.city : "??"}
                    </p>
                    <p className="mb-1">
                      <strong>Education:</strong>{" "}
                      {isPremiumUser ? profile.education : "??"}
                    </p>
                    <p className="mb-1">
                      <strong>Occupation:</strong>{" "}
                      {isPremiumUser ? profile.occupation : "??"}
                    </p>
                    <p className="mb-3">
                      <strong>Caste:</strong> {isPremiumUser ? profile.caste : "??"}
                    </p>

                    {isPremiumUser ? (
                      <button
                        className="btn btn-warning w-100 fw-bold"
                        onClick={() =>
                          alert(`Viewing Premium Profile of ${profile.name}`)
                        }
                      >
                        View Full Premium Profile
                      </button>
                    ) : (
                      <button
                        className="btn btn-danger w-100 fw-bold"
                        onClick={handleUpgrade}
                      >
                        Upgrade to Premium to View
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Toggle Premium User simulation */}
      <div className="text-center mt-4">
        <button
          className="btn btn-outline-primary"
          onClick={() => setIsPremiumUser(!isPremiumUser)}
        >
          {isPremiumUser ? "Simulate Non-Premium" : "Simulate Premium User"}
        </button>
      </div>
    </div>
  );
}
