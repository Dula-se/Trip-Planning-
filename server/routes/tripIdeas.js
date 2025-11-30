// server/routes/tripIdeas.js
const express = require("express");
const TripIdea = require("../models/TripIdea");

const router = express.Router();

// GET /api/trip-ideas/:moodKey  -> list ideas for a given mood
router.get("/:moodKey", async (req, res) => {
  const { moodKey } = req.params;

  try {
    const ideas = await TripIdea.find({ moodKey }).sort({ createdAt: 1 });
    res.json(ideas);
  } catch (err) {
    console.error("Error fetching trip ideas:", err);
    res.status(500).json({ message: "Server error while fetching trip ideas" });
  }
});

// (optional) POST /api/trip-ideas   -> add a new idea (admin seed)
router.post("/", async (req, res) => {
  try {
    const idea = new TripIdea(req.body);
    const saved = await idea.save();
    res.status(201).json(saved);
  } catch (err) {
    console.error("Error saving trip idea:", err);
    res.status(400).json({ message: "Invalid data for trip idea" });
  }
});

module.exports = router;
