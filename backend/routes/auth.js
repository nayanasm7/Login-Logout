// backend/routes/auth.js
const express = require("express");
const bcrypt = require("bcrypt");
const db = require("../db");

const router = express.Router();

// Register
router.post("/register", async (req, res) => {
  try {
    const { email, password } = req.body || {};
    if (!email || !password) return res.status(400).json({ error: "Email and password required" });

    db.get("SELECT id FROM users WHERE email = ?", [email], async (err, existing) => {
      if (err) return res.status(500).json({ error: "DB error" });
      if (existing) return res.status(409).json({ error: "Email already exists" });

      const hashed = await bcrypt.hash(password, 10);
      db.run("INSERT INTO users (email, password) VALUES (?, ?)", [email, hashed], function (insertErr) {
        if (insertErr) return res.status(500).json({ error: "Failed to register" });
        return res.json({ success: true, userId: this.lastID });
      });
    });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Server error" });
  }
});

// Login
router.post("/login", (req, res) => {
  const { email, password } = req.body || {};
  if (!email || !password) return res.status(400).json({ error: "Email and password required" });

  db.get("SELECT * FROM users WHERE email = ?", [email], async (err, user) => {
    if (err) return res.status(500).json({ error: "DB error" });
    if (!user) return res.status(400).json({ error: "Invalid credentials" });

    const ok = await bcrypt.compare(password, user.password);
    if (!ok) return res.status(400).json({ error: "Invalid credentials" });

    req.session.userId = user.id;
    res.json({ success: true, email: user.email });
  });
});

// Session check
router.get("/session", (req, res) => {
  if (!req.session.userId) return res.json({ loggedIn: false });
  db.get("SELECT email FROM users WHERE id = ?", [req.session.userId], (err, user) => {
    if (err || !user) return res.json({ loggedIn: false });
    res.json({ loggedIn: true, email: user.email });
  });
});

// Logout
router.post("/logout", (req, res) => {
  req.session.destroy(() => {
    res.clearCookie("sid");
    res.json({ success: true });
  });
});

module.exports = router;
