// ================= Gewi: Weltkarten, Kompassrose und Kästchen-Wanderung =================
// ================= Karten (Geodaten) =================
const CONT_NAMES = { NA:"Nordamerika", SA:"Südamerika", EU:"Europa", AS:"Asien", AF:"Afrika", AU:"Australien", AN:"Antarktis" };
const CONT_COLORS = { NA:"#f4a259", SA:"#e76f51", EU:"#8ab17d", AS:"#e9c46a", AF:"#d4a373", AU:"#c77dff", AN:"#a8dadc" };
const OCEAN_NAMES = { pazifik:"Pazifik", atlantik:"Atlantik", indik:"Indischer Ozean", arktis:"Nordpolarmeer", sued:"Südpolarmeer" };
function closeRing(r){ r = r.slice(); const f=r[0], l=r[r.length-1]; if(f[0]!==l[0]||f[1]!==l[1]) r.push(f); return r; }
function fixPoly(p){ if(d3.geoArea({type:"Polygon",coordinates:p}) > 2*Math.PI) p.forEach(r=>r.reverse()); return p; }
const CONTS = Object.entries(GEO_RAW).map(([id, polys]) => ({ type:"Feature", id, geometry:{ type:"MultiPolygon", coordinates: polys.map(r=>fixPoly([closeRing(r)])) } }));
const LAKES = Object.entries(LAKES_RAW).map(([id, r]) => ({ type:"Feature", id, geometry:{ type:"Polygon", coordinates: fixPoly([closeRing(r)]) } }));

function oceanAt(lon, lat){
  if(lat >= 66) return "arktis";
  if(lat <= -60) return "sued";
  if(lon >= 20 && lon <= 147){
    if(lat >= 30) return lon <= 45 ? "atlantik" : "pazifik";
    if(lon < 100) return "indik";
    if(lat < -10) return "indik";
    return "pazifik";
  }
  if(lon > 147 || lon < -100) return "pazifik";
  if(lat < -56) return lon < -67 ? "pazifik" : "atlantik";
  if(lat < 8){ const t = lat > -42 ? -68 : -72; return lon < t ? "pazifik" : "atlantik"; }
  if(lat <= 31){ const t = lat < 18 ? -80 - (lat-8)*2.1 : -100; return lon < t ? "pazifik" : "atlantik"; }
  return lon < -100 ? "pazifik" : "atlantik";
}

const VIEWS = {
  normal:     { w:960, h:480, make:()=>d3.geoEqualEarth().rotate([-10,0]) },
  southUp:    { w:960, h:480, make:()=>d3.geoEqualEarth().rotate([-160,0]).angle(180) },
  oceanSouth: { w:960, h:480, make:()=>d3.geoEqualEarth().rotate([-30,0]).angle(180) },
  globeTilt:  { w:700, h:700, make:()=>d3.geoOrthographic().rotate([-62,5,140]).clipAngle(90), globe:[62,-5] },
  polar:      { w:720, h:720, make:()=>d3.geoAzimuthalEquidistant().rotate([100,-90]).clipAngle(118), globe:[0,90], clipDeg:118 },
  globePac:   { w:700, h:700, make:()=>d3.geoOrthographic().rotate([150,-10,-60]).clipAngle(90), globe:[-150,10] },
  sideways:   { w:480, h:960, make:()=>d3.geoEqualEarth().rotate([-10,0]).angle(90) }
};
function visibleIn(view, ll){ const v = VIEWS[view]; const lim = (v.clipDeg || 90) * Math.PI/180; return !v.globe || d3.geoDistance(ll, v.globe) < lim - 0.12; }

