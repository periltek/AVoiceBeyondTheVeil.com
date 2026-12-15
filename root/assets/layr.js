// The tool bar, the Layr, and the Layr console.
// The strip is a shortcut list: four places, number keys 1 to 4.
// The door shows while the four shortcuts hold the right order. Remove one,
// and the door goes. Put the order back, and the door returns.
// Tool widgets open their own panel. The Layr key is kept in this browser
// for four weeks, the same as the fiction answer. Nothing is sent anywhere.

(function () {
  var KEY = "avbv.layr.v2";
  var SLOTS_KEY = "avbv.bar.slots.v1";
  var ORDER = ["help", "decoder", "news", "tools"];
  // Boot text for the Layr window. One line each, printed in order.
  var LAYR_BOOT = [
    "KESSLER COUNTY RECORDS OFFICE",
    "AVBTV TERMINAL // NODE 04",
    "system check ........ ok",
    "letter shift wheel .. 26 places",
    "shortcut list ....... loaded",
    "node map ............ 8 nodes, 16 stitches",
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

  if (page === "layr.html") {
    if (!unlocked()) {
      location.replace("./index.html#tools");
      return;
    }
    wireConsole();
    if (window.AVBVFX && window.AVBVFX.on()) window.AVBVFX.page(LAYR_BOOT);
    return;
  }

  var bar = document.querySelector("[data-desk]");
  if (!bar) return;
  wireBar();

  function wireBar() {
    var tools = Array.prototype.slice.call(document.querySelectorAll("[data-key]"));
    var slotEls = Array.prototype.slice.call(document.querySelectorAll("[data-slot]"));
    var door = document.querySelector("[data-door]");
    var toast = document.querySelector("[data-toast]");
    var slots = new Array(ORDER.length).fill(null);
    var doorShown = false;
    var sayTimer = 0;
    var hitTimers = {};

    function byKey(id) {
      for (var i = 0; i < tools.length; i++) if (tools[i].dataset.key === id) return tools[i];
      return null;
    }

    // A shortcut can hold any widget on the tray, except a tool widget.
    function allowed(id) {
      var t = byKey(id);
      return !!t && t.dataset.tool !== "1";
    }

    // The last shortcut list stays in this browser. An older solver keeps the door.
    function loadSlots() {
      var out = new Array(ORDER.length).fill(null);
      var raw = null;
      var list = null;
      try {
        raw = localStorage.getItem(SLOTS_KEY);
      } catch (e) {
        raw = null;
      }
      if (raw) {
        try {
          list = JSON.parse(raw);
        } catch (e) {
          list = null;
        }
      } else if (unlocked()) {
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
        localStorage.setItem(SLOTS_KEY, JSON.stringify(slots));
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
        say("Shortcut " + (i + 1) + " is empty.");
        return;
      }
      // A shortcut for a widget that works now opens its panel.
      var t = byKey(key);
      if (t && t.dataset.works === "1" && window.AVBVWidgets) {
        window.AVBVWidgets.toggle(key);
        return;
      }
      say(label(key) + " is not fitted in this build. It arrives at launch.");
    }

    tools.forEach(function (t) {
      t.addEventListener("click", function () {
        // A tool widget opens its panel. Other widgets go on the shortcut list.
        if (t.dataset.tool === "1") {
          if (window.AVBVWidgets) window.AVBVWidgets.toggle(t.dataset.key);
          return;
        }
        var at = slots.indexOf(t.dataset.key);
        if (at !== -1) {
          // A fitted widget that works now opens its panel from the tray.
          if (t.dataset.works === "1" && window.AVBVWidgets) {
            window.AVBVWidgets.toggle(t.dataset.key);
            return;
          }
          slots[at] = null;
          render();
          return;
        }
        var free = slots.indexOf(null);
        if (free === -1) {
          say("The shortcut list is full.");
          return;
        }
        slots[free] = t.dataset.key;
        render();
      });

      t.addEventListener("dragstart", function (ev) {
        if (t.dataset.tool === "1") {
          ev.preventDefault();
          return;
        }
        ev.dataTransfer.setData("text/plain", t.dataset.key);
        ev.dataTransfer.effectAllowed = "move";
      });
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

      // A filled shortcut can be dragged onto another place to swap the two.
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
          ? "Shortcut " + (i + 1) + ", " + label(key) + ". Press " + (i + 1) + " to run it, click to remove."
          : "Shortcut " + (i + 1) + ", empty");
        el.setAttribute("title", key
          ? "Shortcut " + (i + 1) + ": " + label(key) + ". Press " + (i + 1) + " to run it. Drag to move. Click to remove."
          : "Shortcut " + (i + 1) + ": empty");
      });

      tools.forEach(function (t) {
        if (t.dataset.tool === "1") return;
        var used = slots.indexOf(t.dataset.key) !== -1;
        t.setAttribute("aria-pressed", used ? "true" : "false");
        t.title = used
          ? (t.dataset.works === "1"
            ? "Open " + label(t.dataset.key) + "."
            : "Remove " + label(t.dataset.key) + " from the shortcuts.")
          : label(t.dataset.key) + ": click to add to the shortcuts.";
      });

      var match = slots.every(function (k, i) { return k === ORDER[i]; });
      if (match && !doorShown) saveOpen();
      doorShown = match;
      if (door) door.hidden = !match;
      bar.classList.toggle("is-open", match);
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
      ["nnv", "view the static networks", true],
      ["encoder", "write a coded line for the decoder", true],
      ["warez", "load the hidden warez cache on drive A", true],
      ["tuner", "read a carrier on line 04", false],
      ["indexer", "search the public record", false],
      ["tracewatch", "watch an agent follow a line", false],
    ];
    var SECRET = "All the tools in all the right places.";
    var cwd = "//";
    var hintAt = 0;

    var hints = [
      "The office works in one order: ask for help first, decode the answer, read the news, then take up the tools.",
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
        line("The strip on the front page is the first lock. The map is the next.", "dim");
        return;
      }
      if (target.indexOf("//tools/") === 0) {
        var name = target.slice(8);
        if (name === "decoder") {
          line("The decoder sits in the tool bar shortcuts on the front page. Type cd //index to go there.", "dim");
          return;
        }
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
        if (window.NNV && window.NNV.nodes) {
          line("map       " + window.NNV.nodes.length + " nodes, " + (window.NNV.links || []).length + " stitches");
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
