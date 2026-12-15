// The network node viewer (NNV).
// Draws the static world from assets/nnv-data.js.
// Add a node there, or a stitch, and the map follows. Nothing is sent.

(function () {
  var panel = document.querySelector('[data-panel="nnv"]');
  var DATA = window.NNV;
  if (!panel || !DATA || !Array.isArray(DATA.nodes) || !DATA.nodes.length) return;

  var mapEl = panel.querySelector("[data-nnv-map]");
  var detailEl = panel.querySelector("[data-nnv-detail]");
  var countEl = panel.querySelector("[data-nnv-count]");
  if (!mapEl || !detailEl) return;

  var NS = "http://www.w3.org/2000/svg";
  var nodes = DATA.nodes;
  var links = Array.isArray(DATA.links) ? DATA.links : [];
  var view = Array.isArray(DATA.view) ? DATA.view : [0, 0, 100, 68];
  var byId = {};
  nodes.forEach(function (n) {
    byId[n.id] = n;
  });
  var selected = DATA.start && byId[DATA.start] ? DATA.start : nodes[0].id;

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
    if (!bend) return "M" + a.x + " " + a.y + " L" + b.x + " " + b.y;
    var mx = (a.x + b.x) / 2;
    var my = (a.y + b.y) / 2;
    var dx = b.x - a.x;
    var dy = b.y - a.y;
    var len = Math.sqrt(dx * dx + dy * dy) || 1;
    var cx = mx + (-dy / len) * bend * 2;
    var cy = my + (dx / len) * bend * 2;
    return "M" + a.x + " " + a.y + " Q" + cx.toFixed(2) + " " + cy.toFixed(2) + " " + b.x + " " + b.y;
  }

  // ------------------------------------------------------------------ map
  var svg = svgEl("svg", {
    viewBox: view.join(" "),
    class: "nnv__svg",
    role: "group",
    "aria-label": "Map of the static networks",
  });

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

  nodes.forEach(function (n) {
    var g = svgEl("g", {
      class: "nnv-node",
      "data-node": n.id,
      role: "button",
      tabindex: "0",
      "aria-label": n.name + ". " + (n.job || ""),
    });
    g.appendChild(svgEl("circle", { cx: n.x, cy: n.y, r: 3.4 }));
    var label = svgEl("text", { x: n.x, y: n.y + 6.5, "text-anchor": "middle" });
    label.textContent = n.short || n.name;
    g.appendChild(label);
    g.addEventListener("click", function () {
      select(n.id);
    });
    g.addEventListener("keydown", function (ev) {
      if (ev.key !== "Enter" && ev.key !== " ") return;
      ev.preventDefault();
      select(n.id);
    });
    nodeEls[n.id] = g;
    svg.appendChild(g);
  });

  mapEl.textContent = "";
  mapEl.appendChild(svg);

  if (countEl) {
    countEl.textContent =
      nodes.length + " nodes \u00b7 " + links.length + " stitches" + (DATA.version ? " \u00b7 " + DATA.version : "");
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

  function select(id) {
    if (!byId[id]) return;
    selected = id;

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
    var node = byId[id];
    detailEl.textContent = "";
    detailEl.appendChild(htmlEl("h3", "nnv__name", node.name));
    if (node.kind) detailEl.appendChild(htmlEl("p", "nnv__kind", node.kind));

    var meta = htmlEl("dl", "nnv__meta");
    [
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
          select(other.id);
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

  select(selected);
})();