function drawMap(host, view, opts={}){
  const v = VIEWS[view];
  const proj = v.make().fitExtent([[8,8],[v.w-8,v.h-8]], {type:"Sphere"});
  const path = d3.geoPath(proj);
  host.innerHTML = "";
  const svg = d3.select(host).append("svg").attr("viewBox", `0 0 ${v.w} ${v.h}`).attr("class","mapsvg");
  const sphere = svg.append("path").datum({type:"Sphere"}).attr("class","m-sea").attr("d", path);
  svg.append("path").datum(d3.geoGraticule10()).attr("class","m-grat").attr("d", path);
  const conts = svg.append("g").selectAll("path").data(CONTS).join("path")
    .attr("class","m-land").attr("d", path)
    .style("fill", d => opts.colored ? CONT_COLORS[d.id] : null);
  svg.append("g").selectAll("path").data(LAKES).join("path").attr("class","m-lake").attr("d", path);
  svg.append("path").datum({type:"Sphere"}).attr("class","m-edge").attr("d", path);
  const layer = svg.append("g");
  return { svg, proj, path, conts, sphere, layer, view };
}
function addLabel(m, ll, text, cls="m-lbl"){
  if(!visibleIn(m.view, ll)) return;
  const p = m.proj(ll); if(!p || !isFinite(p[0])) return;
  m.layer.append("text").attr("class", cls).attr("x", p[0]).attr("y", p[1]).style("font-size", Math.max(16, VIEWS[m.view].w/38)+"px").text(text);
}
function addNumber(m, ll, n){
  const p = m.proj(ll); if(!p || !isFinite(p[0])) return;
  const g = m.layer.append("g").attr("transform", `translate(${p[0]},${p[1]})`);
  const w = VIEWS[m.view].w; const r = Math.max(15, w/30);
  g.append("circle").attr("r", r).attr("class","m-num");
  g.append("text").attr("class","m-numt").attr("dy","0.35em").style("font-size", (r*1.15)+"px").text(n);
}
function mapClickLL(m, evt){
  const svgEl = m.svg.node(); const pt = svgEl.createSVGPoint(); pt.x = evt.clientX; pt.y = evt.clientY;
  const p = pt.matrixTransform(svgEl.getScreenCTM().inverse());
  if(!m.sphere.node().isPointInFill(p)) return null;
  const ll = m.proj.invert([p.x, p.y]);
  if(!ll || !isFinite(ll[0])) return null;
  const v = VIEWS[m.view]; if(v.globe && d3.geoDistance(ll, v.globe) > (v.clipDeg||90)*Math.PI/180) return null;
  return { ll, xy:[p.x,p.y] };
}
function whatIsAt(ll){
  for(const l of LAKES) if(d3.geoContains(l, ll)) return { kind:"lake", id:l.id };
  for(const c of CONTS) if(d3.geoContains(c, ll)) return { kind:"cont", id:c.id };
  return { kind:"ocean", id: oceanAt(ll[0], ll[1]) };
}


