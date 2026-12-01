"""Draws the Arkcov teaching diagrams as SVG files in public/diagrams/.

Run: python3 tools/diagrams/make.py
Each diagram carries its credit line in the image. Diagrams adapted from a
source (the Pediatric Board Atlas or Dr. Froberg's toxicology lecture) say so;
the rest are original Arkcov illustrations of general concepts.
"""
from html import escape
from pathlib import Path
import math

OUT = Path(__file__).resolve().parents[2] / 'public' / 'diagrams'
OUT.mkdir(parents=True, exist_ok=True)

NAVY, TEAL, CORAL, GOLD, PLUM, GRAY = '#1d2b4f', '#1f8a8a', '#e4572e', '#e09a2b', '#7a4fa0', '#5b6472'
TINT = {NAVY: '#e8ecf6', TEAL: '#e3f3f2', CORAL: '#fdeae4', GOLD: '#fcf1de', PLUM: '#f1eaf7', GRAY: '#eef0f3'}
FONT = "font-family='Inter, Segoe UI, Helvetica, Arial, sans-serif'"
ATLAS = 'Adapted from the Pediatric Board Atlas by Gerard D. Hills, MD. Redrawn for Arkcov Academy.'
ORIGINAL = 'Original Arkcov Academy illustration. Simplified for teaching.'


def wrap(text, width_px, size):
    per = max(4, int(width_px / (size * 0.56)))
    lines, cur = [], ''
    for word in text.split():
        if len(cur) + len(word) + 1 > per and cur:
            lines.append(cur)
            cur = word
        else:
            cur = f'{cur} {word}'.strip()
    if cur:
        lines.append(cur)
    return lines


class Svg:
    def __init__(self, w, h, title, subtitle, credit):
        self.w, self.h, self.parts = w, h, []
        self.title, self.subtitle, self.credit = title, subtitle, credit
        self.parts.append(
            f"<defs><marker id='ah' viewBox='0 0 10 10' refX='9' refY='5' markerWidth='7' markerHeight='7' orient='auto-start-reverse'>"
            f"<path d='M0,0 L10,5 L0,10 z' fill='{NAVY}'/></marker>"
            f"<marker id='ahc' viewBox='0 0 10 10' refX='9' refY='5' markerWidth='7' markerHeight='7' orient='auto-start-reverse'>"
            f"<path d='M0,0 L10,5 L0,10 z' fill='{CORAL}'/></marker></defs>")

    def text(self, x, y, s, size=15, color=NAVY, weight=400, anchor='middle', italic=False):
        st = " font-style='italic'" if italic else ''
        self.parts.append(f"<text x='{x:.1f}' y='{y:.1f}' font-size='{size}' fill='{color}' font-weight='{weight}' text-anchor='{anchor}'{st}>{escape(s)}</text>")

    def lines(self, x, y, lines, size=15, color=NAVY, weight=400, anchor='middle', gap=1.3):
        for i, ln in enumerate(lines):
            self.text(x, y + i * size * gap, ln, size, color, weight, anchor)

    def box(self, x, y, w, h, label, color=TEAL, size=15, sub=None, fill=None, bold=True):
        self.parts.append(f"<rect x='{x}' y='{y}' width='{w}' height='{h}' rx='12' fill='{fill or TINT[color]}' stroke='{color}' stroke-width='2'/>")
        ls = wrap(label, w - 20, size)
        subl = wrap(sub, w - 20, size - 2) if sub else []
        total = len(ls) * size * 1.3 + (len(subl) * (size - 2) * 1.3 if subl else 0)
        y0 = y + h / 2 - total / 2 + size * 0.95
        self.lines(x + w / 2, y0, ls, size, NAVY, 700 if bold else 400)
        if subl:
            self.lines(x + w / 2, y0 + len(ls) * size * 1.3, subl, size - 2, GRAY)

    def arrow(self, x1, y1, x2, y2, color=NAVY, label=None, dash=False, lx=None, ly=None, lanchor='start'):
        mk = 'ahc' if color == CORAL else 'ah'
        d = " stroke-dasharray='6 5'" if dash else ''
        self.parts.append(f"<line x1='{x1}' y1='{y1}' x2='{x2}' y2='{y2}' stroke='{color}' stroke-width='2.2' marker-end='url(#{mk})'{d}/>")
        if label:
            self.text(lx if lx is not None else (x1 + x2) / 2 + 8, ly if ly is not None else (y1 + y2) / 2 + 5, label, 13, color, 600, lanchor)

    def path(self, d, color=NAVY, width=2.2, fill='none', dash=False, arrow=False):
        da = " stroke-dasharray='6 5'" if dash else ''
        mk = f" marker-end='url(#{'ahc' if color == CORAL else 'ah'})'" if arrow else ''
        self.parts.append(f"<path d='{d}' stroke='{color}' stroke-width='{width}' fill='{fill}'{da}{mk}/>")

    def raw(self, s):
        self.parts.append(s)

    def block(self, x, y, w, h, label):
        """A coral 'X' badge marking where a disease blocks the pathway."""
        self.parts.append(f"<rect x='{x}' y='{y}' width='{w}' height='{h}' rx='10' fill='{CORAL}'/>")
        self.lines(x + w / 2, y + h / 2 + 5 - (len(wrap(label, w - 12, 13)) - 1) * 8, wrap(label, w - 12, 13), 13, '#fff', 700)

    def save(self, name, alt):
        head = (f"<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 {self.w} {self.h}' width='{self.w}' height='{self.h}' role='img' aria-labelledby='t d' {FONT}>"
                f"<title id='t'>{escape(self.title)}</title><desc id='d'>{escape(alt)}</desc>"
                f"<rect width='{self.w}' height='{self.h}' fill='#ffffff'/>")
        top = [f"<text x='32' y='44' font-size='24' font-weight='800' fill='{NAVY}'>{escape(self.title)}</text>"]
        if self.subtitle:
            top.append(f"<text x='32' y='70' font-size='15' fill='{GRAY}'>{escape(self.subtitle)}</text>")
        foot = [f"<line x1='32' y1='{self.h - 40}' x2='{self.w - 32}' y2='{self.h - 40}' stroke='#d9dde3'/>",
                f"<text x='32' y='{self.h - 16}' font-size='12.5' fill='{GRAY}'>{escape(self.credit)}</text>",
                f"<text x='{self.w - 32}' y='{self.h - 16}' font-size='12.5' fill='{TEAL}' font-weight='700' text-anchor='end'>Arkcov Academy</text>"]
        (OUT / f'{name}.svg').write_text(head + ''.join(top) + ''.join(self.parts) + ''.join(foot) + '</svg>', encoding='utf-8')


