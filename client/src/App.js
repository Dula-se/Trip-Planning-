import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Places from "./pages/Places";
import TripPlanner from "./pages/TripPlanner";
import Contact from "./pages/Contact";
import DayTrips from "./pages/DayTrips";
import DayTripDetails from "./pages/DayTripDetails";
import TripMoodDetails from "./pages/TripMoodDetails";
import Navbar from "./layout/Navbar";


function App() {
  return (
    <Router>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/places" element={<Places />} />
        <Route path="/plan" element={<TripPlanner />} />
        <Route path="/daytrips" element={<DayTrips />} />
        <Route path="/daytrips/:id" element={<DayTripDetails />} />
         <Route path="/trip-style/:moodKey" element={<TripMoodDetails />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </Router>
  );
}

export default App;
