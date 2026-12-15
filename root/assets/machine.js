// The PC base under the monitor.
// On first arrival the PC boots inside the tube. The power button shuts down
// to shutdown.html, and its power button powers the site back up.
// The Warez floppy tool on the front page tool bar drops onto the disc drive.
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
  var floppy = document.querySelector("[data-warez]");
  var drive = document.querySelector("[data-floppy-drive]");
  var lcd = document.querySelector("[data-floppy-lcd]");
  if (drive && !shutting) {
    var loaded = false;
    var readTimer = 0;
    var lcdTimer = 0;

    function say(text) {
      if (lcd) lcd.textContent = text;
    }

    function setButton() {
      if (!floppy) return;
      floppy.classList.toggle("is-used", loaded);
      floppy.setAttribute("aria-pressed", loaded ? "true" : "false");
      floppy.title = loaded
        ? "Warez disk is in drive A. Click to eject, or drag again."
        : "Warez: drag this floppy to the disc drive on the PC base. Click to insert.";
    }

    function insert() {
      if (loaded) return;
      loaded = true;
      drive.classList.remove("is-reading");
      drive.classList.add("is-loaded");
      void drive.offsetWidth;
      drive.classList.add("is-reading");
      setButton();
      say("A: READ");
      clearTimeout(readTimer);
      clearTimeout(lcdTimer);
      lcdTimer = setTimeout(function () { say("A:\\> WAREZ"); }, 650);
      lcdTimer = setTimeout(function () { say("A:\\> APPZ"); }, 1250);
      lcdTimer = setTimeout(function () { say("A:\\> WAREZ OK"); }, 1850);
      readTimer = setTimeout(function () { drive.classList.remove("is-reading"); }, 2100);
    }

    function eject() {
      if (!loaded) return;
      loaded = false;
      drive.classList.remove("is-loaded", "is-reading");
      clearTimeout(readTimer);
      clearTimeout(lcdTimer);
      say("A:");
      setButton();
    }

    if (floppy) {
      floppy.addEventListener("click", function () {
        if (loaded) eject();
        else insert();
      });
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
      if (!loaded) insert();
    });
    drive.addEventListener("dragenter", function (ev) {
      ev.preventDefault();
      drive.classList.add("is-over");
    });
    drive.addEventListener("dragover", function (ev) {
      ev.preventDefault();
      try {
        if (ev.dataTransfer) ev.dataTransfer.dropEffect = "copy";
      } catch (e) {
        // Drag data stays read-only on some browsers.
      }
      drive.classList.add("is-over");
    });
    drive.addEventListener("dragleave", function (ev) {
      if (!drive.contains(ev.relatedTarget)) drive.classList.remove("is-over");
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
      if (data === "warez" && floppy) insert();
    });

    setButton();
  }
})();
