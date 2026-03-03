const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// ==========================
// REGISTER USER
// ==========================
exports.register = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    await User.create({
      username,
      email,
      password: hashedPassword,
    });

    res.status(201).json({ message: "User registered successfully" });

  } catch (err) {
    console.log("REGISTER ERROR:", err);
    res.status(500).json({ error: err.message });
  }
};

// ==========================
// LOGIN USER
// ==========================
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Check if user exists
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    // Compare password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    // Generate JWT
    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.json({
      token,
      user: {
        _id: user._id,
        username: user.username,
        email: user.email,
      },
    });

  } catch (err) {
    console.log("LOGIN ERROR:", err);
    res.status(500).json({ error: err.message });
  }
};

// ==========================
// GET USER PROFILE
// ==========================
exports.getUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id)
      .select("-password")
      .populate("followers following", "username");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json(user);

  } catch (err) {
    console.log("GET USER ERROR:", err);
    res.status(500).json({ error: err.message });
  }
};

// ==========================
// FOLLOW USER
// ==========================
exports.followUser = async (req, res) => {
  try {
    const currentUserId = req.body.currentUserId;

    if (!currentUserId) {
      return res.status(400).json({ message: "Current user required" });
    }

    // Add follower to target user
    await User.findByIdAndUpdate(req.params.id, {
      $addToSet: { followers: currentUserId },
    });

    // Add following to current user
    await User.findByIdAndUpdate(currentUserId, {
      $addToSet: { following: req.params.id },
    });

    res.json({ message: "Followed successfully" });

  } catch (err) {
    console.log("FOLLOW ERROR:", err);
    res.status(500).json({ error: err.message });
  }
};