# Schul-Lernwelt

Eine Lernseite für Klasse 5 mit den Fächern Deutsch, NaWi und Gewi: https://fl1707.github.io/schul-lernwelt/

- `index.html`: Hauptseite. `deutsch/`, `nawi/`, `gewi/`: die Fächer. Frühere Themen: `nawi/fische/`, `gewi/erde-und-mensch/` (aus `quellcode/gewi-erde/`).
- Diese Seiten nicht von Hand ändern. Sie entstehen aus `quellcode/` mit `python3 build.py` (Ausnahme: `nawi/fische/`, das ist ein fertiges Archiv).

## Aufbau

- `quellcode/kern/`: gemeinsame Lernlogik (Lernweg, Tests, Puzzle, Pong, Credit-Konto).
- `quellcode/<fach>/content.js`: Inhalte. `fach.js`: Name, Farben, Puzzle, Speicher-Schlüssel. `extra.js`: Besonderheiten wie die Weltkarten in Gewi. `heldenbild.js`: das Puzzlebild.
- Speicher-Schlüssel und Übungs-Kennungen (`id`) nicht ändern, sonst gehen Lernstände verloren.

## Neues Fach

Ordner unter `quellcode/` anlegen und je eine Zeile in `build.py`, `quellcode/kern/konto.js` und `quellcode/start.html` ergänzen.

## Regeln

- Der Fortschritt liegt nur im Browser des Geräts. Profile gibt es je Fach.
- Credits: Jedes Kind hat ein Konto für alle Fächer. Es wird am Namen erkannt.

## Tests

`node test/fach.js <fach> <kapitel ab 0 oder x>` und `node test/konto.js`, `node test/eltern.js gewi`, `node test/inhalt.js` (braucht Playwright).

## Fremde Bestandteile

Gewi nutzt [D3](https://d3js.org) (ISC-Lizenz) für die Weltkarten.

**Übungen nachträglich ergänzen:** Mit `neu:true` kennzeichnen. Dann bleiben Kapitel, deren Test ein Kind schon gemacht hat, abgeschlossen.
