// ================= INHALTE: Gewi – Die Steinzeit =================
// Grundlage: 14 Infotexte „Steinzeit“, Arbeitsblätter und Hefteintrag „Die Jagd“ aus dem Unterricht. Alle Texte und Aufgaben hier sind selbst formuliert.
// mc(Frage, richtige Antwort, falsche …) · open(Frage, Stichwortgruppen, Musterlösung) · liste(Frage, Anzahl, Stichwörter, Musterlösung)
const TOPIC = { title:"Die Steinzeit", emoji:"🪨", key:"steinzeit" };
const mc = (q, ...opts) => ({ t:"mc", q, opts, a:0 });
const open = (q, keys, muster) => ({ t:"open", q, keys, muster });
const liste = (q, min, pool, muster) => ({ t:"open", q, min, pool, keys:[pool], muster });
const wichtig = l => `<h3>⭐ Das Wichtigste</h3><div class="box sum"><ul>${l.map(x => `<li>${x}</li>`).join("")}</ul></div>`;
const EPOCHEN = [["alt","🔥 Altsteinzeit"],["mittel","🏹 Mittelsteinzeit"],["jung","🌾 Jungsteinzeit"]];
// Die drei Abschnitte nebeneinander, in den Farben der Kapitel 3 bis 5 und des Zeitstrahls
const epochenKarten = `<div class="epochen" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px;margin:14px 0">${[
  ["#c8452e","🔥","Altsteinzeit","2 500 000 – 9 500 v. Chr.","Sie ziehen umher.",[["Leben","Jäger und Sammler"],["Wohnen","Höhleneingänge und Zelte"],["Typisch","Faustkeil und Feuer"],["Klima","oft sehr kalt, Eiszeiten"]]],
  ["#2f8f63","🏹","Mittelsteinzeit","9 500 – 5 500 v. Chr.","Sie bleiben oft mehrere Monate.",[["Leben","Jäger und Sammler"],["Wohnen","gern am Wasser"],["Typisch","Mikrolithen, Pfeil und Bogen"],["Klima","wärmer, Wälder wachsen"]]],
  ["#8a7a1d","🌾","Jungsteinzeit","5 500 – 2 200 v. Chr.","Sie werden sesshaft.",[["Leben","Bauern mit Feldern und Vieh"],["Wohnen","Häuser"],["Typisch","Steinbeil und Tongefäße"],["Klima","warm, gut für Getreide"]]]
].map(([f, e, n, zeit, kern, z]) => `<section style="border:3px solid ${f};border-radius:18px;overflow:hidden;background:#fff"><div style="background:${f};color:#fff;padding:12px 14px"><div style="font:600 22px Fredoka,sans-serif">${e} ${n}</div><div style="font-weight:700">${zeit}</div></div><div style="padding:12px 14px"><p style="margin:0 0 8px;font-weight:800;font-size:18px;color:${f}">${kern}</p>${z.map(([a, b]) => `<p style="margin:6px 0"><b>${a}:</b> ${b}</p>`).join("")}</div></section>`).join("")}</div>`;

