# AVoiceBeyondTheVeil.com
Primary backends for the platform

## The names

Keep each name on its own job. Do not use one for another.

| Name | What it is |
| --- | --- |
| A Voice Beyond the Veil | The home of an anthology of fiction games. |
| The Veil | The game. The first game in the anthology, and the secrecy the people live under. |
| All Out Anarchy | The first episode of The Veil. |
| PhiberWire | The hacker newspaper. It publishes in the Layr view. Say "the Wire", write it as one word. |
| The Dispatch | The public newsletter most readers see. |

The project folder on the desktop is named `Phiber Wire` because it started with the
website and the newsletter. That is the project name, not the game name.

## Build notes

- All public pages sit inside the retro monitor skin from `layr.html`. The wrapper,
  the SVG filters and the `.crt` layers are repeated in each page; the shared styles
  live in `assets/site.css` under `body.page--crt`.
- Page changes use the CRT tube transition: the screen folds to a bright line inside
  the monitor, and the next page opens from that line. The styles are `.crt`,
  `.crt.is-turning`, `.monitor::after` and the `crt-wake`, `crt-off`, `crt-line-in`
  and `crt-line-out` keyframes in `assets/site.css`. The link handling and
  `navigate()` helper live in `assets/fx.js`. The page `<head>` script adds `no-fx`
  when Transitions are off, so pages open at once. The Transitions switch controls it.
- The Satellite agency tool at `sat.html` has its own transition inside the page: it
  zooms smoothly into Kessler County, then lets the player pull back, pan and pick
  other connected city hubs. The map, hubs and SubLayr trunks live in
  `assets/sat-data.js` (`window.SAT`); the view, zoom, pan, detail, local hub viewer
  and the Roads and Nodes layer toggles live in `assets/sat.js`. Kessler County is the
  active hub. Hubs carry a `localHub` for an NNV-style micro hub (Kessler County,
  North Rockford, Stonehaven, Highridge, Central Spire, Inyo County, Acid Flats, Burning Lake and Crater Lake)
  or `connectOnly` for an info node: York City Ruins, Seattle, Dallas, Denver, Atlanta
  and The Angelen Reach are open connections to ruins, data and archives with no
  local hub. The Ivory Temple at Washington, D.C. is an open node reachable only from
  the Central Spire Civic Hub. Select a hub or one of its nodes and use Open local hub
  to zoom into the hub and open its local network in the Satellite stage, in normal
  and full screen mode; the local view uses the NNV 100 by 68 grid and a
  `localHub.region` crop of `assets/img/world-map.jpg`. The Satellite map shows all
  ten locations from `Assets/_Environments/World Map - Large With Legend.png`, plus
  the other city hubs, ruins and The Ivory Temple. Any hub still connected to SubLayr
  Networks is canon and feeds the node system on the web and in the game. The same
  open trunks hide the Layr back door in Kessler County. Satellite is addable to the
  county tool bar and appears in the Tools list.
- The Satellite map has a road layer for the continental highway network from the
  game level `Phiber Highway Level`. The Roads button hides or shows the layer, and
  the Nodes button hides or shows the SubLayr green nodes and lines. The layer draws
  three routes, numbered exits and mile ticks every 10 miles over the primary map
  image. Interstate 1 (Continental Highway 1) connects Acid Flats to South Harbor
  Ruins. Interstate 2 (Great Lakes-Crater Loop) loops from South Harbor Ruins through
  North Rockford, South Rockford, Highridge, Central Spire and Stonehaven back to
  South Harbor Ruins. Interstate 3 (Inyo Loop) loops from Inyo County (Pearsonville
  Junction) through Crater Lake, Burning Lake and Acid Flats back to Inyo County. The
  loops meet Interstate 1 at Acid Flats and South Harbor Ruins. `window.SAT.roads` in
  `assets/sat-data.js` holds the route lines, exits, miles, the two projection
  anchors and the marker spacing. The website pass moved the hub markers and the
  preview road points and exit grids to their corrected real-world and canon
  positions (North and South Rockford swapped, Yellowstone Acid Flats, Salt Lake
  Burning Lake, Oregon Crater Lake, Inyo/Pearsonville Junction and others). After the
  website review, move the game highway level, signs, road map overlay and nodes in
  step with `PhiberHighwayLevelBuilder`, `PhiberHighwaySigns` and
  `PhiberRoadMapProjection` under `Assets/_Phiber/MasterEditors/HighwayLevel`. The legend map
  `Assets/_Environments/World Map - Large With Legend.png` names the ten locations
  (North Rockford, South Rockford, Stonehaven, Highridge, Central Spire, South Harbor
  Ruins, Acid Flats, Burning Lake, Inyo County and Crater Lake). Its numbers label
  places and are not exit numbers.
