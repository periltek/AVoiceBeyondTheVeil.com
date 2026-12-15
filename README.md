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
- The front page tool bar has a floppy-shaped Warez tool. Drag it onto the 3.5 inch
  disc drive on the PC base to insert it, or click the floppy or the drive. The drive
  LED and LCD show the read. Click the floppy or the eject button to remove it.
  Warez covers homebrew applications (Appz) and hacker-made software (Warez).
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
