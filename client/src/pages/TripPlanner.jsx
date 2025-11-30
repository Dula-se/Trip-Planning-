// src/pages/TripPlanner.jsx
import React, { useState, useMemo } from "react";
import { useSearchParams, Link } from "react-router-dom";
import axios from "axios";
import "./TripPlanner.css";

const MOOD_LABELS = {
  "scenic-relaxed": "Scenic & Relaxed",
  "adventure-hiking": "Adventure & Hiking",
  "waterfalls-nature": "Waterfalls & Nature",
  "cafes-nightlife": "Cafés & Night Life",
};

function TripPlanner() {
  const [searchParams] = useSearchParams();
  const initialMood = searchParams.get("mood") || "scenic-relaxed";

  const [form, setForm] = useState({
    guestName: "",
    email: "",
    moodKey: initialMood,
    startDate: "",
    numDays: 3,
    pace: "relaxed",
    interests: [],
    notes: "",
  });

  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleCheckbox = (interest) => {
    setForm((prev) => {
      const exists = prev.interests.includes(interest);
      return {
        ...prev,
        interests: exists
          ? prev.interests.filter((i) => i !== interest)
          : [...prev.interests, interest],
      };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setStatus("");

    try {
      await axios.post("http://localhost:5000/api/itineraries", form);
      setStatus("Itinerary saved! We’ll use this to personalize your stay.");
      setSaving(false);
    } catch (err) {
      console.error(err);
      setStatus("Could not save itinerary. Please try again.");
      setSaving(false);
    }
  };

  const moodLabel = MOOD_LABELS[form.moodKey] || "Custom Trip";

  // simple preview text
  const previewSummary = useMemo(() => {
    const days = form.numDays || 1;
    const paceText =
      form.pace === "relaxed"
        ? "slow mornings and plenty of café breaks"
        : form.pace === "balanced"
        ? "a balanced mix of sightseeing and downtime"
        : "action-packed days with back-to-back activities";

    const interestText =
      form.interests.length > 0
        ? form.interests.join(", ")
        : "a bit of everything around Ella";

    return `A ${days}-day ${moodLabel.toLowerCase()} itinerary with ${paceText}, focusing on ${interestText}.`;
  }, [form.numDays, form.pace, form.interests, moodLabel]);

  return (
    <div className="planner-page">
      <header className="planner-header">
        <p className="breadcrumb">
          <Link to="/" className="breadcrumb-link">
            Home
          </Link>{" "}
          / Trip Planner
        </p>
        <h1>Trip Planner</h1>
        <p className="planner-subtitle">
          Tell us a few details and we’ll shape an itinerary that fits your
          chosen vibe in Ella.
        </p>
      </header>

      <main className="planner-grid">
        {/* LEFT: FORM */}
        <section className="planner-form-card">
          <h2>Guest & Trip Details</h2>

          <form onSubmit={handleSubmit} className="planner-form">
            <div className="field-row">
              <div className="field">
                <label>Guest name</label>
                <input
                  type="text"
                  name="guestName"
                  value={form.guestName}
                  onChange={handleChange}
                  placeholder="Eg: Wikum Surindu"
                  required
                />
              </div>

              <div className="field">
                <label>Email (optional)</label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="we’ll send your plan here"
                />
              </div>
            </div>

            <div className="field-row">
              <div className="field">
                <label>Trip style</label>
                <select
                  name="moodKey"
                  value={form.moodKey}
                  onChange={handleChange}
                >
                  {Object.entries(MOOD_LABELS).map(([key, label]) => (
                    <option key={key} value={key}>
                      {label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="field">
                <label>Check-in date</label>
                <input
                  type="date"
                  name="startDate"
                  value={form.startDate}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="field small">
                <label>Days</label>
                <input
                  type="number"
                  min="1"
                  max="10"
                  name="numDays"
                  value={form.numDays}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="field">
              <label>Preferred pace</label>
              <div className="pace-row">
                <button
                  type="button"
                  className={
                    "pill-toggle" +
                    (form.pace === "relaxed" ? " pill-toggle-active" : "")
                  }
                  onClick={() =>
                    setForm((p) => ({ ...p, pace: "relaxed" }))
                  }
                >
                  Relaxed
                </button>
                <button
                  type="button"
                  className={
                    "pill-toggle" +
                    (form.pace === "balanced" ? " pill-toggle-active" : "")
                  }
                  onClick={() =>
                    setForm((p) => ({ ...p, pace: "balanced" }))
                  }
                >
                  Balanced
                </button>
                <button
                  type="button"
                  className={
                    "pill-toggle" +
                    (form.pace === "packed" ? " pill-toggle-active" : "")
                  }
                  onClick={() =>
                    setForm((p) => ({ ...p, pace: "packed" }))
                  }
                >
                  Non-stop
                </button>
              </div>
            </div>

            <div className="field">
              <label>What are you most excited about?</label>
              <div className="interest-grid">
                {[
                  "Waterfalls",
                  "Viewpoints",
                  "Tea estates",
                  "Cafés & food",
                  "Train bridge spots",
                  "Night life",
                ].map((i) => (
                  <label key={i} className="checkbox-pill">
                    <input
                      type="checkbox"
                      checked={form.interests.includes(i)}
                      onChange={() => handleCheckbox(i)}
                    />
                    <span>{i}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="field">
              <label>Anything else we should know?</label>
              <textarea
                name="notes"
                value={form.notes}
                onChange={handleChange}
                rows="3"
                placeholder="Eg: travelling with kids, need easy hikes only, vegetarian food, etc."
              />
            </div>

            <div className="planner-actions">
              <button type="submit" className="btn primary" disabled={saving}>
                {saving ? "Saving itinerary…" : "Save my Ella itinerary"}
              </button>
              <span className="status-text">{status}</span>
            </div>
          </form>
        </section>

        {/* RIGHT: PREVIEW */}
        <aside className="planner-preview-card">
          <h2>Live Itinerary Preview</h2>
          <p className="preview-summary">{previewSummary}</p>

          <div className="preview-box">
            <h3>Day-by-day feel</h3>
            <ul>
              <li>
                Day 1 – Settle into the hotel, explore Ella town and catch your
                first view of Ella Gap.
              </li>
              <li>
                Day 2 – Signature {moodLabel} day with spots based on your
                favourites (waterfalls, hikes, cafés, or all of them).
              </li>
              <li>
                Day 3 – Free half-day for shopping, extra viewpoints or your
                favourite café before checkout.
              </li>
            </ul>
            <p className="tiny-note">
              Exact places will be confirmed by our team based on weather and
              train timings.
            </p>
          </div>
        </aside>
      </main>
    </div>
  );
}

export default TripPlanner;
