// ================= EINSTELLUNGEN: Gewi =================
// Die Speicher-Schlüssel nicht ändern, sonst gehen Lernstände verloren.
const KLASSENARBEIT = null; // mit Termin: { datum:"2027-01-13", titel:"…", teile:[["Name", ["kapitel-id"]]] }, siehe deutsch/klassenarbeit.js
const TOPIC = { title:"Erde und Mensch", emoji:"🌍", key:"gewi5" };
const FACH = { id:"gewi", name:"Gewi-Lernwelt", pill:"Klasse 5 · Gesellschaftswissenschaften", titel:"Gewi-Lernwelt – Erde und Mensch",
  farbe:"#4a5fc0", verlauf:"#2f7fb8,#6d5bd0", grund:"#f7f3ea", linie:"#e8e0cf",
  speicher:"gewi5-lernplattform-v1", profile:"gewi-profile-v1", pruefung:"gewi5-abschlusstest-v2", stimme:"gewi-stimme-v1",
  zurueck:"Gewi-Lernwelt", // früheres Thema, liegt unter gewi/erde-und-mensch/
  altOhneProfil:true, // Lernstand aus der Zeit vor den Profilen liegt unter dem Schlüssel ohne Kind
  ueberraschungen:{ gewi:2, bereiche:2, quellen:2, himmel:2, kontinente:2, meere:2, erde:2, mensch:2 }, puzzle:[6, 4], held:"den Entdecker der Gewi-Lernwelt" };