def chain(name, title, subtitle, steps, credit, alt, side=None, w=900):
    """Vertical cause-and-effect chain, the Atlas 'Pathophysiology' format."""
    bh, gap, top = 78, 34, 100
    h = top + len(steps) * bh + (len(steps) - 1) * gap + 70
    g = Svg(w, h, title, subtitle, credit)
    bw = 560 if side else 700
    x = 40 if side else (w - bw) / 2
    colors = [NAVY, TEAL, TEAL, GOLD, CORAL, CORAL, CORAL]
    for i, (label, sub) in enumerate(steps):
        y = top + i * (bh + gap)
        g.box(x, y, bw, bh, label, colors[min(i, len(colors) - 1)] if i < len(steps) - 1 else CORAL, 16, sub)
        if i < len(steps) - 1:
            g.arrow(x + bw / 2, y + bh + 2, x + bw / 2, y + bh + gap - 2)
    if side:
        sx, sw = x + bw + 40, w - (x + bw + 40) - 32
        g.text(sx, top + 14, side[0], 15, PLUM, 800, 'start')
        yy = top + 40
        for item in side[1]:
            ls = wrap(item, sw, 14)
            g.raw(f"<circle cx='{sx + 6}' cy='{yy - 5}' r='4' fill='{PLUM}'/>")
            g.lines(sx + 18, yy, ls, 14, NAVY, 400, 'start')
            yy += len(ls) * 14 * 1.3 + 12
    g.save(name, alt)


DIAGRAMS = []


def reg(slug, title, alt):
    DIAGRAMS.append((slug, title, alt))


# 1. Toxidromes (adapted from Froberg) ---------------------------------------
def toxidromes():
    title = 'Four toxidromes at the bedside'
    credit = 'Adapted from the toxidromes section of “Medical Toxicology Board Review,” Blake Froberg, MD. Redrawn for Arkcov Academy.'
    cols = [('Anticholinergic', CORAL, 'Diphenhydramine, jimsonweed'), ('Cholinergic', TEAL, 'Organophosphate pesticides'),
            ('Sympathomimetic', GOLD, 'Cocaine, amphetamines'), ('Opioid', PLUM, 'Fentanyl, oxycodone')]
    rows = [('Pupils', ['Large', 'Small', 'Large', 'Pinpoint']),
            ('Skin', ['Hot, dry, flushed', 'Wet, sweaty', 'Wet, sweaty', 'Normal or cool']),
            ('Heart rate', ['Fast', 'Slow (often)', 'Fast', 'Slow or normal']),
            ('Temperature', ['High', 'Normal', 'High', 'Low or normal']),
            ('Mental state', ['Delirium, hallucinations', 'Confused, weak', 'Agitated', 'Sleepy to unresponsive']),
            ('Gut and bladder', ['Quiet gut, full bladder', 'Vomiting, diarrhea, urine', 'Normal', 'Quiet gut']),
            ('Breathing', ['Normal or fast', 'Wet, wheezy (secretions)', 'Fast', 'Slow, shallow'])]
    w, lw, cw, rh, top = 1000, 170, 192, 58, 100
    h = top + 70 + len(rows) * rh + 110
    g = Svg(w, h, title, 'Pattern recognition: the same few signs sort most poisonings', credit)
    for j, (name, c, ex) in enumerate(cols):
        x = 32 + lw + j * cw
        g.raw(f"<rect x='{x + 4}' y='{top}' width='{cw - 8}' height='62' rx='10' fill='{c}'/>")
        g.text(x + cw / 2, top + 27, name, 16, '#fff', 800)
        g.text(x + cw / 2, top + 48, ex, 11.5, '#fff', 500)
    for i, (label, vals) in enumerate(rows):
        y = top + 70 + i * rh
        g.raw(f"<rect x='32' y='{y}' width='{w - 64}' height='{rh - 6}' rx='8' fill='{'#f6f8fa' if i % 2 == 0 else '#ffffff'}'/>")
        g.text(44, y + rh / 2 + 2, label, 14.5, NAVY, 700, 'start')
        for j, v in enumerate(vals):
            x = 32 + lw + j * cw
            g.lines(x + cw / 2, y + rh / 2 + 2 - (len(wrap(v, cw - 16, 13.5)) - 1) * 8, wrap(v, cw - 16, 13.5), 13.5, NAVY)
    yb = top + 70 + len(rows) * rh + 14
    g.raw(f"<rect x='32' y='{yb}' width='{w - 64}' height='52' rx='10' fill='{TINT[TEAL]}' stroke='{TEAL}'/>")
    g.text(48, yb + 22, 'Key split: anticholinergic and sympathomimetic patients both have big pupils and a fast heart.', 13.5, NAVY, 600, 'start')
    g.text(48, yb + 41, 'Feel the skin: dry points to anticholinergic; sweaty points to sympathomimetic.', 13.5, NAVY, 400, 'start')
    alt = 'A table comparing anticholinergic, cholinergic, sympathomimetic and opioid toxidromes by pupils, skin, heart rate, temperature, mental state, gut and bladder, and breathing.'
    g.save('toxidromes', alt)
    reg('toxidromes', title, alt)


