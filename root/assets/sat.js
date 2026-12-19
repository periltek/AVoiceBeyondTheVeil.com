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
  var localEl = document.querySelector("[data-sat-local]");
  var localMapEl = document.querySelector("[data-sat-local-map]");
  var localDetailEl = document.querySelector("[data-sat-local-detail]");
  var localTitleEl = document.querySelector("[data-sat-local-title]");
  var localViewEl = document.querySelector("[data-sat-local-view]");
  var localCloseBtn = document.querySelector("[data-sat-local-close]");
  var cratersEl = document.querySelector("[data-sat-craters]");
  var craterMapEl = document.querySelector("[data-sat-crater-map]");
  var craterTitleEl = document.querySelector("[data-sat-crater-title]");
  var craterViewEl = document.querySelector("[data-sat-crater-view]");
  var craterTabsEl = document.querySelector("[data-sat-crater-tabs]");
  var craterCloseBtn = document.querySelector("[data-sat-crater-close]");
  var craterOpenBtn = document.querySelector("[data-sat-crater-open]");
  if (!stage || !mapEl || !DATA || !Array.isArray(DATA.hubs) || !DATA.hubs.length) return;
  var isFull = false;
  var activeLocal = null;
  var CRATERS = DATA.craters || null;
  var craterView = null;
  var activeCrater = null;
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

    // Back-country roads draw first as thinner, muted lines under the interstates.
    if (Array.isArray(ROADS.backRoads)) {
      ROADS.backRoads.forEach(function (road) {
        if (!Array.isArray(road.route) || road.route.length < 2) return;
        var bp = road.route.map(roadProject);
        var bd = "M" + bp[0][0].toFixed(1) + " " + bp[0][1].toFixed(1);
        for (var bi = 1; bi < bp.length; bi++) bd += " L" + bp[bi][0].toFixed(1) + " " + bp[bi][1].toFixed(1);
        roadsG.appendChild(svgEl("path", { d: bd, class: "sat-road-back-halo" }));
        roadsG.appendChild(svgEl("path", { d: bd, class: "sat-road-back-case" }));
        roadsG.appendChild(svgEl("path", { d: bd, class: "sat-road-back-core" }));
        var bcum = [0], blen = 0;
        for (var bj = 1; bj < bp.length; bj++) {
          var blx = bp[bj][0] - bp[bj - 1][0], bly = bp[bj][1] - bp[bj - 1][1];
          blen += Math.sqrt(blx * blx + bly * bly);
          bcum.push(blen);
        }
        if (blen > 0 && road.routeNumber) {
          var bmid = blen * 0.5, bk = 1;
          while (bk < bcum.length - 1 && bcum[bk] < bmid) bk++;
          var bseg = Math.max(1e-6, bcum[bk] - bcum[bk - 1]);
          var bt = (bmid - bcum[bk - 1]) / bseg;
          var bmx = bp[bk - 1][0] + (bp[bk][0] - bp[bk - 1][0]) * bt;
          var bmy = bp[bk - 1][1] + (bp[bk][1] - bp[bk - 1][1]) * bt;
          var blab = svgEl("text", { x: bmx.toFixed(1), y: (bmy + 12).toFixed(1), class: "sat-road-label sat-road-label--back" });
          blab.textContent = "SR " + road.routeNumber;
          roadsG.appendChild(blab);
        }
      });
    }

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
    b.dataset.info = !isNode && item.connectOnly ? "1" : "0";
    b.dataset.localHub = !isNode && item.localHub ? "1" : "0";
    b.appendChild(htmlEl("span", "sat__hub-dot"));
    var markerName = htmlEl("span", "sat__hub-name", item.short || item.name);
    if (!isNode && item.connectOnly) markerName.appendChild(htmlEl("em", "sat__hub-tag", "info"));
    b.appendChild(markerName);
    var markerKind = isNode ? "node in " + item.parent.name :
      (item.connectOnly ? (item.connectLabel || "info node") + " · connect only" :
        (item.localHub ? "local hub · NNV network" : (item.placeholder ? "placeholder hub" : "county hub")));
    b.title = item.name + " · " + markerKind + " · connected to SubLayr";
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
    if (h.connectOnly) tags.appendChild(makeTag(h.connectLabel || "info · connect only"));
    if (h.parent) {
      tags.appendChild(makeTag("part of " + h.parent.name));
    } else {
      if (h.primary) tags.appendChild(makeTag("active hub"));
      if (h.localHub) tags.appendChild(makeTag("local hub · NNV"));
      if (h.placeholder) tags.appendChild(makeTag("placeholder hub", true));
    }
    detailEl.appendChild(tags);

    var localOwner = h.localHub ? h : (h.parent && h.parent.localHub ? h.parent : null);
    if (localOwner) {
      var actions = htmlEl("div", "sat__actions");
      var localBtn = htmlEl("button", "wpanel__btn sat__local-open", "Open local hub · " + (localOwner.short || localOwner.name));
      localBtn.type = "button";
      localBtn.title = "Zoom into " + localOwner.name + " and open its NNV local network";
      localBtn.addEventListener("click", function (ev) {
        ev.stopPropagation();
        openLocal(localOwner, h);
      });
      actions.appendChild(localBtn);
      detailEl.appendChild(actions);
    }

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
          ["Terrain", h.terrain],
          ["Role", h.role],
          ["Holds", h.holds],
          ["Access", h.access],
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
    if (activeLocal) closeLocal();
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

  // ------------------------------------------------------------ local hub
  // NNV-style micro hub view inside the Satellite stage. Each hub with a
  // localHub carries nodes and stitches on the NNV 100 by 68 grid over
  // localHub.region of the world map. Opening it zooms the main map into the
  // region, then shows the local network and its node file.
  function localRow(dl, label, value) {
    if (!value) return;
    dl.appendChild(htmlEl("dt", "", label));
    dl.appendChild(htmlEl("dd", "", value));
  }

  function renderLocalDetail(nodeId) {
    if (!activeLocal || !localDetailEl) return;
    var L = activeLocal;
    var node = L.byNode[nodeId];
    if (!node) return;
    L.selected = nodeId;
    Object.keys(L.nodeEls).forEach(function (id) {
      L.nodeEls[id].classList.toggle("is-on", id === nodeId);
    });
    L.linkEls.forEach(function (pair) {
      var lit = pair.link.from === nodeId || pair.link.to === nodeId;
      pair.el.classList.toggle("is-lit", lit);
      pair.el.classList.toggle("is-dim", !lit);
    });
    localDetailEl.textContent = "";
    localDetailEl.appendChild(htmlEl("h3", "nnv__name", node.name));
    if (node.kind) localDetailEl.appendChild(htmlEl("p", "nnv__kind", node.kind));
    var dl = htmlEl("dl", "nnv__meta");
    localRow(dl, "Local hub", L.hub.name);
    localRow(dl, "Place", node.place);
    localRow(dl, "Job", node.job);
    localRow(dl, "Holds", node.holds);
    localRow(dl, "Wrong fact", node.wrong);
    localDetailEl.appendChild(dl);
    var mine = L.links.filter(function (l) {
      return l.from === nodeId || l.to === nodeId;
    });
    localDetailEl.appendChild(htmlEl("h4", "nnv__h", "Stitches · " + mine.length));
    var list = htmlEl("ul", "nnv__links");
    mine.forEach(function (l) {
      var otherId = l.from === nodeId ? l.to : l.from;
      var other = L.byNode[otherId];
      var row = htmlEl(other ? "button" : "div", "nnv__link" + (other ? "" : " nnv__link--flat"));
      if (other) row.type = "button";
      row.appendChild(htmlEl("span", "nnv__stitch", "↔ " + (other ? other.name : "Every network")));
      row.appendChild(htmlEl("span", "nnv__fact", l.carries || "Carries traffic."));
      if (l.seen) {
        row.appendChild(htmlEl("span", "tag" + (l.seen === "The ends disagree" ? " tag--alert" : " tag--muted"), l.seen));
      }
      if (other) {
        row.addEventListener("click", function () { connectNode(otherId); });
      }
      var li = htmlEl("li", "");
      li.appendChild(row);
      list.appendChild(li);
    });
    localDetailEl.appendChild(list);
    localDetailEl.scrollTop = 0;
  }

  // Intelnet connect box: a short animated box shows while the local hub connects to a node,
  // then it disappears and the node file opens. A second click moves the box to the new node.
  var localConnectTimer = null;
  var localConnectingId = null;
  function hideConnectBox(L) {
    if (localConnectTimer) { clearTimeout(localConnectTimer); localConnectTimer = null; }
    if (!L) return;
    if (L.connectBox && L.connectBox.parentNode) L.connectBox.parentNode.removeChild(L.connectBox);
    L.connectBox = null;
    if (localConnectingId && L.nodeEls[localConnectingId]) L.nodeEls[localConnectingId].classList.remove("is-connecting");
    localConnectingId = null;
  }
  function connectNode(nodeId) {
    if (!activeLocal) return;
    var L = activeLocal;
    var n = L.byNode[nodeId];
    if (!n || !L.stageBox) return;
    hideConnectBox(L);
    L.selected = nodeId;
    Object.keys(L.nodeEls).forEach(function (id) { L.nodeEls[id].classList.remove("is-on"); });
    if (L.nodeEls[nodeId]) L.nodeEls[nodeId].classList.add("is-connecting");
    localConnectingId = nodeId;
    var regv = L.view;
    var box = htmlEl("div", "intelnet");
    box.setAttribute("role", "status");
    var px = (n.x - regv[0]) / regv[2] * 100;
    var py = (n.y - regv[1]) / regv[3] * 100;
    box.style.left = Math.max(6, Math.min(94, px)).toFixed(1) + "%";
    box.style.top = Math.max(12, Math.min(88, py)).toFixed(1) + "%";
    if (px > 62) box.classList.add("intelnet--left");
    var head = htmlEl("div", "intelnet__head");
    head.appendChild(htmlEl("span", "intelnet__tag", "INTELNET"));
    head.appendChild(htmlEl("span", "intelnet__state", "connecting"));
    box.appendChild(head);
    box.appendChild(htmlEl("div", "intelnet__to", n.short || n.name));
    var steps = htmlEl("div", "intelnet__steps");
    ["link", "route", "handshake", "auth", "open"].forEach(function (step, i) {
      var st = htmlEl("span", "intelnet__step", step);
      st.style.animationDelay = (i * 0.27) + "s";
      steps.appendChild(st);
    });
    box.appendChild(steps);
    var bar = htmlEl("div", "intelnet__bar");
    bar.appendChild(htmlEl("i", ""));
    box.appendChild(bar);
    L.stageBox.appendChild(box);
    L.connectBox = box;
    localConnectTimer = setTimeout(function () {
      localConnectTimer = null;
      hideConnectBox(L);
      if (activeLocal === L) renderLocalDetail(nodeId);
    }, 1450);
  }

  function buildLocal(hub, focusNodeId) {
    var lh = hub.localHub;
    if (!lh || !localMapEl || !localDetailEl) return;
    // A local hub with its own image (the crater cities) uses imageBox as its view box; otherwise the
    // view box is localHub.region of the world map.
    var reg = (lh.image && Array.isArray(lh.imageBox) && lh.imageBox.length >= 4 ? lh.imageBox : (lh.region || [])).map(Number);
    if (reg.length < 4 || !(reg[2] > 0) || !(reg[3] > 0)) return;
    localMapEl.textContent = "";
    var byNode = {};
    var order = [];
    (lh.nodes || []).forEach(function (raw) {
      if (!raw || !raw.id) return;
      var n = {
        id: raw.id, name: raw.name || raw.id, short: raw.short || raw.name || raw.id,
        kind: raw.kind || "", place: raw.place || "", job: raw.job || "",
        holds: raw.holds || "", wrong: raw.wrong || "",
      };
      var gx = Number(raw.x) || 0;
      var gy = Number(raw.y) || 0;
      n.x = reg[0] + (gx / 100) * reg[2];
      n.y = reg[1] + (gy / 68) * reg[3];
      byNode[n.id] = n;
      order.push(n);
    });
    var stageBox = htmlEl("div", "nnv__stage");
    var lsvg = svgEl("svg", {
      viewBox: reg.join(" "),
      preserveAspectRatio: "xMidYMid meet",
      class: "nnv__svg",
      role: "group",
      "aria-label": "Local network map of " + hub.name,
    });
    if (lh.image) {
      // The three crater cities open on the archipelago map (satellite relief style like the world map) instead of the world map. The image sits at
      // its full size and the view box crops into the city crater; the renderer keeps the element geometry as is.
      lsvg.appendChild(svgEl("image", {
        href: lh.image, x: "0", y: "0", width: String(CRATERS_W), height: String(CRATERS_H),
        preserveAspectRatio: "none", class: "nnv__satimg nnv__satimg--crater",
      }));
    } else {
      lsvg.appendChild(svgEl("image", {
        href: SRC, x: "0", y: "0", width: String(MAP_W), height: String(MAP_H),
        preserveAspectRatio: "none", class: "nnv__satimg",
      }));
    }
    var linkLayer = svgEl("g", {});
    var nodeLayer = svgEl("g", {});
    var linkEls = [];
    (lh.links || []).forEach(function (l) {
      if (!byNode[l.from] || !byNode[l.to]) return;
      var p = svgEl("path", { d: linkPath(byNode[l.from], byNode[l.to], 0), class: "nnv-link" });
      linkEls.push({ link: l, el: p });
      linkLayer.appendChild(p);
    });
    var nodeEls = {};
    // Small nodes (half the old size) with a bigger invisible hit area. Labels sit outward from
    // the view centre, so they spread around the city instead of stacking on each other.
    var dotR = reg[2] * 0.015;
    var hitR = dotR * 2.6;
    var fontSize = reg[2] * 0.0118;
    var midX = reg[0] + reg[2] * 0.5;
    var midY = reg[1] + reg[3] * 0.5;
    var labelGap = dotR * 1.55;
    var minLabelY = reg[1] + fontSize + 0.8;
    var maxLabelY = reg[1] + reg[3] - 1.2;
    order.forEach(function (n) {
      var g = svgEl("g", {
        class: "nnv-node", "data-local-node": n.id, tabindex: "0", role: "button",
        "aria-label": n.name,
      });
      g.appendChild(svgEl("circle", { cx: n.x.toFixed(2), cy: n.y.toFixed(2), r: hitR.toFixed(2), class: "nnv-node__hit" }));
      g.appendChild(svgEl("circle", { cx: n.x.toFixed(2), cy: n.y.toFixed(2), r: dotR.toFixed(2), class: "nnv-node__dot" }));
      var dx = n.x - midX, dy = n.y - midY;
      var len = Math.sqrt(dx * dx + dy * dy) || 1;
      var ux = dx / len, uy = dy / len;
      var anchor = ux > 0.35 ? "start" : (ux < -0.35 ? "end" : "middle");
      var tx = n.x + ux * labelGap;
      var ty = n.y + (uy > 0 ? labelGap + fontSize * 0.72 : -labelGap + fontSize * 0.08);
      if (ty > maxLabelY) ty = n.y - labelGap + fontSize * 0.08;
      if (ty < minLabelY) ty = n.y + labelGap + fontSize * 0.72;
      if (tx < reg[0] + 1.5) { tx = n.x + 1.5; anchor = "start"; }
      if (tx > reg[0] + reg[2] - 1.5) { tx = n.x - 1.5; anchor = "end"; }
      var t = svgEl("text", {
        x: tx.toFixed(2), y: ty.toFixed(2), "text-anchor": anchor, "font-size": fontSize.toFixed(2),
      });
      t.textContent = n.short || n.name;
      g.appendChild(t);
      g.addEventListener("click", function (ev) {
        ev.stopPropagation();
        connectNode(n.id);
      });
      g.addEventListener("keydown", function (ev) {
        if (ev.key === "Enter" || ev.key === " ") {
          ev.preventDefault();
          connectNode(n.id);
        }
      });
      nodeEls[n.id] = g;
      nodeLayer.appendChild(g);
    });
    lsvg.appendChild(linkLayer);
    lsvg.appendChild(nodeLayer);
    stageBox.appendChild(lsvg);
    localMapEl.appendChild(stageBox);
    if (localTitleEl) localTitleEl.textContent = hub.name + " · local hub";
    if (localViewEl) localViewEl.textContent = lh.label || "NNV local network";
    activeLocal = {
      hub: hub, data: lh, byNode: byNode, nodeEls: nodeEls,
      links: lh.links || [], linkEls: linkEls, selected: null,
      view: reg, stageBox: stageBox, connectBox: null,
    };
    var pick = focusNodeId && byNode[focusNodeId] ? focusNodeId :
      (byNode[lh.start] ? lh.start : (order[0] && order[0].id));
    if (pick) renderLocalDetail(pick);
  }

  function closeLocal() {
    var hub = activeLocal && activeLocal.hub;
    hideConnectBox(activeLocal);
    activeLocal = null;
    if (localEl) {
      localEl.hidden = true;
      localEl.classList.remove("is-open");
    }
    if (localMapEl) localMapEl.textContent = "";
    if (localDetailEl) localDetailEl.textContent = "";
    if (hub) sayView(hub.name);
  }

  function openLocal(hub, from) {
    if (!hub || !hub.localHub || !localEl) return;
    var focus = from && from.parent ? (from.localNode || from.id) : null;
    var reg = (hub.localHub.region || [0, 0, 176, 117.3]).map(Number);
    var target = clampView([reg[0], reg[1], reg[2], reg[3]]);
    cancelFly();
    flyTo(target, still ? 0 : 520, function () {
      buildLocal(hub, focus);
      localEl.hidden = false;
      localEl.classList.add("is-open");
      sayView(hub.name + " · local hub");
    });
  }

  // ------------------------------------------------------------ triple craters
  // Detail map of the three canon crater cities (Triple Crater Archipelago: West
  // Crater, East Crater and Crater Bay) on assets/img/crater-archipelago.jpg. The ring, rim, gates and radial avenues
  // use the same design numbers as PhiberCraterCities.cs (1500 m ring, 1900 m
  // rim, 8 ring exits, 7 N-S and 6 E-W streets each side, 130 m apart). Each
  // city carries the street grid and ring ellipse measured on the crater map
  // (window.SAT.craters.cities[].grid and .ring), so the drawn grid and the
  // local hub nodes sit on the city blocks of the art. Pick a city to zoom into
  // its crater; use Open local hub for its nodes.
  var CR_RING = 1500, CR_RIM = 1900, CR_GRID_SP = 130, CR_NS = 7, CR_EW = 6, CR_CORRIDOR = 20;
  var CR_RIM_SCALE = CR_RIM / CR_RING;
  var CRATERS_W = (typeof CRATERS !== "undefined" && CRATERS && Number(CRATERS.w)) || 1280;
  var CRATERS_H = (typeof CRATERS !== "undefined" && CRATERS && Number(CRATERS.h)) || 674;
  var CR_GATES = [0, 45, 90, 135, 180, 225, 270, 315];
  var CR_GATE_NAMES = ["North Gate", "North East Gate", "East Gate", "South East Gate", "South Gate", "South West Gate", "West Gate", "North West Gate"];
  var CR_RADIAL = [1, 2, 3, 5, 6, 7];

  function craterById(id) {
    if (!CRATERS || !Array.isArray(CRATERS.cities)) return null;
    for (var i = 0; i < CRATERS.cities.length; i++) if (CRATERS.cities[i].id === id) return CRATERS.cities[i];
    return null;
  }
  function craterGeom(c) {
    var r = c.ring;
    return { cx: Number(r[0]), cy: Number(r[1]), rx: Number(r[2]), ry: Number(r[3]), grid: c.grid || null };
  }
  // Ring point at a compass bearing (0 = north). scale 1 is the ring highway centreline,
  // CR_RIM_SCALE is the rim crest (1900 m).
  function craterRingPoint(g, bearing, scale) {
    var b = Number(bearing) * Math.PI / 180, s = scale == null ? 1 : scale;
    return [g.cx + g.rx * s * Math.sin(b), g.cy - g.ry * s * Math.cos(b)];
  }
  function craterGatePoint(g, bearing) { return craterRingPoint(g, bearing, 1); }
  // Street grid on the crater map: rect [xL, yT, xR, yB], cols = vertical street lines
  // [x at yT, x at yB], rows = horizontal street lines [y at xL, y at xR], in image pixels.
  // Fractional line indexes interpolate between lines.
  function craterCol(grid, i) {
    var c = grid.cols, n = c.length - 1;
    var f = Math.max(0, Math.min(1, i / n)) * n, a = Math.floor(f), b = Math.min(n, a + 1), w = f - a;
    return [c[a][0] + (c[b][0] - c[a][0]) * w, c[a][1] + (c[b][1] - c[a][1]) * w];
  }
  function craterRow(grid, j) {
    var r = grid.rows, n = r.length - 1;
    var f = Math.max(0, Math.min(1, j / n)) * n, a = Math.floor(f), b = Math.min(n, a + 1), w = f - a;
    return [r[a][0] + (r[b][0] - r[a][0]) * w, r[a][1] + (r[b][1] - r[a][1]) * w];
  }
  function craterGridPoint(g, i, j) {
    if (!g.grid) return [g.cx, g.cy];
    var grid = g.grid, xL = grid.rect[0], yT = grid.rect[1], xR = grid.rect[2], yB = grid.rect[3];
    var c = craterCol(grid, i), r = craterRow(grid, j);
    var A = c[1] - c[0], B = -(xR - xL), C = yB - yT, D = -(r[1] - r[0]);
    var r1 = xL - c[0], r2 = r[0] - yT, det = A * D - B * C;
    if (Math.abs(det) < 0.0001) return [c[0], r[0]];
    var t = (r1 * D - B * r2) / det;
    return [c[0] + A * t, yT + C * t];
  }
  function craterCorridorX(g) {
    if (!g.grid) return g.cx;
    return craterCol(g.grid, (g.grid.cols.length - 1) / 2)[0];
  }
  // Grid point for design metres from the crater centre (x east, z north). The design grid
  // spans +-845 m across and +-780 m in z; the map grid may have fewer, wider blocks (Crater Bay).
  function craterMetres(g, mx, mz) {
    if (!g.grid) return [g.cx, g.cy];
    var xOut = CR_GRID_SP * 0.5 + (CR_NS - 1) * CR_GRID_SP, zOut = CR_EW * CR_GRID_SP;
    var ni = (g.grid.cols.length - 1) / (CR_NS * 2 - 1), nj = (g.grid.rows.length - 1) / (CR_EW * 2);
    return craterGridPoint(g, ((mx + xOut) / CR_GRID_SP) * ni, ((zOut - mz) / CR_GRID_SP) * nj);
  }

  function buildCraters() {
    if (!CRATERS || !craterMapEl || craterView) return;
    var W = Number(CRATERS.w) || 1280, H = Number(CRATERS.h) || 674;
    var svg = svgEl("svg", {
      viewBox: "0 0 " + W + " " + H, preserveAspectRatio: "xMidYMid meet",
      class: "sat-crater__svg", role: "img",
      "aria-label": "Triple Crater Archipelago map",
    });
    svg.appendChild(svgEl("image", { href: CRATERS.src, x: "0", y: "0", width: String(W), height: String(H), preserveAspectRatio: "none", class: "sat-crater__img" }));
    var defsG = svgEl("defs", {});
    svg.appendChild(defsG);
    var linkG = svgEl("g", { class: "sat-crater__links" });
    (CRATERS.links || []).forEach(function (l) {
      var a = craterById(l.from), b = craterById(l.to);
      if (!a || !b) return;
      var pa = craterGatePoint(craterGeom(a), l.fromGate), pb = craterGatePoint(craterGeom(b), l.toGate);
      var dx = pb[0] - pa[0], dy = pb[1] - pa[1];
      var len = Math.sqrt(dx * dx + dy * dy) || 1;
      var bend = Number(l.bend) || 0;
      var cx = (pa[0] + pb[0]) / 2 + (-dy / len) * bend, cy = (pa[1] + pb[1]) / 2 + (dx / len) * bend;
      var d = "M" + pa[0].toFixed(1) + " " + pa[1].toFixed(1) + " Q" + cx.toFixed(1) + " " + cy.toFixed(1) + " " + pb[0].toFixed(1) + " " + pb[1].toFixed(1);
      linkG.appendChild(svgEl("path", { d: d, class: "sat-crater-link-halo" }));
      linkG.appendChild(svgEl("path", { d: d, class: "sat-crater-link" }));
      if (l.label) {
        var lt = svgEl("text", { x: ((pa[0] + pb[0]) / 2 + (-dy / len) * bend * 0.5).toFixed(1), y: ((pa[1] + pb[1]) / 2 + (dx / len) * bend * 0.5 + 4).toFixed(1), class: "sat-crater-link-label" });
        lt.textContent = l.label;
        linkG.appendChild(lt);
      }
    });
    svg.appendChild(linkG);
    var citiesG = svgEl("g", { class: "sat-crater__cities" });
    var labelG = svgEl("g", { class: "sat-crater__labels" });
    CRATERS.cities.forEach(function (c) {
      var g = craterGeom(c);
      var grp = svgEl("g", { class: "sat-crater-city", "data-city": c.id });
      grp.appendChild(svgEl("ellipse", { cx: g.cx, cy: g.cy, rx: (g.rx * CR_RIM_SCALE).toFixed(1), ry: (g.ry * CR_RIM_SCALE).toFixed(1), class: "sat-crater-rim" }));
      grp.appendChild(svgEl("ellipse", { cx: g.cx, cy: g.cy, rx: g.rx, ry: g.ry, class: "sat-crater-ring-case" }));
      grp.appendChild(svgEl("ellipse", { cx: g.cx, cy: g.cy, rx: g.rx, ry: g.ry, class: "sat-crater-ring" }));
      grp.appendChild(svgEl("ellipse", { cx: g.cx, cy: g.cy, rx: (g.rx * 0.965).toFixed(1), ry: (g.ry * 0.965).toFixed(1), class: "sat-crater-ring" }));
      var gridG = svgEl("g", { class: "sat-crater-grid" });
      var corrX = craterCorridorX(g);
      // The street grid is clipped to the inner ring, so no street line spills over the ring or the rim.
      var clipId = "sat-crater-clip-" + c.id;
      defsG.appendChild(svgEl("clipPath", { id: clipId })).appendChild(svgEl("ellipse", { cx: g.cx, cy: g.cy, rx: (g.rx * 0.96).toFixed(1), ry: (g.ry * 0.96).toFixed(1) }));
      gridG.setAttribute("clip-path", "url(#" + clipId + ")");
      if (g.grid) {
        var gr = g.grid, xL = gr.rect[0], yT = gr.rect[1], xR = gr.rect[2], yB = gr.rect[3];
        gr.cols.forEach(function (c) {
          gridG.appendChild(svgEl("line", { x1: c[0].toFixed(1), y1: yT.toFixed(1), x2: c[1].toFixed(1), y2: yB.toFixed(1), class: "sat-crater-street" }));
        });
        gr.rows.forEach(function (r) {
          function rowY(x) { return r[0] + (r[1] - r[0]) * (x - xL) / (xR - xL); }
          // E-W streets stop at the interstate corridor (about +-20 m on the grid).
          gridG.appendChild(svgEl("line", { x1: xL.toFixed(1), y1: rowY(xL).toFixed(1), x2: (corrX - 3.5).toFixed(1), y2: rowY(corrX - 3.5).toFixed(1), class: "sat-crater-street" }));
          gridG.appendChild(svgEl("line", { x1: (corrX + 3.5).toFixed(1), y1: rowY(corrX + 3.5).toFixed(1), x2: xR.toFixed(1), y2: rowY(xR).toFixed(1), class: "sat-crater-street" }));
        });
      }
      grp.appendChild(gridG);
      var rimN = craterRingPoint(g, 0, CR_RIM_SCALE), rimS = craterRingPoint(g, 180, CR_RIM_SCALE);
      grp.appendChild(svgEl("line", { x1: corrX.toFixed(1), y1: rimN[1].toFixed(1), x2: corrX.toFixed(1), y2: rimS[1].toFixed(1), class: "sat-crater-corridor" }));
      var xOut = CR_GRID_SP * 0.5 + (CR_NS - 1) * CR_GRID_SP;
      var zOut = CR_EW * CR_GRID_SP;
      CR_RADIAL.forEach(function (gi) {
        var b = CR_GATES[gi] * Math.PI / 180;
        var ux = Math.sin(b), uz = Math.cos(b);
        var reach = gi === 2 || gi === 6 ? xOut : Math.min(xOut / Math.abs(ux), zOut / Math.abs(uz));
        var e1 = craterRingPoint(g, CR_GATES[gi], 1);
        var e2 = craterMetres(g, ux * reach, uz * reach);
        grp.appendChild(svgEl("line", { x1: e1[0].toFixed(1), y1: e1[1].toFixed(1), x2: e2[0].toFixed(1), y2: e2[1].toFixed(1), class: "sat-crater-radial" }));
      });
      CR_GATES.forEach(function (deg, gi) {
        var gp = craterRingPoint(g, deg, 1);
        var gx = gp[0], gy = gp[1];
        var i2 = gi === 0 || gi === 4;
        var gate = svgEl("g", { class: "sat-crater-gate" + (i2 ? " sat-crater-gate--i2" : "") });
        gate.appendChild(svgEl("circle", { cx: gx.toFixed(1), cy: gy.toFixed(1), r: "6.5", class: "sat-crater-gate__ring" }));
        gate.appendChild(svgEl("circle", { cx: gx.toFixed(1), cy: gy.toFixed(1), r: "3", class: "sat-crater-gate__dot" }));
        var tip = svgEl("title", {});
        tip.textContent = c.name + " · " + CR_GATE_NAMES[gi] + " · ring exit " + (gi + 1) + " of 8 · " + (i2 ? "Interstate 2 corridor" : "radial avenue to the street grid");
        gate.appendChild(tip);
        grp.appendChild(gate);
      });
      citiesG.appendChild(grp);
      var hubPx = c.crook
        ? [corrX, g.cy + (Number(c.crook) / CR_RING) * g.ry]
        : craterGridPoint(g, g.grid ? (g.grid.cols.length - 1) / 2 : 0, g.grid ? (g.grid.rows.length - 1) / 2 : 0);
      var lab = svgEl("g", { class: "sat-crater-label", "data-city": c.id, tabindex: "0", role: "button", "aria-label": c.name + " · zoom in" });
      lab.appendChild(svgEl("circle", { cx: hubPx[0].toFixed(1), cy: hubPx[1].toFixed(1), r: "11", class: "sat-crater-label__dot" }));
      var nm = svgEl("text", { x: hubPx[0].toFixed(1), y: (hubPx[1] - 30).toFixed(1), "text-anchor": "middle", class: "sat-crater-label__name" });
      nm.textContent = c.name;
      lab.appendChild(nm);
      var sub = svgEl("text", { x: hubPx[0].toFixed(1), y: (hubPx[1] - 19).toFixed(1), "text-anchor": "middle", class: "sat-crater-label__sub" });
      sub.textContent = c.hubName + " · 8 ring exits";
      lab.appendChild(sub);
      lab.addEventListener("click", function (ev) { ev.stopPropagation(); focusCrater(c.id); });
      lab.addEventListener("keydown", function (ev) { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); focusCrater(c.id); } });
      labelG.appendChild(lab);
    });
    svg.appendChild(citiesG);
    svg.appendChild(labelG);
    craterMapEl.textContent = "";
    craterMapEl.appendChild(svg);
    if (craterTabsEl) {
      craterTabsEl.textContent = "";
      var ov = htmlEl("button", "wpanel__btn", "Overview");
      ov.type = "button";
      ov.dataset.craterTab = "";
      ov.addEventListener("click", function () { focusCrater(null); });
      craterTabsEl.appendChild(ov);
      CRATERS.cities.forEach(function (c) {
        var b = htmlEl("button", "wpanel__btn", c.name);
        b.type = "button";
        b.dataset.craterTab = c.id;
        b.addEventListener("click", function () { focusCrater(c.id); });
        craterTabsEl.appendChild(b);
      });
    }
    craterView = { W: W, H: H, svg: svg };
  }

  function focusCrater(cityId) {
    if (!craterView) return;
    var c = cityId ? craterById(cityId) : null;
    activeCrater = c ? c.id : null;
    var box = c && Array.isArray(c.box) && c.box.length >= 4 ? c.box.map(Number) : [0, 0, craterView.W, craterView.H];
    craterView.svg.setAttribute("viewBox", box.join(" "));
    craterView.svg.classList.toggle("is-zoom", !!c);
    if (craterTitleEl) craterTitleEl.textContent = c ? (c.name + " · " + c.hubName) : "Triple Crater Archipelago";
    if (craterViewEl) craterViewEl.textContent = c ? ("Zoomed in · " + (c.tagline ? c.tagline + " · " : "") + "street grid · " + c.stats) : "Overview · 3 crater cities · 8 ring exits each";
    if (craterTabsEl) {
      Array.prototype.forEach.call(craterTabsEl.querySelectorAll("[data-crater-tab]"), function (b) {
        var on = b.dataset.craterTab === (c ? c.id : "");
        b.setAttribute("aria-pressed", on ? "true" : "false");
      });
    }
    if (craterOpenBtn) {
      craterOpenBtn.disabled = !c;
      craterOpenBtn.textContent = c ? ("Open " + c.name + " local hub") : "Open local hub";
    }
  }

  function openCraters() {
    if (!CRATERS || !cratersEl) return;
    if (activeLocal) closeLocal();
    buildCraters();
    cratersEl.hidden = false;
    cratersEl.classList.add("is-open");
    focusCrater(activeCrater);
    sayView("Triple Crater Archipelago");
  }

  function closeCraters() {
    if (!cratersEl) return;
    cratersEl.hidden = true;
    cratersEl.classList.remove("is-open");
    sayView("SubLayr map");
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
        if (activeLocal) closeLocal();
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
    var nodesBtn = document.querySelector("[data-sat-nodes]");
    function setNodes(on) {
      if (satEl) satEl.classList.toggle("sat--nonodes", !on);
      if (nodesBtn) {
        nodesBtn.setAttribute("aria-pressed", on ? "true" : "false");
        nodesBtn.textContent = on ? "Nodes on" : "Nodes off";
      }
    }
    if (nodesBtn) {
      setNodes(true);
      nodesBtn.addEventListener("click", function () {
        setNodes(satEl ? satEl.classList.contains("sat--nonodes") : true);
      });
    }
    if (localCloseBtn) {
      localCloseBtn.addEventListener("click", function () { closeLocal(); });
    }
    var cratersBtn = document.querySelector("[data-sat-craters-btn]");
    function setCratersLabel(on) {
      if (!cratersBtn) return;
      cratersBtn.setAttribute("aria-pressed", on ? "true" : "false");
      cratersBtn.textContent = on ? "Back to SubLayr map" : "Triple Craters";
    }
    if (cratersBtn) {
      cratersBtn.addEventListener("click", function () {
        if (cratersEl && !cratersEl.hidden) { closeCraters(); setCratersLabel(false); }
        else { openCraters(); setCratersLabel(true); }
      });
      setCratersLabel(false);
    }
    if (craterCloseBtn) {
      craterCloseBtn.addEventListener("click", function () {
        closeCraters();
        setCratersLabel(false);
      });
    }
    if (craterOpenBtn) {
      craterOpenBtn.addEventListener("click", function () {
        var c = activeCrater ? craterById(activeCrater) : null;
        var hub = c ? byId[c.hubId] : null;
        if (!hub || !hub.localHub) return;
        closeCraters();
        setCratersLabel(false);
        openLocal(hub, null);
      });
    }
    document.addEventListener("keydown", function (ev) {
      if (ev.key !== "Escape" && ev.key !== "Esc") return;
      if (activeLocal) closeLocal();
      else if (cratersEl && !cratersEl.hidden) { closeCraters(); setCratersLabel(false); }
      else if (isFull) setFull(false);
    });

    stage.addEventListener("wheel", function (ev) {
      if (ev.target.closest && ev.target.closest(".sat-local")) return;
      ev.preventDefault();
      var r = stage.getBoundingClientRect();
      var fx = clamp((ev.clientX - r.left) / r.width, 0, 1);
      var fy = clamp((ev.clientY - r.top) / r.height, 0, 1);
      zoomBy(ev.deltaY < 0 ? 0.86 : 1.16, fx, fy);
    }, { passive: false });

    stage.addEventListener("pointerdown", function (ev) {
      if (ev.button !== 0 || (ev.target.closest && ev.target.closest(".sat-local")) || ev.target.closest(".sat__hub") || ev.target.closest("button")) return;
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
