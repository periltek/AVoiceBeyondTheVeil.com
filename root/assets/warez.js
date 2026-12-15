// The Warez library page.
// Reads window.AVBV_WAREZ from assets/warez-data.js and draws the filterable
// list and the package detail panel. Every package has a planned download hook;
// set download on a package to open its secret in-game download page.
// Nothing here touches a real machine, and no file is sent anywhere.

(function () {
  var data = window.AVBV_WAREZ || { types: [], packages: [] };
  var list = document.querySelector("[data-warez-list]");
  if (!list) return;

  var search = document.querySelector("[data-warez-search]");
  var typePills = document.querySelector("[data-type-pills]");
  var countEl = document.querySelector("[data-warez-count]");
  var emptyEl = document.querySelector("[data-warez-empty]");
  var panel = document.querySelector('[data-panel="warez"]');
  var detail = panel ? panel.querySelector("[data-warez-detail]") : null;
  var bar = panel ? panel.querySelector("[data-warez-bar]") : null;

  var kindPills = document.querySelectorAll("[data-kind-filter]");
  var filter = { type: "all", kind: "all", q: "" };
  var current = null;
  var lastCard = null;

  function el(tag, cls, text) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  function typeById(id) {
    for (var i = 0; i < data.types.length; i++) if (data.types[i].id === id) return data.types[i];
    return null;
  }

  function pkgById(id) {
    for (var i = 0; i < data.packages.length; i++) if (data.packages[i].id === id) return data.packages[i];
    return null;
  }

  function haystack(p, t) {
    return [p.name, p.file, p.what, p.desc, p.kind, t ? t.name : ""].join(" ").toLowerCase();
  }

  function matches(p) {
    if (filter.type !== "all" && p.type !== filter.type) return false;
    if (filter.kind !== "all" && p.kind !== filter.kind) return false;
    if (!filter.q) return true;
    var t = typeById(p.type);
    return haystack(p, t).indexOf(filter.q) !== -1;
  }

  // ----------------------------------------------------------- filter pills
  function drawTypePills() {
    if (!typePills) return;
    typePills.textContent = "";
    var all = el("button", "warez-pill", "All types");
    all.type = "button";
    all.dataset.typeFilter = "all";
    all.setAttribute("aria-pressed", filter.type === "all" ? "true" : "false");
    typePills.appendChild(all);
    data.types.forEach(function (t) {
      var b = el("button", "warez-pill", t.code + " " + t.name);
      b.type = "button";
      b.dataset.typeFilter = t.id;
      b.setAttribute("aria-pressed", filter.type === t.id ? "true" : "false");
      typePills.appendChild(b);
    });
  }

  function drawKindPills() {
    Array.prototype.forEach.call(kindPills, function (b) {
      b.setAttribute("aria-pressed", b.dataset.kindFilter === filter.kind ? "true" : "false");
    });
  }

  // --------------------------------------------------------------- the list
  function card(p, t) {
    var b = el("button", "wcard");
    b.type = "button";
    b.dataset.pkg = p.id;
    b.id = "pkg-" + p.id;
    b.setAttribute("aria-label", "Read package details for " + p.name + ": " + p.what);

    var top = el("span", "wcard__top");
    top.appendChild(el("span", "wcard__name", p.name));
    var kind = el("span", "wcard__kind", p.kind);
    kind.dataset.kind = p.kind;
    top.appendChild(kind);
    b.appendChild(top);

    b.appendChild(el("span", "wcard__fn", p.what));

    var meta = el("span", "wcard__meta");
    meta.appendChild(el("span", "wcard__file", p.file));
    meta.appendChild(el("span", "", p.footprint));
    meta.appendChild(el("span", "", t ? t.code : p.type));
    b.appendChild(meta);

    b.addEventListener("click", function () {
      lastCard = b;
      openPkg(p.id, true);
    });
    return b;
  }

  function draw() {
    list.textContent = "";
    var shown = 0;
    var typesShown = 0;

    data.types.forEach(function (t) {
      var rows = data.packages.filter(function (p) { return p.type === t.id && matches(p); });
      if (!rows.length) return;
      typesShown += 1;
      shown += rows.length;

      var section = el("section", "warez-cat");
      section.id = "type-" + t.id;
      section.setAttribute("aria-labelledby", "type-title-" + t.id);

      var head = el("div", "warez-cat__head");
      var title = el("h2", "warez-cat__title");
      title.id = "type-title-" + t.id;
      title.appendChild(el("span", "", t.code));
      title.appendChild(document.createTextNode(t.name));
      head.appendChild(title);
      head.appendChild(el("span", "warez-cat__kind", rows.length + (rows.length === 1 ? " package" : " packages")));
      section.appendChild(head);
      section.appendChild(el("p", "warez-cat__what", t.what));

      var grid = el("div", "warez-grid");
      rows.forEach(function (p) { grid.appendChild(card(p, t)); });
      section.appendChild(grid);
      list.appendChild(section);
    });

    if (countEl) {
      countEl.textContent =
        shown + " of " + data.packages.length + " packages / " +
        typesShown + " of " + data.types.length + " types" +
        (filter.kind === "all" ? "" : " / " + filter.kind) +
        (filter.q ? ' / search "' + filter.q + '"' : "");
    }
    if (emptyEl) emptyEl.hidden = shown !== 0;
    drawKindPills();
  }

  if (search) {
    search.addEventListener("input", function () {
      filter.q = (search.value || "").trim().toLowerCase();
      draw();
    });
  }

  document.addEventListener("click", function (ev) {
    var pill = ev.target && ev.target.closest ? ev.target.closest("[data-type-filter]") : null;
    if (pill) {
      filter.type = pill.dataset.typeFilter;
      drawTypePills();
      draw();
      return;
    }
    var kind = ev.target && ev.target.closest ? ev.target.closest("[data-kind-filter]") : null;
    if (kind) {
      filter.kind = kind.dataset.kindFilter;
      draw();
    }
  });

  // ---------------------------------------------------------- detail panel
  function setUrl(id) {
    try {
      var url = new URL(location.href);
      if (id) url.searchParams.set("pkg", id);
      else url.searchParams.delete("pkg");
      history.replaceState(null, "", url.pathname + url.search + url.hash);
    } catch (e) {
      // History is blocked: the panel still opens.
    }
  }

  function openPkg(id, push) {
    var p = pkgById(id);
    if (!p || !panel || !detail) return;
    var t = typeById(p.type);
    current = p;

    if (bar) bar.textContent = p.name + " / " + (t ? t.name : p.type);
    detail.textContent = "";

    var top = el("div", "wdetail__top");
    var titleWrap = el("div");
    titleWrap.appendChild(el("h2", "wdetail__name", p.name));
    titleWrap.appendChild(el("p", "wdetail__file", p.file));
    top.appendChild(titleWrap);

    var tags = el("div", "wdetail__tags");
    var kindTag = el("span", "wcard__kind", p.kind);
    kindTag.dataset.kind = p.kind;
    tags.appendChild(kindTag);
    tags.appendChild(el("span", "tag tag--muted", p.footprint));
    top.appendChild(tags);
    detail.appendChild(top);

    detail.appendChild(el("p", "wdetail__fn", p.what));
    detail.appendChild(el("p", "wdetail__desc", p.desc));

    var note = el("p", "wdetail__note");
    note.appendChild(el("b", "", "How it is used"));
    note.appendChild(document.createTextNode(p.note));
    detail.appendChild(note);

    var meta = el("dl", "wdetail__meta");
    [
      ["Type", t ? t.code + " / " + t.name : p.type],
      ["Class", p.kind],
      ["Footprint", p.footprint],
      ["Size", p.size],
      ["Build", p.build],
      ["Hook", p.hook],
    ].forEach(function (row) {
      var cell = el("div");
      cell.appendChild(el("dt", "", row[0]));
      cell.appendChild(el("dd", "", row[1]));
      meta.appendChild(cell);
    });
    detail.appendChild(meta);

    var acts = el("div", "wdetail__acts");
    var go = el("button", "wpanel__btn", "Open secret download page");
    go.type = "button";
    go.dataset.warezGo = p.id;
    acts.appendChild(go);
    detail.appendChild(acts);

    var hint = el("p", "wdetail__hint");
    hint.appendChild(document.createTextNode(
      "At launch this opens the secret in-game download page for " + p.name +
      " and adds it to the software crafting list. No discovery step is needed. Available even after re-education. "
    ));
    detail.appendChild(hint);

    var msg = el("p", "wdetail__hint");
    msg.dataset.warezHookMsg = "1";
    msg.setAttribute("role", "status");
    detail.appendChild(msg);

    go.addEventListener("click", function () {
      if (p.download) {
        if (window.AVBVFX && window.AVBVFX.navigate) window.AVBVFX.navigate(p.download);
        else location.href = p.download;
        return;
      }
      msg.textContent =
        "Hook " + p.hook + " is ready. The secret in-game download page is not connected in this preview build. No file was sent.";
    });

    panel.hidden = false;
    if (push) setUrl(p.id);
  }

  function closePkg() {
    if (!panel || panel.hidden) return;
    panel.hidden = true;
    current = null;
    setUrl(null);
    if (lastCard && document.body.contains(lastCard)) lastCard.focus();
  }

  if (panel) {
    var closers = panel.querySelectorAll("[data-warez-close]");
    Array.prototype.forEach.call(closers, function (b) {
      b.addEventListener("click", closePkg);
    });
    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape" && !panel.hidden) closePkg();
    });
  }

  drawTypePills();
  draw();

  // Deep link: ?pkg=atomsmasher or #pkg-atomsmasher opens that package.
  var wanted = "";
  try {
    wanted = new URLSearchParams(location.search).get("pkg") || "";
  } catch (e) {
    wanted = "";
  }
  if (!wanted && /^#pkg-/.test(location.hash)) wanted = location.hash.replace(/^#pkg-/, "");
  if (wanted && pkgById(wanted)) openPkg(wanted, false);

  window.AVBVWarez = { open: openPkg, close: closePkg, count: data.packages.length, current: function () { return current; } };
})();
