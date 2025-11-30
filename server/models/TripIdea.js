// server/models/TripIdea.js
const mongoose = require("mongoose");

const tripIdeaSchema = new mongoose.Schema(
  {
    moodKey: {
      type: String,
      required: true, // e.g. "scenic-relaxed"
    },
    title: {
      type: String,
      required: true,
    },
    duration: String,          // "Half Day", "Full Day", etc.
    description: String,
    difficulty: String,        // "Easy", "Moderate", ...
    locations: [String],       // ["Nine Arch Bridge", "Little Adam's Peak"]
    bestTime: String,          // "Sunrise", "Morning", ...
    transport: String,         // "Tuk-tuk", "On foot", ...
    highlights: [String],      // bullet points
  },
  { timestamps: true }
);

module.exports = mongoose.model("TripIdea", tripIdeaSchema);
