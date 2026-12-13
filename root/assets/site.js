// A Voice Beyond the Veil - page behaviour.
// Two things only: open a redaction, and look up a record. Everything else is HTML.

// The registry holds three invented vehicles. This is a static demo of the page type.
// Real builds read the same records from the content pack, not from this file.
const REGISTRY = [
  {
    vin: "1KX2218M4VE008441",
    plate: "MUN-4471",
    make: "Sable Meridian 240",
    owner: "Vantage Recovery Group",
    status: "Registration lapsed 12 May 1999. Company dissolved 3 November 1999.",
    file: "casefile.html",
  },
  {
    vin: "2TR8804J9PC117730",
    plate: "CIV-2210",
    make: "Halloway R-6 flatbed",
    owner: "Halloway & Sons Haulage",
    status: "Active. Lien recorded 4 April 2001 to Kessler Municipal Credit Union.",
    file: null,
  },
  {
    vin: "5BX1120D5SE339021",
    plate: "MUN-0192",
    make: "Vollen A3 sedan",
    owner: "City of Kessler, Fleet Services",
    status: "Active. Transfer to auction authorised 30 July 2001.",
    file: null,
  },
];

function openRedactions(root = document) {
  root.querySelectorAll(".redact").forEach((el) => {
    if (el.dataset.ready) return;
    el.dataset.ready = "1";
    el.setAttribute("tabindex", "0");
    el.setAttribute("role", "button");
    el.setAttribute("aria-expanded", "false");
    const toggle = () => {
      const open = el.classList.toggle("is-open");
      el.setAttribute("aria-expanded", open ? "true" : "false");
    };
    el.addEventListener("click", toggle);
    el.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        toggle();
      }
    });
  });
}

function wireRegistry() {
  const form = document.querySelector("[data-registry]");
  const out = document.querySelector("[data-registry-result]");
  if (!form || !out) return;

  const render = (rows, query) => {
    if (!rows.length) {
      out.innerHTML =
        '<p class="empty">No record matches <span class="mono">' +
        escapeHtml(query) +
        "</span>. The registry lists vehicles of 1996 or later. Filed records before that year are held at the county office and are not published here.</p>";
      return;
    }
    const body = rows
      .map(
        (r) =>
          "<tr><td class=\"mono\">" + escapeHtml(r.vin) + "</td><td class=\"mono\">" + escapeHtml(r.plate) +
          "</td><td>" + escapeHtml(r.make) + "</td><td>" + escapeHtml(r.owner) + "</td><td>" + escapeHtml(r.status) +
          "</td><td>" + (r.file ? '<a href="./' + r.file + '">Case file</a>' : "&mdash;") + "</td></tr>",
      )
      .join("");
    out.innerHTML =
      '<table class="table"><caption>1 record returned</caption><thead><tr>' +
      "<th>VIN</th><th>Plate</th><th>Vehicle</th><th>Registered keeper</th><th>Status</th><th>Record</th>" +
      "</tr></thead><tbody>" + body + "</tbody></table>";
  };

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const input = form.querySelector('input[name="vin"]');
    const q = (input.value || "").trim().toUpperCase();
    if (!q) {
      out.innerHTML = '<p class="empty">Enter a VIN or a plate number.</p>';
      return;
    }
    render(
      REGISTRY.filter((r) => r.vin.includes(q) || r.plate.includes(q)),
      q,
    );
  });
}

// The WhoIs tool reads five invented names. It looks up nothing outside this site.
const WHOIS = [
  {
    name: "kesslerrecords.kc",
    holder: "Kessler County Records Office",
    taken: "12 Jan 1996",
    changed: "03 Nov 2001",
    status: "Active. Public record.",
    ns: "ns1.ksr-dns.kc / ns2.ksr-dns.kc",
    note: "Holds the public index. The office answers name questions in writing only.",
  },
  {
    name: "vantage-recovery.kc",
    holder: "Vantage Recovery Group",
    taken: "07 Jun 1997",
    changed: "03 Nov 1999",
    status: "Closed. Holder dissolved.",
    ns: "ns1.meridian.kc",
    note: "The name froze on dissolution. The office keeps the record for lien checks.",
  },
  {
    name: "halloway-haulage.kc",
    holder: "Halloway & Sons Haulage",
    taken: "22 Mar 1996",
    changed: "04 Apr 2001",
    status: "Active. Lien recorded.",
    ns: "ns1.meridian.kc / ns3.meridian.kc",
    note: "Lien held by Kessler Municipal Credit Union.",
  },
  {
    name: "line04.kc",
    holder: "Kessler Municipal Light",
    taken: "18 Sep 1998",
    changed: "06 Aug 2001",
    status: "Active. Status page only.",
    ns: "ns1.kml.kc",
    note: "Line 04 restored on 6 August 2001, after nine days.",
  },
  {
    name: "curators.kc",
    holder: "Not published",
    taken: "&mdash;",
    changed: "&mdash;",
    status: "No public record.",
    ns: "&mdash;",
    note: "The query is logged. The office has nothing to add.",
  },
];

function wireWhois() {
  const form = document.querySelector("[data-whois]");
  const out = document.querySelector("[data-whois-result]");
  if (!form || !out) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const input = form.querySelector('input[name="domain"]');
    const q = (input.value || "")
      .trim()
      .toLowerCase()
      .replace(/^https?:\/\//, "")
      .replace(/^www\./, "")
      .split("/")[0];

    if (!q) {
      out.innerHTML = '<p class="empty">Enter a name.</p>';
      return;
    }

    const r = WHOIS.find((x) => x.name === q);
    if (!r) {
      out.innerHTML =
        '<p class="empty">No public record for <span class="mono">' +
        escapeHtml(q) +
        '</span>. The office holds five example names in this preview.</p>';
      return;
    }

    out.innerHTML =
      '<div class="doc" style="margin-top:22px"><div class="doc__head">' +
      '<span class="doc__crest" aria-hidden="true"></span>' +
      '<p class="doc__office">Name record &middot; ' +
      escapeHtml(r.name) +
      "</p><p class=\"doc__sub\">Kessler County Records Office &middot; example set</p></div>" +
      '<div class="doc__body"><dl class="meta-grid" style="margin-bottom:16px">' +
      "<dt>Holder</dt><dd>" + escapeHtml(r.holder) + "</dd>" +
      "<dt>Taken</dt><dd>" + r.taken + "</dd>" +
      "<dt>Changed</dt><dd>" + r.changed + "</dd>" +
      "<dt>Status</dt><dd>" + escapeHtml(r.status) + "</dd>" +
      "<dt>Nameservers</dt><dd class=\"mono\" style=\"font-size:12px\">" + r.ns + "</dd>" +
      "</dl><p>" + escapeHtml(r.note) + "</p></div>" +
      '<div class="doc__foot"><span>Returned 1 of 5 &middot; preview copy</span><span>Query not sent</span></div></div>';
  });
}

function wireNoticeList() {
  const form = document.querySelector("[data-notice-list]");
  const out = document.querySelector("[data-notice-msg]");
  if (!form || !out) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const input = form.querySelector('input[name="email"]');
    const value = (input.value || "").trim();
    if (!/^\S+@\S+\.\S+$/.test(value)) {
      out.textContent = "Enter an address in the form name@host.";
      return;
    }
    out.textContent = "The list is not live. Nothing was sent, and no address was saved.";
    input.value = "";
  });
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
}

openRedactions();
wireRegistry();
wireWhois();
wireNoticeList();