const CHAPTERS = [
// ================================================================ 1
{ id:"zeitstrahl", emoji:"⏳", color:"#b4632d", title:"Zeitstrahl und Abschnitte", short:"Alt-, Mittel- und Jungsteinzeit im Überblick",
  learn: wichtig(["Die Steinzeit begann vor rund <b>2,6 Millionen Jahren</b> und endete etwa <b>2000 v. Chr.</b>","Sie heißt so, weil die Menschen Werkzeuge und Waffen vor allem aus <b>Stein</b> machten.","Es gibt drei Abschnitte: <b>Altsteinzeit, Mittelsteinzeit, Jungsteinzeit</b>.","Danach kam die <b>Bronzezeit</b>."])
  + `<h3>Der Zeitstrahl</h3><div class="dg" data-d="zeitstrahl"></div>
  <p class="small">Die Abstände sind nicht maßstabsgetreu: Die Altsteinzeit war viel, viel länger als alle anderen Abschnitte zusammen.</p>
  <h3>Die drei Abschnitte im Vergleich</h3>
  <p>Achte besonders darauf, <b>wie lange die Menschen an einem Ort blieben</b>. Daran erkennst du die Abschnitte am besten.</p>
  ${epochenKarten}
  <p><b>Davor</b> (ab etwa 4 200 000 v. Chr.): die Wiege der Menschheit mit den ersten Vorfahren in Afrika. <b>Danach</b> (2 200 – 800 v. Chr.): die Bronzezeit mit Werkzeugen aus Metall.</p>
  <h3>Wie die Steinzeit endete</h3><p>Die Menschen entdeckten die <b>Bronze</b>. Sie ist ein Metall und ersetzte die Steinwerkzeuge. Es entstanden <b>Handelsstraßen</b> und <b>befestigte Dörfer</b>. Der <b>Bronzegießer</b> war ein angesehener Beruf.</p>
  <div class="box tip">💡 <b>Mikrolithen</b> kommt aus dem Griechischen: <i>mikros</i> = klein, <i>lithos</i> = Stein. Also: kleine Steinspitzen.</div>`,
  practice:[
    { type:"order", id:"z1", title:"Die Abschnitte ordnen", prompt:"Tippe die Abschnitte in der richtigen Reihenfolge an. Beginne mit dem ältesten.", items:["Wiege der Menschheit","Altsteinzeit","Mittelsteinzeit","Jungsteinzeit","Bronzezeit"] },
    { type:"label", id:"z2", title:"Den Zeitstrahl beschriften", diagram:"zeitstrahl" },
    { type:"sort", id:"z3", title:"Was gehört wohin?", prompt:"Ordne jedes Merkmal dem richtigen Abschnitt zu.", cats:EPOCHEN, items:[["Faustkeil","alt"],["grobe Steinwerkzeuge","alt"],["Umherziehen als Jäger und Sammler","alt"],["Mikrolithen","mittel"],["Erste Jagd mit Pfeil und Bogen","mittel"],["Häuser bauen","jung"],["Vieh halten","jung"],["Felder bestellen","jung"],["Tongefäße","jung"]] },
    { type:"quiz", id:"z4", title:"Fragen zum Zeitstrahl", questions:[
      open("Warum heißt die Steinzeit „Steinzeit“?", [["stein"],["werkzeug","waffe","gegenstaend","gegenstand"]], "Weil die Menschen ihre Werkzeuge und Waffen vor allem aus Stein herstellten."),
      mc("Vor wie vielen Jahren begann die Steinzeit ungefähr?","Vor 2,6 Millionen Jahren","Vor 2 600 Jahren","Vor 26 000 Jahren","Vor 260 Millionen Jahren"),
      open("Wie heißen die drei Abschnitte der Steinzeit?", [["altstein","alt"],["mittel"],["jung"]], "Altsteinzeit, Mittelsteinzeit und Jungsteinzeit."),
      mc("Welcher Abschnitt dauerte am längsten?","Die Altsteinzeit","Die Mittelsteinzeit","Die Jungsteinzeit","Alle waren gleich lang"),
      open("Was sind Mikrolithen?", [["klein"],["stein","spitze"]], "Kleine Steinspitzen aus Feuerstein."),
      mc("Welche Entdeckung beendete die Steinzeit?","Die Bronze","Das Feuer","Das Rad aus Stein","Das Papier"),
      open("Welcher Beruf war in der Bronzezeit hoch angesehen?", [["bronzegiess","giesser"]], "Der Beruf des Bronzegießers.") ]},
    { type:"gap", id:"z5", title:"Lückentext: Überblick", prompt:"Ergänze die Lücken.", lines:["Der älteste Abschnitt der Steinzeit heißt [Altsteinzeit].","Das wichtigste Werkzeug war dort der [Faustkeil].","In der Jungsteinzeit bauten die Menschen [Häuser|Haeuser] und wurden sesshaft.","Auf die Jungsteinzeit folgte die [Bronzezeit]."] },
    { type:"pick", id:"z7", neu:true, title:"Richtig oder falsch? Finde das Lösungswort", prompt:"Stimmt die Aussage? Tippe richtig oder falsch an. Die Buchstaben deiner richtigen Antworten ergeben von oben nach unten ein Werkzeug.", lines:["Die meisten Werkzeuge der Steinzeit waren aus Stein. {*richtig: F|falsch: M}","Die Menschen der Altsteinzeit zogen als Jäger und Sammler umher. {*richtig: A|falsch: O}","Man teilt die Steinzeit in fünf Abschnitte ein. {richtig: I|*falsch: U}","Die Altsteinzeit war der längste Abschnitt. {*richtig: S|falsch: R}","In der Mittelsteinzeit benutzte niemand mehr Feuerstein. {richtig: N|*falsch: T}","Mikrolithen sind riesige Steinblöcke. {richtig: E|*falsch: K}","In der Jungsteinzeit hielten die Menschen Vieh. {*richtig: E|falsch: A}","Erst in der Jungsteinzeit zogen die Menschen in Höhleneingänge. {richtig: L|*falsch: I}","Mit der Entdeckung der Bronze ging die Steinzeit zu Ende. {*richtig: L|falsch: G}"] },
    { type:"write", id:"z6", extra:true, title:"Die Steinzeit in vier Sätzen", prompt:"Erkläre einem jüngeren Kind, was die Steinzeit war und in welche Abschnitte man sie einteilt.", keywords:["Millionen Jahre","Stein","Altsteinzeit","Mittelsteinzeit","Jungsteinzeit","Bronze"], muster:"Die Steinzeit begann vor rund 2,6 Millionen Jahren. Die Menschen machten ihre Werkzeuge vor allem aus Stein. Man teilt sie in Altsteinzeit, Mittelsteinzeit und Jungsteinzeit ein. Sie endete, als die Menschen Bronze entdeckten." }],
  cards:[["Steinzeit","Zeit von vor rund 2,6 Millionen Jahren bis etwa 2000 v. Chr., in der Werkzeuge vor allem aus Stein waren"],["Altsteinzeit","2 500 000 bis 9 500 v. Chr.: Faustkeil, Feuer, Jäger und Sammler"],["Mittelsteinzeit","9 500 bis 5 500 v. Chr.: Mikrolithen, Harpune, Pfeil und Bogen"],["Jungsteinzeit","5 500 bis 2 200 v. Chr.: Häuser, Ackerbau, Viehzucht, Töpfern"],["Bronzezeit","2 200 bis 800 v. Chr.: Metall ersetzt den Stein."],["Mikrolithen","Kleine Steinspitzen (griechisch: mikros = klein, lithos = Stein)"],["Bronzegießer","Angesehener Beruf in der Bronzezeit"],["Handelsstraßen","Wege für den Handel, die in der Bronzezeit entstanden"]],
  test:[
    mc("Wann begann die Steinzeit ungefähr?","Vor 2,6 Millionen Jahren","Vor 10 000 Jahren","Vor 2 000 Jahren","Vor 100 Millionen Jahren"),
    open("Woraus stellten die Menschen damals die meisten Werkzeuge her?", [["stein"]], "Aus Stein."),
    mc("Welche Reihenfolge stimmt?","Altsteinzeit – Mittelsteinzeit – Jungsteinzeit","Jungsteinzeit – Mittelsteinzeit – Altsteinzeit","Mittelsteinzeit – Altsteinzeit – Jungsteinzeit","Altsteinzeit – Jungsteinzeit – Mittelsteinzeit"),
    open("Welcher Abschnitt folgte auf die Steinzeit?", [["bronze"]], "Die Bronzezeit."),
    mc("Was ist typisch für die Altsteinzeit?","Der Faustkeil","Das Langhaus","Der Webstuhl","Das Bronzeschwert"),
    open("Was ist das typische Merkmal der Mittelsteinzeit?", [["mikrolith","steinspitze","feuersteinspitze","kleine spitze","pfeil","harpune"]], "Die Mikrolithen, also kleine Steinspitzen."),
    mc("Was ist typisch für die Jungsteinzeit?","Ackerbau und Viehzucht","Leben ohne Feuer","Umherziehen mit den Mammuts","Werkzeuge aus Eisen"),
    open("Was bedeutet das griechische Wort „mikros“?", [["klein"]], "Klein."),
    mc("Wozu nutzten die Menschen Tongefäße?","Um die Ernte länger zu lagern","Um damit zu jagen","Um Feuer zu entfachen","Um Häuser zu bauen"),
    mc("Was entstand in der Bronzezeit?","Handelsstraßen und befestigte Dörfer","Die ersten Höhlenmalereien","Die ersten Faustkeile","Die ersten Speere") ] },
// ================================================================ 2
{ id:"wiege", emoji:"🌍", color:"#c98a1b", title:"Die Wiege der Menschheit", short:"Afrika, aufrechter Gang und Lucy",
  learn: wichtig(["Unsere Vorfahren stammen aus <b>Afrika</b>.","Sie lebten zuerst auf <b>Bäumen</b> im Regenwald. Als sich das <b>Klima</b> änderte, kamen sie in die <b>Savanne</b>.","Durch den <b>aufrechten Gang</b> konnten sie über das hohe Gras schauen.","<b>Lucy</b> ist ein rund <b>3 Millionen Jahre</b> altes Skelett aus Äthiopien."])
  + `<h3>Vom Baum in die Savanne</h3><p>In Afrika wurden sehr alte Schädel gefunden, zum Beispiel im heutigen Tschad in Zentralafrika. Dort lebten Vorfahren schon vor rund <b>7 bis 8 Millionen Jahren</b>. Forscherinnen und Forscher schließen daraus: Menschen und Affen hatten <b>gemeinsame Vorfahren</b>.</p>
  <p>Das Klima wurde kühler und der Regenwald schrumpfte. Unsere Vorfahren mussten die Bäume verlassen. In der <b>Savanne</b> wuchs hohes Gras. Wer dort klein ist und auf vier Beinen läuft, sieht wenig und wird leicht zur <b>Beute</b>.</p>
  <h3>Der aufrechte Gang</h3><div class="box def">Wer auf <b>zwei Beinen</b> geht, sieht Raubtiere früher und findet Nahrung leichter. Außerdem sind die <b>Hände frei</b>.</div>
  <h3>Lucy</h3><p><b>1974</b> entdeckten Forscher in <b>Äthiopien</b> ein weibliches Skelett. Am <b>Beckenknochen</b> erkannten sie, dass Lucy aufrecht ging. Sie ist eines der bekanntesten Skelette der Welt.</p>
  <h3>Das Gehirn wird größer</h3><p>Über Millionen Jahre wuchs das <b>Gehirn</b>. Die Vorfahren lernten immer mehr und bauten Werkzeuge. <b>Homo</b> heißt „Mensch“. Wir selbst heißen <b>Homo sapiens</b>, der „wissende Mensch“. Afrika verließen die Menschen erst vor rund <b>100 000 Jahren</b>.</p>
  <div class="box tip">💡 „Wiege“ meint hier: der Ort, an dem alles begann.</div>`,
  practice:[
    { type:"order", id:"w1", title:"Vom Baum zum Menschen", prompt:"Bringe die Ereignisse in die richtige Reihenfolge.", items:["Leben auf Bäumen im Regenwald","Das Klima ändert sich","Leben in der Savanne","Aufrechter Gang auf zwei Beinen","Lucy lebt in Äthiopien","Das Gehirn wird immer größer","Menschen verlassen Afrika"] },
    { type:"pick", id:"w2", title:"Tippe das richtige Wort an", prompt:"Nur ein Wort passt.", lines:["Unsere Vorfahren stammen aus {Europa|*Afrika|Asien}.","Zuerst lebten sie auf {*Bäumen|Bergen} im Regenwald.","Später lebten sie in der {Wüste|*Savanne} mit hohem Gras.","Durch den aufrechten Gang konnten sie {*über das Gras schauen|schneller schwimmen}.","„Homo“ bedeutet {*Mensch|Affe}."] },
    { type:"quiz", id:"w3", title:"Fragen zur Wiege der Menschheit", questions:[
      open("Von welchem Kontinent stammen unsere Vorfahren?", [["afrika"]], "Aus Afrika."),
      mc("Warum mussten unsere Vorfahren die Bäume verlassen?","Weil sich das Klima änderte","Weil sie zu groß waren","Weil sie Häuser bauen wollten","Weil es zu viele Bäume gab"),
      open("Was war in der Savanne ein Nachteil, wenn man auf vier Beinen ging?", [["beute","raubtier","ueberblick","nicht sehen","wenig sehen","sieht wenig","nichts sehen","sah"]], "Man hatte keinen guten Überblick und wurde leicht zur Beute von Raubtieren."),
      mc("Wer oder was ist Lucy?","Ein rund 3 Millionen Jahre altes Skelett","Eine Höhle in Frankreich","Eine Forscherin","Ein Mammut"),
      open("Woran erkannte man, dass Lucy aufrecht ging?", [["becken"]], "An ihrem Beckenknochen."),
      mc("Wann verließen die Menschen Afrika ungefähr?","Vor rund 100 000 Jahren","Vor rund 100 Jahren","Vor rund 8 Millionen Jahren","Vor rund 2 000 Jahren"),
      open("Was bedeutet „Homo sapiens“?", [["wissend","weis","klug","vernuenft"],["mensch"]], "Der wissende Mensch.") ]},
    { type:"gap", id:"w4", title:"Steckbrief: Lucy", prompt:"Ergänze den Steckbrief.", lines:["Entdeckt im Jahr: [1974]","Fundland: [Äthiopien|Aethiopien]","Alter: rund [3|drei] Millionen Jahre","Besonderheit: Ihr [Beckenknochen|Becken] zeigt den aufrechten Gang."] },
    { type:"write", id:"w5", title:"Warum auf zwei Beinen?", prompt:"Erkläre, warum der aufrechte Gang in der Savanne ein Vorteil war.", keywords:["Savanne","hohes Gras","Überblick","Raubtiere","Nahrung","Hände"], muster:"In der Savanne wuchs hohes Gras. Auf zwei Beinen hatten unsere Vorfahren einen besseren Überblick. Sie konnten Raubtiere früher sehen und leichter Nahrung finden. Außerdem waren die Hände frei." }],
  cards:[["Wiege der Menschheit","Afrika, denn dort lebten unsere ersten Vorfahren"],["Savanne","Landschaft mit hohem Gras und wenigen Bäumen"],["Aufrechter Gang","Gehen auf zwei Beinen: besserer Überblick und freie Hände"],["Lucy","Rund 3 Millionen Jahre altes Skelett, 1974 in Äthiopien gefunden"],["Beckenknochen","Zeigt bei Lucy, dass sie aufrecht ging"],["Homo","Bedeutet „Mensch“"],["Homo sapiens","„Der wissende Mensch“ – das sind wir"],["Vor rund 100 000 Jahren","Menschen verlassen Afrika."]],
  test:[
    mc("Welcher Kontinent heißt „Wiege der Menschheit“?","Afrika","Europa","Asien","Australien"),
    open("Wo lebten unsere Vorfahren, bevor sie in die Savanne kamen?", [["baum","baeum","regenwald","wald"]], "Auf Bäumen im Regenwald."),
    mc("Was wächst in der Savanne vor allem?","Hohes Gras","Dichter Regenwald","Moos und Eisblumen","Tannen"),
    open("Nenne einen Vorteil des aufrechten Gangs.", [["ueberblick","sehen","schauen","sicht","haend","hand","raubtier","nahrung"]], "Man hat einen besseren Überblick und sieht Raubtiere früher."),
    mc("Wo wurde Lucy gefunden?","In Äthiopien","In Frankreich","In Deutschland","In der Türkei"),
    open("Wie alt ist das Skelett von Lucy ungefähr?", [["3 mio","3 million","drei million","3.000.000","3 000 000","3,2"]], "Rund 3 Millionen Jahre."),
    mc("Welcher Knochen verriet den aufrechten Gang?","Der Beckenknochen","Der Fingerknochen","Der Kiefer","Die Rippe"),
    open("Was bedeutet „Homo“?", [["mensch"]], "Mensch."),
    mc("Welcher Körperteil wurde über Millionen Jahre immer größer?","Das Gehirn","Die Eckzähne","Der Schwanz","Die Ohren"),
    mc("Was hatten Menschen und Affen?","Gemeinsame Vorfahren","Gemeinsame Häuser","Die gleiche Sprache","Die gleichen Werkzeuge") ] },
// ================================================================ 3
{ id:"altsteinzeit", emoji:"🔥", color:"#c8452e", title:"Die Altsteinzeit", short:"Faustkeil, Feuer und Nomaden",
  learn: wichtig(["Fachbegriff: <b>Paläolithikum</b>. Es ist der <b>längste</b> Abschnitt, rund 2,5 Millionen Jahre.","Der <b>Faustkeil</b> ist das älteste bekannte Werkzeug. Er ist aus <b>Silex</b> (Feuerstein).","Das <b>Feuer</b> gab Wärme, Licht, Schutz und gekochtes Essen.","Die Menschen waren <b>Jäger und Sammler</b> und zogen als <b>Nomaden</b> umher."])
  + `<h3>Der Faustkeil</h3><p>Silex ist sehr hart. Die Menschen schlugen Stücke davon ab, bis scharfe Kanten entstanden. Mit großen Faustkeilen konnten sie <b>graben</b> und <b>Holz bearbeiten</b>. Kleine, scharfe benutzten sie wie ein <b>Messer</b> oder zum <b>Abschaben</b> von Fett.</p>
  <h3>Das Feuer</h3><div class="cards"><div class="box def">🍖 <b>Kochen und Braten:</b> Das Essen ist leichter zu verdauen.</div><div class="box def">🌡️ <b>Wärme:</b> Die Menschen sind vor Kälte geschützt.</div><div class="box def">🐅 <b>Schutz:</b> Helles Licht schreckt Raubtiere ab.</div><div class="box def">🛠️ <b>Handwerk:</b> Speerspitzen werden hart, aus Birkenpech wird Leim.</div></div>
  <p>Das <b>Lagerfeuer</b> durfte nie ausgehen. Deshalb passte immer jemand darauf auf und legte Holz nach.</p>
  <p>Zuerst kannten die Menschen Feuer nur von <b>Blitzen</b> und <b>Buschbränden</b>. Vermutlich trugen sie <b>Glut</b> von Ort zu Ort. Ab etwa 700 000 v. Chr. konnten sie Feuer durch <b>Reibung</b> selbst machen.</p>
  <h3>So lebten die Menschen</h3><p>Sie zogen ihrer Beute hinterher. Menschen ohne festen Wohnort heißen <b>Nomaden</b>. Sie wohnten in <b>Höhleneingängen</b> oder <b>Zelten aus Tierhäuten</b> und trugen <b>Felle</b>. Sie aßen Fleisch, Beeren, Früchte und Wurzeln.</p>
  <h3>Die Mammutjagd</h3><p>Ein Mammut lieferte sehr viel Fleisch. Es reichte einer Gruppe für lange Zeit, <b>bis zu etwa einem Jahr</b>. Aber die Jagd war schwer und gefährlich:</p>
  <ol><li>Die Jäger brachen <b>früh</b> auf und verfolgten das Tier oft <b>tagelang oder sogar wochenlang</b>.</li><li>Sie jagten in <b>kleinen Gruppen</b> von etwa sieben Leuten.</li><li>Mit <b>Fackeln</b> und Lärm trieben sie das Mammut in eine bestimmte Richtung, bis es nicht mehr ausweichen konnte.</li><li>Dann erlegten sie es mit <b>Wurfspeeren</b> und zerlegten es mit dem <b>Faustkeil</b>.</li></ol>
  <div class="box def">🔥 <b>So baute man eine Fackel:</b> Ein Ast wurde oben mit <b>Tierhaut</b> umwickelt und mit <b>Fett</b> eingerieben.</div>
  <div class="box def">🌳 <b>So trug man Glut:</b> in einem Behälter aus <b>Birkenrinde</b>. Außen wurde er mit <b>Schnee</b> feucht gehalten, damit er nicht verbrannte.</div>
  <p>Im Winter gab es auch <b>Fisch</b>: Mit spitzen Knochen schlugen die Menschen Löcher in das Eis zugefrorener Seen.</p>`,
  practice:[
    { type:"sort", id:"a1", title:"Faustkeil oder Feuer?", prompt:"Wobei half was?", cats:[["k","🪨 Faustkeil"],["f","🔥 Feuer"]], items:[["graben","k"],["Fleisch schneiden","k"],["Fett von Häuten abschaben","k"],["Löcher in Holz schlagen","k"],["Fleisch braten","f"],["Raubtiere abschrecken","f"],["die Wohnstätte wärmen","f"],["Speerspitzen härten","f"]] },
    { type:"quiz", id:"a2", title:"Fragen zur Altsteinzeit", questions:[
      open("Wie heißt das älteste bekannte Werkzeug der Menschheit?", [["faustkeil"]], "Der Faustkeil."),
      mc("Aus welchem Gestein wurden Faustkeile gemacht?","Silex (Feuerstein)","Sandstein","Marmor","Kreide"),
      liste("Nenne zwei Vorteile des Feuers.", 2, ["waerm","heiz","koch","brat","schuetz","schreck","licht","haert","leim"], "Feuer wärmte die Menschen und schützte sie vor Raubtieren. Sie konnten auch kochen und braten."),
      mc("Woher kannten die ersten Menschen das Feuer?","Von Blitzeinschlägen und Buschbränden","Aus Streichhölzern","Von der Bronze","Aus dem Meer"),
      open("Wie konnten die Menschen später selbst Feuer machen?", [["reib"]], "Durch Reibung."),
      open("Wie nennt man Menschen ohne festen Wohnort, die umherziehen?", [["nomad"]], "Nomaden."),
      mc("Wo wohnten die Menschen der Altsteinzeit?","In Höhleneingängen und Zelten aus Tierhäuten","In Langhäusern","In Burgen","In Steinhäusern mit Dach") ]},
    { type:"pick", id:"a3", title:"Tippe das richtige Wort an", prompt:"Nur ein Wort passt.", lines:["Die Altsteinzeit ist der {kürzeste|*längste} Abschnitt der Steinzeit.","Ihr Fachbegriff ist {*Paläolithikum|Neolithikum}.","Gekochtes Essen ist {*leichter|schwerer} zu verdauen.","Aus {*Birkenpech|Bronze} stellten die Menschen Leim her.","Bevor sie Feuer machen konnten, trugen sie {Asche|*Glut} von Ort zu Ort."] },
    { type:"gap", id:"a4", title:"Lückentext: Leben in der Altsteinzeit", prompt:"Ergänze die Lücken.", lines:["Die Menschen lebten als [Jäger|Jaeger] und [Sammler].","Gegen die Kälte trugen sie [Felle|Fell].","Ihr wichtigstes Werkzeug war der [Faustkeil].","Licht und Wärme gab ihnen das [Feuer]."] },
    { type:"order", id:"a6", neu:true, title:"Die Mammutjagd", prompt:"Bringe die Jagd in die richtige Reihenfolge.", items:["Früh am Morgen aufbrechen","Das Mammut lange verfolgen","Es mit Fackeln in die Enge treiben","Es mit Wurfspeeren erlegen","Es mit dem Faustkeil zerlegen","Das Fleisch zum Lager tragen"] },
    { type:"quiz", id:"a7", neu:true, title:"Fragen zur Mammutjagd", questions:[
      open("Warum lohnte sich die gefährliche Mammutjagd?", [["fleisch","essen","nahrung","jahr","lange zeit","satt"]], "Weil ein Mammut Fleisch für sehr lange Zeit lieferte."),
      mc("Wie viele Jäger gehörten ungefähr zu einer Jagdgruppe?","Etwa sieben","Nur einer","Etwa hundert","Etwa tausend"),
      open("Wozu brauchten die Jäger Fackeln?", [["treib","trieb","richtung","enge","erschreck","angst"]], "Um das Mammut in eine bestimmte Richtung zu treiben."),
      mc("Woraus bestand eine Fackel?","Aus einem Ast mit Tierhaut und Fett","Aus Wachs und Docht","Aus einem Knochen mit Lehm","Aus Feuerstein und Gras"),
      open("Worin trugen die Menschen die Glut?", [["birke","rinde"]], "In einem Behälter aus Birkenrinde."),
      mc("Warum wurde der Glutbehälter außen mit Schnee befeuchtet?","Damit er nicht verbrannte","Damit die Glut ausging","Damit er schwerer wurde","Damit er schöner aussah"),
      open("Wie kamen die Menschen im Winter an Fische?", [["loch","loech","eis"]], "Sie schlugen mit spitzen Knochen Löcher ins Eis.") ]},
    { type:"write", id:"a5", title:"Das Feuer verändert alles", prompt:"Erkläre, warum das Feuer für die Menschen so wichtig war.", keywords:["Wärme","kochen","verdauen","Raubtiere","Licht","Speerspitzen"], muster:"Das Feuer gab den Menschen Wärme und Licht. Sie konnten Nahrung kochen und braten, das war leichter zu verdauen. Raubtiere hatten Angst vor dem hellen Feuer. Außerdem härteten sie im Feuer ihre Speerspitzen." }],
  cards:[["Paläolithikum","Fachbegriff für Altsteinzeit"],["Faustkeil","Ältestes bekanntes Werkzeug, aus Silex geschlagen"],["Silex","Sehr hartes Gestein, auch Feuerstein genannt"],["Nomaden","Menschen ohne festen Wohnort, die umherziehen"],["Jäger und Sammler","Sie leben von der Jagd und von gesammelten Pflanzen."],["Vorteile des Feuers","Wärme, Licht, Schutz, Kochen, Werkzeuge härten"],["Birkenpech","Daraus stellten die Menschen Leim her."],["Glut","Damit trugen die Menschen das Feuer von Ort zu Ort, in einem Behälter aus Birkenrinde."],["Fackel","Ast, oben mit Tierhaut umwickelt und mit Fett eingerieben"],["Mammutjagd","Kleine Gruppen verfolgten das Tier lange und trieben es mit Fackeln in die Enge."]],
  test:[
    mc("Wie heißt die Altsteinzeit mit Fachbegriff?","Paläolithikum","Mesolithikum","Neolithikum","Mikrolithikum"),
    open("Welches Werkzeug ist typisch für die Altsteinzeit?", [["faustkeil"]], "Der Faustkeil."),
    mc("Warum eignete sich Silex gut?","Er ist sehr hart","Er ist sehr weich","Er brennt gut","Er schwimmt"),
    open("Wozu benutzte man kleine, scharfe Faustkeile?", [["schneid","messer","schab","fleisch","fett"]], "Zum Schneiden von Fleisch und zum Abschaben von Fett."),
    mc("Wie schützte das Feuer vor Raubtieren?","Das helle Licht schreckte sie ab","Es machte die Menschen unsichtbar","Es lockte sie in Fallen","Es roch nach Beeren"),
    open("Wie machten die Menschen später selbst Feuer?", [["reib"]], "Durch Reibung."),
    mc("Was sind Nomaden?","Menschen, die ohne festen Wohnort umherziehen","Menschen, die Häuser bauen","Menschen, die Getreide anbauen","Menschen, die auf Bäumen leben"),
    liste("Was aßen die Menschen der Altsteinzeit? Nenne zwei Dinge.", 2, ["fleisch","beere","fruecht","wurzel","fisch","pilz","eier","nuess"], "Fleisch, Beeren, Früchte und Wurzeln."),
    mc("Wie lange dauerte die Altsteinzeit ungefähr?","2,5 Millionen Jahre","2 500 Jahre","25 000 Jahre","250 Jahre"),
    mc("Womit trieben die Jäger ein Mammut in die Enge?","Mit Fackeln","Mit Pferden","Mit Netzen","Mit Booten") ] },
// ================================================================ 4
{ id:"mittelsteinzeit", emoji:"🏹", color:"#2f8f63", title:"Die Mittelsteinzeit", short:"Wärmeres Klima, Wälder und neue Jagdwaffen",
  learn: wichtig(["Fachbegriff: <b>Mesolithikum</b>.","Es wurde <b>wärmer</b>: Gletscher schmolzen, <b>Wälder</b> wuchsen, das <b>Mammut</b> starb aus.","Die Menschen jagten mit <b>Harpunen</b>, <b>Pfeil und Bogen</b> und <b>Fallgruben</b>.","<b>Feuerstein</b> war das wichtigste Material. Kleine Spitzen daraus heißen <b>Mikrolithen</b>.","Die Menschen blieben oft <b>mehrere Monate</b> an einem Ort, am liebsten am Wasser."])
  + `<h3>Das Klima ändert sich</h3><p>Das Mammut war an die Kälte angepasst und starb aus. <b>Rentiere</b> wanderten in den kalten <b>Norden</b>. Dafür lebten in den neuen Wäldern <b>Wildschweine, Auerochsen und Rothirsche</b>.</p>
  <h3>Neue Jagd</h3><div class="box def"><b>So funktionierte die Fallgrube:</b> 1. ein tiefes Loch graben, 2. spitze Pfähle hineinstellen, 3. mit Ästen und Blättern abdecken, 4. das Tier zur Falle treiben.</div>
  <h3>Feuer aus Stein</h3><p>Schlägt man Feuerstein auf bestimmte Steine, entstehen <b>Funken</b>. Damit zündeten die Menschen trockenes Gras oder <b>Baumschwämme</b> an.</p>
  <h3>Wohnen am Wasser</h3><p>An <b>Flüssen und Seen</b> gab es immer Wasser und viele Tiere. Außerdem konnte man sich dort gut <b>orientieren</b>.</p>
  <div class="box tip">🔍 Kunstwerke aus der Mittelsteinzeit sind sehr selten. Warum, ist bis heute ein Rätsel.</div>`,
  practice:[
    { type:"sort", id:"m1", title:"Vorher und nachher", prompt:"Was passt zur kalten Eiszeit, was zur warmen Mittelsteinzeit?", cats:[["k","❄️ Eiszeit"],["w","🌳 Mittelsteinzeit"]], items:[["Mammut","k"],["riesige Gletscher","k"],["kaum Bäume","k"],["Laubwälder","w"],["Rothirsch","w"],["Wildschwein","w"],["Mikrolithen","w"]] },
    { type:"order", id:"m2", title:"Eine Fallgrube bauen", prompt:"Bringe die Schritte in die richtige Reihenfolge.", items:["Ein tiefes Loch graben","Spitze Pfähle hineinstellen","Mit Ästen und Blättern abdecken","Das Tier zur Falle treiben","Das Tier stürzt hinein"] },
    { type:"quiz", id:"m3", title:"Fragen zur Mittelsteinzeit", questions:[
      open("Wie veränderte sich das Klima in der Mittelsteinzeit?", [["waerm","warm"]], "Es wurde immer wärmer."),
      mc("Warum starb das Mammut aus?","Es war an das Leben in der Kälte angepasst","Es konnte nicht schwimmen","Es wurde zu groß","Es fraß nur Fisch"),
      open("Wohin wanderten die Rentiere?", [["nord"]], "In den kälteren Norden."),
      liste("Nenne zwei Waffen oder Hilfsmittel für die Jagd in der Mittelsteinzeit.", 2, ["harpune","bogen","fall","speer"], "Harpunen, Pfeil und Bogen und Fallgruben."),
      mc("Wie entzündeten die Menschen mit Feuerstein Feuer?","Sie schlugen Funken","Sie rieben ihn mit Wasser ein","Sie legten ihn in die Sonne","Sie warfen ihn weg"),
      open("Warum lebten die Menschen gern an Flüssen und Seen?", [["wasser","tier","fisch","orientier"]], "Dort gab es immer Wasser und viele Tiere. Außerdem konnten sie sich gut orientieren."),
      mc("Was ist aus der Mittelsteinzeit nur sehr selten erhalten?","Kunstwerke","Feuersteine","Pfeilspitzen","Harpunen") ]},
    { type:"pick", id:"m4", title:"Tippe das richtige Wort an", prompt:"Nur ein Wort passt.", lines:["Der Fachbegriff für Mittelsteinzeit ist {*Mesolithikum|Paläolithikum}.","Die Gletscher {wuchsen|*schmolzen}.","Kleine Spitzen aus Feuerstein heißen {*Mikrolithen|Faustkeile}.","Die Menschen blieben oft mehrere {*Monate|Jahrhunderte} an einem Ort.","Für Pfeilspitzen nahmen sie Feuerstein oder {*Tierknochen|Eisen}."] },
    { type:"write", id:"m5", title:"Warum neue Waffen?", prompt:"Erkläre, wie das wärmere Klima die Jagd verändert hat.", keywords:["wärmer","Wälder","Mammut","Rothirsche","Pfeil und Bogen","Fallen"], muster:"Es wurde wärmer und Wälder breiteten sich aus. Das Mammut starb aus. Nun jagten die Menschen Waldtiere wie Rothirsche und Wildschweine. Dafür nutzten sie Pfeil und Bogen, Harpunen und Fallen." }],
  cards:[["Mesolithikum","Fachbegriff für Mittelsteinzeit"],["Klima in der Mittelsteinzeit","Es wird wärmer, Gletscher schmelzen, Wälder wachsen."],["Neue Beutetiere","Wildschweine, Auerochsen und Rothirsche"],["Harpune","Jagdwaffe mit Spitze, vor allem für den Fischfang"],["Fallgrube","Tiefes Loch mit spitzen Pfählen, mit Ästen und Blättern abgedeckt"],["Feuerstein","Wichtigstes Material: für Spitzen und zum Feuermachen"],["Baumschwamm","Pilz an Bäumen, der sich gut anzünden lässt"],["Lieblingsplätze","Ufer von Flüssen und Seen"]],
  test:[
    mc("Was geschah mit den Gletschern?","Sie schmolzen","Sie wurden größer","Sie wurden zu Bergen","Nichts"),
    open("Welches große Tier der Eiszeit starb aus?", [["mammut"]], "Das Mammut."),
    mc("Welche Tiere jagten die Menschen nun vor allem?","Rothirsche, Wildschweine und Auerochsen","Mammuts und Säbelzahnkatzen","Schafe und Ziegen","Dinosaurier"),
    open("Wie heißen die kleinen Spitzen aus Feuerstein?", [["mikrolith"]], "Mikrolithen."),
    mc("Womit wurde eine Fallgrube abgedeckt?","Mit Ästen und Blättern","Mit Steinplatten","Mit Fellen und Leder","Mit Eis"),
    open("Was war das wichtigste Material der Mittelsteinzeit?", [["feuerstein","silex"]], "Feuerstein."),
    mc("Wo siedelten die Menschen am liebsten?","An Fluss- und Seeufern","Auf Berggipfeln","In der Wüste","Auf Gletschern"),
    open("Welche Jagdwaffe schießt man mit einer Sehne ab?", [["pfeil","bogen"]], "Pfeil und Bogen."),
    mc("Wie heißt die Mittelsteinzeit mit Fachbegriff?","Mesolithikum","Neolithikum","Paläolithikum","Bronzikum"),
    mc("Was zündeten die Menschen mit den Funken an?","Trockenes Gras oder Baumschwämme","Nasse Blätter","Steine","Felle") ] },
// ================================================================ 5
{ id:"jungsteinzeit", emoji:"🌾", color:"#8a7a1d", title:"Die Jungsteinzeit", short:"Sesshaft werden, Ackerbau und Viehzucht",
  learn: wichtig(["Fachbegriff: <b>Neolithikum</b> (<i>neo</i> = jung, neu).","Die Menschen wurden <b>sesshaft</b>: Sie bauten Häuser und blieben an einem Ort.","Sie wurden <b>Bauern</b> mit <b>Ackerbau</b> und <b>Viehzucht</b>.","Neu waren das <b>Steinbeil</b> und Gefäße aus <b>Keramik</b>.","Alles begann im <b>Fruchtbaren Halbmond</b>."])
  + `<h3>Vom Jäger zum Bauern</h3><p>Die Menschen züchteten <b>Schafe, Ziegen und Rinder</b> und bauten <b>Getreide</b> an. So hatten sie täglich <b>Milch</b> und Fleisch und mussten nicht mehr lange jagen. Das <b>wärmere Klima</b> half beim Anbau.</p>
  <div class="box def"><b>Sesshaft</b> bedeutet: Man wohnt dauerhaft an einem Ort. Das Gegenteil sind <b>Nomaden</b>.</div>
  <h3>Neue Erfindungen</h3><ul><li><b>Keramik:</b> In Krügen konnte man die Ernte lagern und Wasser tragen.</li><li><b>Bandkeramik:</b> So heißen die Gefäße, weil sie mit <b>Bändern</b> verziert sind. Die Muster drückte man in den weichen Ton.</li><li><b>Steinbeil:</b> ein wichtiges Werkzeug für das Leben als Bauer.</li><li><b>Fischfang:</b> bessere Angeln, Boote und Netze aus <b>Bast</b>.</li></ul>
  <h3>Der Fruchtbare Halbmond</h3><p>So nennt man ein Gebiet im Nahen Osten. Dazu gehören Teile der heutigen Länder <b>Türkei, Syrien, Libanon, Israel, Jordanien, Irak und Iran</b>. Der Boden war dort besonders fruchtbar. Deshalb gab es hier die ersten Bauern.</p>`,
  practice:[
    { type:"sort", id:"j1", title:"Nomaden oder Bauern?", prompt:"Ordne zu.", cats:[["n","🏕️ Jäger und Sammler"],["b","🌾 Bauern der Jungsteinzeit"]], items:[["ziehen umher","n"],["wohnen in Zelten","n"],["folgen den Beutetieren","n"],["sind sesshaft","b"],["züchten Schafe und Ziegen","b"],["bauen Getreide an","b"],["lagern Vorräte in Krügen","b"],["wohnen in Häusern","b"]] },
    { type:"quiz", id:"j2", title:"Fragen zur Jungsteinzeit", questions:[
      open("Was bedeutet „sesshaft“?", [["ort","wohn","bleib","ansied"]], "Man wohnt dauerhaft an einem Ort."),
      liste("Welche Tiere züchteten die Menschen? Nenne zwei.", 2, ["schaf","ziege","rind","kuh","kueh"], "Schafe, Ziegen und Rinder."),
      mc("Welchen Vorteil hatte die Viehzucht?","Milch und Fleisch waren täglich da","Man brauchte kein Wasser","Die Tiere bauten Häuser","Man konnte weiter umherziehen"),
      open("Wozu brauchten die Menschen Gefäße aus Keramik?", [["lager","aufbewahr","wasser","ernte","vorrat","vorraet"]], "Um die Ernte zu lagern und Wasser zu tragen."),
      mc("Woher hat die Bandkeramik ihren Namen?","Von den Bändern, die als Muster darauf sind","Von einer Musikband","Von einem Fluss","Von einem Forscher"),
      open("Wie heißt das Gebiet, in dem die ersten Bauern lebten?", [["halbmond"]], "Der Fruchtbare Halbmond."),
      mc("Was half beim Anbau von Getreide?","Das wärmere Klima","Die Eiszeit","Die Gletscher","Die Mammuts") ]},
    { type:"pick", id:"j3", title:"Tippe das richtige Wort an", prompt:"Nur ein Wort passt.", lines:["Der Fachbegriff für Jungsteinzeit ist {*Neolithikum|Mesolithikum}.","Fischernetze waren aus {Plastik|*Bast}.","Ein wichtiges Werkzeug der Bauern war das {*Steinbeil|Bronzeschwert}.","Der Fruchtbare Halbmond liegt im {hohen Norden|*Nahen Osten}.","Krüge wurden aus {*Ton|Eis} gemacht."] },
    { type:"gap", id:"j4", title:"Lückentext: Die ersten Bauern", prompt:"Ergänze die Lücken.", lines:["In der Jungsteinzeit wurden die Menschen [sesshaft].","Sie lebten nun von Ackerbau und [Viehzucht|Viehhaltung].","Ihre Ernte lagerten sie in Gefäßen aus [Keramik|Ton].","Die ersten Bauern lebten im Fruchtbaren [Halbmond]."] },
    { type:"write", id:"j5", title:"Ein großer Schritt", prompt:"Erkläre, wie sich das Leben der Menschen in der Jungsteinzeit veränderte.", keywords:["sesshaft","Häuser","Ackerbau","Viehzucht","Getreide","Vorräte"], muster:"In der Jungsteinzeit wurden die Menschen sesshaft. Sie bauten Häuser und lebten als Bauern. Mit Ackerbau bekamen sie Getreide, mit Viehzucht Milch und Fleisch. Ihre Vorräte lagerten sie in Tongefäßen." }],
  cards:[["Neolithikum","Fachbegriff für Jungsteinzeit (neo = jung, neu)"],["Sesshaft","Dauerhaft an einem Ort wohnen"],["Ackerbau","Felder bestellen und zum Beispiel Getreide anbauen"],["Viehzucht","Tiere halten, zum Beispiel Schafe, Ziegen und Rinder"],["Keramik","Gefäße aus gebranntem Ton zum Lagern und Tragen"],["Bandkeramik","Keramik der Jungsteinzeit mit Bändern als Muster"],["Steinbeil","Wichtiges Werkzeug der ersten Bauern"],["Fruchtbarer Halbmond","Gebiet im Nahen Osten, in dem die ersten Bauern lebten"]],
  test:[
    mc("Was ist neu in der Jungsteinzeit?","Die Menschen werden sesshaft","Die Menschen entdecken das Feuer","Die Menschen erfinden den Faustkeil","Die Menschen jagen Mammuts"),
    open("Wovon lebten die Bauern? Nenne die zwei wichtigsten Dinge.", [["acker","getreide","feld","anbau"],["vieh","tier"]], "Von Ackerbau und Viehzucht."),
    mc("Was bedeutet „neo“?","jung oder neu","alt","klein","Stein"),
    open("Wie heißen die verzierten Tongefäße dieser Zeit?", [["bandkeramik"]], "Bandkeramik."),
    mc("Welche Tiere wurden gezüchtet?","Schafe, Ziegen und Rinder","Mammuts und Bären","Rentiere und Wölfe","Wildschweine und Auerochsen"),
    open("Wo lebten die ersten Bauern?", [["halbmond","naher osten","nahen osten","tuerkei","syrien","irak","iran"]], "Im Fruchtbaren Halbmond."),
    mc("Welches Land gehört zum Gebiet des Fruchtbaren Halbmonds?","Syrien","Norwegen","Spanien","Island"),
    open("Wie nennt man es, wenn Menschen dauerhaft an einem Ort wohnen?", [["sesshaft"]], "Sesshaft."),
    mc("Warum mussten die Menschen weniger jagen?","Weil sie Vieh hielten","Weil sie kein Fleisch mochten","Weil es keine Tiere mehr gab","Weil sie immer umherzogen"),
    mc("Woraus wurden Fischernetze gemacht?","Aus Bast","Aus Bronze","Aus Stein","Aus Ton") ] },
// ================================================================ 6
{ id:"familie", emoji:"👨‍👩‍👧", color:"#7a4fb5", title:"Familie, Jagen und Sammeln", short:"Kinder, Sippe, Jagdwaffen und Nomaden",
  learn: wichtig(["Die Menschen lebten zusammen in einer <b>Sippe</b>. Jedes Mitglied hatte seine <b>Aufgabe</b>. Eine solche Gruppe nennt man auch <b>Horde</b>.","Es gab keine <b>Schule</b>. Kinder lernten von den <b>Erwachsenen</b>.","Die ersten Jagdwaffen waren <b>Keulen</b> und <b>Speere</b>, später kamen <b>Pfeil und Bogen</b>.","Von einem erlegten Tier wurde <b>alles</b> verwertet."])
  + `<h3>Kinder in der Steinzeit</h3><p>Der Tag richtete sich nach dem <b>Sonnenlicht</b>. Kinder halfen früh mit: Sie sammelten Kräuter, Beeren, Pilze, Eier und Insekten und gruben nach Wurzeln. Sie lernten Spuren lesen, Feuer machen, Werkzeuge bauen und Kleidung nähen. Beim Sammeln war Wissen wichtig: Manche Pilze und Beeren sind <b>giftig</b>!</p><p>Auch die Jagd wurde geübt: Kinder lernten den Umgang mit dem Speer und jagten zuerst <b>kleine Tiere</b> wie Hasen.</p><p>Sie spielten aber auch! Gefunden wurden <b>Murmeln aus Quarz</b> und kleine <b>Knochenflöten</b>.</p>
  <h3>Wer ging jagen?</h3><p>Lange dachte man: Männer jagen, Frauen sammeln. Heute gibt es Funde, die zeigen: <b>Auch Frauen waren Jägerinnen.</b></p>
  <h3>Die Jagd</h3><p>Mit <b>Pfeil und Bogen</b> musste man gefährlichen Tieren nicht mehr so nahe kommen. Fische fing man mit <b>Harpunen</b> und <b>Netzen</b>.</p>
  <h3>Eine Jagdbeute wird verarbeitet: das Rentier</h3><div class="dg" data-d="rentier"></div>
  <div class="scroll"><table class="tbl"><tr><th>Teil des Tieres</th><th>Das wurde daraus</th></tr><tr><td>Fleisch</td><td>Nahrung</td></tr><tr><td>Fell und Haut</td><td>Zelte, Kleider, Schuhe</td></tr><tr><td>Sehnen</td><td>Schnüre, Nähgarn</td></tr><tr><td>Knochen</td><td>Dolche, Angelhaken, Kämme</td></tr><tr><td>Schulterblatt</td><td>Schaufel</td></tr><tr><td>Geweih</td><td>Speerspitzen, Harpunen</td></tr><tr><td>Magen</td><td>Behälter</td></tr></table></div>
  <h3>Nomaden und Rentierjäger</h3><p>Am Ende der letzten Eiszeit zogen sich die Gletscher aus Mitteleuropa nach <b>Skandinavien</b> zurück. Menschen wanderten in die frei gewordenen Gebiete ein. Weil sie vor allem von Rentieren lebten, heißt diese Zeit auch <b>Zeitalter des Rentiers</b>. Die <b>Rentierjäger</b> folgten den Tieren nach Norden. Ihre Hütten waren aus Mammutknochen und Fellen. <b>Nomaden</b> gibt es noch heute, zum Beispiel in <b>Wüstengebieten</b>. Sie ziehen mit ihren <b>Viehherden</b> zu Wasser und Gras.</p>`,
  practice:[
    { type:"sort", id:"f1", title:"Das Rentier wird verwertet", prompt:"Aus welchem Teil des Rentiers wurde das hergestellt?", cats:[["f","Fell und Haut"],["k","Knochen"],["g","Geweih"],["s","Sehnen"],["m","Magen"],["b","Schulterblatt"]], items:[["Zelte","f"],["Kleider","f"],["Schuhe","f"],["Dolch","k"],["Angelhaken","k"],["Kämme","k"],["Speerspitzen","g"],["Harpunen","g"],["Schnüre","s"],["Nähgarn","s"],["Behälter","m"],["Schaufel","b"]] },
    { type:"label", id:"f6", neu:true, title:"Die Teile des Rentiers", diagram:"rentier" },
    { type:"quiz", id:"f2", title:"Fragen zu Kindern und Familie", questions:[
      open("Von wem lernten die Kinder in der Steinzeit?", [["eltern","erwachsen","sippe","vater","mutter"]], "Von ihren Eltern und anderen Erwachsenen der Sippe."),
      liste("Was sammelten die Kinder? Nenne zwei Dinge.", 2, ["kraeut","beere","pilz","fruecht","pflanze","eier","insekt","wurzel","knolle"], "Zum Beispiel Beeren, Pilze, Kräuter, Eier und Insekten."),
      mc("Wonach richtete sich der Tagesablauf?","Nach dem Sonnenlicht","Nach der Uhr","Nach der Schule","Nach dem Mond"),
      open("Womit spielten Kinder in der Steinzeit wahrscheinlich?", [["murmel","floet"]], "Mit Murmeln aus Quarz und mit Knochenflöten."),
      open("Warum mussten sich Sammlerinnen und Sammler gut auskennen?", [["gift","essbar"]], "Weil manche Pflanzen, Beeren und Pilze giftig sind."),
      mc("Wie bereiteten sich Kinder auf die Jagd nach großen Tieren vor?","Sie jagten zuerst kleine Tiere wie Hasen","Sie lasen Bücher darüber","Sie jagten gleich ein Mammut","Sie zähmten Bären"),
      mc("Was ist eine Sippe?","Eine Gemeinschaft, die zusammen lebt","Ein Steinwerkzeug","Eine Suppe","Ein Jagdtier"),
      mc("Was weiß man heute über Frauen in der Steinzeit?","Es gab auch Jägerinnen","Sie durften nicht arbeiten","Sie lebten allein","Sie gingen zur Schule") ]},
    { type:"quiz", id:"f3", title:"Fragen zur Jagd", questions:[
      open("Was waren die ersten Jagdwaffen?", [["keule"],["speer"]], "Keulen und Speere."),
      open("Welchen Vorteil hatten Pfeil und Bogen?", [["naeher","nah","entfern","weit","abstand","distanz","fern"]], "Man musste den gefährlichen Tieren nicht mehr so nahe kommen."),
      mc("Womit fing man Fische?","Mit Harpunen und Netzen","Mit Keulen","Mit Faustkeilen","Mit Fallgruben"),
      open("Wofür benutzten die Menschen Sehnen von Tieren?", [["naeh","faden"]], "Als Faden zum Nähen."),
      mc("Welchen Tieren folgten Jäger in Europa nach Norden?","Den Rentieren","Den Schafen","Den Löwen","Den Dinosauriern"),
      open("Wo leben heute noch Nomaden?", [["wueste"]], "Zum Beispiel in Wüstengebieten.") ]},
    { type:"pick", id:"f4", title:"Damals und heute", prompt:"Tippe das richtige Wort an.", lines:["Steinzeitkinder hatten {mehr|*weniger} Freizeit als Kinder heute.","Heutige Nomaden ziehen mit ihren {*Viehherden|Mammuts} zu Wasser und Gras.","Mit Beginn der {Altsteinzeit|*Jungsteinzeit} endete das Leben als Jäger und Sammler.","Die Felle nutzten die Menschen für Kleidung und {*Zelte|Töpfe}."] },
    { type:"spur", id:"f7", neu:true, title:"Lesespur: Runa packt für die Reise", spur:"runa" },
    { type:"write", id:"f5", title:"Ein Tag als Steinzeitkind", prompt:"Schreibe in der Ich-Form, wie dein Tag in der Steinzeit aussieht.", keywords:["Sonne","Beeren","Wurzeln","Feuer","Spuren","Sippe"], muster:"Ich wache auf, wenn die Sonne aufgeht. Mit meiner Schwester sammle ich Beeren und grabe nach Wurzeln. Mein Vater zeigt mir Spuren von Tieren. Am Abend sitzt die ganze Sippe am Feuer und ich spiele auf meiner Knochenflöte." }],
  cards:[["Sippe oder Horde","Gemeinschaft, die zusammen lebt und in der alle mithelfen"],["Lernen in der Steinzeit","Ohne Schule: Kinder lernten von den Erwachsenen."],["Aufgaben der Kinder","Beeren, Pilze, Eier und Insekten sammeln, Wurzeln ausgraben"],["Spielzeug","Murmeln aus Quarz und kleine Knochenflöten"],["Erste Jagdwaffen","Keulen und Speere"],["Vorteil von Pfeil und Bogen","Man bleibt weiter vom gefährlichen Tier entfernt."],["Sehnen","Fester Faden zum Nähen"],["Zeitalter des Rentiers","Zeit am Ende der letzten Eiszeit, in der die Menschen vor allem von Rentieren lebten"],["Geweih","Daraus wurden Speerspitzen und Harpunen."],["Schulterblatt","Daraus wurde eine Schaufel."]],
  test:[
    mc("Gab es in der Steinzeit eine Schule?","Nein, Kinder lernten von den Erwachsenen","Ja, in jeder Höhle","Ja, aber nur für Jäger","Ja, im Langhaus"),
    open("Wie nennt man die Gemeinschaft, in der die Menschen lebten?", [["sippe","horde"]], "Sippe oder Horde."),
    mc("Welches Spielzeug haben Forscher gefunden?","Murmeln aus Quarz","Puppen aus Plastik","Bälle aus Gummi","Würfel aus Glas"),
    open("Nenne eine der ersten Jagdwaffen.", [["keule","speer"]], "Die Keule oder der Speer."),
    mc("Wozu dienten Sehnen?","Als Faden zum Nähen","Als Nahrung","Als Brennholz","Als Farbe"),
    open("Was machten die Menschen aus Fellen?", [["kleid","zelt","huette","decke"]], "Kleidung und Zelte."),
    mc("Wer ging auf die Jagd?","Männer und auch Frauen","Nur Kinder","Nur alte Menschen","Niemand"),
    open("Womit fing man Fische? Nenne ein Beispiel.", [["harpune","netz","angel"]], "Mit Harpunen oder Netzen."),
    mc("Wem folgen heutige Nomaden?","Dem Wasser und dem Gras für ihre Herden","Den Mammuts","Den Vögeln","Den Fischen"),
    mc("Was wurde aus dem Geweih des Rentiers hergestellt?","Speerspitzen und Harpunen","Zelte und Schuhe","Schnüre und Nähgarn","Suppe") ] },
// ================================================================ 7
{ id:"wohnen", emoji:"🛖", color:"#a65f2b", title:"Wohnen und Kleidung", short:"Zelte, Langhäuser, Felle und Leinen",
  learn: wichtig(["Die Menschen lebten <b>nicht dauerhaft in Höhlen</b>. Sie nutzten nur die <b>Eingänge</b>, denn innen ist es kalt und dunkel.","Sie bauten <b>Hütten</b> aus Ästen, in der Eiszeit <b>Zelte aus Mammutknochen</b> und Fellen.","In der Jungsteinzeit entstanden <b>Langhäuser</b>.","Kleidung war zuerst aus <b>Fell</b>, später aus <b>Leder, Leinen und Wolle</b>."])
  + `<h3>Vom Ast zum Langhaus</h3><ol><li><b>Asthütten:</b> Äste und Zweige, unten ein Kreis aus Steinen. Gras und Blätter hielten Regen und Wind ab, verrotteten aber.</li><li><b>Zelte der Eiszeit:</b> Es gab kaum Bäume. Deshalb nahmen die <b>Neandertaler</b> Mammutknochen und Stoßzähne als Stützen und deckten sie mit Fellen ab.</li><li><b>Zelte aus Holz:</b> Als es wärmer wurde, gab es wieder Holz für das Gerüst.</li><li><b>Langhäuser:</b> die ersten Häuser, mit Bereichen zum Schlafen, Wohnen und Kochen. Die große Feuerstelle war meist vor dem Haus.</li></ol>
  <h3>Kleidung</h3><p>Unsere Vorfahren verloren nach und nach ihr dichtes Fell, denn in der Savanne war es heiß. Kleidung brauchten die Menschen erst in der kalten <b>Eiszeit</b>, zur Zeit der Neandertaler.</p>
  <div class="box def"><b>So entstand ein Fellkleid:</b> Fell aufhängen → Fleisch und Fett mit dem <b>Steinschaber</b> entfernen → Stücke mit <b>Knochennadel</b> und <b>Tiersehnen</b> zusammennähen.</div>
  <p>Etwa ab der Jungsteinzeit gab es <b>Leder</b>, später <b>Leinen</b>: Aus den Stängeln der Pflanze gewinnt man Fasern und webt sie auf dem <b>Webstuhl</b>. Dann kam <b>Schafwolle</b> dazu. Die Schuhe waren aus Leder und mit <b>Gras</b> ausgestopft. Socken kannte man nicht.</p>`,
  practice:[
    { type:"order", id:"h1", title:"Wohnen im Lauf der Zeit", prompt:"Beginne mit der ältesten Wohnform.", items:["Hütten aus Ästen und Zweigen","Zelte aus Mammutknochen und Fellen","Zelte aus Holz und Fellen","Langhäuser"] },
    { type:"order", id:"h2", title:"Ein Fellkleid herstellen", prompt:"Bringe die Schritte in die richtige Reihenfolge.", items:["Ein Tier jagen","Das Fell aufhängen","Fett mit dem Steinschaber entfernen","Fellstücke zusammennähen","Das Kleid anziehen"] },
    { type:"quiz", id:"h3", title:"Fragen zum Wohnen", questions:[
      open("Warum wohnten die Menschen nicht tief in Höhlen?", [["kalt","dunkel","kaelte"]], "Weil es dort kalt und dunkel ist."),
      mc("Welchen Teil der Höhlen nutzten sie als Schutz?","Die Eingänge","Die tiefsten Gänge","Das Dach","Den Keller"),
      open("Warum bauten die Menschen in der Eiszeit mit Mammutknochen?", [["baum","baeum","holz","pflanz"]], "Weil es in der Kälte kaum Bäume und damit kaum Holz gab."),
      mc("Welches Problem hatten Hütten mit Gras?","Das Gras verrottete","Das Gras war zu schwer","Das Gras brannte nie","Das Gras war giftig"),
      open("Wie heißen die ersten Häuser der Jungsteinzeit?", [["langhaus","langhaeus"]], "Langhäuser."),
      mc("Wo war die große Feuerstelle beim Langhaus meistens?","Vor dem Haus","Auf dem Dach","Im Bett","Es gab keine") ]},
    { type:"quiz", id:"h4", title:"Fragen zur Kleidung", questions:[
      open("Warum brauchten die Menschen in der Eiszeit Kleidung?", [["kalt","kaelt","warm","waerm"]], "Weil es sehr kalt wurde."),
      mc("Womit nähten sie?","Mit Knochennadeln und Tiersehnen","Mit Nähmaschinen","Mit Eisennadeln und Garn","Mit Steinen"),
      open("Womit entfernten sie Fett und Fleisch vom Fell?", [["schaber","faustkeil"]], "Mit einem Steinschaber."),
      mc("Woraus gewinnt man Leinen?","Aus den Stängeln einer Pflanze","Aus Schafwolle","Aus Tierhaut","Aus Ton"),
      open("Womit wurden Schuhe ausgestopft, damit sie warm hielten?", [["gras"]], "Mit Gras."),
      open("Mit welchem Gerät stellte man Stoffe her?", [["webstuhl","webstuehl","webrahmen"]], "Mit einem Webstuhl.") ]},
    { type:"sort", id:"h5", title:"Haus oder Kleidung?", prompt:"Wofür wurde das Material vor allem gebraucht?", cats:[["h","🛖 Hütte oder Haus"],["k","🧥 Kleidung"]], items:[["Äste und Zweige","h"],["Kreis aus Steinen","h"],["Mammutknochen","h"],["Schafwolle","k"],["Leinen","k"],["Leder","k"]] },
    { type:"write", id:"h6", extra:true, title:"Höhlenmenschen?", prompt:"Ein Freund sagt: „Steinzeitmenschen haben in Höhlen gewohnt.“ Was antwortest du?", keywords:["Höhle","kalt","dunkel","Eingang","Hütten","Zelte"], muster:"Das stimmt so nicht. In Höhlen ist es kalt und dunkel. Die Menschen nutzten nur den Eingang als Schutz. Meistens lebten sie in Hütten und Zelten, die sie selbst bauten. Den Namen haben sie, weil man in Höhlen viele Malereien gefunden hat." }],
  cards:[["„Höhlenmenschen“","Falsch: Die Menschen nutzten nur Höhleneingänge und lebten meist in Hütten und Zelten."],["Zelt der Eiszeit","Gerüst aus Mammutknochen und Stoßzähnen, bedeckt mit Fellen"],["Neandertaler","Lebten in der Eiszeit und trugen Kleidung aus Fell."],["Langhaus","Erstes Haus der Jungsteinzeit mit Bereichen zum Schlafen, Wohnen und Kochen"],["Steinschaber","Entfernt Fett und Fleisch vom Fell"],["Knochennadel und Sehnen","Damit nähten die Menschen Kleidung."],["Leinen","Stoff aus den Fasern einer Pflanze"],["Steinzeitschuhe","Aus Leder, mit Gras ausgestopft"]],
  test:[
    mc("Wo lebten die Menschen der Steinzeit meistens?","In selbst gebauten Hütten und Zelten","Tief in Höhlen","Auf Bäumen","In Burgen"),
    open("Wie ist es tief in einer Höhle?", [["kalt","dunkel","kuehl"]], "Kalt und dunkel."),
    mc("Womit deckten die Neandertaler ihre Zelte ab?","Mit Tierfellen","Mit Ziegeln","Mit Leinen","Mit Glas"),
    open("Welche Knochen dienten in der Eiszeit als Stützen für Zelte?", [["mammut","stosszaehn"]], "Mammutknochen und Stoßzähne."),
    mc("Wann bauten die Menschen Langhäuser?","In der Jungsteinzeit","In der Altsteinzeit","In der Mittelsteinzeit","Vor der Steinzeit"),
    open("Woraus war die erste Kleidung?", [["fell"]], "Aus Fell."),
    mc("Was diente als Nähfaden?","Tiersehnen","Haare aus Metall","Papier","Bast aus Bronze"),
    open("Woraus waren die ersten Schuhe?", [["leder"]], "Aus Leder."),
    mc("Was kam nach dem Leinen noch als Material dazu?","Schafwolle","Plastik","Seide","Baumwolle aus Amerika"),
    mc("Welche Bereiche gab es im Langhaus?","Schlafen, Wohnen und Kochen","Schule und Turnhalle","Bad und Garage","Nur einen Keller") ] },
// ================================================================ 8
{ id:"nahrung", emoji:"🦣", color:"#4c7a3f", title:"Nahrung, Tiere und Pflanzen", short:"Speiseplan, Vorräte, Mammut und Tundra",
  learn: wichtig(["Das Essen war <b>abwechslungsreich</b> und hing von der <b>Jahreszeit</b> ab.","Haltbar machte man es durch <b>Einsalzen, Trocknen und Räuchern</b>.","In der Jungsteinzeit kamen <b>Milch</b> und Getreide wie <b>Emmer und Einkorn</b> dazu.","Das <b>Mammut</b> hatte ein dichtes <b>Fell</b> gegen die Kälte der Eiszeit.","<b>Dinosaurier</b> haben Menschen nie getroffen."])
  + `<h3>Der Speiseplan</h3><div class="scroll"><table class="tbl"><tr><th>Abschnitt</th><th>Das kam auf den Tisch</th></tr><tr><td>Altsteinzeit</td><td>viel Fleisch, Wurzeln, Beeren</td></tr><tr><td>Mittelsteinzeit</td><td>dazu mehr Früchte, Kräuter und Nüsse</td></tr><tr><td>Jungsteinzeit</td><td>dazu Milch, Getreide und Erbsen</td></tr></table></div>
  <p>Auch Eier, Fische, Insekten und Schnecken wurden gegessen. <b>Bärlauch</b> und <b>Löwenzahn</b> waren Gewürze. Süß wurde es mit <b>Wildhonig</b> und <b>Beerenmus</b>. Über dem Feuer kochte man Suppe und <b>Getreidebrei</b>, auf heißen Steinen backte man <b>Fladen</b>.</p>
  <h3>Das Mammut</h3><p>Es war ein Verwandter des <b>Elefanten</b>: rund <b>3,5 Meter</b> hoch, etwa <b>6 Tonnen</b> schwer, mit bis zu <b>2 Meter</b> langen Stoßzähnen.</p>
  <h3>Die Säbelzahnkatze</h3><p>Sie heißt oft „Säbelzahntiger“, ist aber <b>nicht mit dem Tiger verwandt</b>. Ihre Eckzähne wurden fast <b>30 Zentimeter</b> lang.</p>
  <h3>Pflanzen und Klima</h3><div class="box def"><b>Tundra:</b> eine Landschaft fast ohne Bäume, mit viel Moos und Sträuchern. So sah es in den Eiszeiten aus. Als es wärmer wurde, wuchsen Wälder.</div>
  <p>Es gab auch Bären, Rehe, Rentiere, Wollnashörner und Wölfe. Aus gezähmten <b>Wölfen</b> wurden im Lauf der Zeit unsere <b>Hunde</b>.</p>`,
  practice:[
    { type:"sort", id:"n1", title:"Altsteinzeit oder neu in der Jungsteinzeit?", prompt:"Was gab es schon in der Altsteinzeit, was kam erst mit den Bauern dazu?", cats:[["a","🏹 schon in der Altsteinzeit"],["j","🌾 neu in der Jungsteinzeit"]], items:[["Fleisch von wilden Tieren","a"],["Wurzeln","a"],["Beeren","a"],["Milch","j"],["Emmer und Einkorn vom Feld","j"],["Erbsen","j"]] },
    { type:"quiz", id:"n2", title:"Fragen zur Nahrung", questions:[
      liste("Wie machten die Menschen Lebensmittel haltbar? Nenne zwei Möglichkeiten.", 2, ["salz","trock","raeuch"], "Durch Einsalzen, Trocknen und Räuchern."),
      open("Warum mussten sie Lebensmittel haltbar machen?", [["jahreszeit","winter","nicht immer","ganze jahr","nicht das ganze","wetter","vorrat","vorraet"]], "Weil es nicht das ganze Jahr über alle Lebensmittel gab."),
      mc("Welche Getreidesorten bauten die ersten Bauern an?","Emmer und Einkorn","Mais und Reis","Hafer und Hirse aus Asien","Kartoffeln und Mais"),
      open("Womit süßten die Menschen ihr Essen?", [["honig","beerenmus","mus"]], "Mit Wildhonig und Beerenmus."),
      mc("Worauf backten sie Fladen?","Auf heißen Steinen","Im Backofen aus Eisen","Auf Eis","In der Sonne"),
      mc("Welche Pflanze diente als Gewürz?","Bärlauch","Zimt","Pfeffer","Vanille") ]},
    { type:"quiz", id:"n3", title:"Fragen zu Tieren und Pflanzen", questions:[
      open("Mit welchem heutigen Tier ist das Mammut verwandt?", [["elefant"]], "Mit dem Elefanten."),
      open("Warum hatte das Mammut ein dichtes Fell?", [["kalt","kaelt","warm","waerm","eiszeit"]], "Weil es in der Eiszeit sehr kalt war."),
      mc("Haben Menschen Dinosaurier gejagt?","Nein, sie waren längst ausgestorben","Ja, mit Speeren","Ja, aber nur in Afrika","Ja, in der Jungsteinzeit"),
      mc("Warum ist „Säbelzahntiger“ kein guter Name?","Das Tier ist nicht mit dem Tiger verwandt","Es hatte keine Zähne","Es war ein Vogel","Es lebte im Wasser"),
      open("Wie heißt eine Landschaft fast ohne Bäume mit Moos und Sträuchern?", [["tundra","tundren"]], "Tundra."),
      open("Welches Tier wurde gezähmt und ist der Vorfahre unserer Hunde?", [["wolf","woelf"]], "Der Wolf.") ]},
    { type:"gap", id:"n4", title:"Steckbrief: Mammut", prompt:"Ergänze den Steckbrief.", lines:["Verwandt mit: dem [Elefanten|Elefant]","Höhe: rund [3,5] Meter","Gewicht: etwa [6|sechs] Tonnen","Länge der Stoßzähne: bis zu [2|zwei] Meter","Schutz vor Kälte: dichtes [Fell]"] },
    { type:"write", id:"n5", title:"Mein Steinzeit-Menü", prompt:"Plane ein Essen für einen Tag in der Jungsteinzeit: Frühstück, Mittag und Abend. Erkläre auch, wie es zubereitet wird.", keywords:["Getreidebrei","Milch","Fladen","Suppe","Beeren","Honig"], muster:"Zum Frühstück gibt es Getreidebrei mit Milch und Beeren. Mittags backe ich Fladen auf heißen Steinen. Am Abend koche ich über dem Feuer eine Suppe mit Erbsen und Bärlauch. Als Nachtisch esse ich Äpfel mit Honig." }],
  cards:[["Haltbar machen","Einsalzen, Trocknen, Räuchern"],["Emmer und Einkorn","Getreidesorten der ersten Bauern"],["Bärlauch und Löwenzahn","Kräuter, die als Gewürz dienten"],["Wildhonig und Beerenmus","Damit wurde gesüßt."],["Mammut","Verwandter des Elefanten: rund 3,5 m hoch, etwa 6 Tonnen, dichtes Fell"],["Säbelzahnkatze","Eckzähne fast 30 cm lang, nicht mit dem Tiger verwandt"],["Tundra","Landschaft fast ohne Bäume, mit Moos und Sträuchern"],["Vom Wolf zum Hund","Aus gezähmten Wölfen wurden im Lauf der Zeit Hunde."]],
  test:[
    mc("Wie machte man Fleisch haltbar?","Durch Trocknen, Räuchern oder Einsalzen","Im Kühlschrank","Durch Einfrieren in Dosen","Gar nicht"),
    open("Nenne ein Lebensmittel, das erst mit den Bauern der Jungsteinzeit dazukam.", [["milch","getreide","emmer","einkorn","erbse","brot"]], "Zum Beispiel Milch oder Getreide vom Feld."),
    mc("Wovon hing der Speiseplan ab?","Von Wetter und Jahreszeit","Vom Supermarkt","Vom Kalender der Schule","Von den Sternen"),
    open("Mit welchem Tier ist das Mammut verwandt?", [["elefant"]], "Mit dem Elefanten."),
    mc("Wie schwer war ein Mammut ungefähr?","6 Tonnen","60 Kilogramm","600 Gramm","60 Tonnen"),
    open("Warum haben Steinzeitmenschen nie einen Dinosaurier gesehen?", [["ausgestorben","ausstarb","tot","vorher","frueher"]], "Weil die Dinosaurier schon lange vorher ausgestorben waren."),
    mc("Wie lang wurden die Eckzähne der Säbelzahnkatze?","Fast 30 cm","Fast 3 cm","Fast 3 m","Genau 1 cm"),
    open("Was ist eine Tundra?", [["baum","baeum","moos","straeuch"]], "Eine Landschaft fast ohne Bäume, mit Moos und Sträuchern."),
    mc("Womit wurden Speisen gesüßt?","Mit Wildhonig und Beerenmus","Mit Zucker","Mit Schokolade","Mit Salz"),
    mc("Aus welchem Tier wurde der Hund?","Aus dem Wolf","Aus dem Bären","Aus dem Reh","Aus dem Fuchs") ] },
// ================================================================ 9
{ id:"kunst", emoji:"🎨", color:"#b8385f", title:"Werkzeuge und Kunst", short:"Steinbeil, Höhlenmalerei, Schmuck und Flöten",
  learn: wichtig(["Aus Stein, Holz, Knochen, Elfenbein und Geweih entstanden <b>Werkzeuge</b>.","Ein <b>Griff aus Holz</b> machte die Schläge kräftiger, zum Beispiel beim <b>Steinbeil</b>.","<b>Höhlenmalereien</b> sind rund <b>30 000 Jahre</b> alt und zeigen oft Tiere und Jagdszenen.","Die Menschen machten auch <b>Schmuck, Figuren und Musik</b>."])
  + `<h3>Werkzeuge und Waffen</h3><div class="dg" data-d="werkzeuge"></div>
  <p>Zuerst schlugen die Menschen von Steinen Stücke ab, bis eine <b>scharfe Kante</b> entstand. Später gab es <b>Schaber, Bohrer und Klingen</b>. Aus Knochen wurden Nadeln, Harpunen und Angelhaken. Für einen <b>Wurfspeer</b> brauchte man <b>Holz</b> für den Schaft und Stein, Knochen oder <b>Rentiergeweih</b> für die Spitze.</p>
  <div class="box tip">💡 <b>Federn am Pfeil:</b> Sie wurden mit <b>Birkenpech</b> angeklebt. So flogen die Pfeile besser und trafen öfter.</div>
  <h3>Höhlenmalerei</h3><ul><li><b>Farben:</b> Schwarz aus <b>Holzkohle</b>, Braun und Rot aus <b>Ocker</b>. Alles wurde zerrieben und mit <b>Wasser</b> vermischt.</li><li><b>Malwerkzeug:</b> Finger oder Pinsel aus Fell und Gras.</li><li><b>Handabdrücke:</b> Farbe wurde durch ein <b>Blasrohr</b> über die Hand gesprüht.</li></ul>
  <p>Warum malten die Menschen? Vermutlich gehörten die Bilder zu <b>Ritualen</b>, etwa für <b>Glück bei der Jagd</b>. Vielleicht hielten die Menschen auch <b>Erlebnisse</b> fest, wie in einem Bilderbuch, oder warnten Kinder vor <b>Gefahren</b>. Vielleicht malten <b>Schamanen</b>, die Medizinmänner der Sippe.</p>
  <h3>Die Chauvet-Höhle</h3><p>Sie liegt in <b>Frankreich</b> und ist sehr berühmt. Man darf sie <b>nicht besuchen</b>, denn Licht, Wärme und feuchter Atem würden die Bilder zerstören. Nebenan steht eine genaue <b>Nachbildung</b>.</p>
  <h3>Figuren und Musik</h3><p>Es gab Frauen- und Tierfiguren aus Elfenbein, Knochen oder Ton. In der Höhle <b>Hohle Fels</b> auf der <b>Schwäbischen Alb</b> in Deutschland fand man eine sehr alte <b>Flöte</b> aus dem Knochen eines <b>Gänsegeiers</b>.</p>`,
  practice:[
    { type:"label", id:"u1", title:"Werkzeuge erkennen", diagram:"werkzeuge" },
    { type:"sort", id:"u2", title:"Werkzeug, Farbe oder Kunst?", prompt:"Ordne zu.", cats:[["w","🛠️ Werkzeug"],["f","🖌️ zum Malen"],["k","🎵 Kunst und Musik"]], items:[["Schaber","w"],["Bohrer","w"],["Steinbeil","w"],["Holzkohle","f"],["Ocker","f"],["Blasrohr","f"],["Knochenflöte","k"],["Tierfigur","k"],["Kette","k"]] },
    { type:"order", id:"u3", title:"Ein Höhlenbild malen", prompt:"Bringe die Schritte in die richtige Reihenfolge.", items:["Ocker und Holzkohle sammeln","Die Farben im Stein zerreiben","Mit Wasser vermischen","Mit Finger oder Pinsel malen","Das fertige Bild betrachten"] },
    { type:"quiz", id:"u4", title:"Fragen zu Werkzeugen und Kunst", questions:[
      open("Welchen Vorteil hatte ein Holzgriff am Steinbeil?", [["kraft","kraeft","staerk","fester"]], "Man konnte mit mehr Kraft zuschlagen."),
      mc("Warum hatten Pfeile Federn?","Damit sie besser flogen und trafen","Damit sie schön aussahen","Damit sie schwammen","Damit sie schwerer wurden"),
      open("Woraus machten die Menschen schwarze Farbe?", [["kohle"]], "Aus Holzkohle."),
      open("Was zeigen viele Höhlenmalereien?", [["tier","jagd","jaeger","hand","haend"]], "Tiere und Jagdszenen."),
      mc("Wie entstanden Handabdrücke in Höhlen?","Farbe wurde über die Hand gesprüht","Die Hand wurde in den Fels gehauen","Mit einem Stempel aus Metall","Durch Regen"),
      open("Warum darf man die Chauvet-Höhle nicht besichtigen?", [["licht","waerm","atem","zerstoer","beschaedig","kaputt","feucht"]], "Weil Licht, Wärme und der feuchte Atem die Malereien beschädigen würden."),
      mc("Aus welchem Material war die Flöte vom Hohle Fels?","Aus dem Knochen eines Gänsegeiers","Aus Bronze","Aus Plastik","Aus Ton"),
      open("Wozu dienten die Bilder vermutlich?", [["ritual","jagdglueck","glueck","geist","erlebnis","gefahr","erinner","festhalten","erzaehl","warn"]], "Sie gehörten vermutlich zu Ritualen, zum Beispiel für Glück bei der Jagd. Vielleicht hielten sie auch Erlebnisse fest."),
      mc("Woraus wurde ein Wurfspeer gebaut?","Aus Holz mit einer Spitze aus Stein, Knochen oder Geweih","Nur aus Ton","Aus Leder und Gras","Aus Bronze und Eisen") ]},
    { type:"pick", id:"u5", title:"Tippe das richtige Wort an", prompt:"Nur ein Wort passt.", lines:["Rote und braune Farbe machten die Menschen aus {*Ocker|Blaubeeren}.","Die Chauvet-Höhle liegt in {Italien|*Frankreich}.","Die alte Flöte wurde in {*Deutschland|Ägypten} gefunden.","Federn klebten sie mit {Honig|*Birkenpech} an den Pfeil.","Medizinmänner nennt man auch {*Schamanen|Nomaden}."] },
    { type:"write", id:"u6", extra:true, title:"Mein Höhlenbild", prompt:"Beschreibe ein Höhlenbild, das du malen würdest. Was zeigt es, welche Farben nimmst du und warum malst du es?", keywords:["Holzkohle","Ocker","Tiere","Jagd","Finger","Pinsel"], muster:"Ich male eine Jagd mit vielen Rentieren. Die Umrisse zeichne ich mit Holzkohle. Für das Fell nehme ich braunen Ocker und verreibe ihn mit den Fingern. Das Bild soll meiner Sippe Glück bei der Jagd bringen." }],
  cards:[["Steinbeil","Stein mit Holzgriff: Man kann kräftiger zuschlagen."],["Schaber, Bohrer, Klinge","Verfeinerte Werkzeuge aus Stein"],["Federn am Pfeil","Sorgen für einen besseren Flug, mit Birkenpech angeklebt"],["Farben der Höhlenmaler","Schwarz aus Holzkohle, Rot und Braun aus Ocker"],["Blasrohrtechnik","Farbe wird über die Hand gesprüht, so entsteht ein Handabdruck."],["Schamane","Medizinmann der Sippe, Verbindung zur Geisterwelt"],["Chauvet-Höhle","Berühmte Höhle mit Malereien in Frankreich"],["Flöte vom Hohle Fels","Sehr altes Musikinstrument aus einem Gänsegeier-Knochen, gefunden auf der Schwäbischen Alb"]],
  test:[
    mc("Wie entstanden die ersten Steinwerkzeuge?","Stücke wurden abgeschlagen, bis eine scharfe Kante da war","Sie wurden gegossen","Sie wurden aus Ton gebrannt","Sie wurden gefunden und nie verändert"),
    open("Womit wurden Federn an den Pfeil geklebt?", [["birkenpech","pech","leim"]], "Mit Birkenpech."),
    mc("Wie alt sind die ältesten Höhlenmalereien laut deinem Arbeitsblatt?","Rund 30 000 Jahre","Rund 300 Jahre","Rund 3 Millionen Jahre","Rund 3 000 Jahre"),
    open("Welche Farbe gewann man aus Ocker?", [["rot","roet","braun","braeun"]], "Rot und Braun."),
    mc("Wer malte vermutlich die Höhlenbilder?","Die Schamanen","Die Bronzegießer","Die Bauern","Die Römer"),
    open("In welchem Land liegt die Chauvet-Höhle?", [["frankreich"]], "In Frankreich."),
    mc("Woraus wurden Nadeln und Angelhaken gemacht?","Aus Knochen","Aus Leinen","Aus Bronze","Aus Glas"),
    open("Welches Musikinstrument spielten Steinzeitmenschen?", [["floet"]], "Flöten."),
    mc("Wo wurde die sehr alte Flöte gefunden?","Auf der Schwäbischen Alb","Auf Rügen","In Berlin","Am Nordpol"),
    mc("Welche Figuren waren weit verbreitet?","Frauen- und Tierfiguren","Ritterfiguren","Autos","Dinosaurier") ] },
// ================================================================ 10
{ id:"oetzi", emoji:"🧊", color:"#2b7fb8", title:"Ötzi aus dem Eis", short:"Die berühmte Mumie aus den Alpen",
  learn: wichtig(["Ötzi wurde <b>1991</b> von <b>Wanderern</b> in den <b>Ötztaler Alpen</b> in Südtirol (Italien) entdeckt.","Er lebte vor rund <b>5300 Jahren</b>.","Das <b>Eis</b> des Gletschers hat seinen Körper <b>erhalten</b>.","Man fand auch seine <b>Kleidung</b> und seine <b>Ausrüstung</b>, zum Beispiel ein <b>Kupferbeil</b>."])
  + `<h3>Eine Sensation</h3><p>Zuerst dachten alle, der Mann sei erst vor Kurzem verunglückt. Untersuchungen zeigten: Er ist eine <b>Mumie</b> aus der Steinzeit. Im Jahr 1991 war besonders viel Eis geschmolzen, deshalb kam er zum Vorschein.</p>
  <h3>Ötzis Kleidung und Ausrüstung</h3><div class="dg" data-d="oetzi"></div>
  <div class="scroll"><table class="tbl"><tr><th>Steckbrief</th><th></th></tr><tr><td>Alter</td><td>etwa 46 Jahre</td></tr><tr><td>Größe</td><td>1,60 Meter</td></tr><tr><td>Gewicht</td><td>etwa 50 Kilogramm</td></tr><tr><td>Besonderes</td><td>mehr als 50 Tätowierungen, mehrere verheilte Knochenbrüche</td></tr></table></div>
  <p>Dabei hatte er auch Bohrer und Messer aus <b>Feuerstein</b>, eine <b>Knochennadel</b>, einen Dolch und Material zum <b>Feuermachen</b>.</p>
  <h3>Wie starb Ötzi?</h3><p>In seiner <b>Schulter</b> steckte eine <b>Pfeilspitze</b>. Euer Arbeitsblatt nennt seinen Tod ein Rätsel. Heute halten viele Forscherinnen und Forscher die Pfeilwunde für die Ursache.</p>
  <h3>Warum ist er so wichtig?</h3><p>Von anderen Menschen der Steinzeit sind meist nur <b>Knochen</b> übrig. Ötzi verrät viel mehr über das Leben damals. Er liegt im <b>Südtiroler Archäologiemuseum in Bozen</b> in einer <b>Kühlkammer</b> mit Fenster.</p>`,
  practice:[
    { type:"label", id:"o1", title:"Ötzis Ausrüstung", diagram:"oetzi" },
    { type:"gap", id:"o2", title:"Steckbrief: Ötzi", prompt:"Ergänze den Steckbrief.", lines:["Entdeckt im Jahr: [1991]","Fundort: [Ötztaler|Oetztaler] Alpen","Er lebte vor rund [5300|5.300|5 300] Jahren.","Größe: [1,60|1,6] Meter","Museum in der Stadt [Bozen]"] },
    { type:"quiz", id:"o3", title:"Fragen zu Ötzi", questions:[
      open("Wer entdeckte Ötzi?", [["wander","bergsteig"]], "Wanderer in den Alpen."),
      open("Woher hat Ötzi seinen Namen?", [["oetztal","fundort","alpen"]], "Von seinem Fundort, den Ötztaler Alpen."),
      open("Warum ist sein Körper so gut erhalten?", [["eis","gletscher","gefror"]], "Weil er im Eis des Gletschers lag."),
      mc("Was glaubte man zuerst?","Dass er erst vor Kurzem verunglückt war","Dass er ein Ritter war","Dass er ein Affe war","Dass er aus Afrika kam"),
      mc("Aus welchem Metall war sein Beil?","Aus Kupfer","Aus Eisen","Aus Gold","Aus Silber"),
      open("Was fand man in seiner Schulter?", [["pfeil"]], "Eine Pfeilspitze."),
      mc("Was hatte Ötzi auf seiner Haut?","Mehr als 50 Tätowierungen","Eine Landkarte","Schuppen","Gar nichts"),
      open("In welcher Stadt kann man Ötzi sehen?", [["bozen"]], "In Bozen.") ]},
    { type:"sort", id:"o4", title:"Ötzis Sachen ordnen", prompt:"Kleidung oder Ausrüstung?", cats:[["k","🧥 Kleidung"],["a","🎒 Ausrüstung"]], items:[["Fellmütze","k"],["Lendenschurz","k"],["Fellschuhe","k"],["Mantel aus Fell und Gras","k"],["Kupferbeil","a"],["Dolch","a"],["Pfeil und Bogen","a"],["Knochennadel","a"]] },
    { type:"write", id:"o5", title:"Reporter am Gletscher", prompt:"Schreibe einen kurzen Zeitungsbericht über den Fund von Ötzi. Beantworte: Wer? Was? Wann? Wo?", keywords:["1991","Wanderer","Ötztaler Alpen","Mumie","5300 Jahre","Gletscher"], muster:"Im Jahr 1991 haben Wanderer in den Ötztaler Alpen eine Mumie entdeckt. Sie lag im Eis eines Gletschers. Forscher fanden heraus, dass der Mann vor rund 5300 Jahren lebte. Auch seine Kleidung und ein Kupferbeil sind erhalten." }],
  cards:[["Ötzi","Mumie eines Mannes, der vor rund 5300 Jahren lebte"],["Fundort","Ötztaler Alpen in Südtirol (Italien), 1991"],["Mumie","Toter Körper, der über lange Zeit erhalten geblieben ist"],["Warum so gut erhalten?","Das Eis des Gletschers hat ihn geschützt."],["Kupferbeil","Ötzis Beil aus Metall"],["Ötzis Kleidung","Fellmütze, Fellschuhe, Mantel, Lendenschurz, Hose aus Leder und Fell"],["Ötzis Körper","Etwa 46 Jahre alt, 1,60 m groß, mehr als 50 Tätowierungen"],["Museum in Bozen","Dort liegt Ötzi in einer Kühlkammer."]],
  test:[
    mc("Wann wurde Ötzi gefunden?","1991","1891","2021","1791"),
    open("In welchem Gebirge wurde Ötzi gefunden?", [["alpen"]], "In den Alpen, genauer in den Ötztaler Alpen."),
    mc("Wie lange ist es her, dass Ötzi lebte?","Rund 5300 Jahre","Rund 530 Jahre","Rund 53 Jahre","Rund 5 Millionen Jahre"),
    open("Was hat Ötzis Körper so lange erhalten?", [["eis","gletscher"]], "Das Eis des Gletschers."),
    mc("Wie groß war Ötzi?","1,60 Meter","2,10 Meter","1,10 Meter","1,95 Meter"),
    open("Nenne ein Kleidungsstück von Ötzi.", [["muetze","schuh","mantel","schurz","hose"]], "Zum Beispiel seine Fellmütze."),
    mc("Welches Beil hatte er dabei?","Ein Kupferbeil","Ein Eisenbeil","Ein Goldbeil","Keines"),
    open("Warum ist Ötzi für die Forschung so wichtig?", [["erhalten","kleidung","leben","knochen","skelett","ausruest"]], "Weil er fast vollständig erhalten ist und viel über das Leben in der Steinzeit verrät."),
    mc("Wo liegt Ötzi heute?","In einer Kühlkammer im Museum in Bozen","Noch im Gletscher","In Berlin","In Frankreich"),
    mc("Was steckte in seiner Schulter?","Eine Pfeilspitze","Ein Faustkeil","Ein Zahn","Ein Messer aus Eisen") ] }
];

