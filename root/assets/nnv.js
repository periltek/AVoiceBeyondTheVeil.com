// The network node viewer (NNV).
// Cycles the SubLayr hubs that carry a local network. The hubs, their nodes
// and their stitches come from window.SAT in assets/sat-data.js, the same
// canon data the Satellite tool uses. The three crater cities draw on the
// crater map (localHub.image and localHub.imageBox); the other hubs
// draw on their crop of the world map (localHub.region). Prev hub and Next
// hub move along the list. Drag on the map to pan the view; the view can reach
// the whole image, so the land around a hub or crater city is visible. When a
// node is picked, the view pulls back from a square crop around that node to
// the current hub view. Nothing is sent.

(function () {
  var panel = document.querySelector('[data-panel="nnv"]');
  var SAT = window.SAT;
  if (!panel || !SAT || !Array.isArray(SAT.hubs)) return;

  var hubs = SAT.hubs.filter(function (h) {
    return h && h.localHub && Array.isArray(h.localHub.nodes) && h.localHub.nodes.length;
  });
  if (!hubs.length) return;

  var mapEl = panel.querySelector("[data-nnv-map]");
  var detailEl = panel.querySelector("[data-nnv-detail]");
  var countEl = panel.querySelector("[data-nnv-count]");
  var placeEl = panel.querySelector("[data-nnv-place]");
  var hubEl = panel.querySelector("[data-nnv-hub]");
  var prevBtn = panel.querySelector("[data-nnv-prev]");
  var nextBtn = panel.querySelector("[data-nnv-next]");
  if (!mapEl || !detailEl) return;

  var NS = "http://www.w3.org/2000/svg";
  var GRID_H = 68;
  var MAP = SAT.map || {};
  var SRC = MAP.src || "./assets/img/world-map.jpg";
  var MAP_W = Number(MAP.w) || 1248;
  var MAP_H = Number(MAP.h) || 832;
  var CR = SAT.craters || {};
  var CR_W = Number(CR.w) || 1280;
  var CR_H = Number(CR.h) || 674;
  var still = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  var hubIndex = 0;
  for (var i = 0; i < hubs.length; i++) {
    if (hubs[i].id === SAT.start) { hubIndex = i; break; }
  }

  // Current hub state, rebuilt on every cycle.
  var hub = null;
  var nodes = [];
  var links = [];
  var byId = {};
  var region = [0, 0, 176, 117.3];
  var imgW = MAP_W;
  var imgH = MAP_H;
  var selected = null;
  var svg = null;
  var stage = null;
  var nodeEls = {};
  var linkEls = {};
  var zoomFrame = 0;
  var view = null;
  var viewPad = 1.18;
  var stageAspect = 100 / 68;
  var dragState = null;
  var dragMoved = false;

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
  function buildHub() {
    if (zoomFrame) { cancelAnimationFrame(zoomFrame); zoomFrame = 0; }
    hub = hubs[hubIndex];
    var lh = hub.localHub;
    var hasImg = !!(lh.image && Array.isArray(lh.imageBox) && lh.imageBox.length >= 4);
    var reg = (hasImg ? lh.imageBox : (lh.region || [0, 0, 176, 117.3])).map(Number);
    if (reg.length < 4 || !(reg[2] > 0) || !(reg[3] > 0)) reg = [0, 0, 176, 117.3];
    region = reg;
    imgW = hasImg ? CR_W : MAP_W;
    imgH = hasImg ? CR_H : MAP_H;

    // Initial view: the hub crop plus a margin, fitted to the stage aspect so labels near
    // the crop edge are not cut. A drag can pan this view across the whole image.
    var vw = Math.min(imgW, region[2] * viewPad);
    var vh = Math.min(imgH, region[3] * viewPad);
    if (vw / vh < stageAspect) vw = Math.min(imgW, vh * stageAspect);
    if (vw / vh > stageAspect) vh = Math.min(imgH, vw / stageAspect);
    if (vw / vh > stageAspect) vw = vh * stageAspect;
    var vcx = region[0] + region[2] * 0.5;
    var vcy = region[1] + region[3] * 0.5;
    view = [
      Math.max(0, Math.min(vcx - vw * 0.5, imgW - vw)),
      Math.max(0, Math.min(vcy - vh * 0.5, imgH - vh)),
      vw, vh,
    ];

    byId = {};
    nodes = [];
    lh.nodes.forEach(function (raw) {
      if (!raw || !raw.id) return;
      var n = {
        id: raw.id, name: raw.name || raw.id, short: raw.short || raw.name || raw.id,
        kind: raw.kind || "", place: raw.place || "", job: raw.job || "",
        holds: raw.holds || "", wrong: raw.wrong || "",
      };
      n.mx = region[0] + (Number(raw.x) || 0) / 100 * region[2];
      n.my = region[1] + (Number(raw.y) || 0) / GRID_H * region[3];
      byId[n.id] = n;
      nodes.push(n);
    });
    links = Array.isArray(lh.links) ? lh.links : [];
    nodeEls = {};
    linkEls = {};

    svg = svgEl("svg", {
      viewBox: viewText(view),
      preserveAspectRatio: "xMidYMid slice",
      class: "nnv__svg",
      role: "group",
      "aria-label": "Local network map of " + hub.name,
    });

    if (hasImg) {
      svg.appendChild(svgEl("image", {
        href: lh.image,
        x: "0", y: "0", width: String(CR_W), height: String(CR_H),
        preserveAspectRatio: "none",
        class: "nnv__satimg nnv__satimg--crater",
      }));
    } else {
      svg.appendChild(svgEl("image", {
        href: SRC,
        x: "0", y: "0", width: String(MAP_W), height: String(MAP_H),
        preserveAspectRatio: "none",
        class: "nnv__satimg",
      }));
    }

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
    var minLabelY = view[1] + fontSize + 0.8;
    var maxLabelY = view[1] + view[3] - 1.2;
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
      if (tx < view[0] + 1.5) { tx = view[0] + 1.5; anchor = "start"; }
      if (tx > view[0] + view[2] - 1.5) { tx = view[0] + view[2] - 1.5; anchor = "end"; }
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

    stage = htmlEl("div", "nnv__stage");
    stage.appendChild(svg);
    mapEl.textContent = "";
    mapEl.appendChild(stage);
    attachDrag();

    selected = lh.start && byId[lh.start] ? lh.start : nodes[0].id;

    if (hubEl) hubEl.textContent = hub.name || hub.short || "";
    if (countEl) {
      countEl.textContent =
        "hub " + (hubIndex + 1) + " of " + hubs.length + " \u00b7 " +
        nodes.length + " nodes \u00b7 " + links.length + " stitches" +
        (SAT.version ? " \u00b7 " + SAT.version : "");
    }
    if (placeEl) placeEl.textContent = hub.place || MAP.place || "";
  }

  function cycle(step) {
    hubIndex = (hubIndex + step + hubs.length) % hubs.length;
    buildHub();
    select(selected, false);
  }

  if (prevBtn) prevBtn.addEventListener("click", function () { cycle(-1); });
  if (nextBtn) nextBtn.addEventListener("click", function () { cycle(1); });

  // --------------------------------------------------------------- drag pan
  function applyView() {
    if (svg && view) svg.setAttribute("viewBox", viewText(view));
  }

  function clampView() {
    if (!view) return;
    view[0] = Math.max(0, Math.min(view[0], imgW - view[2]));
    view[1] = Math.max(0, Math.min(view[1], imgH - view[3]));
  }

  function attachDrag() {
    if (!svg || !stage) return;
    svg.style.touchAction = "none";
    svg.addEventListener("pointerdown", function (ev) {
      if (ev.button !== undefined && ev.button !== 0) return;
      if (zoomFrame) {
        cancelAnimationFrame(zoomFrame);
        zoomFrame = 0;
        stage.classList.remove("is-zooming");
        applyView();
      }
      dragState = { id: ev.pointerId, x: ev.clientX, y: ev.clientY, vx: view[0], vy: view[1], captured: false };
      dragMoved = false;
    });
    svg.addEventListener("pointermove", function (ev) {
      if (!dragState || ev.pointerId !== dragState.id) return;
      var dx = ev.clientX - dragState.x;
      var dy = ev.clientY - dragState.y;
      if (!dragMoved && Math.sqrt(dx * dx + dy * dy) < 4) return;
      if (!dragMoved) {
        // Capture only once a drag starts, so a plain click still reaches the node under the pointer.
        dragState.captured = true;
        if (svg.setPointerCapture) { try { svg.setPointerCapture(ev.pointerId); } catch (e) {} }
      }
      dragMoved = true;
      stage.classList.add("is-dragging");
      var rect = svg.getBoundingClientRect();
      var scale = Math.max(rect.width / view[2], rect.height / view[3]) || 1;
      view[0] = dragState.vx - dx / scale;
      view[1] = dragState.vy - dy / scale;
      clampView();
      applyView();
    });
    function endDrag(ev) {
      if (!dragState || (ev && ev.pointerId !== undefined && ev.pointerId !== dragState.id)) return;
      if (dragState.captured && svg.releasePointerCapture) { try { svg.releasePointerCapture(dragState.id); } catch (e) {} }
      dragState = null;
      stage.classList.remove("is-dragging");
      setTimeout(function () { dragMoved = false; }, 0);
    }
    svg.addEventListener("pointerup", endDrag);
    svg.addEventListener("pointercancel", endDrag);
    svg.addEventListener("click", function (ev) {
      if (!dragMoved) return;
      ev.stopPropagation();
      ev.preventDefault();
    }, true);
  }

  // ------------------------------------------------------------ satellite zoom
  function zoomTo(n) {
    if (still || !window.requestAnimationFrame) {
      applyView();
      return;
    }
    if (zoomFrame) cancelAnimationFrame(zoomFrame);
    var side = region[2] * 0.34;
    var from = [
      Math.max(0, Math.min(n.mx - side / 2, imgW - side)),
      Math.max(0, Math.min(n.my - side / 2, imgH - side)),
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
      var vb = from.map(function (v, i) { return v + (view[i] - v) * e; });
      svg.setAttribute("viewBox", viewText(vb));
      if (p < 1) {
        zoomFrame = requestAnimationFrame(step);
      } else {
        zoomFrame = 0;
        applyView();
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
      ["Hub", hub.name],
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
      row.appendChild(htmlEl("span", "nnv__fact", l.carries || ""));
      if (l.seen) row.appendChild(seenTag(l.seen));
      li.appendChild(row);
      list.appendChild(li);
    });
    detailEl.appendChild(list);
    detailEl.scrollTop = 0;
  }

  buildHub();
  select(selected, false);
})();