# 2. Cardiac action potential and ECG (original) -----------------------------
def action_potential():
    title = 'The ventricular action potential and the ECG'
    w, h = 1000, 720
    g = Svg(w, h, title, 'Ions moving through channels make each heartbeat; the ECG records their sum on the skin', ORIGINAL)
    ox, oy, sx = 120, 120, 1.0  # plot origin
    # axes
    g.raw(f"<line x1='{ox}' y1='{oy}' x2='{ox}' y2='{oy + 260}' stroke='{GRAY}'/>")
    g.raw(f"<line x1='{ox}' y1='{oy + 260}' x2='{ox + 600}' y2='{oy + 260}' stroke='{GRAY}'/>")
    g.text(ox - 12, oy + 20, '+20 mV', 12, GRAY, 400, 'end'); g.text(ox - 12, oy + 238, '−90 mV', 12, GRAY, 400, 'end')
    g.text(ox + 300, oy + 285, 'time (about 300 milliseconds)', 12, GRAY)
    # normal curve: phase4 flat, 0 upstroke, 1 notch, 2 plateau, 3 repolarize, 4
    yr, yp, yt = oy + 235, oy + 70, oy + 15
    d = (f"M{ox} {yr} L{ox + 60} {yr} L{ox + 70} {yt} L{ox + 90} {oy + 55} "
         f"C{ox + 140} {yp - 10} {ox + 260} {yp} {ox + 320} {oy + 95} C{ox + 370} {oy + 160} {ox + 400} {yr} {ox + 450} {yr} L{ox + 600} {yr}")
    g.path(d, NAVY, 3.2)
    # TCA-slowed curve (dashed coral): slower upstroke
    d2 = (f"M{ox} {yr} L{ox + 60} {yr} L{ox + 95} {oy + 40} L{ox + 115} {oy + 62} "
          f"C{ox + 160} {yp - 4} {ox + 270} {yp + 4} {ox + 330} {oy + 100} C{ox + 380} {oy + 165} {ox + 410} {yr} {ox + 460} {yr} L{ox + 600} {yr}")
    g.path(d2, CORAL, 2.4, dash=True)
    for label, x, y in [('0', ox + 52, oy + 140), ('1', ox + 96, oy + 40), ('2', ox + 210, oy + 58), ('3', ox + 395, oy + 160), ('4', ox + 520, yr - 12)]:
        g.raw(f"<circle cx='{x}' cy='{y}' r='13' fill='{GOLD}'/>")
        g.text(x, y + 5, label, 14, '#fff', 800)
    # phase legend
    lx = ox + 640
    legend = [('0', 'Fast sodium (Na+) channels open: rapid upstroke', TEAL),
              ('1', 'Brief potassium (K+) exit: small notch', TEAL),
              ('2', 'Calcium (Ca2+) enters: plateau, muscle squeezes', TEAL),
              ('3', 'Potassium leaves: cell resets', TEAL),
              ('4', 'Resting, ready for the next signal', TEAL)]
    yy = oy + 10
    for n, txt, c in legend:
        g.raw(f"<circle cx='{lx + 10}' cy='{yy - 5}' r='11' fill='{GOLD}'/>"); g.text(lx + 10, yy, n, 12.5, '#fff', 800)
        ls = wrap(txt, 200, 13.5); g.lines(lx + 30, yy, ls, 13.5, NAVY, 400, 'start'); yy += len(ls) * 18 + 14
    g.raw(f"<line x1='{lx}' y1='{yy + 4}' x2='{lx + 34}' y2='{yy + 4}' stroke='{CORAL}' stroke-width='2.4' stroke-dasharray='6 5'/>")
    g.lines(lx + 42, yy + 9, wrap('Sodium-channel blockers (tricyclic overdose) slow phase 0', 190, 13.5), 13.5, CORAL, 600, 'start')
    # ECG strip
    ey = oy + 340
    g.text(ox - 60, ey - 10, 'The same beat on an ECG', 15, NAVY, 800, 'start')
    base = ey + 150
    ecg = (f"M{ox} {base} L{ox + 40} {base} C{ox + 55} {base - 22} {ox + 75} {base - 22} {ox + 90} {base} L{ox + 120} {base} "
           f"L{ox + 130} {base + 14} L{ox + 145} {base - 95} L{ox + 160} {base + 26} L{ox + 170} {base} L{ox + 240} {base} "
           f"C{ox + 270} {base - 40} {ox + 320} {base - 40} {ox + 345} {base} L{ox + 600} {base}")
    g.path(ecg, NAVY, 2.6)
    ecg2 = (f"M{ox + 120} {base} L{ox + 135} {base + 18} L{ox + 160} {base - 80} L{ox + 190} {base + 30} L{ox + 210} {base}")
    g.path(ecg2, CORAL, 2.2, dash=True)
    g.text(ox + 65, base - 32, 'P', 15, TEAL, 800); g.text(ox + 120, base - 102, 'QRS', 15, TEAL, 800, 'end'); g.text(ox + 293, base - 48, 'T', 15, TEAL, 800)
    g.lines(ox + 640, ey + 30, wrap('P wave: atria fire. QRS: phase 0 sweeps across the ventricles. T wave: phase 3 reset.', 230, 13.5), 13.5, NAVY, 400, 'start')
    g.lines(ox + 640, ey + 120, wrap('A slowed phase 0 widens the QRS (dashed). High potassium changes phase 3 and peaks the T wave.', 230, 13.5), 13.5, CORAL, 600, 'start')
    alt = 'Graph of a ventricular action potential with phases 0 to 4 and the ions responsible, a dashed curve showing a slowed upstroke from sodium-channel blockade, and an aligned ECG showing P, QRS and T waves with a widened QRS.'
    g.save('cardiac-action-potential', alt)
    reg('cardiac-action-potential', title, alt)


