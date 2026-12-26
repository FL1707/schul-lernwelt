// ================= BILD FÜR DAS PUZZLE (selbst gezeichnet, 800 × 500) =================
// Steinzeit-Heldin: reitet mit Speer und Fellumhang auf einem Mammut, dahinter Vulkan, Eisberge und Abendsonne
function heldenbildSvg(){
  const L = "#2a1838", teil = (d, f, b = 6) => `<path d="${d}" fill="${f}" stroke="${L}" stroke-width="${b}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const strahlen = Array.from({ length:20 }, (_, i) => { const a = i * Math.PI/10, b = a + .15, p = w => `${(520 + 900*Math.cos(w)).toFixed(0)},${(170 + 900*Math.sin(w)).toFixed(0)}`; return `<path d="M520,170 L${p(a)} L${p(b)} Z"/>`; }).join("");
  const zottel = (x, y, n, b, l, f) => `<path d="M${x},${y} ${Array.from({ length:n }, () => `q${b/2},${l} ${b},0`).join(" ")} Z" fill="${f}"/>`;
  return `<defs><linearGradient id="shH" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a1d78"/><stop offset=".45" stop-color="#d6457c"/><stop offset=".8" stop-color="#ffb14a"/></linearGradient>
    <radialGradient id="shS"><stop offset="0" stop-color="#fffbe0"/><stop offset=".4" stop-color="#ffe27a" stop-opacity=".9"/><stop offset="1" stop-color="#ffb14a" stop-opacity="0"/></radialGradient>
    <linearGradient id="shM" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b0683a"/><stop offset="1" stop-color="#6a3520"/></linearGradient>
    <linearGradient id="shU" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#21c1b4"/><stop offset="1" stop-color="#0c6f8c"/></linearGradient></defs>
  <rect width="800" height="500" fill="url(#shH)"/><g fill="#fff" opacity=".13">${strahlen}</g><circle cx="520" cy="170" r="230" fill="url(#shS)"/>
  <!-- Vulkan und Eisberge -->
  ${teil("M560,400 L668,196 L700,206 L724,194 L830,400 Z","#6b3f78")}<path d="M668,196 L700,206 L724,194 L740,226 L726,268 L712,226 L700,286 L684,228 L672,250 L654,222 Z" fill="#ff7a2e"/><g fill="#8f6aa8" opacity=".9"><circle cx="700" cy="160" r="24"/><circle cx="726" cy="130" r="32"/><circle cx="762" cy="96" r="42"/></g>
  ${teil("M-20,410 L54,250 L92,300 L134,226 L190,330 L226,290 L290,410 Z","#bfe6f5")}<path d="M54,250 L92,300 L70,410 H-20 Z M134,226 L190,330 L150,410 L120,330 Z" fill="#fff" opacity=".65"/>
  <path d="M0,408 C160,380 420,390 800,402 V500 H0 Z" fill="#7bb661"/><path d="M0,446 C200,424 500,440 800,430 V500 H0 Z" fill="#4c8a4a"/>
  <g fill="#2f6b3c">${[30,84,640,700,768].map((x, i) => `<path d="M${x},${470 - i%2*14} l-20,0 20,-52 20,52 z"/>`).join("")}</g>
  <!-- Mammut -->
  ${teil("M560,262 C592,268 604,300 596,336","none",16)}<path d="M560,262 C592,268 604,300 596,336" fill="none" stroke="#8a4a2a" stroke-width="7" stroke-linecap="round"/>
  ${teil("M300,360 H356 V468 H296 Z","#5a2c1c")}${teil("M500,350 H556 V468 H498 Z","#5a2c1c")}
  ${teil("M250,250 C286,196 372,206 426,214 C510,206 572,232 582,300 C590,350 572,392 556,404 L528,396 L506,410 L480,396 L452,410 L424,398 L396,410 L366,396 L338,408 L300,392 C262,360 236,300 250,250 Z","url(#shM)")}
  ${teil("M352,372 H414 V474 H350 Z","url(#shM)")}${teil("M448,372 H510 V474 H448 Z","url(#shM)")}<g fill="#f3e2bd">${[362,382,402,460,480,500].map(x => `<ellipse cx="${x - 2}" cy="470" rx="8" ry="6"/>`).join("")}</g>
  ${zottel(330,300,7,30,34,"#8a4a2a")}${zottel(360,342,6,30,34,"#7a3f24")}
  <!-- Kopf des Mammuts -->
  ${teil("M196,176 C216,122 296,118 322,172 C348,226 338,300 296,322 C262,336 214,326 196,296 C178,260 180,214 196,176 Z","url(#shM)")}
  ${teil("M222,144 C228,108 250,92 262,84 C262,96 272,98 284,92 C282,104 296,110 302,122 C308,136 300,150 290,154 Z","#6a3520")}
  ${teil("M300,196 C338,184 360,216 350,252 C342,282 312,280 300,258 Z","#8a4a2a")}
  ${teil("M196,262 C176,300 176,352 150,384 C132,404 104,400 100,378 C98,362 112,354 122,364 C142,346 140,286 156,240 Z","#9a5630")}<path d="M150,300 l24,8 M146,328 l24,8 M136,352 l22,12" stroke="${L}" stroke-width="4" stroke-linecap="round" opacity=".6"/>
  ${teil("M228,294 C220,358 170,410 104,414 C70,414 48,396 44,372 C62,390 90,394 116,384 C160,368 186,330 194,284 Z","#fff4d6")}${teil("M276,304 C276,368 236,424 176,440 C146,446 120,436 110,418 C132,424 156,420 178,406 C214,384 236,344 240,300 Z","#fff4d6")}
  <ellipse cx="222" cy="216" rx="17" ry="19" fill="#fff" stroke="${L}" stroke-width="4"/><circle cx="217" cy="219" r="9" fill="${L}"/><circle cx="214" cy="215" r="3" fill="#fff"/><path d="M200,190 q20,-14 42,0" stroke="${L}" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M208,272 q22,14 44,-4" stroke="${L}" stroke-width="5" fill="none" stroke-linecap="round"/>
  <!-- Umhang der Heldin -->
  ${teil("M444,132 C500,118 560,132 628,104 C616,132 624,150 650,164 C616,176 606,196 612,222 C580,210 552,222 536,240 C508,216 470,200 440,196 Z","url(#shU)")}
  <!-- Speer -->
  <path d="M322,254 L536,40" stroke="${L}" stroke-width="16" stroke-linecap="round"/><path d="M322,254 L536,40" stroke="#c98a45" stroke-width="8" stroke-linecap="round"/><g transform="translate(-12 24)">${teil("M530,18 L584,-16 L562,42 L546,38 Z","#c9d4dc",5)}</g>
  <!-- Heldin -->
  ${teil("M396,204 C420,196 452,200 462,216 C464,244 446,262 424,284 L390,276 C396,256 396,240 388,228 Z","#e3a878")}${teil("M388,270 L426,280 C430,296 420,306 404,304 L366,298 C366,284 376,280 388,280 Z","#7b4a2b")}
  ${teil("M394,136 C412,126 440,126 456,138 C466,168 468,196 470,222 L450,216 L436,230 L418,216 L402,228 L388,218 C388,190 386,160 394,136 Z","#f0a63a")}<g fill="${L}"><circle cx="410" cy="164" r="5"/><circle cx="436" cy="156" r="6"/><circle cx="426" cy="182" r="5"/><circle cx="452" cy="188" r="5"/><circle cx="404" cy="200" r="5"/></g>
  ${teil("M398,140 C378,150 364,168 362,190 L382,200 C388,182 398,172 408,166 Z","#e3a878",5)}<circle cx="372" cy="200" r="13" fill="#e3a878" stroke="${L}" stroke-width="5"/>
  ${teil("M450,140 C470,130 482,112 482,94 L462,88 C458,104 448,114 438,122 Z","#e3a878",5)}<circle cx="472" cy="92" r="13" fill="#e3a878" stroke="${L}" stroke-width="5"/>
  <path d="M400,134 q26,20 52,0" stroke="#fff4d6" stroke-width="7" stroke-dasharray="1 11" stroke-linecap="round" fill="none"/>
  ${teil("M372,86 C360,44 394,16 430,20 C468,22 488,54 478,90 C474,116 488,122 496,136 C474,144 452,136 444,120 L388,118 C378,132 362,132 352,126 C366,116 374,104 372,86 Z","#5a2a1a")}
  ${teil("M384,74 C386,44 456,44 458,76 C460,108 444,128 420,128 C396,128 382,106 384,74 Z","#e9b48a",5)}
  ${teil("M380,78 C396,70 410,74 420,80 C432,74 448,70 462,78 C462,96 450,102 438,99 C430,97 424,92 420,89 C416,92 410,97 402,99 C390,102 378,94 380,78 Z","#e63d5c",4)}<ellipse cx="402" cy="86" rx="8" ry="7" fill="#fff"/><ellipse cx="438" cy="86" rx="8" ry="7" fill="#fff"/><circle cx="400" cy="87" r="4" fill="${L}"/><circle cx="436" cy="87" r="4" fill="${L}"/>
  <path d="M404,109 C412,120 428,120 436,109 Z" fill="#fff" stroke="${L}" stroke-width="4" stroke-linejoin="round"/>
  ${teil("M376,62 C396,42 446,42 468,62 L464,74 C440,58 402,58 380,74 Z","#fff4d6",5)}<path d="M398,42 l-10,-26 M446,42 l12,-24" stroke="${L}" stroke-width="13" stroke-linecap="round"/><path d="M398,42 l-10,-26 M446,42 l12,-24" stroke="#fff4d6" stroke-width="6" stroke-linecap="round"/>`;
}
