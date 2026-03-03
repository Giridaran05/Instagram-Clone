const Post = require("../models/Post");

/* CREATE POST */
exports.createPost = async (req, res) => {
  try {
    const caption = req.body.caption || "";

    const hashtags =
      caption.match(/#\w+/g)?.map((tag) => tag.toLowerCase()) || [];

    const post = await Post.create({
      user: req.user.id,
      caption,
      imageUrl: req.file ? `/uploads/${req.file.filename}` : "",
      hashtags,
    });

    res.status(201).json(post);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/* GET ALL POSTS */
exports.getAllPosts = async (req, res) => {
  try {
    const posts = await Post.find()
      .populate("user", "username profilePic")
      .sort({ createdAt: -1 });

    res.json(posts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/* GET USER POSTS */
exports.getUserPosts = async (req, res) => {
  try {
    const posts = await Post.find({ user: req.params.id })
      .populate("user", "username profilePic")
      .sort({ createdAt: -1 });

    res.json(posts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/* GET FEED */
exports.getFeed = async (req, res) => {
  try {
    const posts = await Post.find()
      .populate("user", "username profilePic")
      .sort({ createdAt: -1 });

    res.json(posts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/* LIKE */
exports.likePost = async (req, res) => {
  try {
    const post = await Post.findByIdAndUpdate(
      req.params.id,
      { $addToSet: { likes: req.user.id } },
      { new: true }
    );

    res.json(post);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/* COMMENT */
exports.commentPost = async (req, res) => {
  try {
    const post = await Post.findByIdAndUpdate(
      req.params.id,
      {
        $push: {
          comments: {
            user: req.user.id,
            text: req.body.text,
          },
        },
      },
      { new: true }
    );

    res.json(post);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/* HASHTAG */
exports.searchByHashtag = async (req, res) => {
  try {
    const tag = `#${req.params.tag.toLowerCase()}`;

    const posts = await Post.find({ hashtags: tag })
      .populate("user", "username profilePic")
      .sort({ createdAt: -1 });

    res.json(posts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};