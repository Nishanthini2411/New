import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Heart, Users, MessageCircle, Eye, Star, Calendar, MapPin, Briefcase
} from "lucide-react";
import { toast, ToastContainer } from "react-toastify";
import { motion } from "framer-motion";
import "react-toastify/dist/ReactToastify.css";
import "../Styles/DashboardPage.css";

// Horoscope scoring (mock)
const calculateHoroscopeScore = (profile1, profile2) => {
  const factors = {
    Varna: Math.floor(Math.random() * 5),
    Vashya: Math.floor(Math.random() * 4),
    Tara: Math.floor(Math.random() * 5),
    Yoni: Math.floor(Math.random() * 4),
    GrahaMaitri: Math.floor(Math.random() * 5),
    Gana: Math.floor(Math.random() * 3),
    Bhakoot: Math.floor(Math.random() * 7),
    Nadi: Math.floor(Math.random() * 4),
  };
  const score = Object.values(factors).reduce((a, b) => a + b, 0);
  let result = "Poor Match";
  if (score >= 18) result = "Good Match";
  else if (score >= 12) result = "Moderate Match";
  return { score, result, factors };
};

export default function DashboardPage() {
  const [userProfile, setUserProfile] = useState(null);
  const [stats, setStats] = useState({ profileViews: 0, interestsSent: 0, interestsReceived: 0, matches: 0 });
  const [recentInterests, setRecentInterests] = useState([]);
  const [suggestedProfiles, setSuggestedProfiles] = useState([]);
  const [horoscopeMatches, setHoroscopeMatches] = useState([]);
  const [unreadMessages, setUnreadMessages] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  useEffect(() => {
    if (suggestedProfiles.length > 0 && userProfile) {
      const matches = suggestedProfiles.map(p => ({
        ...p,
        horoscope: calculateHoroscopeScore(userProfile, p),
      }));
      setHoroscopeMatches(matches);
    }
  }, [suggestedProfiles, userProfile]);

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem("token");

      // Fetch profile
      const profileRes = await fetch("http://localhost:5000/profile", {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!profileRes.ok) throw new Error("Failed to fetch profile");
      const profileData = await profileRes.json();
      setUserProfile(profileData);

      // Mocked data (replace with your real APIs)
      setStats({ profileViews: 120, interestsSent: 5, interestsReceived: 3, matches: 8 });
      setUnreadMessages(2);
      setRecentInterests([]);
      setSuggestedProfiles([
        { id: 1, firstName: "Ananya", lastName: "Verma", age: 27, city: "Mumbai", occupation: "Engineer", image: "https://randomuser.me/api/portraits/women/1.jpg", user_id: 2 },
        { id: 2, firstName: "Rohan", lastName: "Kumar", age: 30, city: "Delhi", occupation: "Doctor", image: "https://randomuser.me/api/portraits/men/2.jpg", user_id: 3 },
      ]);
    } catch (err) {
      console.error("Dashboard fetch error:", err);
      toast.error("Failed to load dashboard data.");
    } finally {
      setLoading(false);
    }
  };

  const sendInterest = async (id) => {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch("http://localhost:5000/api/dashboard/send-interest", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ profileId: id }),
      });
      if (!res.ok) throw new Error("Failed to send interest");
      toast.success("Interest sent successfully!");
      fetchDashboardData();
    } catch (err) {
      console.error("Send interest error:", err);
      toast.error("Failed to send interest.");
    }
  };

  if (loading || !userProfile) return <div className="dashboard-loading">Loading...</div>;

  return (
    <div className="dashboard-page">
      <ToastContainer />
      <main className="dashboard-page-container">
        {/* Welcome */}
        <section className="dashboard-welcome">
          <div>
            <h2>Welcome back, {userProfile.first_name || userProfile.firstName}!</h2>
            <p>You have {stats.matches} new matches and {unreadMessages} unread messages.</p>
          </div>
          <div className="dashboard-welcome-actions">
            <Link to="/search" className="dashboard-btn dashboard-btn-light"><Users size={16} /> Browse Profiles</Link>
            {/* <Link to="/messages" className="dashboard-btn dashboard-btn-outline"><MessageCircle size={16} /> Messages</Link> */}
          </div>
        </section>

        {/* Stats */}
        <section className="dashboard-stats">
          {["profileViews", "interestsSent", "interestsReceived", "matches"].map((statKey, idx) => {
            const icons = [Eye, Heart, Star, Users];
            const names = ["Profile Views", "Interests Sent", "Interests Received", "Matches"];
            const Icon = icons[idx];
            return (
              <motion.div key={statKey} className="dashboard-stat-card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: idx * 0.1 }}>
                <Icon size={30} className="dashboard-icon" />
                <h3>{stats[statKey]}</h3>
                <p>{names[idx]}</p>
              </motion.div>
            );
          })}
        </section>

        {/* Horoscope Matches */}
        <section className="dashboard-card">
          <h4>Horoscope Matches</h4>
          {horoscopeMatches.length === 0 ? (
            <div className="dashboard-empty"><Heart size={40} /><p>No matches available</p></div>
          ) : (
            <div className="dashboard-profiles">
              {horoscopeMatches.map(p => (
                <motion.div key={p.id} className="dashboard-profile-card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
                  <img src={p.image} alt={`${p.firstName} ${p.lastName}`} />
                  <div className="dashboard-profile-info">
                    <h5>{p.firstName} {p.lastName}</h5>
                    <small><Calendar size={12} /> {p.age} yrs</small>
                    <small><MapPin size={12} /> {p.city}</small>
                    <small><Briefcase size={12} /> {p.occupation || "Not specified"}</small>
                    <p><strong>Horoscope Score:</strong> {p.horoscope.score}/28<br /><strong>Result:</strong> {p.horoscope.result}</p>
                    <div className="dashboard-profile-actions">
                      <button className="dashboard-btn dashboard-btn-pink" onClick={() => sendInterest(p.user_id)}><Heart size={12} /> Interest</button>
                      <Link to={`/profile/${p.user_id}`} className="dashboard-btn dashboard-btn-outline">View</Link>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
