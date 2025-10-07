require("dotenv").config();
const express = require("express");
const mysql = require("mysql2");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const cors = require("cors");

const app = express();

// Allow requests from http://localhost:5173
app.use(cors({
  credentials: true,
  origin: "http://localhost:5173"
}));
app.use(express.json());

const saltRounds = 10;
const JWT_SECRET = process.env.JWT_SECRET || "secret";

// ------------------ DB Connection ------------------
const db = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

db.getConnection((err, connection) => {
  if (err) console.error("❌ DB connection error:", err);
  else console.log("✅ DB connected");
  if (connection) connection.release();
});

// ------------------ Auth Middleware ------------------
function authMiddleware(req, res, next) {
  const token = req.headers["authorization"]?.replace("Bearer ", "");
  if (!token) return res.status(401).json({ error: "No token provided" });
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.userId = decoded.userId;
    next();
  } catch {
    return res.status(401).json({ error: "Invalid token" });
  }
}

// ------------------ Signup ------------------
app.post("/signup", async (req, res) => {
  const {
    firstName,
    lastName,
    email,
    password,
    phone,
    gender,
    dob,
    height,
    religion,
    caste,
    maritalStatus,
    occupation,
    city,
    state,
    country,
    partnerAgeMin,
    partnerAgeMax,
    partnerLocation,
  } = req.body;

  const missingFields = [];
  if (!firstName) missingFields.push("firstName");
  if (!email) missingFields.push("email");
  if (!password) missingFields.push("password");
  if (!gender) missingFields.push("gender");
  if (!dob) missingFields.push("dob");
  if (!city) missingFields.push("city");

  if (missingFields.length > 0) {
    return res.status(400).json({ error: `Required fields missing: ${missingFields.join(", ")}` });
  }

  try {
    const hash = await bcrypt.hash(password, saltRounds);
    const dobDate = new Date(dob);
    const age = Math.floor((new Date() - dobDate) / (1000 * 60 * 60 * 24 * 365.25));

    const [userResult] = await db
      .promise()
      .query("INSERT INTO users (email, password_hash) VALUES (?, ?)", [email, hash]);
    const userId = userResult.insertId;

    await db.promise().query(
      `INSERT INTO profiles (
        id, user_id, first_name, last_name, gender, dob, age, height_cm, religion, caste, 
        marital_status, country, state, city, phone
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        userId,
        userId,
        firstName,
        lastName || "",
        gender,
        dob,
        age,
        height ? parseInt(height.replace(/[^0-9]/g, "")) : null,
        religion || "",
        caste || "",
        maritalStatus || "single",
        country || "",
        state || "",
        city,
        phone || "",
      ]
    );

    if (occupation) {
      await db.promise().query(
        "INSERT INTO occupations (user_id, occupation) VALUES (?, ?)",
        [userId, occupation]
      );
    }

    await db.promise().query(
      `INSERT INTO preferences (
        user_id, preferred_gender, min_age, max_age, preferred_religion, preferred_country
      ) VALUES (?, ?, ?, ?, ?, ?)`,
      [
        userId,
        gender === "male" ? "female" : gender === "female" ? "male" : "any",
        partnerAgeMin || null,
        partnerAgeMax || null,
        religion || "",
        partnerLocation || "",
      ]
    );

    const token = jwt.sign({ userId }, JWT_SECRET, { expiresIn: "7d" });
    res.status(201).json({ message: "User registered successfully", userId, token });
  } catch (err) {
    if (err.code === "ER_DUP_ENTRY") {
      return res.status(409).json({ error: "Email already exists" });
    }
    console.error("Signup error:", err);
    res.status(500).json({ error: "Server error: " + err.message });
  }
});


app.get("/profile", authMiddleware, async (req, res) => {
  const userId = req.userId;

  try {
    // Fetch profile
    const [profileRows] = await db.promise().query(
      `SELECT * FROM profiles WHERE user_id = ?`,
      [userId]
    );
    if (profileRows.length === 0) return res.status(404).json({ error: "Profile not found" });

    const profile = profileRows[0];

    // Fetch preferences
    const [prefRows] = await db.promise().query(
      `SELECT * FROM preferences WHERE user_id = ?`,
      [userId]
    );
    const preferences = prefRows[0] || {};

    res.json({ ...profile, preferences });
  } catch (err) {
    console.error("Profile fetch error:", err);
    res.status(500).json({ error: "Server error" });
  }
});


// ------------------ Login ------------------
app.post("/login", async (req, res) => {
  const { email, password } = req.body;

  // Validate required fields
  if (!email || !password) {
    return res.status(400).json({ error: "Email and password are required" });
  }

  try {
    // Fetch user by email
    const [rows] = await db.promise().query(
      "SELECT id, password_hash FROM users WHERE email = ?",
      [email]
    );

    if (rows.length === 0) {
      return res.status(401).json({ error: "Invalid email or password" });
    }

    const user = rows[0];

    // Compare password
    const isMatch = await bcrypt.compare(password, user.password_hash);
    if (!isMatch) {
      return res.status(401).json({ error: "Invalid email or password" });
    }

    // Generate JWT token
    const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: "7d" });

    // Fetch user's profile
    const [profileRows] = await db.promise().query(
      "SELECT * FROM profiles WHERE user_id = ?",
      [user.id]
    );
    const profile = profileRows[0] || null;

    res.status(200).json({
      message: "Login successful",
      userId: user.id,
      token,
      profile,
    });
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ error: "Server error: " + err.message });
  }
});


// ------------------ Dashboard Stats ------------------
app.get("/api/dashboard/stats", authMiddleware, async (req, res) => {
  try {
    const userId = req.userId;

    const [views] = await db
      .promise()
      .query("SELECT COUNT(*) as count FROM visits WHERE viewed_user_id = ?", [userId]);

    const [sent] = await db
      .promise()
      .query("SELECT COUNT(*) as count FROM likes WHERE from_user_id = ?", [userId]);

    const [received] = await db
      .promise()
      .query("SELECT COUNT(*) as count FROM likes WHERE to_user_id = ?", [userId]);

    const [matches] = await db
      .promise()
      .query(
        "SELECT COUNT(*) as count FROM likes WHERE (from_user_id = ? OR to_user_id = ?) AND status = 'matched'",
        [userId, userId]
      );

    res.json({
      profileViews: views[0].count,
      interestsSent: sent[0].count,
      interestsReceived: received[0].count,
      matches: matches[0].count,
    });
  } catch (err) {
    console.error("Stats error:", err);
    res.status(500).json({ error: "Server error: " + err.message });
  }
});

// ------------------ Recent Interests ------------------
app.get("/api/dashboard/recent-interests", authMiddleware, async (req, res) => {
  try {
    const userId = req.userId;
    const [rows] = await db.promise().query(
      `SELECT 
        l.id, 
        p.first_name AS name, 
        p.age, 
        p.city, 
        l.status, 
        l.created_at AS time,
        COALESCE(ph.file_path, '/default-profile.jpg') AS image
      FROM likes l
      JOIN profiles p ON (l.from_user_id = p.user_id OR l.to_user_id = p.user_id)
      LEFT JOIN photos ph ON p.user_id = ph.user_id AND ph.is_profile_pic = 1
      WHERE (l.from_user_id = ? OR l.to_user_id = ?) AND p.user_id != ?
      ORDER BY l.created_at DESC
      LIMIT 5`,
      [userId, userId, userId]
    );

    res.json(
      rows.map((row) => ({
        ...row,
        time: new Date(row.time).toLocaleString(),
      }))
    );
  } catch (err) {
    console.error("Recent interests error:", err);
    res.status(500).json({ error: "Server error: " + err.message });
  }
});

// ------------------ Suggested Profiles ------------------
app.get("/api/dashboard/suggested-profiles", authMiddleware, async (req, res) => {
  try {
    const userId = req.userId;
    const [userPrefs] = await db
      .promise()
      .query("SELECT * FROM preferences WHERE user_id = ?", [userId]);

    if (!userPrefs.length) {
      return res.json([]); // No preferences, return empty
    }

    const { preferred_gender, min_age, max_age, preferred_religion, preferred_country } =
      userPrefs[0];

    let query = `SELECT 
      p.id, 
      p.user_id, 
      p.first_name, 
      p.last_name, 
      p.age, 
      p.city, 
      p.occupation, 
      COALESCE(ph.file_path, '/default-profile.jpg') AS image
    FROM profiles p
    LEFT JOIN photos ph ON p.user_id = ph.user_id AND ph.is_profile_pic = 1
    WHERE p.user_id != ?`;
    const params = [userId];

    if (preferred_gender && preferred_gender !== "any") {
      query += " AND p.gender = ?";
      params.push(preferred_gender);
    }
    if (min_age) {
      query += " AND p.age >= ?";
      params.push(min_age);
    }
    if (max_age) {
      query += " AND p.age <= ?";
      params.push(max_age);
    }
    if (preferred_religion) {
      query += " AND p.religion = ?";
      params.push(preferred_religion);
    }
    if (preferred_country) {
      query += " AND p.country = ?";
      params.push(preferred_country);
    }

    query += " ORDER BY RAND() LIMIT 5";

    const [rows] = await db.promise().query(query, params);
    res.json(rows);
  } catch (err) {
    console.error("Suggested profiles error:", err);
    res.status(500).json({ error: "Server error: " + err.message });
  }
});

// ------------------ Send Interest ------------------
app.post("/api/dashboard/send-interest", authMiddleware, async (req, res) => {
  const { profileId } = req.body;
  const fromUserId = req.userId;

  if (!profileId) {
    return res.status(400).json({ error: "Profile ID required" });
  }

  try {
    await db.promise().query(
      `INSERT INTO likes (from_user_id, to_user_id, status) 
       VALUES (?, ?, 'liked') 
       ON DUPLICATE KEY UPDATE status = 'liked'`,
      [fromUserId, profileId]
    );

    // Check for mutual interest (match)
    const [mutual] = await db.promise().query(
      `SELECT * FROM likes 
       WHERE from_user_id = ? AND to_user_id = ? AND status = 'liked'`,
      [profileId, fromUserId]
    );

    if (mutual.length) {
      await db.promise().query(
        `UPDATE likes SET status = 'matched' 
         WHERE (from_user_id = ? AND to_user_id = ?) OR (from_user_id = ? AND to_user_id = ?)`,
        [fromUserId, profileId, profileId, fromUserId]
      );
    }

    res.json({ message: "Interest sent successfully" });
  } catch (err) {
    console.error("Send interest error:", err);
    res.status(500).json({ error: "Server error: " + err.message });
  }
});

// ------------------ Get Profile ------------------
app.get("/profile", authMiddleware, async (req, res) => {
  try {
    const [rows] = await db
      .promise()
      .query("SELECT * FROM profiles WHERE user_id = ?", [req.userId]);
    if (!rows.length) return res.status(404).json({ error: "Profile not found" });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ------------------ Update Profile ------------------
app.put("/profile", authMiddleware, async (req, res) => {
  const {
    firstName,
    lastName,
    gender,
    dob,
    city,
    phone,
    height,
    religion,
    caste,
    maritalStatus,
    country,
    state,
  } = req.body;

  try {
    const [result] = await db.promise().query(
      `UPDATE profiles SET 
        first_name=?, last_name=?, gender=?, dob=?, city=?, phone=?, height_cm=?, 
        religion=?, caste=?, marital_status=?, country=?, state=?
        WHERE user_id=?`,
      [
        firstName,
        lastName || "",
        gender,
        dob || null,
        city,
        phone || "",
        height ? parseInt(height.replace(/[^0-9]/g, "")) : null,
        religion || "",
        caste || "",
        maritalStatus || "single",
        country || "",
        state || "",
        req.userId,
      ]
    );
    if (result.affectedRows === 0)
      return res.status(404).json({ error: "Profile not found" });
    res.json({ message: "Profile updated successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ------------------ Server ------------------
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Matrimony backend running on port ${PORT}`));