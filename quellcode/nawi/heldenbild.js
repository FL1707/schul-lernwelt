// ================= BILD FÜR DAS PUZZLE (selbst gezeichnet, 800 × 500) =================
// Vogelheld: breitet über den Bergen seine Flügel aus, mit Maske, Umhang und Stern
function heldenbildSvg(){
  const L = "#10233f", teil = (d, f, b = 6) => `<path d="${d}" fill="${f}" stroke="${L}" stroke-width="${b}" stroke-linejoin="round"/>`;
  const spiegel = s => `<g>${s}</g><g transform="matrix(-1 0 0 1 800 0)">${s}</g>`;
  const strahlen = Array.from({ length:18 }, (_, i) => { const a = i * Math.PI/9, b = a + .17, p = (w, r) => `${(400 + r*Math.cos(w)).toFixed(0)},${(210 + r*Math.sin(w)).toFixed(0)}`; return `<path d="M400,210 L${p(a,900)} L${p(b,900)} Z"/>`; }).join("");
  const wolke = (x, y, s, o) => `<g transform="translate(${x} ${y}) scale(${s})" fill="#fff" opacity="${o}"><ellipse cx="0" cy="0" rx="60" ry="24"/><circle cx="-24" cy="-16" r="24"/><circle cx="14" cy="-24" r="31"/><circle cx="42" cy="-8" r="20"/></g>`;
  const feder = (x, y, w, l, f) => `<g transform="translate(${x} ${y}) rotate(${w})">${teil(`M-17,-14 C-24,${l*.5} -16,${l*.86} 0,${l} C16,${l*.86} 24,${l*.5} 17,-14 Z`, f, 5)}<path d="M0,6 V${l*.74}" stroke="${L}" stroke-width="3" opacity=".45"/></g>`;
  // rechter Flügel: lange Schwungfedern, Deckfedern, Arm
  const schwung = [[742,96,-72,96],[722,118,-56,112],[694,136,-42,124],[660,150,-30,128],[624,164,-20,124],[588,178,-12,114],[554,192,-6,100]].map(([x,y,w,l], i) => feder(x, y, w, l, i < 2 ? "#ffce3a" : i < 4 ? "#ff8a34" : "#f0503c")).join("");
  const deck = [[714,98,-50,58],[680,112,-36,64],[644,126,-26,66],[606,142,-16,66],[568,160,-8,62],[532,180,-2,58]].map(([x,y,w,l]) => feder(x, y, w, l, "#25b7d3")).join("");
  const fluegel = schwung + deck + teil("M470,238 C500,176 560,140 620,112 C664,92 712,64 756,62 C772,62 774,82 760,90 C716,114 676,130 640,150 C584,180 538,214 502,262 Z", "#1673c4") + `<path d="M508,212 C556,168 630,134 734,82" fill="none" stroke="#8fe6ff" stroke-width="5" stroke-linecap="round" opacity=".8"/>`;
  const bein = teil("M428,388 L462,384 L466,420 L434,424 Z", "#1673c4") + teil("M434,418 L468,414 C470,424 476,430 492,436 C500,442 494,452 484,450 L470,448 C474,458 464,464 456,456 L446,448 C440,458 426,456 428,444 Z", "#ffb52e");
  return `<defs><linearGradient id="vhH" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1c6fd1"/><stop offset=".55" stop-color="#5cc7ef"/><stop offset="1" stop-color="#ffe7a8"/></linearGradient>
    <radialGradient id="vhS"><stop offset="0" stop-color="#fff8cf"/><stop offset=".45" stop-color="#ffe27a" stop-opacity=".9"/><stop offset="1" stop-color="#ffe27a" stop-opacity="0"/></radialGradient>
    <linearGradient id="vhU" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff4d6a"/><stop offset="1" stop-color="#a3123c"/></linearGradient>
    <linearGradient id="vhK" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a93e6"/><stop offset="1" stop-color="#155aa8"/></linearGradient></defs>
  <rect width="800" height="500" fill="url(#vhH)"/><g fill="#fff" opacity=".16">${strahlen}</g><circle cx="400" cy="210" r="260" fill="url(#vhS)"/>
  ${wolke(92,58,.9,.85)}${wolke(700,300,.95,.7)}${wolke(96,322,1.05,.75)}${wolke(560,40,.6,.8)}
  <!-- Berge und Wald -->
  <path d="M0,430 L110,320 L190,400 L290,300 L380,410 L500,330 L590,410 L690,310 L800,420 V500 H0 Z" fill="#7a86c9"/><g fill="#fff"><path d="M110,320 l-30,30 18,-4 12,10 14,-10 16,4 z M290,300 l-28,29 16,-4 14,11 12,-11 14,6 z M690,310 l-28,28 16,-4 14,10 14,-10 14,5 z"/></g>
  <path d="M0,462 C120,430 220,470 340,448 C480,424 600,470 800,440 V500 H0 Z" fill="#2f8f63"/><g fill="#1f6c49">${[20,58,96,150,196,250,540,596,640,690,734,778].map((x, i) => `<path d="M${x},${486 - i%3*7} l-17,0 17,-44 17,44 z"/>`).join("")}</g>
  <!-- kleine Vögel -->
  <g fill="none" stroke="${L}" stroke-width="4" stroke-linecap="round"><path d="M196,46 q10,-12 20,0 q10,-12 20,0 M262,84 q7,-9 14,0 q7,-9 14,0 M640,264 q8,-10 16,0 q8,-10 16,0"/></g>
  <!-- Umhang und Schwanz -->
  ${teil("M340,232 C312,300 296,366 270,424 C296,416 312,430 324,452 C344,436 364,440 380,460 L400,440 L420,460 C436,440 456,436 476,452 C488,430 504,416 530,424 C504,366 488,300 460,232 Z","url(#vhU)")}<path d="M334,300 C326,350 316,390 306,418 M466,300 C474,350 484,390 494,418" fill="none" stroke="#7a0d2d" stroke-width="5" stroke-linecap="round" opacity=".6"/>
  ${spiegel(fluegel)}${spiegel(bein)}
  <!-- Körper -->
  ${teil("M400,204 C462,204 486,262 478,320 C470,374 436,402 400,402 C364,402 330,374 322,320 C314,262 338,204 400,204 Z","url(#vhK)")}
  ${teil("M400,246 C440,246 454,284 448,324 C442,362 422,386 400,386 C378,386 358,362 352,324 C346,284 360,246 400,246 Z","#fff3d6",5)}
  <path d="M368,338 q8,9 16,0 M392,338 q8,9 16,0 M416,338 q8,9 16,0 M380,357 q8,9 16,0 M404,357 q8,9 16,0" fill="none" stroke="#d9b98a" stroke-width="4" stroke-linecap="round"/>
  ${teil("M400,262 l13,25 28,4 -20,20 5,28 -26,-13 -26,13 5,-28 -20,-20 28,-4 z","#ffcf33",5)}
  <!-- Kopf -->
  ${teil("M372,70 C352,44 356,24 366,10 C376,24 384,32 390,44 C392,26 398,12 410,2 C416,18 416,32 414,46 C424,34 436,28 450,26 C446,44 440,60 426,76 Z","#ff8a34")}
  ${teil("M400,56 C452,56 478,96 476,142 C474,192 440,220 400,220 C360,220 326,192 324,142 C322,96 348,56 400,56 Z","url(#vhK)")}
  ${teil("M322,122 C350,102 380,108 400,124 C420,108 450,102 478,122 C482,158 458,178 430,172 C414,168 406,158 400,150 C394,158 386,168 370,172 C342,178 318,158 322,122 Z","#ff4d6a",5)}
  <ellipse cx="366" cy="138" rx="21" ry="19" fill="#fff" stroke="${L}" stroke-width="4"/><ellipse cx="434" cy="138" rx="21" ry="19" fill="#fff" stroke="${L}" stroke-width="4"/><circle cx="371" cy="139" r="10" fill="${L}"/><circle cx="429" cy="139" r="10" fill="${L}"/><circle cx="375" cy="135" r="3.500" fill="#fff"/><circle cx="433" cy="135" r="3.500" fill="#fff"/>
  <path d="M344,116 L384,124 M456,116 L416,124" stroke="${L}" stroke-width="7" stroke-linecap="round"/>
  ${teil("M400,146 C420,150 430,164 428,176 C420,186 410,190 400,204 C390,190 380,186 372,176 C370,164 380,150 400,146 Z","#ffb52e",5)}<path d="M374,176 Q400,186 426,176" fill="none" stroke="${L}" stroke-width="4" stroke-linecap="round"/>
  <path d="M352,84 C366,72 384,68 398,68" fill="none" stroke="#a9ecff" stroke-width="6" stroke-linecap="round" opacity=".8"/>
  <!-- Kragen -->
  ${teil("M334,214 C356,202 380,212 400,226 C420,212 444,202 466,214 C456,240 424,246 400,238 C376,246 344,240 334,214 Z","#ff4d6a",5)}<circle cx="400" cy="231" r="11" fill="#ffcf33" stroke="${L}" stroke-width="4"/>`;
}
