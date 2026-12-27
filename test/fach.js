// Spielt ein Fach durch: node test/fach.js <fach> <kapitelnummer ab 0 | x = Abschlusstest> [Ordner für Bilder]
const {chromium}=require('playwright');const path=require('path');const [,,F,PART,BILD]=process.argv;
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:820,height:1100}})).newPage();p.setDefaultTimeout(6000);const errs=[],fail=globalThis.fehl=[];p.on('pageerror',e=>errs.push(e.message));
const U='file://'+path.resolve(__dirname,'..',F,'index.html');const shot=(n,o)=>BILD?p.screenshot(Object.assign({path:path.join(BILD,F.replace(/\W/g,'-')+'_'+n+'.png')},o)):0;
await p.goto(U);await p.addStyleTag({content:'.zielbox{display:none!important}'});await p.fill('#pname','Test');await p.click('#padd');await p.waitForTimeout(300);if(PART==='0'||PART==='x')await shot('home',{fullPage:true});
const D=await p.evaluate(()=>JSON.parse(JSON.stringify({CHAPTERS,FINAL_EXAM,FACH})));const G=F==='gewi/erde-und-mensch'?await p.evaluate(()=>({BERLIN_DIRS,DIR_NAMES})):null;const DIR={n:[0,-1],no:[1,-1],o:[1,0],so:[1,1],s:[0,1],sw:[-1,1],w:[-1,0],nw:[-1,-1]};
const chip=t=>p.evaluate(t=>[...document.querySelectorAll('.chips .chip')].find(x=>x.textContent===t).click(),t);
const wege=(s,l)=>{let [x,y]=s;return l.map(([d,n])=>[x+=DIR[d][0]*n,y+=DIR[d][1]*n]);};
const lk=e=>e.lines.join(' ').match(/\[[^\]]+\]/g).map(x=>x.slice(1,-1).split('|')[0]),pk=e=>e.lines.join(' ').match(/\{[^}]+\}/g).map(x=>x.slice(1,-1).split('|').findIndex(y=>y[0]==='*'));
const klickRaster=stop=>p.evaluate(stop=>{const s=document.querySelector('.map svg'),r=s.getBoundingClientRect();for(let i=1;i<40;i++)for(let j=1;j<40;j++){s.dispatchEvent(new MouseEvent('click',{bubbles:true,clientX:r.left+r.width*j/40,clientY:r.top+r.height*i/40}));if((document.querySelector('.fb')||{}).textContent===stop)return true;}return false;},stop);
let done=0;const nur=D.CHAPTERS[PART];
if(nur){const c=nur;await p.goto(U+'#'+c.id);await p.waitForTimeout(200);await shot('lernen_'+c.id,{fullPage:true});
 for(const s of ['#learnRose','#learnContMap','#learnOceanMap','#dayTable','#tree','#profiles','[data-w]','[data-d]'])if(await p.locator(s).count()&&!await p.locator(s).first().innerHTML())fail.push('leer '+s);
 const main=c.practice.filter(e=>!e.extra).concat(c.practice.filter(e=>e.extra)),nP=c.practice.filter(e=>!e.extra).length,cls=q=>p.locator(q).getAttribute('class');
 await p.click('.tabs [data-tab=test]');if(!await p.locator('text="Der Test ist noch gesperrt"').count())fail.push('Test offen');
 for(const [i,e] of main.entries()){await p.click('.tabs [data-tab=practice]');
  if(i<nP){if(await p.locator('.wk.offen:not(.klein):not(.truhe)').count()!==1)fail.push('offen bei '+i);if(i+1<nP){await p.locator('[data-ex="'+main[i+1].id+'"]').dispatchEvent('click');if(await p.locator('.wegpop .btn').count())fail.push('Sperre '+i);}}
  await p.locator('[data-ex="'+e.id+'"]').dispatchEvent('click');await p.locator('.wegpop .btn').click();
  if(!['quiz','sort','order','karten'].includes(e.type))await shot('ex_'+e.id);
  if(e.type==='sort'){for(const [t,k] of e.items){await chip(t);await p.locator('.cat').nth(e.cats.findIndex(x=>x[0]===k)).click();}}
  else if(e.type==='order'){for(const t of e.items)await chip(t);}
  else if(e.type==='gap'){for(const [k,a] of lk(e).entries())await p.locator('.gapin').nth(k).fill(a);await p.click('text="Prüfen"');}
  else if(e.type==='mark'){for(const [k,x] of e.lines.join(' ').split(' ').entries())if(x.includes('*'))await p.locator('.mw').nth(k).click();}
  else if(e.type==='pick'){for(const [k,a] of pk(e).entries())await p.locator('.pickg').nth(k).locator('.pk').nth(a).click();}
  else if(e.type==='write'){await p.fill('textarea',e.muster);await p.click('text="Fertig – Musterlösung zeigen"');}
  else if(e.type==='label'&&e.mode!=='write'){const n=await p.locator('.chips .chip').count();for(let k=0;k<n;k++)await p.evaluate(()=>{const c=document.querySelector('.chips .chip');const i=c.dataset.i;c.click();document.querySelector('.d-mark[data-i="'+i+'"]').dispatchEvent(new MouseEvent('click',{bubbles:true}))});}
  else if(e.type==='label'||e.type==='maplabel'){await p.click('text="Lösung zeigen"');const v=await p.locator('.lblrow input').evaluateAll(l=>l.map(x=>x.value));await p.click('.tabs [data-tab=learn]');await p.click('.tabs [data-tab=practice]');await p.locator('[data-ex="'+e.id+'"]').dispatchEvent('click');await p.locator('.wegpop .btn').click();for(const [k,a] of v.entries())await p.locator('.lblrow input').nth(k).fill(a);await p.click('text="Prüfen"');}
  else if(e.type==='compass'){for(const [k,d] of ['N','NO','O','SO','S','SW','W','NW'].entries()){await chip(d);await p.locator('.slot').nth(k).dispatchEvent('click');}}
  else if(e.type==='gitter'){for(const [x,y] of wege([0,0],[["o",3],["s",6],["w",1],["n",2],["so",3],["o",1]]))await p.locator('.cell[data-x="'+x+'"][data-y="'+y+'"]').click();}
  else if(e.type==='maptap'){for(let k=0;k<8&&!await p.locator('.finish').count();k++){if(!await klickRaster('Richtig! 👍')){fail.push('Karte '+e.id+' '+await p.locator('.ask').innerText());break;}await p.waitForTimeout(1200);}}
  else if(e.type==='snake'){let k=-1;for(const w of e.words){k+=w.replace('*','').length;await p.locator('.snake button').nth(k).click();}for(const w of e.words)if(w[0]==='*')await chip(w.slice(1).toUpperCase());}
  else if(e.type==='grid'){const n=e.rows[0].length;for(const w of e.words){let hit=0;e.rows.forEach((r,y)=>{for(let x=0;x<n;x++)for(const [dy,dx] of [[0,1],[1,0]])if([...w].every((l,k)=>(e.rows[y+k*dy]||'')[x+k*dx]===l))hit=[y*n+x,(y+(w.length-1)*dy)*n+x+(w.length-1)*dx];});for(const q of hit)await p.locator('.wgrid button').nth(q).click();}}
  else if(e.type==='spur'){const s=await p.evaluate(k=>SPUREN[k],e.spur);if(s.orte[0].n!==s.weg[0])fail.push('Spur-Start');const falsch=s.orte.find(o=>!s.weg.includes(o.n));for(const [k,n] of s.weg.slice(1).entries()){if(k<2){await p.locator('[data-ort="'+falsch.n+'"]').dispatchEvent('click');if(!/Lies/.test(await p.locator('.spurfb').innerText()))fail.push('Irrweg');}await p.locator('[data-ort="'+n+'"]').dispatchEvent('click');}await shot('spur_ende');await p.fill('.spurwort input',s.wort);await p.click('text="Prüfen"');}
  else if(e.type==='karten'){for(let k=0;k<e.cards.length;k++){await p.click('.fc');await p.click('text="✅ Gewusst"');}}
  else for(let z=0;z<30;z++){const q=p.locator('.q').last();if(await q.locator('.opt').count())await q.locator('.opt').first().dispatchEvent('click');else if(await q.locator('input').count()){await q.locator('input').fill('x');await q.locator('text="Antwort prüfen"').dispatchEvent('click');}else{const t=await q.locator('.qtext').innerText();const a=e.questions==='BERLIN'?G.DIR_NAMES[G.BERLIN_DIRS.find(x=>t.includes(x[0]+' von'))[1]]:e.questions.find(x=>x.q===t).muster;await q.locator('textarea').fill(a);await q.locator('text="Antwort prüfen"').dispatchEvent('click');}
    const nb=q.locator('.btn').last(),tx=await nb.innerText();if(!/Frage|Fertig/.test(tx)){fail.push('Muster nicht erkannt: '+await q.locator('.qtext').innerText());break;}await nb.dispatchEvent('click');if(tx==='Fertig')break;}
  if(await p.locator('.finish').count()&&await p.locator('.finish .creditplus').count())done++;else fail.push('nicht fertig '+e.id);}
 await p.click('.tabs [data-tab=practice]');await p.waitForTimeout(1900);await shot('weg_'+c.id,{fullPage:true});const m=await p.locator('[data-truhe]').count();if(m!==D.FACH.ueberraschungen[c.id])fail.push('Truhen '+m);for(let k=0;k<m;k++){await p.locator('[data-truhe="'+k+'"]').dispatchEvent('click');if(!/fertig/.test(await cls('[data-truhe="'+k+'"]')))fail.push('truhe '+k);}
 // Kapiteltest
 await p.click('.tabs [data-tab=test]');await p.click('text="Test starten"');
 for(let z=0;z<c.test.length;z++){const q=p.locator('.q').last();const t=await q.locator('.qtext').innerText();const o=c.test.find(x=>x.q===t);if(o.t==='mc')await q.locator('.opt').evaluateAll((l,a)=>l.find(x=>x.textContent===a).click(),o.opts[o.a||0]);else{await q.locator('textarea,input').fill(o.t==='in'?o.a[0]:o.muster);await q.locator('text="Antwort prüfen"').dispatchEvent('click');}await q.locator('.btn').last().dispatchEvent('click');}
 const r=await p.locator('.finish b').first().innerText();if(r!==c.test.length+' von '+c.test.length+' richtig')fail.push(r);
 await p.goto(U+'#puzzle');await p.waitForTimeout(200);const zl=await p.locator('.pz-liste li').nth(PART).innerText(),mm=zl.match(/(\d) von (\d)/);if(!mm||mm[1]!==mm[2])fail.push('Puzzle '+zl);
 const cr=await p.evaluate(()=>Konto.stand('test'));if(cr!==done/4+3)fail.push('Credits '+cr);
 console.log(F,PART,'fertig',done,'Fehler',fail,errs);await b.close();return;}
