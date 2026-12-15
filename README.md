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