# 3-7. Atlas chains -----------------------------------------------------------
def atlas_chains():
    items = [
        ('sickle-cell-cascade', 'Sickle cell disease: from one letter to the whole body',
         'One amino-acid change sets off a chain that reaches every organ',
         [('GAG → GTG in the beta-globin gene (HBB)', 'Glutamate becomes valine at position 6'),
          ('Deoxygenated hemoglobin S polymerizes', 'Long fibers form when oxygen is low'),
          ('Red cells sickle: stiff, sticky and fragile', None),
          ('Blocked small vessels and early red cell breakdown', 'Vaso-occlusion plus chronic hemolysis'),
          ('Pain, anemia, yellow eyes, organ injury and a spleen that stops working', None)],
         ('What makes sickling worse', ['Low oxygen', 'Dehydration', 'Fever and infection', 'Acid in the blood', 'Cold']),
         'A five-step flow chart from the HBB DNA change to hemoglobin polymerization, sickled cells, vaso-occlusion and hemolysis, and organ damage, with a side list of triggers.'),
        ('dka-cascade', 'Diabetic ketoacidosis: when insulin is missing',
         'Without insulin, cells starve, fat burns and the blood turns acidic',
         [('Insulin deficiency plus stress hormones', 'Glucagon, cortisol and adrenaline rise'),
          ('High blood glucose; fat breaks down into ketones', None),
          ('Glucose spills into urine and drags water out', 'Osmotic diuresis'),
          ('Dehydration and anion-gap metabolic acidosis', 'Ketoacids use up bicarbonate'),
          ('Deep, fast breathing, vomiting, confusion', 'The lungs blow off CO2 to compensate')],
         ('Treatment logic', ['Fluids first, to refill the tank', 'Insulin to stop ketone production', 'Watch potassium: insulin drives it into cells', 'Correct slowly to protect the brain']),
         'A flow chart from insulin deficiency to high glucose and ketones, osmotic diuresis, dehydration and acidosis, and Kussmaul breathing, with a side list of treatment steps.'),
        ('acetaminophen-liver', 'Acetaminophen overdose: how a safe drug harms the liver',
         'Most of a normal dose is handled safely; too much overwhelms the backup',
         [('Too much acetaminophen, often from two products at once', None),
          ('Safe pathways saturate; more goes through liver enzyme CYP2E1', 'Making the toxic metabolite NAPQI'),
          ('Glutathione, the cell’s defense, is used up', None),
          ('NAPQI damages liver cells near the central veins', 'Centrilobular necrosis'),
          ('Liver injury peaks 2 to 4 days later', 'Early symptoms can be mild')],
         ('The antidote', ['N-acetylcysteine (NAC) rebuilds glutathione', 'Works best within 8 hours', 'Blood level and timing guide treatment', 'Read labels for hidden acetaminophen']),
         'A flow chart showing acetaminophen overdose saturating safe pathways, producing NAPQI, depleting glutathione and damaging liver cells, with a side note on N-acetylcysteine.'),
        ('malignant-hyperthermia', 'Malignant hyperthermia: a trigger meets a leaky channel',
         'An inherited muscle channel opens wide under certain anesthetics',
         [('Trigger: volatile anesthetic gas or succinylcholine', None),
          ('Faulty ryanodine receptor (RYR1) floods muscle with calcium', None),
          ('Muscles contract nonstop and burn ATP', 'Rigid jaw and muscles'),
          ('Rising CO2, heat and acid', 'End-tidal CO2 is often the first sign'),
          ('Muscle breakdown: high potassium and dark urine', 'Rhabdomyolysis')],
         ('Act fast', ['Stop the trigger', 'Dantrolene closes the channel', 'Cool the patient', 'Treat high potassium', 'Counsel the family']),
         'A flow chart from a trigger agent to RYR1 calcium release, sustained contraction, hypermetabolism and rhabdomyolysis, with a side list of emergency steps.'),
        ('nephrotic-syndrome', 'Nephrotic syndrome: a leaky kidney filter',
         'Small changes in the filter cells cause big changes everywhere',
         [('Podocyte injury: foot processes flatten', 'Seen only with an electron microscope in minimal change disease'),
          ('The filter loses its barrier; albumin leaks into urine', 'Foamy urine'),
          ('Low blood albumin lowers oncotic pressure', None),
          ('Fluid leaks into tissues: puffy eyes, swollen legs', None),
          ('The liver makes more lipids; clots and infections become more likely', None)],
         ('Watch for', ['Infection (lost antibodies)', 'Blood clots (lost anticoagulant proteins)', 'Response to steroids']),
         'A flow chart from podocyte injury to albumin loss, low oncotic pressure, edema and hyperlipidemia, with a side list of complications.'),
    ]
    for slug, title, sub, steps, side, alt in items:
        chain(slug, title, sub, steps, ATLAS, alt, side)
        reg(slug, title, alt)


