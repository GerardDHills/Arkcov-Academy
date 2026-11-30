import { makeCase } from './kit';

// Cancer cases, part D: sarcomas, eye, histiocytosis and oncologic emergencies. Values are illustrative teaching values.

const BC = 'Blood & Cancer';

export const EWING = makeCase({
  code: 'CASE-168', slug: 'ewing', room: 'blood-cancer-center',
  title: 'Fevers and a Sore Thigh', summary: 'Twelve-year-old Lachlan has had thigh pain, fevers and weight loss for two months. Antibiotics for a “bone infection” haven’t worked.',
  specialty: 'Pediatric Oncology', system: BC, minutes: [20, 30],
  patient: { name: 'Lachlan Price', age: 12, concern: 'Thigh pain, fevers and weight loss', interests: ['Skateboarding', 'Guitar'] },
  art: 'a 12-year-old white boy with tousled hair sitting in a blood and cancer center, thin, resting his hand on his swollen right thigh, an MRI of the thigh on a monitor, a guitar case leaning against the wall',
  opening: {
    scene: 'Lachlan’s right thigh has hurt for two months. He’s had fevers off and on, lost weight and his thigh looks swollen in the middle. He finished two weeks of antibiotics for presumed osteomyelitis without improvement.',
    dialogue: 'The pills didn’t help at all. It still hurts all the time.',
    narrator: 'When a “bone infection” doesn’t respond to antibiotics, reconsider the diagnosis.',
    narratorRole: 'Pediatric oncologist',
  },
  history: {
    min: 3,
    q: [
      ['How long have you had fevers?', 'On and off for a month.', 'Ewing sarcoma can cause fevers.'],
      ['Did antibiotics help at all?', 'No.', 'Failure of treatment is a clue.'],
      ['Have you lost weight?', 'About 4 kg.', 'Systemic symptoms.'],
      ['Where exactly is the pain?', 'Middle of my thigh.', 'Diaphysis (shaft).'],
      ['Any cough or chest pain?', 'A little cough.', 'Lung spread is possible.'],
    ],
  },
  exam: {
    text: 'The oncologist examines Lachlan.',
    f: [['Right mid-thigh', 'Firm, tender, warm soft-tissue swelling', 'abnormal'], ['Temperature', '38.2 °C', 'high'], ['Lungs', 'Clear', 'normal'], ['Weight', 'Down 4 kg', 'low']],
    junior: ['Why can bone cancer be confused with a bone infection?', [
      ['Both can cause pain, swelling, warmth and fever', 'Right. That’s why doctors re-look when treatment fails.', true],
      ['Bone cancer is caused by germs', 'It isn’t.'],
      ['They look identical on every test', 'Biopsy tells them apart.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Probable Ewing sarcoma of the femoral diaphysis with systemic symptoms mimicking osteomyelitis', 'Correct.', true],
      ['Resistant osteomyelitis', 'Possible, but large soft-tissue mass and no response favor tumor.'],
      ['Osteosarcoma', 'Usually metaphyseal, fewer systemic symptoms.'],
    ]],
  },
  model: {
    junior: {
      layers: [['fusion', 'Two genes accidentally fuse together', 'EWSR1 and FLI1.'], ['tumor', 'The fused gene drives a bone tumor', 'Ewing sarcoma.'], ['body', 'The tumor causes fevers and weight loss', 'Like an infection.'], ['spread', 'It can spread to lungs or bones', 'Checked with scans.']],
      clues: [['abx', 'Antibiotics didn’t help', 'body', 'Not an infection.'], ['xray', '“Onion skin” layers on X-ray', 'tumor', 'Bone reacting in layers.'], ['mass', 'Big soft-tissue mass on MRI', 'tumor', 'Tumor outside bone.'], ['fever', 'Fevers and weight loss', 'body', 'Body-wide effects.'], ['fish', 'Gene fusion on biopsy', 'fusion', 'Diagnostic.']],
      wrap: 'Two genes in one of Lachlan’s cells fused together and drove a bone tumor. The tumor causes fevers and weight loss that looked like infection.',
    },
    senior: {
      layers: [['t1122', 't(11;22) EWSR1-FLI1', 'Aberrant transcription factor.'], ['srbct', 'Small round blue cell tumor, CD99+', 'Bone or soft tissue.'], ['diaph', 'Diaphyseal and flat bone predilection', 'Pelvis, femur, ribs.'], ['meta', 'Lung, bone and marrow metastases', 'Major prognostic factor.']],
      clues: [['onion', 'Lamellated periosteal reaction', 'diaph', 'Onion skin.'], ['cd99', 'CD99 positive', 'srbct', 'Membranous.'], ['fusionf', 'EWSR1 rearrangement', 't1122', 'Diagnostic.'], ['ldh', 'High LDH', 'meta', 'Prognostic.'], ['pet', 'PET: no distant spread', 'meta', 'Localized.']],
      wrap: 'Your model predicts response to interval-compressed chemotherapy with local control by surgery and/or radiation; Ewing sarcoma is radiation-sensitive, unlike osteosarcoma.',
    },
  },
  ddx: {
    junior: { options: [
      ['ewing', 'Ewing sarcoma', 'leading', 'Middle of thigh, fevers, antibiotics failed.'],
      ['infect', 'Bone infection', 'possible', 'Looks similar at first.'],
      ['os', 'Osteosarcoma', 'possible', 'Usually near the knee.'],
    ] },
    senior: { options: [
      ['es', 'Ewing sarcoma', 'leading', 'Classic.'],
      ['om', 'Chronic osteomyelitis', 'possible', 'Biopsy and culture.'],
      ['lch', 'Langerhans cell histiocytosis', 'possible', 'Lytic lesion.'],
      ['lymph', 'Primary bone lymphoma', 'possible', 'Biopsy.'],
      ['os', 'Osteosarcoma', 'possible', 'Metaphysis, osteoid.'],
    ] },
  },
  labs: { r: [
    ['ESR', '62', 'mm/h', '0–20', 'high'],
    ['LDH', '510', 'U/L', '<300', 'high'],
    ['Femur X-ray', 'Moth-eaten lesion in shaft with onion-skin layering', '', '—', 'abnormal'],
    ['MRI', 'Large soft-tissue mass around femoral shaft', '', '—', 'abnormal'],
    ['Biopsy', 'Small round blue cells, CD99+, EWSR1-FLI1 fusion', '', '—', 'abnormal'],
    ['PET and chest CT', 'Localized disease', '', '—', 'normal'],
  ] },
  decision: {
    junior: ['What happens next for Lachlan?', [
      ['Chemo to shrink it, then surgery or radiation to the tumor, then more chemo', 'Exactly. A big team approach.', true],
      ['More antibiotics', 'It isn’t an infection.'],
      ['Surgery alone', 'Chemo is needed for hidden spread.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Interval-compressed chemotherapy (VDC/IE), local control by resection and/or radiation, fertility preservation, long-term survivorship care', 'Correct.', true],
      ['Radiation alone', 'Chemotherapy is essential.'],
      ['Wait for repeat MRI', 'Delays care.'],
    ]],
    wrap: 'Lachlan banks sperm before chemo, then begins treatment. His fevers stop within weeks. He learns guitar chords during infusions.',
  },
  debrief: {
    science: 'Ewing sarcoma is driven by a fusion gene that acts like a broken master switch. It often grows in the shaft of long bones or in flat bones, can make a large soft-tissue mass, and causes fevers that mimic infection.',
    pearl: 'Bone “infection” that doesn’t respond to antibiotics: image again and biopsy. Ewing likes the shaft; osteosarcoma likes the ends.',
    uncertainty: 'Outcomes for metastatic or relapsed Ewing sarcoma remain poor; targeted therapies against the fusion protein are being studied.',
    human: 'Lachlan’s family was frustrated about the delay. The team acknowledged it honestly.',
    closing: 'When treatment fails, question the diagnosis.',
  },
  founder: 'Teaching point: translocations as cancer drivers, anchoring bias. Pairs with Brennan (osteosarcoma) for a bone tumor conference.',
});

