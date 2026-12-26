// ================= BILD FÜR DAS PUZZLE (selbst gezeichnet, 800 × 500) =================
// Entdecker: steht mit Karte und Kompass auf der Weltkugel, dahinter eine große Windrose
function heldenbildSvg(){
  const L = "#1d1a3d", teil = (d, f, b = 6) => `<path d="${d}" fill="${f}" stroke="${L}" stroke-width="${b}" stroke-linejoin="round"/>`;
  const sterne = Array.from({ length:60 }, (_, i) => { const z = (k, n) => { const v = Math.sin((i + 1) * k) * 43758.5453; return Math.floor((v - Math.floor(v)) * n); }; return `<circle cx="${z(12.9898,800)}" cy="${z(78.233,330)}" r="${[1.300,2,1.600,2.600][i%4]}"/>`; }).join("");
  const rose = Array.from({ length:8 }, (_, i) => { const h = i % 2 === 0, l = h ? 208 : 138, b = h ? 30 : 20; return `<g transform="rotate(${i*45} 400 210)"><path d="M400,${210-l} L${400+b},${210-b*1.300} L400,210 Z" fill="${h ? "#ffb23e" : "#5fd0c5"}"/><path d="M400,${210-l} L${400-b},${210-b*1.300} L400,210 Z" fill="${h ? "#ffd98a" : "#b5f0e6"}"/></g>`; }).join("");
  const buchst = [["N",112,44],["O",646,221],["W",154,221]].map(([t, x, y]) => t === "N" ? "" : `<text x="${x}" y="${y}">${t}</text>`).join("");
  const ballon = (x, y, s, f, g) => `<g transform="translate(${x} ${y}) scale(${s})">${teil("M0,-62 C42,-62 58,-28 50,2 C44,26 22,42 14,56 H-14 C-22,42 -44,26 -50,2 C-58,-28 -42,-62 0,-62 Z", f, 5)}<path d="M0,-62 C-22,-40 -22,20 -7,56 H7 C22,20 22,-40 0,-62 Z" fill="${g}" stroke="${L}" stroke-width="4"/><path d="M-12,56 L-9,76 M12,56 L9,76" stroke="${L}" stroke-width="4"/>${teil("M-13,76 H13 L10,94 H-10 Z", "#b9713a", 4)}</g>`;
  return `<defs><linearGradient id="ehH" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#241a5e"/><stop offset=".6" stop-color="#6b3fa8"/><stop offset="1" stop-color="#ff9a5a"/></linearGradient>
    <radialGradient id="ehS"><stop offset="0" stop-color="#fff3c4"/><stop offset=".5" stop-color="#ffb86b" stop-opacity=".55"/><stop offset="1" stop-color="#ffb86b" stop-opacity="0"/></radialGradient>
    <radialGradient id="ehM" cx=".5" cy=".12" r=".75"><stop offset="0" stop-color="#58c8f2"/><stop offset="1" stop-color="#1553a6"/></radialGradient>
    <linearGradient id="ehU" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff5a6e"/><stop offset="1" stop-color="#a5144a"/></linearGradient>
    <linearGradient id="ehJ" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2fb9a5"/><stop offset="1" stop-color="#16796f"/></linearGradient></defs>
  <rect width="800" height="500" fill="url(#ehH)"/><g fill="#fff">${sterne}</g><circle cx="400" cy="210" r="300" fill="url(#ehS)"/>
  <!-- Windrose -->
  <circle cx="400" cy="210" r="172" fill="none" stroke="#ffe3a6" stroke-width="7" opacity=".9"/><circle cx="400" cy="210" r="156" fill="none" stroke="#ffe3a6" stroke-width="3" stroke-dasharray="4 13" opacity=".9"/><g stroke="${L}" stroke-width="3" stroke-linejoin="round">${rose}</g>
  <g font-family="Fredoka,Nunito,sans-serif" font-size="34" font-weight="600" fill="#fff3c4" stroke="${L}" stroke-width="6" paint-order="stroke" text-anchor="middle">${buchst}</g>
  ${ballon(108,104,1,"#ff5a6e","#ffd45c")}${ballon(700,92,.78,"#3fc4d8","#fff3c4")}
  <!-- Segelschiff und Pyramiden am Horizont der Weltkugel -->
  <path d="M-60,520 C80,330 260,300 400,300 C540,300 720,330 860,520 Z" transform="translate(0 78)" fill="url(#ehM)" stroke="${L}" stroke-width="6"/>
  <g fill="#7ed06f" stroke="${L}" stroke-width="5" stroke-linejoin="round"><path d="M168,424 C210,398 262,394 296,402 C312,412 290,424 300,438 C314,452 286,470 262,474 C246,488 226,498 210,520 L120,520 C126,496 104,480 116,460 C128,448 150,440 168,424 Z"/><path d="M470,396 C520,386 580,398 620,414 C652,428 690,448 716,474 C700,488 676,476 664,490 C650,506 616,494 600,508 L540,520 C524,500 540,484 520,472 C500,464 484,452 492,436 C500,420 462,412 470,396 Z"/><path d="M340,470 C360,460 392,466 398,482 C400,500 372,512 356,508 C338,502 326,482 340,470 Z"/></g>
  ${teil("M590,408 L624,350 L660,424 Z","#f2c14e",5)}${teil("M624,350 L660,424 L640,418 Z","#d39a2c",5)}${teil("M560,400 L580,368 L602,408 Z","#f2c14e",5)}
  <g transform="translate(196 372)">${teil("M-34,14 H34 L22,34 H-22 Z","#a55a2c",5)}<path d="M0,14 V-46" stroke="${L}" stroke-width="5"/>${teil("M4,-42 C34,-30 34,-8 4,4 Z","#fff",4)}${teil("M-4,-34 C-28,-22 -28,-8 -4,4 Z","#ffe3a6",4)}</g>
  <!-- Umhang -->
  ${teil("M352,190 C318,232 300,292 252,346 C280,346 290,360 292,382 C316,368 336,376 346,396 L400,372 L456,396 C466,376 484,366 510,378 C510,356 522,344 550,342 C502,290 482,232 448,190 Z","url(#ehU)")}
  <!-- Beine und Stiefel -->
  ${teil("M362,296 L398,300 L394,358 H358 Z","#7a5636")}${teil("M438,296 L402,300 L406,358 H442 Z","#7a5636")}
  ${teil("M352,346 H396 V392 H336 C334,378 344,370 354,368 Z","#4a2f1d")}${teil("M448,346 H404 V392 H464 C466,378 456,370 446,368 Z","#4a2f1d")}
  <!-- Jacke, Gürtel, Tasche -->
  ${teil("M350,194 C370,182 430,182 450,194 C458,230 452,272 448,304 H352 C348,272 342,230 350,194 Z","url(#ehJ)")}
  ${teil("M378,190 L400,226 L422,190 Z","#fff3d6",5)}<path d="M400,226 V276" stroke="${L}" stroke-width="4"/><path d="M356,206 L446,282" stroke="#8a5a2c" stroke-width="12"/><path d="M356,206 L446,282" stroke="${L}" stroke-width="2" stroke-dasharray="6 6"/>
  ${teil("M350,276 H450 V298 H350 Z","#8a5a2c",5)}${teil("M388,272 H412 V302 H388 Z","#ffcf33",5)}${teil("M432,282 H470 V322 C458,330 444,330 432,322 Z","#c98a45",5)}<path d="M432,298 H470" stroke="${L}" stroke-width="4"/>
  ${teil("M372,232 l6,12 13,2 -9,9 2,13 -12,-6 -12,6 2,-13 -9,-9 13,-2 z","#ffcf33",4)}
  <!-- linker Arm: hält den Kompass hoch -->
  ${teil("M356,196 C334,196 318,206 304,190 L276,150 L250,170 C268,204 290,240 318,246 C338,250 356,240 364,226 Z","url(#ehJ)")}${teil("M282,146 L248,172 L240,156 L268,134 Z","#8a5a2c",5)}
  <circle cx="246" cy="140" r="17" fill="#e9b48a" stroke="${L}" stroke-width="5"/><circle cx="232" cy="98" r="37" fill="#ffcf33" stroke="${L}" stroke-width="6"/><circle cx="232" cy="98" r="26" fill="#fff" stroke="${L}" stroke-width="4"/><g transform="rotate(28 232 98)"><path d="M232,76 L239,98 H225 Z" fill="#e0364f"/><path d="M232,120 L239,98 H225 Z" fill="#3d5fc4"/></g><circle cx="232" cy="98" r="3.500" fill="${L}"/><path d="M226,60 h12" stroke="${L}" stroke-width="8" stroke-linecap="round"/>
  <!-- rechter Arm: Karte -->
  ${teil("M444,196 C470,198 488,214 502,238 L526,262 L504,284 C482,274 456,254 440,230 Z","url(#ehJ)")}
  ${teil("M508,226 L548,212 L586,230 L626,214 V292 L586,308 L548,290 L508,304 Z","#ffeec2",5)}<path d="M548,212 V290 M586,230 V308" stroke="#c9a56a" stroke-width="4"/><path d="M520,284 C534,262 546,272 556,256 C566,240 584,262 596,246" fill="none" stroke="#e0364f" stroke-width="5" stroke-dasharray="9 7" stroke-linecap="round"/><path d="M600,232 l14,14 M614,232 l-14,14" stroke="#e0364f" stroke-width="6" stroke-linecap="round"/><circle cx="520" cy="270" r="16" fill="#e9b48a" stroke="${L}" stroke-width="5"/>
  <!-- Kopf mit Maske und Hut -->
  ${teil("M384,172 H416 V196 C408,204 392,204 384,196 Z","#d79a6e",5)}
  ${teil("M348,110 C348,72 452,72 452,110 C454,150 436,184 400,186 C364,184 346,150 348,110 Z","#e9b48a")}
  ${teil("M346,122 C366,112 388,116 400,124 C412,116 434,112 454,122 C456,144 440,156 424,152 C412,150 406,142 400,138 C394,142 388,150 376,152 C360,156 344,144 346,122 Z","#ff5a6e",5)}
  <ellipse cx="375" cy="133" rx="12" ry="9" fill="#fff"/><ellipse cx="425" cy="133" rx="12" ry="9" fill="#fff"/><circle cx="377" cy="133" r="5.500" fill="${L}"/><circle cx="423" cy="133" r="5.500" fill="${L}"/>
  <path d="M396,150 q4,4 8,0" fill="none" stroke="#a5643c" stroke-width="4" stroke-linecap="round"/><path d="M380,162 C392,174 408,174 420,162 C410,166 390,166 380,162 Z" fill="#fff" stroke="${L}" stroke-width="4" stroke-linejoin="round"/>
  ${teil("M354,92 C356,40 376,30 400,42 C424,30 444,40 446,92 Z","#c98a45")}${teil("M354,76 H446 V94 H354 Z","#8a5a2c",5)}${teil("M304,104 C330,84 362,86 400,86 C438,86 470,84 496,104 C466,116 434,104 400,104 C366,104 334,116 304,104 Z","#c98a45")}
  <!-- Halstuch -->
  ${teil("M356,192 C376,182 424,182 444,192 C436,212 414,214 400,206 C386,214 364,212 356,192 Z","#ff5a6e",5)}`;
}
