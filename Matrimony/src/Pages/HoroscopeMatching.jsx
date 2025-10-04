import { useState, useEffect } from "react";
import { Heart } from "lucide-react";
import "../Styles/HoroscopeMatching.css";

// Mock profiles
const mockProfiles = [
  { id: 1, name: "Kavi", dob: "1995-05-15", tob: "12:30", pob: "Chennai" },
  { id: 2, name: "Arun", dob: "1993-08-22", tob: "08:45", pob: "Bangalore" },
  { id: 3, name: "Meena", dob: "1996-11-02", tob: "06:15", pob: "Hyderabad" },
  { id: 4, name: "Karthik", dob: "1992-01-28", tob: "14:50", pob: "Mumbai" },
];

// Zodiac helper function
const getZodiacSign = (dateStr) => {
  const date = new Date(dateStr);
  const day = date.getUTCDate();
  const month = date.getUTCMonth() + 1; // Jan = 0

  if ((month === 3 && day >= 21) || (month === 4 && day <= 19)) return "Aries";
  if ((month === 4 && day >= 20) || (month === 5 && day <= 20)) return "Taurus";
  if ((month === 5 && day >= 21) || (month === 6 && day <= 20)) return "Gemini";
  if ((month === 6 && day >= 21) || (month === 7 && day <= 22)) return "Cancer";
  if ((month === 7 && day >= 23) || (month === 8 && day <= 22)) return "Leo";
  if ((month === 8 && day >= 23) || (month === 9 && day <= 22)) return "Virgo";
  if ((month === 9 && day >= 23) || (month === 10 && day <= 22)) return "Libra";
  if ((month === 10 && day >= 23) || (month === 11 && day <= 21)) return "Scorpio";
  if ((month === 11 && day >= 22) || (month === 12 && day <= 21)) return "Sagittarius";
  if ((month === 12 && day >= 22) || (month === 1 && day <= 19)) return "Capricorn";
  if ((month === 1 && day >= 20) || (month === 2 && day <= 18)) return "Aquarius";
  if ((month === 2 && day >= 19) || (month === 3 && day <= 20)) return "Pisces";
};

// Mock horoscope scoring based on zodiac sign match
const calculateHoroscopeScore = (profile1, profile2) => {
  const zodiac1 = getZodiacSign(profile1.dob);
  const zodiac2 = getZodiacSign(profile2.dob);

  let score = 0;

  if (zodiac1 === zodiac2) score = 20; // Same zodiac
  else score = 12 + Math.floor(Math.random() * 8); // Partial compatibility

  let result = "Poor Match";
  if (score >= 18) result = "Good Match";
  else if (score >= 12) result = "Moderate Match";

  return {
    score,
    result,
    factors: {
      dob: `${profile1.dob} vs ${profile2.dob}`,
      tob: `${profile1.tob} vs ${profile2.tob}`,
      pob: `${profile1.pob} vs ${profile2.pob}`,
      zodiacCompatibility: zodiac1 === zodiac2 ? "High" : "Medium",
    },
  };
};

export default function HoroscopeMatching() {
  const [selectedProfile, setSelectedProfile] = useState("");
  const [matches, setMatches] = useState([]);

  useEffect(() => {
    if (!selectedProfile) {
      setMatches([]);
      return;
    }

    const current = mockProfiles.find((p) => p.id === parseInt(selectedProfile));
    const otherProfiles = mockProfiles.filter((p) => p.id !== parseInt(selectedProfile));

    const calculatedMatches = otherProfiles.map((p) => ({
      ...p,
      horoscope: calculateHoroscopeScore(current, p),
    }));

    setMatches(calculatedMatches);
  }, [selectedProfile]);

  return (
    <div className="horoscope-page">
      <h2 style={{ marginTop: "50px" }}><Heart size={24} /> Horoscope Matching</h2>

      <div className="profile-selection">
        <div>
          <label>Select Your Profile</label>
          <select value={selectedProfile} onChange={(e) => setSelectedProfile(e.target.value)}>
            <option value="">Select Profile</option>
            {mockProfiles.map((p) => (
              <option key={p.id} value={p.id}>{p.name}</option>
            ))}
          </select>
        </div>
      </div>

      {matches.length > 0 && (
        <div className="matches-grid">
          {matches.map((match) => (
            <div key={match.id} className="match-card">
              <h3>{match.name}</h3>
              <p><strong>Score:</strong> {match.horoscope.score}/28</p>
              <p><strong>Result:</strong> {match.horoscope.result}</p>
              <button
                className="btn-pink"
                onClick={() => alert(JSON.stringify(match.horoscope.factors, null, 2))}
              >
                View Details
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
