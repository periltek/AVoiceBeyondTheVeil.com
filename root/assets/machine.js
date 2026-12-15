// The PC base under the monitor.
// On first arrival the PC boots inside the tube. The power button shuts down
// to shutdown.html, and its power button powers the site back up.
// The Warez floppy tool on the Layr tool bar drops onto the disc drive and opens
// the Layr Warez DOS window. County pages have no floppy tool.
// The Transitions switch controls the boot overlay. Nothing is sent anywhere.

(function () {
  var BOOT_KEY = "avbv.pc.booted.v1";
  var shutting = document.body.classList.contains("page--shutdown");
  var crt = document.querySelector(".crt");
  var power = document.querySelector("[data-power]");

  function reduced() {
    return !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }

  function fxOn() {
    return !(window.AVBVFX && !window.AVBVFX.on());
  }

  function booted() {
    try {
      return sessionStorage.getItem(BOOT_KEY) === "1";
    } catch (e) {
      return true;
    }
  }

  function setBooted(value) {
    try {
      if (value) sessionStorage.setItem(BOOT_KEY, "1");
      else sessionStorage.removeItem(BOOT_KEY);
    } catch (e) {
      // Storage blocked: the boot screen still plays on a direct visit.
    }
  }

  // ------------------------------------------------------------ PC power
  function go(url) {
    if (window.AVBVFX && window.AVBVFX.navigate) window.AVBVFX.navigate(url);
    else location.href = url;
  }

  if (shutting) setBooted(false);

  if (power) {
    if (shutting) {
      power.setAttribute("aria-label", "Power on the PC");
      power.title = "Power on the PC";
      power.addEventListener("click", function () {
        setBooted(false);
        location.href = "./index.html";
      });
    } else {
      power.addEventListener("click", function () {
        setBooted(false);
        go("./shutdown.html");
      });
    }
  }

  // ------------------------------------------------------------ PC boot
  function playBoot() {
    if (!crt || shutting) return;
    var lines = [
      "PERILTEK PT-04 BIOS v4.02",
      "Copyright (C) 1996 Periltek Systems",
      "",
      "CPU: PERILTEK KX-486 / 66 MHz",
      "Memory test: 8192 KB OK",
      "Floppy A: 1.44 MB, 3.5 in",
      "Fixed disk 0: KESSLER-01",
      "",
      "Loading AVBTV Records Terminal ...",
      "OK. Start.",
    ];
    var el = document.createElement("div");
    el.className = "pcboot";
    el.setAttribute("role", "dialog");
    el.setAttribute("aria-label", "PC boot screen");
    el.innerHTML =
      '<pre class="pcboot__log" data-pcboot-log></pre>' +
      '<p class="pcboot__skip">Click or press a key to skip.</p>';
    crt.appendChild(el);
    var log = el.querySelector("[data-pcboot-log]");
    var at = 0;
    var timer = 0;
    var done = false;

    function finish() {
      if (done) return;
      done = true;
      clearTimeout(timer);
      document.removeEventListener("keydown", onKey, true);
      el.removeEventListener("click", finish);
      setBooted(true);
      el.classList.add("is-done");
      setTimeout(function () {
        if (el.parentNode) el.parentNode.removeChild(el);
      }, 300);
    }

    function onKey() {
      finish();
    }

    function step() {
      if (done) return;
      if (at >= lines.length) {
        timer = setTimeout(finish, 420);
        return;
      }
      log.textContent += (at ? "\n" : "") + lines[at];
      at += 1;
      timer = setTimeout(step, 130);
    }

    el.addEventListener("click", finish);
    document.addEventListener("keydown", onKey, true);
    step();
  }

  if (!shutting && !booted()) {
    if (fxOn() && !reduced()) playBoot();
    else setBooted(true);
  }

  // ------------------------------------------------------- Warez floppy drive
  // Click or drop the Layr floppy to read the disk and open the Layr Warez DOS
  // window. The DOS tool also calls window.AVBVFloppy.insert(cb) to play the read
  // before it shows the listing. Eject cancels a read.
  var floppy = document.querySelector("[data-warez]");
  var drive = document.querySelector("[data-floppy-drive]");
  var lcd = document.querySelector("[data-floppy-lcd]");
  var floppyApi = null;
  if (drive && !shutting) {
    var loaded = false;
    var readTimer = 0;
    var lcdTimers = [];
    var pending = null;
    var launching = false;
    var READ_MS = 1900;

    function say(text) {
      if (lcd) lcd.textContent = text;
    }

    function clearLcd() {
      for (var i = 0; i < lcdTimers.length; i++) clearTimeout(lcdTimers[i]);
      lcdTimers = [];
    }

    function setButton() {
      if (!floppy) return;
      floppy.classList.toggle("is-used", loaded);
      floppy.setAttribute("aria-pressed", loaded ? "true" : "false");
      floppy.title = launching
        ? "Reading the Warez disk ..."
        : "Warez: click to read the disk and open the Warez DOS window, or drag it to the disc drive.";
    }

    function eject() {
      loaded = false;
      launching = false;
      pending = null;
      clearTimeout(readTimer);
      clearLcd();
      drive.classList.remove("is-loaded", "is-reading", "is-over");
      say("A:");
      setButton();
    }

    function insert(after, instant) {
      if (loaded) {
        if (typeof after === "function") after();
        return;
      }
      loaded = true;
      drive.classList.remove("is-reading");
      drive.classList.add("is-loaded");
      void drive.offsetWidth;
      setButton();
      if (instant) {
        say("A:\\> WAREZ OK");
        if (typeof after === "function") setTimeout(after, 0);
        return;
      }
      drive.classList.add("is-reading");
      say("A: READ");
      pending = typeof after === "function" ? after : null;
      clearTimeout(readTimer);
      clearLcd();
      lcdTimers.push(setTimeout(function () { say("A:\\> WAREZ"); }, 500));
      lcdTimers.push(setTimeout(function () { say("A:\\> APPZ"); }, 1000));
      lcdTimers.push(setTimeout(function () { say("A:\\> WAREZ OK"); }, 1500));
      readTimer = setTimeout(function () {
        drive.classList.remove("is-reading");
        var done = pending;
        pending = null;
        if (done) done();
      }, READ_MS);
    }

    function skipRead() {
      return reduced() || (window.AVBVFX && !window.AVBVFX.on());
    }

    // On the Layr, open the Warez DOS window. The window plays the read itself.
    // Fallback: read the disk, then open the hidden Warez page.
    function launch() {
      if (!floppy || launching) return;
      var panel = document.querySelector('[data-panel="warez"]');
      if (panel && window.AVBVWidgets) {
        if (panel.hidden) window.AVBVWidgets.toggle("warez");
        return;
      }
      eject();
      launching = true;
      setButton();
      insert(function () { go("./warez.html"); }, skipRead());
    }

    if (floppy) {
      floppy.addEventListener("click", launch);
      floppy.addEventListener("dragstart", function (ev) {
        if (!ev.dataTransfer) return;
        ev.dataTransfer.setData("text/plain", "warez");
        ev.dataTransfer.effectAllowed = "copy";
        document.body.classList.add("is-carrying-warez");
      });
      floppy.addEventListener("dragend", function () {
        document.body.classList.remove("is-carrying-warez");
        drive.classList.remove("is-over");
      });
    }

    var ejectBtn = drive.querySelector("[data-floppy-eject]");
    if (ejectBtn) {
      ejectBtn.addEventListener("click", function (ev) {
        ev.stopPropagation();
        eject();
      });
    }

    drive.addEventListener("click", function (ev) {
      if (!floppy) return;
      if (ev.target && ev.target.closest && ev.target.closest("[data-floppy-eject]")) return;
      launch();
    });
    drive.addEventListener("dragenter", function (ev) {
      if (!floppy) return;
      ev.preventDefault();
      drive.classList.add("is-over");
    });
    drive.addEventListener("dragover", function (ev) {
      if (!floppy) return;
      ev.preventDefault();
      try {
        if (ev.dataTransfer) ev.dataTransfer.dropEffect = "copy";
      } catch (e) {
        // Drag data stays read-only on some browsers.
      }
      drive.classList.add("is-over");
    });
    drive.addEventListener("dragleave", function (ev) {
      if (drive.contains(ev.relatedTarget)) return;
      drive.classList.remove("is-over");
    });
    drive.addEventListener("drop", function (ev) {
      ev.preventDefault();
      drive.classList.remove("is-over");
      document.body.classList.remove("is-carrying-warez");
      var data = "";
      try {
        data = ev.dataTransfer ? ev.dataTransfer.getData("text/plain") : "";
      } catch (e) {
        data = "";
      }
      if (data === "warez" && floppy) launch();
    });

    setButton();
    floppyApi = {
      insert: function (after) { insert(after, skipRead()); },
      eject: eject,
      loaded: function () { return loaded; },
    };
  }
  if (floppyApi) window.AVBVFloppy = floppyApi;
})();