// ================= LESESPUR (selbst geschrieben, Karte in extra.js) =================
// weg = richtige Reihenfolge der Orte. Jeder richtige Ort (außer dem Start) schenkt einen Buchstaben, rückwärts gelesen ergeben sie das Lösungswort.
const SPUREN = { runa:{ weg:[1,4,7,2,9,5,11], wort:"Fackel", hinweis:"Damit trieben die Jäger das Mammut in eine Richtung.",
  einleitung:"Runa ist elf Jahre alt und lebt in der Altsteinzeit. Morgen zieht ihre Horde weiter, den Rentieren hinterher. Heute hilft Runa beim Packen.",
  orte:[
  { n:1, text:"Die Großmutter rollt vor dem Zelt die Felle zusammen. „Unsere Glut muss mit auf die Reise, Runa“, sagt sie. „Dafür brauchen wir einen Behälter aus Rinde. Geh zu deinem Vater. Er steht an dem Baum mit dem weißen Stamm.“" },
  { n:4, text:"Der Vater löst vorsichtig ein großes Stück Birkenrinde ab und faltet daraus einen Behälter. „Halte ihn von außen immer feucht, dann verbrennt er nicht. Und nun hol, was hineingehört! Du findest es dort, wo Tag und Nacht jemand wacht.“" },
  { n:7, text:"Der Feuerwächter legt Runa Glut in den Behälter. „Ohne Feuer hätten wir kein Licht, keine Wärme und keinen Schutz vor Raubtieren. Aber unser Zelt hat einen Riss! Zum Flicken brauchst du Nähgarn. Heute früh haben die Jäger ein Tier mit großem Geweih gebracht. Frag dort.“" },
  { n:2, text:"Zwei Frauen zerlegen das Rentier mit Faustkeilen. „Hier, nimm die Sehnen, sie geben festes Garn. Bei uns wird nichts weggeworfen! Uns fehlt nur noch etwas Süßes für unterwegs. Geh dorthin, wo gerade ein Korb gefüllt wird.“" },
  { n:9, text:"Runas Tante sammelt Beeren. „Halt, die da nicht, die sind giftig!“, ruft sie. Dann füllt sie Runa einen Beutel mit guten Beeren. „Schau noch bei deinem Bruder vorbei. Er hat seine Harpune mitgenommen und bekommt gerade nasse Füße.“" },
  { n:5, text:"Der Bruder zieht stolz einen Fisch aus dem Wasser. „Den räuchern wir, dann hält er sich lange. Hast du alles? Dann komm mit zum Abschied. Großmutter wartet dort, wo die Wände Geschichten erzählen.“" },
  { n:11, text:"In der Höhle leuchten Tiere aus Ocker und Holzkohle an der Felswand. „Hier halten wir fest, was wir erlebt haben“, sagt die Großmutter. Runa legt ihre Hand an den Stein und ihr Bruder pustet Farbe darüber. Ihr Handabdruck bleibt. Morgen geht die Reise los!" },
  { n:3, text:"Hier schnitzt ein Mann einen Wurfspeer aus Holz. Die Spitze macht er aus Rentiergeweih." },
  { n:6, text:"Ganz weit weg steht ein Mammut. Dorthin geht niemand allein!" },
  { n:8, text:"Dieses Zelt wird gerade abgebaut. Nur das Gerüst aus Holz steht noch, die Tierhäute sind schon eingepackt." },
  { n:10, text:"Zwei Kinder schleichen einem Hasen nach. So üben sie für die Jagd auf große Tiere." },
  { n:12, text:"Hier sitzt ein Junge und spielt auf seiner Knochenflöte. Schön, aber beim Packen hilft das nicht." } ] } };

