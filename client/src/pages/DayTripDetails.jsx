import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  FiArrowLeft,
  FiClock,
  FiUsers,
  FiMapPin,
  FiStar,
} from "react-icons/fi";
import "./DayTripDetails.css";

const AUDIENCE_LABELS = {
  couple: "Couples",
  family: "Family",
  "with-children": "Kids Friendly",
  adults: "Adults",
  solo: "Solo",
  group: "Group",
};

function DayTripDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [trip, setTrip] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`http://localhost:5000/api/day-trips/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setTrip(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching trip details:", err);
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return (
      <div className="trip-details-page">
        <p className="loading-text">Loading trip details…</p>
      </div>
    );
  }

  if (!trip || trip.error) {
    return (
      <div className="trip-details-page">
        <button className="back-btn" onClick={() => navigate(-1)} type="button">
          <FiArrowLeft /> Back
        </button>
        <p className="error-text">Trip not found.</p>
      </div>
    );
  }

  return (
    <div className="trip-details-page">
      <button className="back-btn" onClick={() => navigate(-1)} type="button">
        <FiArrowLeft /> Back to trips
      </button>

      <div className="hero-card">
        <div className="hero-image">
          <img
            src={
              trip.imageUrl ||
              "https://images.unsplash.com/photo-1526481280695-3c687fd543c0?auto=format&fit=crop&w=1200&q=80"
            }
            alt={trip.title}
          />
          {trip.isPopular && (
            <span className="hero-badge">
              <FiStar /> Popular choice
            </span>
          )}
        </div>

        <div className="hero-info">
          <p className="eyebrow">Ella · Sri Lanka</p>
          <h1>{trip.title}</h1>
          <p className="hero-description">
            {trip.fullDescription || trip.shortDescription}
          </p>

          <div className="hero-meta">
            <span>
              <FiClock /> {trip.durationDays} day
              {trip.durationDays > 1 ? "s" : ""}
            </span>
            <span>
              <FiUsers />{" "}
              {AUDIENCE_LABELS[trip.audienceType] || trip.audienceType}
            </span>
            {trip.includedPlaces && trip.includedPlaces.length > 0 && (
              <span>
                <FiMapPin /> {trip.includedPlaces.length} key spots
              </span>
            )}
          </div>

          <div className="hero-price">
            <span className="price-label">Starting from</span>
            <span className="price-main">
              LKR {trip.priceLKR?.toLocaleString()}
            </span>
            <p className="price-note">
              Per trip – guide &amp; transport options can be customised.
            </p>
          </div>
        </div>
      </div>

      {/* Highlights */}
      {trip.highlights && trip.highlights.length > 0 && (
        <section className="section">
          <h2>Highlights</h2>
          <ul className="highlight-list">
            {trip.highlights.map((h, idx) => (
              <li key={idx}>• {h}</li>
            ))}
          </ul>
        </section>
      )}

      {/* Places (from includedPlaces populate) */}
      {trip.includedPlaces && trip.includedPlaces.length > 0 && (
        <section className="section">
          <h2>Places you’ll visit</h2>
          <ul className="places-list">
            {trip.includedPlaces.map((place) => (
              <li key={place._id || place.id}>
                {place.name || place.title || "Ella spot"}
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Itinerary */}
      {trip.itinerary && trip.itinerary.length > 0 && (
        <section className="section">
          <h2>Sample Itinerary</h2>
          <div className="timeline">
            {trip.itinerary.map((item, idx) => (
              <div key={idx} className="timeline-item">
                <div className="timeline-dot" />
                <div className="timeline-content">
                  <div className="timeline-header">
                    <span className="timeline-day">Day {item.day}</span>
                    {item.time && (
                      <span className="timeline-time">{item.time}</span>
                    )}
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="section cta-section">
        <h2>Ready to book this trip?</h2>
        <p>
          Contact us via WhatsApp or email with your preferred dates and number
          of guests. We’ll confirm availability and customise the plan for your
          stay at our guest hotel in Ella.
        </p>

        <div className="cta-buttons">
          <a
            href="https://wa.me/94XXXXXXXXX"
            className="cta-btn primary"
            target="_blank"
            rel="noreferrer"
          >
            Message on WhatsApp
          </a>
          <a href="mailto:yourhotel@gmail.com" className="cta-btn secondary">
            Send an email
          </a>
        </div>
      </section>
    </div>
  );
}

export default DayTripDetails;
