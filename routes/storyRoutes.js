const express = require("express");
const Story = require("../models/Story");
const authMiddleware = require("../middleware/auth");

const router = express.Router();

/*
|--------------------------------------------------------------------------
| 🔥 CREATE STORY
|--------------------------------------------------------------------------
*/
router.post("/", authMiddleware, async (req, res) => {
  try {
    const { imageUrl } = req.body;

    if (!imageUrl) {
      return res.status(400).json({
        success: false,
        message: "Image URL is required",
      });
    }

    const story = await Story.create({
      user: req.user.id,
      imageUrl,
      expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000), // 24 hours
    });

    const populatedStory = await story.populate(
      "user",
      "username profilePic"
    );

    res.status(201).json({
      success: true,
      story: populatedStory,
    });
  } catch (err) {
    console.error("Create Story Error:", err);
    res.status(500).json({
      success: false,
      message: "Server error while creating story",
    });
  }
});

/*
|--------------------------------------------------------------------------
| 🔥 GET ACTIVE STORIES (ONLY NOT EXPIRED)
|--------------------------------------------------------------------------
*/
router.get("/", async (req, res) => {
  try {
    const stories = await Story.find({
      expiresAt: { $gt: new Date() },
    })
      .populate("user", "username profilePic")
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: stories.length,
      stories,
    });
  } catch (err) {
    console.error("Fetch Stories Error:", err);
    res.status(500).json({
      success: false,
      message: "Server error while fetching stories",
    });
  }
});

module.exports = router;