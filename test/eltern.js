// Elternansicht: Antworten der Kapiteltests je Kapitel: node test/eltern.js <fach> [Ordner für Bilder]
const {chromium}=require('playwright');const path=require('path');const [,,F='gewi',BILD]=process.argv;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:820,height:1100}});p.setDefaultTimeout(5000);let bad=0;const ok=(n,x)=>{if(!x)bad++;console.log(x?'ok    ':'FEHLER',F,n);};p.on('pageerror',e=>ok('JS '+e.message,false));
const U='file://'+path.resolve(__dirname,'..',F,'index.html'),shot=n=>BILD?p.screenshot({path:path.join(BILD,'eltern_'+F.replace(/\W/g,'-')+'_'+n+'.png'),fullPage:true}):0;
await p.goto(U);await p.fill('#pname','Mia');await p.click('#padd');
const C=await p.evaluate(()=>CHAPTERS.map(c=>({id:c.id,test:c.test}))),S=await p.evaluate(()=>FACH.speicher),c=C[0];
await p.evaluate(([S,C])=>{const k=Object.keys(localStorage).find(x=>x.startsWith(S+':'))||S+':'+JSON.parse(localStorage[Object.keys(localStorage).find(x=>x.includes('profile'))]).cur;localStorage[k]=JSON.stringify({offen:true,[C[1].id]:{ex:{},stars:2,testDone:true,notes:{}}});},[S,C]);await p.reload();
// Test: Frage 2 falsch, erste offene Frage unsinnig beantwortet und selbst als richtig bewertet; stopp = Abbruch nach n Fragen
const test=async stopp=>{await p.goto(U+'#');await p.goto(U+'#'+c.id+':test');await p.click('text="Test starten"');let selbst=false,falsch=0;const l=[];
 for(let i=0;i<(stopp||c.test.length);i++){const w=p.locator('.q').last(),t=await w.evaluate(n=>n.querySelector('.qtext').firstChild.textContent),q=c.test.find(x=>x.q===t);let a,r=true;
  if(q.t==='mc'){r=falsch>0;if(!r)falsch++;a=q.opts[r?q.a:(q.a+1)%q.opts.length];await w.locator('.opt').evaluateAll((l,a)=>l.find(x=>x.textContent===a).click(),a);}
  else if(q.t==='in'){a=q.a[0];await w.locator('input').fill(a);await w.locator('text="Antwort prüfen"').click();}
  else if(!selbst){selbst=true;a='<b>Quatsch</b>';await w.locator('textarea').fill(a);await w.locator('text="Antwort prüfen"').click();await w.locator('text="✅ Ja, stimmt"').click();}
  else{a=q.muster;await w.locator('textarea').fill(a);await w.locator('text="Antwort prüfen"').click();}
  l.push([t,a,r]);if(i+1<(stopp||c.test.length)||!stopp)await w.locator('.btn').last().click();}
 return {l,selbst};};
const T=await test();await p.goto(U+'#eltern');const k=p.locator('.pkap').first();
ok('Kacheln zu',await p.locator('.pkap').count()===C.length&&await p.locator('.pkap[open]').count()===0);await k.locator('summary').click();await p.waitForTimeout(150);
const I=await k.locator('.revitem').evaluateAll(l=>l.map(x=>[x.querySelector('.revq').textContent,x.querySelector('.reva').lastChild.textContent,!x.classList.contains('bad')]));
ok('alle Fragen und Antworten in der richtigen Reihenfolge',JSON.stringify(I)===JSON.stringify(T.l));ok('9 von 10',(await k.innerText()).includes(`${T.l.filter(x=>x[2]).length} von ${c.test.length} richtig`));
if(T.selbst)ok('selbst bewertet gekennzeichnet',await k.locator('.revitem.part').count()===1);await shot('auf');
const z=p.locator('.pkap').nth(1);await z.locator('summary').click();await p.waitForTimeout(100);ok('alter Test ohne Antworten',/noch nicht gespeichert/.test(await z.innerText())&&await z.locator('.revitem').count()===C[1].test.length);
const d=p.locator('.pkap').nth(2);await d.locator('summary').click();await p.waitForTimeout(100);ok('kein Test',/noch nicht gemacht/.test(await d.innerText()));
await test(3);await p.goto(U+'#eltern');await k.locator('summary').click();await p.waitForTimeout(100);ok('Abbruch sichtbar',/abgebrochen nach 3 Fragen/.test(await k.innerText())&&await k.locator('.segb').count()===2);await k.locator('.segb').nth(1).click();ok('früherer Versuch',await k.locator('.revitem').count()===c.test.length);
for(let i=0;i<5;i++)await test(1);const n=await p.evaluate(([S,id])=>JSON.parse(localStorage[Object.keys(localStorage).find(x=>x.startsWith(S+':'))])[id].tests.length,[S,c.id]);ok('höchstens 5 Versuche',n===5);
for(const w of [320,375]){await p.setViewportSize({width:w,height:800});await p.goto(U+'#');await p.goto(U+'#eltern');await k.locator('summary').click();await p.waitForTimeout(100);ok('Breite '+w,await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));}await shot('mobil');
console.log(F,bad?bad+' FEHLER':'alles ok');await b.close();})().catch(e=>{console.log('FEHLER ABBRUCH',F,e.message.slice(0,500));process.exit(1)});