# 8. Bilirubin pathway (Atlas, neonatal hyperbilirubinemia) -------------------
def bilirubin():
    title = 'Where yellow comes from: the bilirubin pathway'
    w, h = 1000, 540
    g = Svg(w, h, title, 'Old red cells become bilirubin; the liver packages it; the gut removes it', ATLAS)
    B = [('rbc', 40, 110, 'Old red blood cells', 'Broken down in the spleen', CORAL),
         ('uncon', 300, 110, 'Unconjugated bilirubin', 'Fat-soluble, rides on albumin', GOLD),
         ('liver', 560, 110, 'Liver conjugates it', 'Enzyme UGT1A1 adds glucuronic acid', TEAL),
         ('bile', 560, 300, 'Conjugated bilirubin in bile', 'Water-soluble', TEAL),
         ('gut', 300, 300, 'Intestine', 'Bacteria make urobilinogen; stool turns brown', NAVY),
         ('out', 40, 300, 'Leaves in stool and urine', None, NAVY)]
    pos = {}
    for k, x, y, lab, sub, c in B:
        g.box(x, y, 220, 110, lab, c, 15.5, sub); pos[k] = (x, y)
    g.arrow(262, 165, 298, 165); g.arrow(522, 165, 558, 165); g.arrow(670, 222, 670, 298)
    g.arrow(558, 355, 522, 355); g.arrow(298, 355, 262, 355)
    g.path('M410 412 C 410 470, 470 470, 520 470 C 600 470, 640 440, 650 414', CORAL, 2, dash=True, arrow=True)
    g.text(470, 492, 'Some is reabsorbed and recycled (enterohepatic circulation)', 13, CORAL, 600)
    notes = [('Newborn jaundice (unconjugated)', 'More red cell breakdown + an immature liver enzyme + slow stooling', GOLD),
             ('Gilbert syndrome', 'Lower UGT1A1 activity; mild yellowing with fasting or illness', GOLD),
             ('Conjugated jaundice in a baby (pale stool, dark urine)', 'Bile can’t drain: think biliary atresia, an urgent problem', CORAL)]
    yy = 108
    for t, s, c in notes:
        g.raw(f"<rect x='800' y='{yy}' width='168' height='118' rx='10' fill='{TINT[c]}' stroke='{c}'/>")
        g.lines(884, yy + 22, wrap(t, 150, 13), 13, NAVY, 700)
        g.lines(884, yy + 22 + len(wrap(t, 150, 13)) * 17 + 4, wrap(s, 150, 12), 12, GRAY)
        yy += 130
    alt = 'A loop diagram: old red cells become unconjugated bilirubin, which the liver conjugates and sends into bile and the intestine, where it leaves in stool and urine, with a recycling arrow and notes on newborn jaundice, Gilbert syndrome and biliary atresia.'
    g.save('bilirubin-pathway', alt)
    reg('bilirubin-pathway', title, alt)


