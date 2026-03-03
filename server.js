const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const userRoutes = require("./routes/userRoutes");
const postRoutes = require("./routes/postRoutes");
const notificationRoutes = require("./routes/notificationRoutes");
const storyRoutes = require("./routes/storyRoutes");

const app = express();

/*
|--------------------------------------------------------------------------
| 🔥 MIDDLEWARE
|--------------------------------------------------------------------------
*/

// CORS Fix (important for Vite frontend)
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

app.use(express.json());

// Static folder for uploads
app.use("/uploads", express.static("uploads"));

/*
|--------------------------------------------------------------------------
| 🔥 ROUTES
|--------------------------------------------------------------------------
*/
app.use("/api/users", userRoutes);
app.use("/api/posts", postRoutes);
app.use("/api/notifications", notificationRoutes);
app.use("/api/stories", storyRoutes);

/*
|--------------------------------------------------------------------------
| 🔥 HEALTH CHECK
|--------------------------------------------------------------------------
*/
app.get("/", (req, res) => {
  res.send("API Running...");
});

/*
|--------------------------------------------------------------------------
| 🔥 GLOBAL ERROR HANDLER
|--------------------------------------------------------------------------
*/
app.use((err, req, res, next) => {
  console.error("Global Error:", err.stack);
  res.status(500).json({
    success: false,
    message: "Something went wrong",
  });
});

/*
|--------------------------------------------------------------------------
| 🔥 DATABASE CONNECTION
|--------------------------------------------------------------------------
*/
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB Connected");

    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () =>
      console.log(`🚀 Server running on port ${PORT}`)
    );
  })
  .catch((err) => {
    console.error("❌ MongoDB Connection Failed:", err);
  });