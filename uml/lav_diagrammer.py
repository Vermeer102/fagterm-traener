# Tegner træner-diagrammerne som UMLet-filer (.uxf). Domæne: en klatrehal (opfundet til træneren).
# Kør: python lav_diagrammer.py  -> .uxf-filer; render til PNG med umlet.jar bagefter.
from xml.sax.saxutils import escape
import os
OUT = os.path.dirname(os.path.abspath(__file__))

class D:
    def __init__(s): s.el = []
    def add(s, kind, x, y, w, h, text, extra=''):
        s.el.append(f'<element><id>{kind}</id><coordinates><x>{x}</x><y>{y}</y><w>{w}</w><h>{h}</h></coordinates>'
                    f'<panel_attributes>{escape(text)}</panel_attributes><additional_attributes>{extra}</additional_attributes></element>')
    def cls(s, x, y, w, h, text): s.add('UMLClass', x, y, w, h, text)
    def box(s, x, y, w, h, text): s.add('UMLGeneric', x, y, w, h, text)
    def actor(s, x, y, text): s.add('UMLActor', x, y, 100, 100, text)
    def uc(s, x, y, w, h, text): s.add('UMLUseCase', x, y, w, h, text)
    def pkg(s, x, y, w, h, text): s.add('UMLPackage', x, y, w, h, text)
    def text(s, x, y, w, h, t): s.add('Text', x, y, w, h, t)
    def rel(s, pts, text):
        xs = [p[0] for p in pts]; ys = [p[1] for p in pts]
        bx, by = min(xs) - 10, min(ys) - 10
        w, h = max(xs) - bx + 10, max(ys) - by + 10
        s.add('Relation', bx, by, max(w, 20), max(h, 20), text, ';'.join(f'{x - bx}.0;{y - by}.0' for x, y in pts))
    def save(s, name):
        open(os.path.join(OUT, name + '.uxf'), 'w', encoding='utf-8').write(
            '<?xml version="1.0" encoding="UTF-8" standalone="no"?><diagram program="umlet" version="15.1"><zoom_level>10</zoom_level>'
            + ''.join(s.el) + '</diagram>')

def lifeline(d, x, top, bottom): d.rel([(x, top), (x, bottom)], 'lt=.')
def msg(d, x1, x2, y, t, ret=False): d.rel([(x1, y), (x2, y)], ('lt=.>' if ret else 'lt=->') + '\n' + t)

# ---------- UCD ----------
d = D()
d.box(230, 20, 320, 480, 'halign=center\nvalign=top\nKlatrehal-system')
for i, (n, y) in enumerate([('Registrer besøg', 70), ('Sælg klippekort', 170), ('Opret hold', 270), ('Opret rute', 400)]):
    d.uc(290, y, 200, 60, n)
d.actor(40, 90, 'Receptionist'); d.actor(40, 360, 'Rutebygger')
d.box(640, 160, 180, 70, '&lt;&lt;actor&gt;&gt;\nBetalingsservice'.replace('&lt;', '<').replace('&gt;', '>'))
d.rel([(110, 150), (290, 100)], 'lt=-'); d.rel([(110, 150), (290, 200)], 'lt=-'); d.rel([(110, 150), (290, 300)], 'lt=-')
d.rel([(110, 420), (290, 430)], 'lt=-'); d.rel([(490, 200), (640, 195)], 'lt=-')
d.save('ucd')

# ---------- Domænemodel ----------
d = D()
d.cls(20, 40, 170, 90, 'Medlem\n--\nnavn\ntelefonnummer\nmedlemsnummer')
d.cls(320, 40, 170, 70, 'Klippekort\n--\nantalKlip\nkøbsdato')
d.cls(620, 40, 170, 70, 'Besøg\n--\ndato\ntidspunkt')
d.cls(620, 230, 170, 70, 'Rute\n--\nfarve\nvæg')
d.rel([(190, 75), (320, 75)], 'lt=-\nm1=1\nm2=0..*\nkøber')
d.rel([(490, 75), (620, 75)], 'lt=-\nm1=1\nm2=0..*\nbruges til')
d.rel([(705, 110), (705, 230)], 'lt=-\nm1=0..*\nm2=0..*\nklatrer på')
d.save('dm')

# ---------- Generalisering ----------
d = D()
d.cls(230, 20, 220, 70, '/Medlemskab/\n{abstract}\n--\nstartdato')
d.cls(20, 190, 160, 60, 'Klippekort\n--\nantalKlip')
d.cls(260, 190, 160, 60, 'Månedskort\n--\nslutdato')
d.cls(500, 190, 160, 40, 'Prøvetime')
d.cls(600, 20, 150, 40, 'Medlem')
for x in (100, 340, 580): d.rel([(x, 190), (340, 90)], 'lt=->>')
d.rel([(450, 40), (600, 40)], 'lt=-\nm1=0..*\nm2=1\nhører til')
d.save('dm-gen')