// ---------- Zeichnungen im Lernteil ----------
EXT.lernen = ch => {
  if(ch.id === "himmel") $("#learnRose").innerHTML = roseSvg(true);
  if(ch.id === "kontinente"){
    const m = drawMap($("#learnContMap"), "normal", { colored:true });
    const pos = { NA:[-100,45], SA:[-60,-14], EU:[18,53], AS:[92,50], AF:[20,5], AU:[134,-25], AN:[30,-80] };
    Object.entries(pos).forEach(([k,ll]) => addLabel(m, ll, CONT_NAMES[k]));
    addLabel(m, [10.4,51.2], "★", "m-star");
  }
  if(ch.id === "meere"){
    const m = drawMap($("#learnOceanMap"), "normal");
    [["Pazifik",[-150,5]],["Pazifik",[165,-20]],["Atlantik",[-35,25]],["Atlantik",[-15,-25]],["Indischer Ozean",[78,-22]],["Nordpolarmeer",[20,80]],["Südpolarmeer",[0,-64]]].forEach(([t,ll])=>addLabel(m, ll, t, "m-lbl ocean"));
  }
  if(ch.id === "erde"){
    const rows = [["Die Erde entsteht",4600],["Erste Einzeller",3800],["Sauerstoff durch Fotosynthese",2400],["Erste Fische",500],["Steinkohlewälder",320],["Erste Dinosaurier",230],["Dinosaurier sterben aus",66],["Erste Menschen (Gattung Homo)",2.5],["Homo sapiens",0.3]];
    const tm = mio => { const s = Math.round(86400*(1 - mio/4600)); const h=Math.floor(s/3600), mi=Math.floor(s%3600/60), se=s%60; return `${h}:${String(mi).padStart(2,"0")}${(h===23&&mi>=59)?":"+String(se).padStart(2,"0"):""} Uhr`; };
    const yrs = mio => mio>=1000 ? `vor ${String(mio/1000).replace(".",",")} Mrd. Jahren` : mio>=1 ? `vor ${String(mio).replace(".",",")} Mio. Jahren` : `vor ${Math.round(mio*1000)} 000 Jahren`;
    $("#dayTable").innerHTML = `<tr><th>Ereignis</th><th>wirklich</th><th>auf der Uhr</th></tr>` + rows.map(([t,m])=>`<tr><td>${t}</td><td>${yrs(m)}</td><td><b>${m===4600?"0:00 Uhr":tm(m)}</b></td></tr>`).join("");
  }
  if(ch.id === "mensch"){
    $("#tree").innerHTML = treeHtml();
    $("#profiles").innerHTML = PROFILES.map(p=>`<div class="profile"><h4>${p.name}</h4><div class="sub">${p.sub}</div>
      <div class="pmeta"><span>🕰️ ${p.time}</span><span>📍 ${p.where}</span></div><ul>${p.facts.map(f=>`<li>${f}</li>`).join("")}</ul></div>`).join("");
  }
};
function treeHtml(){
  const rows = [["Homo sapiens","seit ca. 300 000 Jahren","t5"],["Neandertaler","ca. 200 000 – 40 000 Jahre","t4"],["Homo erectus","ab ca. 1,6 Mio. Jahren (Arbeitsblatt)","t3"],["Homo habilis","ca. 2,5 – 1,5 Mio. Jahre","t2"],["Australopithecus","ca. 4 – 2 Mio. Jahre","t1"]];
  return `<div class="tree-col"><div class="tree-apes"><b>heutige Menschenaffen</b><span>Schimpanse, Gorilla, Orang-Utan</span></div>
   <div class="tree-main">${rows.map(r=>`<div class="tnode ${r[2]}"><b>${r[0]}</b><span>${r[1]}</span></div>`).join("")}</div></div>
   <div class="tree-root"><b>Dryopithecinen – Baumaffen</b><span>gemeinsame Vorfahren, vor rund 20 Mio. Jahren</span></div>
   <p class="small">Links: der Zweig der Menschenaffen. Rechts: der Zweig des Menschen, von unten (alt) nach oben (jung). Der Neandertaler ist ein Seitenzweig – er ist nicht unser Urgroßvater, sondern eher ein entfernter Verwandter.</p>`;
}
function roseSvg(labels){
  const dirs = [["N",0],["NO",45],["O",90],["SO",135],["S",180],["SW",225],["W",270],["NW",315]];
  let s = `<svg viewBox="-150 -150 300 300" class="rose">`;
  s += `<circle r="98" class="r-ring"/>`;
  dirs.forEach(([d,a])=>{ const main = d.length===1; const len = main?92:62, wd = main?14:9;
    s += `<g transform="rotate(${a})"><path d="M0 ${-len} L${wd} 0 L0 0Z" class="${main?'r-main':'r-sub'}"/><path d="M0 ${-len} L${-wd} 0 L0 0Z" class="${main?'r-main2':'r-sub2'}"/></g>`; });
  if(labels) dirs.forEach(([d,a])=>{ const r = d.length===1?122:100, rad=(a-90)*Math.PI/180; s += `<text x="${r*Math.cos(rad)}" y="${r*Math.sin(rad)}" class="r-lbl ${d.length===1?'main':''}">${d}</text>`; });
  return s + `<circle r="6" class="r-mid"/></svg>`;
}


