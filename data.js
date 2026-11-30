// ============================================================
//  EDIT THIS FILE to update the whole website.
//  Anything marked "placeholder" is made up: replace it.
// ============================================================

const SITE = {
  hero: {
    headline: "Getting around Pacificana.",
    sub: "The Pacificana Transport Authority runs the metro, light rail, buses and regional rail that connect the city."
  },

  server: { address: "pacificanaca.play.hosting", version: "1.20.1" },
  discord: { invite: "https://discord.gg/bJqcuM84jG", code: "bJqcuM84jG" },

  // Shown in the yellow bar at the top of the page. Set show to false to hide it.
  notice: { show: true, text: "We've moved to a new server." },

  // The ways to get around. color is the circle color, letter is what's written in it.
  // The descriptions are placeholders: replace them with how your services really work.
  modes: [
    { id: "metro", name: "Metro", letter: "M", color: "#3c44aa", textColor: "#ffffff", text: "Placeholder: describe the metro, such as where it runs and how often." },
    { id: "light-rail", name: "Light Rail", letter: "L", color: "#3ab3da", textColor: "#0f1e44", text: "Light rail services A, B, C, D, E, F, G and S run on the Bridgeport, Crownsburg, Embarcadero and Georgetown Lines and the Shuttle, linking Pacific Central, Union Station, Belasco City, Redsburgh and the airport.", photo: "photos/light-rail.jpg", photoAlt: "A light rail train waiting at a night platform at Junction Rd, its sign reading Centralia Commons." },
    { id: "bus", name: "Bus", letter: "B", color: "#f5a300", textColor: "#0f1e44", text: "Placeholder: describe the bus network." },
    { id: "regional", name: "Regional Rail", letter: "R", color: "#8932b8", textColor: "#ffffff", text: "Pacific Express Rail runs the Centralia Line and the Malibou Line from Pacific Central, out to the edges of Pacificana.", link: "#regional", linkLabel: "About Pacific Express Rail" }
  ],

  // Network map. Save your map image in the repo (for example as map.png) and set image to its name.
  // Leave image as "" to show "coming soon".
  map: {
    image: "map.png",
    alt: "Network map of the light rail: the Blue, Brown, Green, Purple, Red and Silver Lines, the Shuttle, and the Pacific River."
  },

  // Routes used by the trip planner. Each line lists its stops in order, from one end to the other.
  // A stop with the same name on two lines is where riders can change.
  // sample: true shows a note that these routes are examples. Set it to false (or delete it)
  // once these are your real lines.
  network: {
    sample: false,
    lines: [
      { id: "a", letter: "A", mode: "light-rail", name: "A Service", color: "#3c44aa", stops: ["Crownsburg", "Hampshire", "Curvetown", "Metropolis", "Union Station", "Belasco City", "Fieldview", "Redtown", "Redlands", "15th Ave", "Redsburgh"] },
      { id: "b", letter: "B", mode: "light-rail", name: "B Service", color: "#3c44aa", stops: ["Crownsburg", "Hampshire", "Curvetown", "Metropolis", "Union Station", "Belasco City", "Dorchester Heights", "Station Square", "Norwood Blvd", "Pacific Central", "Redwood Bay"] },
      { id: "c", letter: "C", mode: "light-rail", name: "C Service", color: "#f9801d", stops: ["Bridgeport", "Hampshire", "Curvetown", "Metropolis", "Union Station", "Belasco City", "Fieldview", "Redtown", "Station 17", "25th Street", "Queens"] },
      { id: "d", letter: "D", mode: "light-rail", name: "D Service", color: "#f9801d", stops: ["Bridgeport", "Hampshire", "Curvetown", "Metropolis", "Union Station", "Belasco City", "Square Plaza", "Metrotech", "50th Street"] },
      { id: "e", letter: "E", mode: "light-rail", name: "E Service", color: "#b02e26", stops: ["Embarcadero", "Pacific Central", "Norwood Blvd", "Station Square", "Centralia Commons", "Dorchester Heights", "Belasco City", "Fieldview", "Redtown", "Redlands", "15th Ave", "Redsburgh", "25th Street", "Queens"] },
      { id: "f", letter: "F", mode: "light-rail", name: "F Service", color: "#b02e26", stops: ["Embarcadero", "Pacific Central", "Norwood Blvd", "Station Square", "Dorchester Heights", "Belasco City", "Fieldview", "Redtown", "Redlands", "Junction Rd", "Penn Ave", "Bronx Ave", "I-10", "Del Mar", "Civic Plaza", "Airport Way", "Redsburgh", "Station 17", "Riverside"] },
      { id: "s", letter: "S", mode: "light-rail", name: "S Shuttle", color: "#9d9d97", stops: ["Redwood Bay", "Pacific Central", "Norwood Blvd", "Station Square", "Centralia Commons", "Dorchester Heights", "Belasco City", "Fieldview", "Redtown", "Station 17"] },
      { id: "s-airport", letter: "S", mode: "light-rail", name: "S Shuttle (Airport)", color: "#9d9d97", stops: ["Airport Way", "Airport"] },
      { id: "g", letter: "G", mode: "light-rail", name: "G Service", color: "#80c71f", stops: ["Georgetown", "Riverbanks", "Union Bayside", "Community Gardens", "Lloydstown", "Civic Banks", "Redsburgh", "15th Ave", "Redlands", "Redtown", "Fieldview", "Belasco City", "Union Station", "Metropolis", "Hightown", "Portland St", "Mali City", "Los Palmas"] }
    ]
  },

  // Service alerts. Delete every line for "Good service" on all modes.
  // mode: an id from the list above, or "all". level: "info", "delay" or "closure".
  // "delay" and "closure" change that mode's status on the Service today board.
  alerts: [
    { mode: "all", level: "info", title: "We've moved to a new server", text: "Everything now runs on pacificanaca.play.hosting (Minecraft 1.20.1).", date: "November 2026" }
    // { mode: "regional", level: "delay", title: "Delays on Pacific Express Rail", text: "Expect 10 minute delays while we repair track.", date: "Nov 30" },
    // { mode: "bus", level: "closure", title: "Bus service suspended", text: "No buses are running until further notice.", date: "Dec 1" }
  ],

  // Pacific Express Rail, the regional rail service
  regional: {
    name: "Pacific Express Rail",
    text: [
      "Pacific Express Rail is the regional rail service of the Pacificana Transport Authority. Its trains run along the Pacific coast, hauled by diesel locomotives and made up of two-level coaches in an ocean livery.",
    ],
    fleet: [
      { name: "GE P42DC", role: "Locomotive", description: "Diesel-electric locomotive that hauls our coach trains." },
      { name: "Bombardier Bi-Level", role: "Coach", description: "Two-level passenger coaches with seating on both decks." },
      { name: "Class 423", role: "Passenger", description: "Comfort and space focused." },
      { name: "Stadler FLIRT", role: "Passenger", description: "Comfort focused." }
    ]
  },

  about: [
    "The Pacificana Transport Authority (PTA) runs public transport in Pacificana, California, a fictional city in Minecraft. Our services are the metro, light rail, buses and Pacific Express Rail, our regional rail service."
  ],
  facts: {
    "Founded": "2026",
    "Minecraft version": "1.20.1",
    "Services": "4"
  },

  // News and history, newest first.
  news: [
    { date: "November 2026", title: "Pacific Express Rail joins the PTA", text: "Pacific Express Rail is now the regional rail service of the Pacificana Transport Authority, alongside the metro, light rail and buses.", highlight: true },
    { date: "November 2026", title: "We've moved to a new server", text: "All services now run on pacificanaca.play.hosting, still on Minecraft 1.20.1. Our Discord invite hasn't changed." },
    { date: "Now", title: "We're hiring", text: "The PTA needs operators, station staff and builders. See Jobs to apply." },
    { date: "2026", title: "Pacific Express Rail is founded", text: "A fictional railway is born in Minecraft." }
  ],

  // Screenshots. Upload your pictures into a folder called "photos" in the repo,
  // then add one line per picture, for example:
  //   { src: "photos/downtown.png", caption: "Downtown station at sunset" },
  gallery: [
    { src: "photos/light-rail.jpg", caption: "A Red Line light rail train at Junction Rd, bound for Centralia Commons" }
  ],

  // Staff list, for example: { name: "YourName", role: "Director" },
  team: [
  ],

  // Sample rules: edit these to match your server.
  rules: [
    "Be respectful to all riders and staff.",
    "No griefing, stealing or damaging PTA property such as tracks, stations, trains and buses.",
    "Keep tracks, roads and platforms clear of items, mobs and blocks.",
    "Stay on board until you reach your stop.",
    "Follow the instructions of PTA staff.",
    "No cheating or hacked clients.",
    "Keep chat friendly and don't spam."
  ],

  jobs: {
    intro: "Want to help run Pacificana's transport? We're always looking for people to join the team. Fill out the application and we'll get back to you on Discord.",
    applyUrl: "https://forms.gle/sGhKUa3823ztBfed7",
    positions: [
      { title: "Train Operator", description: "Drive passenger trains and keep services on time." },
      { title: "Bus Operator", description: "Drive a bus route and keep it on schedule." },
      { title: "Station Staff", description: "Look after a station, help riders and keep platforms tidy." },
      { title: "Builder", description: "Help build and extend track, roads, stations and scenery." }
    ]
  },

  ride: [
    "Join our Discord at <a href=\"https://discord.gg/bJqcuM84jG\" target=\"_blank\" rel=\"noopener\">discord.gg/bJqcuM84jG</a> to get the server details and connect with other riders.",
    "Join the server at pacificanaca.play.hosting (Minecraft 1.20.1) and head to any station or stop.",
    "Check the Service today board for delays before you travel.",
    "Board at your platform or stop and wait for your service.",
    "Stay on board until you reach your stop, and please don't grief the network."
  ]
};
