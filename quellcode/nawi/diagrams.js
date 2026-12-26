// ================= ZEICHNUNGEN (SVG) – Thema Vögel =================
// Alle Zeichnungen sind selbst gezeichnet (nach den Abbildungen im Schulmaterial).
let __uid = 0;
const BONE = 'stroke="#8a7350" stroke-linecap="round"';
function bone(x1, y1, x2, y2, w){ return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" ${BONE} stroke-width="${w+4}"/><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#f6efe0" stroke-linecap="round" stroke-width="${w}"/>`; }

// ---------- Markierungen ----------
// item: { id, name, t:[x,y] (Ziel), m:[x,y] (Nummer/Beschriftung), a:"start"|"end"|"middle" }
function markerSvg(items, mode){
  return items.map((it, i) => {
    const [tx,ty] = it.t, [mx,my] = it.m; const a = it.a || "middle";
    let s = `<line x1="${tx}" y1="${ty}" x2="${mx}" y2="${my}" stroke="#25232b" stroke-width="2"/><circle cx="${tx}" cy="${ty}" r="5" fill="#25232b"/>`;
    if(mode === "names"){
      const dx = a === "end" ? -8 : a === "start" ? 8 : 0;
      s += `<text x="${mx+dx}" y="${my}" class="d-lbl" text-anchor="${a}">${it.name}</text>`;
    } else {
      const side = a === "middle" ? "" : " side";
      const nx = a === "end" ? -26 : a === "start" ? 26 : 0;
      s += `<g class="d-mark" data-i="${i}" transform="translate(${mx},${my})"><circle r="19"/><text dy="0.36em">${i+1}</text><text class="d-name${side}" x="${nx}" dy="0.36em" text-anchor="${a}"></text></g>`;
    }
    return s;
  }).join("");
}

// ---------- Skelett der Kohlmeise (von vorn, Flügel ausgebreitet) ----------
function skeletonSvg(){
  const half = `
    <path d="M318,206 C260,168 170,128 40,108 C60,146 70,168 58,184 C90,198 86,214 74,230 C108,240 114,256 104,272 C148,276 168,286 174,302 C228,292 280,272 320,252 Z" fill="#e6edf1" stroke="#b9c7cf" stroke-width="2"/>
    ${[[60,120,110,190],[85,125,140,200],[115,130,165,215],[150,140,190,228],[190,152,225,240],[230,165,260,250]].map(l => `<path d="M${l[0]},${l[1]} L${l[2]},${l[3]}" stroke="#cdd8de" stroke-width="2"/>`).join("")}
    ${bone(318,212,250,236,9)}
    ${bone(250,229,160,203,4)}${bone(252,242,162,214,6)}
    <circle cx="153" cy="206" r="6" fill="#f6efe0" ${BONE} stroke-width="3"/><circle cx="147" cy="214" r="5" fill="#f6efe0" ${BONE} stroke-width="3"/>
    ${bone(146,207,92,192,4)}${bone(146,214,96,201,4)}${bone(140,203,124,191,3)}
    ${bone(93,195,58,186,4)}
    ${bone(332,392,300,418,7)}${bone(300,418,318,468,6)}${bone(318,468,296,500,5)}
    ${bone(296,500,276,522,3)}${bone(296,500,294,530,3)}${bone(296,500,313,524,3)}${bone(300,494,318,488,3)}`;
  return `
    <path d="M320,400 L296,530 L404,530 L380,400 Z" fill="#e6edf1" stroke="#b9c7cf" stroke-width="2"/>
    <ellipse cx="350" cy="300" rx="78" ry="140" fill="#e6edf1" stroke="#b9c7cf" stroke-width="2"/>
    <circle cx="350" cy="92" r="44" fill="#e6edf1" stroke="#b9c7cf" stroke-width="2"/>
    ${half}<g transform="translate(700,0) scale(-1,1)">${half}</g>
    <ellipse cx="350" cy="94" rx="30" ry="34" fill="#f6efe0" ${BONE} stroke-width="3"/>
    <circle cx="338" cy="92" r="8" fill="#fff" stroke="#8a7350" stroke-width="2"/><circle cx="362" cy="92" r="8" fill="#fff" stroke="#8a7350" stroke-width="2"/>
    <path d="M336,64 L350,20 L364,64 Z" fill="#e2c27a" stroke="#8a6a2a" stroke-width="3" stroke-linejoin="round"/>
    ${[132,147,162,177,192,207].map(y => `<circle cx="350" cy="${y}" r="7" fill="#f6efe0" ${BONE} stroke-width="3"/>`).join("")}
    <rect x="343" y="216" width="14" height="150" rx="7" fill="#f6efe0" ${BONE} stroke-width="3"/>
    <path d="M316,212 Q350,266 384,212" fill="none" stroke="#8a7350" stroke-width="8" stroke-linecap="round"/><path d="M316,212 Q350,266 384,212" fill="none" stroke="#f6efe0" stroke-width="4" stroke-linecap="round"/>
    ${[250,270,290].map(y => `<path d="M343,${y} Q322,${y+4} 326,${y+22}" fill="none" stroke="#8a7350" stroke-width="3"/><path d="M357,${y} Q378,${y+4} 374,${y+22}" fill="none" stroke="#8a7350" stroke-width="3"/>`).join("")}
    <path d="M322,232 L378,232 L372,318 L350,346 L328,318 Z" fill="#f6efe0" ${BONE} stroke-width="3" stroke-linejoin="round"/>
    <path d="M350,236 L350,340" stroke="#8a7350" stroke-width="3"/>
    <path d="M318,352 C312,396 332,426 350,430 C368,426 388,396 382,352 C370,362 330,362 318,352 Z" fill="#f6efe0" ${BONE} stroke-width="3"/>
    <rect x="345" y="430" width="10" height="44" rx="5" fill="#f6efe0" ${BONE} stroke-width="3"/>`;
}

// ---------- Vogelflügel und Menschenarm ----------
function wingSvg(){
  return `
    <path d="M70,118 C200,88 380,58 560,68 C620,70 680,78 722,94 L692,110 L702,126 L664,140 L672,158 L630,170 L630,190 L580,195 L576,214 L520,214 L510,234 L456,229 L440,249 L380,240 L360,258 L300,246 L270,262 L210,246 L170,256 L130,232 L70,222 Z" fill="#eef3f6" stroke="#9fb3bf" stroke-width="2" stroke-linejoin="round"/>
    ${[[470,92,520,214],[420,96,456,229],[370,102,380,240],[320,110,300,246],[260,120,210,246],[540,82,580,195],[600,78,630,170],[650,82,672,158]].map(l => `<path d="M${l[0]},${l[1]} L${l[2]},${l[3]}" stroke="#c9d6dd" stroke-width="2"/>`).join("")}
    <path d="M0,90 C40,100 70,120 70,150 C70,190 40,220 0,230" fill="#e6edf1" stroke="#9fb3bf" stroke-width="2"/>
    ${bone(70,150,210,186,14)}
    <ellipse cx="128" cy="164" rx="42" ry="4.5" fill="#bfe0f6" stroke="#5d9ec0" stroke-width="1.5"/>
    ${bone(210,178,360,140,5)}${bone(214,191,362,153,8)}
    <circle cx="370" cy="142" r="7" fill="#f6efe0" ${BONE} stroke-width="3"/><circle cx="366" cy="155" r="6" fill="#f6efe0" ${BONE} stroke-width="3"/>
    ${bone(374,140,470,118,6)}${bone(372,151,470,127,5)}
    ${bone(470,120,540,108,5)}${bone(474,127,508,125,4)}${bone(378,136,400,118,4)}`;
}
function armSvg(){
  return `
    <circle cx="60" cy="150" r="20" fill="#f6efe0" ${BONE} stroke-width="3"/>
    ${bone(66,150,262,158,18)}
    <ellipse cx="160" cy="154" rx="70" ry="5" fill="#c8705a"/>
    ${bone(266,150,450,145,7)}${bone(266,165,452,159,9)}
    ${[[462,144],[474,142],[486,146],[464,157],[476,158],[488,160]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="6" fill="#f6efe0" ${BONE} stroke-width="3"/>`).join("")}
    ${bone(494,136,540,118,5)}${bone(496,144,560,136,5)}${bone(498,151,566,150,5)}${bone(498,158,562,164,5)}${bone(496,165,552,178,5)}
    ${bone(544,116,570,102,4)}${bone(566,135,612,128,4)}${bone(572,150,622,150,4)}${bone(568,165,614,172,4)}${bone(556,180,596,192,4)}`;
}
function shiftItems(items, dy){ return items.map(it => Object.assign({}, it, { t:[it.t[0], it.t[1]+dy], m:[it.m[0], it.m[1]+dy] })); }

// ---------- Lunge mit Luftsäcken ----------
function lungsSvg(){
  const sac = (cx, cy, rx, ry) => `<ellipse class="sac" cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#cfe6f7" stroke="#5d9ec0" stroke-width="2.5"/>`;
  return `
    <path d="M268,30 C268,8 332,8 332,30 L338,140 C420,160 470,250 460,380 C450,470 400,512 300,516 C200,512 150,470 140,380 C130,250 180,160 262,140 Z" fill="#eef3f6" stroke="#9fb3bf" stroke-width="2"/>
    ${bone(250,182,40,150,14)}${bone(350,182,560,150,14)}
    <ellipse class="sac" cx="460" cy="166" rx="62" ry="4.5" fill="#bfe0f6" stroke="#5d9ec0" stroke-width="1.5" stroke-dasharray="4 3"/>
    <path d="M382,176 C400,170 410,168 420,166" stroke="#5d9ec0" stroke-width="2" stroke-dasharray="4 3" fill="none"/>
    ${sac(237,180,24,22)}${sac(363,180,24,22)}
    ${sac(214,262,18,40)}${sac(386,262,18,40)}
    ${sac(265,398,34,92)}${sac(335,398,34,92)}
    <ellipse class="lung" cx="262" cy="252" rx="28" ry="52" fill="#f3b0b0" stroke="#c05a5a" stroke-width="2.5"/>
    <ellipse class="lung" cx="338" cy="252" rx="28" ry="52" fill="#f3b0b0" stroke="#c05a5a" stroke-width="2.5"/>
    <rect x="291" y="20" width="18" height="182" rx="7" fill="#f6efe0" stroke="#8a7350" stroke-width="2.5"/>
    ${Array.from({length:21}, (_, k) => `<line x1="292" x2="308" y1="${28+k*8}" y2="${28+k*8}" stroke="#8a7350" stroke-width="1.5"/>`).join("")}
    <path d="M296,200 C290,210 280,214 268,218 M304,200 C310,210 320,214 332,218" fill="none" stroke="#8a7350" stroke-width="6" stroke-linecap="round"/>`;
}

// ---------- Knochen im Längsschnitt ----------
function bonesSvg(){
  let struts = ""; for(let x = 58; x < 330; x += 34) struts += `<path d="M${x},90 L${x+17},190 L${x+34},90" fill="none" stroke="#c9b68e" stroke-width="4" stroke-linejoin="round"/>`;
  return `
    <rect x="40" y="80" width="300" height="120" rx="20" fill="#eaf4fb" stroke="#8a7350" stroke-width="3"/>
    ${struts}
    <rect x="40" y="80" width="300" height="10" rx="5" fill="#f6efe0" stroke="#8a7350" stroke-width="2"/><rect x="40" y="190" width="300" height="10" rx="5" fill="#f6efe0" stroke="#8a7350" stroke-width="2"/>
    <text x="190" y="225" text-anchor="middle" class="d-cap">Vogelknochen</text>
    <rect x="420" y="80" width="300" height="120" rx="20" fill="#c8705a" stroke="#8a7350" stroke-width="3"/>
    <rect x="420" y="80" width="300" height="22" rx="8" fill="#f6efe0" stroke="#8a7350" stroke-width="2"/><rect x="420" y="178" width="300" height="22" rx="8" fill="#f6efe0" stroke="#8a7350" stroke-width="2"/>
    <text x="570" y="225" text-anchor="middle" class="d-cap">Säugetierknochen (z. B. Mensch)</text>`;
}


// ---------- Vogel-Silhouette für Flugformen (Seitenansicht, Kopf rechts) ----------
// wing: "flat" | "up" | "down" | "folded"; tail: "normal" | "fan"
function flyBird(x, y, sc, rot, wing, tail){
  const W = {
    flat:   "M-4,-6 C-20,-16 -52,-22 -86,-20 C-62,-10 -36,-3 -16,0 Z",
    up:     "M0,-7 C-6,-30 -14,-52 -30,-70 C-34,-52 -28,-26 -18,-4 Z",
    down:   "M0,2 C-6,22 -12,42 -24,60 C-28,42 -24,22 -18,4 Z",
    folded: "M2,-5 C-12,-10 -26,-8 -34,-2 C-24,2 -12,2 0,0 Z"
  }[wing];
  const T = tail === "fan" ? "M-28,0 L-56,-16 Q-64,0 -56,16 Z" : "M-28,0 L-52,-7 L-52,7 Z";
  return `<g transform="translate(${x},${y}) rotate(${rot}) scale(${sc})">
    <path d="${T}" fill="#55636d"/>
    <path d="M-30,0 C-20,-10 20,-12 32,-5 C38,-3 41,0 44,2 L36,4 C20,11 -20,9 -30,0 Z" fill="#4a5a66"/>
    <path d="M44,1 L55,4 L43,6 Z" fill="#e2b45a"/><circle cx="35" cy="-2" r="2.2" fill="#fff"/>
    <path d="${W}" fill="#6f8290" stroke="#3d4a53" stroke-width="1.5"/></g>`;
}
function flightSceneSvg(){
  return `<defs><linearGradient id="skyg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9eef7"/><stop offset="1" stop-color="#f4f8fa"/></linearGradient>
    <marker id="arF" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 Z" fill="#7a8a94"/></marker>
    <marker id="arW" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 Z" fill="#e0793a"/></marker></defs>
    <rect x="0" y="0" width="900" height="420" fill="url(#skyg)"/>
    <path d="M0,350 C120,330 220,345 340,338 C460,330 560,340 660,320 C740,300 800,250 900,230 L900,420 L0,420 Z" fill="#cfe0c4"/>
    <path d="M700,316 C760,290 820,250 900,232 L900,420 L640,420 Z" fill="#b9cfac"/>
    ${[180,360,540,720].map(x => `<line x1="${x}" y1="330" x2="${x}" y2="420" stroke="#fff" stroke-width="2" stroke-dasharray="4 4"/>`).join("")}
    ${["A","B","C","D","E"].map((l,i) => `<text x="${90+i*180}" y="408" text-anchor="middle" class="d-cap">${l}</text>`).join("")}
    <rect x="46" y="300" width="8" height="70" fill="#8a7350"/>
    <path d="M58,300 C70,260 90,235 118,215" fill="none" stroke="#7a8a94" stroke-width="2.5" stroke-dasharray="4 5" marker-end="url(#arF)"/>
    ${flyBird(120,200,1.15,-25,"up")}
    <path d="M200,175 C240,185 290,195 340,205" fill="none" stroke="#7a8a94" stroke-width="2.5" stroke-dasharray="4 5" marker-end="url(#arF)"/>
    ${flyBird(275,190,1.15,10,"flat")}
    ${[300,270,240,210,180].map((y,k) => `<ellipse cx="450" cy="${y}" rx="${46-k*3}" ry="10" fill="none" stroke="#7a8a94" stroke-width="2" stroke-dasharray="4 5"/>`).join("")}
    ${[420,450,480].map(x => `<path d="M${x},345 L${x},${300}" stroke="#e0793a" stroke-width="3" stroke-dasharray="6 4" marker-end="url(#arW)"/>`).join("")}
    ${flyBird(470,150,1.15,-8,"flat")}
    ${flyBird(630,150,1.15,-55,"up","fan")}
    <path d="M760,180 C780,230 800,280 815,325" fill="none" stroke="#7a8a94" stroke-width="2.5" stroke-dasharray="4 5" marker-end="url(#arF)"/>
    ${flyBird(780,230,1.15,62,"folded")}
    <ellipse cx="830" cy="344" rx="10" ry="6" fill="#8a7a6a"/><circle cx="839" cy="341" r="3" fill="#8a7a6a"/><path d="M820,345 C812,348 808,352 804,350" stroke="#8a7a6a" stroke-width="2" fill="none"/>`;
}
// ---------- Ruderflug: Stellung der Schwungfedern ----------
function featherSvg(){
  let left = "", right = "";
  for(let i = 0; i < 6; i++){ const x = 40 + i*48; left += `<path d="M${x},70 L${x+62},70 L${x+52},150 L${x-10},150 Z" fill="#c9d6dd" stroke="#55636d" stroke-width="2"/><line x1="${x+26}" y1="70" x2="${x+20}" y2="150" stroke="#55636d" stroke-width="1.5"/>`; }
  for(let i = 0; i < 6; i++){ const x = 440 + i*48; right += `<path d="M${x},70 L${x+18},70 L${x+44},155 L${x+26},158 Z" fill="#c9d6dd" stroke="#55636d" stroke-width="2"/><line x1="${x+9}" y1="70" x2="${x+35}" y2="156" stroke="#55636d" stroke-width="1.5"/>`; }
  const up = [70,130,190,250,310].map(x => `<path d="M${x},235 L${x},170" stroke="#2f6fd0" stroke-width="3" marker-end="url(#arL)"/>`).join("");
  const down = [470,518,566,614,662].map(x => `<path d="M${x+28},78 L${x+50},230" stroke="#2f6fd0" stroke-width="3" marker-end="url(#arL)"/>`).join("");
  return `<defs><marker id="arL" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,0 L10,5 L0,10 Z" fill="#2f6fd0"/></marker></defs>
    <rect x="20" y="60" width="330" height="12" rx="6" fill="#f6efe0" stroke="#8a7350" stroke-width="2"/>${left}${up}
    <rect x="420" y="60" width="330" height="12" rx="6" fill="#f6efe0" stroke="#8a7350" stroke-width="2"/>${right}${down}
    ${flyBird(130,0,0.8,0,"down")}${flyBird(530,10,0.8,0,"up")}`;
}
// ---------- Flügelquerschnitt und Auftrieb ----------
function airfoilSvg(){
  const lines = [];
  for(let k = 0; k < 4; k++){ const y = 60 + k*28, b = 40 - k*9; lines.push(`<path d="M20,${y} C200,${y} 260,${y-b} 380,${y-b} C520,${y-b} 600,${y} 740,${y}" fill="none" stroke="#7a8a94" stroke-width="2" marker-end="url(#arA)"/>`); }
  for(let k = 0; k < 4; k++){ const y = 215 + k*28; lines.push(`<path d="M20,${y} L740,${y}" fill="none" stroke="#7a8a94" stroke-width="2" marker-end="url(#arA)"/>`); }
  return `<defs><marker id="arA" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,0 L10,5 L0,10 Z" fill="#7a8a94"/></marker>
    <marker id="arU" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 Z" fill="#e0793a"/></marker></defs>
    ${lines.join("")}
    <path d="M140,190 C170,140 270,122 400,138 C500,150 580,176 650,196 C560,199 400,201 270,204 C190,206 150,204 140,190 Z" fill="#d6dfe4" stroke="#3d4a53" stroke-width="3"/>
    <path d="M330,170 L330,20" stroke="#e0793a" stroke-width="5" stroke-dasharray="8 5" marker-end="url(#arU)"/>`;
}

// ---------- Diagramm-Definitionen ----------
const WING_ITEMS = [
  { id:"oberarm", name:"Oberarmknochen", keys:["oberarm"], t:[185,180], m:[130,15] },
  { id:"speiche", name:"Speiche", keys:["speiche"], t:[285,160], m:[290,15] },
  { id:"elle", name:"Elle", keys:["=elle","ellen"], t:[290,171], m:[300,300] },
  { id:"handwurzel", name:"Handwurzelknochen", keys:["handwurzel"], t:[368,149], m:[440,15] },
  { id:"mittelhand", name:"Mittelhandknochen", keys:["mittelhand"], t:[420,128], m:[520,300] },
  { id:"finger", name:"Fingerknochen", keys:["finger"], t:[505,114], m:[640,15] },
  { id:"luftsack", name:"Luftsack", keys:["luftsack","luft"], t:[110,164], m:[60,300] }
];
const ARM_ITEMS = [
  { id:"oberarm", name:"Oberarmknochen", keys:["oberarm"], t:[230,157], m:[180,40] },
  { id:"speiche", name:"Speiche", keys:["speiche"], t:[360,148], m:[330,40] },
  { id:"elle", name:"Elle", keys:["=elle","ellen"], t:[370,162], m:[330,275] },
  { id:"handwurzel", name:"Handwurzelknochen", keys:["handwurzel"], t:[476,151], m:[480,40] },
  { id:"mittelhand", name:"Mittelhandknochen", keys:["mittelhand"], t:[530,151], m:[470,275] },
  { id:"finger", name:"Fingerknochen", keys:["finger"], t:[600,129], m:[640,275] },
  { id:"mark", name:"Knochenmark", keys:["mark"], t:[140,154], m:[110,275] }
];
const DIAGRAMS = {
  flugformen: {
    vb: "-10 -70 920 500",
    draw: () => flightSceneSvg(),
    items: [
      { id:"ruder", name:"Ruderflug", keys:["ruder"], t:[120,190], m:[90,-40] },
      { id:"gleit", name:"Gleitflug", keys:["gleit"], t:[270,185], m:[270,-40] },
      { id:"segel", name:"Segelflug", keys:["segel"], t:[470,145], m:[450,-40] },
      { id:"ruettel", name:"Rüttelflug", keys:["ruettel","ruttel"], t:[628,145], m:[630,-40] },
      { id:"sturz", name:"Sturzflug", keys:["sturz"], t:[782,232], m:[810,-40] }
    ]
  },
  federn: {
    vb: "-20 -90 850 430",
    draw: () => featherSvg(),
    items: [
      { id:"ab", name:"Abwärtsschlag", keys:["abwaerts","abwarts"], t:[130,-2], m:[250,-20], a:"start" },
      { id:"auf", name:"Aufwärtsschlag", keys:["aufwaerts","aufwarts"], t:[530,8], m:[650,-20], a:"start" },
      { id:"widerstand", name:"Luftwiderstand", keys:["widerstand"], t:[190,200], m:[190,300] },
      { id:"durchtritt", name:"Luftdurchtritt", keys:["durchtritt","durch"], t:[640,180], m:[640,300] }
    ]
  },
  fluegelprofil: {
    vb: "-20 -60 800 400",
    draw: () => airfoilSvg(),
    items: [
      { id:"auftrieb", name:"Auftrieb", keys:["auftrieb"], t:[330,40], m:[180,-35] },
      { id:"oben", name:"Luft strömt schneller – geringerer Druck", keys:["schnell","gering"], t:[520,85], m:[540,-35] },
      { id:"unten", name:"Luft strömt langsamer – höherer Druck", keys:["langsam","hoeher","hoher"], t:[480,243], m:[400,330] },
      { id:"woelbung", name:"stärker gewölbte Oberseite", keys:["gewoelb","gewolb","oberseite"], t:[300,128], m:[40,290], a:"start" }
    ]
  },
  skeleton: {
    vb: "-260 -40 1120 600",
    draw: () => skeletonSvg(),
    items: [
      { id:"schnabel", name:"Hornschnabel", keys:["schnabel"], t:[350,40], m:[700,20], a:"start" },
      { id:"schaedel", name:"Schädel", keys:["schaedel","schadel","kopf"], t:[364,104], m:[700,75], a:"start" },
      { id:"wirbel", name:"Wirbelsäule", keys:["wirbel"], t:[357,177], m:[700,130], a:"start" },
      { id:"gabel", name:"Gabelbein", keys:["gabel"], t:[372,224], m:[700,185], a:"start" },
      { id:"brust", name:"Brustbein", keys:["brustbein"], t:[360,290], m:[700,240], a:"start" },
      { id:"becken", name:"Becken", keys:["becken"], t:[372,398], m:[700,400], a:"start" },
      { id:"speiche", name:"Speiche", keys:["speiche"], t:[205,215], m:[60,-15] },
      { id:"elle", name:"Elle", keys:["=elle","ellen"], t:[207,229], m:[185,-15] },
      { id:"oberarm", name:"Oberarmknochen", keys:["oberarm"], t:[284,224], m:[330,-15] },
      { id:"finger", name:"Fingerknochen", keys:["finger"], t:[72,189], m:[0,150], a:"end" },
      { id:"mittelhand", name:"Mittelhandknochen", keys:["mittelhand"], t:[120,199], m:[0,200], a:"end" },
      { id:"handwurzel", name:"Handwurzelknochen", keys:["handwurzel"], t:[150,210], m:[0,250], a:"end" },
      { id:"oberschenkel", name:"Oberschenkelknochen", keys:["oberschenk"], t:[316,405], m:[0,380], a:"end" },
      { id:"unterschenkel", name:"Unterschenkelknochen", keys:["unterschenk"], t:[309,443], m:[0,430], a:"end" },
      { id:"mittelfuss", name:"Mittelfußknochen", keys:["mittelfuss","mittelfus"], t:[307,484], m:[0,480], a:"end" },
      { id:"zehen", name:"Zehenknochen", keys:["zeh"], t:[285,515], m:[0,530], a:"end" }
    ]
  },
  wing: { vb: "-20 -30 780 360", draw: () => wingSvg(), items: WING_ITEMS },
  arm: { vb: "-20 0 700 310", draw: () => armSvg(), items: ARM_ITEMS },
  wingArm: {
    vb: "-20 -30 780 690",
    draw: () => wingSvg() + `<text x="740" y="262" text-anchor="end" class="d-cap">Vogelflügel</text><g transform="translate(40,340)">${armSvg()}</g><text x="740" y="350" text-anchor="end" class="d-cap">Arm des Menschen</text>`,
    items: WING_ITEMS.concat(shiftItems(ARM_ITEMS.map(it => Object.assign({}, it, { t:[it.t[0]+40, it.t[1]], m:[it.m[0]+40, it.m[1]] })), 340))
  },
  lungs: {
    vb: "-170 -20 1080 560", vbPlain: "20 -10 560 540",
    draw: () => lungsSvg(),
    items: [
      { id:"luftroehre", name:"Luftröhre", keys:["luftroehr","luftrohr"], t:[300,110], m:[460,60], a:"start" },
      { id:"lunge", name:"Lungenflügel", keys:["lunge"], t:[252,250], m:[90,290], a:"end" },
      { id:"luftsack", name:"Luftsack", keys:["luftsack","luftsaeck"], t:[258,430], m:[90,440], a:"end" },
      { id:"oberarmsack", name:"Luftsack im Oberarmknochen", keys:["oberarm"], t:[480,166], m:[560,240], a:"start" }
    ]
  },
  bones: {
    vb: "-40 -40 820 330",
    draw: () => bonesSvg(),
    items: [
      { id:"verstrebung", name:"knöcherne Verstrebung", keys:["verstreb","strebe"], t:[113,150], m:[90,-15] },
      { id:"wand", name:"dünne Knochenwand", keys:["wand"], t:[205,195], m:[-10,262], a:"start" },
      { id:"luft", name:"hohler Raum mit Luft", keys:["luft","hohl"], t:[262,130], m:[330,-15] },
      { id:"mark", name:"Knochenmark", keys:["mark"], t:[570,140], m:[570,-15] }
    ]
  }
};

// ---------- Diagramm einsetzen ----------
// mode: "names" (beschriftet), "numbers" (Nummern), "plain"
function diagramSvg(key, mode, opts){
  const d = DIAGRAMS[key]; opts = opts || {};
  const items = opts.items ? d.items.filter(it => opts.items.includes(it.id)) : d.items;
  const vb = mode === "plain" && d.vbPlain ? d.vbPlain : d.vb;
  return `<svg class="diag" viewBox="${vb}" xmlns="http://www.w3.org/2000/svg">${d.draw(opts.state)}${mode==="plain"?"":markerSvg(items, mode)}</svg>`;
}