export const RHABDO_SARCOMA = makeCase({
  code: 'CASE-169', slug: 'rhabdo-sarcoma', room: 'blood-cancer-center',
  title: 'The Eye That Pushed Forward', summary: 'Four-year-old Aarav’s left eye has been bulging forward over three weeks. There was no injury. A muscle tumor is growing behind it.',
  specialty: 'Pediatric Oncology', system: BC, minutes: [20, 30],
  patient: { name: 'Aarav Patel', age: 4, concern: 'Left eye bulging forward', interests: ['Superhero capes', 'Lego'] },
  art: 'a 4-year-old South Asian boy wearing a superhero cape sitting on his father’s lap in a blood and cancer center, his left eye slightly bulging with a puffy lid, an MRI of the orbit on a screen behind the doctor',
  opening: {
    scene: 'Over three weeks, Aarav’s left eye has pushed forward and his upper lid looks puffy. He sometimes sees double. There’s no fever, redness or injury.',
    dialogue: 'At first we thought it was an allergy. Then it kept getting bigger.',
    narrator: 'A painless, steadily bulging eye in a young child needs urgent imaging.',
    narratorRole: 'Pediatric oncologist',
    speaker: 'Aarav’s father',
  },
  history: {
    min: 3, speaker: 'Aarav’s father',
    q: [
      ['How quickly did it change?', 'Over about three weeks.', 'Rapid but not overnight.'],
      ['Any fever or redness?', 'No.', 'Orbital cellulitis would be red and painful.'],
      ['Any injury?', 'No.', 'No trauma.'],
      ['Any double vision?', 'He says he sees two of things sometimes.', 'Eye muscles affected.'],
      ['Has anyone in the family had cancer young?', 'No.', 'Most cases are sporadic.'],
    ],
  },
  exam: {
    text: 'The oncologist and ophthalmologist examine Aarav.',
    f: [['Left eye', 'Pushed forward and down', 'abnormal'], ['Eye movement', 'Limited looking up', 'abnormal'], ['Redness and warmth', 'None', 'normal'], ['Vision', 'Normal', 'normal'], ['Neck nodes', 'None', 'normal']],
    junior: ['What could be pushing his eye forward?', [
      ['Something growing in the space behind the eye', 'Right. The eye socket is a small, closed box.', true],
      ['Allergies', 'Allergies don’t push the eye forward.'],
      ['Being tired', 'Not the cause.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Painless progressive proptosis in a young child: orbital rhabdomyosarcoma until proven otherwise', 'Correct.', true],
      ['Orbital cellulitis', 'Painful, red, febrile.'],
      ['Capillary hemangioma', 'Usually in infants and grows then shrinks.'],
    ]],
  },
  model: {
    junior: {
      layers: [['muscle', 'Early muscle-making cells', 'Rhabdomyoblasts.'], ['tumor', 'They grow into a tumor behind the eye', 'Rhabdomyosarcoma.'], ['push', 'The tumor pushes the eye forward', 'Bulging.'], ['move', 'It blocks eye movement', 'Double vision.']],
      clues: [['bulge', 'Bulging eye', 'push', 'Mass behind eye.'], ['double', 'Double vision', 'move', 'Muscles blocked.'], ['nofever', 'No fever or redness', 'tumor', 'Not infection.'], ['mri', 'Mass on MRI', 'tumor', 'Orbital tumor.'], ['biopsy', 'Muscle markers on biopsy', 'muscle', 'Myogenin.']],
      wrap: 'Early muscle cells behind Aarav’s eye grew into a tumor that pushes his eye forward and blocks it from moving up.',
    },
    senior: {
      layers: [['emb', 'Embryonal rhabdomyosarcoma', 'Most common in young children.'], ['markers', 'Desmin and myogenin positive', 'Skeletal muscle lineage.'], ['site', 'Orbit is a favorable site', 'Rarely spreads to nodes.'], ['fox', 'FOXO1 fusion status', 'Fusion-negative is favorable.']],
      clues: [['mri', 'Orbital mass without bone destruction', 'site', 'Favorable site.'], ['des', 'Desmin+, myogenin+', 'markers', 'Diagnostic.'], ['fusion', 'FOXO1 fusion negative', 'fox', 'Better prognosis.'], ['age', 'Age 4', 'emb', 'Embryonal peak.'], ['stage', 'No spread on PET and marrow', 'site', 'Localized.']],
      wrap: 'Your model predicts excellent outcomes for localized, fusion-negative orbital disease with biopsy (not big surgery), chemotherapy and radiation.',
    },
  },
  ddx: {
    junior: { options: [
      ['rms', 'Muscle tumor behind the eye (rhabdomyosarcoma)', 'leading', 'Painless bulging over weeks.'],
      ['cell', 'Eye socket infection', 'possible', 'Would be red, painful, feverish.'],
      ['nb', 'Neuroblastoma spread', 'possible', 'Usually bruised eyes, sick child.'],
    ] },
    senior: { options: [
      ['rms', 'Orbital rhabdomyosarcoma', 'leading', 'Classic.'],
      ['oc', 'Orbital cellulitis', 'possible', 'Fever, pain.'],
      ['nb', 'Metastatic neuroblastoma', 'possible', 'Periorbital ecchymoses.'],
      ['lch', 'Langerhans cell histiocytosis', 'possible', 'Lytic orbital bone.'],
      ['dermoid', 'Dermoid cyst', 'possible', 'Slow, lateral brow.'],
    ] },
  },
  labs: { r: [
    ['Orbit MRI', 'Enhancing mass in upper orbit, bone intact', '', '—', 'abnormal'],
    ['Biopsy', 'Embryonal rhabdomyosarcoma, desmin+, myogenin+, FOXO1 fusion negative', '', '—', 'abnormal'],
    ['PET-CT and bone marrow', 'No spread', '', '—', 'normal'],
  ] },
  decision: {
    junior: ['What happens next for Aarav?', [
      ['A small biopsy, then chemo and focused radiation that protects his eye and vision', 'Exactly. Most children with this type are cured.', true],
      ['Remove the eye', 'Usually not needed.'],
      ['Antibiotics', 'Not an infection.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Biopsy without debulking, risk-based chemotherapy (VAC-based), conformal or proton radiation, ophthalmology and endocrine follow-up for late effects', 'Correct.', true],
      ['Orbital exenteration', 'Reserved for persistent or recurrent disease.'],
      ['Surgery alone', 'Not adequate.'],
    ]],
    wrap: 'Aarav’s eye settles back into place during treatment. He keeps his vision and wears his cape to every appointment.',
  },
  debrief: {
    science: 'Rhabdomyosarcoma comes from early cells meant to become skeletal muscle. It can grow almost anywhere, but in young children it often appears in the head and neck, including behind the eye.',
    pearl: 'Painless, progressive proptosis in a child: urgent MRI. Red, hot, painful and feverish suggests infection instead.',
    uncertainty: 'Proton radiation may lower long-term effects on growing tissues; long-term data are still being collected.',
    human: 'Aarav’s parents worried about how he’d look. The team showed them how treatment is designed to save his eye.',
    closing: 'A small space shows big changes early.',
  },
  founder: 'Teaching point: orbit anatomy, small round blue cell tumors, late effects of radiation.',
});