# 9. Urea cycle (Atlas, OTC deficiency) --------------------------------------
def urea():
    title = 'The urea cycle: turning ammonia into urea'
    w, h = 1000, 640
    g = Svg(w, h, title, 'The liver’s way to get rid of nitrogen from protein', ATLAS)
    cx, cy, R = 470, 380, 150
    g.raw(f"<circle cx='{cx}' cy='{cy}' r='{R}' fill='none' stroke='{TEAL}' stroke-width='3'/>")
    nodes = [(-90, 'Ornithine'), (0, 'Citrulline'), (90, 'Argininosuccinate'), (180, 'Arginine')]
    for ang, lab in nodes:
        x, y = cx + R * math.cos(math.radians(ang)), cy + R * math.sin(math.radians(ang))
        g.box(x - 82, y - 26, 164, 52, lab, TEAL, 14.5)
    for a in (-45, 45, 135, 225):
        x, y = cx + R * math.cos(math.radians(a)), cy + R * math.sin(math.radians(a))
        dx, dy = -math.sin(math.radians(a)) * 14, math.cos(math.radians(a)) * 14
        g.arrow(x - dx, y - dy, x + dx, y + dy, TEAL)
    # inputs at the top right: carbamoyl phosphate joins ornithine to make citrulline (OTC)
    g.box(620, 110, 230, 60, 'Ammonia (NH3) + CO2', CORAL, 14.5, 'From protein breakdown')
    g.box(620, 200, 230, 54, 'Carbamoyl phosphate', GOLD, 14.5)
    g.arrow(735, 172, 735, 198)
    qx, qy = cx + R * math.cos(math.radians(-45)), cy + R * math.sin(math.radians(-45))
    g.arrow(620, 240, qx + 10, qy - 4)
    g.block(560, 262, 110, 40, 'OTC enzyme')
    # output: arginine splits into urea and ornithine (arginase)
    ax = cx - R - 82
    g.box(60, 520, 200, 60, 'Urea → urine', NAVY, 14.5, 'Made from arginine')
    g.arrow(ax + 60, cy + 28, 160, 518)
    g.text(150, cy + 80, 'arginase', 12.5, NAVY, 600, 'end')
    g.lines(880, 300, wrap('When OTC is missing: ammonia builds up and swells the brain; unused carbamoyl phosphate becomes orotic acid; ammonia drives fast breathing (respiratory alkalosis).', 190, 13.5), 13.5, CORAL, 600)
    g.lines(880, 470, wrap('Triggers: high-protein meals, illness, fasting. Treatment: stop protein briefly, give sugar, remove ammonia with medicines or dialysis.', 190, 13.5), 13.5, NAVY)
    alt = 'A circular urea cycle: carbamoyl phosphate joins ornithine to make citrulline through ornithine transcarbamylase (OTC, marked as blocked), then argininosuccinate and arginine, which releases urea and regenerates ornithine. Notes explain ammonia buildup and orotic acid.'
    g.save('urea-cycle', alt)
    reg('urea-cycle', title, alt)


# 10. Fasting fuel map (original) --------------------------------------------
def fuel_map():
    title = 'Fuel map: fed and fasting'
    w, h = 1000, 560
    g = Svg(w, h, title, 'The body switches fuels as a fast goes on; a broken enzyme shows up when that switch is needed', ORIGINAL)
    g.text(250, 110, 'After a meal', 18, TEAL, 800); g.text(740, 110, 'During a fast', 18, CORAL, 800)
    g.box(60, 130, 380, 64, 'Glucose from food', TEAL, 15)
    g.box(60, 230, 170, 74, 'Stored as glycogen', TEAL, 14, 'Liver and muscle')
    g.box(270, 230, 170, 74, 'Stored as fat', TEAL, 14, 'Insulin is high')
    g.arrow(145, 196, 145, 228); g.arrow(355, 196, 355, 228)
    g.box(540, 130, 400, 64, 'Hours 4 to 12: glycogen breaks down', GOLD, 15, 'Glucagon is high')
    g.box(540, 230, 400, 64, 'After about 12 to 18 hours: fat is burned', GOLD, 15, 'Fatty acid oxidation in mitochondria')
    g.box(540, 330, 400, 64, 'Liver makes ketones', CORAL, 15, 'Fuel for brain and heart')
    g.box(540, 430, 400, 54, 'Liver also makes new glucose', CORAL, 15)
    g.arrow(740, 196, 740, 228); g.arrow(740, 296, 740, 328); g.arrow(740, 396, 740, 428)
    g.raw(f"<line x1='490' y1='110' x2='490' y2='{h - 60}' stroke='#d9dde3' stroke-dasharray='5 5'/>")
    g.block(60, 340, 380, 40, 'Glycogen storage disease: glycogen piles up')
    g.block(60, 392, 380, 40, 'Fat-oxidation defect: no ketones, sugar crashes')
    g.block(60, 444, 380, 40, 'Urea cycle defect: protein → ammonia rises')
    g.text(60, 515, 'Each red bar matches a Case Library patient: Bjorn, Jonah-Lee and Ignatius.', 13.5, GRAY, 500, 'start')
    alt = 'Two columns: after a meal, glucose is stored as glycogen and fat; during a fast, glycogen breaks down, then fat is burned and the liver makes ketones and new glucose. Red bars mark glycogen storage disease, fat-oxidation defects and urea cycle defects.'
    g.save('fasting-fuel-map', alt)
    reg('fasting-fuel-map', title, alt)


# 11. Coagulation (simplified; hemophilia from Atlas) -------------------------
def coag():
    title = 'Clotting cascade, simplified'
    w, h = 1000, 600
    g = Svg(w, h, title, 'Two starting paths meet in a common path that builds a stable clot', ATLAS)
    g.box(80, 100, 300, 84, 'Contact pathway (intrinsic)', TEAL, 15, 'Factors XII, XI, IX, VIII. Tested by PTT')
    g.box(600, 100, 300, 84, 'Tissue factor pathway (extrinsic)', GOLD, 15, 'Tissue factor + factor VII. Tested by PT/INR')
    g.box(340, 250, 300, 70, 'Common pathway', NAVY, 15, 'Factor X → prothrombin (II)')
    g.arrow(230, 186, 400, 248); g.arrow(750, 186, 580, 248)
    g.box(340, 360, 300, 64, 'Thrombin', CORAL, 16)
    g.box(340, 460, 300, 64, 'Fibrinogen → fibrin mesh: stable clot', CORAL, 15)
    g.arrow(490, 322, 490, 358); g.arrow(490, 426, 490, 458)
    g.block(80, 260, 200, 52, 'Hemophilia A (VIII) or B (IX): long PTT')
    g.block(700, 260, 220, 52, 'Vitamin K lack: II, VII, IX, X fall')
    g.lines(150, 380, wrap('Platelets first form a plug; the cascade then reinforces it with fibrin.', 220, 13.5), 13.5, NAVY)
    g.lines(830, 380, wrap('Vitamin K is why every newborn gets a shot at birth.', 200, 13.5), 13.5, NAVY)
    alt = 'A simplified clotting cascade with the intrinsic pathway (measured by PTT) and extrinsic pathway (measured by PT) joining a common pathway to thrombin and fibrin, with red markers for hemophilia and vitamin K deficiency.'
    g.save('coagulation-cascade', alt)
    reg('coagulation-cascade', title, alt)