- The map source files live in `Assets/_Environments/`: `World Map - Large.png`
  (4096x2731, sharpened source for the game and for future copies) and `World Map.jpg`
  (1248x832). The game uses the PNG for the full satellite simulation and FX. The site
  uses only the JPG copy at `root/assets/img/world-map.jpg`, to keep the site small.
  Change the PNG first, then export the JPG and copy it into the site.
- Kessler County sits in eastern Kentucky, from the Powell Valley and Stanton area to
  Jackson. The county is huge, and its Main branch office sits in the old Lexington
  and Winchester area. The NNV on `layr.html` draws the eight static networks over the
  Kessler County map crop from `assets/img/world-map.jpg`: `map.region` and the node
  positions live in `assets/nnv-data.js` (`nnv.js` draws the map, the satellite zoom
  from a square crop around a picked node to the full county view, and the placeholder
  trackers). Trackers show idle, moving and offline states as placeholders until the
  story characters are built.
- The retro PC base sits under the monitor on every page. Its badge is
  `assets/img/periltek-badge.webp`. The base, boot overlay, power redirect and the
  Warez floppy drive live in `assets/machine.js`; their styles are in `assets/site.css`
  under `PC BASE`. The markup repeats on each page, like the monitor wrapper.
- The power button on the base shuts down to `shutdown.html` (the off screen). The
  power button on that page returns to `index.html` and boots the site again. The
  first arrival in a browser session also plays the PC boot overlay. The Transitions
  switch and reduced-motion setting control the boot overlay.
- The system has two tool bars. The county tool bar sits on `index.html`
  (`data-desk="county"`) and holds the Kessler County desk tools: Help, News, Radio,
  Tools, Inbox, Veh. Registry, WhoIs, Archive and Satellite. `COUNTY_WIDGETS` in
  `assets/widgets.js` defines it. `DEFAULTS` is empty, so every county tool starts
  removed from the tool bar. `toolbar-options.html` adds them: the first four added
  fill hotkeys 1 to 4 in order, and later ones wait in the tray. Removing a widget
  clears its hotkey. Drag one filled hotkey onto another to swap them. The strip has a
  visible hotkey / mobile hot bar notation. The county tray choice is kept under
  `avbv.bar.v3`.
- The county door opens the Layr. The four county hotkeys on number keys 1 to 4 must
  hold the order Help, WhoIs, Radio, News (`ORDER` in `assets/layr.js`, also in the
  field notes and the office habit line). When the order matches, the Door tool
  appears. Remove one, and it goes. The key stays in the browser for four weeks. The
  county hotkey strip is kept under `avbv.bar.slots.v3`. On both bars, a widget in a
  hotkey is hidden from the tray; clear the hotkey to send it back to the tray.
- The Layr has its own tool bar on `layr.html` (`data-desk="layr"`) with the Curator
  tools from `LAYR_WIDGETS`: NNV, Encoder, Decoder, Radio, Tuner, Indexer, Tracewatch,
  Wire, Beacon and Ledger. The Layr hotkey strip is kept under
  `avbv.bar.slots.layr.v1`. There is no door on this bar. The Encoder and Decoder are
  Layr tools; the county desk does not carry the Decoder.
