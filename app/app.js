/* Horecrew mobile - fil d'offres en deux onglets.
   Emplois = CDI / CDD. Extras & urgences = Extra, Flexi-job, Étudiant.
   Offres triées de la plus récente à la plus ancienne. Aucune recherche. */
(function () {
  "use strict";

  var DATA_URL = "../data/offres.json";
  var SITE_URL = "../";
  var WA_NUMBER = "32470123456"; // numéro de démonstration
  var H = 3600 * 1000;
  var STABLE = ["CDI", "CDD"];
  var TAB_KEY = "horecrew_onglet";

  var list = document.getElementById("liste");
  var tabs = Array.prototype.slice.call(document.querySelectorAll('[role="tab"]'));
  var offres = [];
  var current = initialTab();

  function initialTab() {
    var h = location.hash.replace("#", "");
    if (h === "extras" || h === "emplois") return h;
    try { var saved = localStorage.getItem(TAB_KEY); if (saved === "extras") return saved; } catch (e) { /* stockage indisponible */ }
    return "emplois";
  }

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function groupOf(o) { return STABLE.indexOf(o.contrat) !== -1 ? "emplois" : "extras"; }

  function ago(ts) {
    var h = Math.floor((Date.now() - ts) / H);
    if (h < 1) return "À l'instant";
    if (h < 24) return "Il y a " + h + " h";
    var d = Math.floor(h / 24);
    return d === 1 ? "Hier" : "Il y a " + d + " j";
  }

  function dayLabel(ts) {
    var h = (Date.now() - ts) / H;
    if (h < 24) return "Aujourd'hui";
    if (h < 48) return "Hier";
    if (h < 7 * 24) return "Cette semaine";
    return "Plus ancien";
  }

  function payText(o) {
    return o.unite === "h" ? o.salaire + "/h" : o.salaire + "/mois";
  }

  function waLink(o) {
    var msg = "Bonjour, je suis intéressé·e par l'offre « " + o.titre + " » chez " + o.etablissement + " (" + o.ville + "), vue sur Horecrew.";
    return "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(msg);
  }

  var WA_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20.5l1.6-5.2A8.5 8.5 0 1 1 21 11.5z"/></svg>';

  function card(o) {
    var extra = groupOf(o) === "extras";
    var urgent = !!o.urgence;
    return '<article class="job' + (extra && urgent ? " is-urgent" : "") + '">' +
      '<div class="job-head"><div class="job-main">' +
        "<h2>" + esc(o.titre) + "</h2>" +
        '<p class="co">' + esc(o.etablissement) + " · " + esc(o.ville) + "</p>" +
      '</div><span class="ago">' + esc(ago(o.at)) + "</span></div>" +
      '<div class="meta"><span class="pay">' + esc(payText(o)) + "</span>" +
        '<span class="tag' + (extra ? "" : " stable") + '">' + esc(o.contrat) + "</span>" +
        '<span class="tag">' + esc(o.horaire) + "</span>" +
        (urgent ? '<span class="tag urgent">' + esc(o.urgence) + "</span>" : "") +
      "</div>" +
      '<div class="actions">' +
        '<a class="btn btn-apply" href="' + SITE_URL + "#postuler-" + encodeURIComponent(o.id) + '">' + (extra ? "Je suis dispo" : "Postuler en 30 s") + "</a>" +
        '<a class="btn btn-wa" href="' + esc(waLink(o)) + '" target="_blank" rel="noopener" aria-label="Contacter via WhatsApp pour ' + esc(o.titre) + '">' + WA_ICON + "</a>" +
      "</div></article>";
  }

  function render() {
    tabs.forEach(function (t) {
      var on = t.dataset.tab === current;
      t.setAttribute("aria-selected", on ? "true" : "false");
      t.tabIndex = on ? 0 : -1;
      if (on) list.setAttribute("aria-labelledby", t.id);
    });
    var items = offres.filter(function (o) { return groupOf(o) === current; });
    if (!items.length) {
      list.innerHTML = '<p class="state">Aucune offre pour le moment. Revenez un peu plus tard.</p>';
      return;
    }
    var html = "", lastDay = "";
    items.forEach(function (o) {
      var d = dayLabel(o.at);
      if (d !== lastDay) { html += '<h2 class="day">' + d + "</h2>"; lastDay = d; }
      html += card(o);
    });
    html += '<p class="end">Vous avez tout vu. Nouvelles offres chaque jour.</p>';
    list.innerHTML = html;
  }

  function select(tab, focus) {
    if (tab === current) return;
    current = tab;
    try { localStorage.setItem(TAB_KEY, tab); } catch (e) { /* stockage indisponible */ }
    if (history.replaceState) history.replaceState(null, "", "#" + tab);
    render();
    window.scrollTo(0, 0);
    if (focus) document.getElementById("tab-" + tab).focus();
  }

  tabs.forEach(function (t, i) {
    t.addEventListener("click", function () { select(t.dataset.tab, false); });
    t.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        e.preventDefault();
        var next = tabs[(i + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length];
        select(next.dataset.tab, true);
      }
    });
  });

  function load() {
    return fetch(DATA_URL, { cache: "no-cache" })
      .then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); })
      .then(function (data) {
        var now = Date.now();
        offres = (data.offres || []).map(function (o) {
          var copy = Object.assign({}, o);
          copy.at = o.publiee_le ? Date.parse(o.publiee_le) : now - (o.age_h || 0) * H;
          return copy;
        }).filter(function (o) {
          return !o.expire_h || now - o.at < o.expire_h * H;
        }).sort(function (a, b) { return b.at - a.at; });
        document.querySelector('[data-count="emplois"]').textContent = offres.filter(function (o) { return groupOf(o) === "emplois"; }).length;
        document.querySelector('[data-count="extras"]').textContent = offres.filter(function (o) { return groupOf(o) === "extras"; }).length;
        list.setAttribute("aria-busy", "false");
        render();
      })
      .catch(function () {
        list.setAttribute("aria-busy", "false");
        list.innerHTML = '<p class="state">Impossible de charger les offres. Vérifiez votre connexion puis rechargez la page.</p>';
      });
  }

  load();

  if ("serviceWorker" in navigator && location.protocol === "https:") {
    navigator.serviceWorker.register("sw.js").catch(function () { /* l'app marche aussi sans */ });
  }
})();
