# Baut alle Seiten: python3 build.py (im Hauptordner)
# quellcode/kern/ = gemeinsame Lernlogik, quellcode/<fach>/ = Inhalte eines Fachs
import re, os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
def lies(f): return open('quellcode/'+f,encoding='utf-8').read()
def safe(s): return s.replace('</script','<\\/script')
# Skripte je Fach in dieser Reihenfolge; "extra.js" und "heldenbild.js" kommen in den Kern
FAECHER={'deutsch':['diagrams','drills','maerchen','heft','klassenarbeit','fach','content'],
         'nawi':['fach','diagrams','content'],
         'gewi-erde':['fach','d3.min','geo','content']}
# Zielordner, wenn er anders heißt als der Quellordner
ZIEL={'gewi-erde':'gewi/erde-und-mensch'}
def fuelle(t,werte):
    for k,v in werte: assert '/*%s*/'%k in t,k; t=t.replace('/*%s*/'%k,v)
    return t
for fach,dateien in FAECHER.items():
    F=lies(fach+'/fach.js').split('const FACH')[1]; w=lambda k:re.search(r'\b%s:"([^"]*)"'%k,F).group(1)
    app=fuelle(lies('kern/app.js'),[('LERNWEG',lies('kern/lernweg.js')),('PONG',lies('kern/pong.js')),('HELDENBILD',lies(fach+'/heldenbild.js')),('PUZZLE',lies('kern/puzzle.js')),('EXTRA',lies(fach+'/extra.js'))])
    skripte=[lies(fach+'/'+d+'.js') for d in dateien]+[lies('kern/vorbereitung.js'),lies('kern/konto.js'),app]
    t=fuelle(lies('kern/template.html'),[('TITEL',w('titel')),('GRUND',w('grund')),('LINIE',w('linie')),('VERLAUF',w('verlauf')),('FARBE',w('farbe')),('SKRIPTE','\n'.join('<script>'+safe(s)+'</script>' for s in skripte))])
    z=ZIEL.get(fach,fach); os.makedirs(z,exist_ok=True); open(z+'/index.html','w',encoding='utf-8').write(t); print(fach,len(t))
open('gewi/index.html','w',encoding='utf-8').write(lies('gewi-bald.html')) # bis die Steinzeit fertig ist
t=fuelle(lies('start.html'),[('KONTO',safe(lies('kern/konto.js')))])
open('index.html','w',encoding='utf-8').write(t); print('start',len(t))