// ---------- Fragen ----------
function berlinQuestions(){
  return shuffle(BERLIN_DIRS).slice(0, 8).map(([city, d]) => ({ t:"open", q:`In welcher Himmelsrichtung liegt ${city} von Berlin aus?`, keys:[[ "="+d, "="+norm(DIR_NAMES[d]), "="+norm(DIR_NAMES[d]).replace(/en$/,"") ]], muster:`${DIR_NAMES[d]} (${d.toUpperCase()})` }));
}
EXT.fragen.BERLIN = berlinQuestions;
EXT.quizKopf = (ex, body) => { if(ex.questions === "BERLIN") body.appendChild(el("div", { class:"rose-small" }, roseSvg(true))); };

// ---------- Übungen ----------
Object.assign(EXT.ex, { compass:exCompass, gitter:exGitter, maptap:exMapTap, maplabel:exMapLabel });
Object.assign(EXT.art, { compass:"Kompassrose", gitter:"Kästchen-Wanderung", maptap:"Karte antippen", maplabel:"Karte beschriften (schreiben)" });
Object.assign(EXT.icon, { compass:"🧭", gitter:"👣", maptap:"🗺️", maplabel:"🌍" });
// ---------- Kompassrose ----------
function exCompass(ch, ex, body){
  body.appendChild(el("p", { class:"note" }, "Tippe unten eine Himmelsrichtung an und dann das passende Feld an der Kompassrose. Tipp: <b>N</b>ie <b>O</b>hne <b>S</b>eife <b>W</b>aschen!"));
  const dirs = [["N",0],["NO",45],["O",90],["SO",135],["S",180],["SW",225],["W",270],["NW",315]];
  const wrap = el("div", { class:"rose-ex" }, roseSvg(false));
  const svg = wrap.querySelector("svg");
  let sel = null, left = 8;
  dirs.forEach(([d,a]) => {
    const r = d.length===1 ? 122 : 104, rad = (a-90)*Math.PI/180;
    const g = document.createElementNS("http://www.w3.org/2000/svg","g");
    g.setAttribute("class","slot"); g.setAttribute("transform",`translate(${r*Math.cos(rad)},${r*Math.sin(rad)})`);
    g.innerHTML = `<circle r="21"/><text dy="0.35em">?</text>`;
    g.addEventListener("click", () => {
      if(!sel || g.dataset.done) return;
      if(sel.dataset.d === d){ g.dataset.done = "1"; g.classList.add("filled"); g.querySelector("text").textContent = d; sel.remove(); sel = null; left--; if(left===0) finishBox(body, ch, ex, "Kompassrose komplett!"); }
      else { g.classList.add("wrong"); setTimeout(()=>g.classList.remove("wrong"), 500); }
    });
    svg.appendChild(g);
  });
  const chips = el("div", { class:"chips center" });
  shuffle(dirs).forEach(([d]) => { const c = el("button", { class:"chip big" }, d); c.dataset.d = d; c.onclick = () => { if(sel) sel.classList.remove("sel"); sel = c; c.classList.add("sel"); }; chips.appendChild(c); });
  body.append(wrap, chips);
}

