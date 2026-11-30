import { makeCase } from './kit';

// Genetics cases, part B: syndromes with newborn presentations and a urea cycle crisis. Values are illustrative teaching values.

const GM = 'Genetics & Metabolism';

export const BWS = makeCase({
  code: 'CASE-268', slug: 'bws', room: 'newborn-nursery',
  title: 'The Big Baby With Low Sugar', summary: 'Newborn Maximilian weighs 4.9 kg, has a large tongue, a hernia at his belly button and keeps having low blood sugar. His growth signals are turned up.',
  specialty: 'Neonatology and Genetics', system: GM, minutes: [15, 25],
  patient: { name: 'Baby Maximilian Huber', age: '1 day', concern: 'Large size, big tongue, low blood sugar', interests: [] },
  art: 'a large newborn Austrian American baby boy with a prominent tongue in a newborn nursery bassinet, a small umbilical bulge, a nurse checking a heel-stick blood sugar, a geneticist talking with his parents',
  opening: {
    scene: 'Maximilian was born at 38 weeks weighing 4.9 kg. He has a large tongue that sticks out, an umbilical hernia, creases on his earlobes and one leg slightly larger than the other. His blood sugar has been low three times. His mother doesn’t have diabetes.',
    dialogue: 'He’s so big, but his sugar keeps dropping.',
    narrator: 'A large baby with low sugar, a big tongue and body asymmetry suggests an overgrowth syndrome that also raises tumor risk.',
    narratorRole: 'Pediatric geneticist',
    speaker: 'Maximilian’s mother',
  },
  history: {
    min: 3, speaker: 'Maximilian’s mother',
    q: [
      ['Do you have diabetes?', 'No, my glucose test was normal.', 'Not infant of diabetic mother.'],
      ['Was IVF used?', 'Yes.', 'Associated with imprinting disorders.'],
      ['Any feeding or breathing trouble?', 'His tongue gets in the way.', 'Macroglossia.'],
      ['How low was his sugar?', 'As low as 30.', 'Hyperinsulinism.'],
      ['Any family history?', 'No.', 'Usually sporadic.'],
    ],
  },
  exam: {
    text: 'The geneticist examines Maximilian.',
    f: [['Weight', '4.9 kg (above 97th percentile)', 'high'], ['Tongue', 'Large, protruding', 'abnormal'], ['Belly', 'Umbilical hernia', 'abnormal'], ['Earlobes', 'Creases and small pits', 'note'], ['Legs', 'Right leg larger', 'abnormal']],
    junior: ['Why does this baby need regular belly ultrasounds as he grows?', [
      ['Overgrowth syndromes raise the risk of some childhood tumors, like Wilms tumor', 'Right. Screening catches them early.', true],
      ['To check his weight', 'Scales do that.'],
      ['It’s routine for every baby', 'Not routine.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Beckwith-Wiedemann spectrum: macrosomia, macroglossia, omphalocele/umbilical hernia, lateralized overgrowth, hyperinsulinemic hypoglycemia, ear creases; 11p15 imprinting', 'Correct.', true],
      ['Infant of diabetic mother', 'Mother not diabetic.'],
      ['Congenital hypothyroidism', 'Macroglossia, but not overgrowth or hypoglycemia pattern.'],
    ]],
  },
  model: {
    junior: {
      layers: [['imprint', 'Growth genes on chromosome 11 are mis-set', 'Imprinting.'], ['growth', 'Growth signals are turned up', 'IGF2.'], ['insulin', 'Extra insulin lowers sugar', 'Hypoglycemia.'], ['tumor', 'Fast-growing tissues raise tumor risk', 'Screening.']],
      clues: [['big', 'Large baby', 'growth', 'Overgrowth.'], ['tongue', 'Big tongue', 'growth', 'Overgrowth.'], ['leg', 'One leg bigger', 'growth', 'Asymmetry.'], ['sugar', 'Low blood sugar', 'insulin', 'Extra insulin.'], ['ivf', 'IVF pregnancy', 'imprint', 'Associated.']],
      wrap: 'Growth genes on Maximilian’s chromosome 11 are mis-set, turning up growth signals. He’s big with a large tongue and one larger leg, extra insulin lowers his sugar, and he needs tumor screening.',
    },
    senior: {
      layers: [['11p15', '11p15.5 imprinting disruption', 'IC2 loss of methylation most common.'], ['igf2', 'IGF2 overexpression / CDKN1C loss', 'Overgrowth.'], ['hi', 'Hyperinsulinism', 'Islet hyperplasia.'], ['ts', 'Embryonal tumor risk', 'Wilms, hepatoblastoma.']],
      clues: [['meth', 'IC2 loss of methylation', '11p15', 'Subtype.'], ['ins', 'Insulin detectable during hypoglycemia', 'hi', 'Hyperinsulinism.'], ['afp', 'Baseline AFP', 'ts', 'Hepatoblastoma screen.'], ['lat', 'Lateralized overgrowth', 'igf2', 'Mosaicism.'], ['tongue', 'Macroglossia', 'igf2', 'Overgrowth.']],
      wrap: 'Your model predicts control of hypoglycemia with feeds and diazoxide if needed, and abdominal ultrasound every 3 months until about age 7 (risk-based by subtype).',
    },
  },
  ddx: {
    junior: { options: [
      ['bws', 'Overgrowth syndrome (Beckwith-Wiedemann)', 'leading', 'Big baby, big tongue, low sugar.'],
      ['idm', 'Baby of a diabetic mom', 'unlikely', 'Mom doesn’t have diabetes.'],
      ['thyroid', 'Low thyroid', 'possible', 'Big tongue, but not overgrowth.'],
    ] },
    senior: { options: [
      ['bws', 'Beckwith-Wiedemann spectrum', 'leading', 'Classic.'],
      ['idm', 'Infant of diabetic mother', 'unlikely', 'No maternal diabetes.'],
      ['sgbs', 'Simpson-Golabi-Behmel', 'possible', 'X-linked overgrowth.'],
      ['sotos', 'Sotos syndrome', 'possible', 'Macrocephaly.'],
    ] },
  },
  labs: { r: [
    ['Glucose', '32', 'mg/dL', '>50', 'low'],
    ['Insulin at time of low sugar', 'Detectable', '', 'suppressed', 'abnormal'],
    ['11p15 methylation', 'Loss of methylation at IC2', '', 'normal', 'abnormal'],
    ['Abdominal ultrasound', 'Large kidneys, no masses', '', '—', 'note'],
    ['AFP', 'High (normal for age range is wide)', '', '—', 'note'],
  ] },
  decision: {
    junior: ['What helps Maximilian?', [
      ['Frequent feeds and medicine to keep sugar safe, help with feeding and tongue size, and belly ultrasounds every few months', 'Exactly.', true],
      ['No follow-up after leaving the hospital', 'He needs screening.'],
      ['Restrict feeding to slow growth', 'Dangerous.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Treat hypoglycemia (frequent feeds, dextrose, diazoxide if persistent), airway and feeding assessment for macroglossia, tumor surveillance per subtype (abdominal US every 3 months to age 7, AFP for hepatoblastoma), orthopedic follow-up for leg-length difference', 'Correct.', true],
      ['Immediate tongue reduction surgery', 'Considered later if needed.'],
      ['No tumor screening', 'Missed tumors.'],
    ]],
    wrap: 'Maximilian’s sugars stabilize on frequent feeds and diazoxide, which he stops by 6 months. His screening ultrasounds remain clear.',
  },
  debrief: {
    science: 'Some growth genes on chromosome 11 are imprinted, so only one parent’s copy is active. When this marking goes wrong, growth signals like IGF2 turn up, leading to overgrowth, low sugar from extra insulin and higher tumor risk.',
    pearl: 'Large newborn with macroglossia, abdominal wall defect or lateralized overgrowth: Beckwith-Wiedemann spectrum. Check sugars and start tumor surveillance.',
    uncertainty: 'How often to screen depends on subtype; guidelines continue to refine this.',
    human: 'Maximilian’s parents worried that IVF caused it. The team explained the small association without blame.',
    closing: 'Growth can be too much of a good thing.',
  },
  founder: 'Teaching point: imprinting (with Lorcan, Cleo), cancer predisposition (Delphine, Wilms). Pairs with gene batch.',
});

