// seedDayTrips.js
const mongoose = require("mongoose");
const DayTrip = require("./models/DayTrip"); // adjust path if needed

const trips = [
  {
    title: "1-Day Classic Ella Tour",
    shortDescription:
      "Perfect romantic one-day trip covering Ella highlights – viewpoints, bridges and cozy cafés.",
    fullDescription:
      "Start with sunrise views from Little Adam’s Peak, wander across Nine Arch Bridge, then slow down with tea, cafés and a sunset viewpoint. Ideal first-time Ella experience.",
    durationDays: 1,
    audienceType: "couple",
    imageUrl:
      "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&w=1200&q=80",
    isPopular: true,
    priceLKR: 18500,
    highlights: [
      "Sunrise at Little Adam’s Peak",
      "Walk across Nine Arch Bridge",
      "Cafe-hopping in Ella town",
      "Golden-hour sunset viewpoint"
    ],
    includedPlaces: [
      "Little Adam’s Peak",
      "Nine Arch Bridge",
      "Ella Town",
      "Sunset Viewpoint"
    ],
    itinerary: [
      {
        day: 1,
        time: "5.30 am",
        title: "Sunrise hike to Little Adam’s Peak",
        description:
          "Early start with a gentle hike and panoramic views over tea valleys."
      },
      {
        day: 1,
        time: "9.30 am",
        title: "Breakfast & coffee in Ella town",
        description:
          "Return to town for a slow breakfast at a cozy café on the main street."
      },
      {
        day: 1,
        time: "1.00 pm",
        title: "Nine Arch Bridge & jungle walk",
        description:
          "Walk through the forest path to the bridge and wait for the iconic train crossing."
      },
      {
        day: 1,
        time: "4.30 pm",
        title: "Sunset viewpoint & dinner",
        description:
          "Head to a quieter viewpoint for soft evening light, followed by dinner in town."
      }
    ]
  },

  {
    title: "Waterfalls & Natural Pools Day Escape",
    shortDescription:
      "Chasing waterfalls, jungle roads and natural infinity pools around Ella.",
    fullDescription:
      "A refreshing day around Ella’s best waterfalls with relaxed swims, jungle roads and photo stops. Great for nature-lovers who enjoy light walks and cold water dips.",
    durationDays: 1,
    audienceType: "family",
    imageUrl:
      "https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?auto=format&fit=crop&w=1200&q=80",
    isPopular: true,
    priceLKR: 21000,
    highlights: [
      "Visit 2–3 waterfalls in one loop",
      "Short jungle walks with viewpoints",
      "Safe natural pools for a quick dip",
      "Lunch at a local village spot"
    ],
    includedPlaces: [
      "Diyaluma area (upper pools)",
      "Rawana Falls view stop",
      "Local village restaurant"
    ],
    itinerary: [
      {
        day: 1,
        time: "7.30 am",
        title: "Drive out of Ella towards the falls",
        description:
          "Scenic countryside drive with quick photo stops at valleys and tea fields."
      },
      {
        day: 1,
        time: "10.00 am",
        title: "Waterfall hike & natural pools",
        description:
          "Guided walk to upper pools, with plenty of time for photos and relaxing."
      },
      {
        day: 1,
        time: "1.30 pm",
        title: "Village lunch & chill time",
        description:
          "Simple rice & curry or kottu at a family-run place away from the crowds."
      },
      {
        day: 1,
        time: "3.30 pm",
        title: "Second waterfall stop & return",
        description:
          "Short stop at a roadside waterfall before heading back to Ella."
      }
    ]
  },

  {
    title: "Kids-Friendly Ella Explorer",
    shortDescription:
      "Gentle viewpoints, mini train rides and ice-cream stops for little adventurers.",
    fullDescription:
      "Designed for families with younger kids. Short walks, safe viewpoints, mini train ride segments and plenty of snack breaks – all at an easy pace.",
    durationDays: 1,
    audienceType: "with-children",
    imageUrl:
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80",
    isPopular: false,
    priceLKR: 19500,
    highlights: [
      "Short walk to a child-friendly viewpoint",
      "Mini train ride segment",
      "Play time in tea fields",
      "Ice-cream / juice stops"
    ],
    includedPlaces: [
      "Child-friendly viewpoint",
      "Nearest small station",
      "Tea field photo stop"
    ],
    itinerary: [
      {
        day: 1,
        time: "9.00 am",
        title: "Lazy breakfast & trip briefing",
        description:
          "Start later in the morning so kids are fresh and everyone is relaxed."
      },
      {
        day: 1,
        time: "10.30 am",
        title: "Short viewpoint walk",
        description:
          "Easy, shaded walk with railings and plenty of photo opportunities."
      },
      {
        day: 1,
        time: "1.00 pm",
        title: "Mini train ride",
        description:
          "Hop on for a 30–40 minute scenic ride and hop off at the next station."
      },
      {
        day: 1,
        time: "3.00 pm",
        title: "Tea fields & ice-cream stop",
        description:
          "Let kids run around in the tea fields (safely!) and finish with treats in town."
      }
    ]
  },

  {
    title: "Summit & Tea Trails – Hiker’s Day Out",
    shortDescription:
      "Longer hike, ridge views and hidden tea trails for active adults.",
    fullDescription:
      "For travellers who like to move. A slightly more demanding hike with ridge views, followed by off-beat tea trails and a simple late lunch.",
    durationDays: 1,
    audienceType: "adults",
    imageUrl:
      "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=1200&q=80",
    isPopular: false,
    priceLKR: 23000,
    highlights: [
      "2–3 hour ridge hike",
      "Less-touristy viewpoints",
      "Walk through working tea estates",
      "Local tea-tasting stop"
    ],
    includedPlaces: [
      "Off-beat ridge trail",
      "Tea estate trails",
      "Local tea factory / kiosk"
    ],
    itinerary: [
      {
        day: 1,
        time: "6.30 am",
        title: "Trailhead & sunrise climb",
        description:
          "Start early to beat the heat and enjoy clear skies on the ridge."
      },
      {
        day: 1,
        time: "10.30 am",
        title: "Descent through tea trails",
        description:
          "Descend via quiet tea lanes with views over valleys and villages."
      },
      {
        day: 1,
        time: "12.30 pm",
        title: "Tea stop with workers’ stories",
        description:
          "Sip freshly brewed tea and learn how the surrounding estates operate."
      },
      {
        day: 1,
        time: "3.00 pm",
        title: "Return to Ella & free time",
        description:
          "Back to town with suggestions for evening massages and dinner spots."
      }
    ]
  },

  {
    title: "Solo Slow Day – Cafés, Books & Viewpoints",
    shortDescription:
      "A soft, unhurried Ella day crafted for solo travellers who like space and quiet.",
    fullDescription:
      "If you’re travelling alone and don’t want to rush, this day combines scenic walks with curated café stops, sunset spots and optional coworking time.",
    durationDays: 1,
    audienceType: "solo",
    imageUrl:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80",
    isPopular: true,
    priceLKR: 16000,
    highlights: [
      "Morning viewpoint walk at your pace",
      "Hand-picked quiet cafés",
      "Optional coworking / reading time",
      "Sunset drink overlooking the valley"
    ],
    includedPlaces: [
      "Quiet morning viewpoint",
      "Two selected cafés",
      "Sunset bar / viewpoint"
    ],
    itinerary: [
      {
        day: 1,
        time: "8.30 am",
        title: "Gentle morning walk",
        description:
          "Flexible start time; guide adjusts pace based on how you feel that morning."
      },
      {
        day: 1,
        time: "11.00 am",
        title: "Brunch & journal break",
        description:
          "Find a corner seat, plug in your headphones, write or read as long as you like."
      },
      {
        day: 1,
        time: "2.30 pm",
        title: "Optional coworking / massage",
        description:
          "Choose between a quiet coworking space in town or a wellness session."
      },
      {
        day: 1,
        time: "5.30 pm",
        title: "Sunset drink with a view",
        description:
          "End the day at a viewpoint bar watching mist roll over the hills."
      }
    ]
  },

  {
    title: "Weekend Getaway – 2-Day Ella & Tea Country",
    shortDescription:
      "Two relaxed days mixing viewpoints, waterfalls and tea country with time to breathe.",
    fullDescription:
      "A soft 2-day escape from your guest hotel with a balanced mix of classic Ella highlights, waterfalls and quiet tea country. Ideal for couples or small friend groups who don’t want to cram everything into one day.",
    durationDays: 2,
    audienceType: "couple",
    imageUrl:
      "https://images.unsplash.com/photo-1526481280695-3c687fd543c0?auto=format&fit=crop&w=1200&q=80",
    isPopular: true,
    priceLKR: 39500,
    highlights: [
      "Evening arrival walk & dinner",
      "Classic Ella sights spread over two days",
      "Waterfall and tea-country loop",
      "Plenty of built-in free time"
    ],
    includedPlaces: [
      "Little Adam’s Peak",
      "Nine Arch Bridge",
      "Tea country viewpoints",
      "Nearby waterfall"
    ],
    itinerary: [
      {
        day: 1,
        time: "10.00 am",
        title: "Classic Ella highlights at easy pace",
        description:
          "Split Little Adam’s Peak, Nine Arch Bridge and café time across the first day."
      },
      {
        day: 1,
        time: "7.00 pm",
        title: "Dinner with valley views",
        description:
          "Table reserved at a restaurant overlooking the hills (can be customised)."
      },
      {
        day: 2,
        time: "9.00 am",
        title: "Waterfall & tea-country loop",
        description:
          "Drive out towards waterfalls and quieter tea valleys, with flexible photo stops."
      },
      {
        day: 2,
        time: "4.00 pm",
        title: "Return to hotel & farewell",
        description:
          "Drop-off at your guest hotel with suggestions for onward travel from Ella."
      }
    ]
  }
];

async function seed() {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/ella_travel_planner"); // change DB name if needed
    await DayTrip.deleteMany({});
    await DayTrip.insertMany(trips);
    console.log("✅ Day trips seeded");
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

seed();
