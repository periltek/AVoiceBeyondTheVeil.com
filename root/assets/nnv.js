// The network node viewer (NNV).
// Draws the static world over the Kessler County satellite map.
// The map crop, nodes, stitches and placeholder trackers come from
// assets/nnv-data.js. When a node is picked, the view pulls back from a
// square crop around that node to the full county view. Nothing is sent.

(function () {
  var panel = document.querySelector('[data-panel="nnv"]');
  var DATA = window.NNV;
  if (!panel || !DATA || !Array.isArray(DATA.nodes) || !DATA.nodes.length) return;

  var mapEl = panel.querySelector("[data-nnv-map]");
  var detailEl = panel.querySelector("[data-nnv-detail]");
  var countEl = panel.querySelector("[data-nnv-count]");
  var placeEl = panel.querySelector("[data-nnv-place]");
  if (!mapEl || !detailEl) return;

  var NS = "http://www.w3.org/2000/svg";
  var nodes = DATA.nodes;
  var links = Array.isArray(DATA.links) ? DATA.links : [];
  var GRID_H = 68;
  var MAP = DATA.map || {};
  var SRC = MAP.src || "./assets/img/world-map.jpg";
  var MAP_W = Number(MAP.w) || 1248;
  var MAP_H = Number(MAP.h) || 832;
  var region = Array.isArray(MAP.region) && MAP.region.length >= 3
    ? MAP.region.map(Number)
    : [820, 400, 170, 115.6];
  if (region.length < 4 || !region[3]) region[3] = region[2] * GRID_H / 100;
  var byId = {};
  nodes.forEach(function (n) {
    n.mx = region[0] + (Number(n.x) || 0) / 100 * region[2];
    n.my = region[1] + (Number(n.y) || 0) / GRID_H * region[3];
    byId[n.id] = n;
  });
  var selected = DATA.start && byId[DATA.start] ? DATA.start : nodes[0].id;
  var still = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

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

  function linkPath(a, b, bend) {
    if (!bend) return "M" + a.mx + " " + a.my + " L" + b.mx + " " + b.my;
    var mx = (a.mx + b.mx) / 2;
    var my = (a.my + b.my) / 2;
    var dx = b.mx - a.mx;
    var dy = b.my - a.my;
    var len = Math.sqrt(dx * dx + dy * dy) || 1;
    var cx = mx + (-dy / len) * bend * 2;
    var cy = my + (dx / len) * bend * 2;
    return "M" + a.mx + " " + a.my + " Q" + cx.toFixed(2) + " " + cy.toFixed(2) + " " + b.mx + " " + b.my;
  }

  function viewText(vb) {
    return vb.map(function (n) { return n.toFixed(2); }).join(" ");
  }

  // ------------------------------------------------------------------ map
  var svg = svgEl("svg", {
    viewBox: viewText(region),
    preserveAspectRatio: "xMidYMid slice",
    class: "nnv__svg",
    role: "group",
    "aria-label": "Satellite map of the static networks in Kessler County",
  });

  svg.appendChild(svgEl("image", {
    href: SRC,
    x: "0", y: "0", width: String(MAP_W), height: String(MAP_H),
    preserveAspectRatio: "none",
    class: "nnv__satimg",
  }));

  var linkEls = {};
  var nodeEls = {};

  links.forEach(function (l) {
    if (l.to === "*" || !byId[l.from] || !byId[l.to]) return;
    var a = byId[l.from];
    var b = byId[l.to];
    var path = svgEl("path", {
      d: linkPath(a, b, Number(l.bend) || 0),
      class: "nnv-link",
      "data-link": l.id,
    });
    linkEls[l.id] = path;
    svg.appendChild(path);
  });

  // Same node look as the Satellite local hubs: a small dot with a bigger
  // invisible hit circle for touch, and labels that sit outward from the
  // view centre so they spread around the map and keep a set font size.
  var nodeR = region[2] * 0.013;
  var hitR = nodeR * 2.8;
  var fontSize = region[2] * 0.023;
  var midX = region[0] + region[2] * 0.5;
  var midY = region[1] + region[3] * 0.5;
  var labelGap = nodeR * 1.55;
  var minLabelY = region[1] + fontSize + 0.8;
  var maxLabelY = region[1] + region[3] - 1.2;
  nodes.forEach(function (n) {
    var g = svgEl("g", {
      class: "nnv-node",
      "data-node": n.id,
      role: "button",
      tabindex: "0",
      "aria-label": n.name + ". " + (n.place ? n.place + ". " : "") + (n.job || ""),
    });
    g.appendChild(svgEl("circle", { cx: n.mx, cy: n.my, r: hitR.toFixed(2), class: "nnv-node__hit" }));
    g.appendChild(svgEl("circle", { cx: n.mx, cy: n.my, r: nodeR.toFixed(2), class: "nnv-node__dot" }));
    var dx = n.mx - midX;
    var dy = n.my - midY;
    var len = Math.sqrt(dx * dx + dy * dy) || 1;
    var ux = dx / len;
    var uy = dy / len;
    var anchor = ux > 0.35 ? "start" : (ux < -0.35 ? "end" : "middle");
    var tx = n.mx + ux * labelGap;
    var ty = n.my + (uy > 0 ? labelGap + fontSize * 0.72 : -labelGap + fontSize * 0.08);
    if (ty > maxLabelY) ty = n.my - labelGap + fontSize * 0.08;
    if (ty < minLabelY) ty = n.my + labelGap + fontSize * 0.72;
    if (tx < region[0] + 1.5) { tx = n.mx + 1.5; anchor = "start"; }
    if (tx > region[0] + region[2] - 1.5) { tx = n.mx - 1.5; anchor = "end"; }
    var label = svgEl("text", {
      x: tx.toFixed(2), y: ty.toFixed(2), "text-anchor": anchor, "font-size": fontSize.toFixed(2),
    });
    label.textContent = n.short || n.name;
    g.appendChild(label);
    g.addEventListener("click", function () {
      select(n.id, true);
    });
    g.addEventListener("keydown", function (ev) {
      if (ev.key !== "Enter" && ev.key !== " ") return;
      ev.preventDefault();
      select(n.id, true);
    });
    nodeEls[n.id] = g;
    svg.appendChild(g);
  });

  var stage = htmlEl("div", "nnv__stage");
  stage.appendChild(svg);

  // Placeholder trackers. They show the planned tracker states: idle, moving
  // and offline. They stay as placeholders until the story characters exist.
  var trackerList = Array.isArray(DATA.trackers) ? DATA.trackers : [];
  if (trackerList.length) {
    var trackWrap = htmlEl("div", "nnv__trackers");
    trackWrap.setAttribute("aria-hidden", "true");
    trackerList.forEach(function (tr) {
      var el = htmlEl("span", "nnv__track");
      el.dataset.status = tr.status || "idle";
      el.style.left = (Number(tr.x) || 0) + "%";
      el.style.top = ((Number(tr.y) || 0) / GRID_H * 100) + "%";
      if (tr.dx || tr.dy) {
        el.style.setProperty("--dx", (Number(tr.dx) || 0) + "px");
        el.style.setProperty("--dy", (Number(tr.dy) || 0) + "px");
      }
      el.title = "Tracker " + tr.id + " · " + tr.status + " (placeholder)";
      el.appendChild(htmlEl("i", "nnv__dot"));
      el.appendChild(htmlEl("em", "nnv__tlabel", tr.id + " " + tr.status));
      trackWrap.appendChild(el);
    });
    stage.appendChild(trackWrap);
  }

  mapEl.textContent = "";
  mapEl.appendChild(stage);

  if (countEl) {
    countEl.textContent =
      nodes.length + " nodes \u00b7 " + links.length + " stitches" +
      (trackerList.length ? " \u00b7 " + trackerList.length + " placeholder trackers" : "") +
      (DATA.version ? " \u00b7 " + DATA.version : "");
  }
  if (placeEl) placeEl.textContent = MAP.place || "";

  // ------------------------------------------------------------ satellite zoom
  var zoomFrame = 0;

  function zoomTo(n) {
    if (still || !window.requestAnimationFrame) {
      svg.setAttribute("viewBox", viewText(region));
      return;
    }
    if (zoomFrame) cancelAnimationFrame(zoomFrame);
    var side = region[2] * 0.34;
    var from = [
      Math.max(0, Math.min(n.mx - side / 2, MAP_W - side)),
      Math.max(0, Math.min(n.my - side / 2, MAP_H - side)),
      side, side,
    ];
    var dur = 620;
    var start = 0;
    stage.classList.add("is-zooming");
    svg.setAttribute("viewBox", viewText(from));
    function step(now) {
      if (!start) start = now;
      var p = Math.min(1, (now - start) / dur);
      var e = 1 - Math.pow(1 - p, 3);
      var vb = from.map(function (v, i) { return v + (region[i] - v) * e; });
      svg.setAttribute("viewBox", viewText(vb));
      if (p < 1) {
        zoomFrame = requestAnimationFrame(step);
      } else {
        zoomFrame = 0;
        svg.setAttribute("viewBox", viewText(region));
        stage.classList.remove("is-zooming");
      }
    }
    zoomFrame = requestAnimationFrame(step);
  }

  // --------------------------------------------------------------- detail
  function seenTag(seen) {
    var tag = htmlEl("span", "tag" + (seen === "The ends disagree" ? " tag--alert" : " tag--muted"), seen || "");
    return tag;
  }

  function stitchHead(l) {
    var a = byId[l.from];
    var b = byId[l.to];
    var from = a ? a.short || a.name : l.from;
    var to = b ? b.short || b.name : "Every network";
    return "#" + l.id + " " + from + " \u2192 " + to;
  }

  function select(id, zoom) {
    if (!byId[id]) return;
    selected = id;
    var node = byId[id];
    if (zoom) zoomTo(node);

    // Which links and nodes carry the light.
    var lit = {};
    var near = {};
    links.forEach(function (l) {
      if (l.from === id || l.to === id) {
        lit[l.id] = true;
        if (l.to !== "*") {
          near[l.to] = true;
          near[l.from] = true;
        }
      }
    });
    delete near[id];

    links.forEach(function (l) {
      if (!linkEls[l.id]) return;
      linkEls[l.id].classList.toggle("is-lit", !!lit[l.id]);
      linkEls[l.id].classList.toggle("is-dim", !lit[l.id]);
    });
    nodes.forEach(function (n) {
      var g = nodeEls[n.id];
      g.classList.toggle("is-on", n.id === id);
      g.classList.toggle("is-near", !!near[n.id]);
      g.classList.toggle("is-far", n.id !== id && !near[n.id]);
      g.setAttribute("aria-pressed", n.id === id ? "true" : "false");
    });

    // The detail pane.
    detailEl.textContent = "";
    detailEl.appendChild(htmlEl("h3", "nnv__name", node.name));
    if (node.kind) detailEl.appendChild(htmlEl("p", "nnv__kind", node.kind));

    var meta = htmlEl("dl", "nnv__meta");
    [
      ["Place", node.place],
      ["Job", node.job],
      ["Holds", node.holds],
      ["Wrong fact", node.wrong],
    ].forEach(function (row) {
      if (!row[1]) return;
      meta.appendChild(htmlEl("dt", "", row[0]));
      meta.appendChild(htmlEl("dd", "", row[1]));
    });
    detailEl.appendChild(meta);

    var mine = links.filter(function (l) {
      return l.from === id || l.to === id;
    });
    detailEl.appendChild(htmlEl("h4", "nnv__h", "Stitches (" + mine.length + ")"));

    var list = htmlEl("ul", "nnv__links");
    mine.forEach(function (l) {
      var otherId = l.from === id ? l.to : l.from;
      var other = otherId === "*" ? null : byId[otherId];
      var li = htmlEl("li");
      var row;

      if (other) {
        row = htmlEl("button", "nnv__link");
        row.type = "button";
        row.setAttribute("title", "Go to " + other.name);
        row.addEventListener("click", function () {
          select(other.id, true);
        });
      } else {
        row = htmlEl("div", "nnv__link nnv__link--flat");
      }

      row.appendChild(htmlEl("span", "nnv__stitch", stitchHead(l)));
      row.appendChild(htmlEl("span", "nnv__fact", l.carries));
      if (l.seen) row.appendChild(seenTag(l.seen));
      li.appendChild(row);
      list.appendChild(li);
    });
    detailEl.appendChild(list);
    detailEl.scrollTop = 0;
  }

  select(selected, false);
})();
