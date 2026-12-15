// Fiction confirmation gate.
// The answer is saved in this browser for four weeks, then the site asks again.
// A small reminder bar shows on every page while the answer is valid.
// No cookie, no account, no data sent.

(function () {
  var KEY = "avbv.fiction.ack.v1";
  var WEEKS = 4;
  var LIFETIME = WEEKS * 7 * 24 * 60 * 60 * 1000;
  var OPEN = ["confirm.html", "disclosure.html"];
  var page = location.pathname.split("/").pop() || "index.html";

  var blocked = false;
  var at = null;

  try {
    var raw = localStorage.getItem(KEY);
    if (raw) {
      try {
        var data = JSON.parse(raw);
        if (data && typeof data.at === "number") at = new Date(data.at);
      } catch (e) {
        // An older answer with no date is treated as expired.
      }
    }
  } catch (e) {
    blocked = true;
  }

  var valid = at !== null && Date.now() - at.getTime() < LIFETIME;
  var expired = at !== null && !valid;

  var form = document.querySelector("[data-confirm]");
  if (form) {
    var box = form.querySelector('input[name="ack"]');
    var msg = form.querySelector("[data-confirm-msg]");
    var state = document.querySelector("[data-confirm-state]");

    if (state) {
      if (valid) state.textContent = "You confirmed on " + longDate(at) + ". The site will ask again on " + longDate(nextAsk(at)) + ".";
      else if (expired) state.textContent = "Your last confirmation was on " + longDate(at) + ". Four weeks have passed, so confirm again.";
    }

    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      if (!box || !box.checked) {
        msg.textContent = "Tick the box first, then confirm.";
        return;
      }
      var saved = false;
      try {
        localStorage.setItem(KEY, JSON.stringify({ at: Date.now(), v: 1 }));
        saved = true;
      } catch (e) {
        saved = false;
      }
      if (!saved) {
        msg.textContent = "This browser blocks storage, so the site cannot remember the answer. Use this link to go on.";
        var a = document.createElement("a");
        a.href = nextPage();
        a.textContent = "Enter the preview";
        msg.appendChild(document.createTextNode(" "));
        msg.appendChild(a);
        return;
      }
      if (window.AVBVFX && window.AVBVFX.navigate) window.AVBVFX.navigate(nextPage());
      else location.href = nextPage();
    });
    return;
  }

  if (valid) {
    showReminder(at);
    return;
  }

  // The disclosure stays open to all. If storage is blocked, a redirect
  // would loop, so the visitor keeps the trailhead note only.
  if (blocked || OPEN.indexOf(page) !== -1) return;

  location.replace("./confirm.html?next=" + encodeURIComponent(page + location.search));
})();

function showReminder(at) {
  var bar = document.createElement("div");
  bar.className = "gate-bar";
  bar.setAttribute("role", "region");
  bar.setAttribute("aria-label", "Fiction reminder");
  bar.innerHTML =
    "Fiction reminder. You confirmed on " +
    longDate(at) +
    ". The site asks again on " +
    longDate(nextAsk(at)) +
    '. <a href="./disclosure.html">Read the disclosure</a>.';
  document.body.insertBefore(bar, document.body.firstChild);
}

function nextAsk(at) {
  return new Date(at.getTime() + 4 * 7 * 24 * 60 * 60 * 1000);
}

function longDate(d) {
  return d.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
}

function nextPage() {
  var raw = new URLSearchParams(location.search).get("next") || "index.html";
  // Only a local page name is accepted. No outside address, no path.
  if (!/^[a-z0-9][a-z0-9._-]*\.html(\?[^#]*)?$/i.test(raw)) return "index.html";
  return "./" + raw;
}
