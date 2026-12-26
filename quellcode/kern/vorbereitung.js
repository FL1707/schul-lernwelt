// Zwei Karten-Runden je Kapitel als Stationen: etwa in der Mitte und direkt vor dem Kapiteltest
CHAPTERS.forEach(c => { const n = c.practice.filter(e => !e.extra).length, h = Math.ceil(c.cards.length / 2);
  c.practice.splice(n, 0, { type:"karten", id:"karten2", title:"Karten-Runde 2", cards:c.cards.slice(h) });
  c.practice.splice(Math.floor(n / 2), 0, { type:"karten", id:"karten1", title:"Karten-Runde 1", cards:c.cards.slice(0, h) }); });
