// The Layr Warez disk tool.
// Opens a DOS-style window, plays the floppy read on the PC base through
// window.AVBVFloppy.insert(), then lists the Appz and Warez like a directory.
// The prompt answers DIR, TYPE, CLS, VER, VOL and EXIT. All data comes from
// window.AVBV_WAREZ (assets/warez-data.js). This is fiction and touches nothing.

(function () {
  var panel = document.querySelector('[data-panel="warez"]');
  if (!panel) return;
  var data = window.AVBV_WAREZ || { types: [], packages: [] };
  var out = panel.querySelector("[data-dos-out]");
  var form = panel.querySelector("[data-dos-form]");
  var input = panel.querySelector("[data-dos-in]");
  if (!out) return;

  var runId = 0;
  var ready = false;

  function typeById(id) {
    for (var i = 0; i < data.types.length; i++) if (data.types[i].id === id) return data.types[i];
    return null;
  }

  function padR(text, n) {
    text = String(text);
    while (text.length < n) text += " ";
    return text;
  }

  function padL(text, n) {
    text = String(text);
    while (text.length < n) text = " " + text;
    return text;
  }

  function kbOf(p) {
    var m = /^(\d+)/.exec(p.size || "");
    return m ? parseInt(m[1], 10) : 0;
  }

  function scrollEnd() {
    out.scrollTop = out.scrollHeight;
  }

  function row(text, cls) {
    var line = document.createElement("div");
    line.className = "dos__row" + (cls ? " dos__row--" + cls : "");
    if (text !== undefined && text !== null) line.textContent = text;
    out.appendChild(line);
    scrollEnd();
    return line;
  }

  function echo(cmd) {
    return row("A:\\> " + cmd, "prompt");
  }

  function totalK(rows) {
    var total = 0;
    rows.forEach(function (p) { total += kbOf(p); });
    return total;
  }

  function listRoot() {
    var appz = data.packages.filter(function (p) { return p.kind === "Appz"; });
    var warez = data.packages.filter(function (p) { return p.kind === "Warez"; });
    row("");
    row(" Volume in drive A is WAREZ_CACHE", "dim");
    row(" Directory of A:\\", "dim");
    row("");
    row(padR("APPZ", 13) + padR("<DIR>", 10) + padR(appz.length + " file(s)", 15) + "small single-job apps", "file");
    row(padR("WAREZ", 13) + padR("<DIR>", 10) + padR(warez.length + " file(s)", 15) + "heavy packages", "file");
    row("");
    row("        2 dir(s)      " + padR(appz.length + warez.length + " file(s)", 10) + padL(totalK(data.packages) + "K", 8), "dim");
    row("Type DIR APPZ or DIR WAREZ. Type TYPE and a file name to read one.", "dim");
    row("");
  }

  function listKind(kind) {
    var rows = data.packages.filter(function (p) { return p.kind === kind; });
    row("");
    row(" Volume in drive A is WAREZ_CACHE", "dim");
    row(" Directory of A:\\" + kind.toUpperCase(), "dim");
    row("");
    rows.forEach(function (p) {
      var t = typeById(p.type);
      row(padR(p.file, 13) + padL(kbOf(p) + "K", 5) + "  " + (t ? t.code : "----") + "  " + p.name, "file");
      row("    " + p.what);
    });
    row("");
    row("    " + rows.length + " file(s)      " + padL(totalK(rows) + "K", 8), "dim");
    row("");
  }

  function findPkg(arg) {
    var q = String(arg || "").trim().toLowerCase();
    if (!q) return null;
    q = q.replace(/^[a-z]:\\?/i, "").replace(/^\\+/, "").replace(/^\.\\/, "");
    var bare = q.replace(/\.exe$/, "");
    for (var i = 0; i < data.packages.length; i++) {
      var p = data.packages[i];
      var name = p.name.toLowerCase();
      var file = p.file.toLowerCase();
      if (q === p.id || bare === p.id || name === q || name === bare) return p;
      if (q === file || bare === file.replace(/\.exe$/, "")) return p;
      if (name.replace(/_/g, "") === bare.replace(/_/g, "")) return p;
    }
    return null;
  }

  function showFile(arg) {
    var p = findPkg(arg);
    if (!p) {
      row("File not found: " + arg, "bad");
      return;
    }
    var t = typeById(p.type);
    row("");
    row(" " + p.file + "   " + (t ? t.code : "----") + "  " + (t ? t.name : p.type), "head");
    row(" " + p.name + "   " + p.kind + " / " + p.footprint + " / " + p.size + " / " + p.build, "dim");
    row("");
    row(" Function: " + p.what);
    row(" Details:  " + p.desc);
    row(" Desk use: " + p.note);
    row(" Hook:     " + p.hook, "dim");
    row("");
  }

  function showHelp() {
    row("");
    row("Warez Cache DOS commands:", "head");
    row("  DIR              list the disk (APPZ and WAREZ)");
    row("  DIR APPZ         list every Appz file with its function");
    row("  DIR WAREZ        list every Warez file with its function");
    row("  TYPE <file>      read one package (for example TYPE MADHATR.EXE)");
    row("  VER              loader and node version");
    row("  VOL              disk name");
    row("  CLS              clear the screen");
    row("  EXIT             close the disk window");
    row("");
  }

  function runCmd(raw) {
    var parts = String(raw || "").trim().split(/\s+/).filter(function (p) { return p && p.charAt(0) !== "/"; });
    var cmd = (parts[0] || "").toLowerCase();
    var arg = parts[1] || "";
    var rest = parts.slice(1).join(" ");

    if (cmd === "cls" || cmd === "clear") {
      out.textContent = "";
      row("Warez cache shell. Type HELP for the command list.", "dim");
      return;
    }
    if (cmd === "help" || cmd === "?") {
      showHelp();
      return;
    }
    if (cmd === "dir" || cmd === "ls") {
      var target = arg.toLowerCase().replace(/\\+$/, "");
      if (!target || target === "*" || target === "*.*" || target === "." || target === "a:" || target === "a:\\") {
        listRoot();
      } else if (target === "appz" || target === "warez") {
        listKind(target === "appz" ? "Appz" : "Warez");
      } else if (target === "..") {
        listRoot();
      } else {
        row("File not found: " + arg, "bad");
      }
      return;
    }
    if (cmd === "type" || cmd === "cat") {
      if (!rest) {
        row("Type TYPE and a file name. Example: TYPE MADHATR.EXE", "dim");
        return;
      }
      showFile(rest);
      return;
    }
    if (cmd === "ver") {
      row("Warez Cache DOS Loader 1.2  /  AVBTV Layr node 04", "dim");
      return;
    }
    if (cmd === "vol") {
      row(" Volume in drive A is WAREZ_CACHE", "dim");
      return;
    }
    if (cmd === "exit" || cmd === "quit") {
      var close = panel.querySelector("[data-panel-close]");
      if (close) close.click();
      return;
    }
    row("Bad command or file name. Type HELP.", "bad");
  }

  function stop() {
    runId += 1;
    ready = false;
    if (form) form.hidden = true;
    if (input) input.disabled = true;
    if (window.AVBVFloppy) window.AVBVFloppy.eject();
  }

  function start() {
    var my = ++runId;
    ready = false;
    out.textContent = "";
    if (form) form.hidden = true;
    if (input) {
      input.disabled = true;
      input.value = "";
    }

    echo("a:\\warez_cache\\get.com");
    row("Warez cache loader 1.2  (C) Curators / Layr node 04", "dim");
    row(" Volume in drive A is WAREZ_CACHE", "dim");
    var loadRow = row(" Reading disk ................", "dim");
    row("");

    function finish() {
      if (my !== runId) return;
      loadRow.textContent = " Reading disk ................ ok";
      ready = true;
      if (form) form.hidden = false;
      if (input) input.disabled = false;
      echo("dir appz");
      listKind("Appz");
      echo("dir warez");
      listKind("Warez");
      scrollEnd();
      try {
        if (input) input.focus();
      } catch (e) {
        // Focus can fail in a hidden tab. The prompt still works.
      }
    }

    if (window.AVBVFloppy) {
      window.AVBVFloppy.eject();
      window.AVBVFloppy.insert(finish);
    } else {
      setTimeout(finish, 0);
    }
  }

  if (form && input) {
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      if (!ready) return;
      var raw = (input.value || "").trim();
      input.value = "";
      if (!raw) {
        echo("");
        return;
      }
      echo(raw);
      runCmd(raw);
      scrollEnd();
    });
  }

  panel._onOpen = start;
  panel._onClose = stop;

  window.AVBVWarezDos = {
    run: runCmd,
    start: start,
    stop: stop,
    ready: function () { return ready; },
  };
})();
