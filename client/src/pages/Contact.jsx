import React from "react";
import "./Contact.css";

function Contact() {
  return (
    <div className="contact-page">
      {/* Top intro / hero */}
      <section className="contact-hero">
        <h1>Contact & Book Your Stay</h1>
        <p>
          Send us your dates and we’ll get back to you with the best rate for our
          Ella guest hotel within a few hours.
        </p>
      </section>

      <section className="contact-layout">
        {/* LEFT: contact info cards */}
        <div className="contact-info">
          <div className="info-card">
            <h2>Direct Contact</h2>
            <ul>
              <li>📞 Phone: +94 77 603 1594</li>
              <li>📧 Email: happyskyella@gmail.com</li>
              <li>💬 WhatsApp: +94 77 798 0791</li>
            </ul>
          </div>

          <div className="info-card">
            <h2>Location</h2>
            <p>Happy Sky Ella </p>
            <p>Rawana ella temple road, Ella, Sri Lanka</p>
            <p>📍 10 minutes from Ella Railway Station</p>
          </div>

          <div className="info-card">
            <h2>Check-in & Check-out</h2>
            <p>Check-in: 2.00 PM</p>
            <p>Check-out: 11.00 AM</p>
          </div>

          <div className="info-card">
            <h2>Follow Us</h2>
            <p>Instagram · Facebook · WhatsApp</p>
          </div>
        </div>

        {/* RIGHT: booking form */}
        <div className="contact-form-card" id="booking">
          <h2>Send a Booking Request</h2>
          <p>Fill in a few details and we’ll confirm availability.</p>

          <form>
            <div className="form-row">
              <label>Full Name</label>
              <input type="text" placeholder="Enter your full name" />
            </div>

            <div className="form-row">
              <label>Email</label>
              <input type="email" placeholder="you@example.com" />
            </div>

            <div className="form-row">
              <label>Phone / WhatsApp</label>
              <input type="tel" placeholder="+94 7X XXX XXXX" />
            </div>

            <div className="form-row form-row-inline">
              <div>
                <label>Check-in</label>
                <input type="date" />
              </div>
              <div>
                <label>Check-out</label>
                <input type="date" />
              </div>
            </div>

            <div className="form-row">
              <label>Guests</label>
              <select>
                <option>1 Guest</option>
                <option>2 Guests</option>
                <option>3 Guests</option>
                <option>4+ Guests</option>
              </select>
            </div>

            <div className="form-row">
              <label>Message</label>
              <textarea
                rows="4"
                placeholder="Any special requests, trip dates, airport pickup, etc."
              ></textarea>
            </div>

            <button type="submit" className="primary-btn">
              Send Request
            </button>
          </form>

          <p className="small-note">
            💡 We also reply quickly on WhatsApp for urgent bookings.
          </p>
        </div>
      </section>

      {/* Optional map embed */}
      <section className="map-section">
        <h2>Find Us in Ella</h2>
        <div className="map-placeholder">
          {/* later you can embed a real Google Map iframe here */}
          <span>Map coming soon</span>
        </div>
      </section>
    </div>
  );
}

export default Contact;
