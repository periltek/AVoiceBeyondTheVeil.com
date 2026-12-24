// The Back Page: city progress shots, canon notes and the Archive (the swipe-able
// GDD) for the crater cities.
// The gallery on backpage.html reads window.AVBV_BACKPAGE. Each city has one
// slide: a progress shot from the current Unity build, the canon notes from
// assets/sat-data.js (window.SAT hubs) and the current build stats. After the
// city slides come the Archive slides: world backstory and game facts compiled
// from The Phiber Wire Story Final.odt and the compiled GDD. The Archive slides
// have no shot and no upload button; they draw a document sheet on the left and
// the facts on the right.
// Upload a new shot on the page. The browser keeps it under localStorage
// "avbv.backpage.v1". Nothing is sent anywhere. The full GDD PDF download
// lives in gdd (href, download, label) and is linked from the gallery and
// from every Archive record.
// Keep the role, place, terrain, access and network lines in step with the hub
// entries in assets/sat-data.js when the canon changes, and keep the Archive
// slides in step with the GDD and the story document.

window.AVBV_BACKPAGE = {
  version: "pass 4",
  storageKey: "avbv.backpage.v1",
  entryKey: "avbv.backpage.entry.v1",
  gdd: {
    label: "Download GDD (PDF)",
    href: "./assets/docs/phiber-wire-gdd-v1.0.pdf",
    download: "Phiber Wire GDD (v1.0).pdf",
    title: "Phiber Wire Game Design Document v1.0, full PDF",
  },
  cities: [
    {
      id: "westcrater",
      name: "West Crater",
      sub: "West Crater Civic Hub · West Crater Complex",
      tagline: "Industry · Manufacturing · Freight",
      image: "./assets/img/backpage/west-crater.jpg",
      alt: "West Crater in the current Unity build: the street grid and elevated ring highway sit below the fluted crater rim and a terraced canyon cut.",
      source: "Progress shot · Unity build · street grid, ring highway and canyon cut in the rim",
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
      alt: "East Crater in the current Unity build: the full crater floor grid and ring highway inside the rim, with canyon cuts and the pock-marked apron.",
      source: "Progress shot · Unity build · full crater aerial with canyon cuts",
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
      alt: "Crater Bay in the current Unity build: the pale lagoon, concentric streets, terraced canyon walls and the rim service road viaduct across the canyon.",
      source: "Progress shot · Unity build · lagoon, canyon terraces and rim service road",
      canon: [
        ["Role", "The middle city of the three crater cities: the government highrise and elite downtown of the Triple Crater Archipelago, built around a flooded crater lagoon. Ministries, the records tower, the Permit Office, the Tele-Court relay and the archive sit in the towers of the crater floor."],
        ["Crossing", "Interstate 2 travels through the lower middle with a slight crook. Each direction from the crook points to one of the other two cities, East Crater and West Crater."],
        ["Terrain", "Crater floor · central lagoon · ring highway in the inner wall · geometric street grid"],
        ["Access", "Interstate 2 through the crook in its lower middle · radial avenues at the other ring exits · 7 N-S and 13 E-W street lines, 130 m apart"],
        ["Centre", "The crater centre sits 550 m north of the crook, so the corridor crosses the lower middle of the crater."],
        ["Highway", "Exit 5 of Interstate 2, the Great Lakes-Crater Loop"],
        ["Network", "14 city networks · 5 placeholder IP nodes · 25 stitches"],
      ],
      build: "Ring highway 4 lanes · R 2100 m · deck 6.4 m · exits 10 · ramps 10 · pulloffs 156 · rim service road on the rim crest · scene Stonehaven.unity",
    },
  ],

  // The Archive: the swipe-able GDD and the world backstory. Each page has a
  // file number (ARC-01 ...), a document sheet on the left drawn from stamp,
  // name, lead and source, and the facts on the right drawn from tag, line,
  // entries (label / text pairs) and body (paragraphs). No shot, no upload.
  // Keep these pages in step with Phiber Wire GDD (v1.0).md at the project root.
  archive: [
    {
      id: "lightning-war",
      file: "ARC-01",
      stamp: "Archive copy · before the rods",
      tag: "World archive · Before the fall",
      name: "The Lightning War",
      line: "The digital 90s · the signal · the rods fall",
      lead: "At the peak of the digital 90s a global conflict ran across the networks, ten times faster than a human thought. Then, in a blink, it was over and the sky fell.",
      source: "World archive · file ARC-01 · compiled from The Phiber Wire Story Final",
      entries: [
        ["Signal", "Traffic lights blinked wildly. Global comms gave out a sound no one had heard before, and every speaker on a comm line carried it."],
        ["The fall", "Large metallic rods fell from the sky in the blink of an eye."],
        ["Strike", "A single rod struck the giant's weakest point: Yellowstone. The eastern seaboard was pockmarked by an onslaught of rods, large and small."],
        ["Three lights", "Three of the brightest lights came down with the three largest rods to fall. Ash fell everywhere: volcanic, town and people. The sky went dark for a long winter."],
      ],
      body: [
        "The old world ended in the time it takes to blink. What came after was not a war story. It was a long winter, and then the sound of people building again.",
      ],
    },
    {
      id: "moab",
      file: "ARC-02",
      stamp: "Restricted · orbital system",
      tag: "World archive · The weapon",
      name: "MOAB",
      line: "Multi-Orbital Accelerated Battery · the system that ended the world",
      lead: "MOAB is the orbital array that threw the rods. Its name means Multi-Orbital Accelerated Battery, and it is the system that ended the world.",
      source: "World archive · file ARC-02 · compiled from The Phiber Wire Story Final",
      download: {
        label: "Download MOAB Classified Dossier (PDF)",
        href: "./assets/docs/MOAB_Classified_Dossier.pdf",
        download: "MOAB_Classified_Dossier.pdf",
        title: "MOAB Classified Dossier, full PDF",
      },
      entries: [
        ["Array", "An orbital array of station-based rail guns, of an unknown number, soaks up pure solar energy."],
        ["Pulse", "When needed, it beams that energy into large capacitors that deliver a great pulse of power to an electromagnetic system."],
        ["Rods", "The system launches large copper-skinned rods straight to the Earth's surface with great kinetic force."],
        ["Records", "The array is still in orbit. The public record stops at the long winter; the Curators' hidden archive keeps the rest."],
      ],
      body: [
        "The Archive has no record of who ordered the array to fire. That page is still sealed.",
      ],
    },
    {
      id: "after-winter",
      file: "ARC-03",
      stamp: "Archive copy · the rebuilding",
      tag: "World archive · Rebuilding",
      name: "After the Winter",
      line: "Eastern Kentucky · reclaimed cities · the corporations",
      lead: "When the long winter ended, the people who survived came out to build again. Most of eastern Kentucky stood untouched under its mountains.",
      source: "World archive · file ARC-03 · compiled from The Phiber Wire Story Final",
      entries: [
        ["Shield", "The Appalachian Mountains shielded the land below them from the worst of the fall."],
        ["Reuse", "Survivors went to the ruins for material and learned architecture from the books and blueprints found in the rubble."],
        ["Donation", "Cities whose structures still stood gave their materials to a new society. It began as an attempt at continuity of government, and it lacked direction."],
        ["Corporations", "Corporations stepped in. They became very good at moving whole office buildings and infrastructure."],
        ["Rockford", "Their first flagship projects were North Rockford and South Rockford, raised from the sprawl that once ran from Lexington to Cincinnati."],
      ],
      body: [
        "Then a unique metal was found in the heart of three giant craters. From that find came the Crater Complex.",
      ],
    },
    {
      id: "crater-complex",
      file: "ARC-04",
      stamp: "Archive copy · the settlement",
      tag: "World archive · The settlement",
      name: "The Crater Complex",
      line: "Three crater cities · four classes · a highway to the ruins",
      lead: "A three-city system built around three giant craters, with four classes: Rural, Labour, Corporate and Continuity (Government).",
      source: "World archive · file ARC-04 · compiled from The Phiber Wire Story Final and the city canon",
      entries: [
        ["Classes", "Rural, Labour, Corporate and Continuity. One city for each class of three, and an expansive highway system to reach the rural ruins for source material."],
        ["Cities", "Three crater cities hold the classes: West Crater (industry and labour, where the main game starts), East Crater (business and corporate) and Crater Bay (government and elite downtown)."],
        ["Labour", "The labour class works the foundries, machine works, assembly halls, freight yards and scrap works, and pulls old-world tech and material from the ruins."],
        ["Continuity", "The Continuity branch keeps the ministries, the records tower, the Permit Office, the Tele-Court relay and the archive."],
        ["Rural", "Outside the craters, the Rural class lives in the ruins and works the highway supply line."],
      ],
      body: [
        "Each crater city sits inside its own rim, with a ring highway in the inner wall and a street grid on the crater floor. The city records on the other Back Page slides hold their canon details.",
      ],
    },
    {
      id: "life-line",
      file: "ARC-05",
      stamp: "Archive copy · highways",
      tag: "World archive · The highway",
      name: "The Life Line",
      line: "LL-01 · rebuilt from an older highway · no speed limit outside the cities",
      lead: "The Life Line is the highway system built from the ruins of an older one. It funnels resources to the crater cities, and the people of the Rural Ruins drive it.",
      source: "World archive · file ARC-05 · compiled from The Phiber Wire Story Final",
      entries: [
        ["Signs", "Exit signs and sections read with the prefix LL, for example Exit LL-01."],
        ["Limits", "There is no speed limit on the highway outside the cities. Drivers can attempt to run the expanse."],
        ["The run", "The best time to cross the expanse is at night. Day heat over the Great Plains overheats a vehicle and a body. Once a coast is reached, the heat is livable again."],
        ["Map", "The highway in the game and on the Satellite tool is the same ground: Interstates 1, 2 and 3 with numbered exits along them."],
      ],
      body: [
        "The Life Line is how the old world's roads became the new world's supply chain.",
      ],
    },
    {
      id: "metro",
      file: "ARC-06",
      stamp: "Transit profile · subterranean subway",
      tag: "World archive · Metro One full profile",
      name: "Metro One",
      line: "Subterranean subway system · four primary legs · Metro One and Metro Two",
      lead: "Two transit systems move people and freight between the craters and the ruins. Metro One is the only subterranean subway system that exists, and its underground halls and tunnels mirror the cities above.",
      source: "World archive · file ARC-06 · compiled from The Phiber Wire Story Final and the Stonehaven tunnel build",
      shots: [
        {
          image: "./assets/img/backpage/metro-one-portal.jpg",
          alt: "Metro One portal pair in the grass strip between the ring highway and the Crater Bay street grid, with approach lanes curving off the canyon highway.",
          caption: "Portal pair · grass before the pads and streets · Crater Bay ring",
        },
        {
          image: "./assets/img/backpage/metro-one-entrance.jpg",
          alt: "Metro One tunnel mouth under the ring highway, with a concrete headwall, yellow hazard band and a descending approach lane.",
          caption: "Tunnel mouth · descending lane into the underground loop",
        },
        {
          image: "./assets/img/backpage/metro-one-tunnel.jpg",
          alt: "Inside the Metro One underground highway tunnel: concrete ceiling, lane markings, support columns and the parallel metro track on the right.",
          caption: "Underground loop · highway lanes and Metro One track",
        },
        {
          image: "./assets/img/backpage/metro-one-station.jpg",
          alt: "Metro One station platform with tiled pillars, tiled ceiling panels, back wall panels and the yellow platform line beside the track.",
          caption: "Subway station · tiled platform under Crater Bay",
        },
        {
          image: "./assets/img/backpage/metro-one-train.jpg",
          alt: "Metro One train stopped at the platform, seen across the track behind a structural column and the station benches.",
          caption: "Metro One train · stopped at the platform",
        },
        {
          image: "./assets/img/backpage/metro-one-maintenance.jpg",
          alt: "Maintenance hall complex beside the tunnel, with long ceiling lights, concrete partitions, service rooms and equipment.",
          caption: "Maintenance halls · service maze beside the tunnel",
        },
      ],
      entries: [
        ["Metro One", "The only subterranean subway system that exists. It has four primary legs: three connect to the three crater cities, and one connects to a military airbase."],
        ["Tunnel loop", "The Crater Bay tunnel mirrors the inner elevated lagoon loop at the same radius. Twin portals sit in the grass strip between the ring highway and the street grid, one on each side of each canyon highway."],
        ["Metro framework", "Metro One runs parallel to the underground highway behind a line of concrete columns and steel beams, so the track and the highway stay visible from each other."],
        ["Station and halls", "A tiled subway station platform sits beside the Metro One track. A service corridor links the tunnel loop to a maze of maintenance halls, service rooms and equipment."],
        ["Metro Two", "A high-speed above-ground rail line. It can cross any part of the nation in under an hour and cuts right through the heart of the rural ruins."],
        ["Same train", "Agents and Hackers both ride the subway. In the same car, a Hacker must blend in like any other passenger, and an Agent can go deep cover to watch a crime."],
      ],
      body: [
        "Tunnels do not stay clean. Old tunnels built before the rods fell join the subway, and sanitation or maintenance work in the tunnels can run for miles like a quiet maze.",
      ],
    },
    {
      id: "acid-flats",
      file: "ARC-07",
      stamp: "Archive copy · labour",
      tag: "World archive · Labour",
      name: "Acid Flats",
      line: "Prison colony · geothermal plant · work release",
      lead: "Acid Flats is the region where the New Continuity built a prison as a labour-based holding facility. The labour keeps the geothermal operations running.",
      source: "World archive · file ARC-07 · compiled from The Phiber Wire Story Final and the location canon",
      entries: [
        ["Work release", "Inmates work the geothermal plant as their work release programme."],
        ["Acid", "Illegal chem production from the acids left by the volcanic deposits is sometimes found. It is often ignored, because it feeds the local pockets their greed."],
        ["Ruins", "Outside the crater complex and the Rockford metros, most of the map is Ruins, with a few places dotted here and there."],
        ["Pearsonville", "Pearsonville grew into an enormous junkyard after the rods fell. It helped clear the vehicles that littered the Life Line."],
      ],
      body: [
        "Acid Flats is a stop on the highway network: Interstate 3 passes through it, and Interstate 1 meets Interstate 3 there.",
      ],
    },
    {
      id: "agents-hackers",
      file: "ARC-08",
      stamp: "Archive copy · the game",
      tag: "World archive · The game",
      name: "Agents and Hackers",
      line: "Hide and seek · compounds · re-education",
      lead: "The game is hide and seek. Hackers build compounds and trade on the game economy. Agents track them down, raid the compound and send them through re-education.",
      source: "World archive · file ARC-08 · compiled from The Phiber Wire Story Final",
      entries: [
        ["Outposts", "Agency outposts sit across the Rural Ruins in key locations. Each has a 555 number and an Extension Directory: an Agent can call ahead, pick another Agent closer to a Hacker and take control of that Agent with the same case files."],
        ["Dorms", "Dorms act as the agency hotel chain. Each has a Conference room that works like a field office and carries most of the tools of Crater Complex HQ."],
        ["Ranks", "Agents earn promotions and credentials. Higher ranks unlock more resources, historical records and tactical tools for raids."],
        ["Cover", "Agents can go deep cover. A Hacker can be bugged, traced by GPS or arrested by gate guards when a warrant is active."],
        ["Trial", "A trial means re-education, a unique respawn cycle that simulates electroshock therapy. A Hacker's party can race the trial by erasing evidence, hacking the court docket or posting bond."],
        ["Gates", "At city gates and exits everyone presents identification. Fake documents are tested by a multiple-choice quiz that asks facts printed on the document."],
      ],
      body: [
        "An Agent cannot win until every party is arrested. Hackers can alter the outcome of a trial from outside, so time is always the factor.",
      ],
    },
    {
      id: "life-in-the-90s",
      file: "ARC-09",
      stamp: "Archive copy · daily life",
      tag: "World archive · Daily life",
      name: "Work, Wheels and Watchers",
      line: "Jobs · vehicles · weapons · the cameras",
      lead: "Players can simulate life in the crater cities and the ruins through many jobs, their vehicles, and the tools the New Continuity keeps on them.",
      source: "World archive · file ARC-09 · compiled from The Phiber Wire Story Final",
      entries: [
        ["Jobs", "Scrapper, salvage, refurbished tech and modified tech, sanitation and maintenance in the tunnels, factory, warehouse and more. Jobs open up by class and rank."],
        ["Slums", "Hackers choose a spawn district by profession. Scrappers live in the slums that climb the outer crater walls, like hillside slums."],
        ["Vehicles", "Vehicles carry fuel, speed, multi-seat travel, trunk storage and an engine bay. Parts come off and snap back after bolts, nuts and screws are removed. Bikes are for speed only. A mechanic job opens once a player has worked as a parts runner."],
        ["TeleHelm", "A digital helmet HUD for bike riders. It handles calls, texts, navigation and music hands free, and needs the helmet on."],
        ["Weapons", "Guns were removed under predatory gun laws before the rods fell, and recycling ammunition became profitable. Pacification weapons took their place. A few sit at critical positions, and only a few high-status jobs in the Spire and Highridge grant handheld access."],
        ["LambdaCam", "The LambdaCam Network lets Agents scan people from fixed cameras across the cities and some ruins. Posters advertise it; graffiti reads LambXXCam with a frown under the double X, and the word Silences."],
      ],
      body: [
        "The Kessler County Records Office website mirrors avoicebeyondtheveil.com. In the game it is a backdoor into the Layr, and the same hook on the real site points into the game for players who want the full setup.",
      ],
    },
  ],
};
