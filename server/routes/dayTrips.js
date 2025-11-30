// server/routes/dayTrips.js
const express = require("express");
const DayTrip = require("../models/DayTrip");

const router = express.Router();

// GET all day trips
router.get("/", async (req, res) => {
  try {
    const trips = await DayTrip.find().populate("includedPlaces");
    res.json(trips);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

// GET filtered by duration or audience ?duration=1&audience=couple
router.get("/search", async (req, res) => {
  try {
    const { duration, audience } = req.query;
    const filter = {};

    if (duration) filter.durationDays = Number(duration);
    if (audience) filter.audienceType = audience;

    const trips = await DayTrip.find(filter).populate("includedPlaces");
    res.json(trips);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

// POST create a new day trip (you'll use this like an admin)
router.post("/", async (req, res) => {
  try {
    const newTrip = new DayTrip(req.body);
    const saved = await newTrip.save();
    res.status(201).json(saved);
  } catch (err) {
    console.error(err);
    res.status(400).json({ error: "Invalid data" });
  }
});

// GET a single day trip by id
router.get("/:id", async (req, res) => {
  try {
    const trip = await DayTrip.findById(req.params.id).populate("includedPlaces");
    if (!trip) {
      return res.status(404).json({ error: "Day trip not found" });
    }
    res.json(trip);
  } catch (err) {
    console.error(err);
    res.status(400).json({ error: "Invalid ID format" });
  }
});


module.exports = router;
