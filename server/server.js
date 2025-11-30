const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
const placeRoutes = require("./routes/places");
const dayTripRoutes = require("./routes/dayTrips");
const tripIdeasRoutes = require("./routes/tripIdeas");
const itineraryRoutes = require("./routes/itineraries");

// after app.use(express.json());
app.use("/api/places", placeRoutes);
app.use("/api/day-trips", dayTripRoutes);
app.use("/api/trip-ideas", tripIdeasRoutes);
app.use("/api/itineraries", itineraryRoutes);


// Basic route
app.get("/", (req, res) => {
  res.send("Backend for Ella Travel Planner is running 🚀");
});

// Connect to MongoDB
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log("MongoDB connected");
    app.listen(PORT, () => console.log(`Server started on port ${PORT}`));
  })
  .catch((err) => console.error("DB connection error:", err));

  