- Tap and hold launches the tool bars on touch screens. In `assets/layr.js`,
  `wireHold` and `HOLD_MS` (600 ms) start a timer on pointer down. Hold a filled
  hotkey or a tray button on either tool bar to launch its tool or page. A short
  tap keeps the normal action: clear a hotkey, fit a tray widget, or open a
  panel. A tap on a Layr tray button opens its options menu: Launch, and Fit to
  hotkey N (or Hotkey strip full). The dock bar of hotkeys has no options menu.
  The hold line and the `.barmenu` menu live in `assets/site.css`; keep the hold
  time in step with the `.6s` `bar-hold` animation.
- The warez floppy is a Layr-only tool on the Layr tool bar. Click it, or drag it onto
  the 3.5 inch disc drive on the PC base, to open the Layr Warez DOS window. The DOS
  window plays the disk read through `window.AVBVFloppy` from `assets/machine.js`; the
  drive LED and LCD show the read. The warez library entry on `layr.html` and the
  console command `cd //warez` open the hidden `warez.html` page. The eject button
  cancels a read. County pages have no floppy tool. Warez covers homebrew applications
  (Appz) and hacker-made software (Warez).
- The coded door value is `Zhofrph - Hqf/Ghf Fdoleudwlrq Whvwhg & Zrunlqj`. It
  appears in the Layr "Inside the door" card and in the Layr console under
  `cd //tools/*`. The Layr Decoder (wheel shift 3) turns it into
  `Welcome - Enc/Dec Calibration Tested & Working`. Use it to test the Encoder
  (shift 3) and the Decoder after each pass. The story message comes later; keep
  the value and the card in step when it changes.
- The Tools widget opens the tools list from `TOOLS` in `assets/widgets.js`. Vehicle
  Registry, WhoIs, Archive, Inbox and Satellite open their pages. Inbox replaces
  Notices in the title only; the page content is still the notice page.
- The old Steganography promotional links are retired from the Tools list. The
  Tools list now holds only the game pages: Vehicle Registry, WhoIs, Archive,
  Inbox and Satellite.
- The Warez library is a hidden Layr page at `warez.html`. It is noindex, nofollow
  and has no public menu link. It hides inside the county's own records network as a
  backdoor, under the Records Office's nose. It lists 10 common tool types from the
  old scene and 20 invented packages (10 Appz and 10 Warez) from
  `assets/warez-data.js`, drawn by `assets/warez.js`. Curators use a base-set of tools
  for all common jobs, and the library is there for them to use as needed. It stays
  open after re-education. Each package has a `hook` and an empty `download` field.
  Set `download` to the secret in-game download page path when that page exists, so
  the detail button skips discovery and opens the page. Register the package id with
  the software crafting list at the same time.
- The Layr exposes the cache as two entries on `layr.html`: the Warez floppy on the
  Layr tool bar and the `warez library` hidden-page entry. The floppy opens a DOS
  window. It plays
  the floppy read on the PC base through `AVBVFloppy`, then lists the Appz and Warez
  like an old DOS directory. The prompt answers `DIR`, `DIR APPZ`, `DIR WAREZ`,
  `TYPE <file>`, `CLS`, `VER`, `VOL` and `EXIT`. The logic lives in
  `assets/warez-dos.js`; the panel uses `.wpanel--dos` and `.dos` in `assets/site.css`.
  The Layr console also opens the cache with `cd //tools/warez` and the full hidden
  page with `cd //warez`.
- Warez library packages are data only in this preview. No download page exists yet,
  and no file is sent. Change `assets/warez-data.js`, `assets/warez-dos.js`,
  `assets/warez.js`, the `warez.html` build note and the editor/wizard entry together.
