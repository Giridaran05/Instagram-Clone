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

/*
|--------------------------------------------------------------------------
| 🔥 CREATE POST (Protected + Image Upload)
|--------------------------------------------------------------------------
*/
router.post(
  "/",
  authMiddleware,
  upload.single("image"), // MUST match frontend formData.append("image", image)
  createPost
);

/*
|--------------------------------------------------------------------------
| 🔥 GET ROUTES (Order matters — specific first)
|--------------------------------------------------------------------------
*/

// Custom feed
router.get("/feed/:userId", getFeed);

// Posts by user
router.get("/user/:id", getUserPosts);

// Hashtag search
router.get("/hashtag/:tag", searchByHashtag);

// All posts (keep LAST)
router.get("/", getAllPosts);

/*
|--------------------------------------------------------------------------
| 🔥 INTERACTION ROUTES (Protected)
|--------------------------------------------------------------------------
*/

// Like post
router.put("/:id/like", authMiddleware, likePost);

// Comment on post
router.put("/:id/comment", authMiddleware, commentPost);

module.exports = router;