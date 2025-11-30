// src/pages/TripMoodDetails.jsx
import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import "./TripMoodDetails.css";

const MOOD_META = {
  "scenic-relaxed": {
    title: "Scenic & Relaxed",
    emoji: "🌿",
    tagline: "Slow mornings, easy walks, and soft Ella mist.",
    blurb:
      "Perfect if you want gentle viewpoints, cozy cafés and flexible timing without rushing between spots.",
  },
  "adventure-hiking": {
    title: "Adventure & Hiking",
    emoji: "⛰️",
    tagline: "Sunrise hikes, steep trails and epic viewpoints.",
    blurb:
      "Ideal for active travellers who love climbing peaks, chasing train bridges and exploring tea trails.",
  },
  "waterfalls-nature": {
    title: "Waterfalls & Nature",
    emoji: "💧",
    tagline: "Cooling sprays, jungle roads and hidden pools.",
    blurb:
      "Spend your day road-tripping to waterfalls around Ella with scenic valleys and natural infinity pools.",
  },
  "cafes-nightlife": {
    title: "Cafés & Night Life",
    emoji: "🌙",
    tagline: "Chilled vibes, live music and good food.",
    blurb:
      "Best for travellers who enjoy café hopping, sunset drinks and a relaxed evening in Ella town.",
  },
};

function TripMoodDetails() {
  const { moodKey } = useParams();
  const [ideas, setIdeas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  const moodInfo = MOOD_META[moodKey];

  useEffect(() => {
    const fetchIdeas = async () => {
      try {
        setLoading(true);
        setErr("");
        const res = await axios.get(
          `http://localhost:5000/api/trip-ideas/${moodKey}`
        );
        setIdeas(res.data);
      } catch (error) {
        console.error(error);
        setErr("Could not load trip ideas. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchIdeas();
  }, [moodKey]);

  if (!moodInfo) {
    return (
      <div className="mood-page">
        <p>Unknown trip style. Go back to the home page.</p>
        <Link to="/" className="back-link">
          ← Back to planner
        </Link>
      </div>
    );
  }

  return (
    <div className="mood-page">
      <header className="mood-hero">
        <div className="mood-hero-main">
          <p className="breadcrumb">
            <Link to="/" className="breadcrumb-link">
              Home
            </Link>{" "}
            / Trip Style / <span>{moodInfo.title}</span>
          </p>
          <h1>
            {moodInfo.emoji} {moodInfo.title}
          </h1>
          <p className="mood-tagline">{moodInfo.tagline}</p>
          <p className="mood-blurb">{moodInfo.blurb}</p>

          <div className="mood-hero-actions">
            {/* ✅ pass mood in query so planner can pre-select it */}
            <Link to={`/plan?mood=${moodKey}`} className="btn primary">
              Start a {moodInfo.title} itinerary
            </Link>
            <Link to="/" className="btn ghost">
              Change trip style
            </Link>
          </div>
        </div>

        <div className="mood-hero-side">
          <div className="mood-stat">
            <span className="mood-stat-label">Trip style</span>
            <span className="mood-stat-value">{moodInfo.title}</span>
          </div>
          <div className="mood-stat">
            <span className="mood-stat-label">Perfect for</span>
            <span className="mood-stat-value">
              {moodKey === "scenic-relaxed" && "Couples & slow travellers"}
              {moodKey === "adventure-hiking" && "Hikers & backpackers"}
              {moodKey === "waterfalls-nature" && "Nature lovers"}
              {moodKey === "cafes-nightlife" && "Friends & solo explorers"}
            </span>
          </div>
        </div>
      </header>

      <section className="mood-ideas-section">
        <h2>Suggested routes & day plans</h2>

        {loading && <p className="mood-status">Loading ideas…</p>}
        {err && <p className="mood-status error">{err}</p>}

        {!loading && !err && ideas.length === 0 && (
          <p className="mood-status">
            No ideas added yet for this trip style. Ask the admin to add some in
            MongoDB.
          </p>
        )}

        {!loading && ideas.length > 0 && (
          <div className="mood-ideas-grid">
            {ideas.map((idea) => (
              <article className="mood-idea-card" key={idea._id}>
                <div className="mood-idea-header">
                  <h3>{idea.title}</h3>
                  {idea.duration && (
                    <span className="badge">{idea.duration}</span>
                  )}
                </div>

                <p className="mood-idea-desc">{idea.description}</p>

                <div className="mood-idea-meta">
                  {idea.difficulty && (
                    <span className="meta-chip">{idea.difficulty}</span>
                  )}
                  {idea.bestTime && (
                    <span className="meta-chip">
                      Best: {idea.bestTime}
                    </span>
                  )}
                  {idea.transport && (
                    <span className="meta-chip">
                      {idea.transport}
                    </span>
                  )}
                </div>

                {idea.locations?.length > 0 && (
                  <p className="mood-idea-locations">
                    🎯 Spots: <strong>{idea.locations.join(" • ")}</strong>
                  </p>
                )}

                {idea.highlights?.length > 0 && (
                  <ul className="mood-idea-highlights">
                    {idea.highlights.map((h, idx) => (
                      <li key={idx}>{h}</li>
                    ))}
                  </ul>
                )}

                <div className="mood-idea-footer">
                  {/* ✅ also pass mood AND idea id (planner can use later if you want) */}
                  <Link
                    to={`/plan?mood=${moodKey}&ideaId=${idea._id}`}
                    className="small-link"
                  >
                    Add this to my itinerary →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default TripMoodDetails;
