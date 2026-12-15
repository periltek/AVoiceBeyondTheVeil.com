// The SubLayr satellite tool.
// Opens with its own zoom into Kessler County, then lets the player pull back,
// pan and pick other city hubs still connected to SubLayr Networks. Any hub
// still connected to SubLayr is canon and feeds the node system.
// Data lives in assets/sat-data.js (window.SAT). Nothing is sent anywhere.

(function () {
  var DATA = window.SAT;
  var stage = document.querySelector("[data-sat-stage]");
  var mapEl = document.querySelector("[data-sat-map]");
  var detailEl = document.querySelector("[data-sat-detail]");
  var viewEl = document.querySelector("[data-sat-view]");
  if (!stage || !mapEl || !DATA || !Array.isArray(DATA.hubs) || !DATA.hubs.length) return;

  var NS = "http://www.w3.org/2000/svg";
  var MAP = DATA.map || {};
  var SRC = MAP.src || "./assets/img/world-map.jpg";
  var MAP_W = Number(MAP.w) || 1248;
  var MAP_H = Number(MAP.h) || 832;
  var RATIO = MAP_W / MAP_H;
  var FULL = [0, 0, MAP_W, MAP_H];
  var homeHub = null;
  var hubs = DATA.hubs;
  var links = Array.isArray(DATA.links) ? DATA.links : [];
  var byId = {};
  var hubEls = {};
  var linkEls = {};
  var selected = null;
  var vb = FULL.slice();
  var flyFrame = 0;
  var drag = null;
  var still = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) ||
    document.documentElement.classList.contains("no-fx");

  hubs.forEach(function (h) {
    h.x = Number(h.x) || 0;
    h.y = Number(h.y) || 0;
    h.width = Number(h.width) || 260;
    byId[h.id] = h;
    if (h.id === DATA.start) homeHub = h;
  });
  if (!homeHub) homeHub = hubs[0];

  function clamp(n, lo, hi) {
    return Math.max(lo, Math.min(hi, n));
  }

  function svgEl(name, attrs) {
    var el = document.createElementNS(NS, name);
    for (var k in attrs) {
      if (Object.prototype.hasOwnProperty.call(attrs, k)) el.setAttribute(k, attrs[k]);
    }
    return el;
  }

  function htmlEl(name, cls, text) {
    var el = document.createElement(name);
    if (cls) el.className = cls;
    if (text !== undefined && text !== null) el.textContent = text;
    return el;
  }

  function viewText(v) {
    return v.map(function (n) { return n.toFixed(2); }).join(" ");
  }

  function viewForHub(h) {
    var w = clamp(h.width, 110, MAP_W);
    var hgt = w / RATIO;
    var x = clamp(h.x - w / 2, 0, MAP_W - w);
    var y = clamp(h.y - hgt / 2, 0, MAP_H - hgt);
    return [x, y, w, hgt];
  }

  function clampView(v) {
    var w = clamp(v[2], 110, MAP_W);
    var hgt = w / RATIO;
    var x = clamp(v[0], 0, MAP_W - w);
    var y = clamp(v[1], 0, MAP_H - hgt);
    return [x, y, w, hgt];
  }

  function homeView() {
    if (Array.isArray(MAP.kessler) && MAP.kessler.length >= 4) {
      var k = MAP.kessler.map(Number);
      return clampView([k[0], k[1], k[2], k[3]]);
    }
    return viewForHub(homeHub);
  }

  function linkPath(a, b, bend) {
    if (!bend) return "M" + a.x + " " + a.y + " L" + b.x + " " + b.y;
    var mx = (a.x + b.x) / 2;
    var my = (a.y + b.y) / 2;
    var dx = b.x - a.x;
    var dy = b.y - a.y;
    var len = Math.sqrt(dx * dx + dy * dy) || 1;
    var cx = mx + (-dy / len) * bend;
    var cy = my + (dx / len) * bend;
    return "M" + a.x + " " + a.y + " Q" + cx.toFixed(2) + " " + cy.toFixed(2) + " " + b.x + " " + b.y;
  }

  // ------------------------------------------------------------------ map
  var svg = svgEl("svg", {
    viewBox: viewText(FULL),
    preserveAspectRatio: "xMidYMid slice",
    class: "sat__svg",
    role: "img",
    "aria-label": "SubLayr Networks satellite map of Kessler County and connected city hubs",
  });
  svg.appendChild(svgEl("image", {
    href: SRC,
    x: "0", y: "0", width: String(MAP_W), height: String(MAP_H),
    preserveAspectRatio: "none",
    class: "sat__satimg",
  }));

  links.forEach(function (l) {
    var a = byId[l.from];
    var b = byId[l.to];
    if (!a || !b) return;
    var path = svgEl("path", {
      d: linkPath(a, b, Number(l.bend) || 0),
      class: "sat-link",
      "data-link": l.id,
    });
    linkEls[l.id] = path;
    svg.appendChild(path);
  });

  var hubLayer = htmlEl("div", "sat__hubs");
  hubs.forEach(function (h) {
    var b = htmlEl("button", "sat__hub");
    b.type = "button";
    b.dataset.hub = h.id;
    b.dataset.placeholder = h.placeholder ? "1" : "0";
    b.appendChild(htmlEl("span", "sat__hub-dot"));
    b.appendChild(htmlEl("span", "sat__hub-name", h.short || h.name));
    b.title = h.name + " · " + (h.placeholder ? "placeholder city hub" : "county hub") + " · connected to SubLayr";
    b.addEventListener("click", function () {
      select(h.id, true);
    });
    hubEls[h.id] = b;
    hubLayer.appendChild(b);
  });

  mapEl.textContent = "";
  mapEl.appendChild(svg);
  mapEl.appendChild(hubLayer);

  // ----------------------------------------------------------------- view
  function setView(v) {
    vb = clampView(v);
    svg.setAttribute("viewBox", viewText(vb));
    hubs.forEach(function (h) {
      var el = hubEls[h.id];
      if (!el) return;
      var fx = (h.x - vb[0]) / vb[2];
      var fy = (h.y - vb[1]) / vb[3];
      var on = fx > -0.06 && fx < 1.06 && fy > -0.1 && fy < 1.1;
      el.style.left = (fx * 100).toFixed(3) + "%";
      el.style.top = (fy * 100).toFixed(3) + "%";
      el.dataset.visible = on ? "1" : "0";
      if (!on) el.blur();
    });
  }

  function sayView(text) {
    if (viewEl) viewEl.textContent = text;
  }

  function cancelFly() {
    if (flyFrame) {
      cancelAnimationFrame(flyFrame);
      flyFrame = 0;
    }
  }

  function flyTo(target, dur, after) {
    target = clampView(target);
    cancelFly();
    if (still || !dur || !window.requestAnimationFrame) {
      setView(target);
      if (after) after();
      return;
    }
    var from = vb.slice();
    var start = 0;
    function step(now) {
      if (!start) start = now;
      var p = Math.min(1, (now - start) / dur);
      var e = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
      setView(from.map(function (v, i) { return v + (target[i] - v) * e; }));
      if (p < 1) {
        flyFrame = requestAnimationFrame(step);
      } else {
        flyFrame = 0;
        setView(target);
        if (after) after();
      }
    }
    flyFrame = requestAnimationFrame(step);
  }

  function zoomBy(factor, fx, fy) {
    if (fx === undefined) fx = 0.5;
    if (fy === undefined) fy = 0.5;
    cancelFly();
    var newW = clamp(vb[2] * factor, 110, MAP_W);
    var mapX = vb[0] + fx * vb[2];
    var mapY = vb[1] + fy * vb[3];
    var newH = newW / RATIO;
    setView([mapX - fx * newW, mapY - fy * newH, newW, newH]);
    sayView("Manual view · SubLayr map");
  }

  // --------------------------------------------------------------- detail
  function makeTag(text, muted) {
    return htmlEl("span", "tag" + (muted ? " tag--muted" : ""), text);
  }

  function renderDetail(h) {
    if (!detailEl) return;
    detailEl.textContent = "";
    detailEl.appendChild(htmlEl("h2", "sat__detail-name", h.name));
    var tags = htmlEl("div", "sat__detail-tags");
    tags.appendChild(makeTag("connected · canon"));
    if (h.primary) tags.appendChild(makeTag("active hub"));
    if (h.placeholder) tags.appendChild(makeTag("placeholder city", true));
    detailEl.appendChild(tags);

    var trunks = [];
    links.forEach(function (l) {
      if (l.from === h.id || l.to === h.id) trunks.push(l.label || ("trunk " + l.id));
    });

    var dl = htmlEl("dl", "sat__meta");
    [
      ["Place", h.place],
      ["Role", h.role],
      ["Holds", h.holds],
      ["Trunks", trunks.length ? trunks.join(" · ") : "No open trunk"],
    ].forEach(function (row) {
      if (!row[1]) return;
      dl.appendChild(htmlEl("dt", "", row[0]));
      dl.appendChild(htmlEl("dd", "", row[1]));
    });
    detailEl.appendChild(dl);
    if (h.note) detailEl.appendChild(htmlEl("p", "sat__note", h.note));
  }

  function select(id, fly) {
    var h = byId[id];
    if (!h) return;
    selected = id;

    links.forEach(function (l) {
      var el = linkEls[l.id];
      if (!el) return;
      var lit = l.from === id || l.to === id;
      el.classList.toggle("is-lit", lit);
      el.classList.toggle("is-dim", !lit);
    });

    hubs.forEach(function (hub) {
      var el = hubEls[hub.id];
      if (!el) return;
      var on = hub.id === id;
      el.classList.toggle("is-on", on);
      el.setAttribute("aria-pressed", on ? "true" : "false");
    });

    renderDetail(h);
    sayView(h.placeholder ? h.name + " · placeholder city" : h.name);
    if (fly) flyTo(viewForHub(h), 760);
  }

  // --------------------------------------------------------------- controls
  function wire() {
    var homeBtn = document.querySelector("[data-sat-home]");
    if (homeBtn) {
      homeBtn.addEventListener("click", function () {
        select(homeHub.id, true);
      });
    }
    var outBtn = document.querySelector("[data-sat-out]");
    if (outBtn) {
      outBtn.addEventListener("click", function () {
        flyTo(FULL, 900, function () {
          sayView("SubLayr map · " + hubs.length + " connected hubs");
        });
      });
    }
    Array.prototype.forEach.call(document.querySelectorAll("[data-sat-zoom]"), function (btn) {
      btn.addEventListener("click", function () {
        var dir = btn.dataset.satZoom;
        zoomBy(dir === "1" ? 0.78 : 1.28);
      });
    });

    stage.addEventListener("wheel", function (ev) {
      ev.preventDefault();
      var r = stage.getBoundingClientRect();
      var fx = clamp((ev.clientX - r.left) / r.width, 0, 1);
      var fy = clamp((ev.clientY - r.top) / r.height, 0, 1);
      zoomBy(ev.deltaY < 0 ? 0.86 : 1.16, fx, fy);
    }, { passive: false });

    stage.addEventListener("pointerdown", function (ev) {
      if (ev.button !== 0 || ev.target.closest(".sat__hub") || ev.target.closest("button")) return;
      cancelFly();
      drag = { id: ev.pointerId, x: ev.clientX, y: ev.clientY, vb: vb.slice() };
      try { stage.setPointerCapture(ev.pointerId); } catch (e) {}
      stage.classList.add("is-drag");
    });
    stage.addEventListener("pointermove", function (ev) {
      if (!drag || ev.pointerId !== drag.id) return;
      var r = stage.getBoundingClientRect();
      var dx = (ev.clientX - drag.x) / r.width * drag.vb[2];
      var dy = (ev.clientY - drag.y) / r.height * drag.vb[3];
      setView([drag.vb[0] - dx, drag.vb[1] - dy, drag.vb[2], drag.vb[3]]);
    });
    function endDrag(ev) {
      if (!drag) return;
      if (ev && ev.pointerId !== drag.id) return;
      drag = null;
      stage.classList.remove("is-drag");
    }
    stage.addEventListener("pointerup", endDrag);
    stage.addEventListener("pointercancel", endDrag);
    stage.addEventListener("pointerleave", function (ev) {
      if (drag && ev.buttons === 0) endDrag(ev);
    });
  }

  // ------------------------------------------------------------------ open
  select(homeHub.id, false);
  var target = homeView();
  if (still) {
    setView(target);
  } else {
    setView(FULL);
    setTimeout(function () {
      flyTo(target, 1050, function () {
        sayView(homeHub.name);
      });
    }, 160);
  }
  wire();
})();
