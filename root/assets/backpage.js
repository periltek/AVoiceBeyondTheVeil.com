// The Back Page: the city progress gallery and the Archive (the swipe-able GDD)
// for the game.
// Reads window.AVBV_BACKPAGE from assets/backpage-data.js. Each crater city
// has one slide: a progress shot from the current Unity build, the canon notes,
// and an Upload shot button. An uploaded shot is fitted to 1280 px, turned
// into a JPEG in the browser and kept under localStorage "avbv.backpage.v1".
// After the city slides come the Archive slides (DATA.archive): one document
// sheet and one set of world facts per file, swiped in the same carousel.
// Then the Gameplay records (DATA.gameplay): one system record for each
// mechanic in the Unity build, drawn with the same slide shape.
// After the Gameplay records come the Ghost in the Code events (DATA.tickets):
// one Ghost record for each logged event, with its camera feed image, event
// facts, description and reference links.
// Nothing is sent anywhere.
// Entry: the page opens only from the crossbones icon on the Layr tool bar,
// which sets sessionStorage "avbv.backpage.entry.v1" before it navigates.
// The haunted effects (red glitch bursts, flicker, Archon OS fault console)
// live on this page only and stop when the site is in still mode.

(function () {
  var DATA = window.AVBV_BACKPAGE;
  if (!DATA) return;

  var KEY = DATA.storageKey || "avbv.backpage.v1";
  var ENTRY_KEY = DATA.entryKey || "avbv.backpage.entry.v1";
  var cities = DATA.cities || [];
  var archive = DATA.archive || [];
  var gameplay = DATA.gameplay || [];
  var tickets = DATA.tickets || [];
  var gdd = DATA.gdd || null;

  var gallery = document.querySelector("[data-bp-gallery]");
  var locked = document.querySelector("[data-bp-locked]");
  var consoleOut = document.querySelector("[data-bp-console]");

  function still() {
    if (document.documentElement.classList.contains("no-fx")) return true;
    try {
      return !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    } catch (e) {
      return false;
    }
  }

  function entered() {
    try {
      return sessionStorage.getItem(ENTRY_KEY) === "1";
    } catch (e) {
      return false;
    }
  }

  // ------------------------------------------------------ Archon OS faults
  // Decorative red console. The lines are part of the fiction and touch no
  // real machine.
  var FAULTS = [
    { t: "ARCHON OS 4.1 // BACKPAGE.DRV // DEVICE 13 NOT READY", c: "is-dim" },
    { t: "ERR 0x0B  PAGE 13 IS NOT IN THE RECORD", c: "is-err" },
    { t: "WARN      GALLERY LOCK IS A FORMALITY", c: "" },
    { t: "ERR 0x3F  SEAL 03 WAS OPENED FROM THE WRONG SIDE", c: "is-err" },
    { t: "ARCHON OS // PID 0x1A1A IS READING THIS SCREEN", c: "" },
    { t: "ERR 0x66  MEMORY AT 0x00C0FFEE IS NOT EMPTY", c: "is-err" },
    { t: "ERR 0x7E  CITY DRIVER RETURNED A SHOT WITH EYES", c: "is-err" },
    { t: "ARCHON OS // MOUNTING //backpage ... ALREADY MOUNTED", c: "is-dim" },
    { t: "ERR 0xD4  DO NOT TURN TO PAGE 13", c: "is-err" },
    { t: "ARCHON OS // CHECKSUM FAILED: THE PICTURE MOVED", c: "" },
    { t: "ERR 0x00  NO FAULT FOUND. THAT IS THE FAULT.", c: "is-err" },
    { t: "ARCHON OS // STILL HERE. STILL HERE. STILL HERE.", c: "is-dim" },
    { t: "FATAL     THE BACK PAGE IS LOOKING BACK", c: "is-err" },
  ];
  var printed = [];
  var faultAt = 0;
  var faultTimer = 0;

  function printLine(text, cls) {
    if (!consoleOut) return;
    for (var i = 0; i < printed.length; i++) printed[i].classList.remove("is-live");
    var span = document.createElement("span");
    span.className = "bp-line is-live" + (cls ? " " + cls : "");
    span.textContent = text;
    consoleOut.appendChild(span);
    printed.push(span);
    while (printed.length > 16) {
      var old = printed.shift();
      if (old.parentNode) old.parentNode.removeChild(old);
    }
    consoleOut.scrollTop = consoleOut.scrollHeight;
  }

  var burstTimer = 0;
  function burst(strength) {
    if (still() || !document.body) return;
    clearTimeout(burstTimer);
    document.body.classList.remove("is-glitch", "is-tear");
    void document.body.offsetWidth;
    document.body.classList.add("is-glitch");
    if (strength > 1) document.body.classList.add("is-tear");
    burstTimer = setTimeout(function () {
      document.body.classList.remove("is-glitch", "is-tear");
    }, strength > 1 ? 360 : 210);
  }

  function nextFault(delay) {
    clearTimeout(faultTimer);
    faultTimer = setTimeout(function () {
      if (!still()) {
        var fault = FAULTS[faultAt % FAULTS.length];
        faultAt += 1;
        printLine(fault.t, fault.c);
        if (fault.c === "is-err") burst(2);
        else if (faultAt % 2 === 0) burst(1);
      }
      nextFault(1900 + Math.random() * 3200);
    }, delay);
  }

  function startConsole() {
    if (!consoleOut) return;
    var head = still() ? 4 : 2;
    for (var i = 0; i < head; i++) {
      printLine(FAULTS[i].t, FAULTS[i].c);
      faultAt = i + 1;
    }
    if (still()) return;
    nextFault(1600);
  }

  // -------------------------------------------------------------- entry gate
  var open = entered();
  if (gallery && locked) {
    gallery.hidden = !open;
    locked.hidden = open;
  }
  startConsole();
  if (!open) {
    printLine("ERR 0x99  ENTRY MARK NOT FOUND // OPEN FROM THE LAYR TOOL BAR", "is-err");
    return;
  }

  var gddLink = document.querySelector("[data-bp-gdd]");
  if (gddLink && gdd && gdd.href) {
    gddLink.href = gdd.href;
    if (gdd.download) gddLink.setAttribute("download", gdd.download);
    if (gdd.label) gddLink.textContent = gdd.label;
    if (gdd.title) gddLink.title = gdd.title;
  }

  // ------------------------------------------------------------ shot storage
  function loadSaved() {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return {};
      var obj = JSON.parse(raw);
      return obj && typeof obj === "object" ? obj : {};
    } catch (e) {
      return {};
    }
  }

  function saveSaved(map) {
    try {
      localStorage.setItem(KEY, JSON.stringify(map));
      return true;
    } catch (e) {
      return false;
    }
  }

  // Fit the shot to 1280 px wide and turn it into a JPEG in the browser.
  function compress(file, done) {
    var reader = new FileReader();
    reader.onload = function (ev) {
      var img = new Image();
      img.onload = function () {
        var maxW = 1280;
        var w = img.naturalWidth || img.width || 1280;
        var h = img.naturalHeight || img.height || 720;
        if (w > maxW) {
          h = Math.max(1, Math.round(h * maxW / w));
          w = maxW;
        }
        var canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        var g = canvas.getContext("2d");
        if (!g) {
          done(null);
          return;
        }
        g.fillStyle = "#050505";
        g.fillRect(0, 0, w, h);
        g.drawImage(img, 0, 0, w, h);
        var out = null;
        try {
          out = canvas.toDataURL("image/jpeg", 0.82);
        } catch (err) {
          out = null;
        }
        done(out);
      };
      img.onerror = function () {
        done(null);
      };
      img.src = ev.target.result;
    };
    reader.onerror = function () {
      done(null);
    };
    reader.readAsDataURL(file);
  }

  // ------------------------------------------------------------- the gallery
  if (!gallery || !cities.length) return;

  var stage = gallery.querySelector("[data-bp-stage]");
  var track = gallery.querySelector("[data-bp-track]");
  var prevBtn = gallery.querySelector("[data-bp-prev]");
  var nextBtn = gallery.querySelector("[data-bp-next]");
  var dotsEl = gallery.querySelector("[data-bp-dots]");
  var countEl = gallery.querySelector("[data-bp-count]");
  var kindEl = gallery.querySelector("[data-bp-kind]");
  if (!stage || !track) return;

  var ghostStart = cities.length + archive.length + gameplay.length;
  var N = ghostStart + tickets.length;

  function isGameplay(idx) {
    return idx >= cities.length + archive.length && idx < ghostStart;
  }

  function isGhost(idx) {
    return idx >= ghostStart;
  }

  function recordAt(idx) {
    if (idx < cities.length) return null;
    var k = idx - cities.length;
    if (k < archive.length) return archive[k];
    k -= archive.length;
    return k < gameplay.length ? gameplay[k] : (tickets[k - gameplay.length] || null);
  }
  var saved = loadSaved();
  var views = [];
  var dots = [];
  var at = 0;

  function pad2(n) {
    return (n < 10 ? "0" : "") + n;
  }

  function buildSlide(city, i) {
    var slide = document.createElement("article");
    slide.className = "bp-slide";
    slide.id = "bp-slide-" + i;
    slide.setAttribute("role", "tabpanel");
    slide.setAttribute("aria-roledescription", "slide");
    slide.setAttribute("aria-label", (i + 1) + " of " + N + ": " + city.name);
    slide.setAttribute("aria-labelledby", "bp-tab-" + i);

    var shot = document.createElement("figure");
    shot.className = "bp-shot";

    var frame = document.createElement("div");
    frame.className = "bp-shot__frame";

    var img = document.createElement("img");
    img.className = "bp-shot__img";
    img.draggable = false;
    img.decoding = "async";

    var noise = document.createElement("span");
    noise.className = "bp-shot__noise";
    noise.setAttribute("aria-hidden", "true");

    var badge = document.createElement("span");
    badge.className = "bp-shot__badge";

    frame.appendChild(img);
    frame.appendChild(noise);
    frame.appendChild(badge);

    var cap = document.createElement("figcaption");
    cap.className = "bp-shot__cap";

    shot.appendChild(frame);
    shot.appendChild(cap);

    var info = document.createElement("div");
    info.className = "bp-info";

    var tag = document.createElement("p");
    tag.className = "bp-info__tag";
    tag.textContent = city.sub || "";

    var name = document.createElement("h2");
    name.className = "bp-info__name";
    name.textContent = city.name;

    var line = document.createElement("p");
    line.className = "bp-info__line";
    line.textContent = city.tagline || "";

    var kv = document.createElement("dl");
    kv.className = "bp-kv";
    var rows = city.canon || [];
    for (var r = 0; r < rows.length; r++) {
      var dt = document.createElement("dt");
      dt.textContent = rows[r][0];
      var dd = document.createElement("dd");
      dd.textContent = rows[r][1];
      kv.appendChild(dt);
      kv.appendChild(dd);
    }

    var build = document.createElement("p");
    build.className = "bp-info__build";
    build.textContent = city.build || "";

    var actions = document.createElement("div");
    actions.className = "bp-actions";

    var upload = document.createElement("button");
    upload.className = "bp-btn bp-btn--upload";
    upload.type = "button";
    upload.textContent = "Upload shot";
    upload.title = "Pick a PNG or JPG shot of " + city.name + " from the Unity build.";

    var reset = document.createElement("button");
    reset.className = "bp-btn bp-btn--reset";
    reset.type = "button";
    reset.textContent = "Use build shot";
    reset.hidden = true;

    var file = document.createElement("input");
    file.className = "bp-file";
    file.type = "file";
    file.accept = "image/*";
    file.hidden = true;
    file.setAttribute("aria-hidden", "true");
    file.tabIndex = -1;

    var status = document.createElement("p");
    status.className = "bp-status";
    status.setAttribute("role", "status");

    actions.appendChild(upload);
    actions.appendChild(reset);
    actions.appendChild(file);

    info.appendChild(tag);
    info.appendChild(name);
    info.appendChild(line);
    info.appendChild(kv);
    info.appendChild(build);
    info.appendChild(actions);
    info.appendChild(status);

    slide.appendChild(shot);
    slide.appendChild(info);
    track.appendChild(slide);

    var view = {
      city: city,
      img: img,
      frame: frame,
      badge: badge,
      cap: cap,
      reset: reset,
      status: status,
      file: file,
    };
    views.push(view);

    var hasSaved = typeof saved[city.id] === "string" && saved[city.id].length > 0;
    showShot(view, hasSaved ? saved[city.id] : city.image, hasSaved);

    upload.addEventListener("click", function () {
      file.click();
    });
    file.addEventListener("change", function () {
      var f = file.files && file.files[0];
      file.value = "";
      if (f) acceptFile(view, f);
    });
    reset.addEventListener("click", function () {
      var map = loadSaved();
      delete map[city.id];
      saveSaved(map);
      showShot(view, city.image, false);
      setStatus(view, "Build shot restored.", false);
      printLine("ARCHON OS // CITY DRIVER DROPPED THE SHOT: " + city.name.toUpperCase(), "is-dim");
      burst(1);
    });

    frame.addEventListener("dragover", function (ev) {
      ev.preventDefault();
      frame.classList.add("is-drop");
    });
    frame.addEventListener("dragleave", function () {
      frame.classList.remove("is-drop");
    });
    frame.addEventListener("drop", function (ev) {
      ev.preventDefault();
      frame.classList.remove("is-drop");
      var f = ev.dataTransfer && ev.dataTransfer.files && ev.dataTransfer.files[0];
      if (f) acceptFile(view, f);
    });
  }

  function showShot(view, src, uploaded) {
    view.img.src = src;
    view.img.alt = uploaded ? (view.city.name + ": uploaded game shot") : (view.city.alt || (view.city.name + ": game build shot"));
    view.badge.textContent = uploaded ? "Uploaded shot" : "Progress · build shot";
    view.cap.textContent = uploaded ? "Your shot · kept in this browser only" : (view.city.source || "");
    view.reset.hidden = !uploaded;
  }

  function setStatus(view, text, bad) {
    view.status.textContent = text || "";
    if (bad) view.status.classList.add("is-bad");
    else view.status.classList.remove("is-bad");
  }

  function acceptFile(view, file) {
    if (!file) return;
    if (file.type && file.type.indexOf("image/") !== 0) {
      setStatus(view, "That file is not an image. Pick a PNG or JPG shot from Unity.", true);
      return;
    }
    setStatus(view, "Reading shot ...", false);
    compress(file, function (dataUrl) {
      if (!dataUrl) {
        setStatus(view, "That shot could not be read. Try a PNG or JPG file.", true);
        return;
      }
      var map = loadSaved();
      map[view.city.id] = dataUrl;
      if (!saveSaved(map)) {
        setStatus(view, "This browser has no room to keep the shot. The storage is full or blocked.", true);
        return;
      }
      showShot(view, dataUrl, true);
      setStatus(view, "Shot saved in this browser. It stays on this device.", false);
      printLine("ARCHON OS // CITY DRIVER ACCEPTED A NEW SHOT: " + view.city.name.toUpperCase(), "is-err");
      burst(1);
    });
  }

  // Swipeable shot carousel for a full-profile Archive record (Metro One).
  // It is a nested carousel inside the outer gallery slide; its pointer and
  // key events stop at the profile so the outer slide does not turn by mistake.
  function buildShotCarousel(wrap, page) {
    var shots = page.shots || [];
    var at = 0;
    var dragging = false, activeId = null, startX = 0, dragPx = 0;

    var frame = document.createElement("div");
    frame.className = "bp-shot__frame bp-shots__frame";
    frame.tabIndex = 0;
    frame.setAttribute("aria-roledescription", "carousel");
    frame.setAttribute("aria-label", page.name + " profile shots. Swipe or use the arrow keys.");

    var img = document.createElement("img");
    img.className = "bp-shot__img";
    img.draggable = false;
    img.decoding = "async";
    var noise = document.createElement("span");
    noise.className = "bp-shot__noise";
    noise.setAttribute("aria-hidden", "true");
    var badge = document.createElement("span");
    badge.className = "bp-shot__badge";
    frame.appendChild(img);
    frame.appendChild(noise);
    frame.appendChild(badge);

    var cap = document.createElement("figcaption");
    cap.className = "bp-shot__cap";

    var nav = document.createElement("div");
    nav.className = "bp-shots__nav";
    var prev = document.createElement("button");
    prev.className = "bp-btn bp-shots__btn";
    prev.type = "button";
    prev.textContent = "\u2190";
    prev.setAttribute("aria-label", "Previous " + page.name + " shot");
    var next = document.createElement("button");
    next.className = "bp-btn bp-shots__btn";
    next.type = "button";
    next.textContent = "\u2192";
    next.setAttribute("aria-label", "Next " + page.name + " shot");
    var dotsWrap = document.createElement("span");
    dotsWrap.className = "bp-shots__dots";
    var count = document.createElement("span");
    count.className = "bp-shots__count";
    nav.appendChild(prev);
    nav.appendChild(dotsWrap);
    nav.appendChild(next);
    nav.appendChild(count);

    wrap.appendChild(frame);
    wrap.appendChild(cap);
    wrap.appendChild(nav);

    var dots = [];
    function goShot(k) {
      at = ((k % shots.length) + shots.length) % shots.length;
      var s = shots[at];
      img.src = s.image;
      img.alt = s.alt || (page.name + " profile shot " + (at + 1));
      cap.textContent = s.caption || "";
      badge.textContent = "Profile shot " + pad2(at + 1);
      count.textContent = pad2(at + 1) + " / " + pad2(shots.length);
      for (var d = 0; d < dots.length; d++) {
        dots[d].setAttribute("aria-selected", d === at ? "true" : "false");
      }
    }
    for (var s = 0; s < shots.length; s++) {
      (function (idx) {
        var b = document.createElement("button");
        b.className = "bp-shots__dot";
        b.type = "button";
        b.setAttribute("aria-label", page.name + " shot " + (idx + 1) + " of " + shots.length);
        b.addEventListener("click", function (ev) {
          ev.stopPropagation();
          goShot(idx);
          burst(1);
        });
        dotsWrap.appendChild(b);
        dots.push(b);
      })(s);
    }
    prev.addEventListener("click", function (ev) { ev.stopPropagation(); goShot(at - 1); burst(1); });
    next.addEventListener("click", function (ev) { ev.stopPropagation(); goShot(at + 1); burst(1); });

    frame.addEventListener("dragstart", function (ev) { ev.preventDefault(); });
    frame.addEventListener("pointerdown", function (ev) {
      ev.stopPropagation();
      if (ev.button && ev.button !== 0) return;
      dragging = true;
      activeId = ev.pointerId;
      startX = ev.clientX;
      dragPx = 0;
      try { frame.setPointerCapture(ev.pointerId); } catch (e) { }
    });
    frame.addEventListener("pointermove", function (ev) {
      if (!dragging || ev.pointerId !== activeId) return;
      ev.stopPropagation();
      dragPx = ev.clientX - startX;
    });
    function endShotDrag(ev) {
      if (!dragging || ev.pointerId !== activeId) return;
      ev.stopPropagation();
      dragging = false;
      activeId = null;
      try { frame.releasePointerCapture(ev.pointerId); } catch (e) { }
      var moved = dragPx;
      dragPx = 0;
      if (moved <= -36) { goShot(at + 1); burst(1); }
      else if (moved >= 36) { goShot(at - 1); burst(1); }
    }
    frame.addEventListener("pointerup", endShotDrag);
    frame.addEventListener("pointercancel", endShotDrag);
    frame.addEventListener("keydown", function (ev) {
      if (ev.key === "ArrowLeft") { ev.preventDefault(); ev.stopPropagation(); goShot(at - 1); burst(1); }
      else if (ev.key === "ArrowRight") { ev.preventDefault(); ev.stopPropagation(); goShot(at + 1); burst(1); }
    });

    goShot(0);
  }

  // Archive slide: a document sheet on the left (the secret Archive look, same
  // palette) and the world facts on the right. A record with shots (Metro One)
  // swaps the sheet for a full-profile shot carousel. No upload here.
  function buildDoc(page, i) {
    var system = isGameplay(i);
    var slide = document.createElement("article");
    slide.className = "bp-slide bp-slide--doc";
    slide.id = "bp-slide-" + i;
    slide.setAttribute("role", "tabpanel");
    slide.setAttribute("aria-roledescription", "slide");
    slide.setAttribute("aria-label", (i + 1) + " of " + N + ": " + (system ? "System record " : "Archive file ") + page.file + ", " + page.name);
    slide.setAttribute("aria-labelledby", "bp-tab-" + i);

    var sheetWrap = document.createElement("figure");
    sheetWrap.className = "bp-shot";
    if (page.shots && page.shots.length) {
      sheetWrap.className += " bp-shot--profile";
      buildShotCarousel(sheetWrap, page);
    } else {
      var sheet = document.createElement("div");
      sheet.className = "bp-sheet";

      var stamp = document.createElement("p");
      stamp.className = "bp-sheet__stamp";
      stamp.textContent = page.file + " · " + (page.stamp || "Archive copy");

      var mark = document.createElement("p");
      mark.className = "bp-sheet__mark";
      mark.textContent = system ? "Gameplay // system record" : "Archive // world record";

      var title = document.createElement("h2");
      title.className = "bp-sheet__title";
      title.textContent = page.name;

      var rule = document.createElement("p");
      rule.className = "bp-sheet__rule";
      rule.textContent = page.line || "";

      var lead = document.createElement("p");
      lead.className = "bp-sheet__lead";
      lead.textContent = page.lead || "";

      var foot = document.createElement("p");
      foot.className = "bp-sheet__foot";
      foot.textContent = page.source || "";

      sheet.appendChild(stamp);
      sheet.appendChild(mark);
      sheet.appendChild(title);
      sheet.appendChild(rule);
      sheet.appendChild(lead);
      sheet.appendChild(foot);
      sheetWrap.appendChild(sheet);
    }

    var info = document.createElement("div");
    info.className = "bp-info";

    var tag = document.createElement("p");
    tag.className = "bp-info__tag";
    tag.textContent = page.tag || "";

    var name = document.createElement("h2");
    name.className = "bp-info__name";
    name.textContent = page.name;

    var line = document.createElement("p");
    line.className = "bp-info__line";
    line.textContent = page.line || "";

    var kv = document.createElement("dl");
    kv.className = "bp-kv";
    var rows = page.entries || [];
    for (var r = 0; r < rows.length; r++) {
      var dt = document.createElement("dt");
      dt.textContent = rows[r][0];
      var dd = document.createElement("dd");
      dd.textContent = rows[r][1];
      kv.appendChild(dt);
      kv.appendChild(dd);
    }

    info.appendChild(tag);
    info.appendChild(name);
    info.appendChild(line);
    info.appendChild(kv);

    var body = page.body || [];
    if (body.length) {
      var paras = document.createElement("div");
      paras.className = "bp-doc__body";
      for (var b = 0; b < body.length; b++) {
        var p = document.createElement("p");
        p.textContent = body[b];
        paras.appendChild(p);
      }
      info.appendChild(paras);
    }

    var note = document.createElement("p");
    note.className = "bp-info__build";
    note.textContent = (system ? "System record " : "Archive file ") + page.file + " · " + (system ? "gameplay inventory · current Unity build" : ((page.shots && page.shots.length) ? "full profile · swipe the shots on the left" : "world record · part of the swipe-able GDD"));
    info.appendChild(note);

    if (page.download && page.download.href) {
      var dlWrapPage = document.createElement("p");
      dlWrapPage.className = "bp-download bp-download--doc";
      var dlPage = document.createElement("a");
      dlPage.className = "bp-btn bp-btn--gdd bp-btn--dossier";
      dlPage.href = page.download.href;
      if (page.download.download) dlPage.setAttribute("download", page.download.download);
      dlPage.textContent = page.download.label || "Download dossier (PDF)";
      if (page.download.title) dlPage.title = page.download.title;
      dlWrapPage.appendChild(dlPage);
      info.appendChild(dlWrapPage);
    }

    if (gdd && gdd.href) {
      var dlWrap = document.createElement("p");
      dlWrap.className = "bp-download bp-download--doc";
      var dl = document.createElement("a");
      dl.className = "bp-btn bp-btn--gdd";
      dl.href = gdd.href;
      if (gdd.download) dl.setAttribute("download", gdd.download);
      dl.textContent = gdd.label || "Download GDD (PDF)";
      if (gdd.title) dl.title = gdd.title;
      dlWrap.appendChild(dl);
      info.appendChild(dlWrap);
    }

    slide.appendChild(sheetWrap);
    slide.appendChild(info);
    track.appendChild(slide);
  }

  // Ghost slide: a logged "Ghost in the Code" event. Left: the camera feed image
  // captured with the event. Right: the event facts, description and reference links.
  function buildGhost(page, i) {
    var slide = document.createElement("article");
    slide.className = "bp-slide bp-slide--doc bp-slide--ghost";
    slide.id = "bp-slide-" + i;
    slide.setAttribute("role", "tabpanel");
    slide.setAttribute("aria-roledescription", "slide");
    slide.setAttribute("aria-label", (i + 1) + " of " + N + ": Ghost in the Code event " + page.id + ", " + page.name);
    slide.setAttribute("aria-labelledby", "bp-tab-" + i);

    var shotWrap = document.createElement("figure");
    shotWrap.className = "bp-shot bp-ghost";

    var frame = document.createElement("div");
    frame.className = "bp-shot__frame";
    if (page.image) {
      var img = document.createElement("img");
      img.className = "bp-shot__img";
      img.src = page.image;
      img.alt = page.alt || ("Camera feed for event " + page.id);
      img.draggable = false;
      img.decoding = "async";
      img.loading = "lazy";
      frame.appendChild(img);
    } else {
      var missing = document.createElement("p");
      missing.className = "bp-ghost__missing";
      missing.textContent = "NO FEED CAPTURED";
      frame.appendChild(missing);
    }
    var cap = document.createElement("p");
    cap.className = "bp-shot__cap";
    cap.textContent = page.stamp || "Ghost in the Code";
    frame.appendChild(cap);
    shotWrap.appendChild(frame);

    var mark = document.createElement("p");
    mark.className = "bp-ghost__mark";
    mark.textContent = "Ghost in the Code // event record";
    shotWrap.appendChild(mark);

    var info = document.createElement("div");
    info.className = "bp-info";

    var tag = document.createElement("p");
    tag.className = "bp-info__tag";
    tag.textContent = page.tag || "Ghost in the Code · event record";

    var name = document.createElement("h2");
    name.className = "bp-info__name";
    name.textContent = page.name || page.id;

    var line = document.createElement("p");
    line.className = "bp-info__line";
    line.textContent = page.title || "Ghost in the Code";

    info.appendChild(tag);
    info.appendChild(name);
    info.appendChild(line);

    var kv = document.createElement("dl");
    kv.className = "bp-kv";
    var rows = page.entries || [];
    for (var r = 0; r < rows.length; r++) {
      var dt = document.createElement("dt");
      dt.textContent = rows[r][0];
      var dd = document.createElement("dd");
      dd.textContent = rows[r][1];
      kv.appendChild(dt);
      kv.appendChild(dd);
    }
    info.appendChild(kv);

    var body = page.body || [];
    if (body.length) {
      var paras = document.createElement("div");
      paras.className = "bp-doc__body";
      for (var b = 0; b < body.length; b++) {
        var p = document.createElement("p");
        p.textContent = body[b];
        paras.appendChild(p);
      }
      info.appendChild(paras);
    }

    var refs = page.refs || [];
    if (refs.length) {
      var refHead = document.createElement("p");
      refHead.className = "bp-info__tag";
      refHead.textContent = "Reference links";
      info.appendChild(refHead);
      var refList = document.createElement("div");
      refList.className = "bp-ghost__refs";
      for (var k = 0; k < refs.length; k++) {
        var item = document.createElement("p");
        if (refs[k].url) {
          var a = document.createElement("a");
          a.href = refs[k].url;
          a.target = "_blank";
          a.rel = "noopener noreferrer";
          a.textContent = refs[k].url;
          item.appendChild(a);
        }
        if (refs[k].detail) {
          var sp = document.createElement("span");
          sp.textContent = (refs[k].url ? " — " : "") + refs[k].detail;
          item.appendChild(sp);
        }
        refList.appendChild(item);
      }
      info.appendChild(refList);
    }

    var note = document.createElement("p");
    note.className = "bp-info__build";
    note.textContent = page.source || ("Ghost record " + page.id + " · ghost event log");
    info.appendChild(note);

    slide.appendChild(shotWrap);
    slide.appendChild(info);
    track.appendChild(slide);
  }

  function tabLabel(idx) {
    if (idx < cities.length) return "City record " + (idx + 1) + ": " + cities[idx].name;
    var a = recordAt(idx);
    if (!a) return "Record " + (idx + 1);
    if (isGhost(idx)) return "Ghost record " + a.id + ": " + (a.name || a.title || "");
    var kind = isGameplay(idx) ? "System record " : ((a.shots && a.shots.length) ? "Full profile " : "Archive record ");
    return kind + a.file + ": " + a.name;
  }

  function isProfile(idx) {
    var a = recordAt(idx);
    return !!(a && a.shots && a.shots.length);
  }

  function buildDots() {
    if (!dotsEl) return;
    for (var i = 0; i < N; i++) {
      (function (idx) {
        var b = document.createElement("button");
        b.className = "bp-dot";
        b.type = "button";
        b.id = "bp-tab-" + idx;
        b.setAttribute("role", "tab");
        b.setAttribute("aria-controls", "bp-slide-" + idx);
        b.setAttribute("aria-selected", "false");
        b.setAttribute("aria-label", tabLabel(idx));
        var rec = recordAt(idx);
        b.title = idx < cities.length ? cities[idx].name : (isGhost(idx) ? "Ghost · " + rec.id + " · " + rec.name : (isProfile(idx) ? "Full profile · " : (isGameplay(idx) ? "System · " : "")) + rec.file + " · " + rec.name);
        b.textContent = pad2(idx + 1);
        b.addEventListener("click", function () {
          go(idx);
        });
        dotsEl.appendChild(b);
        dots.push(b);
      })(i);
    }
  }

  function place(i, drag) {
    track.style.transform = "translate3d(calc(" + (-i * 100) + "% + " + Math.round(drag || 0) + "px), 0, 0)";
  }

  function go(i, quiet) {
    at = ((i % N) + N) % N;
    place(at, 0);
    for (var k = 0; k < dots.length; k++) {
      dots[k].setAttribute("aria-selected", k === at ? "true" : "false");
    }
    if (countEl) countEl.textContent = pad2(at + 1) + " / " + pad2(N);
    if (kindEl) kindEl.textContent = at < cities.length ? "City record" : (isGhost(at) ? "Ghost record" : (isProfile(at) ? "Full profile" : (isGameplay(at) ? "System record" : "Archive record")));
    if (!quiet) burst(1);
  }

  for (var i = 0; i < cities.length; i++) buildSlide(cities[i], i);
  for (var j = 0; j < archive.length; j++) buildDoc(archive[j], cities.length + j);
  for (var g = 0; g < gameplay.length; g++) buildDoc(gameplay[g], cities.length + archive.length + g);
  for (var t = 0; t < tickets.length; t++) buildGhost(tickets[t], ghostStart + t);
  buildDots();
  go(0, true);

  if (prevBtn) prevBtn.addEventListener("click", function () { go(at - 1); });
  if (nextBtn) nextBtn.addEventListener("click", function () { go(at + 1); });

  // Swipe and drag. touch-action: pan-y on the stage keeps vertical page
  // scrolling, so horizontal moves come here.
  var dragging = false;
  var activeId = null;
  var startX = 0;
  var dragPx = 0;

  stage.addEventListener("dragstart", function (ev) {
    ev.preventDefault();
  });

  stage.addEventListener("pointerdown", function (ev) {
    if (ev.button && ev.button !== 0) return;
    var t = ev.target;
    if (t && t.closest && t.closest("button, a, input, label, select, textarea")) return;
    dragging = true;
    activeId = ev.pointerId;
    startX = ev.clientX;
    dragPx = 0;
    stage.classList.add("is-dragging");
    try {
      stage.setPointerCapture(ev.pointerId);
    } catch (e) {
      // Pointer capture not available: move and up events still arrive on the stage.
    }
  });

  stage.addEventListener("pointermove", function (ev) {
    if (!dragging || ev.pointerId !== activeId) return;
    dragPx = ev.clientX - startX;
    place(at, dragPx);
  });

  function endDrag(ev) {
    if (!dragging || ev.pointerId !== activeId) return;
    dragging = false;
    activeId = null;
    stage.classList.remove("is-dragging");
    try {
      stage.releasePointerCapture(ev.pointerId);
    } catch (e) {
      // Already released.
    }
    var w = stage.clientWidth || 1;
    var limit = Math.min(120, w * 0.14);
    var moved = dragPx;
    dragPx = 0;
    if (moved <= -limit) go(at + 1);
    else if (moved >= limit) go(at - 1);
    else place(at, 0);
  }

  stage.addEventListener("pointerup", endDrag);
  stage.addEventListener("pointercancel", endDrag);

  gallery.addEventListener("keydown", function (ev) {
    var t = ev.target;
    if (t && (t.isContentEditable || /^(input|textarea|select)$/i.test(t.tagName || ""))) return;
    if (ev.key === "ArrowLeft") {
      ev.preventDefault();
      go(at - 1);
    } else if (ev.key === "ArrowRight") {
      ev.preventDefault();
      go(at + 1);
    }
  });

  // The first page look: a glitch when the record opens.
  if (!still()) setTimeout(function () { burst(2); }, 900);
})();
