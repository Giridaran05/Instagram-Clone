const Story = require("../models/Story");

// Create Story
exports.createStory = async (req, res) => {
  try {
    const story = await Story.create({
      user: req.body.userId,
      imageUrl: req.file.filename,
      expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000), // 24 hours
    });

    res.status(201).json(story);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get Active Stories
exports.getStories = async (req, res) => {
  try {
    const stories = await Story.find({
      expiresAt: { $gt: new Date() },
    }).populate("user", "username");

    res.json(stories);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};