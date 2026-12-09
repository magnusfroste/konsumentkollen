/* Jämförpriset – app. Korten är knappar, rösten är förinspelade mp3-filer. */
(function () {
  "use strict";
  const D = window.JAMFOR;
  const $ = (id) => document.getElementById(id);
  const el = {
    start: $("start"), spela: $("spela"), slut: $("slut"), niva: $("niva"),
    hud: $("hud"), fraga: $("fraga"), system: $("system"), karta: $("karta"),
    forklaring: $("forklaring"), nasta: $("nasta"), prickar: $("hudprickar"),
    stjarnor: $("stjarnrad"), ljud: $("ljudknapp"), slutstjarnor: $("slutstjarnor"),
    slutrad: $("slutrad"), slutrubrik: $("slutrubrik"), nivaRad: $("nivarad"),
    nivaRubrik: $("nivarubrik")
  };

  const S = { niva: 0, idx: 0, stjarnor: 0, fel: 0, ljud: true, uppgifter: [], last: false, nastaNiva: 0 };

  /* ---------------- röst ---------------- */
  function säg(text) {
    if (!S.ljud || !text) return;
    if (typeof window.__rost === "function") {
      if (!window.__rost(text)) console.warn("saknar mp3:", text);
    } else console.warn("saknar mp3:", text);
  }
  function tyst() { if (typeof window.__rostStopp === "function") window.__rostStopp(); }

  let ak = null;
  function blip(frekvens, langd) {
    if (!S.ljud) return;
    try {
      ak = ak || new (window.AudioContext || window.webkitAudioContext)();
      const o = ak.createOscillator(), g = ak.createGain();
      o.type = "triangle"; o.frequency.value = frekvens; g.gain.value = 0.06;
      o.connect(g); g.connect(ak.destination); o.start();
      g.gain.exponentialRampToValueAtTime(0.0001, ak.currentTime + (langd || 0.12));
      o.stop(ak.currentTime + (langd || 0.12) + 0.02);
    } catch (e) { /* ljud är inte ett krav */ }
  }

  /* ---------------- ikoner (ritade i kod) ---------------- */
  const IKON = {
    kartong: '<path d="M9 5h14v22H9z"/><path d="M9 5l4-2h10l-4 2M23 5v22"/><path d="M12 11h8M12 15h8"/>',
    pase: '<path d="M7 9h18l-2 18H9z"/><path d="M7 9l3-4h12l3 4"/><path d="M13 15h6"/>',
    flaska: '<path d="M13 3h6v5l3 4v17H10V12l3-4z"/><path d="M10 18h12"/>',
    burk: '<path d="M8 8h16v19H8z"/><ellipse cx="16" cy="8" rx="8" ry="3"/><path d="M8 14h16"/>',
    block: '<path d="M4 12l10-5 14 4-10 5z"/><path d="M4 12v12l14 5V17M18 17l10-5v12l-10 5"/>',
    rulle: '<ellipse cx="16" cy="10" rx="9" ry="4"/><path d="M7 10v14c0 2.2 4 4 9 4s9-1.8 9-4V10"/><ellipse cx="16" cy="10" rx="3" ry="1.5"/>',
    pris: '<path d="M4 16l12-12 12 12-12 12z"/><circle cx="16" cy="16" r="3"/><path d="M16 9v2M16 21v2"/>',
    etikett: '<path d="M6 4h14l6 6v18H6z"/><path d="M11 12h10M11 17h10M11 22h6"/>',
    datum: '<rect x="4" y="7" width="24" height="21" rx="3"/><path d="M4 14h24M11 4v6M21 4v6"/><path d="M10 19h4M18 19h4M10 24h4"/>',
    reklam: '<path d="M4 14v6h5l11 6V8L9 14z"/><path d="M20 12q4 4 0 8M9 20v6"/>'
  };
  function ikon(namn) {
    return '<svg viewBox="0 0 32 32" aria-hidden="true" focusable="false">' +
      (IKON[namn] || IKON.skap) + "</svg>";
  }

  /* ---------------- Kotten ---------------- */
  function kotten(uttryck) {
    const mun = {
      glad: '<path d="M46 66 q14 12 28 0" stroke="#3b2f22" stroke-width="4" fill="none" stroke-linecap="round"/>',
      tanker: '<path d="M48 68 q13 5 24 0" stroke="#3b2f22" stroke-width="4" fill="none" stroke-linecap="round"/>',
      hejar: '<path d="M45 64 q15 16 30 0" stroke="#3b2f22" stroke-width="4" fill="none" stroke-linecap="round"/>',
      firar: '<path d="M45 63 q15 18 30 0 z" fill="#c0563b" stroke="#3b2f22" stroke-width="2.5"/>',
      lyssnar: '<ellipse cx="60" cy="67" rx="6" ry="7" fill="#3b2f22"/>'
    }[uttryck] || "";
    const ögon = uttryck === "tanker"
      ? '<circle cx="49" cy="52" r="4.5" fill="#3b2f22"/><circle cx="71" cy="52" r="4.5" fill="#3b2f22"/><path d="M44 43 q5-4 10 0" stroke="#3b2f22" stroke-width="2.5" fill="none"/><path d="M66 43 q5-4 10 0" stroke="#3b2f22" stroke-width="2.5" fill="none"/>'
      : '<circle cx="49" cy="52" r="5.5" fill="#3b2f22"/><circle cx="71" cy="52" r="5.5" fill="#3b2f22"/><circle cx="50.5" cy="50" r="1.8" fill="#fff"/><circle cx="72.5" cy="50" r="1.8" fill="#fff"/>';
    const armar = (uttryck === "hejar" || uttryck === "firar")
      ? '<path d="M30 70 q-14 -8 -18 -22" stroke="#6b4a2f" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M90 70 q14 -8 18 -22" stroke="#6b4a2f" stroke-width="6" fill="none" stroke-linecap="round"/>'
      : '<path d="M32 78 q-12 6 -14 16" stroke="#6b4a2f" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M88 78 q12 6 14 16" stroke="#6b4a2f" stroke-width="6" fill="none" stroke-linecap="round"/>';
    const stjarnor = uttryck === "firar"
      ? '<path d="M20 26 l3 7 7 1 -5 5 1 7 -6-3 -6 3 1-7 -5-5 7-1z" fill="#e8b53a"/><path d="M100 20 l3 7 7 1 -5 5 1 7 -6-3 -6 3 1-7 -5-5 7-1z" fill="#e8b53a"/>'
      : "";
    return `<svg viewBox="0 0 120 130" role="img" aria-label="Kotten">${stjarnor}
      ${armar}
      <ellipse cx="60" cy="86" rx="30" ry="34" fill="#8a5a34"/>
      <ellipse cx="60" cy="86" rx="30" ry="34" fill="none" stroke="#6b4a2f" stroke-width="3"/>
      <path d="M34 74 q12 6 24 2 M36 88 q12 6 24 2 M38 102 q10 5 22 2 M62 76 q12 4 24-2 M64 90 q12 4 24-2 M66 104 q10 3 20 0" stroke="#6b4a2f" stroke-width="3" fill="none" stroke-linecap="round"/>
      <ellipse cx="60" cy="56" rx="26" ry="22" fill="#f0d3ae"/>
      <path d="M34 50 q-8 -14 6 -20 q-2 10 6 14" fill="#8a5a34"/>
      <path d="M86 50 q8 -14 -6 -20 q2 10 -6 14" fill="#8a5a34"/>
      ${ögon}${mun}
      <circle cx="38" cy="62" r="4" fill="#e79a86" opacity=".55"/>
      <circle cx="82" cy="62" r="4" fill="#e79a86" opacity=".55"/>
    </svg>`;
  }

  /* ---------------- spel ---------------- */
  function uppgifterINiva(n) { return D.UPPGIFTER.filter((u) => u.niva === n); }

  function startaNiva(n) {
    S.niva = n; S.idx = 0;
    S.uppgifter = uppgifterINiva(n);
    el.niva.hidden = true; el.slut.hidden = true; el.start.hidden = true;
    el.hud.hidden = false; el.spela.hidden = false;
    if (window.skolappar && window.skolappar.event) window.skolappar.event("level", n + 1);
    tyst();
    säg(D.NIVÅER[n].intro);
    visaUppgift();
  }

  function visaUppgift() {
    const u = S.uppgifter[S.idx];
    S.fel = 0; S.last = false;
    el.fraga.textContent = u.fraga;
    el.system.textContent = u.system;
    el.forklaring.hidden = true; el.forklaring.textContent = "";
    el.nasta.hidden = true;
    ritaKarta();
    ritaPrickar();
    säg(u.fraga);
    if (window.skolappar && window.skolappar.event) window.skolappar.event("round_start");
  }

  function ritaKarta() {
    const u = S.uppgifter[S.idx];
    el.karta.innerHTML = "";
    u.noder.forEach((nod, i) => {
      if (i) {
        const p = document.createElement("span");
        p.className = "pil"; p.setAttribute("aria-hidden", "true"); p.textContent = "→";
        el.karta.appendChild(p);
      }
      const b = document.createElement("button");
      b.type = "button";
      b.className = "nod";
      b.setAttribute("aria-label", nod.namn + (nod.detalj ? ", " + nod.detalj : ""));
      b.innerHTML = '<span class="ik">' + ikon(nod.ikon) + "</span><span class=\"nm\">" + nod.namn +
        "</span>" + (nod.detalj ? '<span class="dt">' + nod.detalj + "</span>" : "");
      b.addEventListener("click", () => valj(i, b));
      el.karta.appendChild(b);
    });
  }

  function ritaPrickar() {
    el.prickar.innerHTML = "";
    S.uppgifter.forEach((_, i) => {
      const i2 = document.createElement("i");
      if (i < S.idx) i2.className = "klar";
      if (i === S.idx) i2.className = "nu";
      el.prickar.appendChild(i2);
    });
    el.stjarnor.textContent = "★ " + S.stjarnor;
  }

  function valj(i, knapp) {
    if (S.last) return;
    const u = S.uppgifter[S.idx];
    if (i === u.ratt) {
      S.last = true;
      knapp.classList.add("ratt");
      blip(660);
      if (S.fel === 0) S.stjarnor++;
      el.stjarnor.textContent = "★ " + S.stjarnor;
      el.forklaring.textContent = D.RATT + " " + u.forklaring;
      el.forklaring.hidden = false;
      el.nasta.hidden = false;
      Array.from(el.karta.querySelectorAll(".nod")).forEach((b) => { b.disabled = true; });
      blip(880, 0.16);
      säg(D.RATT + " " + u.forklaring);
      if (window.skolappar && window.skolappar.event) {
        window.skolappar.event("round_done", Math.round(((S.idx + 1) / S.uppgifter.length) * 100));
      }
    } else {
      S.fel++;
      knapp.classList.add("fel");
      blip(180, 0.18);
      setTimeout(() => knapp.classList.remove("fel"), 700);
      if (S.fel === 1) säg(D.FEL1);
      else {
        säg(D.FEL2);
        const rattKnapp = el.karta.querySelectorAll(".nod")[u.ratt];
        if (rattKnapp) rattKnapp.classList.add("puls");
      }
    }
  }

  function nasta() {
    S.idx++;
    if (S.idx < S.uppgifter.length) { visaUppgift(); return; }
    tyst();
    if (S.niva < D.NIVÅER.length - 1) {
      el.spela.hidden = true; el.hud.hidden = true;
      el.nivaRubrik.textContent = "Snyggt!";
      el.nivaRad.textContent = D.NIVÅ_KLAR;
      $("kottenniva").innerHTML = kotten("hejar");
      el.niva.hidden = false;
      säg(D.NIVÅ_KLAR);
      S.nastaNiva = S.niva + 1;
    } else {
      el.spela.hidden = true; el.hud.hidden = true;
      el.slutstjarnor.textContent = "★ " + S.stjarnor + " av " + D.UPPGIFTER.length;
      el.slutrubrik.textContent = D.ALLA_KLARA;
      el.slutrad.textContent = D.SLUT_RAD;
      $("kottenslut").innerHTML = kotten("firar");
      el.slut.hidden = false;
      säg(D.ALLA_KLARA + " " + D.SLUT_RAD);
    }
  }

  function borja() {
    S.stjarnor = 0; S.niva = 0;
    el.stjarnor.textContent = "★ 0";
    tyst();
    startaNiva(0);
  }

  function ljudLage() {
    el.ljud.textContent = S.ljud ? "🔊" : "🔇";
    el.ljud.setAttribute("aria-label", S.ljud ? "Stäng av ljud" : "Sätt på ljud");
  }
  el.ljud.addEventListener("click", () => {
    S.ljud = !S.ljud;
    ljudLage();
    if (!S.ljud) tyst();
    else säg(D.NIVÅER[S.niva].intro);
    if (!S.ljud && window.skolappar && window.skolappar.event) window.skolappar.event("sound_off");
  });

  $("spelaknapp").addEventListener("click", borja);
  $("igenknapp").addEventListener("click", borja);
  $("fortsattknapp").addEventListener("click", () => startaNiva(S.nastaNiva));
  el.nasta.addEventListener("click", nasta);

  $("kottenstart").innerHTML = kotten("tanker");
  ljudLage();

  /* dev/testkrok */
  window.__spel = {
    S, startaNiva, visaUppgift, nasta, valjNod: (i) => {
      const b = el.karta.querySelectorAll(".nod")[i];
      if (b) valj(i, b);
    },
    rattIndex: () => S.uppgifter[S.idx].ratt,
    kotten
  };
})();
