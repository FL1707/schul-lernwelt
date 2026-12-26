// Konto über alle Fächer, Übernahme alter Lernstände, Hauptseite: node test/konto.js [Ordner für Bilder]
const {chromium}=require('playwright');const path=require('path');const http=require('http'),fs=require('fs');const R=path.resolve(__dirname,'..');const BILD=process.argv[2];
const srv=http.createServer((q,r)=>{let f=path.join(R,decodeURIComponent(q.url.split('?')[0]));if(f.endsWith('/'))f+='index.html';fs.readFile(f,(e,d)=>{r.writeHead(e?404:200,{'content-type':'text/html; charset=utf-8'});r.end(d);});});
srv.listen(0,async()=>{const U='http://127.0.0.1:'+srv.address().port+'/';const b=await chromium.launch();const p=await b.newPage({viewport:{width:820,height:1100}});p.setDefaultTimeout(5000);let bad=0;const ok=(n,x)=>{if(!x)bad++;console.log(x?'ok    ':'FEHLER',n);};p.on('pageerror',e=>ok('JS '+e.message,false));
try{
const w=()=>p.waitForTimeout(200),txt=s=>p.locator(s).innerText(),shot=n=>BILD?p.screenshot({path:path.join(BILD,'k_'+n+'.png'),fullPage:true}):0;
await p.goto(U);await shot('leer');ok('Hauptseite: 3 Fächer',await p.locator('.fach').count()===3);
// alte Lernstände wie auf den bisherigen Seiten
await p.evaluate(()=>{const s=(k,v)=>localStorage.setItem(k,JSON.stringify(v));
 s('deutsch-profile-v1',{list:[{id:'d1',name:'Mia'},{id:'d2',name:'Ben'}],cur:'d1'});s('deutsch-maerchen-grammatik-v1:d1',{credits:.5,creditSumme:4.5,nomen:{ex:{},stars:3,testDone:true,testCredit:true,notes:{}}});s('deutsch-maerchen-grammatik-v1:d2',{credits:7,creditSumme:7});
 s('nawi-profile-v1',{list:[{id:'n1',name:'mia '}],cur:'n1'});s('nawi-voegel-v1:n1',{credits:.75,creditSumme:.75,koerperbau:{ex:{},stars:2,testDone:true,notes:{}}});
 s('gewi5-lernplattform-v1',{gewi:{ex:{g1:true},stars:3,notes:{}},himmel:{ex:{h1:true},stars:0,notes:{x:'Text'}}});});
await p.goto(U);await w();ok('Hauptseite ohne Credits',!/Credit|Pong/.test(await txt('main')));const kt=await p.evaluate(()=>[Konto.namen().length,Konto.stand('Mia'),Konto.gesamt('Mia'),Konto.stand('Ben')].join());ok('Konto: 2 Kinder, Mia 1¼ von 5¼, Ben 7',kt==='2,1.25,5.25,7');await shot('start');
// Pong in NaWi mit Credits aus zwei Fächern
await p.goto(U+'nawi/');await w();ok('NaWi zeigt 1¼',/1¼/.test(await txt('.pongkarte[href="#pong"]')));await p.goto(U+'nawi/#pong');await p.click('[data-stufe]');await w();
const s=await p.evaluate(()=>[JSON.parse(localStorage['nawi-voegel-v1:n1']),JSON.parse(localStorage['deutsch-maerchen-grammatik-v1:d1']),JSON.parse(localStorage['deutsch-maerchen-grammatik-v1:d2'])]);
ok('1 Credit bezahlt (¾ NaWi + ¼ Deutsch)',s[0].credits===0&&s[1].credits===.25);ok('gesammelt unverändert',s[0].creditSumme===.75&&s[1].creditSumme===4.5);ok('Ben unberührt',s[2].credits===7);
ok('NaWi-Test bleibt fertig',s[0].koerperbau.stars===2);await p.goto(U+'nawi/#');await w();ok('jetzt ¼, Pong gesperrt',/🔒 ¼/.test(await txt('.pongkarte[href="#pong"]')));
ok('Tagesziel 3 ohne Termin',/3/.test(await txt('.plan >> nth=0'))&&/Tagesziel/.test(await txt('.plan >> nth=0'))&&!/Klassenarbeit/.test(await txt('.plan >> nth=0')));ok('Frühere Themen',await p.locator('.frueher a[href="fische/"]').count()===1);
// Gewi: Profil anlegen, alten Stand übernehmen
await p.goto(U+'gewi/erde-und-mensch/');await w();ok('Namen vorgeschlagen',await p.locator('#pandere button').count()===2);await shot('gewi_profil');await p.locator('#pandere button',{hasText:'Mia'}).click();await w();ok('Frage nach altem Stand',await p.locator('#altja').count()===1);await shot('gewi_alt');await p.click('#altja');await w();
const g=await p.evaluate(()=>{const c=JSON.parse(localStorage['gewi-profile-v1']).cur;return [JSON.parse(localStorage['gewi5-lernplattform-v1:'+c]),!!localStorage['gewi5-lernplattform-v1']];});
ok('Gewi übernommen',g[0].gewi.stars===3&&g[0].gewi.ex.g1&&g[0].himmel.notes.x==='Text'&&g[0].himmel.ex.h1);ok('alter Stand bleibt liegen',g[1]);ok('keine zweite Frage',await p.locator('#altja').count()===0);ok('Konto auch in Gewi',/¼/.test(await txt('.pongkarte[href="#pong"]')));
await p.goto(U+'gewi/erde-und-mensch/#profil');await w();await p.fill('#pname','MIA');await p.click('#padd');ok('doppelter Name abgelehnt',await p.locator('#pdoppelt:not(.hidden)').count()===1);
await p.goto(U+'gewi/erde-und-mensch/#himmel:practice');await w();ok('Himmel h1 geschafft',/fertig/.test(await p.locator('[data-ex=h1]').getAttribute('class')));
await p.goto(U+'gewi/');await w();ok('Gewi: Steinzeit mit Mia',/Steinzeit/.test(await txt('.hero'))&&/Mia/i.test(await txt('.hero'))&&/0 von 30/.test(await txt('.hero')));await shot('gewi_neu');await p.click('a[href="erde-und-mensch/"]');await w();ok('Früheres Thema mit Fortschritt',/3 von 24/.test(await txt('.hero')));await p.click('.hero a[href="../"]');await p.waitForURL(U+'gewi/');ok('zurück zu Gewi',true);
await p.goto(U);await p.goto(U+'gewi/#himmel');await p.waitForURL('**/erde-und-mensch/#himmel');await w();ok('alter Kapitellink',/Himmelsrichtungen/.test(await txt('h1')));
// Deutsch: Termin
await p.goto(U+'deutsch/');await w();ok('Deutsch Klassenarbeit bis 13.1.27',Date.now()>Date.parse('2027-01-14')||/Klassenarbeit/.test(await txt('.plan >> nth=0')));
// Rückkehr zur Hauptseite, Fische
await p.click('.hero a[href="../"]');await w();ok('zurück zur Hauptseite',await p.title()==='Schul-Lernwelt'&&/Steinzeit/.test(await txt('#faecher'))&&/0 von 10/.test(await txt('#faecher')));await shot('start2');
await p.goto(U+'nawi/fische/');await w();ok('Fische öffnet mit NaWi-Profil',/mia/i.test(await txt('.hero')));await shot('fische');await p.click('.hero a[href="../"]');await p.waitForURL(U+'nawi/');ok('zurück zu NaWi',/NaWi/.test(await p.title()));
for(const x of [320,375]){await p.setViewportSize({width:x,height:800});for(const h of ['','nawi/','gewi/','gewi/','gewi/erde-und-mensch/','gewi/erde-und-mensch/#profil','deutsch/','nawi/fische/']){await p.goto(U+h);await w();ok(x+' '+h,await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));}}
await p.goto(U);await shot('mobil');
}catch(e){ok('ABBRUCH '+e.message.slice(0,300),false);}
console.log(bad?bad+' FEHLER':'alles ok');await b.close();srv.close();});
