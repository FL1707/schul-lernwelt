// Alte Links auf ein Kapitel des früheren Themas (z. B. #himmel) gehen dorthin weiter.
if(["gewi","bereiche","quellen","himmel","kontinente","meere","erde","mensch"].includes(location.hash.slice(1).split(":")[0])) location.replace("erde-und-mensch/" + location.hash);

// ================= Übungstyp „spur“: Lesespur mit Landkarte (Geschichte und Karte selbst gemacht) =================
// Der Text der Geschichte (SPUREN) steht in content.js. weg = richtige Reihenfolge der Orte, SPUR_ORT = Platz der Nummern auf der Karte.
function spurKarte(){
  const L = 'stroke="#3a2c20" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"';
  // Figur: Haut, Haare und Fellkleid; arm = Pfade der Arme
  const mensch = (x, y, haar, kleid, arme, k = 1, extra = "") => `<g transform="translate(${x},${y}) scale(${k})"><path d="M-9,34 V54 M9,34 V54" stroke="#3a2c20" stroke-width="12" stroke-linecap="round"/><path d="M-9,34 V54 M9,34 V54" stroke="#e2b48c" stroke-width="6" stroke-linecap="round"/><path d="M-12,-2 H12 L19,38 L9,34 L0,40 L-9,34 L-19,38 Z" fill="${kleid}" ${L}/><path d="${arme}" fill="none" stroke="#3a2c20" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/><path d="${arme}" fill="none" stroke="#e2b48c" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><circle cy="-17" r="15" fill="#e2b48c" ${L}/><path d="M-16,-10 C-22,-40 22,-40 16,-10 C12,-20 4,-24 -4,-23 C-10,-22 -14,-18 -16,-10 Z" fill="${haar}" ${L}/><circle cx="-5" cy="-14" r="2" fill="#25232b"/><circle cx="6" cy="-14" r="2" fill="#25232b"/>${extra}</g>`;
  const zelt = (x, y, k, haut) => `<g transform="translate(${x},${y}) scale(${k})">${haut ? `<path d="M0,-92 L62,24 H-62 Z" fill="#b98a58" ${L}/><path d="M0,-70 L18,24 H-18 Z" fill="#4a3422" ${L}/><path d="M-26,-30 l-12,24 M30,-28 l10,22" stroke="#8a5a34" stroke-width="5" stroke-linecap="round"/>` : `<path d="M-58,24 L8,-100 M58,24 L-8,-100 M-20,24 L3,-100 M24,24 L-2,-100" stroke="#3a2c20" stroke-width="10" stroke-linecap="round"/><path d="M-58,24 L8,-100 M58,24 L-8,-100 M-20,24 L3,-100 M24,24 L-2,-100" stroke="#a3703f" stroke-width="5" stroke-linecap="round"/>`}<path d="M-8,-104 L4,-84 M8,-104 L-4,-84" ${L}/></g>`;
  const birke = (x, y) => `<g transform="translate(${x},${y})"><path d="M-9,60 L-6,-60 H6 L9,60 Z" fill="#fff" ${L}/><path d="M-6,-30 h7 M0,-8 h7 M-7,14 h8 M1,36 h7" stroke="#3a2c20" stroke-width="4"/><path d="M0,-130 C44,-130 58,-86 40,-62 C24,-40 -24,-40 -40,-62 C-58,-86 -44,-130 0,-130 Z" fill="#8cc06a" ${L}/></g>`;
  const mammut = `<g transform="translate(590,84)"><path d="M-46,30 V52 M-24,32 V52 M18,32 V52 M38,30 V52" stroke="#3a2c20" stroke-width="16"/><path d="M-60,34 C-66,-10 -36,-26 -6,-22 C6,-46 44,-44 54,-16 C62,4 56,24 44,34 Z" fill="#8a4a2a" ${L}/><path d="M54,-4 C70,16 62,36 74,44" stroke="#3a2c20" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M54,-4 C70,16 62,36 74,44" stroke="#8a4a2a" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M48,10 C58,36 80,34 88,14 C78,22 66,20 60,6 Z" fill="#fff4d6" ${L}/><circle cx="36" cy="-12" r="3" fill="#25232b"/></g>`;
  return `<rect width="900" height="640" fill="#cfe6f2"/><path d="M0,150 C160,96 300,150 470,128 C640,108 760,120 900,150 V640 H0 Z" fill="#c9d99a"/><path d="M0,330 C240,290 620,330 900,300 V640 H0 Z" fill="#b7cc85"/>
    <path d="M0,128 L70,52 L128,112 L180,70 L262,138 L0,166 Z" fill="#a9bccb"/><path d="M70,52 l-24,27 18,-2 10,9 20,-10 z M180,70 l-18,17 18,2 16,2 z" fill="#fff"/>
    <!-- Fluss -->
    <path d="M900,214 C780,214 700,236 640,290 C590,336 600,392 660,430 C720,470 820,470 900,486 V404 C830,400 760,388 720,364 C692,344 700,322 740,304 C790,284 850,280 900,282 Z" fill="#6fb6dd" ${L}/><path d="M770,240 q12,-8 24,0 t24,0 M690,410 q12,-8 24,0 t24,0 M820,440 q12,-8 24,0 t24,0" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>
    ${mammut}
    <!-- Höhle -->
    <path d="M690,190 C690,90 740,40 800,44 C856,30 900,60 900,70 V200 Z" fill="#9a938c" ${L}/><path d="M742,190 C740,120 776,84 818,88 C860,92 880,130 878,194 Z" fill="#efe0c4" ${L}/><path d="M770,140 q14,-12 30,-4 l8,-8 4,10 -8,6 v14 M776,140 v16 M790,142 v14" stroke="#a5522b" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M830,122 v14 M824,120 v12 M836,120 v12 M842,126 l-2,10 M818,130 l6,8" stroke="#25232b" stroke-width="4" stroke-linecap="round"/><ellipse cx="832" cy="141" rx="10" ry="8" fill="#25232b"/>
    <!-- Zelte -->
    ${zelt(110,300,1,1)}${mensch(196,286,"#cfcac2","#8a5a34","M-12,6 L-26,22 M12,6 L26,22",.85)}<path d="M176,330 h44 a9,9 0 0 1 0,18 h-44 a9,9 0 0 1 0,-18 z" fill="#7b5530" ${L}/>
    ${zelt(340,574,.72,0)}
    <!-- Birke mit Vater -->
    ${birke(330,236)}${mensch(384,246,"#5a3825","#a0683c","M-12,6 L-36,-4 M-12,12 L-34,18",.9,'<path d="M-14,-10 C-12,4 12,4 14,-10 C8,-4 -8,-4 -14,-10 Z" fill="#5a3825"/>')}
    <!-- Lagerfeuer -->
    <path d="M420,440 L484,460 M484,440 L420,460" stroke="#3a2c20" stroke-width="14" stroke-linecap="round"/><path d="M420,440 L484,460 M484,440 L420,460" stroke="#8a5a34" stroke-width="7" stroke-linecap="round"/><path d="M452,366 C474,392 488,412 476,436 C468,452 436,452 428,436 C420,418 434,408 436,392 C444,398 450,386 452,366 Z" fill="#f28a2e" ${L}/><path d="M454,404 C466,418 468,430 460,440 H444 C438,428 448,420 454,404 Z" fill="#ffd84a"/>${mensch(530,412,"#2f2a28","#7b4a2b","M-12,6 L-32,12 M12,6 L22,24",.9)}
    <!-- Rentier wird zerlegt -->
    <path d="M150,470 C160,444 232,440 254,458 C262,476 240,488 200,488 C168,488 146,486 150,470 Z" fill="#8f6c53" ${L}/><path d="M250,462 C266,448 286,456 294,468 C288,480 268,482 252,474 Z" fill="#a98468" ${L}/><path d="M264,452 C262,430 274,416 286,404 M266,434 L250,420 M274,420 L292,424" stroke="#3a2c20" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M264,452 C262,430 274,416 286,404 M266,434 L250,420 M274,420 L292,424" stroke="#e2caa2" stroke-width="4" fill="none" stroke-linecap="round"/>${mensch(170,420,"#a3552b","#c08a50","M-12,6 L-14,26 M12,6 L18,28",.85)}${mensch(218,416,"#4a3422","#8a5a34","M-12,6 L-14,28 M12,6 L18,28",.85)}
    <!-- Beeren -->
    <path d="M560,560 C540,520 580,492 612,504 C634,476 684,488 684,520 C712,530 706,568 684,574 H574 Z" fill="#5f9b4e" ${L}/><g fill="#d6345a" stroke="#3a2c20" stroke-width="2">${[[582,540],[606,522],[630,546],[652,512],[668,546],[610,558]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7"/>`).join("")}</g>${mensch(736,528,"#7a3b22","#c08a50","M-12,6 L-32,0 M12,6 L26,22",.9)}<path d="M756,560 h42 l-6,30 h-30 z" fill="#c99a55" ${L}/><path d="M758,570 h38 M760,580 h34" stroke="#8a5a34" stroke-width="3"/><g fill="#d6345a">${[766,777,788].map(x => `<circle cx="${x}" cy="557" r="6"/>`).join("")}</g>
    <!-- Bruder im Fluss -->
    ${mensch(800,358,"#5a3825","#a0683c","M-12,6 L-28,18 M12,6 L24,-4",.9)}<path d="M768,392 L836,330" stroke="#3a2c20" stroke-width="6" stroke-linecap="round"/><path d="M758,402 l6,-16 10,10 z" fill="#f2e6c8" ${L}/><path d="M730,420 c12,-12 28,-10 36,0 c-8,10 -24,12 -36,0 l-12,-9 v18 z" fill="#d9e3ea" ${L}/>
    <!-- Speermacher -->
    ${mensch(66,424,"#3a2c20","#8a5a34","M-12,6 L-24,20 M12,6 L24,14",.85)}<path d="M26,462 L104,420" stroke="#3a2c20" stroke-width="7" stroke-linecap="round"/><path d="M102,412 l20,-4 -12,18 z" fill="#f2e6c8" ${L}/>
    <!-- Hasenjagd -->
    ${mensch(60,556,"#7a3b22","#b98a58","M-12,6 L-22,20 M12,6 L28,4",.7)}${mensch(104,562,"#2f2a28","#a0683c","M-12,6 L-22,20 M12,6 L28,4",.7)}<path d="M166,590 c0,-20 34,-24 42,-6 c14,-2 16,16 4,18 h-40 c-6,0 -6,-6 -6,-12 z" fill="#d9c3a5" ${L}/><path d="M208,582 l-4,-20 M214,582 l4,-20" stroke="#3a2c20" stroke-width="9" stroke-linecap="round"/><path d="M208,582 l-4,-20 M214,582 l4,-20" stroke="#d9c3a5" stroke-width="4" stroke-linecap="round"/>
    <!-- Flötenspieler -->
    ${mensch(460,556,"#a3552b","#8a5a34","M-12,6 L-24,-2 L-8,-6 M12,6 L22,-2 L8,-6",.85)}<path d="M462,547 l26,14" stroke="#3a2c20" stroke-width="9" stroke-linecap="round"/><path d="M462,547 l26,14" stroke="#f2e6c8" stroke-width="4" stroke-linecap="round"/><text x="500" y="536" font-size="28" fill="#3a2c20">♪</text>`;
}
const SPUR_ORT = { 1:[110,344], 2:[212,514], 3:[36,402], 4:[384,322], 5:[850,372], 6:[590,160], 7:[452,490], 8:[340,614], 9:[640,602], 10:[136,616], 11:[716,214], 12:[416,604] };
EXT.icon.spur = "🐾"; EXT.art.spur = "Lesespur auf der Landkarte";
EXT.ex.spur = (ch, ex, body) => { const s = SPUREN[ex.spur], ort = n => s.orte.find(o => o.n === n); let k = 0, irr = 0;
  body.appendChild(el("p", { class:"note" }, `${s.einleitung}<br><b>So geht’s:</b> Lies den Text unter der Karte. Er verrät dir den nächsten Ort. Tippe dessen Nummer an. Jeder richtige Ort schenkt dir einen Buchstaben.`));
  const karte = el("div", { class:"dg" }, `<svg class="diag" viewBox="0 0 900 640" xmlns="http://www.w3.org/2000/svg">${spurKarte()}${Object.entries(SPUR_ORT).map(([n, [x, y]]) => `<g class="d-mark" data-ort="${n}" role="button" aria-label="Ort ${n}" transform="translate(${x},${y})"><circle r="34" style="fill:transparent;stroke:none"/><circle r="21"/><text dy="0.36em" style="font-size:23px">${n}</text></g>`).join("")}</svg>`);
  const spur = el("p", { class:"small", style:"font-weight:700" }), text = el("div", { class:"box def" }), fb = el("div", { class:"fb spurfb hidden", "aria-live":"polite" });
  body.append(karte, spur, fb, text);
  const zeige = () => { const n = s.weg[k]; text.innerHTML = `<b>Ort ${n}</b><br>${ort(n).text}`; text.appendChild(spk(() => ort(n).text));
    spur.innerHTML = `🐾 Deine Spur: ${s.weg.slice(0, k + 1).join(" → ")}${k ? ` &nbsp; 🔤 Buchstaben: ${[...s.wort.toUpperCase()].reverse().slice(0, k).join(" ")}` : ""}`;
    karte.querySelector(`[data-ort="${n}"]`).classList.add("filled"); };
  const melde = (art, t) => { fb.className = "fb spurfb " + art; fb.innerHTML = t; };
  const ende = () => { const f = el("div", { class:"spurwort" }, `<p><b>Lies deine Buchstaben rückwärts.</b> ${s.hinweis}</p>`), i = el("input", Object.assign({ class:"ans one", placeholder:"Lösungswort", "aria-label":"Lösungswort" }, NOAUTO)), b = el("button", { class:"btn" }, "Prüfen");
    b.onclick = () => { if(norm(i.value) !== norm(s.wort)){ i.classList.add("shake"); setTimeout(() => i.classList.remove("shake"), 400); return i.focus(); } b.remove(); i.readOnly = true; finishBox(body, ch, ex, irr ? "Lösungswort gefunden!" : "Perfekte Spur ohne Umweg!"); };
    i.onkeydown = e => { if(e.key === "Enter") b.click(); }; f.append(i, b); body.appendChild(f); };
  karte.querySelectorAll("[data-ort]").forEach(m => m.addEventListener("click", () => { const n = +m.dataset.ort;
    if(k === s.weg.length - 1 || s.weg.slice(0, k + 1).includes(n)) return;
    if(n === s.weg[k + 1]){ k++; melde("ok", `Richtig, du bist an Ort ${n}! Du bekommst den Buchstaben <b>${[...s.wort.toUpperCase()].reverse()[k - 1]}</b>.`); zeige(); if(k === s.weg.length - 1) ende(); }
    else { irr++; m.classList.add("wrong"); setTimeout(() => m.classList.remove("wrong"), 600); melde("maybe", `Ort ${n}: ${s.weg.includes(n) ? "Hier bist du noch nicht richtig." : ort(n).text} Lies den Text noch einmal genau.`); } }));
  zeige(); };
