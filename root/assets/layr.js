// The tool bar, the Layr, and the Layr console.
// Four widgets fit one order. When they sit in that order, the door appears.
// Tool widgets open their own panel. The answer is kept in this browser for
// four weeks, the same as the fiction answer. Nothing is sent anywhere.

(function () {
  var KEY = "avbv.layr.v2";
  var ORDER = ["radio", "news", "tools", "help"];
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
    return;
  }

  var bar = document.querySelector("[data-desk]");
  if (!bar) return;
  wireBar();

  function wireBar() {
    var tools = Array.prototype.slice.call(document.querySelectorAll("[data-key]"));
    var slotEls = Array.prototype.slice.call(document.querySelectorAll("[data-slot]"));
    var door = document.querySelector("[data-door]");
    var slots = new Array(ORDER.length).fill(null);
    var open = false;

    tools.forEach(function (t) {
      t.addEventListener("click", function () {
        // A tool widget opens its panel. Other widgets fit the strip.
        if (t.dataset.tool === "1") {
          if (window.AVBVWidgets) window.AVBVWidgets.toggle(t.dataset.key);
          return;
        }
        if (open) return;
        var at = slots.indexOf(t.dataset.key);
        if (at !== -1) {
          slots[at] = null;
          render();
          return;
        }
        var free = slots.indexOf(null);
        if (free === -1) return;
        slots[free] = t.dataset.key;
        render();
      });

      t.addEventListener("dragstart", function (ev) {
        if (open || t.dataset.tool === "1") {
          ev.preventDefault();
          return;
        }
        ev.dataTransfer.setData("text/plain", t.dataset.key);
        ev.dataTransfer.effectAllowed = "move";
      });
    });

    slotEls.forEach(function (el, i) {
      el.addEventListener("click", function () {
        if (open || !slots[i]) return;
        slots[i] = null;
        render();
      });

      el.addEventListener("keydown", function (ev) {
        if (ev.key !== "Enter" && ev.key !== " ") return;
        ev.preventDefault();
        el.click();
      });

      el.addEventListener("dragover", function (ev) {
        if (open) return;
        ev.preventDefault();
        el.style.borderColor = "var(--accent)";
      });
      el.addEventListener("dragleave", function () {
        el.style.borderColor = "";
      });
      el.addEventListener("drop", function (ev) {
        ev.preventDefault();
        el.style.borderColor = "";
        if (open) return;
        var key = ev.dataTransfer.getData("text/plain");
        if (!key) return;
        var old = slots.indexOf(key);
        if (old !== -1) slots[old] = null;
        slots[i] = key;
        render();
      });
    });

    if (unlocked()) {
      slots = ORDER.slice();
      open = true;
    }

    render();

    function render() {
      slotEls.forEach(function (el, i) {
        var key = slots[i];
        el.dataset.filled = key ? "1" : "0";
        el.querySelector("[data-slot-label]").textContent = key ? label(key) : "—";
        el.setAttribute("aria-label", key ? label(key) + ", fitting " + (i + 1) + ", click to remove" : "Fitting " + (i + 1) + ", empty");
        if (key) el.setAttribute("title", "Remove " + label(key));
        else el.removeAttribute("title");
      });

      tools.forEach(function (t) {
        if (t.dataset.tool === "1") return;
        var used = open || slots.indexOf(t.dataset.key) !== -1;
        t.setAttribute("aria-pressed", used ? "true" : "false");
      });

      var all = slots.every(Boolean);
      var right = slots.filter(function (k, i) { return k === ORDER[i]; }).length;

      if (!open && all && right === ORDER.length) {
        open = true;
        saveOpen();
      }

      if (door) door.hidden = !open;
      bar.classList.toggle("is-open", open);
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
      ["notice", "notice.html", "Notices"],
      ["registry", "registry.html", "Registries"],
      ["casefile", "casefile.html", "Case files"],
      ["archive", "archive.html", "Archive"],
      ["glossary", "glossary.html", "Glossary"],
      ["whois", "whois.html", "WhoIs"],
      ["options", "toolbar-options.html", "Tool bar options"],
      ["disclosure", "disclosure.html", "Disclosure and safety"],
    ];
    var NODE_TOOLS = [
      ["nnv", "view the static networks", true],
      ["encoder", "write a coded line for the decoder", true],
      ["tuner", "read a carrier on line 04", false],
      ["indexer", "search the public record", false],
      ["tracewatch", "watch an agent follow a line", false],
    ];
    var SECRET = "All the tools in all the right places.";
    var cwd = "//";
    var hintAt = 0;

    var hints = [
      "The office works in one order: listen, then read, then act. Ask for help when the work is done.",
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
          line("The decoder sits on the front page tool bar. Type cd //index to go there.", "dim");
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
        setTimeout(function () {
          location.href = "./" + page[1];
        }, 280);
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
        line("records   11 public, 1 hidden");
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
