import { makeCase } from './kit';

// Kidney cases, part A: glomeruli, newborn urinary tract, reflux and stones. Values are illustrative teaching values.

const KU = 'Kidneys & Urinary Tract';

export const PSGN = makeCase({
  code: 'CASE-233', slug: 'psgn', room: 'childrens-clinic',
  title: 'Cola-Colored Urine After Strep', summary: 'Two weeks after a sore throat, seven-year-old Dominic has puffy eyes, cola-colored urine and high blood pressure. His immune system’s fight against strep caught his kidneys in the crossfire.',
  specialty: 'Pediatric Nephrology', system: KU, minutes: [15, 25],
  patient: { name: 'Dominic Ferraro', age: 7, concern: 'Puffy eyes and dark urine', interests: ['Baseball cards', 'Minecraft'] },
  art: 'a 7-year-old Italian American boy with puffy eyelids sitting in a children’s clinic, a clear cup of cola-colored urine on the counter, a nephrologist checking his blood pressure, his mother beside him',
  opening: {
    scene: 'Dominic had a sore throat with fever two weeks ago that got better without antibiotics. This morning his eyelids were puffy, and his urine looks like cola. He’s peeing less and has a mild headache.',
    dialogue: 'His pee looks like soda. And his face is so puffy.',
    narrator: 'Dark urine and swelling weeks after a strep infection point to inflamed kidney filters.',
    narratorRole: 'Pediatric nephrologist',
    speaker: 'Dominic’s mother',
  },
  history: {
    min: 3, speaker: 'Dominic’s mother',
    q: [
      ['Has he been sick recently?', 'Sore throat two weeks ago.', 'Latent period of 1 to 3 weeks after strep throat.'],
      ['How much is he peeing?', 'Less than usual.', 'Oliguria.'],
      ['Any headache or vision changes?', 'A mild headache.', 'Hypertension.'],
      ['Any skin infections lately?', 'No.', 'Impetigo can also trigger it, 3 to 6 weeks later.'],
      ['Any joint pain or rash?', 'No.', 'Helps exclude lupus or HSP.'],
    ],
  },
  exam: {
    text: 'The nephrologist examines Dominic.',
    f: [['Blood pressure', '138/92', 'high'], ['Eyelids and ankles', 'Puffy', 'abnormal'], ['Lungs', 'Clear', 'normal'], ['Throat', 'Normal now', 'normal'], ['Skin', 'No rash', 'normal']],
    junior: ['Why is his urine dark like cola?', [
      ['Red blood cells are leaking through inflamed kidney filters', 'Right. The filters are damaged.', true],
      ['He drank soda', 'Not the reason.'],
      ['He’s dehydrated', 'Dehydration darkens urine yellow, not cola-brown.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Post-streptococcal glomerulonephritis (nephritic syndrome): hematuria, edema, hypertension, low C3', 'Correct.', true],
      ['Nephrotic syndrome', 'Heavy proteinuria and low albumin, usually no hematuria or hypertension.'],
      ['IgA nephropathy', 'Hematuria within days of infection.'],
    ]],
  },
  model: {
    junior: {
      layers: [['strep', 'Strep bacteria infected his throat', 'Two weeks ago.'], ['immune', 'His immune system made antibody-germ clumps', 'Immune complexes.'], ['filters', 'Clumps got stuck in kidney filters', 'Inflamed glomeruli.'], ['signs', 'Blood leaks out, salt and water stay in', 'Dark urine, swelling, high BP.']],
      clues: [['throat', 'Sore throat 2 weeks ago', 'strep', 'Trigger.'], ['aso', 'High strep antibodies', 'immune', 'Proof of strep.'], ['c3', 'Low C3', 'filters', 'Complement used up.'], ['cola', 'Cola urine', 'signs', 'Blood.'], ['bp', 'High blood pressure', 'signs', 'Fluid retained.']],
      wrap: 'Strep infected Dominic’s throat, and his immune system made antibody-germ clumps that got stuck in his kidney filters. The inflamed filters leak blood and hold on to salt and water.',
    },
    senior: {
      layers: [['ic', 'Immune complex deposition', 'Subepithelial humps.'], ['comp', 'Alternative pathway complement activation', 'Low C3, normal C4.'], ['gfr', 'Reduced GFR', 'Sodium and water retention.'], ['course', 'Self-limited', 'C3 normalizes by 8 weeks.']],
      clues: [['ua', 'RBC casts', 'ic', 'Glomerular origin.'], ['c3l', 'C3 low, C4 normal', 'comp', 'Pattern.'], ['cr', 'Creatinine 0.9', 'gfr', 'Mild AKI.'], ['bpl', 'Hypertension', 'gfr', 'Volume.'], ['dnase', 'Anti-DNase B high', 'comp', 'Recent strep.']],
      wrap: 'Your model predicts recovery over weeks with salt and fluid restriction and diuretics; C3 should normalize by 8 weeks, or reconsider the diagnosis.',
    },
  },
  ddx: {
    junior: { options: [
      ['psgn', 'Kidney inflammation after strep', 'leading', 'Sore throat 2 weeks ago, dark urine.'],
      ['nephrotic', 'Nephrotic syndrome', 'possible', 'Swelling but usually no blood in urine.'],
      ['uti', 'Urine infection', 'unlikely', 'No fever or burning.'],
    ] },
    senior: { options: [
      ['psgn', 'PSGN', 'leading', 'Classic.'],
      ['igan', 'IgA nephropathy', 'possible', 'Synpharyngitic timing.'],
      ['mpgn', 'C3 glomerulopathy / MPGN', 'possible', 'Persistently low C3.'],
      ['lupus', 'Lupus nephritis', 'possible', 'Low C3 and C4.'],
      ['hsp', 'IgA vasculitis nephritis', 'possible', 'Rash, joints.'],
    ] },
  },
  labs: { r: [
    ['Urinalysis', 'Large blood, 2+ protein, red cell casts', '', 'negative', 'abnormal'],
    ['Creatinine', '0.9', 'mg/dL', '0.3–0.7', 'high'],
    ['C3', '28', 'mg/dL', '90–180', 'low'],
    ['C4', 'Normal', '', 'normal', 'normal'],
    ['ASO and anti-DNase B', 'High', '', 'normal', 'high'],
    ['Albumin', '3.6', 'g/dL', '3.5–5', 'normal'],
  ] },
  decision: {
    junior: ['What helps Dominic recover?', [
      ['Less salt and fluid, medicine to lower blood pressure and remove extra fluid, and rechecks', 'Exactly. Most kids fully recover.', true],
      ['Lots of extra water', 'He’s holding too much already.'],
      ['Steroids', 'Not needed.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Salt and fluid restriction, loop diuretic, antihypertensive if needed, monitor creatinine and potassium, recheck C3 at 8 weeks; treat active strep only if present; biopsy if atypical', 'Correct.', true],
      ['High-dose steroids', 'Not indicated.'],
      ['Long-term penicillin prophylaxis', 'Not indicated (unlike rheumatic fever).'],
    ]],
    wrap: 'Dominic’s swelling fades within a week on a diuretic and low-salt diet. His C3 is normal by 6 weeks.',
  },
  debrief: {
    science: 'Antibodies against strep form clumps with strep proteins that lodge in kidney filters. Complement gets activated and used up. The inflamed filters leak blood and filter less, so salt and water are kept.',
    pearl: 'Cola urine, puffy eyes and high blood pressure 1 to 3 weeks after strep throat: PSGN. Low C3 that normalizes by 8 weeks.',
    uncertainty: 'Adults and children in low-resource settings can have worse outcomes; reasons are studied.',
    human: 'Dominic’s mom worried she should have taken him in for the sore throat. The team explained that treating strep doesn’t reliably prevent PSGN.',
    closing: 'The immune system can help and harm at the same time.',
  },
  founder: 'Teaching point: nephron and glomerulus, nephritic vs nephrotic (future SVG table, original). Pairs with Samuel (rheumatic fever) for post-strep conference.',
});

