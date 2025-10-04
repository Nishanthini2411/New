import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Heart,
  Users,
  MessageCircle,
  Eye,
  Star,
  Calendar,
  MapPin,
  Briefcase,
} from "lucide-react";
import { toast, ToastContainer } from "react-toastify";
import { motion } from "framer-motion";
import "react-toastify/dist/ReactToastify.css";
import "../Styles/DashboardPage.css";

// Mock Horoscope scoring function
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
  const [stats, setStats] = useState({
    profileViews: 0,
    interestsSent: 0,
    interestsReceived: 0,
    matches: 0,
  });
  const [recentInterests, setRecentInterests] = useState([]);
  const [suggestedProfiles, setSuggestedProfiles] = useState([]);
  const [userProfile, setUserProfile] = useState({ firstName: "User", dob: "1995-05-15", tob: "12:30", pob: "Chennai" });
  const [unreadMessages, setUnreadMessages] = useState(0);
  const [loading, setLoading] = useState(true);
  const [horoscopeMatches, setHoroscopeMatches] = useState([]);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  useEffect(() => {
    // Calculate Horoscope Matches once suggestedProfiles are loaded
    if (suggestedProfiles.length > 0) {
      const matches = suggestedProfiles.map((p) => ({
        ...p,
        horoscope: calculateHoroscopeScore(userProfile, p),
      }));
      setHoroscopeMatches(matches);
    }
  }, [suggestedProfiles, userProfile]);

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      // Fetch user profile
      const profileRes = await fetch("http://localhost:5000/profile", {
        method: "GET",
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      if (!profileRes.ok) throw new Error("Failed to fetch profile");
      const profileData = await profileRes.json();
      setUserProfile(profileData);

      // Fetch other dashboard data (mocked endpoints)
      const messagesRes = await fetch(
        "http://localhost:5000/api/messages/unread",
        { method: "GET", headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } }
      );
      const messagesData = messagesRes.ok ? await messagesRes.json() : { count: 0 };
      setUnreadMessages(messagesData.count);

      const statsRes = await fetch("http://localhost:5000/api/dashboard/stats", {
        method: "GET",
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      const statsData = statsRes.ok ? await statsRes.json() : {};
      setStats(statsData);

      const recentRes = await fetch(
        "http://localhost:5000/api/dashboard/recent-interests",
        { method: "GET", headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } }
      );
      const recentData = recentRes.ok ? await recentRes.json() : [];
      setRecentInterests(recentData);

      const suggestedRes = await fetch(
        "http://localhost:5000/api/dashboard/suggested-profiles",
        { method: "GET", headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } }
      );
      const suggestedData = suggestedRes.ok ? await suggestedRes.json() : [];
      setSuggestedProfiles(suggestedData);

    } catch (error) {
      console.error("Dashboard fetch error:", error);
      toast.error("Failed to load dashboard data. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  const sendInterest = async (id) => {
    try {
      const res = await fetch("http://localhost:5000/api/dashboard/send-interest", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify({ profileId: id }),
      });
      if (!res.ok) throw new Error("Failed to send interest");
      toast.success("Interest sent successfully!");
      fetchDashboardData();
    } catch (error) {
      console.error("Send interest error:", error);
      toast.error("Failed to send interest.");
    }
  };

  return (
    <div className="dashboard-page">
      <ToastContainer />
      <main className="dashboard-page-container">
        {/* Welcome Banner */}
        <section className="dashboard-welcome">
          <div className="dashboard-welcome-text">
            <h2>Welcome back, {userProfile.firstName}!</h2>
            <p>
              You have {stats.matches} new matches and {unreadMessages} unread messages.
            </p>
          </div>
          <div className="dashboard-welcome-actions">
            <Link to="/search" className="dashboard-btn dashboard-btn-light">
              <Users size={16} /> Browse Profiles
            </Link>
            <Link to="/messages" className="dashboard-btn dashboard-btn-outline">
              <MessageCircle size={16} /> Messages
            </Link>
          </div>
        </section>

        {/* Stats */}
        <section className="dashboard-stats">
          {["profileViews", "interestsSent", "interestsReceived", "matches"].map((statKey, idx) => {
            const icons = [Eye, Heart, Star, Users];
            const names = ["Profile Views", "Interests Sent", "Interests Received", "Matches"];
            const Icon = icons[idx];
            return (
              <motion.div
                key={statKey}
                className="dashboard-stat-card"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
              >
                <Icon size={30} className="dashboard-icon" />
                <h3>{stats[statKey]}</h3>
                <p>{names[idx]}</p>
              </motion.div>
            );
          })}
        </section>

        <div className="dashboard-grid-2">
          {/* Recent Interests */}
          <section className="dashboard-card">
            <h4>Recent Interests</h4>
            {recentInterests.length === 0 ? (
              <div className="dashboard-empty">
                <Heart size={40} />
                <p>No recent interests</p>
              </div>
            ) : (
              <ul className="dashboard-list">
                {recentInterests.map((i, idx) => (
                  <motion.li
                    key={i.id}
                    className="dashboard-list-item"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                  >
                    <div className="dashboard-list-left">
                      <img src={i.image} alt={i.name} />
                      <div>
                        <h5>{i.name}</h5>
                        <small>{i.age} yrs • {i.city}</small>
                      </div>
                    </div>
                    <div className="dashboard-list-right">
                      <span className={`dashboard-badge ${i.status}`}>{i.status}</span>
                      <small>{i.time}</small>
                    </div>
                  </motion.li>
                ))}
              </ul>
            )}
            <div className="dashboard-text-center">
              <Link to="/interests" className="dashboard-btn dashboard-btn-outline">
                View All
              </Link>
            </div>
          </section>

          {/* Horoscope Matches */}
          <section className="dashboard-card">
            <h4>Horoscope Matches</h4>
            {loading ? (
              <div className="dashboard-loading">Loading...</div>
            ) : horoscopeMatches.length === 0 ? (
              <div className="dashboard-empty">
                <Heart size={40} />
                <p>No matches available</p>
              </div>
            ) : (
              <div className="dashboard-profiles">
                {horoscopeMatches.map((p, idx) => (
                  <motion.div
                    key={p.id}
                    className="dashboard-profile-card"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <img src={p.image} alt={`${p.firstName} ${p.lastName}`} />
                    <div className="dashboard-profile-info">
                      <h5>{p.firstName} {p.lastName}</h5>
                      <small><Calendar size={12} /> {p.age} yrs</small>
                      <small><MapPin size={12} /> {p.city}</small>
                      <small><Briefcase size={12} /> {p.occupation || "Not specified"}</small>
                      <p>
                        <strong>Horoscope Score:</strong> {p.horoscope.score}/28
                        <br />
                        <strong>Result:</strong> {p.horoscope.result}
                      </p>
                      <div className="dashboard-profile-actions">
                        <button
                          className="dashboard-btn dashboard-btn-pink"
                          onClick={() => sendInterest(p.user_id)}
                        >
                          <Heart size={12} /> Interest
                        </button>
                        <Link
                          to={`/profile/${p.user_id}`}
                          className="dashboard-btn dashboard-btn-outline"
                        >
                          View
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}