# ---------- Objektmodel ----------
d = D()
d.text(40, -40, 120, 30, 'Medlem'); d.text(260, -40, 140, 30, 'Klippekort'); d.text(490, -40, 120, 30, 'Besøg')
def obj(x, y, t): d.uc(x, y, 160, 70, t)
obj(10, 60, 'M102\nSara Holm\n22 41 55 07')
obj(240, 30, '10 klip\n3-11-2026'); obj(240, 140, '10 klip\n28-11-2026')
obj(470, 0, '4-11-2026\n17:30'); obj(470, 90, '12-11-2026\n18:05'); obj(470, 180, '29-11-2026\n16:45')
d.rel([(170, 95), (240, 65)], 'lt=-'); d.rel([(170, 95), (240, 175)], 'lt=-')
d.rel([(400, 65), (470, 35)], 'lt=-'); d.rel([(400, 65), (470, 125)], 'lt=-'); d.rel([(400, 175), (470, 215)], 'lt=-')
d.save('om')

# ---------- SSD 1 ----------
d = D()
d.actor(20, 20, ':Receptionist'); d.box(270, 30, 110, 36, '_:System_')
lifeline(d, 70, 120, 420); lifeline(d, 325, 66, 420)
msg(d, 70, 325, 150, 'findMedlem(medlemsnummer)'); msg(d, 325, 70, 210, 'navn, antal klip tilbage', True)
msg(d, 70, 325, 290, 'registrerBesøg()'); msg(d, 325, 70, 350, 'klip tilbage', True)
d.save('ssd')

# ---------- SSD 2 med loop ----------
d = D()
d.actor(20, 20, ':Receptionist'); d.box(300, 30, 110, 36, '_:System_')
lifeline(d, 70, 120, 520); lifeline(d, 355, 66, 520)
msg(d, 70, 355, 150, 'opretHold(navn, dato, pladser)')
d.box(10, 190, 440, 150, 'halign=left\nvalign=top\nloop [flere deltagere]')
msg(d, 70, 355, 240, 'tilmeld(medlemsnummer)'); msg(d, 355, 70, 295, 'pladser tilbage', True)
msg(d, 70, 355, 390, 'afslutTilmelding()'); msg(d, 355, 70, 450, 'deltagerliste', True)
d.save('ssd-loop')

# ---------- SD med create ----------
d = D()
for x, n in [(20, ':ReceptionWindow'), (230, ':VisitController'), (450, ':MemberRepository')]:
    d.box(x, 20, 170, 36, '_' + n + '_')
lifeline(d, 105, 56, 470); lifeline(d, 315, 56, 470); lifeline(d, 535, 56, 470)
msg(d, 105, 315, 110, 'RegisterVisit(memberNumber)')
d.box(308, 125, 14, 290, '')
msg(d, 322, 535, 160, 'member = GetMember(memberNumber)')
d.rel([(322, 250), (650, 250)], 'lt=.>\ncreate(member)')
d.box(650, 232, 120, 36, '_:Visit_'); lifeline(d, 710, 268, 470)
d.box(850, 20, 120, 36, '_member:Member_'); lifeline(d, 910, 56, 470)
msg(d, 322, 910, 340, 'UseClip()')
d.save('sd-create')

# ---------- SD alt + besked til sig selv ----------
d = D()
for x, n in [(20, ':VisitController'), (280, 'member:Member'), (540, ':MemberRepository')]:
    d.box(x, 20, 170, 36, '_' + n + '_')
lifeline(d, 105, 56, 430); lifeline(d, 365, 56, 430); lifeline(d, 625, 56, 430)
d.rel([(105, 100), (165, 100), (165, 125), (105, 125)], 'lt=->\nCheckCard()')
d.box(10, 160, 720, 210, 'halign=left\nvalign=top\nalt [ClipsLeft &gt; 0]'.replace('&gt;', '>'))
msg(d, 105, 365, 220, 'UseClip()')
d.rel([(10, 265), (730, 265)], 'lt=.\n[else]')
msg(d, 105, 625, 320, 'MarkForRenewal(member)')
d.save('sd-alt')

# ---------- SD loop + retur ----------
d = D()
for x, n in [(20, ':VisitController'), (280, ':MemberRepository'), (560, 'writer:StreamWriter')]:
    d.box(x, 20, 180, 36, '_' + n + '_')
lifeline(d, 110, 56, 430); lifeline(d, 370, 56, 430); lifeline(d, 650, 56, 430)
msg(d, 110, 370, 100, 'SaveToFile()')
d.box(363, 115, 14, 230, '')
d.box(240, 150, 540, 120, 'halign=left\nvalign=top\nloop [for hvert medlem i members]')
msg(d, 377, 650, 210, 'WriteLine(line)')
msg(d, 110, 370, 380, 'count = GetCount()')
d.rel([(370, 410), (110, 410)], 'lt=.>\ncount')
d.save('sd-loop')