export const RETINOBLASTOMA = makeCase({
  code: 'CASE-170', slug: 'retinoblastoma', room: 'blood-cancer-center',
  title: 'The White Glow in the Photo', summary: 'In a family photo, one of baby Indira’s pupils glows white instead of red. Her grandmother insists something is wrong. She is right.',
  specialty: 'Pediatric Oncology and Ophthalmology', system: BC, minutes: [15, 25],
  patient: { name: 'Indira Bekova', age: '14 months', concern: 'White glow in one eye in photos', interests: ['Peekaboo', 'Bright lights'] },
  art: 'a 14-month-old Kazakh baby girl sitting on her grandmother’s lap in a blood and cancer center, the grandmother holding a printed family photo showing a white pupil reflex in one eye, an ophthalmologist with a light',
  opening: {
    scene: 'Indira’s grandmother noticed that in flash photos, Indira’s right pupil looks white while the left looks red. Lately Indira’s right eye drifts inward. She’s otherwise happy and developing well.',
    dialogue: 'In every photo, that eye shines like a cat’s.',
    narrator: 'A white pupil (leukocoria) in a young child is an emergency referral, even in a happy baby.',
    narratorRole: 'Pediatric ophthalmologist',
    speaker: 'Indira’s grandmother',
  },
  history: {
    min: 3, speaker: 'Indira’s grandmother',
    q: [
      ['How long have you noticed the white glow?', 'About two months.', 'Leukocoria.'],
      ['Does the eye wander?', 'It turns inward.', 'Strabismus can be the first sign.'],
      ['Has anyone in the family had eye cancer?', 'No.', 'Most unilateral cases are not inherited, but some are.'],
      ['Was she born early or given oxygen?', 'No, full term.', 'Retinopathy of prematurity is another cause.'],
      ['Any eye redness or pain?', 'No.', 'Usually painless.'],
    ],
  },
  exam: {
    text: 'The ophthalmologist examines Indira.',
    f: [['Red reflex, right eye', 'White', 'abnormal'], ['Red reflex, left eye', 'Normal red', 'normal'], ['Right eye alignment', 'Turns inward', 'abnormal'], ['Dilated exam (under anesthesia)', 'Chalky white tumor on retina of right eye; left eye normal', 'abnormal']],
    junior: ['What does a normal red reflex mean?', [
      ['Light reaches the back of the eye and reflects off healthy blood vessels', 'Right. White means something is blocking or replacing it.', true],
      ['The eye is tired', 'Not related.'],
      ['The flash was too bright', 'Should be red in both eyes.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Unilateral retinoblastoma with leukocoria and strabismus; check RB1 germline status', 'Correct.', true],
      ['Congenital cataract', 'Lens opacity; dilated exam shows a retinal tumor.'],
      ['Coats disease', 'Exudates, usually boys.'],
    ]],
  },
  model: {
    junior: {
      layers: [['rb', 'RB1 is a “brake” gene', 'It stops cells from dividing too much.'], ['hits', 'Both copies were knocked out in a retina cell', 'Two hits.'], ['tumor', 'The retina cell grows into a tumor', 'Retinoblastoma.'], ['white', 'The white tumor reflects the light', 'White glow.']],
      clues: [['photo', 'White pupil in photos', 'white', 'Tumor reflects light.'], ['turn', 'Eye turns in', 'tumor', 'Poor vision in that eye.'], ['exam', 'Chalky white mass on retina', 'tumor', 'The tumor.'], ['gene', 'RB1 testing', 'rb', 'Brake gene.'], ['one', 'Only one eye', 'hits', 'Probably both hits in one cell.']],
      wrap: 'Both copies of Indira’s RB1 brake gene were knocked out in one retina cell, so it grew into a white tumor that reflects light instead of the normal red.',
    },
    senior: {
      layers: [['twohit', 'Knudson two-hit hypothesis', 'Germline plus somatic, or two somatic hits.'], ['germ', 'Germline RB1 in about 15% of unilateral cases', 'Nearly all bilateral cases.'], ['local', 'Intraocular growth', 'Vitreous seeding, optic nerve invasion.'], ['second', 'Second cancers in germline carriers', 'Osteosarcoma, sarcomas, melanoma.']],
      clues: [['uni', 'Unilateral, single tumor', 'twohit', 'Likely somatic.'], ['test', 'Germline RB1 testing negative', 'germ', 'Lower sibling risk.'], ['calc', 'Calcification on ultrasound', 'local', 'Characteristic.'], ['mri', 'Optic nerve clear on MRI', 'local', 'Staging.'], ['avoidct', 'Avoid CT', 'second', 'Radiation-sensitive in germline carriers.']],
      wrap: 'Your model predicts cure with eye-directed therapy (intra-arterial chemo or enucleation depending on group) and a low risk of second cancers since germline testing is negative.',
    },
  },
  ddx: {
    junior: { options: [
      ['rb', 'Eye cancer (retinoblastoma)', 'leading', 'White pupil, eye turning in.'],
      ['cat', 'Cloudy lens (cataract)', 'possible', 'Also causes a white pupil.'],
      ['rop', 'Eye problem from prematurity', 'unlikely', 'She was full term.'],
    ] },
    senior: { options: [
      ['rb', 'Retinoblastoma', 'leading', 'Classic.'],
      ['coats', 'Coats disease', 'possible', 'Exudative; boys.'],
      ['pfv', 'Persistent fetal vasculature', 'possible', 'Small eye.'],
      ['cat', 'Congenital cataract', 'possible', 'Lens.'],
      ['toxo', 'Toxocariasis', 'possible', 'Older children, granuloma.'],
    ] },
  },
  labs: { r: [
    ['Eye exam under anesthesia', 'Large tumor in right eye; left normal', '', '—', 'abnormal'],
    ['Ocular ultrasound', 'Calcified intraocular mass', '', '—', 'abnormal'],
    ['MRI brain and orbits', 'Optic nerve clear; no pineal tumor', '', '—', 'normal'],
    ['Germline RB1 testing (blood)', 'No germline variant', '', '—', 'normal'],
  ] },
  decision: {
    junior: ['What is the main goal of treatment?', [
      ['Save her life first, then save the eye and vision if it’s safe', 'Exactly. That order matters.', true],
      ['Save the eye no matter what', 'Life comes first.'],
      ['Wait to see if it shrinks', 'It won’t shrink on its own.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Group-based therapy: intra-arterial or systemic chemo with focal therapy for salvageable eyes, enucleation for advanced unilateral disease; screen siblings if germline positive; regular exams of the other eye', 'Correct.', true],
      ['External beam radiation first-line', 'Avoided because of second cancers and facial growth effects.'],
      ['CT scans for staging', 'Avoid radiation; use MRI.'],
    ]],
    wrap: 'Indira’s tumor is advanced, so her right eye is removed and replaced with a prosthetic. She adapts quickly. Her grandmother’s photo saved her life.',
  },
  debrief: {
    science: 'RB1 is a tumor suppressor gene. A retina cell must lose both copies to become a tumor. Some children inherit one broken copy in every cell, so they need only one more “hit,” often in both eyes and at a younger age.',
    pearl: 'White pupil in photos or a new eye turn in a young child: urgent eye referral. Every well-baby visit includes a red reflex check.',
    uncertainty: 'Intra-arterial chemotherapy saves more eyes than before; long-term vision outcomes are still being studied.',
    human: 'Indira’s grandmother was told it was “just the flash” at first. Persistence mattered.',
    closing: 'Listen to the family; they see the child every day.',
  },
  founder: 'Teaching point: tumor suppressor genes and the two-hit model. Future SVG: two-hit hypothesis diagram (original).',
});