// ---------- Gitter-Wanderung ----------
const GDIR = { n:[0,-1], no:[1,-1], o:[1,0], so:[1,1], s:[0,1], sw:[-1,1], w:[-1,0], nw:[-1,-1] };
function exGitter(ch, ex, body){
  const N = 8;
  const fixed = { start:[0,0], steps:[["o",3],["s",6],["w",1],["n",2],["so",3],["o",1]] };
  function randomWalk(){
    for(let tries=0; tries<200; tries++){
      let x = Math.floor(Math.random()*N), y = Math.floor(Math.random()*N); const start=[x,y]; const steps=[];
      const keys = Object.keys(GDIR);
      for(let k=0;k<6;k++){
        const opts = [];
        keys.forEach(d => { for(let len=1; len<=4; len++){ const nx=x+GDIR[d][0]*len, ny=y+GDIR[d][1]*len; if(nx>=0&&ny>=0&&nx<N&&ny<N) opts.push([d,len]); } });
        const pick = opts[Math.floor(Math.random()*opts.length)]; steps.push(pick); x += GDIR[pick[0]][0]*pick[1]; y += GDIR[pick[0]][1]*pick[1];
      }
      if(steps.some(s=>s[0].length===2)) return { start, steps };
    }
    return fixed;
  }
  let round = 0;
  function play(walk){
    body.querySelectorAll(".gridwrap,.note,.steps,.finish,.row.g").forEach(e=>e.remove());
    body.appendChild(el("p", { class:"note" }, round===0 ? "Wie auf dem Arbeitsblatt: Starte beim markierten Kästchen ✖ und tippe für jeden Schritt das Kästchen an, auf dem du landest. Oben ist Norden." : "Neue Wanderung! Oben ist Norden."));
    const steps = el("ol", { class:"steps" });
    walk.steps.forEach(([d,len]) => steps.appendChild(el("li", {}, `Gehe ${len} Kästchen nach <b>${DIR_NAMES[d]}</b>.`)));
    const gw = el("div", { class:"gridwrap" }, `<div class="gN">N ↑</div>`);
    const grid = el("div", { class:"grid8" }); gw.appendChild(grid);
    const cells = [];
    for(let y=0;y<N;y++) for(let x=0;x<N;x++){ const c = el("button", { class:"cell", "aria-label":`Kästchen ${x+1},${y+1}` }); c.dataset.x=x; c.dataset.y=y; grid.appendChild(c); cells.push(c); }
    const cell = (x,y) => cells[y*N+x];
    let [cx, cy] = walk.start; cell(cx,cy).classList.add("start"); cell(cx,cy).textContent = "✖";
    let k = 0;
    const lis = steps.querySelectorAll("li"); lis[0].classList.add("now");
    grid.onclick = e => {
      const c = e.target.closest(".cell"); if(!c || k >= walk.steps.length) return;
      const [d,len] = walk.steps[k]; const tx = cx + GDIR[d][0]*len, ty = cy + GDIR[d][1]*len;
      if(+c.dataset.x === tx && +c.dataset.y === ty){
        c.classList.add("hit"); c.textContent = "✖"; cx = tx; cy = ty; lis[k].classList.remove("now"); lis[k].classList.add("ok"); k++;
        if(k < walk.steps.length) lis[k].classList.add("now");
        else { round++; const plus = markEx(ch.id, ex.id);
          const f = el("div", { class:"finish" }, `<div class="big">🎉</div><b>Ziel erreicht!</b>${plus}`);
          const r = el("div", { class:"row g" }); const b = el("button", { class:"btn ghost" }, "Neue Wanderung"); b.onclick = () => play(randomWalk()); r.append(b, el("button", { class:"btn", onclick:() => renderPracticeList(ch, ($("#tabc").innerHTML = "", $("#tabc"))) }, "Weiter auf dem Lernweg 🦸")); f.appendChild(r); body.appendChild(f); }
      } else { c.classList.add("wrong"); setTimeout(()=>c.classList.remove("wrong"), 500); }
    };
    body.append(steps, gw);
  }
  play(fixed);
}