// ================= GROSSER ABSCHLUSSTEST =================
const pt = (n, t) => Object.assign({ pts:n }, t);
const FINAL_EXAM = {
  minutes: 40,
  grades: [[96,1,"sehr gut"],[80,2,"gut"],[60,3,"befriedigend"],[45,4,"ausreichend"],[16,5,"mangelhaft"],[0,6,"ungenügend"]],
  sections: [
  { title:"Zeitstrahl", emoji:"⏳", ch:"zeitstrahl", tasks:[
    { t:"label", pts:5, q:"Beschrifte den Zeitstrahl.", diagram:"zeitstrahl", items:["wiege","alt","mittel","jung","bronze"] },
    pt(2, open("Warum heißt die Steinzeit so? Erkläre in einem Satz.", [["stein"],["werkzeug","waffe","gegenstaend","gegenstand"]], "Weil die Menschen ihre Werkzeuge und Waffen vor allem aus Stein herstellten.")),
    { t:"sort", pts:3, q:"Ordne jedes Merkmal dem richtigen Abschnitt zu.", cats:EPOCHEN, items:[["Faustkeil","alt"],["Nutzung des ersten Feuers","alt"],["Mikrolithen","mittel"],["Fallgruben für Waldtiere","mittel"],["Langhäuser","jung"],["Ackerbau","jung"]] },
    pt(1, mc("Was beendete die Steinzeit?","Die Entdeckung der Bronze","Die Entdeckung des Feuers","Das Aussterben des Mammuts","Die Erfindung des Bogens")) ]},
  { title:"Wiege der Menschheit", emoji:"🌍", ch:"wiege", tasks:[
    pt(1, open("Auf welchem Kontinent begann die Geschichte der Menschen?", [["afrika"]], "In Afrika.")),
    pt(2, liste("Nenne zwei Vorteile des aufrechten Gangs.", 2, ["ueberblick","raubtier","nahrung","haend","gras"], "Man sieht Raubtiere früher und hat die Hände frei.")),
    pt(1, mc("Was ist an Lucy besonders?","Ihr Becken zeigt, dass sie aufrecht ging","Sie konnte sprechen","Sie lag im Eis","Sie trug Kleidung")) ]},
  { title:"Altsteinzeit", emoji:"🔥", ch:"altsteinzeit", tasks:[
    pt(1, open("Wie heißt das wichtigste Werkzeug der Altsteinzeit?", [["faustkeil"]], "Faustkeil.")),
    pt(3, liste("Nenne drei Vorteile, die das Feuer brachte.", 3, ["waerm","heiz","koch","brat","schuetz","schreck","licht","haert","leim"], "Wärme, Licht, Schutz vor Raubtieren und gekochtes Essen.")),
    pt(1, open("Erkläre das Wort „Nomaden“.", [["umher","wander","ziehen","kein fest","ohne fest","herum"]], "Das sind Menschen, die ohne festen Wohnort umherziehen.")),
    { t:"order", pts:2, q:"Wie lief eine Mammutjagd ab? Ordne die Schritte.", items:["Früh aufbrechen","Das Mammut verfolgen","Mit Fackeln in die Enge treiben","Mit Wurfspeeren erlegen"] } ]},
  { title:"Mittelsteinzeit", emoji:"🏹", ch:"mittelsteinzeit", tasks:[
    pt(1, mc("Wie veränderte sich die Landschaft?","Gletscher schmolzen und Wälder wuchsen","Alles wurde zu Wüste","Das Eis breitete sich aus","Es gab nur noch Tundra")),
    { t:"order", pts:2, q:"Wie baut man eine Fallgrube? Ordne die Schritte.", items:["Loch graben","Pfähle hineinstellen","Mit Ästen abdecken","Tier zur Falle treiben"] },
    pt(1, open("Warum siedelten die Menschen gern am Wasser?", [["wasser","tier","fisch","orientier","trink"]], "Dort gab es immer Wasser und viele Tiere.")) ]},
  { title:"Jungsteinzeit", emoji:"🌾", ch:"jungsteinzeit", tasks:[
    pt(1, open("Was bedeutet „sesshaft“?", [["ort","wohn","bleib"]], "Dauerhaft an einem Ort wohnen.")),
    pt(2, open("Wovon lebten die Bauern der Jungsteinzeit?", [["acker","getreide","feld","anbau"],["vieh","tier"]], "Von Ackerbau und Viehzucht.")),
    pt(1, mc("Wo lebten die ersten Bauern?","Im Fruchtbaren Halbmond","In den Alpen","An der Nordsee","In Australien")),
    pt(1, open("Wozu dienten Gefäße aus Keramik?", [["lager","aufbewahr","wasser","ernte","vorrat","vorraet"]], "Zum Lagern der Ernte und zum Tragen von Wasser.")) ]},
  { title:"Familie, Jagen und Sammeln", emoji:"👨‍👩‍👧", ch:"familie", tasks:[
    { t:"sort", pts:3, q:"Aus welchem Teil des Rentiers wurde das hergestellt?", cats:[["f","Fell und Haut"],["g","Geweih"],["k","Knochen"],["s","Sehnen"]], items:[["Zelte","f"],["Schuhe","f"],["Harpunen","g"],["Angelhaken","k"],["Kämme","k"],["Nähgarn","s"]] },
    pt(1, open("Von wem lernten Kinder in der Steinzeit?", [["eltern","erwachsen","sippe","vater","mutter"]], "Von ihren Eltern und anderen Erwachsenen.")),
    pt(1, open("Welchen Vorteil hatten Pfeil und Bogen gegenüber der Keule?", [["naeher","nah","entfern","weit","abstand","distanz","fern"]], "Man musste dem Tier nicht so nahe kommen.")) ]},
  { title:"Wohnen und Kleidung", emoji:"🛖", ch:"wohnen", tasks:[
    pt(1, mc("Welche Aussage stimmt?","Die Menschen nutzten meist nur Höhleneingänge","Die Menschen lebten immer tief in Höhlen","Es gab in der Steinzeit keine Hütten","Langhäuser gab es schon in der Altsteinzeit")),
    pt(1, open("Woraus bauten Menschen in der Eiszeit ihre Zelte, als es kaum Holz gab?", [["mammut","knochen","stosszaehn"]], "Aus Mammutknochen, Stoßzähnen und Fellen.")),
    { t:"order", pts:2, q:"Wie entsteht ein Kleidungsstück aus Fell? Ordne die Schritte.", items:["Fell aufhängen","Fett abschaben","Stücke zusammennähen","Anziehen"] } ]},
  { title:"Nahrung, Tiere und Pflanzen", emoji:"🦣", ch:"nahrung", tasks:[
    pt(2, liste("Wie machte man Nahrung haltbar? Nenne zwei Möglichkeiten.", 2, ["salz","trock","raeuch"], "Durch Trocknen, Räuchern und Einsalzen.")),
    pt(1, mc("Welches Tier haben Steinzeitmenschen nie gesehen?","Den Dinosaurier","Das Mammut","Das Rentier","Das Wollnashorn")),
    pt(1, open("Warum hatte das Mammut ein dichtes Fell?", [["kalt","kaelt","warm","waerm","eiszeit"]], "Weil es in der Eiszeit sehr kalt war.")) ]},
  { title:"Werkzeuge und Kunst", emoji:"🎨", ch:"kunst", tasks:[
    { t:"label", pts:3, q:"Schreibe zu jeder Nummer den Namen.", diagram:"werkzeuge", items:["faustkeil","beil","harpune","nadel","speer","bogen"] },
    pt(1, open("Woraus machten die Menschen Farben? Nenne ein Beispiel.", [["kohle","ocker"]], "Aus Holzkohle und Ocker.")),
    pt(1, open("Was zeigen viele Höhlenmalereien?", [["tier","jagd","jaeger","hand","haend"]], "Tiere und Jagdszenen.")) ]},
  { title:"Ötzi aus dem Eis", emoji:"🧊", ch:"oetzi", tasks:[
    pt(1, open("Wo wurde Ötzi gefunden?", [["alpen","oetztal","suedtirol","italien","gletscher"]], "In den Ötztaler Alpen in Südtirol.")),
    pt(2, open("Warum ist Ötzi so gut erhalten und warum ist das für die Forschung wichtig?", [["eis","gletscher"],["leben","kleid","ausruest","wissen","erfahr","verraet","forsch"]], "Das Eis hat ihn erhalten. So erfährt man viel über Kleidung, Ausrüstung und Leben in der Steinzeit.")),
    pt(1, mc("Welches Metall kannte Ötzi schon?","Kupfer","Eisen","Aluminium","Stahl")) ]}
  ]
};
