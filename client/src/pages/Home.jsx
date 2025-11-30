// src/pages/Home.jsx
import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Home.css";

const TRIP_MOODS = [
  { key: "scenic-relaxed", label: "Scenic & Relaxed" },
  { key: "adventure-hiking", label: "Adventure & Hiking" },
  { key: "waterfalls-nature", label: "Waterfalls & Nature" },
  { key: "cafes-nightlife", label: "Cafés & Night Life" },
];

function Home() {
  const navigate = useNavigate();

  const handleMoodClick = (key) => {
    navigate(`/trip-style/${key}`);
  };

  return (
    <div className="home">
      {/* decorative blobs */}
      <div className="blob blob-1" />
      <div className="blob blob-2" />

      {/* HERO */}
      <header className="hero">
        <div className="hero-main-card">
          <p className="hero-tag">Travel Inspiration · Sri Lanka</p>
          <h1>
            Plan your dreamy
            <span className="gradient-text"> Ella getaway</span>
          </h1>
          <p className="hero-subtitle">
            Ella Happy Sky Planner helps you design perfect itineraries around
            waterfalls, tea estates, viewpoints and cozy cafés –
            <strong> all tailored to our guest hotel.</strong>
          </p>

          <div className="hero-cta">
            <Link to="/plan" className="btn primary">
              Build My Itinerary
            </Link>
            <Link to="/daytrips" className="btn ghost">
              Browse Day Trips
            </Link>
          </div>

          <div className="hero-stats">
            <div className="stat-pill">
              <span className="stat-value">15+</span>
              <span className="stat-label">Curated spots</span>
            </div>
            <div className="stat-pill">
              <span className="stat-value">3–5</span>
              <span className="stat-label">Day trip ideas</span>
            </div>
            <div className="stat-pill">
              <span className="stat-value">4.8★</span>
              <span className="stat-label">Guest rated routes</span>
            </div>
          </div>
        </div>

        {/* Side card */}
        <div className="hero-side">
          <div className="floating-card">
            <p className="mini-label">Today's Mood</p>
            <h3>Misty Mornings in Ella</h3>
            <p>
              Catch the first light over Ella Gap, walk through tea trails and
              enjoy a hot cup of Ceylon tea after your hike. 🌄
            </p>
            <div className="chip-row">
              <span className="chip">Sunrise Hike</span>
              <span className="chip">Tea Trails</span>
              <span className="chip">Photo Spots</span>
            </div>
          </div>

          <div className="floating-card secondary">
            <h4>Quick Plan</h4>
            <ul>
              <li>🚂 Train timings for Nine Arch Bridge</li>
              <li>💧 Waterfall stops along your route</li>
              <li>🍛 Local food & café suggestions</li>
            </ul>
          </div>
        </div>
      </header>

      {/* QUICK FILTERS */}
      <section className="section filters">
        <h2>What kind of trip are you dreaming of?</h2>
        <p className="section-subtitle">
          Choose a vibe to start planning – we’ll match you with the best places
          and day trips around Ella.
        </p>

        <div className="filter-row">
          {TRIP_MOODS.map((mood) => (
            <button
              key={mood.key}
              className={
                "filter-pill" +
                (mood.key === "scenic-relaxed" ? " active" : "")
              }
              onClick={() => handleMoodClick(mood.key)}
            >
              {mood.label}
            </button>
          ))}
        </div>
      </section>

      {/* FEATURED PLACES */}
      <section className="section">
        <h2>Featured Places Nearby</h2>
        <p className="section-subtitle">
          Explore waterfalls, viewpoints, tea estates, and hidden gems in and
          around Ella.
        </p>

        <div className="card-grid">
          <article className="place-card">
            <div className="place-tag">Viewpoint</div>
            <h3>Nine Arch Bridge</h3>
            <p>
              Iconic railway bridge tucked into the jungle. Best visited for
              morning or evening trains for dreamy photos.
            </p>
            <span className="pill">Best for photos</span>
          </article>

          <article className="place-card">
            <div className="place-tag">Hike</div>
            <h3>Little Adam’s Peak</h3>
            <p>
              Short, beginner-friendly hike that rewards you with 360° views of
              mountains and tea estates.
            </p>
            <span className="pill">Sunrise / Sunset</span>
          </article>

          <article className="place-card">
            <div className="place-tag">Waterfall</div>
            <h3>Ravana Falls</h3>
            <p>
              A dramatic waterfall right beside the main road – perfect for a
              quick stop and some refreshing mist.
            </p>
            <span className="pill">Roadside stop</span>
          </article>
        </div>
      </section>

      {/* SCROLL HINT */}
      <div className="scroll-hint">
        <span>Scroll to explore Ella ↓</span>
      </div>
    </div>
  );
}

export default Home;
