// src/pages/Places.jsx  (or wherever your file is)

import React from "react";
import { FiMapPin } from "react-icons/fi";
import "./Places.css";

// ⬇️ Change these paths & names after you add images to your project
// For example, keep them in /src/assets/places/
import rawanaEllaImg from "../assets/places/rawana-ella.JPG";
import rawanaTempleImg from "../assets/places/rawana-temple.jpg";
import ellaRockImg from "../assets/places/ella-rock.jpg";
import nineArchImg from "../assets/places/nine-arch-bridge.jpg";
import littleAdamsPeakImg from "../assets/places/little-adams-peak.jpg";
import cafechill from "../assets/places/cafe chill.jpg";
import cookeryclass from "../assets/places/cooking class.jpg";
import demodaraloop from "../assets/places/demodara loop.jpeg";
import diyaluma from "../assets/places/Diyaluma.jpg";
import flyingrawana from "../assets/places/flying rawana.jpeg";
import teafac from "../assets/places/halpewatte-tea-factory.jpg";
import kudarawana from "../assets/places/kudarawana.jpg";
import estate from "../assets/places/Kinellan estate.jpg";
import lipton from "../assets/places/Lipton seat.jpg";
import cave from "../assets/places/Ravana-Cave.jpg";

const PLACES = [
  {
    id: "rawana-ella",
    name: "Ravana Ella Falls",
    description:
      "A stunning roadside waterfall cascading down the cliff – perfect for a quick photo stop on the way to Wellawaya.",
    location: "Ella–Wellawaya Road",
    tag: "Waterfall",
    duration: "30–45 mins",
    image: rawanaEllaImg,
  },
  {
    id: "rawana-ella-temple",
    name: "Ravana Cave & Temple",
    description:
      "Climb up to the ancient cave linked to the Ravana legend and explore the peaceful temple surroundings.",
    location: "Near Ravana Falls",
    tag: "Temple • History",
    duration: "1–1.5 hours",
    image: rawanaTempleImg,
  },
  {
    id: "ella-rock",
    name: "Ella Rock",
    description:
      "A sunrise or morning hike with panoramic views over Ella Gap, tea estates and distant mountain ranges.",
    location: "Ella town trail",
    tag: "Hike",
    duration: "3–4 hours",
    image: ellaRockImg,
  },
  {
    id: "nine-arch-bridge",
    name: "Nine Arch Bridge",
    description:
      "Iconic stone bridge hidden among tea fields – best enjoyed during train crossings and misty mornings.",
    location: "Between Ella & Demodara",
    tag: "Viewpoint",
    duration: "1–2 hours",
    image: nineArchImg,
  },
  {
    id: "little-adams-peak",
    name: "Little Adam’s Peak",
    description:
      "Easy hike with rewarding 360° views – ideal for sunrise or golden hour photos over Ella’s valleys.",
    location: "Passara Road, Ella",
    tag: "Easy Hike",
    duration: "2–3 hours",
    image: littleAdamsPeakImg,
  },
  {
    id: "cafe chill",
    name: "Cafe Chill Ella",
    description:
      "We take great pride in serving the best coffee and meals in the heart of Ella. We also have a daily selection of fresh baked pastries and a delectable fast ..",
    location: "Passara Road, Ella",
    tag: "Cafe-Rest",
    duration: "15-20 min",
    image: cafechill,
  },
  {
    id: "cooking class",
    name: "Ella Spice Garden Cooking School",
    description:
      "The Ella Spice Garden Cooking Class offers an immersive culinary experience in Ella.",
    location: "Passara Road, Ella",
    tag: "Cookery class",
    duration: "15-20 min",
    image: cookeryclass,
  },
   {
    id: "demodara loop",
    name: "Demodara Loop",
    description:
      "The Demodara railway loop is an unexpected treat in the mountains near Ella in the highlands of Sri Lanka.",
    location: "Demodara",
    tag: "ViewPoint",
    duration: "45-55 min",
    image: demodaraloop,
  },
  {
    id: "Diyaluma",
    name: "Diyaluma WaterFall",
    description:
      "Diyaluma Falls is 220 m high and the second highest waterfall in Sri Lanka and 619th highest waterfall in the world.It has plenty of natural swimming pools at the top to swim in! The Diyaluma Falls is located around 1,5 hours away from Ella,",
    location: "Koslanda",
    tag: "WaterFall",
    duration: "2-3 hrs ",
    image: diyaluma,
  },
  {
    id: "flying rawana",
    name: "Flying Ravana",
    description:
      "Experience thrilling Ella adventure activities at Flying Ravana—from Sri Lanka's fastest zip-line to ATV rides, set amidst lush hills and scenic landscapes.",
    location: "Ella",
    tag: "Adventure",
    duration: "45 min - 1 hrs ",
    image: flyingrawana,
  },
  {
    id: "halpewatte-tea-factory",
    name: "Halpe Tea Factory",
    description:
      "Halpé Tea has been manufacturing & exporting finest Ceylon tea across the globe, with our own tea factories and plantations.",
    location: "Uva haputhale, Hela halpe ",
    tag: "Attract",
    duration: "1-1 15 hrs ",
    image: teafac,
  },
  {
    id: "Kinellan estate",
    name: "Kinellan Estate and Tea Factory",
    description:
      "Kinellan Tea Factory & Tea Centre is a historic tea manufacturing facility renowned for producing the famous Ceylon tea.",
    location: "Ella ",
    tag: "Attract",
    duration: "40-50 min ",
    image: estate,
  },
  {
    id: "kudarawana",
    name: "Kuda Rawana WaterFall",
    description:
      "This waterfall cascades down rocky cliffs surrounded by lush greenery, providing a perfect backdrop for memorable photos and serene moments.",
    location: "Rawana ella,Ella ",
    tag: "Waterfall",
    duration: "15-20 min ",
    image: kudarawana,
  },
  {
    id: "Lipton seat",
    name: "Lipton's Seat",
    description:
      "Lipton's Seat is a popular vantage point, from where Thomas Lipton would sit with a cup of tea in hand and proudly look over his estate.",
    location: "Punagala, Bandarawela ",
    tag: "Historical ViewPoint",
    duration: "2-3 hrs ",
    image: lipton,
  },
  {
    id: "Ravana-cave",
    name: "Ravana's Cave",
    description:
      "Ravana Falls and the nearby Ravana Cave & Temple are among Ella's most captivating attractions, blending stunning natural scenery with deep-rooted legend.",
    location: "Ravana Ella, Ella",
    tag: "Historical",
    duration: "40-50 min",
    image: cave,
  },
];

function Places() {
  return (
    <div className="places-page">
      {/* Hero card – matches home.css style */}
      <section className="places-hero">
        <h1>
          Explore Nearby <span>Places</span>
        </h1>
        <p>
          Waterfalls, viewpoints and hidden spots just a tuk-tuk ride away from
          Happy Sky Ella. Start with these must-visit gems around our guest
          house.
        </p>
      </section>

      <div className="places-grid">
        {PLACES.map((place) => (
          <article key={place.id} className="place-card">
            <img src={place.image} alt={place.name} />

            <span className="place-tag">{place.tag}</span>

            <h3>{place.name}</h3>
            <p>{place.description}</p>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginTop: "0.2rem",
              }}
            >
              <span className="place-location">
                <FiMapPin />
                {place.location}
              </span>

              <span className="place-pill">{place.duration}</span>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

export default Places;
