const express = require("express");
const router = express.Router();

const {
  register,
  login,
  getUser,
  followUser
} = require("../controllers/userController");

// Auth
router.post("/register", register);
router.post("/login", login);

// Profile
router.get("/:id", getUser);
router.put("/:id/follow", followUser);

module.exports = router;