# ---------- DCD 1 ----------
d = D()
d.cls(20, 20, 330, 70, 'VisitController\n--\n--\n+ RegisterVisit(memberNumber : string)\n+ GetVisitsToday() : List&lt;Visit&gt;'.replace('&lt;', '<').replace('&gt;', '>'))
d.cls(470, 20, 380, 90, '&lt;&lt;interface&gt;&gt;\nIMemberRepository\n--\n--\n+ GetMember(memberNumber : string) : Member\n+ SaveToFile()'.replace('&lt;', '<').replace('&gt;', '>'))
d.cls(470, 200, 380, 90, 'MemberRepository\n--\n- members : List&lt;Member&gt;\n--\n+ GetMember(memberNumber : string) : Member\n+ SaveToFile()'.replace('&lt;', '<').replace('&gt;', '>'))
d.cls(20, 230, 330, 130, 'Member\n--\n+ Name : string\n+ MemberNumber : string {readOnly}\n- _clipsLeft : int\n+ ClipsLeft : int\n--\n+ Member(name : string, memberNumber : string)\n+ UseClip()')
d.cls(20, 470, 330, 70, 'Visit\n--\n+ Date : DateTime {readOnly}\n--\n+ Visit(visitor : Member)')
d.rel([(350, 60), (470, 60)], 'lt=->\nm2=1\nr2=- memberRepo')
d.rel([(660, 200), (660, 110)], 'lt=.>>')
d.rel([(185, 470), (185, 360)], 'lt=->\nm2=1\nr2=+ Visitor')
d.save('dcd')

# ---------- DCD 2: notation ----------
d = D()
d.cls(170, 20, 330, 130, '&lt;&lt;abstract&gt;&gt;\n/Membership/\n--\n_+ MaxClips : int = 10_\n+ StartDate : DateTime\n- price : decimal\n--\n/+ GetPrice() : decimal/\n# CalculateDiscount() : decimal'.replace('&lt;', '<').replace('&gt;', '>'))
d.cls(20, 260, 250, 70, 'PunchCard\n--\n+ ClipsLeft : int\n--\n+ GetPrice() : decimal')
d.cls(400, 260, 250, 70, 'MonthlyPass\n--\n+ EndDate : DateTime\n--\n+ GetPrice() : decimal')
d.cls(700, 40, 190, 120, '&lt;&lt;enumeration&gt;&gt;\nRouteColor\n--\nGreen\nBlue\nRed\nBlack'.replace('&lt;', '<').replace('&gt;', '>'))
d.cls(700, 260, 190, 60, 'Route\n--\n+ Wall : string')
d.rel([(145, 260), (335, 150)], 'lt=->>'); d.rel([(525, 260), (335, 150)], 'lt=->>')
d.rel([(795, 260), (795, 160)], 'lt=->\nm2=1\nr2=+ Color')
d.save('dcd-notation')

# ---------- Pakkediagram ----------
d = D()
d.pkg(20, 20, 220, 130, 'View'); d.text(50, 70, 170, 60, 'halign=center\nReceptionWindow\nRouteWindow')
d.pkg(310, 20, 220, 130, 'ViewModel'); d.text(340, 60, 170, 80, 'halign=center\nVisitController\nRouteController')
d.pkg(600, 20, 220, 130, 'Model'); d.text(620, 55, 180, 90, 'halign=center\nMember\nVisit\nRoute\nMemberRepository')
d.rel([(250, 90), (310, 90)], 'lt=.>'); d.rel([(540, 90), (600, 90)], 'lt=.>')
d.save('pakke')

# ---------- Pile ----------
def arrow(name, a, b, lt):
    d = D(); d.cls(20, 20, 140, 40, a); d.cls(330, 20, 160, 40 if '\n' not in b else 50, b)
    d.rel([(160, 40), (330, 40)], lt); d.save(name)
arrow('pil-association', 'Medlem', 'Besøg', 'lt=-\nm1=1\nm2=0..*\naflægger')
arrow('pil-navigerbar', 'Visit', 'Member', 'lt=->\nm2=1\nr2=+ Visitor')
arrow('pil-generalisering', 'PunchCard', 'Membership', 'lt=->>')
arrow('pil-realisering', 'MemberRepository', '<<interface>>\nIMemberRepository', 'lt=.>>')
arrow('pil-afhaengighed', 'RouteWindow', 'RouteController', 'lt=.>')
d = D(); d.cls(20, 20, 140, 40, 'Hold'); d.cls(330, 20, 160, 40, 'Tilmelding')
d.rel([(160, 40), (330, 40)], 'lt=<<<<<-\nm1=1\nm2=0..*'); d.save('pil-komposition')
d = D(); d.cls(20, 20, 140, 40, 'Medlem'); d.cls(330, 20, 160, 40, 'Hold'); d.cls(180, 120, 140, 50, 'Tilmelding\n--\ntilmeldingsdato')
d.rel([(160, 40), (330, 40)], 'lt=-\nm1=*\nm2=*'); d.rel([(250, 40), (250, 120)], 'lt=.'); d.save('pil-associationsklasse')
print('ok')
