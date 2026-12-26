// ================= CREDIT-KONTO: ein Konto pro Kind über alle Fächer =================
// Jedes Fach speichert die dort verdienten Credits im eigenen Lernstand. Das Konto ist die Summe über alle Fächer.
// Ein Kind wird am Namen erkannt (Groß-/Kleinschreibung egal). Neues Fach oder neues Thema: hier eine Zeile ergänzen, alte Zeilen stehen lassen.
const KONTO_FAECHER = [
  { fach:"deutsch", prof:"deutsch-profile-v1", prog:"deutsch-maerchen-grammatik-v1" },
  { fach:"nawi", prof:"nawi-profile-v1", prog:"nawi-voegel-v1" },
  { fach:"gewi", prof:"gewi-profile-v1", prog:"gewi5-lernplattform-v1" },
  { fach:"gewi", prof:"gewi-profile-v1", prog:"gewi-steinzeit-v1" } ];
const Konto = (() => {
  const lies = k => { try { return JSON.parse(localStorage.getItem(k) || "null"); } catch(e) { return null; } };
  const gleich = (a, b) => String(a).trim().toLowerCase() === String(b).trim().toLowerCase();
  const kinder = f => (lies(f.prof) || { list:[] }).list || [];
  // alle Lernstände eines Kindes: [{ fach, key, P }]
  const staende = name => KONTO_FAECHER.flatMap(f => kinder(f).filter(k => gleich(k.name, name)).map(k => ({ fach:f.fach, key:f.prog + ":" + k.id, P:lies(f.prog + ":" + k.id) || {} })));
  const summe = P => P.creditSumme == null ? P.credits || 0 : P.creditSumme;
  return { staende, gleich,
    namen:() => KONTO_FAECHER.flatMap(kinder).map(k => k.name.trim()).filter((n, i, l) => l.findIndex(x => gleich(x, n)) === i),
    stand:name => staende(name).reduce((s, x) => s + (x.P.credits || 0), 0),
    gesamt:name => staende(name).reduce((s, x) => s + summe(x.P), 0),
    // n Credits ausgeben, wenn nötig aus mehreren Fächern zusammen; false = zu wenig
    zahle(name, n, zuerst){ const l = staende(name).sort((a, b) => (b.key === zuerst) - (a.key === zuerst)); if(l.reduce((s, x) => s + (x.P.credits || 0), 0) < n) return false;
      for(const x of l){ const t = Math.min(n, x.P.credits || 0); if(t <= 0) continue; x.P.creditSumme = summe(x.P); x.P.credits -= t; n -= t; localStorage.setItem(x.key, JSON.stringify(x.P)); } return true; },
    zahl(n){ const g = Math.floor(n), b = ["", "¼", "½", "¾"][Math.round((n - g) * 4)]; return b ? (g || "") + b : String(g); } };
})();