export const LCH = makeCase({
  code: 'CASE-171', slug: 'lch', room: 'blood-cancer-center',
  title: 'The Hole in the Skull', summary: 'Five-year-old Matías has a soft bump on his head and a stubborn scaly rash. An X-ray shows a punched-out hole in his skull.',
  specialty: 'Pediatric Hematology-Oncology', system: BC, minutes: [15, 25],
  patient: { name: 'Matías Ferreira', age: 5, concern: 'A tender bump on his head and a scalp rash', interests: ['Drawing dragons', 'Soccer'] },
  art: 'a 5-year-old Brazilian boy sitting in a blood and cancer center drawing a dragon, a small soft bump visible on the side of his head, a skull X-ray on a monitor showing a round punched-out hole, his mother beside him',
  opening: {
    scene: 'Matías has had a scaly, crusty rash on his scalp that his family treated as dandruff for months. Now he has a soft, tender bump on the side of his head. He’s also drinking and peeing a lot.',
    dialogue: 'The bump feels squishy, like there’s no bone underneath.',
    narrator: 'A punched-out skull lesion plus a stubborn rash points to a disease of immune cells called histiocytes.',
    narratorRole: 'Pediatric hematologist-oncologist',
    speaker: 'Matías’s mother',
  },
  history: {
    min: 3, speaker: 'Matías’s mother',
    q: [
      ['How long has the rash been there?', 'Months. Shampoos don’t help.', 'Seborrheic-like rash resistant to treatment.'],
      ['Is he thirstier than usual?', 'He drinks all day and wets the bed again.', 'Diabetes insipidus from pituitary involvement.'],
      ['Any ear drainage?', 'His ear has drained twice.', 'Mastoid involvement.'],
      ['Any fevers or weight loss?', 'No.', 'Single-system vs multi-system.'],
      ['Did he hit his head?', 'No.', 'No trauma.'],
    ],
  },
  exam: {
    text: 'The hematologist-oncologist examines Matías.',
    f: [['Skull', 'Soft, tender bump over right parietal bone', 'abnormal'], ['Scalp', 'Scaly, crusted rash with tiny red-brown bumps', 'abnormal'], ['Right ear', 'Some drainage', 'abnormal'], ['Liver and spleen', 'Normal', 'normal'], ['Hydration', 'Mildly dry', 'note']],
    junior: ['Why might Matías be so thirsty?', [
      ['The same disease may be affecting the gland that controls water balance in his brain', 'Right. That gland is the pituitary.', true],
      ['He eats too much salt', 'Not the pattern.'],
      ['He has a cold', 'No.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Multisystem Langerhans cell histiocytosis: lytic skull lesion, skin, ear and central diabetes insipidus', 'Correct.', true],
      ['Seborrheic dermatitis alone', 'Doesn’t explain bone and pituitary.'],
      ['Metastatic neuroblastoma', 'Different picture; biopsy distinguishes.'],
    ]],
  },
  model: {
    junior: {
      layers: [['cell', 'Immune cells called histiocytes grow too much', 'LCH cells.'], ['bone', 'They eat away bone', 'Hole in the skull.'], ['skin', 'They gather in skin', 'Scaly rash.'], ['gland', 'They can reach the pituitary', 'Too much peeing and thirst.']],
      clues: [['bump', 'Soft skull bump', 'bone', 'Bone hole.'], ['rash', 'Stubborn scalp rash', 'skin', 'Skin involvement.'], ['thirst', 'Very thirsty, bedwetting', 'gland', 'Pituitary.'], ['xray', 'Punched-out hole on X-ray', 'bone', 'Lytic lesion.'], ['cd1a', 'CD1a cells on biopsy', 'cell', 'LCH cells.']],
      wrap: 'Immune cells called histiocytes built up in Matías’s skull bone, skin and pituitary gland. They ate a hole in bone, caused a rash, and disrupted his body’s water control.',
    },
    senior: {
      layers: [['mapk', 'MAPK pathway activation (often BRAF V600E)', 'Myeloid neoplasia.'], ['lch', 'CD1a+/CD207+ LCH cells', 'Birbeck granules.'], ['lytic', 'Lytic bone lesions', 'Skull most common.'], ['cns', 'Pituitary infiltration', 'Central DI; CNS-risk lesions.']],
      clues: [['cd', 'CD1a and langerin positive', 'lch', 'Diagnostic.'], ['braf', 'BRAF V600E', 'mapk', 'Driver.'], ['punched', 'Punched-out skull lesion', 'lytic', 'Classic.'], ['di', 'Low urine osmolality, high sodium, thickened stalk on MRI', 'cns', 'Central DI.'], ['ear', 'Mastoid involvement', 'cns', 'CNS-risk site.']],
      wrap: 'Your model predicts response to systemic therapy (vinblastine and prednisone, or targeted therapy in some cases), with DI often permanent and needing desmopressin.',
    },
  },
  ddx: {
    junior: { options: [
      ['lch', 'Histiocyte disease (LCH)', 'leading', 'Skull hole, rash, thirst.'],
      ['dandruff', 'Just dandruff', 'unlikely', 'Doesn’t explain the bump.'],
      ['infection', 'Bone infection', 'possible', 'Usually fever.'],
    ] },
    senior: { options: [
      ['lch', 'Multisystem LCH', 'leading', 'Classic triad elements.'],
      ['nb', 'Metastatic neuroblastoma', 'possible', 'Lytic lesions.'],
      ['om', 'Osteomyelitis', 'possible', 'Fever.'],
      ['dermoid', 'Dermoid cyst', 'possible', 'No lysis, no systemic features.'],
      ['germ', 'Germinoma', 'possible', 'Pituitary stalk lesion with DI.'],
    ] },
  },
  labs: { r: [
    ['Skull X-ray', 'Round punched-out lytic lesion with sharp edges', '', '—', 'abnormal'],
    ['Skeletal survey', 'Mastoid lesion; others clear', '', '—', 'abnormal'],
    ['Serum sodium', '148', 'mmol/L', '135–145', 'high'],
    ['Urine osmolality', '120', 'mOsm/kg', '>300 when dry', 'low'],
    ['Pituitary MRI', 'Thickened stalk, absent posterior bright spot', '', '—', 'abnormal'],
    ['Lesion biopsy', 'CD1a+, CD207+ cells; BRAF V600E', '', '—', 'abnormal'],
  ] },
  decision: {
    junior: ['What helps Matías?', [
      ['Medicine to calm the histiocytes, plus a hormone spray to fix the thirst', 'Exactly. Two problems, two treatments.', true],
      ['Dandruff shampoo', 'Not enough.'],
      ['Surgery on the brain', 'Not needed.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Systemic therapy with vinblastine and prednisone (targeted BRAF/MEK inhibitors in refractory cases), desmopressin for DI, endocrine and neurology follow-up for late effects', 'Correct.', true],
      ['Local curettage only', 'For single-site bone disease, not multisystem.'],
      ['Observation', 'Not for multisystem with CNS-risk.'],
    ]],
    wrap: 'Matías starts treatment and desmopressin. His bump shrinks, his rash clears, and he stops waking at night to drink.',
  },
  debrief: {
    science: 'Langerhans cell histiocytosis is a disease of myeloid immune cells driven by signals that keep them growing. They collect in bone, skin, pituitary and other organs, causing damage where they gather.',
    pearl: 'Punched-out skull lesion, stubborn scalp rash, ear drainage, or new thirst and peeing in a child: think LCH.',
    uncertainty: 'LCH is now considered a myeloid neoplasm; whether to use targeted therapy earlier is being studied.',
    human: 'Matías’s mom thought she was failing at dandruff care. The team assured her this was not her fault.',
    closing: 'A rash can be a window to the rest of the body.',
  },
  founder: 'Teaching point: myeloid neoplasms, MAPK signaling, central DI. Pairs with endocrine cases (water balance) from batch 1.',
});

