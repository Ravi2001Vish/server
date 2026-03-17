const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

// ⚡ Faster middlewares
app.use(cors());
app.use(express.json({ limit: "10kb" }));

// 🔗 MongoDB Connection (optimized)
mongoose.connect("mongodb+srv://ravi2000vish_db_user:fXYv_CSpu6MJn_f@cluster0.sqbbe3b.mongodb.net/locationDB", {
  maxPoolSize: 10, // ⚡ connection pool
})
.then(() => console.log("✅ MongoDB connected successfully"))
.catch(err => console.log("❌ MongoDB error:", err));

// Schema (optimized)
const locationSchema = new mongoose.Schema({
  latitude: Number,
  longitude: Number,
  createdAt: {
    type: Date,
    default: Date.now,
    index: true // ⚡ faster sorting
  }
}, { versionKey: false }); // remove __v

const Location = mongoose.model("Location", locationSchema);

// ⚡ FAST API (non-blocking)
app.post("/location", async (req, res) => {
  const { latitude, longitude } = req.body;

  // 🔥 send response instantly (no waiting)
  res.json({ message: "Location received instantly 🚀" });

  // 🔥 save in background (no delay to user)
  try {
    await Location.create({ latitude, longitude });
  } catch (err) {
    console.log("DB Save Error:", err);
  }
});

// ⚡ optimized fetch
app.get("/locations", async (req, res) => {
  const data = await Location.find()
    .sort({ createdAt: -1 })
    .limit(50) // ⚡ limit for speed
    .lean();   // ⚡ faster response

  res.json(data);
});

// 🚀 Start Server
app.listen(5000, () => {
  console.log("🚀 Server running on port 5000");
});