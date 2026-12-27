// ================= ZEICHNUNGEN (SVG) – Thema Steinzeit =================
// Alle Zeichnungen sind selbst gezeichnet. item: { id, name, keys, t:[Ziel], m:[Nummer/Beschriftung], a:Ausrichtung }
function markerSvg(items, mode){
  return items.map((it, i) => {
    const [tx,ty] = it.t, [mx,my] = it.m; const a = it.a || "middle";
    let s = `<line x1="${tx}" y1="${ty}" x2="${mx}" y2="${my}" stroke="#25232b" stroke-width="2"/><circle cx="${tx}" cy="${ty}" r="5" fill="#25232b"/>`;
    if(mode === "names"){
      const dx = a === "end" ? -8 : a === "start" ? 8 : 0;
      s += `<text x="${mx+dx}" y="${my}" class="d-lbl"${it.f ? ` style="fill:${it.f};font-weight:700;font-size:25px"` : ""} text-anchor="${a}">${it.name}</text>`;
    } else {
      const side = a === "middle" ? "" : " side";
      const nx = a === "end" ? -26 : a === "start" ? 26 : 0;
      s += `<g class="d-mark" data-i="${i}" transform="translate(${mx},${my})"><circle r="19"/><text dy="0.36em">${i+1}</text><text class="d-name${side}" x="${nx}" dy="0.36em" text-anchor="${a}"></text></g>`;
    }
    return s;
  }).join("");
}
function diagramSvg(key, mode, opts){
  const d = DIAGRAMS[key]; opts = opts || {};
  const items = opts.items ? d.items.filter(it => opts.items.includes(it.id)) : d.items;
  const vb = mode === "plain" && d.vbPlain ? d.vbPlain : d.vb;
  return `<svg class="diag" viewBox="${vb}" xmlns="http://www.w3.org/2000/svg">${d.draw(opts.state)}${mode==="plain"?"":markerSvg(items, mode)}</svg>`;
}
const SZ = 'stroke="#3a2c20" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"';

