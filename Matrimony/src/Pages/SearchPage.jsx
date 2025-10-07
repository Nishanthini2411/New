import { useState, useEffect } from "react";

export default function SearchPage() {
  const [profiles, setProfiles] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    setProfiles([
      {
        id: 1,
        firstName: "Ananya",
        lastName: "Verma",
        displayName: "ANANYA",
        age: 27,
        dob: "1996-07-12",
        city: "Mumbai",
        state: "Maharashtra",
        occupation: "Software Developer",
        education: "B.Tech",
        workPlace: "Infosys",
        nativePlace: "Pune",
        religion: "Hindu",
        caste: "Brahmin",
        height: "5'5\"",
       image:
          "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=400",
       },
      {
        id: 2,
        firstName: "Rohan",
        lastName: "Gupta",
        displayName: "ROHAN",
        age: 30,
        dob: "1993-03-25",
        city: "Delhi",
        state: "Delhi",
        occupation: "Financial Analyst",
        education: "MBA",
        workPlace: "HDFC Bank",
        nativePlace: "Lucknow",
        religion: "Hindu",
        caste: "Kshatriya",
        height: "5'10\"",
         image:
       "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=400",
       },
    ]);
  }, []);

  const sendInterest = (id) => alert(`Interest sent to profile ${id}`);
  const sendMessage = (id) => alert(`Message sent to profile ${id}`);
  const viewProfile = (id) => alert(`Viewing full profile ${id}`);

  const filteredProfiles = profiles.filter((profile) => {
    const s = search.toLowerCase().trim();
    if (!s) return true;

    if (String(profile.age) === s) return true;
    if (profile.occupation.toLowerCase().includes(s)) return true;
    if (profile.religion.toLowerCase().includes(s)) return true;
    if (profile.caste.toLowerCase().includes(s)) return true;
    if (
      profile.city.toLowerCase().includes(s) ||
      profile.state.toLowerCase().includes(s)
    )
      return true;

    return false;
  });

  const buttonStyle = {
    width: "180px",
    padding: "14px 0",
    fontSize: "16px",
    fontWeight: "600",
    borderRadius: "30px",
    cursor: "pointer",
    transition: "all 0.3s ease",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  };

  return (
    <div
      style={{
        background: "#e8e8e8",
        minHeight: "100vh",
        padding: "20px",
      }}
    >
      <div style={{ maxWidth: "1400px", margin: "0 auto" }}>
        {/* Search Box */}
        <div style={{ marginTop: "100px", marginBottom: "30px" }}>
          <input
            type="text"
            placeholder="Search by age, caste, religion, occupation, location..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              width: "100%",
              padding: "15px 20px",
              fontSize: "16px",
              border: "1px solid #ddd",
              borderRadius: "8px",
              boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
            }}
          />
        </div>

        {/* Profiles List */}
        <div style={{ display: "flex", flexDirection: "column", gap: "30px" }}>
          {filteredProfiles.length === 0 ? (
            <p style={{ textAlign: "center", fontSize: "18px", color: "#666" }}>
              No profiles match your search.
            </p>
          ) : (
            filteredProfiles.map((profile) => (
              <div
                key={profile.id}
                style={{
                  display: "flex",
                  background: "white",
                  borderRadius: "20px",
                  overflow: "hidden",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                  padding: "40px",
                  gap: "60px",
                }}
              >
                {/* Left side - Image */}
                <div
                  style={{
                    width: "380px",
                    minWidth: "380px",
                    flexShrink: 0,
                  }}
                >
                  <img
                    src={profile.image}
                    alt={profile.firstName}
                    style={{
                      width: "100%",
                      height: "520px",
                      objectFit: "cover",
                      borderRadius: "12px",
                    }}
                  />
                </div>

                {/* Right side - Details */}
                <div
                  style={{
                    flex: 1,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    paddingTop: "10px",
                  }}
                >
                  <div>
                    <h2
                      style={{
                        color: "#E91E63",
                        fontWeight: "bold",
                        fontSize: "42px",
                        marginBottom: "40px",
                        marginTop: 0,
                        letterSpacing: "1px",
                      }}
                    >
                      {profile.displayName}
                    </h2>

                    <div style={{ marginBottom: "40px" }}>
                      <div
                        style={{
                          display: "grid",
                          gridTemplateColumns: "200px 1fr",
                          gap: "25px 40px",
                          fontSize: "17px",
                        }}
                      >
                        <div style={{ fontWeight: "600", color: "#333" }}>Caste :</div>
                        <div style={{ color: "#555" }}>{profile.caste}</div>

                        <div style={{ fontWeight: "600", color: "#333" }}>Date of birth :</div>
                        <div style={{ color: "#555" }}>{profile.dob}</div>

                        <div style={{ fontWeight: "600", color: "#333" }}>Age :</div>
                        <div style={{ color: "#555" }}>{profile.age}</div>

                        <div style={{ fontWeight: "600", color: "#333" }}>Education :</div>
                        <div style={{ color: "#555" }}>{profile.education}</div>

                        <div style={{ fontWeight: "600", color: "#333" }}>Occupation :</div>
                        <div style={{ color: "#555" }}>{profile.occupation}</div>

                        <div style={{ fontWeight: "600", color: "#333" }}>Work Place :</div>
                        <div style={{ color: "#555" }}>{profile.workPlace}</div>

                        <div style={{ fontWeight: "600", color: "#333" }}>Native Place :</div>
                        <div style={{ color: "#555" }}>{profile.nativePlace}</div>
                      </div>
                    </div>
                  </div>

                  {/* Buttons */}
                  <div style={{ display: "flex", gap: "20px" }}>
                    <button
                      onClick={() => viewProfile(profile.id)}
                      style={{
                        ...buttonStyle,
                        background: "#fff",
                        color: "#E91E63",
                        border: "2px solid #E91E63",
                      }}
                      onMouseOver={(e) => {
                        e.target.style.background = "#E91E63";
                        e.target.style.color = "#fff";
                        e.target.style.transform = "scale(1.05)";
                      }}
                      onMouseOut={(e) => {
                        e.target.style.background = "#fff";
                        e.target.style.color = "#E91E63";
                        e.target.style.transform = "scale(1)";
                      }}
                    >
                      View Profile
                    </button>

                    <button
                      onClick={() => sendInterest(profile.id)}
                      style={{
                        ...buttonStyle,
                        background: "#E91E63",
                        color: "white",
                        border: "none",
                      }}
                      onMouseOver={(e) => {
                        e.target.style.background = "#C2185B";
                        e.target.style.transform = "scale(1.05)";
                      }}
                      onMouseOut={(e) => {
                        e.target.style.background = "#E91E63";
                        e.target.style.transform = "scale(1)";
                      }}
                    >
                      Send Interest
                    </button>

                    <button
                      onClick={() => sendMessage(profile.id)}
                      style={{
                        ...buttonStyle,
                        background: "#03A9F4",
                        color: "white",
                        border: "none",
                      }}
                      onMouseOver={(e) => {
                        e.target.style.background = "#0288D1";
                        e.target.style.transform = "scale(1.05)";
                      }}
                      onMouseOut={(e) => {
                        e.target.style.background = "#03A9F4";
                        e.target.style.transform = "scale(1)";
                      }}
                    >
                      Send Message
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
