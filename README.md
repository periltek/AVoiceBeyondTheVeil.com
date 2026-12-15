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
- Page changes use the CRT tube transition: the current page collapses to a bright line
  and the next page opens from that line inside the same monitor frame. The animation
  lives in `assets/site.css` (`crt-tube-in`, `crt-tube-out`), and the link handling and
  `navigate()` helper live in `assets/fx.js`. The page `<head>` script adds `no-fx` when
  Transitions are off, so the tube opens at once. The Transitions switch controls it.
- The retro PC base sits under the monitor on every page. Its badge is
  `assets/img/periltek-badge.webp`. The base, boot overlay, power redirect and the
  Warez floppy drive live in `assets/machine.js`; their styles are in `assets/site.css`
  under `PC BASE`. The markup repeats on each page, like the monitor wrapper.
- The power button on the base shuts down to `shutdown.html` (the off screen). The
  power button on that page returns to `index.html` and boots the site again. The
  first arrival in a browser session also plays the PC boot overlay. The Transitions
  switch and reduced-motion setting control the boot overlay.
- The front page tool bar has a floppy-shaped Warez tool. Click it, or drag it onto
  the 3.5 inch disc drive on the PC base, to play the disk read. The drive LED and LCD
  show the read, then the browser opens the hidden `warez.html` page through the CRT
  tube. The eject button cancels a read. The same drive read is exposed to the Layr as
  `window.AVBVFloppy` from `assets/machine.js`. Warez covers homebrew applications
  (Appz) and hacker-made software (Warez).
- The Tools widget opens the tools list from `TOOLS` in `assets/widgets.js`. Vehicle
  Registry, WhoIs, Archive and Inbox open their pages. Inbox replaces Notices in the
  title only; the page content is still the notice page.
- The two Steganography tools are placeholder promotional links for now: one opens
  `https://periltek.com/` and one opens the direct Spit on It video on YouTube
  (`https://www.youtube.com/watch?v=6r0_s1OUMrY`). Add both to the editor/wizard
  list so they are not forgotten. Replace them with real tools later, or keep them
  as links until those tools exist. Change `STEG_PLACEHOLDERS` in
  `assets/widgets.js`, the Tool bar options build note and the editor/wizard entry
  together.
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
- The Layr exposes the cache as two tools on `layr.html`: the `warez` tool button and
  the `warez library` hidden-page entry. The `warez` tool opens a DOS window. It plays
  the floppy read on the PC base through `AVBVFloppy`, then lists the Appz and Warez
  like an old DOS directory. The prompt answers `DIR`, `DIR APPZ`, `DIR WAREZ`,
  `TYPE <file>`, `CLS`, `VER`, `VOL` and `EXIT`. The logic lives in
  `assets/warez-dos.js`; the panel uses `.wpanel--dos` and `.dos` in `assets/site.css`.
  The Layr console also opens the cache with `cd //tools/warez` and the full hidden
  page with `cd //warez`.
- Warez library packages are data only in this preview. No download page exists yet,
  and no file is sent. Change `assets/warez-data.js`, `assets/warez-dos.js`,
  `assets/warez.js`, the `warez.html` build note and the editor/wizard entry together.

## Editor/wizard list

Keep these entries on the editor/wizard list so they are updated when the real pages
and tools exist:

- Steganography: Hide: placeholder link to `https://periltek.com/`
  (`STEG_PLACEHOLDERS` in `assets/widgets.js`).
- Steganography: Read: placeholder link to
  `https://www.youtube.com/watch?v=6r0_s1OUMrY`.
- Warez library: all 20 packages in `assets/warez-data.js`. Each package has an
  empty `download` field and a `hook` (`warez/download/<id>`). Set `download` to the
  secret in-game download page and add the package id to the software crafting list.