- The Back Page is the hidden game progress gallery at `backpage.html` (noindex, nofollow,
  not in the menu, the console or any page). It opens only from the Back Page widget on
  the Layr tool bar: a Website and crossbones icon (a globe over crossed bones) in
  `LAYR_WIDGETS` in `assets/widgets.js`.
  When the icon runs, `assets/layr.js` sets the tab mark `avbv.backpage.entry.v1` in
  `sessionStorage` and then opens the page; without the mark the gallery stays sealed
  and shows the no-entry notice.   The gallery is a swipe carousel with one slide per
  crater city from `assets/backpage-data.js` (`window.AVBV_BACKPAGE`): Stonehaven,
  Central Spire and Highridge. Each slide has a shot, the canon lines from the hub
  entries in `assets/sat-data.js`, and the latest Unity build line. After the city
  slides come the Archive slides (`window.AVBV_BACKPAGE.archive`, `ARC-01` to
  `ARC-09`): the swipe-able GDD and the world backstory from
  `The Phiber Wire Story Final.odt` and `Phiber Wire GDD (v1.0).md`. Each Archive
  slide has a record sheet on the left and label/text entries plus body lines on
  the right, with no upload button. After the Archive come the Gameplay records
  (`window.AVBV_BACKPAGE.gameplay`, `SYS-01` to `SYS-21`): one system record for
  each mechanic in the current Unity build, read from
  `Phiber Wire Gameplay Inventory.md` at the project root (27 December 2026).
  They use the same slide shape (sheet, lead, entries, body) with no upload
  button. The Metro One record (`ARC-06`) is a full
  profile: its left side is a nested swipeable shot carousel (six Unity views:
  portal, tunnel mouth, tunnel loop, station, train and maintenance halls) while
  its description and details stay on the right. The MOAB record (`ARC-02`) also
  carries `download` (`label`, `href`, `download`, `title`) for
  `assets/docs/MOAB_Classified_Dossier.pdf`. The counter and the kind label in
  the gallery head follow the slide (`City record`, `Archive record` or
  `Full profile` or `System record`), and the dots number all 33 pages (3 cities,
  9 Archive files, 21 Gameplay records). The three city shots are current Unity progress
  shots in `assets/img/backpage/` (`west-crater.jpg`, `east-crater.jpg`,
  `crater-bay.jpg`); the Metro One shots are `metro-one-*.jpg` in the same folder.
  The full GDD PDF is `assets/docs/phiber-wire-gdd-v1.0.pdf`,
  set in `gdd` (`href`, `download`, `label`) in `assets/backpage-data.js` and linked
  from the button under the gallery and from every Archive record. Upload shot (or drop an image on the frame)
  reads a PNG or JPG in the browser, fits it to 1280 px, turns it into a JPEG and
  keeps it per city under `localStorage` key `avbv.backpage.v1`. Nothing is sent to a
  server; a shot stays on the device where it was uploaded. Use build shot brings
  the build shot back. The haunted look (red CRT palette, title split, glitch bursts,
  flicker, the Archon OS fault console) lives only in `assets/backpage.css` and
  `assets/backpage.js`, scoped to `body.page--backpage`, and stops in still mode.
  Change the data file, the GDD, the GDD PDF, the progress shots, the `backpage.html` build note
  and the editor/wizard entry together.

## Editor/wizard list

Keep these entries on the editor/wizard list so they are updated when the real pages
and tools exist:

- Warez library: all 20 packages in `assets/warez-data.js`. Each package has an
  empty `download` field and a `hook` (`warez/download/<id>`). Set `download` to the
  secret in-game download page and add the package id to the software crafting list.
- The Back Page shots: `assets/img/backpage/` holds current Unity progress shots for
  Stonehaven, Central Spire and Highridge. Replace a shot with a fresh build shot when
  the cities change, or let the Curator upload a new shot on `backpage.html` (kept in
  the browser only). Keep the canon lines in `assets/backpage-data.js` in step with
  the hub entries in `assets/sat-data.js` and the build line in step with the smoke
  test report.
