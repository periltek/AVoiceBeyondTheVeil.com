// The tool bar and the Layr.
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
  function wireConsole() {
    var body = document.querySelector("[data-term-body]");
    var form = document.querySelector("[data-term-form]");
    var input = document.querySelector("[data-term-input]");
    if (!body || !form || !input) return;

    var hints = [
      "The office works in one order: listen, then read, then act. Ask for help when the work is done.",
      "A tow ticket that the office does not issue is still a tow ticket the office filed.",
      "Compare the header date with the notice date. One page is always older.",
      "A name that changed holder keeps both dates. The gap is the story.",
    ];
    var hintAt = 0;

    var responses = {
      help: [
        "Commands on this node:",
        "  help      this list",
        "  status    node state and record count",
        "  whoami    your standing with the order",
        "  hint      one line from the field notes",
        "  tools     what is fitted to this node",
        "  clear     wipe the screen",
        "  exit      leave the console",
      ],
      status: [
        "node      layr-04",
        "state     open",
        "traces    0",
        "records   11 public, 1 hidden",
        "uptime    since the last power failure",
      ],
      whoami: [
        "curator (unregistered)",
        "The order records. It does not rank.",
      ],
      tools: [
        "tuner      read a carrier on line 04",
        "indexer    search the public record",
        "tracewatch watch an agent follow a line",
        "decoder    read a redacted sheet (not fitted in this preview)",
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

    line("AVBTV / LAYR NODE 04 · connected", "dim");
    line("Type help for the command list.", "dim");

    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var raw = (input.value || "").trim();
      if (!raw) return;
      input.value = "";
      line("curator@layr:~$ " + raw, "echo");

      var cmd = raw.toLowerCase().split(/\s+/)[0];
      if (cmd === "clear") {
        body.innerHTML = "";
        line("Screen cleared.", "dim");
        return;
      }
      if (cmd === "hint") {
        line(hints[hintAt % hints.length]);
        hintAt += 1;
        return;
      }
      if (responses[cmd]) {
        responses[cmd].forEach(function (l) { line(l); });
        return;
      }
      line("Unknown command: " + cmd + ". Type help.", "bad");
    });
  }
})();
