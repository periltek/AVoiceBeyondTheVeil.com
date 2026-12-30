// Resources page: draws the world prefab listings from window.AVBV_RESOURCES
// (assets/resources-data.js). One card per building block, with shots from
// the Unity Prefab Generation scene and every prefab in the block, then the
// set and prop prefabs (collapsed, one row per set). Nothing is sent anywhere.

(function () {
  var DATA = window.AVBV_RESOURCES;
  if (!DATA) return;

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  var blocks = DATA.blocks || [];
  var sets = DATA.sets || [];
  var listEl = document.querySelector("[data-res-list]");
  var setsEl = document.querySelector("[data-res-sets]");

  if (listEl) {
    for (var i = 0; i < blocks.length; i++) {
      var b = blocks[i];
      var card = el("article", "res-card");
      card.id = "res-" + b.id;

      var head = el("div", "res-card__head");
      var headL = el("span");
      headL.appendChild(document.createTextNode("/// "));
      headL.appendChild(el("b", null, "World listing"));
      headL.appendChild(document.createTextNode(" "));
      headL.appendChild(el("b", null, (i < 9 ? "0" : "") + (i + 1) + " / " + blocks.length));
      head.appendChild(headL);
      head.appendChild(el("span", "res-card__rec", b.count + (b.count === 1 ? " prefab" : " prefabs")));
      card.appendChild(head);

      var shots = el("div", "res-shots");
      (b.shots || []).forEach(function (s) {
        var fig = el("figure", "res-shot");
        var frame = el("div", "res-shot__frame");
        var img = el("img");
        img.src = s.src;
        img.alt = s.alt || "";
        img.loading = "lazy";
        img.decoding = "async";
        frame.appendChild(img);
        fig.appendChild(frame);
        if (s.caption) fig.appendChild(el("figcaption", null, s.caption));
        shots.appendChild(fig);
      });
      card.appendChild(shots);

      var body = el("div", "res-body");

      var info = el("div", "res-info");
      info.appendChild(el("p", "res-info__tag", b.tag || ""));
      info.appendChild(el("h2", "res-info__name", b.name));
      info.appendChild(el("p", "res-info__line", b.line || b.scene || ""));
      info.appendChild(el("p", "res-info__lead", b.lead || ""));
      var kv = el("dl", "bp-kv");
      [["Block", b.scene], ["Prefabs", String(b.count)], ["Scene", "Prefab Generation"]].forEach(function (row) {
        kv.appendChild(el("dt", null, row[0]));
        kv.appendChild(el("dd", null, row[1]));
      });
      info.appendChild(kv);
      body.appendChild(info);

      var pf = el("div", "res-prefabs");
      pf.appendChild(el("h3", "res-prefabs__title", "Prefabs in this block"));
      var ul = el("ul", "res-prefab-list");
      (b.prefabs || []).forEach(function (p) {
        var li = el("li", "res-prefab");
        li.appendChild(el("span", "res-prefab__name", p.name));
        if (p.size) li.appendChild(el("span", "res-prefab__size", p.size));
        if (p.note) li.appendChild(el("p", "res-prefab__note", p.note));
        ul.appendChild(li);
      });
      pf.appendChild(ul);
      body.appendChild(pf);

      card.appendChild(body);
      listEl.appendChild(card);
    }
  }

  if (setsEl) {
    for (var j = 0; j < sets.length; j++) {
      var st = sets[j];
      var d = el("details", "res-set");
      var sm = el("summary");
      sm.appendChild(el("b", null, st.name));
      sm.appendChild(el("span", null, st.count + (st.count === 1 ? " prefab" : " prefabs")));
      d.appendChild(sm);
      d.appendChild(el("p", "res-set__names", (st.names || []).join(" \u00b7 ")));
      setsEl.appendChild(d);
    }
  }

  var total = blocks.reduce(function (a, b) { return a + b.count; }, 0);
  var setTotal = sets.reduce(function (a, s) { return a + s.count; }, 0);
  var cEls = document.querySelectorAll("[data-res-count]");
  for (var k = 0; k < cEls.length; k++) {
    cEls[k].textContent = total + " building prefabs in " + blocks.length + " blocks \u00b7 " +
      setTotal + " set and prop prefabs in " + sets.length + " sets";
  }
})();
