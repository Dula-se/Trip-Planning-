// server/routes/itineraries.js
const express = require("express");
const router = express.Router();
const Itinerary = require("../models/Itinerary");

// POST /api/itineraries  -> save new itinerary
router.post("/", async (req, res) => {
  try {
    const itinerary = new Itinerary(req.body);
    const saved = await itinerary.save();
    res.status(201).json(saved);
  } catch (err) {
    console.error("Error saving itinerary:", err);
    res.status(500).json({ message: "Server error while saving itinerary" });
  }
});

// (optional) GET /api/itineraries -> list all (for admin)
router.get("/", async (_req, res) => {
  try {
    const all = await Itinerary.find().sort({ createdAt: -1 });
    res.json(all);
  } catch (err) {
    console.error("Error fetching itineraries:", err);
    res.status(500).json({ message: "Server error while fetching itineraries" });
  }
});

module.exports = router;
