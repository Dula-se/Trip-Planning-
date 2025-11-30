// server/models/DayTrip.js
const mongoose = require("mongoose");

const dayTripSchema = new mongoose.Schema({
  title: { type: String, required: true },          // "1-Day Ella Highlights"
  durationDays: { type: Number, required: true },   // 1, 2, 3
  audienceType: {
    type: String,
    enum: ["couple", "family", "with-children", "adults", "solo", "group"],
    required: true,
  },
  shortDescription: { type: String, required: true },
  fullDescription: String,

  // optional: link to places in your Place collection (we can use it later)
  includedPlaces: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Place",
    },
  ],

    itinerary: [
    {
      day: Number,          // 1, 2, 3…
      time: String,         // "08:00 AM", "Evening", etc.
      title: String,        // "Hike to Little Adam's Peak"
      description: String   // details for that activity
    }
  ],


  highlights: [String],        // ["Nine Arch Bridge", "Little Adam's Peak", ...]
  priceLKR: Number,            // e.g. 15000
  imageUrl: String,            // cover photo for the package
  isPopular: { type: Boolean, default: false },
});

module.exports = mongoose.model("DayTrip", dayTripSchema);
