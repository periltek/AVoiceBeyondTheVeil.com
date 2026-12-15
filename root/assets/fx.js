// Transitions: the satellite map page change, the radio tune box and the Layr boot window.
// One switch turns both off. The choice stays in this browser.
// The system "reduce motion" setting wins until the player picks a side.

(function () {
  var KEY = "avbv.fx.v1";
  var memory = null;
  var leaving = false;

  function reduced() {
    return !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }

  function raw() {
    if (memory !== null) return memory;
    try {
      return localStorage.getItem(KEY);
    } catch (e) {
      return null;
    }
  }

  function on() {
    var v = raw();
    if (v === "0") return false;
    if (v === "1") return true;
    return !reduced();
  }

  // ------------------------------------------------------- radio tune box
  // Size the box to the open panel, then print the lines one at a time.
  // A click skips to the end and calls done.
  function box(host, lines, done) {
    var el = document.querySelector("[data-bootbox]");
    if (!el || !host) return false;
    var log = el.querySelector("[data-boot-log]");
    if (!log) return false;

    var r = host.getBoundingClientRect();
    // The box is fixed inside .crt, so its origin is the CRT screen, not the window.
    var crt = host.closest(".crt");
    var o = crt ? crt.getBoundingClientRect() : { left: 0, top: 0 };
    el.style.left = Math.round(r.left - o.left) + "px";
    el.style.top = Math.round(r.top - o.top) + "px";
    el.style.width = Math.round(r.width) + "px";
    el.style.height = Math.round(r.height) + "px";
    el.hidden = false;
    log.textContent = "";

    var at = 0;
    var timer = 0;
    var over = false;

    function clear() {
      over = true;
      clearTimeout(timer);
      el.hidden = true;
      el.onclick = null;
      if (host._boot) host._boot = null;
    }

    function finish() {
      if (over) return;
      clear();
      if (done) done();
    }

    function step() {
      if (over) return;
      if (at >= lines.length) {
        timer = setTimeout(finish, 260);
        return;
      }
      log.textContent += (at ? "\n" : "") + lines[at];
      at += 1;
      timer = setTimeout(step, 190);
    }

    el.onclick = finish;
    host._boot = {
      cancel: function () {
        if (!over) clear();
      },
    };
    step();
    return true;
  }

  // ------------------------------------------------------- Layr boot window
  // A black window that prints the boot log, then clears for the page.
  // A click or any key skips to the end.
  function page(lines) {
    var el = document.querySelector("[data-boot]");
    if (!el) return false;
    var log = el.querySelector("[data-boot-log]");
    if (!log) return false;

    el.hidden = false;
    document.documentElement.classList.add("is-booting");
    log.textContent = "";

    var at = 0;
    var timer = 0;
    var over = false;

    function stop() {
      over = true;
      clearTimeout(timer);
      document.removeEventListener("keydown", skip, true);
      el.onclick = null;
      document.documentElement.classList.remove("is-booting");
    }

    function skip() {
      if (over) return;
      stop();
      el.hidden = true;
      if (el.parentNode) el.parentNode.removeChild(el);
    }

    function step() {
      if (over) return;
      if (at >= lines.length) {
        timer = setTimeout(skip, 320);
        return;
      }
      log.textContent += (at ? "\n" : "") + lines[at];
      at += 1;
      timer = setTimeout(step, 170);
    }

    el.onclick = skip;
    document.addEventListener("keydown", skip, true);
    step();
    return true;
  }

  // ------------------------------------------------------- satellite change
  // Page moves use the Kessler County map JPG. The map opens from a square
  // crop around Kessler County to the full view, then the page shows.
  // The choice follows the Transitions switch. With reduced motion, pages open at once.
  function satLayer(kind) {
    var crt = document.querySelector(".crt");
    if (!crt) return null;
    var el = document.createElement("div");
    el.className = "satturn satturn--" + kind;
    el.setAttribute("aria-hidden", "true");
    el.innerHTML =
      '<div class="satturn__map">' +
        '<svg viewBox="605 256 600 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">' +
          '<image href="./assets/img/world-map.jpg" x="0" y="0" width="1248" height="832"/>' +
        '</svg>' +
      '</div>' +
      '<span class="satturn__tag">KESSLER COUNTY // SAT LINK</span>';
    crt.appendChild(el);
    if (document.body) document.body.classList.add("is-sat-turn");
    return el;
  }

  function satIn() {
    if (!on() || reduced()) return;
    if (document.body && document.body.classList.contains("page--shutdown")) return;
    var el = satLayer("in");
    if (!el) return;
    setTimeout(function () {
      if (el.parentNode) el.parentNode.removeChild(el);
      if (!document.querySelector(".satturn") && document.body) document.body.classList.remove("is-sat-turn");
    }, 740);
  }

  function navigate(url) {
    var crt = document.querySelector(".crt");
    if (!crt || !on() || reduced()) {
      location.href = url;
      return;
    }
    if (leaving) return;
    leaving = true;
    crt.classList.add("is-turning");
    satLayer("out");
    setTimeout(function () {
      location.href = url;
    }, 430);
  }

  document.addEventListener("click", function (ev) {
    if (ev.defaultPrevented || ev.button !== 0 || ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey) return;
    var el = ev.target;
    var a = el && el.closest ? el.closest("a[href]") : null;
    if (!a || (a.target && a.target !== "_self") || a.hasAttribute("download")) return;
    var href = a.getAttribute("href");
    if (!href || href.charAt(0) === "#" || /^(mailto|tel|javascript):/i.test(href)) return;
    var url;
    try {
      url = new URL(a.href, location.href);
    } catch (e) {
      return;
    }
    if (url.origin !== location.origin) return;
    if (url.pathname === location.pathname && url.search === location.search && url.hash) return;
    if (!on() || reduced()) return;
    ev.preventDefault();
    if (!leaving) navigate(url.href);
  });

  window.addEventListener("pageshow", function (ev) {
    if (!ev.persisted) return;
    leaving = false;
    var crt = document.querySelector(".crt");
    if (crt) crt.classList.remove("is-turning");
    Array.prototype.forEach.call(document.querySelectorAll(".satturn"), function (el) {
      if (el.parentNode) el.parentNode.removeChild(el);
    });
    if (document.body) document.body.classList.remove("is-sat-turn");
  });

  // ------------------------------------------------------------ options page
  function drawToggle() {
    var now = on();
    Array.prototype.forEach.call(document.querySelectorAll("[data-fx-toggle]"), function (btn) {
      btn.textContent = "Transitions: " + (now ? "on" : "off");
      btn.setAttribute("aria-pressed", now ? "true" : "false");
    });
  }

  function set(value) {
    memory = value ? "1" : "0";
    try {
      localStorage.setItem(KEY, memory);
    } catch (e) {
      // Storage blocked: the change lasts for this visit only.
    }
    drawToggle();
    var msg = document.querySelector("[data-fx-msg]");
    if (msg) {
      msg.textContent = value
        ? "Transitions on. Page changes use the satellite map zoom, and the Radio tune box and the Layr boot window play."
        : "Transitions off. Page changes, the Radio and the Layr open at once.";
    }
  }

  Array.prototype.forEach.call(document.querySelectorAll("[data-fx-toggle]"), function (btn) {
    btn.addEventListener("click", function () {
      set(!on());
    });
  });
  drawToggle();
  satIn();

  window.AVBVFX = { on: on, set: set, box: box, page: page, navigate: navigate };
})();
