// The county tool bar, the Layr tool bar, the Layr, and the Layr console.
// Each tool bar has a hotkey strip: four places, number keys 1 to 4. On mobile
// the same strip is a floating hot bar.
// County desk: every county tool starts removed. The first four added fill the
// hotkeys. The door shows while the four hotkeys hold the county order
// (Help, WhoIs, Radio, News). Remove one, and the door goes. Put the order
// back, and the door returns. Drag a filled hotkey onto another to swap them.
// Layr desk: the Layr has its own bar of Curator tools and no door.
// Tool widgets open their own panel. Page widgets open their page.
// On a touch screen there is no number key row. Hold a filled hotkey or a tray
// button for 0.6 s to launch its tool or page. A short tap keeps the normal
// action. On the Layr bar, a tap on a tray button opens its options menu
// (Launch, Fit to hotkey); the dock bar of hotkeys has no options menu.
// The Layr key is kept in this browser for four weeks. Nothing is sent anywhere.

(function () {
  var KEY = "avbv.layr.v2";
  var SLOTS_KEY = "avbv.bar.slots.v3";
  var LAYR_SLOTS_KEY = "avbv.bar.slots.layr.v1";
  var ORDER = ["help", "whois", "radio", "news"];
  // Boot text for the Layr window. One line each, printed in order.
  var LAYR_BOOT = [
    "KESSLER COUNTY RECORDS OFFICE",
    "AVBTV TERMINAL // NODE 04",
    "system check ........ ok",
    "letter shift wheel .. 26 places",
    "hotkey list ......... loaded",
    "node map ............ 9 hubs, 111 nodes",
    "console ............. // paths live",
    "mounting //layr .....",
    "ready.",
  ];
  var LIFETIME = 4 * 7 * 24 * 60 * 60 * 1000;
  var page = location.pathname.split("/").pop() || "index.html";

  function unlocked() {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return false;
      var data = JSON.parse(raw);
      return !!data && typeof data.at === "number" && Date.now() - data.at < LIFETIME;
    } catch (e) {
      return false;
    }
  }

  function saveOpen() {
    try {
      localStorage.setItem(KEY, JSON.stringify({ at: Date.now(), v: 1 }));
    } catch (e) {
      // Storage blocked: the tool bar still opens for this visit.
    }
  }

  var bar = document.querySelector("[data-desk]");

  if (page === "layr.html") {
    if (!unlocked()) {
      location.replace("./index.html#tools");
      return;
    }
    if (bar) wireBar();
    wireConsole();
    if (window.AVBVFX && window.AVBVFX.on()) window.AVBVFX.page(LAYR_BOOT);
    return;
  }

  if (!bar) return;
  wireBar();

  function wireBar() {
    var desk = bar.dataset.desk === "layr" ? "layr" : "county";
    var isCounty = desk === "county";
    var slotsKey = isCounty ? SLOTS_KEY : LAYR_SLOTS_KEY;
    var tools = Array.prototype.slice.call(document.querySelectorAll("[data-key]"));
    var slotEls = Array.prototype.slice.call(document.querySelectorAll("[data-slot]"));
    var door = isCounty ? document.querySelector("[data-door]") : null;
    var toast = document.querySelector("[data-toast]");
    var slots = new Array(ORDER.length).fill(null);
    var doorShown = false;
    var sayTimer = 0;
    var hitTimers = {};

    function byKey(id) {
      for (var i = 0; i < tools.length; i++) if (tools[i].dataset.key === id) return tools[i];
      return null;
    }

    // A hotkey can hold any widget on the tray, including a tool widget.
    function allowed(id) {
      return !!byKey(id);
    }

    // The last hotkey list stays in this browser. An older solver keeps the door.
    function loadSlots() {
      var out = new Array(ORDER.length).fill(null);
      var raw = null;
      var list = null;
      try {
        raw = localStorage.getItem(slotsKey);
      } catch (e) {
        raw = null;
      }
      if (raw) {
        try {
          list = JSON.parse(raw);
        } catch (e) {
          list = null;
        }
      } else if (isCounty && unlocked()) {
        list = ORDER.slice();
      }
      if (Array.isArray(list)) {
        list.slice(0, ORDER.length).forEach(function (id, i) {
          if (typeof id === "string" && allowed(id) && out.indexOf(id) === -1) out[i] = id;
        });
      }
      return out;
    }

    function saveSlots() {
      try {
        localStorage.setItem(slotsKey, JSON.stringify(slots));
      } catch (e) {
        // Storage blocked: the shortcuts last for this visit only.
      }
    }

    function say(text) {
      if (!toast) return;
      toast.textContent = text;
      toast.classList.add("is-show");
      clearTimeout(sayTimer);
      sayTimer = setTimeout(function () {
        toast.classList.remove("is-show");
      }, 2600);
    }

    function go(url) {
      if (window.AVBVFX && window.AVBVFX.navigate) window.AVBVFX.navigate(url);
      else location.href = url;
    }

    // Run a widget: a page widget opens its page, a tool opens its panel.
    // The Back Page icon leaves its mark in this tab first, so the gallery
    // opens. No other link or console path sets the mark.
    function run(t) {
      if (!t) return false;
      if (t.dataset.href) {
        if (t.dataset.key === "backpage") {
          try {
            sessionStorage.setItem("avbv.backpage.entry.v1", "1");
          } catch (e) {
            // Storage blocked: the Back Page stays sealed.
          }
        }
        go(t.dataset.href);
        return true;
      }
      if (t.dataset.works === "1" && window.AVBVWidgets) {
        window.AVBVWidgets.toggle(t.dataset.key);
        return true;
      }
      return false;
    }

    // Pressing a number key 1 to 4 runs the shortcut in that place.
    function hit(i) {
      var el = slotEls[i];
      if (!el) return;
      el.classList.remove("is-hit");
      void el.offsetWidth;
      el.classList.add("is-hit");
      clearTimeout(hitTimers[i]);
      hitTimers[i] = setTimeout(function () {
        el.classList.remove("is-hit");
      }, 420);

      var key = slots[i];
      if (!key) {
        say("Hotkey " + (i + 1) + " is empty.");
        return;
      }
      // A hotkey for a widget that works now opens its panel or its page.
      var t = byKey(key);
      if (run(t)) return;
      say(label(key) + " is not fitted in this build. It arrives at launch.");
    }

    // Fit a tray widget into the first free hotkey. The county tray click and
    // the Fit item in the Layr tray options menu both use this.
    function fitWidget(t) {
      var at = slots.indexOf(t.dataset.key);
      if (at !== -1) {
        // A widget in a hotkey that works now opens its panel or page.
        if (run(t)) return;
        slots[at] = null;
        render();
        return;
      }
      var free = slots.indexOf(null);
      if (free === -1) {
        say("The hotkey strip is full.");
        return;
      }
      slots[free] = t.dataset.key;
      render();
    }

    // ------------------------------------------------- tap and hold to launch
    // Touch screens have no number key row, and a tap on a filled hotkey clears
    // it. Hold a filled hotkey or a tray button for HOLD_MS to launch the tool
    // or page it points to. Keep HOLD_MS in step with .is-hold in site.css.
    var HOLD_MS = 600;

    function launch(t) {
      if (!t) return;
      if (run(t)) return;
      say(label(t.dataset.key) + " is not fitted in this build. It arrives at launch.");
    }

    function wireHold(el, canHold, onHold) {
      var timer = 0;
      var held = false;
      var sx = 0;
      var sy = 0;

      function stop() {
        if (timer) {
          clearTimeout(timer);
          timer = 0;
        }
        el.classList.remove("is-hold");
      }

      el.addEventListener("pointerdown", function (ev) {
        if (ev.pointerType === "mouse" && ev.button !== 0) return;
        if (!canHold()) return;
        stop();
        held = false;
        sx = ev.clientX;
        sy = ev.clientY;
        el.classList.add("is-hold");
        timer = setTimeout(function () {
          timer = 0;
          held = true;
          el.classList.remove("is-hold");
          onHold();
        }, HOLD_MS);
      });

      el.addEventListener("pointermove", function (ev) {
        if (!timer) return;
        if (Math.abs(ev.clientX - sx) > 10 || Math.abs(ev.clientY - sy) > 10) stop();
      });
      el.addEventListener("pointerup", stop);
      el.addEventListener("pointercancel", stop);
      el.addEventListener("pointerleave", stop);

      // The finger lift after a completed hold also sends a click. Swallow it,
      // so a hold does not also clear the hotkey or open the menu.
      el.addEventListener("click", function (ev) {
        if (!held) return;
        held = false;
        ev.preventDefault();
        ev.stopImmediatePropagation();
      }, true);

      // No long-press text or image menu while the timer runs.
      el.addEventListener("contextmenu", function (ev) {
        if (timer) ev.preventDefault();
      });
    }

    // ------------------------------------------------- Layr tray options menu
    // On a phone the Layr tray scrolls sideways. A tap on a Layr tray button
    // opens its options instead: Launch, or fit it into a hotkey. The dock bar
    // (the hotkeys the tray widgets snap to) has no options menu.
    var menu = null;
    var menuFor = null;

    function closeMenu() {
      if (menu && menu.parentNode) menu.parentNode.removeChild(menu);
      menu = null;
      menuFor = null;
    }

    function menuItem(text, note, fn, off) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "barmenu__item";
      b.setAttribute("role", "menuitem");
      var main = document.createElement("span");
      main.textContent = text;
      b.appendChild(main);
      if (note) {
        var small = document.createElement("span");
        small.className = "barmenu__note";
        small.textContent = note;
        b.appendChild(small);
      }
      if (off) b.disabled = true;
      else b.addEventListener("click", function () {
        closeMenu();
        fn();
      });
      return b;
    }

    function placeMenu() {
      if (!menu || !menuFor) return;
      var r = menuFor.getBoundingClientRect();
      var w = menu.offsetWidth;
      var h = menu.offsetHeight;
      var vw = document.documentElement.clientWidth || window.innerWidth;
      var vh = window.innerHeight;
      var left = Math.max(8, Math.min(r.left, vw - w - 8));
      var top = r.bottom + 6;
      if (top + h > vh - 8) top = Math.max(8, r.top - h - 6);
      menu.style.left = left + "px";
      menu.style.top = top + "px";
    }

    function openMenu(t) {
      if (menuFor === t) {
        closeMenu();
        return;
      }
      closeMenu();
      menu = document.createElement("div");
      menu.className = "barmenu";
      menu.setAttribute("role", "menu");
      menu.setAttribute("aria-label", label(t.dataset.key) + " options");
      var head = document.createElement("p");
      head.className = "barmenu__title";
      head.textContent = label(t.dataset.key);
      menu.appendChild(head);
      var fitted = t.dataset.works === "1";
      menu.appendChild(menuItem("Launch", fitted ? "" : "arrives at launch", function () {
        launch(t);
      }));
      var free = slots.indexOf(null);
      menu.appendChild(menuItem(
        free === -1 ? "Hotkey strip full" : "Fit to hotkey " + (free + 1),
        "",
        function () { fitWidget(t); },
        free === -1
      ));
      document.body.appendChild(menu);
      menuFor = t;
      placeMenu();
      var first = menu.querySelector(".barmenu__item");
      if (first) {
        try {
          first.focus({ preventScroll: true });
        } catch (e) {
          first.focus();
        }
      }
    }

    document.addEventListener("pointerdown", function (ev) {
      if (!menu) return;
      if (menu.contains(ev.target)) return;
      if (menuFor && menuFor.contains(ev.target)) return;
      closeMenu();
    }, true);
    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape" && menu) closeMenu();
    });
    window.addEventListener("resize", closeMenu);
    window.addEventListener("scroll", closeMenu, true);

    tools.forEach(function (t) {
      t.addEventListener("click", function () {
        // The Layr tray opens its options menu on a tap: Launch, or fit to a hotkey.
        if (!isCounty) {
          openMenu(t);
          return;
        }
        // A tool widget opens its panel from the tray. Other widgets go on a hotkey.
        if (t.dataset.tool === "1") {
          if (window.AVBVWidgets) window.AVBVWidgets.toggle(t.dataset.key);
          return;
        }
        fitWidget(t);
      });

      t.addEventListener("dragstart", function (ev) {
        ev.dataTransfer.setData("text/plain", t.dataset.key);
        ev.dataTransfer.effectAllowed = "move";
      });

      // Hold a tray button to launch it at once.
      wireHold(t, function () { return true; }, function () { launch(t); });
    });

    slotEls.forEach(function (el, i) {
      el.addEventListener("click", function () {
        if (!slots[i]) return;
        slots[i] = null;
        render();
      });

      el.addEventListener("keydown", function (ev) {
        if (ev.key !== "Enter" && ev.key !== " ") return;
        ev.preventDefault();
        el.click();
      });

      // A filled hotkey can be dragged onto another place to swap the two.
      el.addEventListener("dragstart", function (ev) {
        if (!slots[i]) {
          ev.preventDefault();
          return;
        }
        ev.dataTransfer.setData("text/plain", "slot:" + i);
        ev.dataTransfer.effectAllowed = "move";
      });

      el.addEventListener("dragover", function (ev) {
        ev.preventDefault();
        el.style.borderColor = "var(--accent)";
      });
      el.addEventListener("dragleave", function () {
        el.style.borderColor = "";
      });
      el.addEventListener("drop", function (ev) {
        ev.preventDefault();
        el.style.borderColor = "";
        var data = ev.dataTransfer.getData("text/plain");
        if (!data) return;

        if (data.indexOf("slot:") === 0) {
          var from = parseInt(data.slice(5), 10);
          if (isNaN(from) || from === i || from < 0 || from >= slots.length) return;
          var moved = slots[from];
          slots[from] = slots[i];
          slots[i] = moved;
          render();
          return;
        }

        if (!allowed(data)) return;
        var old = slots.indexOf(data);
        if (old !== -1) slots[old] = null;
        slots[i] = data;
        render();
      });
    });

    // Hold a filled hotkey to launch its widget on a touch screen.
    slotEls.forEach(function (el, i) {
      wireHold(el, function () { return !!slots[i]; }, function () { hit(i); });
    });

    // Number keys 1 to 4 run the shortcut in that place. Skip typing and browser keys.
    document.addEventListener("keydown", function (ev) {
      if (ev.defaultPrevented || ev.ctrlKey || ev.metaKey || ev.altKey || ev.repeat) return;
      var t = ev.target;
      if (t && (t.isContentEditable || /^(input|textarea|select)$/i.test(t.tagName || ""))) return;
      var i = "1234".indexOf(ev.key);
      if (i === -1 || i >= slots.length) return;
      ev.preventDefault();
      hit(i);
    });

    slots = loadSlots();
    render();

    function render() {
      slotEls.forEach(function (el, i) {
        var key = slots[i];
        el.dataset.filled = key ? "1" : "0";
        el.setAttribute("draggable", key ? "true" : "false");
        el.querySelector("[data-slot-label]").textContent = key ? label(key) : "—";
        el.setAttribute("aria-label", key
          ? "Hotkey " + (i + 1) + ", " + label(key) + ". Press " + (i + 1) + " or hold to run it, click to remove."
          : "Hotkey " + (i + 1) + ", empty");
        el.setAttribute("title", key
          ? "Hotkey " + (i + 1) + ": " + label(key) + ". Press " + (i + 1) + " or hold to run it. Drag onto another hotkey to swap. Click to remove."
          : "Hotkey " + (i + 1) + ": empty. Add a tool on the Tool bar options page.");
      });

      tools.forEach(function (t) {
        var used = slots.indexOf(t.dataset.key) !== -1;
        t.hidden = used;
        t.setAttribute("aria-pressed", used ? "true" : "false");
        if (!isCounty) {
          t.title = label(t.dataset.key) + ": tap or click for options (Launch, fit to a hotkey), or hold to launch.";
          return;
        }
        if (t.dataset.tool === "1") {
          t.title = t.dataset.label + ": click to open the tool, or hold to launch.";
          return;
        }
        t.title = used
          ? (t.dataset.works === "1"
            ? "Open " + label(t.dataset.key) + "."
            : "Remove " + label(t.dataset.key) + " from the hotkeys.")
          : label(t.dataset.key) + ": click to add to the hotkeys, or hold to launch.";
      });

      if (isCounty) {
        var match = slots.every(function (k, i) { return k === ORDER[i]; });
        if (match && !doorShown) saveOpen();
        doorShown = match;
        if (door) door.hidden = !match;
        bar.classList.toggle("is-open", match);
      }
      saveSlots();
    }
  }

  function label(key) {
    var el = document.querySelector('[data-key="' + key + '"]');
    return (el && el.dataset.label) || key;
  }

  // ------------------------------------------------------------- console
  // Paths open pages and start tools:
  //   cd //article      opens the Dispatches page
  //   cd //tools/nnv    starts the network node viewer
  //   cd //tools/*      prints the secret line
  function wireConsole() {
    var body = document.querySelector("[data-term-body]");
    var form = document.querySelector("[data-term-form]");
    var input = document.querySelector("[data-term-input]");
    if (!body || !form || !input) return;
    var promptEl = document.querySelector("[data-term-prompt]");

    var PAGES = [
      ["index", "index.html", "the front page"],
      ["article", "article.html", "Dispatches"],
      ["notice", "notice.html", "Inbox"],
      ["registry", "registry.html", "Vehicle Registry"],
      ["casefile", "casefile.html", "Case files"],
      ["archive", "archive.html", "Archive"],
      ["warez", "warez.html", "Warez library"],
      ["glossary", "glossary.html", "Glossary"],
      ["whois", "whois.html", "WhoIs"],
      ["options", "toolbar-options.html", "Tool bar options"],
      ["disclosure", "disclosure.html", "Disclosure and safety"],
    ];
    var NODE_TOOLS = [
      ["nnv", "view the hub networks", true],
      ["encoder", "write a coded line for the decoder", true],
      ["decoder", "read a line that was shifted along the alphabet", true],
      ["warez", "load the hidden warez cache on drive A", true],
      ["radio", "play the soundtrack from the channel", true],
      ["tuner", "read a carrier on line 04", false],
      ["indexer", "search the public record", false],
      ["tracewatch", "watch an agent follow a line", false],
      ["wire", "read the PhiberWire newspaper", false],
      ["beacon", "mark the next drop on the channel", false],
      ["ledger", "add up a public account", false],
    ];
    var SECRET = "All the tools in all the right places.";
    var DOOR_VALUE = "Zhofrph - Hqf/Ghf Fdoleudwlrq Whvwhg & Zrunlqj";
    var cwd = "//";
    var hintAt = 0;

    var hints = [
      "The county desk works in one order: ask for help first, check who is on the line, tune the radio, then read the news.",
      "A tow ticket that the office does not issue is still a tow ticket the office filed.",
      "Compare the header date with the notice date. One page is always older.",
      "A name that changed holder keeps both dates. The gap is the story.",
    ];

    var responses = {
      help: [
        "Commands on this node:",
        "  ls [path]   list the paths",
        "  cd <path>   open a page, or start a tool",
        "  help        this list",
        "  status      node state and record count",
        "  whoami      your standing with the order",
        "  hint        one line from the field notes",
        "  tools       what is fitted to this node",
        "  clear       wipe the screen",
        "  exit        leave the console",
        "Paths start with //. Try ls, then cd //article.",
      ],
      whoami: [
        "curator (unregistered)",
        "The order records. It does not rank.",
      ],
      exit: ["The door stays open. Use the browser to leave."],
    };

    function line(text, cls) {
      var p = document.createElement("p");
      p.className = "term__line" + (cls ? " is-" + cls : "");
      p.textContent = text;
      body.appendChild(p);
      body.scrollTop = body.scrollHeight;
    }

    function pad(text, n) {
      while (text.length < n) text += " ";
      return text;
    }

    function tail() {
      return (cwd === "//" ? "~" : cwd) + "$";
    }

    function prompt() {
      return "curator@layr:" + tail();
    }

    function setCwd(path) {
      cwd = path;
      if (promptEl) promptEl.textContent = tail();
    }

    function pageEntry(name) {
      for (var i = 0; i < PAGES.length; i++) if (PAGES[i][0] === name) return PAGES[i];
      return null;
    }

    function toolEntry(name) {
      for (var i = 0; i < NODE_TOOLS.length; i++) if (NODE_TOOLS[i][0] === name) return NODE_TOOLS[i];
      return null;
    }

    // Turn what the visitor typed into a full path that starts with //.
    function resolve(raw) {
      var s = String(raw || "").trim().toLowerCase();
      var absolute = s.charAt(0) === "/";
      var parts = s.split("/").filter(function (p) { return p && p !== "."; });
      var out = absolute || cwd === "//" ? [] : cwd.slice(2).split("/");
      parts.forEach(function (p) {
        if (p === "..") out.pop();
        else out.push(p);
      });
      return "//" + out.join("/");
    }

    function listRoot() {
      PAGES.forEach(function (p) {
        line(pad("//" + p[0], 14) + p[2]);
      });
      line(pad("//tools/", 14) + "the tools fitted to this node", "dim");
    }

    function listTools() {
      NODE_TOOLS.forEach(function (t) {
        line(pad("//tools/" + t[0], 21) + t[1] + (t[2] ? "" : " (not fitted)"), t[2] ? "" : "dim");
      });
      line(pad("//tools/*", 21) + "all of them at once", "dim");
    }

    function ls(raw) {
      var target = raw ? resolve(raw) : cwd;
      if (target === "//") {
        listRoot();
        return;
      }
      if (target === "//tools") {
        listTools();
        return;
      }
      if (target === "//tools/*") {
        line(SECRET, "secret");
        return;
      }
      if (target.indexOf("//tools/") === 0) {
        var t = toolEntry(target.slice(8));
        if (t) {
          line(t[0] + " is a tool. Type cd " + target + " to start it.", "dim");
          return;
        }
      } else if (pageEntry(target.slice(2))) {
        line(target + " is a page. Type cd " + target + " to open it.", "dim");
        return;
      }
      line("No such path: " + target + ". Type ls for the root.", "bad");
    }

    function cd(raw) {
      if (!String(raw || "").trim()) {
        setCwd("//");
        line("At the root. Type ls.", "dim");
        return;
      }
      var target = resolve(raw);
      if (target === "//") {
        setCwd("//");
        line("At the root.", "dim");
        return;
      }
      if (target === "//tools") {
        setCwd("//tools");
        listTools();
        return;
      }
      if (target === "//tools/*") {
        line(SECRET, "secret");
        line("Door value: " + DOOR_VALUE, "secret");
        line("The county strip is the first lock. The decoder is the next.", "dim");
        return;
      }
      if (target.indexOf("//tools/") === 0) {
        var name = target.slice(8);
        var t = toolEntry(name);
        if (!t) {
          line("No such tool on this node: " + target + ". Type ls //tools.", "bad");
          return;
        }
        if (!t[2]) {
          line(t[0] + " is not fitted in this build. It arrives at launch.", "dim");
          return;
        }
        line("Starting " + t[0] + " ...", "dim");
        if (window.AVBVWidgets) window.AVBVWidgets.toggle(t[0]);
        else line("The tool panel did not load.", "bad");
        return;
      }
      var page = target.slice(2).indexOf("/") === -1 ? pageEntry(target.slice(2)) : null;
      if (page) {
        line("Opening " + target + " ...", "dim");
        if (window.AVBVFX && window.AVBVFX.navigate) {
          window.AVBVFX.navigate("./" + page[1]);
        } else {
          setTimeout(function () {
            location.href = "./" + page[1];
          }, 280);
        }
        return;
      }
      line("No such path: " + target + ". Type ls for the root.", "bad");
    }

    line("AVBTV / LAYR NODE 04 · connected", "dim");
    line("Type help for the command list.", "dim");
    if (promptEl) promptEl.textContent = tail();

    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var raw = (input.value || "").trim();
      if (!raw) return;
      input.value = "";
      line(prompt() + " " + raw, "echo");

      var parts = raw.split(/\s+/);
      var cmd = parts[0].toLowerCase();
      var arg = parts.slice(1).join(" ");

      if (cmd === "clear") {
        body.innerHTML = "";
        line("Screen cleared.", "dim");
        return;
      }
      if (cmd === "ls" || cmd === "dir") {
        ls(arg);
        return;
      }
      if (cmd === "cd") {
        cd(arg);
        return;
      }
      if (cmd === "hint") {
        line(hints[hintAt % hints.length]);
        hintAt += 1;
        return;
      }
      if (cmd === "tools") {
        listTools();
        return;
      }
      if (cmd === "status") {
        line("node      layr-04");
        line("state     open");
        line("traces    0");
        line("records   11 public, 2 hidden");
        if (window.SAT && window.SAT.hubs) {
          var nn = 0;
          var nl = 0;
          var nh = 0;
          window.SAT.hubs.forEach(function (h) {
            if (!h.localHub) return;
            nh += 1;
            nn += (h.localHub.nodes || []).length;
            nl += (h.localHub.links || []).length;
          });
          line("map       " + nh + " hubs, " + nn + " nodes, " + nl + " stitches");
        }
        line("uptime    since the last power failure");
        return;
      }
      if (responses[cmd]) {
        responses[cmd].forEach(function (l) {
          line(l);
        });
        return;
      }
      line("Unknown command: " + cmd + ". Type help.", "bad");
    });
  }
})();