// Abschlusstest
const anz=D.FACH.ueberraschungen,sum=Object.values(anz).reduce((a,x)=>a+x,0)+D.CHAPTERS.length;if(sum!==D.FACH.puzzle[0]*D.FACH.puzzle[1]||D.CHAPTERS.some(c=>!anz[c.id]))fail.push('Puzzle-Teile '+sum);
await p.goto(U+'#abschlusstest');await p.click('#exStart');const T=D.FINAL_EXAM.sections.flatMap(s=>s.tasks);
for(let n=0;n<T.length;n++){const q=(await p.locator('.qtext').innerText()).trim();const t=T.find(x=>x.q===q);if(['grid','maptap','maplabel'].includes(t.t))await shot('exam_'+n);
 if(t.t==='mc')await p.evaluate(a=>[...document.querySelectorAll('.opt')].find(x=>x.textContent===a).click(),t.opts[t.a||0]);
 if(t.t==='open')await p.fill('textarea',t.muster);if(t.t==='in')await p.fill('.ans',t.a[0]);
 if(t.t==='sort')for(const [k,it] of t.items.entries())await p.locator('.sortrow').nth(k).locator('.segb').nth(t.cats.findIndex(x=>x[0]===it[1])).click();
 if(t.t==='order')for(const i of t.items)await chip(i);
 if(t.t==='gap')for(const [k,a] of lk(t).entries())await p.locator('.gapin').nth(k).fill(a);
 if(t.t==='mark'){for(const [k,x] of t.lines.join(' ').split(' ').entries())if(x.includes('*'))await p.locator('.mw').nth(k).click();}
 if(t.t==='pick')for(const [k,a] of pk(t).entries())await p.locator('.pickg').nth(k).locator('.pk').nth(a).click();
 if(t.t==='label'){const nm=await p.evaluate(t=>(t.items||DIAGRAMS[t.diagram].items.map(x=>x.id)).map(id=>DIAGRAMS[t.diagram].items.find(x=>x.id===id).name),t);for(const [k,a] of nm.entries())await p.locator('.lblrow input').nth(k).fill(a);}
 if(t.t==='maplabel')for(const [k,a] of t.items.entries())await p.locator('.lblrow input').nth(k).fill(a[0]);
 if(t.t==='grid')for(const [x,y] of wege(t.start,t.steps))await p.locator('.cell[data-x="'+x+'"][data-y="'+y+'"]').click();
 if(t.t==='maptap'){await p.waitForTimeout(200);const bb=await p.locator('.map svg').boundingBox();await p.mouse.click(bb.x+bb.width*.5,bb.y+bb.height*.5);}
 await p.click('text="✔ Antwort bestätigen"');}
await p.click('text="Endgültig abgeben"');await shot('ergebnis',{fullPage:true});const pt=await p.locator('.respts').innerText();
for(const h of ['#eltern','#pong','#puzzle','#profil'])await p.goto(U+h),await p.waitForTimeout(150),await shot(h.slice(1));
await p.setViewportSize({width:375,height:750});for(const h of ['','#eltern','#puzzle','#pong',...D.CHAPTERS.map(c=>'#'+c.id),...D.CHAPTERS.map(c=>'#'+c.id+':practice')]){await p.goto(U+h);await p.waitForTimeout(80);const ov=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);if(ov>0)fail.push('mobil '+h+' '+ov);}
await p.goto(U);await p.waitForTimeout(200);await shot('mobil');console.log(F,'Abschlusstest',pt,'Fehler',fail,errs);await b.close();})().catch(e=>{console.log(F,PART,'ABBRUCH',e.message.slice(0,400),globalThis.fehl);process.exit(1)});
