const express = require("express");
const router = express.Router();

const {
  createPost,
  likePost,
  commentPost,
  getFeed,
  getAllPosts,
  getUserPosts,
  searchByHashtag,
} = require("../controllers/postController");

const upload = require("../middleware/upload");
const authMiddleware = require("../middleware/auth");

/* 🔥 CREATE POST */
router.post("/", authMiddleware, upload.single("image"), createPost);

/* 🔥 GET ALL POSTS */
router.get("/", getAllPosts);

/* 🔥 GET POSTS BY USER */
router.get("/user/:id", getUserPosts);

/* 🔥 CUSTOM FEED */
router.get("/feed/:userId", getFeed);

/* ❤️ LIKE */
router.put("/:id/like", authMiddleware, likePost);

/* 💬 COMMENT */
router.put("/:id/comment", authMiddleware, commentPost);

/* 🔎 HASHTAG */
router.get("/hashtag/:tag", searchByHashtag);

module.exports = router;