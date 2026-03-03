const express = require("express");
const router = express.Router();
const upload = require("../middleware/upload");

const {
  createStory,
  getStories,
} = require("../controllers/storyController");

router.post("/", upload.single("image"), createStory);
router.get("/", getStories);

module.exports = router;