// ---------- Karte antippen ----------
function exMapTap(ch, ex, body){
  const isCont = ex.mode === "cont";
  const targets = isCont ? shuffle(Object.keys(CONT_NAMES)) : shuffle(["pazifik","atlantik","indik","pazifik","atlantik","indik"]);
  const views = ex.view === "mixed" ? (isCont ? ["southUp","polar","globeTilt","sideways","globePac"] : ["southUp","sideways","oceanSouth"]) : ["normal"];
  body.appendChild(el("p", { class:"note" }, ex.view==="mixed" ? "Achtung: Die Karte wird bei jeder Frage anders gedreht!" : "Tippe auf der Karte die gesuchte Stelle an."));
  const ask = el("div", { class:"ask" }); const mapHost = el("div", { class:"map tap" }); const fb = el("div", { class:"fb hidden" });
  body.append(ask, mapHost, fb);
  let i = 0, errors = 0, m = null, lastView = null;
  function round(){
    if(i >= targets.length){ fb.classList.add("hidden"); finishBox(body, ch, ex, errors===0 ? "Alles beim ersten Versuch gefunden!" : `Alle gefunden! (${errors} Fehlversuch${errors===1?"":"e"})`); return; }
    const t = targets[i];
    fb.className = "fb hidden"; fb.textContent = "";
    const centers = { NA:[-100,45], SA:[-60,-14], EU:[18,53], AS:[92,50], AF:[20,5], AU:[134,-25], AN:[30,-80] };
    const ok4 = vw => isCont ? visibleIn(vw, centers[t]) : !VIEWS[vw].globe;
    let cand = views.filter(vw => ok4(vw) && vw !== lastView); if(!cand.length) cand = views.filter(ok4); if(!cand.length) cand = ["normal"];
    const view = cand[Math.floor(Math.random()*cand.length)]; lastView = view;
    m = drawMap(mapHost, view);
    ask.innerHTML = `Tippe auf: <b>${isCont ? CONT_NAMES[t] : OCEAN_NAMES[t]}</b> <span class="cnt">${i+1}/${targets.length}</span>`;
    m.svg.on("click", evt => {
      const hit = mapClickLL(m, evt); if(!hit) return;
      const w = whatIsAt(hit.ll);
      let ok = false, msg = "";
      if(isCont){
        if(w.kind==="cont" && w.id===t) ok = true;
        else msg = w.kind==="cont" ? `Das ist ${CONT_NAMES[w.id]}.` : w.kind==="lake" ? "Das ist ein Binnenmeer (Wasser)." : `Das ist Wasser (${OCEAN_NAMES[w.id]}).`;
      } else {
        if(w.kind==="ocean" && w.id===t) ok = true;
        else msg = w.kind==="cont" ? `Das ist Land (${CONT_NAMES[w.id]}).` : w.kind==="lake" ? (w.id==="kaspi"?"Das ist das Kaspische Meer – eigentlich ein See!":"Das ist das Schwarze Meer, ein Nebenmeer.") : (w.id==="arktis"||w.id==="sued") ? `Das ist das ${OCEAN_NAMES[w.id]} – nicht einer der drei großen Ozeane.` : `Das ist der ${OCEAN_NAMES[w.id]}.`;
      }
      m.layer.append("circle").attr("cx", hit.xy[0]).attr("cy", hit.xy[1]).attr("r", VIEWS[m.view].w/55).attr("class", ok ? "m-hit ok" : "m-hit bad");
      fb.classList.remove("hidden");
      if(ok){
        if(isCont) m.conts.filter(d=>d.id===t).classed("m-good", true);
        fb.className = "fb ok"; fb.textContent = "Richtig! 👍"; m.svg.on("click", null);
        setTimeout(()=>{ i++; round(); }, 1100);
      } else { errors++; fb.className = "fb bad"; fb.textContent = msg + " Versuch es nochmal."; }
    });
  }
  round();
}