export const FEBRILE_NEUTROPENIA = makeCase({
  code: 'CASE-172', slug: 'febrile-neutropenia', room: 'emergency-department', emergency: true,
  title: 'A Fever During Chemo', summary: 'Eleven-year-old Leilani is getting chemo for leukemia. Tonight she has a fever of 38.6 °C. In her case, every minute counts.',
  specialty: 'Pediatric Emergency Medicine and Oncology', system: BC, minutes: [15, 25],
  patient: { name: 'Leilani Kahale', age: 11, concern: 'Fever during chemotherapy', interests: ['Hula', 'Ukulele'] },
  art: 'an 11-year-old Native Hawaiian girl with a bald head wearing a flower-print headband in an emergency department, a nurse accessing her chest port, an IV antibiotic bag hanging, her mother holding her ukulele',
  opening: {
    scene: 'Leilani is in the middle of chemotherapy for acute lymphoblastic leukemia. She had chemo 9 days ago. Tonight her temperature is 38.6 °C and she has chills. She has a central line port in her chest.',
    dialogue: 'The oncology team said to come right away if she ever had a fever.',
    narrator: 'With almost no neutrophils, a fever may be the only sign of a serious infection.',
    narratorRole: 'Pediatric emergency physician',
    speaker: 'Leilani’s mother',
  },
  history: {
    min: 3, speaker: 'Leilani’s mother',
    q: [
      ['When was her last chemo?', 'Nine days ago.', 'Nadir often around 7 to 14 days.'],
      ['Does she have a central line?', 'A port in her chest.', 'Line infections are common.'],
      ['Any cough, belly pain, mouth sores or diarrhea?', 'Some mouth sores.', 'Mucositis opens a door for bacteria.'],
      ['Any redness at the port?', 'No.', 'Absence doesn’t rule out line infection.'],
      ['Did you take her temperature in her bottom?', 'No, under her tongue.', 'No rectal temperatures in neutropenic patients.'],
    ],
  },
  exam: {
    text: 'The emergency physician examines Leilani.',
    f: [['Temperature', '38.6 °C', 'high'], ['Heart rate', '128', 'high'], ['Blood pressure', '98/58', 'note'], ['Mouth', 'Several ulcers', 'abnormal'], ['Port site', 'No redness', 'normal'], ['Capillary refill', '3 seconds', 'note']],
    junior: ['Why is a fever so serious for Leilani?', [
      ['Chemo lowered her germ-fighting white cells, so an infection can spread fast without the usual signs', 'Right. Fever may be the only warning.', true],
      ['Fevers always mean cancer is back', 'Not true.'],
      ['Fevers are never serious', 'Here it’s an emergency.'],
    ]],
    senior: ['What is the first priority?', [
      ['Empiric broad-spectrum IV antibiotics within 60 minutes of arrival, after blood cultures from the line, without waiting for the CBC', 'Correct.', true],
      ['Wait for the ANC to decide', 'Don’t delay antibiotics.'],
      ['Rectal temperature to confirm', 'Avoid rectal procedures.'],
    ]],
  },
  model: {
    junior: {
      layers: [['chemo', 'Chemo stops fast-dividing cells', 'Including the white cell factory.'], ['low', 'Neutrophils drop very low', 'Germ fighters gone.'], ['door', 'Mouth sores and a port open doors for germs', 'Ways in.'], ['fever', 'Fever may be the only sign', 'Act fast.']],
      clues: [['nine', 'Chemo 9 days ago', 'chemo', 'Lowest counts now.'], ['anc', 'Neutrophils 100', 'low', 'Very low.'], ['sores', 'Mouth sores', 'door', 'Entry point.'], ['port', 'Chest port', 'door', 'Entry point.'], ['temp', 'Fever 38.6', 'fever', 'Warning sign.']],
      wrap: 'Chemo paused Leilani’s white cell factory, so her germ-fighting neutrophils are very low. Mouth sores and her port give germs a way in, and fever may be the only warning before an infection spreads.',
    },
    senior: {
      layers: [['nadir', 'Chemotherapy nadir', 'ANC under 500.'], ['barrier', 'Mucosal and line barrier breach', 'Viridans strep, gram negatives, staph.'], ['blunted', 'Blunted inflammatory signs', 'No pus, minimal infiltrates.'], ['sepsis', 'Risk of rapid progression to septic shock', 'Gram-negative bacteremia.']],
      clues: [['anc', 'ANC 100', 'nadir', 'Profound neutropenia.'], ['muc', 'Mucositis', 'barrier', 'Viridans strep risk.'], ['hr', 'Tachycardia, borderline BP', 'sepsis', 'Early sepsis.'], ['crt', 'Capillary refill 3 s', 'sepsis', 'Perfusion.'], ['cx', 'Blood culture grows E. coli', 'sepsis', 'Gram-negative.']],
      wrap: 'Your model predicts improvement with anti-pseudomonal beta-lactam within an hour, fluid resuscitation if needed, and admission until afebrile with count recovery.',
    },
  },
  ddx: {
    junior: { options: [
      ['bact', 'Blood infection from bacteria', 'leading', 'Must be treated right away.'],
      ['virus', 'A virus', 'possible', 'Still needs antibiotics until bacteria ruled out.'],
      ['line', 'Port infection', 'cantmiss', 'Cultures from the port.'],
    ] },
    senior: { options: [
      ['fn', 'Febrile neutropenia with bacteremia', 'leading', 'Treat empirically.'],
      ['clabsi', 'Central line–associated bloodstream infection', 'cantmiss', 'Line cultures.'],
      ['typhl', 'Typhlitis', 'possible', 'Right lower belly pain.'],
      ['fungal', 'Invasive fungal infection', 'possible', 'Persistent fever after 4 to 7 days.'],
      ['viral', 'Viral infection', 'possible', 'Respiratory panel.'],
    ] },
  },
  labs: { r: [
    ['White cells', '0.4', '× 10³/µL', '4.5–13.5', 'low'],
    ['Absolute neutrophil count', '100', '/µL', '>1500', 'low'],
    ['Hemoglobin', '8.2', 'g/dL', '11.5–15.5', 'low'],
    ['Platelets', '22', '× 10³/µL', '150–450', 'low'],
    ['Lactate', '2.4', 'mmol/L', '<2', 'high'],
    ['Blood culture (port)', 'Gram-negative rods; E. coli', '', 'no growth', 'abnormal'],
  ] },
  decision: {
    junior: ['What does Leilani need first?', [
      ['Strong IV antibiotics within an hour, cultures first from her port, fluids and close watching', 'Exactly. Speed saves lives.', true],
      ['Fever medicine and go home', 'Not safe.'],
      ['Wait for blood counts', 'Don’t wait.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Blood cultures from each lumen, cefepime (or piperacillin-tazobactam) within 60 minutes, add vancomycin for hemodynamic instability or suspected line or skin infection, fluid bolus, admit to oncology', 'Correct.', true],
      ['Oral antibiotics at home', 'Not for high-risk, unstable patients.'],
      ['Remove the port immediately', 'Only for specific organisms or persistent bacteremia.'],
    ]],
    wrap: 'Leilani gets cefepime within 30 minutes and a fluid bolus. Her blood grows E. coli, which is sensitive. Her counts recover and she goes home five days later.',
  },
  debrief: {
    science: 'Chemotherapy kills fast-dividing cells, including those that make neutrophils. At the lowest point, the body can’t form pus or fight bacteria normally, so infection can spread to the blood quickly, often with only a fever.',
    pearl: 'Fever in a child on chemo is an emergency: antibiotics within 60 minutes. Never take a rectal temperature in a neutropenic child.',
    uncertainty: 'Some low-risk patients can be managed with oral antibiotics; how best to pick them is still studied.',
    human: 'Leilani’s family had a “go bag” packed. Teaching families what to do saves time.',
    closing: 'In neutropenia, the clock is the treatment.',
  },
  founder: 'Teaching point: neutropenia, sepsis time-to-antibiotics quality metric. Pairs with Minh (AML, CASE-071).',
});
