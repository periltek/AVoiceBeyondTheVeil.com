// The Back Page: city progress shots and canon notes for the crater cities.
// The gallery on backpage.html reads window.AVBV_BACKPAGE. Each city has one
// slide: a placeholder shot from the Unity build and the canon notes from
// assets/sat-data.js (window.SAT hubs) plus the current build stats.
// Upload a new shot on the page. The browser keeps it under localStorage
// "avbv.backpage.v1". Nothing is sent anywhere.
// Keep the role, place, terrain, access and network lines in step with the hub
// entries in assets/sat-data.js when the canon changes.

window.AVBV_BACKPAGE = {
  version: "pass 1",
  storageKey: "avbv.backpage.v1",
  entryKey: "avbv.backpage.entry.v1",
  cities: [
    {
      id: "westcrater",
      name: "West Crater",
      sub: "West Crater Civic Hub · West Crater Complex",
      tagline: "Industry · Manufacturing · Freight",
      image: "./assets/img/backpage/west-crater.jpg",
      alt: "West Crater in the Unity build: the ring highway runs on piers along the inner crater rim above the street grid.",
      source: "Placeholder · Unity build shot 23 · ring highway over the city grid",
      canon: [
        ["Role", "The West Crater Complex, the industrial city of the Triple Crater Archipelago: foundries, machine works, assembly halls, the freight yard and the scrap works sit inside the crater ring."],
        ["Start", "Start of the main game. The game opens on the east on-ramp from the street grid to the ring."],
        ["Terrain", "Crater floor · ring highway in the inner wall · geometric street grid"],
        ["Access", "Interstate 2 at the North and South gates · radial avenues at the other ring exits · 7 N-S and 13 E-W street lines, 130 m apart"],
        ["Highway", "Exit 6 of Interstate 2, the Great Lakes-Crater Loop"],
        ["Network", "12 city networks · 5 placeholder IP nodes · 24 stitches"],
      ],
      build: "Ring highway 4 lanes · R 2100 m · deck 6.4 m · exits 10 · ramps 10 · pulloffs 317 · scene CentralSpire.unity",
    },
    {
      id: "eastcrater",
      name: "East Crater",
      sub: "East Crater Civic Hub · East Crater Complex",
      tagline: "Business · Finance · Commerce",
      image: "./assets/img/backpage/east-crater.jpg",
      alt: "East Crater in the Unity build: the crater floor holds the geometric street grid and the ring highway inside the rim.",
      source: "Placeholder · Unity build shot 19 · crater aerial",
      canon: [
        ["Role", "The business city of the Triple Crater Archipelago. Banks, trade floors, insurers, customs, the registry and clearing houses fill the crater blocks."],
        ["Gate", "The only gateway to The Ivory Temple. The single open line leaves from the North East gate."],
        ["Terrain", "Crater floor · ring highway in the inner wall · geometric street grid"],
        ["Access", "Interstate 2 at the North and South gates · radial avenues at the other ring exits · 7 N-S and 13 E-W street lines, 130 m apart"],
        ["Highway", "Exit 4 of Interstate 2, the Great Lakes-Crater Loop"],
        ["Network", "12 city networks · 5 placeholder IP nodes · 24 stitches · 1 open link to The Ivory Temple"],
      ],
      build: "Ring highway 4 lanes · R 2100 m · deck 6.4 m · exits 10 · ramps 10 · pulloffs 315 · scene HighRidge.unity",
    },
    {
      id: "craterbay",
      name: "Crater Bay",
      sub: "Crater Bay Civic Hub · Central lagoon city",
      tagline: "Government · Elite downtown · Lagoon",
      image: "./assets/img/backpage/crater-bay.jpg",
      alt: "Crater Bay in the Unity build: the flooded crater lagoon sits beside the street grid and the ring highway follows the rim.",
      source: "Placeholder · Unity build shot 19 · crater aerial with lagoon",
      canon: [
        ["Role", "The middle city of the three crater cities: the government highrise and elite downtown of the Triple Crater Archipelago, built around a flooded crater lagoon. Ministries, the records tower, the Permit Office, the Tele-Court relay and the archive sit in the towers of the crater floor."],
        ["Crossing", "Interstate 2 travels through the lower middle with a slight crook. Each direction from the crook points to one of the other two cities, East Crater and West Crater."],
        ["Terrain", "Crater floor · central lagoon · ring highway in the inner wall · geometric street grid"],
        ["Access", "Interstate 2 through the crook in its lower middle · radial avenues at the other ring exits · 7 N-S and 13 E-W street lines, 130 m apart"],
        ["Centre", "The crater centre sits 550 m north of the crook, so the corridor crosses the lower middle of the crater."],
        ["Highway", "Exit 5 of Interstate 2, the Great Lakes-Crater Loop"],
        ["Network", "14 city networks · 5 placeholder IP nodes · 25 stitches"],
      ],
      build: "Ring highway 4 lanes · R 2100 m · deck 6.4 m · exits 10 · ramps 10 · pulloffs 156 · scene Stonehaven.unity",
    },
  ],
};