// ---------- Karte beschriften (offen) ----------
function exMapLabel(ch, ex, body){
  const set = MAP_LABEL_SETS[ex.view];
  body.appendChild(el("p", { class:"note" }, set.intro));
  const mapHost = el("div", { class:"map" }); body.appendChild(mapHost);
  const m = drawMap(mapHost, ex.view);
  const items = set.items.filter(it => visibleIn(ex.view, it[1]));
  items.forEach((it, i) => addNumber(m, it[1], i+1));
  const form = el("div", { class:"lblform" });
  const inputs = items.map((it, i) => { const row = el("label", { class:"lblrow" }, `<span class="lnum">${i+1}</span>`); const inp = el("input", { type:"text", autocomplete:"off", autocapitalize:"words", placeholder:"…" }); row.appendChild(inp); form.appendChild(row); return inp; });
  const btn = el("button", { class:"btn" }, "Prüfen");
  const sol = el("button", { class:"btn ghost" }, "Lösung zeigen");
  const row = el("div", { class:"row" }); row.append(btn, sol);
  const fb = el("div", { class:"fb hidden" });
  body.append(form, row, fb);
  btn.onclick = () => {
    let right = 0;
    items.forEach((it, i) => { const ok = checkOpen({ keys:[it[2]] }, inputs[i].value); inputs[i].parentNode.classList.toggle("ok", ok); inputs[i].parentNode.classList.toggle("bad", !ok && inputs[i].value.trim()!==""); if(ok) right++; });
    fb.classList.remove("hidden");
    if(right === items.length){ fb.className = "fb ok"; fb.textContent = "Alles richtig – du hast dich zurechtgefunden! 🧭"; finishBox(body, ch, ex, "Karte komplett beschriftet!"); btn.remove(); sol.remove(); }
    else { fb.className = "fb maybe"; fb.textContent = `${right} von ${items.length} richtig. Die grünen stimmen schon – versuch die anderen nochmal. Tipp: Such zuerst einen Kontinent, den du sicher erkennst.`; }
  };
  sol.onclick = () => { items.forEach((it,i)=>{ const p = inputs[i].parentNode; if(!p.classList.contains("ok")){ p.classList.add("shown"); inputs[i].value = it[0]; inputs[i].readOnly = true; } }); fb.classList.remove("hidden"); fb.className="fb maybe"; fb.textContent = "Schau dir die Lösung genau an und probiere die Übung später noch einmal."; };
}


// ---------- Aufgaben im Abschlusstest ----------
function gridTargets(t){ let [x, y] = t.start; return t.steps.map(([d, len]) => { x += GDIR[d][0]*len; y += GDIR[d][1]*len; return [x, y]; }); }
EXT.exam.maptap = {
  punkte(t, v){ const w = whatIsAt(v); return (w.kind === t.target.kind && w.id === t.target.id) ? t.pts : 0; },
  antwort(t, v){ const w = whatIsAt(v); return w.kind==="cont" ? CONT_NAMES[w.id] : w.kind==="lake" ? "ein Binnenmeer" : OCEAN_NAMES[w.id]; },
  loesung:t => esc(t.muster),
  feld(t, val, locked, node){
    const host = el("div", { class:"map tap" }); node.appendChild(host);
    let v = val || null;
    setTimeout(() => {
      const m = drawMap(host, t.view);
      const mark = ll => { m.layer.selectAll(".m-pick").remove(); const p = m.proj(ll); if(p) m.layer.append("circle").attr("class","m-pick").attr("cx",p[0]).attr("cy",p[1]).attr("r", VIEWS[t.view].w/50); };
      if(v) mark(v);
      if(!locked) m.svg.on("click", evt => { const hit = mapClickLL(m, evt); if(!hit) return; v = hit.ll; mark(v); });
    }, 0);
    node.appendChild(el("p", { class:"small" }, locked ? "" : "Tippe auf die Karte. Du kannst deinen Punkt noch versetzen, bis du bestätigst."));
    return { node, value: () => v, emptyMsg:"Tippe zuerst auf die Karte." };
  } };
