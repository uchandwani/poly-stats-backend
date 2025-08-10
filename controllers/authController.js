const User = require('../models/User');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

// POST /auth/register
exports.register = async (req, res) => {
  try {
    const { username, password, role = "student" } = req.body;

    if (!username || !password) {
      return res.status(400).json({ error: "Username and password required" });
    }

    const existingUser = await User.findOne({ username });
    if (existingUser) {
      return res.status(400).json({ error: "Username already exists" });
    }

    const hash = await bcrypt.hash(password, 10);
    const user = await User.create({ username, password: hash, role });

    res.status(201).json({ message: "User registered" });
  } catch (err) {
    console.error("❌ Registration error:", err.message);
    res.status(500).json({ error: "Registration failed" });
  }
};

// POST /auth/login
exports.login = async (req, res) => {
  try {
    const { username, password } = req.body;

    // ✅ Guest login support
    if (username === "guest" && password === "guest") {
      const guestToken = jwt.sign(
        { userId: "guest-id", username: "guest", role: "guest" },
        process.env.JWT_SECRET,
        { expiresIn: "6h" }
      );

      return res.json({
        message: "Guest login successful",
        token: guestToken,
        user: {
          id: "guest-id",
          username: "guest",
          role: "guest",
        },
      });
    }

    // 🔐 Normal user login
    if (!username || !password) {
      return res.status(400).json({ message: "Username and password are required" });
    }

    const user = await User.findOne({ username });
    if (!user) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    // Handle both password and passwordHash formats
    const passwordToCheck = user.password || user.passwordHash;
    const match = await bcrypt.compare(password, passwordToCheck);

    if (!match) {
      return res.status(401).json({ message: "Invalid password" });
    }

    const token = jwt.sign(
      { userId: user._id, username: user.username, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "6h" }
    );

    res.json({
      message: "Login successful",
      token,
      user: {
        id: user._id,
        username: user.username,
        role: user.role,
      },
    });
  } catch (error) {
    console.error("❌ Login error:", error.message);
    res.status(500).json({ message: "Internal server error" });
  }
};




