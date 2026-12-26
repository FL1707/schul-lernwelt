// ---------- NaWi: Lunge und Luftsäcke zum Antippen (Lernteil) ----------
EXT.lernen = (ch, c) => c.querySelectorAll('[data-w="lungs"]').forEach(wLungs);
function wLungs(host){
  host.innerHTML = `<div class="dg lungw">${diagramSvg("lungs", "plain")}</div><div class="row center"><button class="btn" data-s="in">⬇ Einatmen</button><button class="btn ghost" data-s="out">⬆ Ausatmen</button></div><div class="fb lcap"></div>`;
  const caps = { in:"<b>Einatmen:</b> Die Luft strömt durch die Luftröhre in die <b>Lunge</b> und in die <b>Luftsäcke</b> – sie füllen sich mit Luft. So kann der Vogel mehr Luft einatmen, als in seine Lunge passt.",
                 out:"<b>Ausatmen:</b> Die Luft strömt wieder hinaus – Lunge und Luftsäcke werden kleiner." };
  const w = $(".lungw", host), cap = $(".lcap", host);
  const set = st => { w.classList.toggle("in", st === "in"); cap.innerHTML = caps[st]; cap.className = "fb lcap " + (st === "in" ? "blue" : "ok");
    host.querySelectorAll("[data-s]").forEach(b => b.className = "btn" + (b.dataset.s === st ? "" : " ghost")); };
  host.querySelectorAll("[data-s]").forEach(b => b.onclick = () => set(b.dataset.s));
  cap.className = "fb maybe lcap"; cap.innerHTML = "Tippe auf „Einatmen“ und „Ausatmen“ und schau, was mit den Luftsäcken passiert.";
}
