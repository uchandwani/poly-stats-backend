// routes/authRoutes.js
import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js'; // adjust path if needed

const router = express.Router();

router.post('/login', async (req, res) => {
  const { username, password } = req.body;
  console.log(`🔐 Login attempt for: ${username}`);

  try {
    const user = await User.findOne({ username });

    if (!user) {
      console.warn(`❌ User not found: ${username}`);
      return res.status(404).json({ message: "User not found" });
    }

    const isMatch = await bcrypt.compare(password, user.passwordHash);

    if (!isMatch) {
      console.warn(`🚫 Incorrect password for: ${username}`);
      return res.status(401).json({ message: "Invalid password" });
    }

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET || "secret", {
      expiresIn: '1h',
    });

    console.log(`✅ Login successful: ${username}`);
    return res.json({
      token,
      user: {
        id: user._id,
        username: user.username,
        role: user.role,
      },
    });

  } catch (err) {
    console.error(`💥 Login error for ${username}:`, err.message);
    return res.status(500).json({ message: "Server error during login" });
  }
});

export default router;
