const mongoose = require("mongoose");

const placeSchema = new mongoose.Schema({
  name: { type: String, required: true },
  type: { type: String, enum: ["hotel", "viewpoint", "waterfall", "hike", "restaurant"], required: true },
  description: String,
  location: String,          // e.g. "Ella, Sri Lanka"
  distanceFromHotel: Number, // in km
  imageUrl: String,
  tags: [String]
});

module.exports = mongoose.model("Place", placeSchema);
