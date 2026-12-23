// Rückweg zum RPG-Tisch (rpg.spielrebellen.de)
// Öffnet der RPG-Tisch diesen Generator, hängt er seine Adresse an: #…&zurueck=<Adresse>. Dann zeigt diese Seite
// unten links „Zurück zum Spieltisch“. Der Knopf schließt dieses Fenster, damit der Browser wieder den Tab mit dem
// Tisch zeigt; geht das nicht (z. B. Seite direkt geöffnet), führt er in diesem Tab zum Tisch.
// Ein Generator kann vorher noch speichern: window.rpgVorZurueck = function () { …; return true | false | Promise; }
(function () {
  "use strict";
  var OK = /^(https:\/\/rpg\.spielrebellen\.de|http:\/\/localhost(:\d+)?)(\/[^\s]*)?$/;
  var KEY = "rpg-zurueck";
  var ziel = null;
  try {
    var h = location.hash.slice(1);
    if (h.indexOf("zurueck=") >= 0) {
      var teile = h.split("&"), rest = [];
      teile.forEach(function (t) {
        if (t.indexOf("zurueck=") === 0) { var z = decodeURIComponent(t.slice(8)); if (OK.test(z)) ziel = z; }
        else if (t) rest.push(t);
      });
      // Parameter aus der Adresse nehmen, den Rest (z. B. #neu) für den Generator stehen lassen
      history.replaceState(null, "", location.pathname + location.search + (rest.length ? "#" + rest.join("&") : ""));
      if (ziel) sessionStorage.setItem(KEY, ziel);
    }
    if (!ziel) ziel = sessionStorage.getItem(KEY);
  } catch (e) { /* ohne Speicher: nur dieser Aufruf */ }
  if (!ziel || !OK.test(ziel)) return;

  function weiter() {
    // Vom Tisch geöffnet: Fenster schließen, der Browser zeigt den Tisch wieder
    try { if (window.opener && !window.opener.closed) { try { window.opener.focus(); } catch (e) {} window.close(); } } catch (e) {}
    // Noch offen (Fenster nicht per Skript geöffnet): in diesem Tab zum Tisch
    setTimeout(function () { location.href = ziel; }, 300);
  }
  function zurueck() {
    var vor = typeof window.rpgVorZurueck === "function" ? window.rpgVorZurueck() : true;
    // Der Generator darf vorher speichern (auch asynchron); false bricht ab
    Promise.resolve(vor).then(function (ok) { if (ok !== false) weiter(); }, weiter);
  }

  function knopf() {
    if (document.getElementById("rpg-zurueck")) return;
    var b = document.createElement("button");
    b.id = "rpg-zurueck"; b.type = "button";
    b.textContent = "← Zurück zum Spieltisch";
    b.title = "Zurück zum RPG-Tisch – gespeicherte Charaktere erscheinen dort in der Liste";
    b.setAttribute("style", "position:fixed;left:16px;bottom:16px;z-index:2147483000;padding:10px 16px;border-radius:999px;border:2px solid #f0d48a;" +
      "background:#1b1824;color:#f0d48a;font:600 15px/1.2 system-ui,sans-serif;cursor:pointer;box-shadow:0 6px 24px rgba(0,0,0,.45)");
    b.addEventListener("click", zurueck);
    document.body.appendChild(b);
    // Beim Drucken nicht mitdrucken
    var st = document.createElement("style"); st.textContent = "@media print{#rpg-zurueck{display:none!important}}"; document.head.appendChild(st);
  }
  if (document.body) knopf(); else document.addEventListener("DOMContentLoaded", knopf);
})();