EXT.exam.maplabel = {
  punkte(t, v){ let c = 0; t.items.forEach((it, i) => { if(checkOpen({ keys:[it[2]] }, v[i] || "")) c++; }); return Math.floor(c * t.pts / t.items.length + 1e-9); },
  antwort:(t, v) => t.items.map((it, i) => `${i+1}: ${esc(v[i] || "–")}`).join("<br>"),
  loesung:t => t.items.map((it, i) => `${i+1}: ${esc(it[0])}`).join("<br>"),
  feld(t, val, locked, node){
    const host = el("div", { class:"map" }); node.appendChild(host);
    setTimeout(() => { const m = drawMap(host, t.view); t.items.forEach((it, i) => addNumber(m, it[1], i+1)); }, 0);
    const form = el("div", { class:"lblform" });
    const inputs = t.items.map((it, i) => { const r = el("label", { class:"lblrow" }, `<span class="lnum">${i+1}</span>`); const inp = el("input", { type:"text", autocomplete:"off", placeholder:"…" }); inp.value = val ? (val[i]||"") : ""; inp.readOnly = locked; r.appendChild(inp); form.appendChild(r); return inp; });
    node.appendChild(form);
    return { node, value: () => inputs.some(x => x.value.trim()) ? inputs.map(x => x.value.trim()) : null, emptyMsg:"Schreibe zuerst mindestens einen Namen." };
  } };
EXT.exam.grid = {
  punkte(t, v){ if(!Array.isArray(v[0])) return 0; const tg = gridTargets(t); let c = 0; tg.forEach((p, i) => { if(v[i] && v[i][0] === p[0] && v[i][1] === p[1]) c++; }); return Math.floor(c * t.pts / tg.length + 1e-9); },
  antwort:(t, v) => !Array.isArray(v[0]) ? "(alte Version der Aufgabe)" : v.map((p, i) => `${i+1}. Kreuz: Spalte ${p[0]+1}, Zeile ${p[1]+1}`).join("<br>"),
  loesung:t => gridTargets(t).map((p, i) => `${i+1}. Kreuz: Spalte ${p[0]+1}, Zeile ${p[1]+1} (${t.steps[i][1]} nach ${DIR_NAMES[t.steps[i][0]]})`).join("<br>"),
  feld(t, val, locked, node){
    const N = t.n; let v = (val && Array.isArray(val[0])) ? val.map(p => p.slice()) : [];
    const steps = el("ol", { class:"steps" });
    t.steps.forEach(([d, len]) => steps.appendChild(el("li", {}, `Gehe ${len} Kästchen nach <b>${DIR_NAMES[d]}</b> und mache ein Kreuz.`)));
    const gw = el("div", { class:"gridwrap" }, `<div class="gN">N ↑</div>`);
    const grid = el("div", { class:"grid8", style:`grid-template-columns:repeat(${N},1fr)` }); gw.appendChild(grid);
    const cells = [];
    for(let y=0;y<N;y++) for(let x=0;x<N;x++){ const c = el("button", { class:"cell" }); c.dataset.x = x; c.dataset.y = y; grid.appendChild(c); cells.push(c); }
    const st = cells[t.start[1]*N + t.start[0]];
    const undo = el("button", { class:"btn small ghost" }, "↶ Letztes Kreuz löschen");
    const draw = () => {
      cells.forEach(c => { c.innerHTML = ""; c.classList.remove("pick"); });
      st.classList.add("start"); st.innerHTML = "★";
      v.forEach((p, i) => { const c = cells[p[1]*N + p[0]]; c.classList.add("pick"); c.innerHTML = `✖<sup>${i+1}</sup>`; });
      steps.querySelectorAll("li").forEach((li, i) => { li.classList.toggle("ok", i < v.length); li.classList.toggle("now", !locked && i === v.length); });
      undo.disabled = v.length === 0;
    };
    if(!locked){
      grid.onclick = e => { const c = e.target.closest(".cell"); if(!c || v.length >= t.steps.length) return; v.push([+c.dataset.x, +c.dataset.y]); draw(); };
      undo.onclick = () => { v.pop(); draw(); };
    }
    node.append(steps, gw); if(!locked) node.appendChild(undo);
    node.appendChild(el("p", { class:"small" }, locked ? "" : "Tippe für jeden Schritt das Kästchen an, auf dem du landest. Die kleine Zahl zeigt, das wievielte Kreuz es ist."));
    draw();
    return { node, value: () => v.length === t.steps.length ? v.map(p => p.slice()) : null, emptyMsg:`Setze zuerst alle ${t.steps.length} Kreuze – eins für jeden Schritt.` };
  } };
