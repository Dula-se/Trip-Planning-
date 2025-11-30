import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import {
  FiClock,
  FiUsers,
  FiChevronRight,
  FiStar,
  FiHeart,
} from "react-icons/fi";
import "./DayTrips.css";

const AUDIENCE_LABELS = {
  couple: "Couples",
  family: "Family",
  "with-children": "Kids Friendly",
  adults: "Adults",
  solo: "Solo",
  group: "Group",
};

function DayTrips() {
  const [trips, setTrips] = useState([]);
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/day-trips")
      .then((res) => {
        setTrips(res.data || []);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching day trips:", err);
        setLoading(false);
      });
  }, []);

  const filteredTrips =
    filter === "all"
      ? trips
      : trips.filter((t) => t.audienceType === filter);

  if (loading) {
    return (
      <div className="daytrips-container">
        <p className="loading-text">Loading day trips…</p>
      </div>
    );
  }

  return (
    <div className="daytrips-page">
      <div className="daytrips-hero">
        <p className="eyebrow">Ella · Sri Lanka</p>
        <h1>Curated Day Trips &amp; Getaway Plans</h1>
        <p className="subtitle">
          One-day, weekend and family-friendly plans starting from your guest
          hotel.
        </p>

        <div className="hero-chips">
          <span className="chip">⛰️ Scenic viewpoints</span>
          <span className="chip">☕ Tea experiences</span>
          <span className="chip">🚶 Guided walks</span>
        </div>
      </div>

      {/* Filters */}
      <div className="filters">
        {[
          { key: "all", label: "All" },
          { key: "couple", label: "Couples" },
          { key: "family", label: "Family" },
          { key: "with-children", label: "Kids Friendly" },
          { key: "adults", label: "Adults" },
          { key: "solo", label: "Solo" },
          { key: "group", label: "Group" },
        ].map((btn) => (
          <button
            key={btn.key}
            className={`filter-btn ${filter === btn.key ? "active" : ""}`}
            onClick={() => setFilter(btn.key)}
          >
            {btn.label}
          </button>
        ))}
      </div>

      {/* Cards */}
      <div className="trips-grid">
        {filteredTrips.map((trip, index) => (
          <article
            key={trip._id}
            className="trip-card"
            style={{ animationDelay: `${index * 0.05}s` }}
          >
            <div className="image-wrapper">
              <img
                src={
                  trip.imageUrl ||
                  "https://images.unsplash.com/photo-1526481280695-3c687fd543c0?auto=format&fit=crop&w=1200&q=80"
                }
                alt={trip.title}
              />
              <div className="image-overlay" />
              {trip.isPopular && (
                <span className="badge-popular">
                  <FiStar /> Popular
                </span>
              )}
              <button className="floating-like" type="button">
                <FiHeart />
              </button>
            </div>

            <div className="trip-content">
              <h2>{trip.title}</h2>
              <p className="trip-description">{trip.shortDescription}</p>

              <div className="meta-row">
                <span>
                  <FiClock /> {trip.durationDays} day
                  {trip.durationDays > 1 ? "s" : ""}
                </span>
                <span>
                  <FiUsers />{" "}
                  {AUDIENCE_LABELS[trip.audienceType] || trip.audienceType}
                </span>
              </div>

              <div className="highlights">
                {trip.highlights?.slice(0, 3).map((h, i) => (
                  <span key={i} className="tag">
                    {h}
                  </span>
                ))}
              </div>

              <div className="card-footer">
                <div className="price-block">
                  <span className="price-label">From</span>
                  <span className="price-value">
                    LKR {trip.priceLKR?.toLocaleString()}
                  </span>
                </div>

                {/* navigate to details page */}
                <button
                  className="details-btn"
                  type="button"
                  onClick={() => navigate(`/daytrips/${trip._id}`)}
                >
                  View details <FiChevronRight />
                </button>
              </div>
            </div>
          </article>
        ))}

        {filteredTrips.length === 0 && (
          <p className="empty-state">
            No trips found for this filter yet. Try another option.
          </p>
        )}
      </div>
    </div>
  );
}

export default DayTrips;
