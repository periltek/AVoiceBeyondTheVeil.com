// The county and Layr tool bars, the Tool bar options page, and the working tools.
// COUNTY_WIDGETS defines the county desk bar: the front page tray and the options
// page read that list. LAYR_WIDGETS defines the Layr bar on layr.html. The choice
// stays in this browser. Nothing is sent anywhere.

(function () {
  var KEY = "avbv.bar.v3";
  var SLOTS_KEY = "avbv.bar.slots.v3";
  var LAYR_SLOTS_KEY = "avbv.bar.slots.layr.v1";
  var SLOT_COUNT = 4;
  var DEFAULTS = [];

  // Each side of the system has its own tool bar.
  // COUNTY_WIDGETS: the Kessler County desk. The options page reads this list.
  // All county widgets start removed from the tool bar. The options page adds
  // them: the first four added fill hotkeys 1 to 4, and later ones wait in the
  // tray. LAYR_WIDGETS: the Curator tools. The Layr page shows all of them.
  // state: "works now" opens a tool panel or a page. "at launch" is a placeholder.
  // tool: true means the widget opens a tool panel. It can still hold a hotkey.
  // href: the widget opens its page when its hotkey runs.
  var COUNTY_WIDGETS = [
    {
      id: "help", name: "Help", state: "at launch",
      what: "How to play, command examples, and short guides written as news reports.",
      icon: '<circle cx="12" cy="12" r="9"/><path d="M9.4 9.4a2.8 2.8 0 1 1 3.9 2.5c-.8.4-1.3 1-1.3 1.9"/><path d="M12 17.2h.01"/>',
    },
    {
      id: "news", name: "News", state: "at launch",
      what: "Plays the reels and promos for the episode.",
      icon: '<path d="M5 4h11l3 3v13H5z"/><path d="M8 9h8 M8 13h8 M8 17h5"/>',
    },
    {
      id: "radio", name: "Radio", state: "works now",
      what: "Plays the soundtrack from the channel. Spit on It is the first track. Use the arrows to move along the list.",
      img: "./assets/img/radio-frame.png",
    },
    {
      id: "tools", name: "Tools", state: "works now", tool: true,
      what: "Opens the tools list: Vehicle Registry, WhoIs, Archive, Inbox and the Steganography tools.",
      icon: '<path d="M4 6h16v12H4z"/><path d="M7 10l2 2-2 2 M11 14h4"/>',
    },
    {
      id: "inbox", name: "Inbox", state: "works now", href: "./notice.html",
      what: "Reads notices from the office. This replaces the Notices title only.",
      icon: '<path d="M4 5h16v14H4z"/><path d="M4 13h5l1.2 2h3.6L15 13h5"/>',
    },
    {
      id: "vehicle-registry", name: "Veh. Registry", state: "works now", href: "./registry.html",
      what: "Looks up a vehicle by VIN or plate in the August extract.",
      icon: '<path d="M4 14l1.6-4.2A2 2 0 0 1 7.5 8h9a2 2 0 0 1 1.9 1.8L20 14v4h-2v-2H6v2H4z"/><circle cx="7.5" cy="14" r="1"/><circle cx="16.5" cy="14" r="1"/>',
    },
    {
      id: "whois", name: "WhoIs", state: "works now", href: "./whois.html",
      what: "Looks up who holds a name on the invented web.",
      icon: '<circle cx="12" cy="12" r="9"/><path d="M3.5 12h17 M12 3.5c2.5 2.4 3.8 5.2 3.8 8.5S14.5 18.1 12 20.5c-2.5-2.4-3.8-5.2-3.8-8.5S9.5 5.9 12 3.5z"/>',
    },
    {
      id: "archive", name: "Archive", state: "works now", href: "./archive.html",
      what: "Lists everything the office has published, newest first.",
      icon: '<path d="M4 5h16v4H4z"/><path d="M6 9v10h12V9"/><path d="M10 13h4"/>',
    },
    {
      id: "sat", name: "Satellite", state: "works now", href: "./sat.html",
      what: "Opens the SubLayr satellite map. Zoom into Kessler County, then out to the other hubs still linked to SubLayr Networks.",
      icon: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="2.2"/><path d="M12 2.5v3 M12 18.5v3 M2.5 12h3 M18.5 12h3"/>',
    },
  ];

  var LAYR_WIDGETS = [
    {
      id: "nnv", name: "NNV", state: "works now", tool: true,
      what: "Network node viewer. Cycle the SubLayr hubs and open their local networks: every node and stitch on the map.",
      icon: '<circle cx="6" cy="7" r="2"/><circle cx="18" cy="7" r="2"/><circle cx="12" cy="17" r="2"/><path d="M8 7h8 M7 9l4 6 M17 9l-4 6"/>',
    },
    {
      id: "encoder", name: "Encoder", state: "works now", tool: true,
      what: "Writes a line for the decoder. Type a message, turn the wheel, then copy the coded line into a video description.",
      icon: '<path d="M4 20l4-1 11-11-3-3L5 16z"/><path d="M14 6l3 3"/>',
    },
    {
      id: "decoder", name: "Decoder", state: "works now", tool: true,
      what: "Reads a line that was shifted along the alphabet. Paste a coded line, then turn the wheel until the letters make words.",
      icon: '<circle cx="8" cy="12" r="3.4"/><path d="M11.4 12H21"/><path d="M17 12v4"/><path d="M20 12v3"/>',
    },
    {
      id: "radio", name: "Radio", state: "works now",
      what: "Plays the soundtrack from the channel. Spit on It is the first track. Use the arrows to move along the list.",
      img: "./assets/img/radio-frame.png",
    },
    {
      // The Back Page: the hidden city progress gallery. The Website and
      // crossbones icon (a globe over crossed bones) is the only way in.
      // assets/layr.js sets the tab mark before it opens the page; without the
      // mark the gallery stays sealed.
      id: "backpage", name: "Back Page", state: "works now", href: "./backpage.html",
      what: "Opens The Back Page: the hidden city progress gallery. Swipe each crater city, read its canon notes and upload a new shot from Unity.",
      icon: '<circle cx="12" cy="8" r="4.9"/><path d="M7.1 8h9.8 M12 3.1c1.8 2.1 1.8 7.7 0 9.8 M12 3.1c-1.8 2.1-1.8 7.7 0 9.8"/><path d="M4.4 14.6l15.2 5.4 M19.6 14.6L4.4 20"/><circle cx="4.2" cy="14.4" r="1.2"/><circle cx="19.8" cy="14.4" r="1.2"/><circle cx="4.2" cy="20.2" r="1.2"/><circle cx="19.8" cy="20.2" r="1.2"/>',
    },
    {
      id: "tuner", name: "Tuner", state: "at launch",
      what: "Reads a carrier on line 04. Finds a signal under the noise.",
      icon: '<circle cx="12" cy="12" r="8"/><path d="M12 12l4-4"/><circle cx="12" cy="12" r="1.6"/>',
    },
    {
      id: "indexer", name: "Indexer", state: "at launch",
      what: "Searches the public record for one name or one number.",
      icon: '<circle cx="10.5" cy="10.5" r="5.5"/><path d="M15 15l5 5"/>',
    },
    {
      id: "tracewatch", name: "Tracewatch", state: "at launch",
      what: "Watches an agent follow a line. Shows how far the trace has gone.",
      icon: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.8"/>',
    },
    {
      id: "wire", name: "Wire", state: "at launch",
      what: "Reads the PhiberWire, the hacker newspaper that prints inside the Layr.",
      icon: '<path d="M5 5h11v14H5z"/><path d="M16 8h3v9a2 2 0 0 1-2 2H7"/><path d="M8 9h5 M8 12h5 M8 15h3"/>',
    },
    {
      id: "beacon", name: "Beacon", state: "at launch",
      what: "Marks the next drop on the channel, so a clue is not missed.",
      icon: '<path d="M12 21v-9"/><circle cx="12" cy="10" r="2.4"/><path d="M7.6 5.6a6.4 6.4 0 0 0 0 8.8"/><path d="M16.4 5.6a6.4 6.4 0 0 1 0 8.8"/>',
    },
    {
      id: "ledger", name: "Ledger", state: "at launch",
      what: "Adds up a public account, such as a water bill or a rent line.",
      icon: '<path d="M4 5h16v14H4z"/><path d="M9 5v14"/><path d="M4 10h16"/>',
    },
  ];

  function deskSide() {
    var bar = document.querySelector("[data-desk]");
    return bar && bar.dataset.desk === "layr" ? "layr" : "county";
  }

  // The tools list opened by the Tools widget. The site tools open their pages.
  // The two Steganography entries are placeholder promotional links for now: one
  // points to Periltek.com, the other to the Spit on It video on YouTube. For the
  // build: keep both on the editor/wizard list so they are easy to find and
  // replace with real tools later if they cannot be built now. The Warez library
  // is hidden in the Layr, not in this public list.
  var STEG_PLACEHOLDERS = [
    {
      id: "steg-hide", name: "Steganography: Hide", promo: true, external: true,
      what: "Hides a message inside an image file.",
      href: "https://periltek.com/",
      icon: '<path d="M4 5h16v14H4z"/><circle cx="9" cy="10" r="1.4"/><path d="M4 17l5-4 4 3 3-2 4 3"/>',
    },
    {
      id: "steg-read", name: "Steganography: Read", promo: true, external: true,
      what: "Reads a hidden message out of an image file.",
      href: "https://www.youtube.com/watch?v=6r0_s1OUMrY",
      icon: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.8"/>',
    },
  ];

  var TOOLS = [
    {
      id: "vehicle-registry", name: "Vehicle Registry",
      what: "Looks up a vehicle by VIN or plate in the August extract.",
      href: "./registry.html",
      icon: '<path d="M4 14l1.6-4.2A2 2 0 0 1 7.5 8h9a2 2 0 0 1 1.9 1.8L20 14v4h-2v-2H6v2H4z"/><circle cx="7.5" cy="14" r="1"/><circle cx="16.5" cy="14" r="1"/>',
    },
    {
      id: "whois", name: "WhoIs",
      what: "Looks up who holds a name on the invented web.",
      href: "./whois.html",
      icon: '<circle cx="12" cy="12" r="9"/><path d="M3.5 12h17 M12 3.5c2.5 2.4 3.8 5.2 3.8 8.5S14.5 18.1 12 20.5c-2.5-2.4-3.8-5.2-3.8-8.5S9.5 5.9 12 3.5z"/>',
    },
    {
      id: "archive", name: "Archive",
      what: "Lists everything the office has published, newest first.",
      href: "./archive.html",
      icon: '<path d="M4 5h16v4H4z"/><path d="M6 9v10h12V9"/><path d="M10 13h4"/>',
    },
    {
      id: "inbox", name: "Inbox",
      what: "Reads notices from the office. This replaces the Notices title only.",
      href: "./notice.html",
      icon: '<path d="M4 5h16v14H4z"/><path d="M4 13h5l1.2 2h3.6L15 13h5"/>',
    },
    {
      id: "sat", name: "Satellite",
      what: "Opens the SubLayr satellite map. Zoom into Kessler County, then out to the other hubs still linked to SubLayr Networks.",
      href: "./sat.html",
      icon: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="2.2"/><path d="M12 2.5v3 M12 18.5v3 M2.5 12h3 M18.5 12h3"/>',
    },
  ].concat(STEG_PLACEHOLDERS);

  function widget(id) {
    for (var i = 0; i < COUNTY_WIDGETS.length; i++) if (COUNTY_WIDGETS[i].id === id) return COUNTY_WIDGETS[i];
    return null;
  }

  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return DEFAULTS.slice();
      var list = JSON.parse(raw);
      if (!Array.isArray(list)) return DEFAULTS.slice();
      var out = [];
      list.forEach(function (id) {
        var w = widget(id);
        if (w && out.indexOf(id) === -1) out.push(id);
      });
      return out;
    } catch (e) {
      return DEFAULTS.slice();
    }
  }

  function store(list) {
    try {
      localStorage.setItem(KEY, JSON.stringify(list));
      return true;
    } catch (e) {
      return false;
    }
  }

  function readSlots(key) {
    var out = new Array(SLOT_COUNT).fill(null);
    try {
      var raw = localStorage.getItem(key);
      if (!raw) return out;
      var list = JSON.parse(raw);
      if (!Array.isArray(list)) return out;
      list.slice(0, SLOT_COUNT).forEach(function (id, i) {
        if (typeof id === "string" && out.indexOf(id) === -1) out[i] = id;
      });
      return out;
    } catch (e) {
      return out;
    }
  }

  function writeSlots(key, list) {
    try {
      localStorage.setItem(key, JSON.stringify(list));
      return true;
    } catch (e) {
      return false;
    }
  }

  function iconHtml(w) {
    if (w.img) return '<img class="tool__img" src="' + w.img + '" alt="">';
    return (
      '<svg class="tool__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" ' +
      'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + w.icon + "</svg>"
    );
  }

  function each(list, fn) {
    Array.prototype.forEach.call(list, fn);
  }

  // ------------------------------------------------------------- tool bar tray
  function renderTray() {
    var tray = document.querySelector("[data-tray]");
    if (!tray) return;
    var side = deskSide();
    var list = side === "layr" ? LAYR_WIDGETS : COUNTY_WIDGETS;
    var on = side === "layr" ? null : load();
    var slots = readSlots(side === "layr" ? LAYR_SLOTS_KEY : SLOTS_KEY);
    tray.textContent = "";
    list.forEach(function (w) {
      if (side !== "layr" && on.indexOf(w.id) === -1) return;
      var b = document.createElement("button");
      b.className = "tool";
      b.type = "button";
      b.dataset.key = w.id;
      b.dataset.label = w.name;
      if (w.href) b.dataset.href = w.href;
      if (w.tool) {
        b.dataset.tool = "1";
        if (w.state === "works now") b.dataset.works = "1";
        b.setAttribute("aria-expanded", "false");
        b.title = w.name + ": click to open the tool.";
      } else {
        b.setAttribute("aria-pressed", "false");
        b.setAttribute("draggable", "true");
        if (w.state === "works now") b.dataset.works = "1";
        b.title = w.name + (side === "layr" ? ": click to fit into the strip." : ": click to fit into the county strip.");
      }
      b.innerHTML = iconHtml(w) + '<span class="tool__name"></span>';
      b.querySelector(".tool__name").textContent = w.name;
      if (slots.indexOf(w.id) !== -1) b.hidden = true;
      tray.appendChild(b);
    });
  }

  // ------------------------------------------------------------ tools list
  function renderTools() {
    var list = document.querySelector("[data-tool-list]");
    if (!list) return;
    list.textContent = "";
    TOOLS.forEach(function (t) {
      var li = document.createElement("li");
      li.className = "opt";

      var ic = document.createElement("span");
      ic.className = "opt__icon";
      ic.innerHTML = iconHtml(t);

      var body = document.createElement("div");
      var name = document.createElement("p");
      name.className = "opt__name";
      name.textContent = t.name + " ";
      var tag = document.createElement("span");
      tag.className = "tag";
      tag.textContent = "works now";
      name.appendChild(tag);
      var what = document.createElement("p");
      what.className = "opt__what";
      what.textContent = t.what;
      body.appendChild(name);
      body.appendChild(what);

      var go = document.createElement("a");
      go.className = "opt__btn";
      go.href = t.href;
      go.textContent = "Open";
      if (t.external) {
        go.target = "_blank";
        go.rel = "noopener";
      }

      li.appendChild(ic);
      li.appendChild(body);
      li.appendChild(go);
      list.appendChild(li);
    });
  }

  // ---------------------------------------------------------- options page
  function renderOptions() {
    var list = document.querySelector("[data-widget-list]");
    if (!list) return;
    var count = document.querySelector("[data-bar-count]");
    var msg = document.querySelector("[data-bar-msg]");

    function draw() {
      var on = load();
      var shown = COUNTY_WIDGETS;
      list.textContent = "";
      shown.forEach(function (w) {
        var isOn = on.indexOf(w.id) !== -1;

        var li = document.createElement("li");
        li.className = "opt";

        var ic = document.createElement("span");
        ic.className = "opt__icon";
        ic.innerHTML = iconHtml(w);

        var body = document.createElement("div");
        var name = document.createElement("p");
        name.className = "opt__name";
        name.textContent = w.name + " ";
        var tag = document.createElement("span");
        tag.className = "tag" + (w.state === "works now" ? "" : " tag--muted");
        tag.textContent = w.state;
        name.appendChild(tag);
        var what = document.createElement("p");
        what.className = "opt__what";
        what.textContent = w.what;
        body.appendChild(name);
        body.appendChild(what);

        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "opt__btn";
        btn.dataset.add = w.id;
        btn.dataset.on = isOn ? "1" : "0";
        btn.textContent = isOn ? "Remove" : "Add to tool bar";
        btn.setAttribute("aria-label", (isOn ? "Remove " + w.name + " from your tool bar" : "Add " + w.name + " to your tool bar"));
        btn.addEventListener("click", function () {
          toggle(w);
        });

        li.appendChild(ic);
        li.appendChild(body);
        li.appendChild(btn);
        list.appendChild(li);
      });
      if (count) count.textContent = on.length + " of " + shown.length + " county widgets sit on your tool bar.";
    }

    function toggle(w) {
      var on = load();
      var at = on.indexOf(w.id);
      var slots = readSlots(SLOTS_KEY);
      var where = "";
      var saved = false;
      if (at === -1) {
        on.push(w.id);
        var free = slots.indexOf(null);
        if (free !== -1) {
          slots[free] = w.id;
          where = "hotkey " + (free + 1);
        } else {
          where = "the tray";
        }
        saved = writeSlots(SLOTS_KEY, slots) && store(on);
      } else {
        on.splice(at, 1);
        var wasAt = -1;
        for (var i = 0; i < slots.length; i++) {
          if (slots[i] === w.id) {
            slots[i] = null;
            wasAt = i;
          }
        }
        where = wasAt !== -1 ? "hotkey " + (wasAt + 1) : "the tool bar";
        var slotsOk = writeSlots(SLOTS_KEY, slots);
        saved = store(on) && slotsOk;
      }
      draw();
      if (msg) {
        msg.textContent =
          (at === -1 ? w.name + " added to " + where + "." : w.name + " removed from " + where + ".") +
          (saved ? " The front page shows it the next time it loads." : " This browser blocks storage, so the change lasts for this visit only.");
      }
      var again = list.querySelector('[data-add="' + w.id + '"]');
      if (again) again.focus();
    }

    draw();
  }

  // ----------------------------------------------------------- tool panels
  var openKey = null;

  function placePanel(panel) {
    if (panel.classList.contains("is-modal")) return;
    var bar = document.querySelector("[data-desk]");
    if (!bar) return;
    // Panels are fixed inside .crt, so measure the bar against the CRT screen.
    var crt = document.querySelector(".crt");
    var box = crt ? crt.getBoundingClientRect() : { top: 0, bottom: window.innerHeight };
    var height = box.bottom - box.top;
    var below = bar.getBoundingClientRect().bottom - box.top + 8;
    // On a short screen the tool bar sits near the bottom of the glass.
    // Put the panel at the top of the glass instead, so the wheel and the
    // output stay inside the screen. A long panel scrolls inside its body.
    var top = height - below < 260 ? 10 : below;
    top = Math.max(6, Math.min(top, height - 120));
    panel.style.top = top + "px";
    panel.style.maxHeight = Math.max(120, height - top - 36) + "px";
  }

  // Full-screen modal for the NNV panel only (data-modal="1"). While it is
  // open the panel leaves the CRT glass and sits on the page body, so its
  // fixed position covers the whole viewport above the glass layers. Other
  // tool panels stay docked on the glass.
  function syncModalBtn(panel) {
    var btn = panel.querySelector("[data-panel-full]");
    if (!btn) return;
    var on = panel.classList.contains("is-modal");
    btn.setAttribute("aria-pressed", on ? "true" : "false");
    btn.textContent = on ? "Exit full screen" : "Full screen";
  }

  function enterModal(panel) {
    if (panel.classList.contains("is-modal")) return;
    if (!panel._home) panel._home = panel.parentNode;
    if (!panel._backdrop) {
      var bd = document.createElement("div");
      bd.className = "wpanel-backdrop";
      bd.addEventListener("click", function () {
        if (!panel.hidden) closePanel();
      });
      panel._backdrop = bd;
    }
    document.body.appendChild(panel._backdrop);
    panel.style.top = "";
    panel.style.maxHeight = "";
    panel.classList.add("is-modal");
    document.body.appendChild(panel);
    document.documentElement.classList.add("has-wpanel-modal");
    syncModalBtn(panel);
  }

  function exitModal(panel) {
    if (!panel.classList.contains("is-modal")) return;
    panel.classList.remove("is-modal");
    if (panel._backdrop && panel._backdrop.parentNode) panel._backdrop.parentNode.removeChild(panel._backdrop);
    if (panel._home) panel._home.appendChild(panel);
    document.documentElement.classList.remove("has-wpanel-modal");
    syncModalBtn(panel);
  }

  function setExpanded(key, isOpen) {
    var btn = document.querySelector('[data-tray] [data-key="' + key + '"]');
    if (btn && btn.dataset.tool === "1") btn.setAttribute("aria-expanded", isOpen ? "true" : "false");
  }

  function closePanel() {
    each(document.querySelectorAll("[data-panel]"), function (p) {
      if (p._boot) {
        p._boot.cancel();
        p._boot = null;
      }
      p.classList.remove("is-booting");
      if (!p.hidden && typeof p._onClose === "function") p._onClose();
      if (p.classList.contains("is-modal")) exitModal(p);
      p.hidden = true;
    });
    if (openKey) setExpanded(openKey, false);
    openKey = null;
  }

  function toggleTool(key) {
    var panel = document.querySelector('[data-panel="' + key + '"]');
    if (!panel) return;
    if (openKey === key) {
      closePanel();
      return;
    }
    closePanel();
    panel.hidden = false;
    openKey = key;
    setExpanded(key, true);
    placePanel(panel);
    // The NNV opens as a full-screen modal on phones and tablets. On wider
    // screens it stays docked; the Full screen button in its bar toggles it.
    if (panel.dataset.modal === "1") {
      var narrow = window.matchMedia && window.matchMedia("(max-width: 860px)").matches;
      if (narrow) enterModal(panel);
      else exitModal(panel);
    }

    function openNow() {
      if (panel._boot) {
        panel._boot.cancel();
        panel._boot = null;
      }
      panel.classList.remove("is-booting");
      if (typeof panel._onOpen === "function") panel._onOpen();
      var input = panel.querySelector("[data-cipher-in]");
      if (input) input.focus();
    }

    // A panel marked data-boot plays its tune box first, unless transitions are off.
    var boot = panel.dataset.boot === "1" ? bootLines(key) : null;
    if (boot && window.AVBVFX && window.AVBVFX.on() && window.AVBVFX.box(panel, boot, openNow)) {
      panel.classList.add("is-booting");
      return;
    }
    openNow();
  }

  // ------------------------------------------------------------- letter shift
  // Every letter moves along the alphabet by the shift. Other characters stay.
  function shiftLine(text, n) {
    var k = ((n % 26) + 26) % 26;
    return text.replace(/[A-Za-z]/g, function (ch) {
      var base = ch <= "Z" ? 65 : 97;
      return String.fromCharCode(((ch.charCodeAt(0) - base + k) % 26) + base);
    });
  }

  function prefersStill() {
    return !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }

  // Scramble the box, then settle each letter into its true place.
  function scramble(el, text) {
    if (el._fx) {
      cancelAnimationFrame(el._fx);
      el._fx = 0;
    }
    // Write the true text first. If the animation cannot run, the box is still right.
    el.textContent = text;
    if (!text || typeof requestAnimationFrame !== "function" || prefersStill()) return;
    var src = text.split("");
    var lock = [];
    var last = src.length - 1;
    for (var i = 0; i < src.length; i++) {
      if (!/[A-Za-z]/.test(src[i])) {
        lock[i] = 0;
        continue;
      }
      var frac = last > 0 ? i / last : 0;
      var jitter = (src[i].charCodeAt(0) % 9) / 9;
      lock[i] = 0.45 + frac * 0.38 + jitter * 0.14;
    }
    var DUR = 720;
    var t0 = 0;
    var flick = 0;
    var frame = 0;

    function step(now) {
      if (!t0) t0 = now;
      var p = (now - t0) / DUR;
      if (p >= 1) {
        el.textContent = text;
        el._fx = 0;
        return;
      }
      if (now - flick >= 48) {
        flick = now;
        frame += 1;
      }
      var out = "";
      for (var j = 0; j < src.length; j++) {
        var c = src[j];
        if (!/[A-Za-z]/.test(c) || p >= lock[j]) {
          out += c;
          continue;
        }
        var upper = c >= "A" && c <= "Z";
        var r = (frame * 37 + j * 53 + c.charCodeAt(0) * 13) % 26;
        out += String.fromCharCode((upper ? 65 : 97) + r);
      }
      el.textContent = out;
      el._fx = requestAnimationFrame(step);
    }

    el._fx = requestAnimationFrame(step);
  }

  function wireCipher(panel) {
    var mode = panel.dataset.cipher === "encode" ? "encode" : "decode";
    var input = panel.querySelector("[data-cipher-in]");
    var range = panel.querySelector("[data-cipher-shift]");
    var out = panel.querySelector("[data-cipher-out]");
    var outLabel = panel.querySelector("[data-shift-out]");
    var status = panel.querySelector("[data-cipher-status]");
    var copy = panel.querySelector("[data-copy]");
    if (!input || !range || !out) return;

    if (copy) copy.dataset.label = copy.textContent;

    function number() {
      return parseInt(range.value, 10) || 0;
    }

    function show(animate) {
      var n = number();
      if (outLabel) outLabel.textContent = "Shift " + n;
      if (status) status.textContent = "";
      var text = shiftLine(input.value, mode === "encode" ? n : -n);
      if (animate) {
        scramble(out, text);
      } else {
        if (out._fx) {
          cancelAnimationFrame(out._fx);
          out._fx = 0;
        }
        out.textContent = text;
      }
    }

    input.addEventListener("input", function (ev) {
      show(!!(ev.inputType && ev.inputType.indexOf("Paste") !== -1));
    });

    range.addEventListener("input", function () {
      show(true);
    });

    each(panel.querySelectorAll("[data-step]"), function (btn) {
      btn.addEventListener("click", function () {
        var step = parseInt(btn.dataset.step, 10) || 0;
        var n = Math.max(0, Math.min(25, number() + step));
        if (n === number()) return;
        range.value = String(n);
        show(true);
      });
    });

    if (copy) {
      copy.addEventListener("click", function () {
        var text = out.textContent || "";
        if (!text) {
          if (status) status.textContent = "Nothing to copy yet.";
          return;
        }
        function done(ok) {
          if (status) status.textContent = ok ? "Copied." : "Copy failed. Select the line and copy it.";
          if (!ok) return;
          copy.textContent = "Copied";
          setTimeout(function () {
            copy.textContent = copy.dataset.label;
          }, 1400);
        }
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(function () {
            done(true);
          }, function () {
            done(false);
          });
        } else {
          done(false);
        }
      });
    }

    show(false);
  }

  // ------------------------------------------------------------- the radio
  // The radio plays a list of YouTube embeds. Add one line to grow the list.
  // The player loads on the first tune in, and the sound stops when the panel closes.
  // desc holds the video description, one line each. The tune box streams it.
  var RADIO = [
    {
      id: "6r0_s1OUMrY",
      title: "Spit on It - The Veil OST",
      desc: [
        'A featured track from the upcoming game "The Veil" currently in the',
        "design stages and logic creation phases. Learn more about it on our site.",
        "#music #games #soundtrack",
      ],
    },
  ];
  var radioAt = 0;

  // Lines for the radio tune box: a short tuning check, then the description.
  function bootLines(key) {
    if (key !== "radio" || !RADIO.length) return null;
    var item = RADIO[radioAt];
    var out = ["AVBTV // CARRIER TUNE", "> channel ........ " + item.id, "> signal ......... ok"];
    if (item.desc && item.desc.length) {
      out.push("> video description");
      item.desc.forEach(function (d) {
        out.push("  " + d);
      });
    }
    out.push("> tuning radio ...");
    return out;
  }

  function wireRadio(panel) {
    var frame = panel.querySelector("[data-radio-frame]");
    var now = panel.querySelector("[data-radio-now]");
    var count = panel.querySelector("[data-radio-count]");
    var steps = panel.querySelectorAll("[data-radio-step]");
    if (!frame || !RADIO.length) return;
    var live = false;

    function url(at) {
      return "https://www.youtube.com/embed/" + RADIO[at].id + "?rel=0";
    }

    function draw() {
      var item = RADIO[radioAt];
      if (now) now.textContent = item.title;
      if (count) count.textContent = (radioAt + 1) + " / " + RADIO.length;
      each(steps, function (btn) {
        btn.disabled = RADIO.length < 2;
        var back = parseInt(btn.dataset.radioStep, 10) < 0;
        btn.title = back ? "Previous embed" : "Next embed";
      });
    }

    each(steps, function (btn) {
      btn.addEventListener("click", function () {
        if (RADIO.length < 2) return;
        var step = parseInt(btn.dataset.radioStep, 10) || 0;
        radioAt = (radioAt + step + RADIO.length) % RADIO.length;
        frame.src = url(radioAt);
        live = true;
        draw();
      });
    });

    // Tune in when the panel opens. A video keeps its place while the panel stays open.
    panel._onOpen = function () {
      if (!live) {
        frame.src = url(radioAt);
        live = true;
      }
      draw();
    };

    // Stop the sound when the panel closes.
    panel._onClose = function () {
      if (!live) return;
      live = false;
      frame.src = "about:blank";
    };

    draw();
  }

  renderTray();
  renderTools();
  renderOptions();

  var radioPanel = document.querySelector('[data-panel="radio"]');
  if (radioPanel) wireRadio(radioPanel);

  each(document.querySelectorAll("[data-panel]"), function (panel) {
    each(panel.querySelectorAll("[data-panel-close]"), function (btn) {
      btn.addEventListener("click", closePanel);
    });
  });

  // Full screen toggle in the NNV panel bar.
  each(document.querySelectorAll("[data-panel-full]"), function (btn) {
    btn.addEventListener("click", function () {
      var panel = btn.closest ? btn.closest("[data-panel]") : null;
      if (!panel) return;
      if (panel.classList.contains("is-modal")) {
        exitModal(panel);
        placePanel(panel);
      } else {
        enterModal(panel);
      }
    });
  });

  each(document.querySelectorAll("[data-panel][data-cipher]"), function (panel) {
    wireCipher(panel);
  });

  each(document.querySelectorAll("[data-open-tool]"), function (btn) {
    btn.addEventListener("click", function () {
      toggleTool(btn.dataset.openTool);
    });
  });

  document.addEventListener("keydown", function (ev) {
    if (ev.key === "Escape" && openKey) closePanel();
  });

  window.AVBVWidgets = { toggle: toggleTool, close: closePanel, shift: shiftLine };
})();