// ---------- Zeitstrahl als Speer ----------
function zeitstrahlSvg(){
  const teile = [[40,230,"#e9e4dc","4 200 000","2 400 000"],[230,520,"#c8452e","2 500 000","9 500"],[520,650,"#2f8f63","9 500","5 500"],[650,770,"#8a7a1d","5 500","2 200"],[770,890,"#dcdfe3","2 200","800"]];
  return `<rect x="30" y="184" width="800" height="16" rx="8" fill="#7b4a2b" ${SZ}/><path d="M826,176 L896,192 L826,208 L840,192 Z" fill="#9aa3aa" ${SZ}/>
    <path d="M806,180 l12,24 M818,180 l-12,24" ${SZ} fill="none"/>
    ${teile.map(([a, b, f, von, bis], i) => `<rect x="${a}" y="216" width="${b - a}" height="92" fill="${f}" stroke="#3a2c20" stroke-width="2"/>${i ? `<path d="M${a},172 V212" stroke="#d99a1c" stroke-width="6"/>` : ""}<g font-family="Nunito,sans-serif" font-size="17" font-weight="700" fill="${i > 0 && i < 4 ? "#fff" : "#2b2018"}" text-anchor="middle"><text x="${(a+b)/2}" y="243">${von}</text><text x="${(a+b)/2}" y="267">bis</text><text x="${(a+b)/2}" y="291">${bis}</text></g>`).join("")}
    <path d="M234,318 V334 H766 V318" fill="none" stroke="#3a2c20" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/><g font-family="Fredoka,Nunito,sans-serif" text-anchor="middle"><text x="500" y="364" font-size="26" font-weight="600" fill="#2b2018">Steinzeit</text><g font-size="19" fill="#6c6774"><text x="135" y="336">davor</text><text x="830" y="336">danach</text><text x="460" y="396" font-size="17">Alle Zahlen: Jahre vor Christus</text></g></g>`;
}
// ---------- Werkzeuge und Waffen ----------
function werkzeugeSvg(){
  const schnur = (x, y) => `<path d="M${x-9},${y} h18 M${x-9},${y+8} h18 M${x-9},${y+16} h18" stroke="#e9d3a4" stroke-width="4"/>`;
  return `<rect x="4" y="4" width="792" height="472" rx="24" fill="#fbf3e2"/>
    <path d="M130,70 C168,96 190,150 180,190 C172,222 92,224 82,190 C72,150 92,96 130,70 Z" fill="#8d959c" ${SZ}/><path d="M130,70 L116,118 L140,150 L112,186 M140,150 L178,160 M116,118 L88,140 M112,186 L128,212" fill="none" stroke="#5d656c" stroke-width="4"/>
    <path d="M372,226 C366,170 382,120 396,72 L416,78 C404,126 392,172 396,226 Z" fill="#8a5a34" ${SZ}/><path d="M362,66 C400,48 452,52 474,82 C450,106 404,112 368,102 Z" fill="#7c868e" ${SZ}/><path d="M388,54 l18,56 M404,50 l16,58" stroke="#e9d3a4" stroke-width="6"/>
    <path d="M640,226 L668,112" stroke="#3a2c20" stroke-width="18" stroke-linecap="round"/><path d="M640,226 L668,112" stroke="#a3703f" stroke-width="10" stroke-linecap="round"/><path d="M664,116 L690,30 L684,68 L700,64 L682,86 L694,88 L676,120 Z" fill="#f2e6c8" ${SZ}/>
    <path d="M60,420 L214,298" stroke="#3a2c20" stroke-width="12" stroke-linecap="round"/><path d="M60,420 L214,298" stroke="#f2e6c8" stroke-width="6" stroke-linecap="round"/><ellipse cx="202" cy="307" rx="13" ry="8" transform="rotate(-38 202 307)" fill="#f2e6c8" ${SZ}/><ellipse cx="202" cy="307" rx="5" ry="2.500" transform="rotate(-38 202 307)" fill="#3a2c20"/>
    <path d="M388,440 V320" stroke="#3a2c20" stroke-width="18" stroke-linecap="round"/><path d="M388,440 V320" stroke="#8a5a34" stroke-width="10" stroke-linecap="round"/><path d="M388,256 L408,306 L396,326 H380 L368,306 Z" fill="#8d959c" ${SZ}/>${schnur(388,322)}
    <path d="M620,280 C708,308 708,412 620,440" fill="none" stroke="#3a2c20" stroke-width="16" stroke-linecap="round"/><path d="M620,280 C708,308 708,412 620,440" fill="none" stroke="#a3703f" stroke-width="8" stroke-linecap="round"/><path d="M620,280 L590,360 L620,440" fill="none" stroke="#3a2c20" stroke-width="3"/>
    <path d="M590,360 H726" stroke="#3a2c20" stroke-width="7"/><path d="M722,348 L752,360 L722,372 Z" fill="#8d959c" ${SZ}/><path d="M592,360 l-14,-12 h22 l14,12 l-14,12 h-22 Z" fill="#e06b4a" ${SZ}/>`;
}
// ---------- Ötzi mit Kleidung und Ausrüstung ----------
function oetziSvg(){
  const haut = "#e2b48c", fell = "#8a5a34";
  return `<path d="M0,420 L90,250 L170,350 L270,190 L380,340 L470,230 L600,420 V500 H0 Z" fill="#c9dff0"/><path d="M270,190 l-36,54 26,-8 14,16 16,-16 24,8 z M90,250 l-26,48 20,-6 12,10 24,-10 z M470,230 l-32,52 22,-8 16,14 24,-14 z" fill="#fff"/><path d="M0,452 C150,424 420,430 600,456 V500 H0 Z" fill="#eef6fb"/>
    <!-- Bogen auf dem Rücken -->
    <path d="M388,86 C462,150 462,300 392,372" fill="none" stroke="#3a2c20" stroke-width="13" stroke-linecap="round"/><path d="M388,86 C462,150 462,300 392,372" fill="none" stroke="#a3703f" stroke-width="7" stroke-linecap="round"/><path d="M388,86 L392,372" stroke="#3a2c20" stroke-width="3"/>
    <!-- Beine, Schuhe -->
    <path d="M254,330 H292 L290,432 H252 Z M308,330 H346 L348,432 H310 Z" fill="#b98a58" ${SZ}/><path d="M253,360 h38 M252,392 h38 M309,360 h38 M310,392 h38" stroke="#7b5530" stroke-width="4"/>
    <path d="M246,426 H294 V462 H226 C226,446 236,440 246,436 Z M306,426 H354 V436 C364,440 374,446 374,462 H306 Z" fill="#6b4526" ${SZ}/><path d="M236,448 h50 M314,448 h50" stroke="#d8c06a" stroke-width="5" stroke-dasharray="5 5"/>
    <!-- Mantel -->
    <path d="M246,176 C272,162 328,162 354,176 L372,344 H228 Z" fill="${fell}" ${SZ}/>${[0,1,2,3,4].map(i => `<path d="M${252+i*24},180 L${240+i*30},342" stroke="${i%2 ? "#5f3b20" : "#c29a68"}" stroke-width="7" opacity=".75"/>`).join("")}<path d="M230,300 H370" stroke="#3a2c20" stroke-width="12"/><path d="M230,300 H370" stroke="#d2b27a" stroke-width="6"/>
    <!-- Arme -->
    <path d="M248,180 C214,200 196,240 188,276 L214,286 C224,256 240,236 254,226 Z" fill="${fell}" ${SZ}/><path d="M352,180 C384,200 398,240 398,282 L372,286 C370,256 362,236 348,226 Z" fill="${fell}" ${SZ}/><circle cx="386" cy="296" r="15" fill="${haut}" ${SZ}/>
    <!-- Beil -->
    <path d="M196,372 L204,206" stroke="#3a2c20" stroke-width="16" stroke-linecap="round"/><path d="M196,372 L204,206" stroke="#a3703f" stroke-width="9" stroke-linecap="round"/><path d="M208,200 L150,190 C142,206 142,222 148,236 L206,226 Z" fill="#d9793a" ${SZ}/><path d="M194,198 l20,32 M214,198 l-20,32" stroke="#e9d3a4" stroke-width="5"/><circle cx="199" cy="288" r="16" fill="${haut}" ${SZ}/>
    <!-- Kopf -->
    <path d="M262,112 C262,72 338,72 338,112 C340,156 324,178 300,180 C276,178 260,156 262,112 Z" fill="${haut}" ${SZ}/><path d="M266,134 C272,150 286,144 300,146 C314,144 328,150 334,134 C340,176 320,196 300,196 C280,196 260,176 266,134 Z" fill="#4a3422" ${SZ}/><path d="M290,158 q10,7 20,0" stroke="#e2b48c" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="284" cy="122" r="5" fill="#2b2018"/><circle cx="316" cy="122" r="5" fill="#2b2018"/>
    <path d="M252,110 C250,60 276,40 300,40 C324,40 350,60 348,110 C330,100 270,100 252,110 Z" fill="#6b4526" ${SZ}/><path d="M270,70 l6,16 M292,58 l2,18 M314,60 l-2,18 M332,74 l-6,14" stroke="#c29a68" stroke-width="5" stroke-linecap="round"/>`;
}
// ---------- Rentier ----------
function rentierSvg(){
  const g = (d, w) => `<path d="${d}" fill="none" stroke="#3a2c20" stroke-width="${w + 7}" stroke-linecap="round" stroke-linejoin="round"/>`, h = (d, w, f) => `<path d="${d}" fill="none" stroke="${f}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const geweih = (d, f) => g(d, 9) + h(d, 9, f), bein = (d, f) => g(d, 19) + h(d, 19, f), huf = (x, y) => `<path d="M${x - 14},${y} h28 l6,18 h-40 Z" fill="#3a2c20"/>`;
  return `<rect x="4" y="4" width="792" height="552" rx="24" fill="#eaf3f7"/><path d="M4,470 C200,440 560,446 796,474 V532 a24,24 0 0 1 -24,24 H28 a24,24 0 0 1 -24,-24 Z" fill="#fff"/>
    ${bein("M306,372 L296,420 L304,476","#6f5442")}${bein("M500,374 L506,424 L500,476","#6f5442")}${huf(304,480)}${huf(500,480)}
    ${geweih("M590,196 C560,160 548,118 572,64 M556,132 L528,104 M572,64 L602,40 M572,64 L556,34","#c9ae86")}
    <path d="M226,262 C240,226 300,222 350,226 C410,230 470,214 520,216 C556,200 580,190 600,190 L640,226 C622,262 588,276 570,306 C556,350 520,378 470,380 C400,384 330,384 280,372 C232,360 212,312 226,262 Z" fill="#8f6c53" ${SZ}/>
    <path d="M224,270 C200,268 196,300 212,312 C222,306 228,296 230,286 Z" fill="#f1e8dc" ${SZ}/>
    <path d="M594,196 C606,226 596,262 578,292 C578,312 572,326 564,340 L556,320 L546,338 L540,314 L528,326 C520,290 520,250 532,222 C552,206 574,198 594,196 Z" fill="#f1e8dc" ${SZ}/>
    <path d="M286,250 l16,8 M330,262 l16,8 M296,300 l16,8 M380,252 l16,8 M430,276 l16,8 M360,312 l16,8 M262,330 l16,8" stroke="#6f5442" stroke-width="5" stroke-linecap="round"/>
    ${bein("M258,356 L244,416 L252,484","#8f6c53")}${bein("M456,370 L454,424 L450,484","#8f6c53")}${huf(252,488)}${huf(450,488)}
    <path d="M590,192 C606,176 638,178 654,194 C676,210 704,222 716,236 C724,250 710,262 692,260 C664,258 640,256 622,244 C600,236 584,214 590,192 Z" fill="#a98468" ${SZ}/><path d="M700,228 C714,230 722,242 716,252 C706,258 696,252 696,242 Z" fill="#3a2c20"/><circle cx="650" cy="212" r="6" fill="#25232b"/><path d="M598,192 C580,176 562,178 552,186 C566,200 582,206 598,204 Z" fill="#a98468" ${SZ}/>
    ${geweih("M616,184 C606,140 612,96 654,52 M614,136 L650,116 L682,122 M650,116 L668,92 M624,98 L590,76 M654,52 L692,44 M654,52 L650,22","#e2caa2")}`;
}
const DIAGRAMS = {
  rentier:{ vb:"0 0 800 560", draw:rentierSvg, items:[
    { id:"fleisch", name:"Fleisch", keys:["fleisch"], t:[270,284], m:[110,180] },
    { id:"schulterblatt", name:"Schulterblatt", keys:["schulter"], t:[486,252], m:[430,130] },
    { id:"geweih", name:"Geweih", keys:["geweih"], t:[614,128], m:[738,150] },
    { id:"fell", name:"Fell und Haut", keys:["fell","haut"], t:[556,262], m:[694,330] },
    { id:"sehnen", name:"Sehnen", keys:["sehne"], t:[455,420], m:[610,420] },
    { id:"magen", name:"Magen", keys:["magen"], t:[392,340], m:[376,440] },
    { id:"knochen", name:"Knochen", keys:["knochen"], t:[246,420], m:[110,390] } ] },
  zeitstrahl:{ vb:"0 0 930 410", draw:zeitstrahlSvg, items:[
    { id:"wiege", name:"Wiege der Menschheit", keys:["wiege"], t:[135,190], m:[135,120] },
    { id:"alt", name:"Altsteinzeit", f:"#b03a25", keys:["altsteinzeit","altstein"], t:[375,190], m:[375,50] },
    { id:"mittel", name:"Mittelsteinzeit", f:"#23744f", keys:["mittelsteinzeit","mittelstein"], t:[585,190], m:[560,120] },
    { id:"jung", name:"Jungsteinzeit", f:"#746614", keys:["jungsteinzeit","jungstein"], t:[710,190], m:[710,50] },
    { id:"bronze", name:"Bronzezeit", keys:["bronze"], t:[800,190], m:[830,120] } ] },
  werkzeuge:{ vb:"0 0 800 480", draw:werkzeugeSvg, items:[
    { id:"faustkeil", name:"Faustkeil", keys:["faustkeil"], t:[130,170], m:[130,250] },
    { id:"beil", name:"Steinbeil", keys:["beil","axt"], t:[420,82], m:[500,170] },
    { id:"harpune", name:"Harpune", keys:["harpune"], t:[684,80], m:[735,190] },
    { id:"nadel", name:"Knochennadel", keys:["nadel"], t:[130,364], m:[160,440] },
    { id:"speer", name:"Speer", keys:["speer","lanze"], t:[388,290], m:[320,360] },
    { id:"bogen", name:"Pfeil und Bogen", keys:["bogen","pfeil"], t:[684,390], m:[690,462] } ] },
  oetzi:{ vb:"0 0 600 500", draw:oetziSvg, items:[
    { id:"muetze", name:"Fellmütze", keys:["muetze"], t:[332,72], m:[480,50] },
    { id:"mantel", name:"Fellmantel", keys:["mantel"], t:[330,236], m:[500,190] },
    { id:"hose", name:"Hose aus Leder", keys:["hose"], t:[338,376], m:[490,400] },
    { id:"schuhe", name:"Fellschuhe", keys:["schuh"], t:[240,452], m:[110,440] },
    { id:"beil", name:"Kupferbeil", keys:["beil"], t:[166,214], m:[90,150] },
    { id:"bogen", name:"Bogen", keys:["bogen"], t:[440,250], m:[520,290] } ] }
};