- Back Page Gameplay records: `gameplay` in `assets/backpage-data.js` holds the
  twenty-one system records `SYS-01` to `SYS-21` (snapshot, the room, Dream OS
  and power, desktop menu, NNV, satellite, telephony, companion phone, wire and
  web, Civil Registry, case file, Solder, discs, story, highway, player and
  vehicles, cities and metro, main menu, keys, saves, parked systems). Keep them
  in step with `Phiber Wire Gameplay Inventory.md` at the project root when a
  system is built, wired or changed, and move an entry out of Not Yet Wired when
  it gets hooked to the game. Add a record by appending an object to the
  `gameplay` list with the same fields as an Archive record (file, stamp, tag,
  name, line, lead, source, entries, body). The counter, dots, kind label
  (`System record`) and swipe follow it.
- Back Page Archive (the swipe-able GDD): `archive` in `assets/backpage-data.js` holds
  the nine Archive files `ARC-01` to `ARC-09` (world backstory and game facts). Keep
  them in step with `Phiber Wire GDD (v1.0).md` at the project root and
  `The Phiber Wire Story Final.odt`. The downloadable GDD PDF is
  `assets/docs/phiber-wire-gdd-v1.0.pdf`, built from the same markdown; rebuild it when
  the GDD changes. The Archive sheet styles live in
  `assets/backpage.css` under `Archive (GDD) slides`, scoped to `body.page--backpage`,
  and use the same red palette. Add a file by appending an object to the `archive`
  list (file, stamp, tag, name, line, lead, source, entries, body); add `shots`
  (image, alt, caption) on a record to turn it into a full profile with the nested
  shot carousel, and `download` (label, href, download, title) for a per-profile PDF.
  The counter, dots and swipe follow it. Keep the `backpage.html` note, the glossary terms and the GDD
  section 9 in step.
- Door calibration line: the Layr door value
  `Zhofrph - Hqf/Ghf Fdoleudwlrq Whvwhg & Zrunlqj` decodes at shift 3 to
  `Welcome - Enc/Dec Calibration Tested & Working`. Use it to test the Encoder and
  Decoder. Replace it with the later story hint when that pass is ready, and keep
  the door value, the Layr card and this note in step.
- SubLayr hubs: `assets/sat-data.js` holds the hubs, hub positions and SubLayr trunks
  for the Satellite tool. Kessler County is the active hub; the other hubs are
  canon trunk hubs, and South Harbor Ruins and South Rockford open their local
  networks later. Any hub still connected to SubLayr is canon and feeds the node
  system; keep the hub list, the node lists and the Satellite copy in step. Cut a
  hub from SubLayr when it must leave canon.
- World map: `Assets/_Environments/World Map - Large.png` is the 4096x2731
  sharpened source. `Assets/_Environments/World Map.jpg` is the 1248x832 site copy
  at `root/assets/img/world-map.jpg`. The game uses the PNG for full satellite
  simulation and FX; the site uses the JPG for the Satellite tool and NNV map.
  Update the PNG first, then export the JPG and copy it into the site. Keep the NNV
  crop, Satellite hubs, Kessler County location and placeholder trackers in step with
  the map.
- Highway road layer: `window.SAT.roads` in `assets/sat-data.js` mirrors the three
  routes of the game highway network (Interstates 1, 2 and 3). Keep the route
  control points, exit grid points, hub ids, mile values, total miles and the two
  projection anchors in step with `PhiberHighwayLevelBuilder.ApplyDefaultPlan`,
  `PhiberHighwaySigns` and `PhiberRoadMapProjection`. The game builds its overlay as
  `PH_RoadMapOverlay.png`; the site draws the layer as SVG in `assets/sat.js`.
  Update the Signs, road map and Satellite road layer together.