export const CHARGE = makeCase({
  code: 'CASE-269', slug: 'charge', room: 'newborn-nursery', emergency: true,
  title: 'Can’t Breathe Through Her Nose', summary: 'Newborn Delilah turns blue when calm and pinks up when crying. A tube won’t pass through her nose. She also has a heart defect and unusual ears.',
  specialty: 'Neonatology and Genetics', system: GM, minutes: [15, 25],
  patient: { name: 'Baby Delilah Ashford', age: '6 hours', concern: 'Turning blue when calm, better when crying', interests: [] },
  art: 'a newborn white baby girl in a newborn nursery warmer with an oral airway in place, a small catheter unable to pass her nostril, unusually shaped cup ears, a neonatologist and ENT surgeon at the bedside',
  opening: {
    scene: 'Delilah turns blue when she’s calm and pinks up when she cries. A suction catheter won’t pass through either nostril. She has a heart murmur, small cup-shaped ears and a gap in the iris of one eye.',
    dialogue: 'She gets blue when she’s peaceful. When she screams, she looks better.',
    narrator: 'Newborns breathe mostly through their noses. If both nasal passages are blocked, crying is the only way to get air.',
    narratorRole: 'Neonatologist',
    speaker: 'Delilah’s father',
  },
  history: {
    min: 3, speaker: 'Delilah’s father',
    q: [
      ['When does she turn blue?', 'When she’s calm or feeding.', 'Classic for choanal atresia.'],
      ['Did she pass the hearing screen?', 'No.', 'Ear anomalies, deafness.'],
      ['Any heart concerns before birth?', 'A possible heart defect.', 'Conotruncal or other defects.'],
      ['Any feeding?', 'She chokes.', 'Can’t breathe while feeding; also swallowing issues.'],
      ['Any family history?', 'No.', 'Usually de novo.'],
    ],
  },
  exam: {
    text: 'The team examines Delilah.',
    f: [['Nose', 'Catheter can’t pass either side', 'abnormal'], ['Eyes', 'Keyhole-shaped pupil (coloboma) in left eye', 'abnormal'], ['Ears', 'Small, cup-shaped, low', 'abnormal'], ['Heart', 'Murmur', 'abnormal'], ['Genitals', 'Small labia', 'note']],
    junior: ['Why does crying help Delilah breathe?', [
      ['She breathes through her mouth when she cries, bypassing the blocked nose', 'Right.', true],
      ['Crying opens her nose', 'Her nose is blocked by tissue or bone.'],
      ['It doesn’t help', 'It does.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Bilateral choanal atresia with coloboma, heart defect, ear anomalies: CHARGE syndrome (CHD7); secure oral airway', 'Correct.', true],
      ['Pierre Robin sequence', 'Small jaw, tongue obstruction.'],
      ['22q11.2 deletion', 'Overlap; CHD7 testing distinguishes.'],
    ]],
  },
  model: {
    junior: {
      layers: [['gene', 'The CHD7 gene is changed', 'It guides early development.'], ['many', 'Several organs form differently', 'Eyes, nose, heart, ears.'], ['nose', 'Back of the nose is closed', 'Choanal atresia.'], ['air', 'She can only breathe by mouth', 'Blue when calm.']],
      clues: [['catheter', 'Catheter won’t pass', 'nose', 'Blocked.'], ['blue', 'Blue when calm', 'air', 'Nose-breather.'], ['eye', 'Keyhole pupil', 'many', 'Coloboma.'], ['ears', 'Cup ears and failed hearing', 'many', 'Ears.'], ['chd7', 'CHD7 variant', 'gene', 'Confirms.']],
      wrap: 'Delilah’s CHD7 gene, which guides early development, is changed. Her eyes, nose, heart and ears formed differently, and the back of her nose is closed, so she only gets air through her mouth.',
    },
    senior: {
      layers: [['chd7', 'CHD7 haploinsufficiency', 'Chromatin remodeler.'], ['acronym', 'Features', 'Coloboma, heart, choanal atresia, growth and development, genital, ear.'], ['airway', 'Obligate nasal breathing', 'Bilateral atresia is an emergency.'], ['multi', 'Multidisciplinary needs', 'Hearing, vision, feeding, endocrine.']],
      clues: [['ct', 'CT: bony-membranous atresia both sides', 'airway', 'Confirms.'], ['col', 'Coloboma', 'acronym', 'Major criterion.'], ['ear', 'Semicircular canal absence', 'acronym', 'Major criterion.'], ['echo', 'Tetralogy of Fallot', 'acronym', 'Heart.'], ['gen', 'CHD7 pathogenic variant', 'chd7', 'Diagnostic.']],
      wrap: 'Your model predicts stable breathing with an oral airway then surgical repair of the atresia, plus heart surgery and lifelong multidisciplinary support.',
    },
  },
  ddx: {
    junior: { options: [
      ['charge', 'CHARGE syndrome', 'leading', 'Blocked nose, eye gap, heart, ears.'],
      ['cold', 'Stuffy nose from mucus', 'unlikely', 'Catheter can’t pass.'],
      ['22q', '22q11.2 deletion', 'possible', 'Some overlapping features.'],
    ] },
    senior: { options: [
      ['charge', 'CHARGE syndrome', 'leading', 'Classic.'],
      ['22q', '22q11.2 deletion', 'possible', 'Overlap.'],
      ['isolated', 'Isolated choanal atresia', 'possible', 'Without other features.'],
      ['vacterl', 'VACTERL', 'unlikely', 'Different pattern.'],
    ] },
  },
  labs: { r: [
    ['CT of nose', 'Both back nasal openings blocked by bone and tissue', '', '—', 'abnormal'],
    ['Echocardiogram', 'Tetralogy of Fallot', '', '—', 'abnormal'],
    ['Hearing test', 'Bilateral hearing loss', '', '—', 'abnormal'],
    ['CHD7 gene', 'Pathogenic variant', '', '—', 'abnormal'],
  ] },
  decision: {
    junior: ['What does Delilah need first?', [
      ['An oral airway or mouth tube so she can breathe, then surgery to open her nose', 'Exactly.', true],
      ['Nasal spray', 'Won’t open bone.'],
      ['Feed her a bottle', 'She can’t breathe while feeding.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Oral airway or McGovern nipple, feeding via tube, surgical choanal repair, cardiology plan for TOF, hearing and vision interventions, endocrine monitoring (puberty, growth), early intervention', 'Correct.', true],
      ['Wait for her to adapt', 'Dangerous.'],
      ['Nasal CPAP', 'Can’t pass the blockage.'],
    ]],
    wrap: 'Delilah has her nasal blockage opened at one week and starts feeding by tube. Her care team plans heart surgery and hearing aids.',
  },
  debrief: {
    science: 'CHD7 helps control which genes are switched on during early development. When it doesn’t work, structures in the eye, nose, heart, ears and genitals form differently.',
    pearl: 'Newborn who turns blue when calm and pinks with crying: think bilateral choanal atresia. Look for CHARGE features.',
    uncertainty: 'Development in CHARGE varies widely; vision and hearing support make a big difference.',
    human: 'Delilah’s parents learned many new specialties at once. A care coordinator helped them stay organized.',
    closing: 'Babies are nose-breathers.',
  },
  founder: 'Teaching point: embryology and gene regulation. Pairs with Cosmo (TEF) and Lorenzo (22q).',
});