# 12. HPG axis (Atlas for Kallmann and AIS) ----------------------------------
def hpg():
    title = 'The puberty command chain'
    w, h = 1000, 600
    g = Svg(w, h, title, 'Hypothalamus → pituitary → gonads, held in check by feedback', ATLAS)
    g.box(320, 100, 340, 70, 'Hypothalamus releases GnRH', NAVY, 15, 'In pulses')
    g.box(320, 220, 340, 70, 'Pituitary releases LH and FSH', TEAL, 15)
    g.box(320, 340, 340, 70, 'Ovaries or testes make estrogen or testosterone', GOLD, 15)
    g.box(320, 460, 340, 70, 'Body tissues respond through receptors', CORAL, 15, 'Breasts, hair, growth, voice')
    for y in (172, 292, 412):
        g.arrow(490, y, 490, y + 46)
    g.path('M662 375 C 760 375, 760 135, 662 135', PLUM, 2.2, dash=True, arrow=True)
    g.text(780, 255, 'Negative feedback', 14, PLUM, 700, 'start')
    g.block(60, 110, 230, 52, 'Kallmann: GnRH neurons never arrive')
    g.block(60, 470, 230, 52, 'AIS: testosterone receptor doesn’t work')
    g.lines(175, 230, wrap('Adrenal glands add mild androgens (adrenarche) on a separate timeline.', 220, 13.5), 13.5, NAVY)
    g.lines(175, 350, wrap('Early pulses: precocious puberty. Late pulses: delayed puberty.', 220, 13.5), 13.5, NAVY)
    alt = 'A vertical chain from hypothalamus (GnRH) to pituitary (LH, FSH) to gonads (sex steroids) to target tissues, with a dashed feedback arrow and red markers for Kallmann syndrome and androgen insensitivity.'
    g.save('hpg-axis', alt)
    reg('hpg-axis', title, alt)


# 13. Nondisjunction (original) ----------------------------------------------
def nondisjunction():
    title = 'Nondisjunction: how a cell ends up with an extra chromosome'
    w, h = 1000, 620
    g = Svg(w, h, title, 'Normal meiosis versus a separation error, following one chromosome pair', ORIGINAL)

    def chrom(x, y, c):
        g.raw(f"<rect x='{x}' y='{y}' width='12' height='44' rx='6' fill='{c}'/>")

    def cell(x, y, cs, label, r=48):
        g.raw(f"<circle cx='{x}' cy='{y}' r='{r}' fill='#f8fafb' stroke='{GRAY}' stroke-width='1.6'/>")
        n = len(cs)
        for i, c in enumerate(cs):
            chrom(x - n * 9 + i * 18 + 3, y - 22, c)
        if label:
            g.text(x + r + 8, y + 5, label, 12.5, NAVY, 600, 'start')
    for col, (x0, head, gam, err) in enumerate([(70, 'Normal', [[TEAL], [TEAL], [CORAL], [CORAL]], False),
                                                (540, 'Nondisjunction in meiosis I', [[TEAL, CORAL], [TEAL, CORAL], [], []], True)]):
        g.text(x0 + 190, 110, head, 17, CORAL if err else TEAL, 800)
        cell(x0 + 190, 175, [TEAL, CORAL], 'one pair', 52)
        g.arrow(x0 + 160, 235, x0 + 100, 280); g.arrow(x0 + 220, 235, x0 + 280, 280)
        if err:
            cell(x0 + 90, 320, [TEAL, CORAL], ''); cell(x0 + 290, 320, [], ''); g.text(x0 + 90, 260, 'both copies', 12.5, CORAL, 700); g.text(x0 + 290, 260, 'none', 12.5, CORAL, 700)
        else:
            cell(x0 + 90, 320, [TEAL], ''); cell(x0 + 290, 320, [CORAL], '')
        for i, cs in enumerate(gam):
            gx = x0 + 25 + i * 110
            g.arrow((x0 + 90 if i < 2 else x0 + 290), 370, gx + 20, 405)
            cell(gx + 20, 440, cs, '', 32)
    g.text(500, 500, 'Bottom row: eggs or sperm', 13, GRAY, 600)
    g.lines(500, 535, wrap('A gamete with two copies plus a normal partner gamete gives three copies (trisomy), as in Down syndrome (trisomy 21). Risk rises with maternal age.', 860, 14), 14, NAVY, 500)
    alt = 'Side-by-side meiosis diagrams: in normal meiosis each gamete gets one chromosome of a pair; in nondisjunction both copies go to one cell, producing gametes with two copies or none.'
    g.save('nondisjunction', alt)
    reg('nondisjunction', title, alt)


