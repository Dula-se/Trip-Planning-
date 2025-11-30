const express = require("express");
const Place = require("../models/Place");

const router = express.Router();

// GET all places
router.get("/", async (req, res) => {
  try {
    const places = await Place.find();
    res.json(places);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// POST create a place (later you can protect this as admin-only)
router.post("/", async (req, res) => {
  try {
    const newPlace = new Place(req.body);
    const saved = await newPlace.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ error: "Invalid data" });
  }
});

module.exports = router;