export const VACTERL = makeCase({
  code: 'CASE-270', slug: 'vacterl', room: 'newborn-nursery',
  title: 'No Anal Opening and a Missing Thumb', summary: 'Newborn Bastian has no anal opening, a missing thumb on his right hand and an unusual spine on X-ray. The team looks for the rest of a pattern.',
  specialty: 'Neonatology and Pediatric Surgery', system: GM, minutes: [15, 25],
  patient: { name: 'Baby Bastian Kruger', age: '1 day', concern: 'No anal opening and a missing thumb', interests: [] },
  art: 'a newborn white baby boy in a newborn nursery bassinet with his right hand showing a missing thumb, a spine X-ray on the screen, a pediatric surgeon and neonatologist explaining to his parents',
  opening: {
    scene: 'Bastian was born at term. The nurse found no anal opening. His right hand has no thumb. His spine X-ray shows a few misshaped vertebrae. He hasn’t passed meconium.',
    dialogue: 'How many things could be different?',
    narrator: 'Some birth differences cluster together. Finding one means looking for the others.',
    narratorRole: 'Neonatologist',
    speaker: 'Bastian’s mother',
  },
  history: {
    min: 3, speaker: 'Bastian’s mother',
    q: [
      ['Has he passed any stool or meconium in his urine?', 'No stool; urine looks clear.', 'Fistula assessment.'],
      ['Any problems on prenatal ultrasound?', 'One kidney looked small.', 'Renal anomaly.'],
      ['Has he fed?', 'Not yet; the tube passed into his stomach.', 'No esophageal atresia.'],
      ['Any heart concerns?', 'A murmur.', 'Cardiac anomaly.'],
      ['Any family history?', 'No.', 'Usually sporadic.'],
    ],
  },
  exam: {
    text: 'The team examines Bastian.',
    f: [['Anus', 'No opening; small dimple', 'abnormal'], ['Right hand', 'Absent thumb, short forearm', 'abnormal'], ['Heart', 'Murmur', 'abnormal'], ['Spine', 'Normal skin', 'normal'], ['Feeding tube', 'Passes to stomach', 'normal']],
    junior: ['Why look for heart and kidney differences when the bottom and thumb are affected?', [
      ['These differences often happen together, so finding one prompts checking the others', 'Right.', true],
      ['Every baby gets those tests', 'Not every baby.'],
      ['They’re unrelated', 'They often cluster.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['VACTERL association (vertebral, anorectal, cardiac, renal, limb; check for TE fistula): screen all components', 'Correct.', true],
      ['Fanconi anemia', 'Radial anomalies also; consider chromosome breakage testing.'],
      ['Holt-Oram syndrome', 'Heart and arm only.'],
    ]],
  },
  model: {
    junior: {
      layers: [['early', 'Several structures form at the same early time', 'Weeks 4 to 8.'], ['disrupt', 'Something disrupted that window', 'Cause usually unknown.'], ['many', 'Spine, bottom, heart, kidneys and arm affected', 'Cluster.'], ['find', 'Find each to treat each', 'Screening.']],
      clues: [['anus', 'No anal opening', 'many', 'Anorectal.'], ['thumb', 'Missing thumb', 'many', 'Limb.'], ['spine', 'Misshaped vertebrae', 'many', 'Vertebral.'], ['kidney', 'Small kidney', 'many', 'Renal.'], ['heart', 'Murmur', 'many', 'Cardiac.']],
      wrap: 'Several of Bastian’s body parts form during the same early window of development. Something disrupted that window, so his spine, bottom, heart, kidney and arm were affected together.',
    },
    senior: {
      layers: [['assoc', 'Non-random association', 'At least 3 features.'], ['ara', 'Anorectal malformation', 'Fistula determines approach.'], ['radial', 'Radial ray anomaly', 'Consider Fanconi anemia.'], ['screen', 'Systematic screening', 'Echo, renal US, spine imaging, tethered cord.']],
      clues: [['echo', 'VSD on echo', 'assoc', 'Cardiac.'], ['us', 'Left kidney absent, right normal', 'assoc', 'Renal.'], ['xr', 'Hemivertebrae', 'assoc', 'Vertebral.'], ['chrom', 'Chromosome breakage normal', 'radial', 'Not Fanconi.'], ['spineus', 'Spinal ultrasound: low cord', 'screen', 'Tethered cord.']],
      wrap: 'Your model predicts staged surgery (colostomy then anorectal repair), cardiac follow-up, hand reconstruction later and kidney protection with one kidney.',
    },
  },
  ddx: {
    junior: { options: [
      ['vacterl', 'VACTERL pattern', 'leading', 'Spine, bottom, heart, kidney and limb.'],
      ['single', 'Only one problem', 'unlikely', 'Several are present.'],
      ['fanconi', 'Fanconi anemia', 'possible', 'Also causes missing thumbs.'],
    ] },
    senior: { options: [
      ['vacterl', 'VACTERL association', 'leading', 'Classic.'],
      ['fa', 'Fanconi anemia', 'possible', 'Breakage test.'],
      ['t18', 'Trisomy 18', 'unlikely', 'Karyotype.'],
      ['townes', 'Townes-Brocks syndrome', 'possible', 'Ears, thumbs, anus.'],
    ] },
  },
  labs: { r: [
    ['Echocardiogram', 'Small VSD', '', '—', 'abnormal'],
    ['Kidney ultrasound', 'Left kidney absent', '', '—', 'abnormal'],
    ['Spine X-ray', 'Two hemivertebrae', '', '—', 'abnormal'],
    ['Spinal ultrasound', 'Low-lying cord', '', '—', 'abnormal'],
    ['Chromosome breakage test', 'Normal', '', 'normal', 'normal'],
  ] },
  decision: {
    junior: ['What helps Bastian?', [
      ['A first surgery so stool can leave his body, then later surgeries and care for each difference', 'Exactly.', true],
      ['Fix everything in one surgery', 'Usually staged.'],
      ['Wait and see', 'He needs a stool outlet now.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['NPO and decompression, assess for perineal or urinary fistula, colostomy then posterior sagittal anorectoplasty, cardiology follow-up, nephrology (solitary kidney), neurosurgery for tethered cord, hand surgery later', 'Correct.', true],
      ['Immediate definitive repair for all', 'Depends on fistula type.'],
      ['No spinal imaging', 'Tethered cord is common.'],
    ]],
    wrap: 'Bastian has a colostomy on day 2 and later anorectal repair. His single kidney works well. Hand surgery is planned for age 1.',
  },
  debrief: {
    science: 'Several structures form during the same early weeks of development. When that window is disrupted, differences cluster: vertebrae, anus, heart, windpipe and esophagus, kidneys and limbs.',
    pearl: 'One VACTERL feature means screening for the others. With radial anomalies, consider Fanconi anemia.',
    uncertainty: 'The causes of VACTERL association are mostly unknown.',
    human: 'Bastian’s parents felt overwhelmed. A clear staged plan helped them take one step at a time.',
    closing: 'One finding is a clue to others.',
  },
  founder: 'Teaching point: embryology timing. Pairs with Cosmo (TEF) and Delilah (CHARGE).',
});

export const PIERRE_ROBIN = makeCase({
  code: 'CASE-271', slug: 'pierre-robin', room: 'newborn-nursery', emergency: true,
  title: 'The Tongue That Blocks the Airway', summary: 'Newborn Arabella has a very small jaw and a U-shaped cleft palate. When she lies on her back, she struggles to breathe. Her tongue falls backward.',
  specialty: 'Neonatology and Craniofacial Surgery', system: 'Newborn', minutes: [15, 20],
  patient: { name: 'Baby Arabella Finch', age: '1 day', concern: 'Small jaw, cleft palate, noisy breathing', interests: [] },
  art: 'a newborn white baby girl with a very small chin lying on her side in a newborn nursery bassinet, a pulse oximeter on her foot, a craniofacial surgeon and nurse demonstrating side positioning to her parents',
  opening: {
    scene: 'Arabella has a very small, recessed jaw and a U-shaped cleft in the roof of her mouth. On her back, she has noisy breathing and her oxygen drops. On her side or tummy, she breathes better.',
    dialogue: 'She sounds like she’s choking when she lies on her back.',
    narrator: 'A small jaw leaves too little room for the tongue, which falls back and blocks the airway.',
    narratorRole: 'Craniofacial surgeon',
    speaker: 'Arabella’s mother',
  },
  history: {
    min: 3, speaker: 'Arabella’s mother',
    q: [
      ['When is breathing worse?', 'On her back and while feeding.', 'Positional obstruction.'],
      ['Can she feed?', 'Milk comes out her nose.', 'Cleft palate.'],
      ['Any eye or hearing problems in the family?', 'Her dad is nearsighted and has joint pain.', 'Stickler syndrome is a common cause.'],
      ['Any prenatal concerns?', 'Small jaw on ultrasound.', 'Micrognathia.'],
      ['Has she turned blue?', 'Once.', 'Severe obstruction.'],
    ],
  },
  exam: {
    text: 'The team examines Arabella.',
    f: [['Jaw', 'Very small, recessed', 'abnormal'], ['Palate', 'U-shaped cleft', 'abnormal'], ['Breathing on back', 'Noisy, retractions, oxygen 86%', 'abnormal'], ['Breathing on side', 'Quiet, oxygen 96%', 'normal'], ['Eyes', 'Normal appearance', 'normal']],
    junior: ['Why does lying on her side help?', [
      ['Gravity pulls the tongue forward, away from the airway', 'Right.', true],
      ['It opens her nose', 'Not the reason.'],
      ['It doesn’t help', 'It clearly helps.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Robin sequence (micrognathia, glossoptosis, airway obstruction, cleft palate); evaluate for Stickler syndrome', 'Correct.', true],
      ['Choanal atresia', 'Nasal passages are open.'],
      ['Laryngomalacia', 'Inspiratory stridor, but jaw findings point to Robin.'],
    ]],
  },
  model: {
    junior: {
      layers: [['jaw', 'The jaw stayed small before birth', 'First event.'], ['tongue', 'The tongue sat high and back', 'No room.'], ['palate', 'The palate couldn’t close around it', 'Cleft palate.'], ['airway', 'After birth, the tongue blocks breathing', 'Sequence.']],
      clues: [['small', 'Small jaw', 'jaw', 'Start.'], ['cleft', 'U-shaped cleft', 'palate', 'Tongue in the way.'], ['back', 'Worse on back', 'airway', 'Tongue falls back.'], ['side', 'Better on side', 'airway', 'Gravity helps.'], ['dad', 'Dad’s eye and joint issues', 'jaw', 'Possible Stickler.']],
      wrap: 'Arabella’s jaw stayed small before birth, so her tongue sat high and back, and her palate couldn’t close around it. Now the tongue blocks her airway when she lies on her back.',
    },
    senior: {
      layers: [['seq', 'Sequence: one event causes a cascade', 'Micrognathia first.'], ['gloss', 'Glossoptosis', 'Upper airway obstruction.'], ['stickler', 'Stickler syndrome association', 'COL2A1; retinal detachment risk.'], ['manage', 'Graded airway management', 'Positioning, nasal airway, mandibular distraction.']],
      clues: [['spo2', 'Desaturation supine', 'gloss', 'Obstruction.'], ['ps', 'Sleep study: severe obstructive apnea', 'manage', 'Guides intervention.'], ['col2', 'COL2A1 variant', 'stickler', 'Cause.'], ['eye', 'High myopia in dad', 'stickler', 'Family.'], ['u', 'U-shaped cleft', 'seq', 'Typical of Robin.']],
      wrap: 'Your model predicts that a nasopharyngeal airway or mandibular distraction will relieve obstruction, allowing feeding and growth; cleft repair around 9 to 12 months.',
    },
  },
  ddx: {
    junior: { options: [
      ['robin', 'Small jaw with tongue blocking the airway (Robin sequence)', 'leading', 'Small jaw, cleft, better on side.'],
      ['nose', 'Blocked nose', 'unlikely', 'Nose is open.'],
      ['floppy', 'Floppy voice box', 'possible', 'Can also cause noisy breathing.'],
    ] },
    senior: { options: [
      ['rs', 'Robin sequence', 'leading', 'Classic.'],
      ['stickler', 'Stickler syndrome', 'possible', 'Underlying cause.'],
      ['22q', '22q11.2 deletion', 'possible', 'Cleft palate, heart.'],
      ['tcs', 'Treacher Collins', 'possible', 'Cheekbones and ears.'],
    ] },
  },
  labs: { r: [
    ['Sleep study', 'Severe obstructive apnea', '', '—', 'abnormal'],
    ['Eye exam', 'High nearsightedness', '', '—', 'abnormal'],
    ['COL2A1 gene', 'Pathogenic variant (Stickler)', '', '—', 'abnormal'],
  ] },
  decision: {
    junior: ['What helps Arabella breathe and eat?', [
      ['Side or tummy positioning while monitored, a soft nose tube or jaw surgery, special bottles and cleft repair later', 'Exactly.', true],
      ['Back sleeping like other babies', 'Unsafe for her airway.'],
      ['Wait for her to outgrow it', 'Needs treatment now.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Prone or lateral positioning with monitoring, nasopharyngeal airway trial, mandibular distraction osteogenesis if severe, special cleft feeders or NG feeds, ophthalmology for retinal detachment risk, cleft repair later, genetic counseling', 'Correct.', true],
      ['Immediate tracheostomy for all', 'Reserved for failures.'],
      ['Close the cleft first', 'Airway first.'],
    ]],
    wrap: 'Arabella needs mandibular distraction surgery at 3 weeks. Her breathing quiets and she feeds better. She’ll have lifelong eye checks for Stickler syndrome.',
  },
  debrief: {
    science: 'In Robin sequence, a small jaw early in development leaves the tongue high and back, which blocks palate closure and later blocks the airway. It’s a sequence: one event leads to others.',
    pearl: 'Small jaw, cleft palate and airway obstruction: Robin sequence. Check for Stickler syndrome; retinal detachment is preventable.',
    uncertainty: 'Which airway intervention is best varies by severity and center.',
    human: 'Arabella’s father learned about his own diagnosis through her. Two eye exams may prevent two retinal detachments.',
    closing: 'One small change can start a chain reaction.',
  },
  founder: 'Teaching point: sequence vs syndrome vs association (with CHARGE and VACTERL). Pairs with Delilah and Bastian.',
});

export const OTC = makeCase({
  code: 'CASE-272', slug: 'otc', room: 'emergency-department', emergency: true,
  title: 'Sleepy After a Protein Shake', summary: 'Fourteen-year-old Ignatius started a high-protein diet for football. Now he’s confused, vomiting and very sleepy. His ammonia level is dangerously high.',
  specialty: 'Pediatric Emergency Medicine and Metabolism', system: GM, minutes: [20, 30],
  patient: { name: 'Ignatius Ward', age: 14, concern: 'Confusion, vomiting and sleepiness', interests: ['Football', 'Weightlifting'] },
  art: 'a 14-year-old white teen boy in a football hoodie lying confused on an emergency department stretcher, a protein shaker bottle on the side table, a nurse drawing blood on ice, a metabolic specialist reviewing an ammonia result',
  opening: {
    scene: 'Ignatius started drinking three protein shakes a day for football. After two days, he began vomiting, became confused and is now hard to wake. He’s always avoided meat and gets headaches after big steak dinners. His mother says her brother died as a baby of “unknown causes.”',
    dialogue: 'He’s talking nonsense and won’t stay awake.',
    narrator: 'Protein breaks down into ammonia. If the urea cycle can’t clear it, ammonia poisons the brain.',
    narratorRole: 'Metabolic specialist',
    speaker: 'Ignatius’s mother',
  },
  history: {
    min: 3, speaker: 'Ignatius’s mother',
    q: [
      ['Any change in diet?', 'Protein shakes three times a day.', 'Protein load.'],
      ['Has he always avoided meat?', 'Yes, he says it makes him feel sick.', 'Self-selected low-protein diet.'],
      ['Any family history?', 'My brother died as a baby.', 'X-linked OTC deficiency.'],
      ['Any drugs or alcohol?', 'No.', 'Toxicology anyway.'],
      ['Any fever?', 'No.', 'Less likely infection.'],
    ],
  },
  exam: {
    text: 'The emergency physician examines Ignatius.',
    f: [['Alertness', 'Confused, drowsy', 'abnormal'], ['Breathing', 'Fast', 'abnormal'], ['Pupils', 'Normal', 'normal'], ['Liver', 'Normal', 'normal'], ['Temperature', 'Normal', 'normal']],
    junior: ['Why can too much protein be dangerous for Ignatius?', [
      ['His body can’t clear the ammonia made from protein, and ammonia harms the brain', 'Right.', true],
      ['Protein is always dangerous', 'Not for most people.'],
      ['He’s allergic to protein', 'Not an allergy.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Hyperammonemic crisis from a urea cycle disorder (likely OTC deficiency, X-linked) unmasked by protein load; respiratory alkalosis', 'Correct.', true],
      ['Drug intoxication', 'Toxicology negative; ammonia very high.'],
      ['Hepatic encephalopathy', 'Liver function normal.'],
    ]],
  },
  model: {
    junior: {
      layers: [['protein', 'Protein breaks down into ammonia', 'A waste product.'], ['cycle', 'The liver’s urea cycle turns ammonia into urea', 'Safe to pee out.'], ['broken', 'One enzyme in his cycle is weak (OTC)', 'Inherited.'], ['brain', 'Ammonia builds up and swells the brain', 'Confusion.']],
      clues: [['shakes', 'Protein shakes', 'protein', 'Load.'], ['nh3', 'Ammonia 380', 'brain', 'Very high.'], ['meat', 'Always avoided meat', 'broken', 'Clue.'], ['uncle', 'Uncle died as a baby', 'broken', 'Inherited.'], ['orotic', 'High orotic acid in urine', 'cycle', 'OTC pattern.']],
      wrap: 'Protein breaks down into ammonia, which Ignatius’s liver normally turns into urea. One enzyme in his cycle is weak, so the protein shakes caused ammonia to build up and affect his brain.',
    },
    senior: {
      layers: [['otc', 'Ornithine transcarbamylase deficiency', 'X-linked, most common UCD.'], ['ammonia', 'Hyperammonemia', 'Astrocyte glutamine, cerebral edema.'], ['orotic', 'Carbamoyl phosphate shunts to orotic acid', 'Diagnostic clue.'], ['trigger', 'Late-onset with protein load or catabolism', 'Partial deficiency.']],
      clues: [['nh3l', 'NH3 380 µmol/L', 'ammonia', 'Severe.'], ['alk', 'Respiratory alkalosis', 'ammonia', 'Classic early.'], ['aa', 'Low citrulline, high glutamine', 'otc', 'Pattern.'], ['oro', 'High urine orotic acid', 'orotic', 'OTC.'], ['gluc', 'Normal glucose, no ketoacidosis', 'otc', 'Not organic acidemia.']],
      wrap: 'Your model predicts falling ammonia with stopping protein, high-calorie dextrose and lipids, nitrogen scavengers and possibly dialysis, followed by a lifelong protein-controlled diet.',
    },
  },
  ddx: {
    junior: { options: [
      ['ucd', 'Ammonia buildup from a urea cycle disorder', 'leading', 'Protein shakes, very high ammonia, uncle died young.'],
      ['drugs', 'Drug use', 'possible', 'Toxicology checks.'],
      ['infection', 'Brain infection', 'possible', 'No fever.'],
    ] },
    senior: { options: [
      ['otc', 'OTC deficiency', 'leading', 'Classic.'],
      ['oa', 'Organic acidemia', 'possible', 'Acidosis, ketones.'],
      ['liver', 'Liver failure', 'unlikely', 'Normal liver tests.'],
      ['tox', 'Toxic ingestion (valproate)', 'possible', 'Drug history.'],
      ['enceph', 'Encephalitis', 'possible', 'Fever, CSF.'],
    ] },
  },
  labs: { r: [
    ['Ammonia (free-flowing, on ice)', '380', 'µmol/L', '<50', 'high'],
    ['Blood gas', 'pH 7.50, low CO2', '', 'pH 7.35–7.45', 'abnormal'],
    ['Glucose', '96', 'mg/dL', '70–110', 'normal'],
    ['Liver tests', 'Normal', '', 'normal', 'normal'],
    ['Plasma amino acids', 'High glutamine, low citrulline', '', '—', 'abnormal'],
    ['Urine orotic acid', 'High', '', 'normal', 'high'],
  ] },
  decision: {
    junior: ['What does Ignatius need right now?', [
      ['Stop protein, give lots of sugar calories through an IV, medicines to remove ammonia and possibly dialysis', 'Exactly. Fast action protects his brain.', true],
      ['More protein to build muscle', 'That’s the trigger.'],
      ['Sleep it off', 'Ammonia can cause brain swelling.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Stop protein, high-dose IV dextrose with insulin as needed plus lipids, IV sodium phenylacetate/benzoate and arginine, hemodialysis if ammonia very high or rising, neuro monitoring; then low-protein diet with essential amino acids, sick-day plan, family testing (mother likely carrier)', 'Correct.', true],
      ['IV fluids without dextrose', 'Need calories to stop catabolism.'],
      ['Wait for genetic testing', 'Treat now.'],
    ]],
    wrap: 'Ignatius needs one round of dialysis, and his ammonia falls. He wakes up the next day. He learns a protein-controlled meal plan with his team’s dietitian and keeps playing football.',
  },
  debrief: {
    science: 'The urea cycle in the liver converts ammonia from protein into urea. When an enzyme like OTC is weak, a protein load or illness can overwhelm the cycle, and ammonia rises, swelling the brain.',
    pearl: 'Unexplained vomiting, confusion or lethargy, especially after protein load or illness: check ammonia. Respiratory alkalosis is an early clue.',
    uncertainty: 'Liver transplant and gene therapy are options for severe cases; long-term outcomes vary.',
    human: 'Ignatius’s mom learned she’s a carrier and that her brother likely had the same condition.',
    closing: 'Check an ammonia level when the brain changes without a clear cause.',
  },
  founder: 'Teaching point: nitrogen metabolism and the urea cycle (Senior Unit 4). Future SVG: urea cycle simplified (original). Pairs with Marcus (rhabdo, CASE-072).',
});
