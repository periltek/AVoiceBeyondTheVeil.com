// The widget key and the Layr.
// Four widgets, four tumblers, one order. The answer is kept in this browser
// for four weeks, the same as the fiction answer. Nothing is sent anywhere.

(function () {
  var KEY = "avbv.layr.v1";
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
      // Storage blocked: the desk still opens for this visit.
    }
  }

  if (page === "layr.html") {
    if (!unlocked()) {
      location.replace("./index.html?locked=1#desk");
      return;
    }
    wireConsole();
    return;
  }

  var desk = document.querySelector("[data-widgets]");
  if (!desk) return;
  wireDesk();

  function wireDesk() {
    var widgets = Array.prototype.slice.call(document.querySelectorAll("[data-key]"));
    var slotEls = Array.prototype.slice.call(document.querySelectorAll("[data-slot]"));
    var stateEl = document.querySelector("[data-desk-state]");
    var msgEl = document.querySelector("[data-desk-msg]");
    var lockEl = document.querySelector("[data-lock]");
    var lockText = document.querySelector("[data-lock-text]");
    var go = document.querySelector("[data-lock-go]");
    var slots = [null, null, null, null];
    var tries = 0;
    var open = false;

    widgets.forEach(function (w) {
      w.addEventListener("click", function () {
        if (open) return;
        var placed = slots.indexOf(w.dataset.key);
        if (placed !== -1) {
          slots[placed] = null;
          render();
          return;
        }
        var free = slots.indexOf(null);
        if (free === -1) {
          say("The strip is full. Click a tumbler to take a key back.", true);
          return;
        }
        slots[free] = w.dataset.key;
        render();
      });

      w.addEventListener("dragstart", function (ev) {
        if (open) return;
        ev.dataTransfer.setData("text/plain", w.dataset.key);
        ev.dataTransfer.effectAllowed = "move";
      });
    });

    slotEls.forEach(function (el, i) {
      el.addEventListener("click", function () {
        if (open || !slots[i]) return;
        slots[i] = null;
        render();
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

    if (go) {
      go.addEventListener("click", function (ev) {
        if (!open) {
          ev.preventDefault();
          say("The link is dead until the tumbler turns.", true);
        }
      });
    }

    if (unlocked()) {
      slots = ORDER.slice();
      open = true;
      render();
      say("The door is already open in this browser. The site asks you to solve it again after four weeks.");
      return;
    }

    render();

    if (/[?&]locked=1/.test(location.search)) {
      say("That door was closed. Set the key line to open it.", true);
    }

    function render() {
      slotEls.forEach(function (el, i) {
        var key = slots[i];
        el.dataset.filled = key ? "1" : "0";
        el.querySelector("[data-slot-label]").textContent = key ? label(key) : "empty";
        el.setAttribute("aria-label", key ? label(key) + ", tumbler " + (i + 1) + ", click to remove" : "Tumbler " + (i + 1) + ", empty");
        if (key) el.setAttribute("title", "Remove " + label(key));
        else el.removeAttribute("title");
      });

      widgets.forEach(function (w) {
        var used = open || slots.indexOf(w.dataset.key) !== -1;
        w.setAttribute("aria-pressed", used ? "true" : "false");
      });

      var used2 = slots.filter(Boolean).length;
      if (stateEl) stateEl.textContent = open ? "Tumbler open · 4 of 4" : "Tumbler " + used2 + " of 4";

      if (open) {
        if (lockEl) lockEl.classList.add("is-open");
        if (go) {
          go.classList.add("is-live");
          go.removeAttribute("aria-disabled");
        }
        if (lockText) lockText.innerHTML = "<b>The Layr is open.</b> The door stays open in this browser for four weeks.";
        return;
      }

      if (used2 < 4) {
        if (lockText) lockText.innerHTML = "<b>The Layr is locked.</b> " + used2 + " of 4 keys are in the strip.";
        return;
      }

      var right = slots.filter(function (k, i) { return k === ORDER[i]; }).length;
      if (right === 4) {
        open = true;
        saveOpen();
        if (lockEl) lockEl.classList.add("is-open");
        if (go) {
          go.classList.add("is-live");
          go.removeAttribute("aria-disabled");
        }
        if (lockText) lockText.innerHTML = "<b>The Layr is open.</b> The door stays open in this browser for four weeks.";
        say("Tumbler turns. Four keys in line. The door is open.");
        render();
        return;
      }

      tries += 1;
      var wrong = 4 - right;
      say(
        "Tumbler resists. " + wrong + (wrong === 1 ? " key is" : " keys are") + " out of place." +
          (tries >= 2 ? " The office works in one order: listen, then read, then act, then ask." : ""),
        true,
      );
      if (lockText) lockText.innerHTML = "<b>The Layr is locked.</b> The key line does not turn.";
    }

    function say(text, bad) {
      if (!msgEl) return;
      msgEl.textContent = text;
      msgEl.classList.toggle("is-bad", !!bad);
    }
  }

  function label(key) {
    return { radio: "Radio", news: "News", tools: "Tools", help: "Help" }[key] || key;
  }

  // ------------------------------------------------------------- console
  function wireConsole() {
    var body = document.querySelector("[data-term-body]");
    var form = document.querySelector("[data-term-form]");
    var input = document.querySelector("[data-term-input]");
    if (!body || !form || !input) return;

    var hints = [
      "The office works in one order: listen, then read, then act, then ask.",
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
