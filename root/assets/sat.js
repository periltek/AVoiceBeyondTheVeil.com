// The SubLayr satellite tool.
// Opens with its own zoom into Kessler County, then lets the player pull back,
// pan and pick other hubs, ruins and settlements still connected to SubLayr
// Networks. Some hubs carry named nodes inside them. Any hub still connected
// to SubLayr is canon and feeds the node system.
// Data lives in assets/sat-data.js (window.SAT). Nothing is sent anywhere.

(function () {
  var DATA = window.SAT;
  var ROADS = DATA.roads || null;
  var stage = document.querySelector("[data-sat-stage]");
  var mapEl = document.querySelector("[data-sat-map]");
  var detailEl = document.querySelector("[data-sat-detail]");
  var viewEl = document.querySelector("[data-sat-view]");
  var satEl = stage && stage.closest ? stage.closest(".sat") : null;
  var fullEl = document.querySelector("[data-sat-fullview]");
  var fullMap = document.querySelector("[data-sat-full-map]");
  var fullPane = document.querySelector("[data-sat-full-pane]");
  var fullBtn = document.querySelector("[data-sat-full-btn]");
  if (!stage || !mapEl || !DATA || !Array.isArray(DATA.hubs) || !DATA.hubs.length) return;
  var isFull = false;
  var satHome = satEl && satEl.parentNode ? { parent: satEl.parentNode, next: satEl.nextSibling } : null;
  var detailHome = detailEl && detailEl.parentNode ? { parent: detailEl.parentNode, next: detailEl.nextSibling } : null;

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
  var nodeById = {};
  var hubEls = {};
  var linkEls = {};
  var markers = [];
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

    var children = Array.isArray(h.nodes) ? h.nodes : [];
    h.nodes = [];
    children.forEach(function (n) {
      n.x = Number(n.x) || h.x;
      n.y = Number(n.y) || h.y;
      n.width = Number(n.width) || 210;
      n.parent = h;
      h.nodes.push(n);
      nodeById[n.id] = n;
    });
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
    preserveAspectRatio: "xMidYMid meet",
    class: "sat__svg",
    role: "img",
    "aria-label": "SubLayr Networks satellite map of Kessler County and connected hubs",
  });
  svg.appendChild(svgEl("image", {
    href: SRC,
    x: "0", y: "0", width: String(MAP_W), height: String(MAP_H),
    preserveAspectRatio: "none",
    class: "sat__satimg",
  }));

  // ------------------------------------------------------------------ road layer
  // Mirrors the game road map overlay: the same routes, exits and mile ticks drawn
  // over the primary map image. Data live in window.SAT.roads (assets/sat-data.js).
  function roadProject(g) {
    var a = ROADS.anchors[0], b = ROADS.anchors[1];
    var sx = (b.px - a.px) / (b.gx - a.gx);
    var sy = (b.py - a.py) / (b.gy - a.gy);
    return [a.px + (g[0] - a.gx) * sx, a.py + (g[1] - a.gy) * sy];
  }

  if (ROADS && Array.isArray(ROADS.routes) && ROADS.routes.length && Array.isArray(ROADS.anchors) && ROADS.anchors.length > 1) {
    var roadsG = svgEl("g", { class: "sat-roads" });
    var exitsG = svgEl("g", { class: "sat-road-exits" });
    var exitGroups = [];
    var marker = Number(ROADS.markerMiles) || 10;

    ROADS.routes.forEach(function (route) {
      if (!Array.isArray(route.route) || route.route.length < 2) return;
      var rp = route.route.map(roadProject);
      var roadD = "M" + rp[0][0].toFixed(1) + " " + rp[0][1].toFixed(1);
      for (var ri = 1; ri < rp.length; ri++) roadD += " L" + rp[ri][0].toFixed(1) + " " + rp[ri][1].toFixed(1);
      roadsG.appendChild(svgEl("path", { d: roadD, class: "sat-road-halo" }));
      roadsG.appendChild(svgEl("path", { d: roadD, class: "sat-road-case" }));
      roadsG.appendChild(svgEl("path", { d: roadD, class: "sat-road-core" }));

      // Mile ticks every markerMiles. Route legs are scaled to totalMiles so the ticks
      // match the game mile markers even where the game route rounds its corners.
      var totalMiles = Number(route.totalMiles) || 0;
      var legLen = [], cum = [0], lenSum = 0;
      for (var li = 1; li < rp.length; li++) {
        var lx = rp[li][0] - rp[li - 1][0], ly = rp[li][1] - rp[li - 1][1];
        var leg = Math.sqrt(lx * lx + ly * ly);
        legLen.push(leg);
        lenSum += leg;
        cum.push(lenSum);
      }
      if (totalMiles > 0 && marker > 0 && lenSum > 0) {
        for (var m = marker; m < totalMiles - 0.01; m += marker) {
          var target = (m / totalMiles) * lenSum;
          var k = 1;
          while (k < cum.length - 1 && cum[k] < target) k++;
          var t = (target - cum[k - 1]) / Math.max(1e-6, legLen[k - 1]);
          var tx = rp[k][0] - rp[k - 1][0], ty = rp[k][1] - rp[k - 1][1];
          var tl = Math.sqrt(tx * tx + ty * ty) || 1;
          var nx = -ty / tl, ny = tx / tl;
          var px = rp[k - 1][0] + tx * t, py = rp[k - 1][1] + ty * t;
          var half = (Math.round(m) % 50 === 0) ? 3.4 : 1.9;
          roadsG.appendChild(svgEl("line", {
            x1: (px - nx * half).toFixed(2), y1: (py - ny * half).toFixed(2),
            x2: (px + nx * half).toFixed(2), y2: (py + ny * half).toFixed(2),
            class: "sat-road-tick",
          }));
        }
      }

      // Route number label near the middle of the drawn route line.
      if (lenSum > 0) {
        var mid = lenSum * 0.5, mk = 1;
        while (mk < cum.length - 1 && cum[mk] < mid) mk++;
        var mt = (mid - cum[mk - 1]) / Math.max(1e-6, legLen[mk - 1]);
        var mx = rp[mk - 1][0] + (rp[mk][0] - rp[mk - 1][0]) * mt;
        var my = rp[mk - 1][1] + (rp[mk][1] - rp[mk - 1][1]) * mt;
        var tag = svgEl("text", { x: mx.toFixed(1), y: (my - 7).toFixed(1), class: "sat-road-label" });
        tag.textContent = "I-" + route.routeNumber;
        roadsG.appendChild(tag);
      }

      if (Array.isArray(route.exits)) {
        route.exits.forEach(function (ex) {
          var key = ex.hub || ex.name;
          var group = null;
          for (var gi = 0; gi < exitGroups.length && !group; gi++) {
            if (exitGroups[gi].key === key) group = exitGroups[gi];
          }
          if (!group) {
            group = { key: key, exits: [], hub: ex.hub || "", grid: ex.grid };
            exitGroups.push(group);
          }
          group.exits.push({
            exit: ex.exit, name: ex.name, miles: ex.miles,
            hub: ex.hub || "", routeNumber: route.routeNumber, routeName: route.name,
          });
        });
      }
    });
    svg.appendChild(roadsG);

    exitGroups.forEach(function (group) {
      var p = roadProject(group.grid);
      var g = svgEl("g", { class: "sat-exit" + (group.hub ? " sat-exit--hub" : ""), "data-exit": String(group.exits[0].exit) });
      g.appendChild(svgEl("circle", { cx: p[0].toFixed(1), cy: p[1].toFixed(1), r: "8", class: "sat-exit__ring" }));
      g.appendChild(svgEl("circle", { cx: p[0].toFixed(1), cy: p[1].toFixed(1), r: "6", class: "sat-exit__disc" }));
      var num = svgEl("text", {
        x: p[0].toFixed(1), y: (p[1] + 3.2).toFixed(1),
        class: "sat-exit__num" + (group.exits.length > 1 ? " sat-exit__num--multi" : ""),
      });
      num.textContent = group.exits.map(function (e) { return String(e.exit); }).join("·");
      g.appendChild(num);
      var tip = svgEl("title", {});
      tip.textContent = group.exits.map(function (e) {
        return "I-" + e.routeNumber + " Exit " + e.exit + " · " + e.name + " · Mile " + Math.round(e.miles);
      }).join(" | ");
      g.appendChild(tip);
      if (group.hub) {
        g.style.cursor = "pointer";
        g.addEventListener("click", function (ev) {
          ev.stopPropagation();
          if (byId[group.hub]) select(group.hub, true);
        });
      } else {
        var lab = svgEl("text", { x: (p[0] + 12).toFixed(1), y: (p[1] - 12).toFixed(1), class: "sat-exit__label" });
        lab.textContent = "EXIT " + group.exits[0].exit + " · " + group.exits[0].name.toUpperCase();
        g.appendChild(lab);
      }
      exitsG.appendChild(g);
    });
    svg.appendChild(exitsG);
  }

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

  hubs.forEach(function (h) {
    (h.nodes || []).forEach(function (n) {
      svg.appendChild(svgEl("path", {
        d: linkPath(h, n, 0),
        class: "sat-spot-link",
        "data-node-link": n.id,
      }));
    });
  });

  var hubLayer = htmlEl("div", "sat__hubs");

  function addMarker(item, isNode) {
    var b = htmlEl("button", "sat__hub" + (isNode ? " sat__hub--node" : ""));
    b.type = "button";
    b.dataset.hub = item.id;
    b.dataset.node = isNode ? "1" : "0";
    b.dataset.placeholder = !isNode && item.placeholder ? "1" : "0";
    b.appendChild(htmlEl("span", "sat__hub-dot"));
    b.appendChild(htmlEl("span", "sat__hub-name", item.short || item.name));
    b.title = item.name + " · " +
      (isNode ? "node in " + item.parent.name : (item.placeholder ? "placeholder hub" : "county hub")) +
      " · connected to SubLayr";
    b.addEventListener("click", function () {
      select(item.id, true);
    });
    hubEls[item.id] = b;
    markers.push({ item: item, el: b, node: isNode });
    hubLayer.appendChild(b);
  }

  hubs.forEach(function (h) {
    addMarker(h, false);
    (h.nodes || []).forEach(function (n) {
      addMarker(n, true);
    });
  });

  mapEl.textContent = "";
  mapEl.appendChild(svg);
  mapEl.appendChild(hubLayer);

  // ----------------------------------------------------------------- view
  function setView(v) {
    vb = clampView(v);
    svg.setAttribute("viewBox", viewText(vb));
    var W = stage.clientWidth || 1;
    var H = stage.clientHeight || 1;
    // The map keeps its own ratio and is centred in the stage. Project the
    // markers through the same fit so they stay on their map points.
    var scale = Math.min(W / vb[2], H / vb[3]);
    var cw = vb[2] * scale;
    var ch = vb[3] * scale;
    var ox = (W - cw) / 2;
    var oy = (H - ch) / 2;
    markers.forEach(function (m) {
      var item = m.item;
      var el = m.el;
      var fx = (item.x - vb[0]) / vb[2];
      var fy = (item.y - vb[1]) / vb[3];
      var px = ox + fx * cw;
      var py = oy + fy * ch;
      var inside = px > -W * 0.06 && px < W * 1.06 && py > -H * 0.1 && py < H * 1.1;
      // A node inside a hub shows only when the map is zoomed in, so the full
      // map stays clear and the hub view shows its local nodes.
      var on = inside && (!m.node || vb[2] <= 520);
      el.style.left = (px / W * 100).toFixed(3) + "%";
      el.style.top = (py / H * 100).toFixed(3) + "%";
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
    if (h.parent) {
      tags.appendChild(makeTag("part of " + h.parent.name));
    } else {
      if (h.primary) tags.appendChild(makeTag("active hub"));
      if (h.placeholder) tags.appendChild(makeTag("placeholder hub", true));
    }
    detailEl.appendChild(tags);

    var hubId = h.parent ? h.parent.id : h.id;
    var trunks = [];
    links.forEach(function (l) {
      if (l.from === hubId || l.to === hubId) trunks.push(l.label || ("trunk " + l.id));
    });

    var nodeNames = (h.nodes || []).map(function (n) { return n.name; });
    var roadRows = [];
    if (ROADS && Array.isArray(ROADS.routes)) {
      ROADS.routes.forEach(function (route) {
        if (!Array.isArray(route.exits)) return;
        route.exits.forEach(function (ex) {
          if (ex.hub && ex.hub === hubId) {
            roadRows.push(["Highway", "I-" + route.routeNumber + " " + route.name + " · Exit " + ex.exit + " · Mile " + Math.round(ex.miles)]);
          }
        });
      });
    }
    var rows = h.parent
      ? [
          ["Hub", h.parent.name],
          ["Place", h.place],
          ["Role", h.role],
          ["Holds", h.holds],
        ].concat(roadRows)
      : [
          ["Place", h.place],
          ["Role", h.role],
          ["Holds", h.holds],
          ["Nodes", nodeNames.length ? nodeNames.join(" · ") : ""],
          ["Trunks", trunks.length ? trunks.join(" · ") : "No open trunk"],
        ].concat(roadRows);

    var dl = htmlEl("dl", "sat__meta");
    rows.forEach(function (row) {
      if (!row[1]) return;
      dl.appendChild(htmlEl("dt", "", row[0]));
      dl.appendChild(htmlEl("dd", "", row[1]));
    });
    detailEl.appendChild(dl);
    if (h.note) detailEl.appendChild(htmlEl("p", "sat__note", h.note));
  }

  function select(id, fly) {
    var h = byId[id] || nodeById[id];
    if (!h) return;
    selected = id;
    var hubId = h.parent ? h.parent.id : id;

    links.forEach(function (l) {
      var el = linkEls[l.id];
      if (!el) return;
      var lit = l.from === hubId || l.to === hubId;
      el.classList.toggle("is-lit", lit);
      el.classList.toggle("is-dim", !lit);
    });

    markers.forEach(function (m) {
      var el = m.el;
      var on = m.item.id === id;
      el.classList.toggle("is-on", on);
      el.setAttribute("aria-pressed", on ? "true" : "false");
    });

    renderDetail(h);
    var status = h.parent
      ? h.name + " · part of " + h.parent.name
      : (h.placeholder ? h.name + " · placeholder hub" : h.name);
    sayView(status);
    if (fly) flyTo(viewForHub(h), 760);
  }

  // ------------------------------------------------------------ full screen
  function setFull(on) {
    if (on === isFull) return;
    if (on) {
      if (!fullEl || !fullMap || !fullPane || !satEl) return;
      fullEl.hidden = false;
      fullMap.appendChild(satEl);
      if (detailEl) fullPane.appendChild(detailEl);
      isFull = true;
      document.body.classList.add("sat-is-full");
      if (fullBtn) {
        fullBtn.textContent = "Exit full screen";
        fullBtn.setAttribute("aria-pressed", "true");
      }
    } else {
      if (satHome && satHome.parent && satEl) {
        if (satHome.next && satHome.next.parentNode === satHome.parent) satHome.parent.insertBefore(satEl, satHome.next);
        else satHome.parent.appendChild(satEl);
      }
      if (detailHome && detailHome.parent && detailEl) {
        if (detailHome.next && detailHome.next.parentNode === detailHome.parent) detailHome.parent.insertBefore(detailEl, detailHome.next);
        else detailHome.parent.appendChild(detailEl);
      }
      if (fullEl) fullEl.hidden = true;
      isFull = false;
      document.body.classList.remove("sat-is-full");
      if (fullBtn) {
        fullBtn.textContent = "Full screen";
        fullBtn.setAttribute("aria-pressed", "false");
      }
    }
    setView(vb);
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
    if (fullBtn) {
      fullBtn.addEventListener("click", function () {
        setFull(!isFull);
      });
    }
    var roadsBtn = document.querySelector("[data-sat-roads]");
    function setRoads(on) {
      if (satEl) satEl.classList.toggle("sat--noroads", !on);
      if (roadsBtn) {
        roadsBtn.setAttribute("aria-pressed", on ? "true" : "false");
        roadsBtn.textContent = on ? "Roads on" : "Roads off";
      }
    }
    if (roadsBtn) {
      setRoads(true);
      roadsBtn.addEventListener("click", function () {
        setRoads(satEl ? satEl.classList.contains("sat--noroads") : true);
      });
    }
    document.addEventListener("keydown", function (ev) {
      if (isFull && (ev.key === "Escape" || ev.key === "Esc")) setFull(false);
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
  if (window.ResizeObserver) {
    new ResizeObserver(function () { setView(vb); }).observe(stage);
  } else {
    window.addEventListener("resize", function () { setView(vb); });
  }
  wire();
})();
