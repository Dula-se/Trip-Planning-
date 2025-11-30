// server/models/Itinerary.js
const mongoose = require("mongoose");

const itinerarySchema = new mongoose.Schema(
  {
    guestName: { type: String, required: true },
    email: { type: String },
    moodKey: { type: String, required: true }, // "scenic-relaxed", etc.
    startDate: { type: Date, required: true },
    numDays: { type: Number, default: 3 },
    pace: { type: String, enum: ["relaxed", "balanced", "packed"], default: "relaxed" },
    interests: [String],
    notes: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model("Itinerary", itinerarySchema);