# 14. Skin layers and burn depth (original) ----------------------------------
def skin():
    title = 'Skin layers and burn depth'
    w, h = 1000, 560
    g = Svg(w, h, title, 'How deep the heat goes decides how a burn looks, feels and heals', ORIGINAL)
    x0, x1 = 60, 620
    layers = [('Epidermis', 110, 60, '#f7d9c4'), ('Dermis', 170, 150, '#f0b9a0'), ('Subcutaneous fat', 320, 110, '#fbe9b7')]
    for name, y, hh, c in layers:
        g.raw(f"<rect x='{x0}' y='{y}' width='{x1 - x0}' height='{hh}' fill='{c}'/>")
        g.text(x0 + 12, y + 24, name, 14, NAVY, 700, 'start')
    for xx in (220, 380, 520):
        g.path(f"M{xx} 200 q 8 30 0 60 q -8 30 0 60", CORAL, 2)  # vessels
    g.raw(f"<circle cx='300' cy='260' r='10' fill='{PLUM}'/>"); g.text(316, 265, 'nerve endings', 12, PLUM, 600, 'start')
    g.raw(f"<rect x='450' y='170' width='10' height='120' fill='#8a5a44'/>"); g.text(466, 240, 'hair follicle', 12, NAVY, 500, 'start')
    bars = [('Superficial', 110, 60, 'Red, painful, no blisters (sunburn)'),
            ('Partial thickness', 110, 140, 'Blisters, moist, very painful'),
            ('Full thickness', 110, 260, 'White or leathery, numb (nerves destroyed)')]
    for i, (lab, y, hh, desc) in enumerate(bars):
        bx = 660 + i * 34
        g.raw(f"<rect x='{bx}' y='{y}' width='22' height='{hh}' rx='6' fill='{[GOLD, CORAL, NAVY][i]}'/>")
    yy = 130
    for i, (lab, y, hh, desc) in enumerate(bars):
        g.raw(f"<rect x='770' y='{yy - 16}' width='14' height='14' rx='3' fill='{[GOLD, CORAL, NAVY][i]}'/>")
        g.text(792, yy - 4, lab, 14.5, NAVY, 700, 'start')
        g.lines(792, yy + 16, wrap(desc, 180, 13), 13, GRAY, 400, 'start')
        yy += 90
    g.lines(340, 470, wrap('First aid: cool with running water for 20 minutes, never ice or butter. Children with partial-thickness burns over 10% of the body need IV fluids and a burn center.', 600, 13.5), 13.5, NAVY, 500)
    alt = 'A cross-section of skin showing epidermis, dermis and subcutaneous fat with vessels, nerves and a hair follicle, beside bars showing how deep superficial, partial-thickness and full-thickness burns reach.'
    g.save('skin-layers-burns', alt)
    reg('skin-layers-burns', title, alt)


# 15. Gonadal veins (original) -----------------------------------------------
def gonadal_veins():
    title = 'Why varicoceles are usually on the left'
    w, h = 900, 580
    g = Svg(w, h, title, 'The two testicular veins drain into different, differently angled veins', ORIGINAL)
    g.raw(f"<rect x='420' y='100' width='44' height='400' rx='18' fill='{TINT[NAVY]}' stroke='{NAVY}' stroke-width='2'/>")
    g.lines(442, 250, ['IVC'], 15, NAVY, 800)
    g.raw(f"<ellipse cx='640' cy='170' rx='60' ry='40' fill='{TINT[CORAL]}' stroke='{CORAL}' stroke-width='2'/>"); g.text(640, 175, 'left kidney', 13, NAVY, 700)
    g.raw(f"<ellipse cx='250' cy='190' rx='60' ry='40' fill='{TINT[TEAL]}' stroke='{TEAL}' stroke-width='2'/>"); g.text(250, 195, 'right kidney', 13, NAVY, 700)
    g.path('M580 170 L464 170', CORAL, 5); g.text(522, 160, 'left renal vein', 12.5, CORAL, 700)
    g.path('M600 470 L600 190', CORAL, 4)
    g.path('M330 470 C 330 420, 400 400, 420 380', TEAL, 4)
    g.raw(f"<circle cx='600' cy='490' r='22' fill='{TINT[CORAL]}' stroke='{CORAL}' stroke-width='2'/>")
    g.raw(f"<circle cx='330' cy='490' r='22' fill='{TINT[TEAL]}' stroke='{TEAL}' stroke-width='2'/>")
    g.text(600, 530, 'left testis', 13, NAVY, 600); g.text(330, 530, 'right testis', 13, NAVY, 600)
    g.lines(160, 330, wrap('Right vein joins the IVC at a gentle angle: lower pressure.', 160, 13.5), 13.5, TEAL, 600)
    g.lines(760, 300, wrap('Left vein is longer and joins the left renal vein at a right angle: higher pressure, so blood pools when valves are weak.', 190, 13.5), 13.5, CORAL, 600)
    alt = 'Diagram of the inferior vena cava and kidneys showing the right testicular vein joining the IVC at a gentle angle and the longer left testicular vein entering the left renal vein at a right angle.'
    g.save('gonadal-veins', alt)
    reg('gonadal-veins', title, alt)


if __name__ == '__main__':
    for f in (toxidromes, action_potential, atlas_chains, bilirubin, urea, fuel_map, coag, hpg, nondisjunction, skin, gonadal_veins):
        f()
    print(len(DIAGRAMS), 'diagrams written to', OUT)