- Resources page: `resources.html` lists the world prefabs from the Prefab
  Generation scene in the Back Page style (red CRT), linked from `index.html`
  only (nav and Open the record list), not from the Layr and not from the Back
  Page. `window.AVBV_RESOURCES` in `assets/resources-data.js` holds the eleven
  building blocks (`blocks`: id, name, tag, line, lead, scene, count, shots and
  prefabs with name, size and optional note) and the 50 set and prop blocks
  (`sets`: name, count, names), including the nine Electronics blocks (115
  prefabs) that come from `Assets/Editor/PhiberElectronicsGen.cs`. `assets/resources.js` draws the cards and the
  set list; `assets/resources.css` holds the listing styles scoped to
  `body.page--resources` and `assets/backpage.css` supplies the palette, tube
  and title flicker. Shots are renders of the Prefab Generation scene in
  `assets/img/resources/`; the close-up is `start-set-closeup.jpg` (`_B5` beside
  `_B4` in the Buildings - Start Set block). Sizes are active renderer bounds in
  meters (width x height x depth). Keep the blocks, prefab names, sizes and
  shots in step with `PhiberBuildingGen.BuildingBlocks` and
  `PhiberBuildingGen.OtherBlocks` in `Assets/Editor/PhiberBuildingGen.cs`.
  `Assets/Editor/PhiberResources.cs` holds the render helpers.
- Electronics library: `Assets/Editor/PhiberElectronicsGen.cs` holds the item
  list, builds one prefab per electronics item into
  `Assets/_Geometry/_Electronics & Tech/_Prefabs/` with URP/Lit materials in
  `_Materials/`, lays out the nine Electronics blocks in the Prefab Generation
  scene and checks them (`Build` and `Verify`). Its block names are in
  `PhiberBuildingGen.OtherBlocks`. Sources sit under
  `_Electronics & Tech/_<Category>/<slug>/`.
- Logic summary PDF: `root/assets/docs/phiber-wire-logic-summary.pdf` is the
  eight-page plain-language summary of the logic systems under `Assets/_Logic`,
  `Assets/_Phiber`, `Assets/Editor` and `Assets/#Internal`. The glossary page
  links it from the download box with the label Download Logic Summary (PDF).
  Rebuild the PDF when a logic system is added, wired or changed, and keep it
  in step with `Phiber Wire Gameplay Inventory.md` and the system counts.
  Update the glossary download box and `Changes & Edits.txt` with the PDF.
- Game synopsis PDF: `root/assets/docs/phiber-wire-game-synopsis.pdf` is the
  six-page Phiber Wire: Agency vs Anarchy synopsis, built from
  `Phiber Wire - Game Synopsis.md` at the project root. The front page links it
  from the Open the record list with a Game synopsis (PDF) download link.
  Rebuild the PDF and update the front page link when the synopsis markdown
  changes. Keep the markdown, the PDF, the front page link and this note in step.
- Site canon pass (31 December 2026): the three crater cities are Stonehaven
  (industrial), Highridge (governmental) and Central Spire (corporate head and
  old-world military remnants). Keep the old ids and file names unchanged:
  `westcrater` is Stonehaven, `craterbay` is Highridge and `eastcrater` is Central
  Spire. The old West/East/Crater Bay names must not return to site copy. The
  Archive files `ARC-01` to `ARC-09` in `assets/backpage-data.js` and the city
  slides carry the story canon: the Lightning War and MOAB, the long winter and
  Rockford, the Crater Complex classes, President & CEO Coolidge and the Eugenics
  program, Metro One and Metro Two, The Life Line and the Rural Ruins, Acid Flats
  and Pearsonville, Agents and Hackers, hide and seek, re-education, gates and
  fake-document quizzes, vehicles, jobs, LambdaCam, pacification weapons and the
  Kessler County Archives website hook into the Layr. `assets/sat-data.js` holds
  named NNV nodes for all three city hubs; no node or stitch uses placeholder IP
  addresses. Update the Archive records, glossary, Satellite copy and README
  together when the canon changes.