export const ALPORT = makeCase({
  code: 'CASE-234', slug: 'alport', room: 'childrens-clinic',
  title: 'Blood in Urine and a Hearing Test', summary: 'Ten-year-old Caspian has had blood in his urine on every test since he was small. Now his school hearing screen is abnormal. His uncle needed a kidney transplant at 30.',
  specialty: 'Pediatric Nephrology', system: KU, minutes: [15, 25],
  patient: { name: 'Caspian Moreland', age: 10, concern: 'Blood in urine and hearing loss', interests: ['Robotics club', 'Drums'] },
  art: 'a 10-year-old white boy wearing headphones in a children’s clinic, an audiogram printout with a dip at high frequencies, a family tree drawn on a whiteboard by a nephrologist, his mother beside him',
  opening: {
    scene: 'Caspian’s urine has shown microscopic blood since he was 4. He feels fine. His school hearing screen just found high-pitch hearing loss. His mother’s brother had kidney failure and a transplant at 30.',
    dialogue: 'Everyone said the blood in his urine was nothing to worry about.',
    narrator: 'Blood in the urine, hearing loss and a family history of kidney failure in men point to a collagen problem.',
    narratorRole: 'Pediatric nephrologist',
    speaker: 'Caspian’s mother',
  },
  history: {
    min: 3, speaker: 'Caspian’s mother',
    q: [
      ['How long has blood been in his urine?', 'Since age 4.', 'Persistent.'],
      ['Who in the family has kidney disease?', 'My brother; my grandfather on dialysis.', 'X-linked pattern.'],
      ['Any hearing problems in the family?', 'My brother wears hearing aids.', 'Sensorineural loss.'],
      ['Any eye problems?', 'Not that we know.', 'Lens changes can occur.'],
      ['Any swelling or high blood pressure?', 'No.', 'Early stage.'],
    ],
  },
  exam: {
    text: 'The nephrologist examines Caspian.',
    f: [['Blood pressure', '112/72', 'normal'], ['Swelling', 'None', 'normal'], ['Hearing', 'High-frequency loss both ears', 'abnormal'], ['Eyes (slit lamp)', 'Mild lens bulge (anterior lenticonus)', 'abnormal']],
    junior: ['Why might hearing and kidneys be affected together?', [
      ['Both the kidney filters and the inner ear use the same type of collagen', 'Right. One protein, two organs.', true],
      ['Loud drumming', 'Not the reason here.'],
      ['Coincidence', 'They’re linked.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['X-linked Alport syndrome (COL4A5): persistent hematuria, sensorineural hearing loss, ocular findings, affected maternal relatives', 'Correct.', true],
      ['Thin basement membrane nephropathy', 'Benign familial hematuria without hearing loss.'],
      ['IgA nephropathy', 'No hearing loss.'],
    ]],
  },
  model: {
    junior: {
      layers: [['collagen', 'Type IV collagen builds filter walls', 'A strong mesh.'], ['gene', 'His collagen gene is changed', 'On the X chromosome.'], ['weak', 'Kidney filters are weak and split', 'Blood leaks.'], ['ear', 'Inner ear and eye lens also use it', 'Hearing loss.']],
      clues: [['blood', 'Blood in urine since age 4', 'weak', 'Weak filters.'], ['uncle', 'Uncle’s kidney failure', 'gene', 'Through mom.'], ['hearing', 'High-pitch hearing loss', 'ear', 'Inner ear.'], ['eye', 'Lens bulge', 'ear', 'Eye collagen.'], ['genetest', 'COL4A5 variant', 'collagen', 'Confirms.']],
      wrap: 'Caspian’s collagen gene on the X chromosome is changed, so the mesh in his kidney filters is weak and leaks blood. His inner ear and eye lens use the same collagen.',
    },
    senior: {
      layers: [['col4a5', 'COL4A5 variant (X-linked)', 'α3α4α5 network fails.'], ['gbm', 'Glomerular basement membrane splitting', 'Basket-weave on EM.'], ['progress', 'Progressive proteinuria and CKD', 'Males reach ESKD often by early adulthood.'], ['extra', 'Cochlea and lens', 'Same collagen network.']],
      clues: [['heme', 'Persistent microscopic hematuria', 'gbm', 'Early sign.'], ['uacr', 'Albumin/creatinine 120 mg/g', 'progress', 'Proteinuria starting.'], ['audio', 'Bilateral SNHL', 'extra', 'Cochlea.'], ['lenticonus', 'Anterior lenticonus', 'extra', 'Pathognomonic.'], ['fam', 'Maternal uncle ESKD', 'col4a5', 'X-linked.']],
      wrap: 'Your model predicts that starting an ACE inhibitor once albuminuria appears slows progression; transplant later is very successful.',
    },
  },
  ddx: {
    junior: { options: [
      ['alport', 'Alport syndrome (collagen problem)', 'leading', 'Blood in urine, hearing loss, uncle’s kidneys.'],
      ['tbm', 'Harmless thin filter walls', 'possible', 'No hearing loss in that.'],
      ['iga', 'IgA kidney disease', 'possible', 'Blood with colds, no hearing loss.'],
    ] },
    senior: { options: [
      ['xlas', 'X-linked Alport syndrome', 'leading', 'Classic.'],
      ['tbmn', 'Thin basement membrane nephropathy', 'possible', 'Heterozygous COL4A3/4.'],
      ['igan', 'IgA nephropathy', 'possible', 'Episodic gross hematuria.'],
      ['ar', 'Autosomal recessive Alport', 'possible', 'Females equally severe.'],
    ] },
  },
  labs: { r: [
    ['Urinalysis', 'Microscopic blood, trace protein', '', 'negative', 'abnormal'],
    ['Urine albumin/creatinine ratio', '120', 'mg/g', '<30', 'high'],
    ['Creatinine', '0.6', 'mg/dL', '0.3–0.7', 'normal'],
    ['Audiogram', 'Bilateral high-frequency sensorineural loss', '', '—', 'abnormal'],
    ['Genetic panel', 'COL4A5 pathogenic variant', '', '—', 'abnormal'],
  ] },
  decision: {
    junior: ['What helps Caspian protect his kidneys?', [
      ['A daily blood pressure medicine that protects the filters, hearing support, and regular checkups', 'Exactly. Starting early helps.', true],
      ['Nothing; he feels fine', 'Early treatment slows damage.'],
      ['Stop playing drums', 'Hearing protection is good, but not the main treatment.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['ACE inhibitor at onset of albuminuria, BP control, hearing aids and noise protection, genetic counseling and testing of mother and siblings (female carriers can be affected), plan for future transplant', 'Correct.', true],
      ['Kidney biopsy before genetic testing', 'Genetic testing is now first-line.'],
      ['Steroids', 'Not helpful.'],
    ]],
    wrap: 'Caspian starts an ACE inhibitor and gets hearing aids. His mom is tested and found to be a carrier, so she starts monitoring too.',
  },
  debrief: {
    science: 'Type IV collagen forms a mesh in kidney filter walls, the inner ear and the eye lens. In Alport syndrome, the mesh is weak, so filters split and leak, and hearing and vision structures are affected.',
    pearl: 'Persistent blood in the urine plus hearing loss or family kidney failure: think Alport. Female carriers can also develop kidney disease.',
    uncertainty: 'New medicines are being tested to slow progression further.',
    human: 'Caspian’s family had been told for years not to worry. A school hearing screen changed that.',
    closing: 'Family history can be the most important test.',
  },
  founder: 'Teaching point: basement membranes, X-linked inheritance in females. Pairs with Dominic (PSGN) for a hematuria conference.',
});

export const PUV = makeCase({
  code: 'CASE-235', slug: 'puv', room: 'newborn-nursery', emergency: true,
  title: 'Big Kidneys Before Birth', summary: 'Ultrasound before birth showed baby Teo’s kidneys swollen with urine and low amniotic fluid. After birth, he dribbles urine and his bladder is huge. A tiny valve is blocking the outflow.',
  specialty: 'Neonatology and Pediatric Urology', system: 'Newborn', minutes: [15, 25],
  patient: { name: 'Baby Teo Morales', age: '1 day', concern: 'Swollen kidneys on prenatal ultrasound, weak urine stream', interests: [] },
  art: 'a newborn Latino baby boy in a newborn nursery bassinet with a thin urinary catheter, an ultrasound image of swollen kidneys and a large bladder on screen, a urologist explaining to his parents',
  opening: {
    scene: 'At 24 weeks, ultrasound showed both of Teo’s kidneys swollen, a thick-walled bladder and low amniotic fluid. Today, at one day old, he dribbles urine instead of a strong stream. He breathes comfortably.',
    dialogue: 'They said his kidneys were filled with water. What does that mean?',
    narrator: 'In boys, a small flap of tissue in the urethra can block urine. Before birth, urine is amniotic fluid, so blockage affects the lungs too.',
    narratorRole: 'Pediatric urologist',
    speaker: 'Teo’s father',
  },
  history: {
    min: 3, speaker: 'Teo’s father',
    q: [
      ['What did prenatal ultrasound show?', 'Swollen kidneys, a big bladder and low fluid.', 'Bladder outlet obstruction.'],
      ['How does he pee?', 'Dribbles, never a strong stream.', 'Obstruction.'],
      ['How is his breathing?', 'Fine.', 'Low fluid can cause small lungs; good sign.'],
      ['Is he feeding?', 'Yes.', 'Stable.'],
      ['Any family history?', 'No.', 'Usually sporadic.'],
    ],
  },
  exam: {
    text: 'The team examines Teo.',
    f: [['Lower belly', 'Firm, enlarged bladder', 'abnormal'], ['Flanks', 'Kidneys palpable', 'abnormal'], ['Urine stream', 'Weak dribble', 'abnormal'], ['Breathing', 'Normal', 'normal'], ['Face', 'Normal', 'normal']],
    junior: ['Why does low amniotic fluid matter for lungs?', [
      ['Before birth, amniotic fluid is mostly baby urine and helps lungs grow', 'Right. Less urine, less fluid, smaller lungs.', true],
      ['It doesn’t matter', 'It does.'],
      ['Babies breathe air before birth', 'They don’t.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Posterior urethral valves with bilateral hydroureteronephrosis; place a catheter and confirm with VCUG', 'Correct.', true],
      ['Ureteropelvic junction obstruction', 'Usually one side, normal bladder.'],
      ['Prune belly syndrome', 'Abdominal wall muscle deficiency.'],
    ]],
  },
  model: {
    junior: {
      layers: [['valve', 'An extra flap blocks the urethra', 'Only in boys.'], ['back', 'Urine backs up into the bladder and kidneys', 'Swelling.'], ['kidney', 'Pressure can harm developing kidneys', 'Lifelong risk.'], ['lungs', 'Less amniotic fluid means smaller lungs', 'Breathing risk.']],
      clues: [['us', 'Swollen kidneys before birth', 'back', 'Backup.'], ['bladder', 'Big thick bladder', 'back', 'Pushing against block.'], ['dribble', 'Dribbling urine', 'valve', 'Blockage.'], ['oligo', 'Low fluid', 'lungs', 'Lung risk.'], ['vcug', 'Narrowing on dye study', 'valve', 'Confirms.']],
      wrap: 'An extra flap of tissue blocks Teo’s urethra. Urine backed up into his bladder and kidneys before birth, which can harm the kidneys, and less amniotic fluid can mean smaller lungs.',
    },
    senior: {
      layers: [['puv', 'Posterior urethral valves', 'Obstructing membrane.'], ['valve_bladder', 'Valve bladder', 'Thick, poorly compliant.'], ['dysplasia', 'Renal dysplasia', 'From in-utero obstruction.'], ['pulm', 'Pulmonary hypoplasia risk', 'Oligohydramnios.']],
      clues: [['vcugl', 'Dilated posterior urethra (keyhole)', 'puv', 'Diagnostic.'], ['cr', 'Creatinine nadir predicts long-term function', 'dysplasia', 'Prognosis.'], ['wall', 'Thick trabeculated bladder', 'valve_bladder', 'Dysfunction.'], ['reflux', 'Bilateral reflux', 'dysplasia', 'Secondary VUR.'], ['resp', 'Normal breathing', 'pulm', 'Favorable.']],
      wrap: 'Your model predicts relief with catheter drainage then endoscopic valve ablation; kidney function and bladder care need lifelong follow-up, and some boys will need a transplant.',
    },
  },
  ddx: {
    junior: { options: [
      ['puv', 'Blocked urethra (posterior urethral valves)', 'leading', 'Big bladder, dribbling, both kidneys swollen.'],
      ['upj', 'Blockage where kidney meets tube', 'possible', 'Usually one kidney.'],
      ['vur', 'Urine flowing backward', 'possible', 'Can coexist.'],
    ] },
    senior: { options: [
      ['puv', 'Posterior urethral valves', 'leading', 'Classic.'],
      ['prune', 'Prune belly syndrome', 'possible', 'Abdominal wall.'],
      ['vur', 'High-grade bilateral VUR', 'possible', 'VCUG.'],
      ['neuro', 'Neurogenic bladder', 'possible', 'Spinal anomaly.'],
    ] },
  },
  labs: { r: [
    ['Kidney and bladder ultrasound', 'Both kidneys swollen, thick bladder wall', '', '—', 'abnormal'],
    ['VCUG', 'Dilated posterior urethra with abrupt narrowing; bilateral reflux', '', '—', 'abnormal'],
    ['Creatinine (day 3)', '1.1', 'mg/dL', 'falls toward 0.3 by 2 weeks', 'high'],
  ] },
  decision: {
    junior: ['What helps Teo?', [
      ['A thin tube to drain his bladder now, then a small procedure to cut the extra flap, and lifelong kidney checkups', 'Exactly.', true],
      ['Wait for him to outgrow it', 'Valves don’t go away.'],
      ['Only antibiotics', 'Doesn’t fix the blockage.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Bladder catheter drainage, monitor electrolytes and post-obstructive diuresis, antibiotic prophylaxis, endoscopic valve ablation, track creatinine nadir, long-term bladder management and nephrology follow-up', 'Correct.', true],
      ['Immediate kidney transplant', 'Not now.'],
      ['No catheter until surgery', 'Drain first.'],
    ]],
    wrap: 'Teo has his valves ablated at one week. His creatinine falls to 0.5, and his team plans careful lifelong kidney and bladder care.',
  },
  debrief: {
    science: 'Posterior urethral valves are flaps of tissue in a boy’s urethra that block urine. Before birth, back-pressure can damage developing kidneys, and less urine means less amniotic fluid for lung growth.',
    pearl: 'Boy with both kidneys swollen on prenatal ultrasound, big bladder and low fluid: think PUV. Drain the bladder early.',
    uncertainty: 'Fetal surgery to bypass the blockage hasn’t clearly improved kidney outcomes.',
    human: 'Teo’s parents had months of worry before birth. Meeting the urologist prenatally helped them prepare.',
    closing: 'Before birth, urine builds lungs.',
  },
  founder: 'Teaching point: urinary tract development, amniotic fluid physiology. Future SVG: urinary tract with obstruction sites (original).',
});

export const VUR = makeCase({
  code: 'CASE-236', slug: 'vur', room: 'childrens-clinic',
  title: 'The Third Kidney Infection', summary: 'Two-year-old Saskia has had her third kidney infection with high fever. Her urine is flowing backward from her bladder to her kidneys.',
  specialty: 'Pediatric Urology and Nephrology', system: KU, minutes: [15, 25],
  patient: { name: 'Saskia van den Berg', age: 2, concern: 'Third urinary tract infection with fever', interests: ['Duplo blocks', 'Animal sounds'] },
  art: 'a 2-year-old Dutch girl resting on her father’s lap in a children’s clinic, a simple diagram of a bladder with arrows going backward up the ureters, a pediatric urologist explaining',
  opening: {
    scene: 'Saskia has had three febrile urinary tract infections in a year, each with fever over 39 °C, vomiting and needing antibiotics. Her older brother had “reflux” as a baby.',
    dialogue: 'Every few months she gets a high fever and it’s her kidneys again.',
    narrator: 'Repeated kidney infections in a toddler suggest urine is going the wrong way.',
    narratorRole: 'Pediatric urologist',
    speaker: 'Saskia’s father',
  },
  history: {
    min: 3, speaker: 'Saskia’s father',
    q: [
      ['How many infections with fever?', 'Three in a year.', 'Recurrent febrile UTI.'],
      ['Has anyone in the family had reflux?', 'Her brother.', 'Familial.'],
      ['Is she constipated?', 'Sometimes.', 'Bowel and bladder dysfunction worsen UTIs.'],
      ['Was her prenatal ultrasound normal?', 'One kidney looked a bit swollen.', 'Possible reflux.'],
      ['Is she potty trained?', 'Not yet.', 'Age.'],
    ],
  },
  exam: {
    text: 'The urologist examines Saskia.',
    f: [['Temperature', 'Normal now', 'normal'], ['Blood pressure', 'Normal', 'normal'], ['Belly', 'Some stool felt', 'note'], ['Genitals', 'Normal', 'normal'], ['Back', 'Normal, no dimple', 'normal']],
    junior: ['How does backward-flowing urine cause kidney infections?', [
      ['Bacteria in the bladder ride the backward flow up to the kidneys', 'Right. A one-way valve isn’t working.', true],
      ['Germs come from the blood', 'Not usually.'],
      ['It doesn’t', 'It does.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Recurrent febrile UTIs, likely due to vesicoureteral reflux; VCUG indicated, renal scarring risk', 'Correct.', true],
      ['Simple cystitis', 'Fever and vomiting suggest pyelonephritis.'],
      ['Posterior urethral valves', 'Occur in boys.'],
    ]],
  },
  model: {
    junior: {
      layers: [['valve', 'Ureters enter the bladder through a flap valve', 'Prevents backflow.'], ['short', 'Saskia’s tunnel is short', 'Valve leaks.'], ['backflow', 'Urine flows back up to kidneys', 'When she pees.'], ['infect', 'Germs reach the kidneys', 'Kidney infections and scarring.']],
      clues: [['three', 'Three kidney infections', 'infect', 'Recurrent.'], ['brother', 'Brother had reflux', 'short', 'Inherited.'], ['vcug', 'Dye flows up on VCUG', 'backflow', 'Proof.'], ['dmsa', 'Small scar on kidney scan', 'infect', 'Damage.'], ['poop', 'Constipation', 'infect', 'Adds risk.']],
      wrap: 'Saskia’s ureters enter her bladder through a short tunnel, so the one-way valve leaks. Urine and germs flow back up to her kidneys, causing infections and a small scar.',
    },
    senior: {
      layers: [['uvj', 'Short intramural ureteral tunnel', 'Incompetent UVJ.'], ['grade', 'VUR grading I to V', 'Severity.'], ['pyelo', 'Ascending pyelonephritis', 'Scarring risk.'], ['bbd', 'Bowel and bladder dysfunction', 'Modifiable risk.']],
      clues: [['g3', 'Grade III bilateral VUR', 'grade', 'Moderate.'], ['dmsal', 'DMSA: small upper-pole scar', 'pyelo', 'Damage.'], ['sib', 'Sibling with VUR', 'uvj', 'Genetic.'], ['const', 'Constipation', 'bbd', 'Treat.'], ['female', 'Girl with recurrent fUTI', 'pyelo', 'Pattern.']],
      wrap: 'Your model predicts fewer infections with antibiotic prophylaxis and constipation treatment; many cases improve with growth, and surgery is for breakthrough infections.',
    },
  },
  ddx: {
    junior: { options: [
      ['vur', 'Urine flowing backward (reflux)', 'leading', 'Repeated kidney infections, brother had it.'],
      ['constipation', 'Constipation adding to infections', 'possible', 'Often part of it.'],
      ['blockage', 'Urine blockage', 'possible', 'Ultrasound checks.'],
    ] },
    senior: { options: [
      ['vur', 'Primary VUR', 'leading', 'Classic.'],
      ['bbd', 'Bowel-bladder dysfunction alone', 'possible', 'Contributes.'],
      ['dup', 'Duplicated collecting system', 'possible', 'Ultrasound.'],
      ['upj', 'UPJ obstruction', 'possible', 'Hydronephrosis without reflux.'],
    ] },
  },
  labs: { r: [
    ['Kidney ultrasound', 'Mild swelling of both collecting systems', '', '—', 'abnormal'],
    ['VCUG', 'Grade III reflux on both sides', '', 'no reflux', 'abnormal'],
    ['DMSA scan', 'Small scar at top of left kidney', '', 'no scars', 'abnormal'],
    ['Last urine culture', 'E. coli', '', '—', 'abnormal'],
  ] },
  decision: {
    junior: ['What helps Saskia avoid more kidney infections?', [
      ['A daily low-dose antibiotic, treating constipation and checking her urine fast when she has a fever', 'Exactly. Many kids outgrow reflux.', true],
      ['Drink cranberry juice only', 'Not enough.'],
      ['Immediate surgery', 'Not first-line.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Continuous antibiotic prophylaxis (per RIVUR-style evidence for reducing recurrences), treat constipation, prompt urinalysis and culture for fevers, BP monitoring, repeat imaging; endoscopic injection or reimplantation for breakthrough infections', 'Correct.', true],
      ['No follow-up', 'Scarring risk.'],
      ['Surgery for all grade III', 'Individualized.'],
    ]],
    wrap: 'Saskia starts nightly prophylaxis and a stool softener. She goes a full year without a kidney infection.',
  },
  debrief: {
    science: 'Ureters tunnel through the bladder wall at an angle, so when the bladder squeezes, the tunnel closes like a flap valve. If the tunnel is short, urine flows back up, carrying bacteria to the kidneys.',
    pearl: 'Recurrent febrile UTIs or a first febrile UTI with abnormal ultrasound: VCUG. Treat constipation; it worsens UTIs.',
    uncertainty: 'Which children benefit most from prophylaxis or surgery remains debated.',
    human: 'Saskia’s parents dreaded every fever. A clear plan helped them act fast.',
    closing: 'One-way valves matter.',
  },
  founder: 'Teaching point: urinary tract anatomy and valves. Pairs with Teo (PUV).',
});

export const KIDNEY_STONE = makeCase({
  code: 'CASE-237', slug: 'kidney-stone', room: 'emergency-department', emergency: true,
  title: 'Pain That Comes in Waves', summary: 'Fifteen-year-old Brielle has sudden, severe side pain that comes in waves and moves toward her groin. She can’t sit still. She drinks almost no water and lots of soda.',
  specialty: 'Pediatric Emergency Medicine and Urology', system: KU, minutes: [15, 20],
  patient: { name: 'Brielle Thompson', age: 15, concern: 'Sudden severe side pain and vomiting', interests: ['Cheerleading', 'TikTok dances'] },
  art: 'a 15-year-old Black teen girl pacing in pain in an emergency department holding her left side, a bedside ultrasound image showing a swollen kidney, a soda can on the counter, a nurse with an IV',
  opening: {
    scene: 'Brielle woke at 5 a.m. with stabbing left side pain that comes in waves and spreads toward her groin. She’s vomited twice and can’t get comfortable. She drinks about 2 sodas and almost no water a day and eats a lot of salty snacks.',
    dialogue: 'I can’t sit still. It’s the worst pain I’ve ever had.',
    narrator: 'Colicky flank pain moving to the groin, with restlessness, suggests a stone moving down the ureter.',
    narratorRole: 'Pediatric emergency physician',
  },
  history: {
    min: 3,
    q: [
      ['Where does the pain go?', 'From my side toward my groin.', 'Ureteral stone path.'],
      ['How much water do you drink?', 'Almost none. Mostly soda.', 'Low urine volume.'],
      ['Any blood in your urine?', 'It looked pink.', 'Hematuria.'],
      ['Any fever?', 'No.', 'Infected obstructed kidney is an emergency.'],
      ['Could you be pregnant? When was your last period?', 'Two weeks ago; no.', 'Rule out pregnancy-related causes.'],
      ['Anyone in the family with stones?', 'My dad.', 'Family history.'],
    ],
  },
  exam: {
    text: 'The emergency physician examines Brielle.',
    f: [['Behavior', 'Restless, can’t lie still', 'abnormal'], ['Left back', 'Tender when tapped', 'abnormal'], ['Belly', 'Soft', 'normal'], ['Temperature', '37.1 °C', 'normal'], ['Heart rate', '112', 'high']],
    junior: ['Why does a stone hurt in waves?', [
      ['The tube squeezes in waves to push it down, and each squeeze hurts', 'Right. That’s colic.', true],
      ['The stone has sharp edges only', 'Contributes but not the wave pattern.'],
      ['It’s gas', 'No.'],
    ]],
    senior: ['What imaging is best first?', [
      ['Renal and bladder ultrasound (avoid CT radiation in children when possible)', 'Correct.', true],
      ['CT for every child', 'Reserve for unclear cases.'],
      ['No imaging needed', 'Imaging guides care.'],
    ]],
  },
  model: {
    junior: {
      layers: [['concentrated', 'Little water makes urine very concentrated', 'Crystals form.'], ['stone', 'Crystals stick together into a stone', 'Calcium oxalate.'], ['move', 'The stone moves down the ureter', 'Tight tube.'], ['pain', 'The ureter squeezes and backs up', 'Wave pain, swollen kidney.']],
      clues: [['soda', 'Soda, no water', 'concentrated', 'Concentrated urine.'], ['salt', 'Salty snacks', 'concentrated', 'More calcium in urine.'], ['pink', 'Pink urine', 'move', 'Scraping.'], ['waves', 'Pain in waves', 'pain', 'Colic.'], ['us', 'Swollen kidney on ultrasound', 'pain', 'Backup.']],
      wrap: 'Brielle drinks little water and eats salty foods, so her urine is concentrated and crystals formed a stone. As it moves down her ureter, the tube squeezes in waves and urine backs up.',
    },
    senior: {
      layers: [['super', 'Urinary supersaturation', 'Low volume, high sodium, high oxalate.'], ['caox', 'Calcium oxalate stone', 'Most common.'], ['obstr', 'Ureteral obstruction', 'Hydronephrosis.'], ['metab', 'Metabolic risk factors', 'Hypercalciuria, low citrate.']],
      clues: [['usl', 'Moderate hydronephrosis, 4 mm stone at UVJ', 'obstr', 'Imaging.'], ['ua', 'Hematuria, no infection', 'obstr', 'Stone.'], ['size', '4 mm', 'obstr', 'Likely to pass.'], ['diet', 'Low fluid, high sodium', 'super', 'Risk.'], ['h24', '24-h urine later: high calcium, low citrate', 'metab', 'Workup.']],
      wrap: 'Your model predicts the stone will pass with pain control, fluids and an alpha-blocker; a 24-hour urine study will guide prevention.',
    },
  },
  ddx: {
    junior: { options: [
      ['stone', 'Kidney stone', 'leading', 'Wave pain side to groin, pink urine.'],
      ['app', 'Appendicitis', 'possible', 'Usually right side, steady.'],
      ['ovary', 'Twisted ovary', 'cantmiss', 'Sudden pain in girls; ultrasound checks.'],
    ] },
    senior: { options: [
      ['ns', 'Nephrolithiasis with obstruction', 'leading', 'Classic.'],
      ['torsion', 'Ovarian torsion', 'cantmiss', 'Pelvic ultrasound.'],
      ['pyelo', 'Pyelonephritis', 'possible', 'Fever.'],
      ['ectopic', 'Ectopic pregnancy', 'cantmiss', 'Pregnancy test.'],
      ['app', 'Appendicitis', 'possible', 'Exam.'],
    ] },
  },
  labs: { r: [
    ['Urinalysis', 'Blood present; no white cells or nitrite', '', 'negative', 'abnormal'],
    ['Pregnancy test', 'Negative', '', 'negative', 'normal'],
    ['Creatinine', '0.7', 'mg/dL', '0.5–1.0', 'normal'],
    ['Renal ultrasound', 'Left hydronephrosis, 4 mm stone near bladder', '', '—', 'abnormal'],
    ['Pelvic ultrasound', 'Normal ovaries with flow', '', '—', 'normal'],
  ] },
  decision: {
    junior: ['What helps Brielle now and later?', [
      ['Pain medicine, fluids, a medicine to relax the tube, and drinking lots more water (less soda and salt) to prevent new stones', 'Exactly.', true],
      ['Surgery right away', 'Small stones usually pass.'],
      ['Stop eating calcium', 'Normal calcium intake actually helps.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['NSAID analgesia (ketorolac) plus antiemetic, tamsulosin for medical expulsive therapy, strain urine, urology follow-up; urgent decompression if fever with obstruction; later metabolic workup and prevention (fluids, low sodium, normal calcium)', 'Correct.', true],
      ['Restrict dietary calcium', 'Raises oxalate absorption and stone risk.'],
      ['CT before every visit', 'Avoid radiation.'],
    ]],
    wrap: 'Brielle passes the stone two days later and saves it. Her 24-hour urine shows high calcium and low citrate; she swaps soda for water and lemon.',
  },
  debrief: {
    science: 'When urine is concentrated or contains lots of calcium and oxalate, crystals form and grow into stones. A stone moving down the narrow ureter blocks urine and triggers painful waves of squeezing.',
    pearl: 'Colicky flank pain to the groin with blood in urine: think stone. Use ultrasound in children. Fever plus obstruction is an emergency.',
    uncertainty: 'Kidney stones in children are rising, possibly due to diet and fluid habits.',
    human: 'Brielle was worried she’d miss competition. Her coach added water breaks for the whole squad.',
    closing: 'Water is prevention.',
  },
  founder: 'Teaching point: solubility and supersaturation (chemistry tie-in for Senior Unit 7). Pairs with Leopold (pancreatitis) for an abdominal pain conference.',
});
