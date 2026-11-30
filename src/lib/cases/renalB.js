import { makeCase } from './kit';

// Kidney and rheumatology cases, part B. Values are illustrative teaching values.

const KU = 'Kidneys & Urinary Tract';

export const DI = makeCase({
  code: 'CASE-238', slug: 'di', room: 'childrens-clinic',
  title: 'Always Thirsty, Always Peeing', summary: 'Since a bike crash with a head injury, nine-year-old Quentin drinks gallons of water and pees constantly, even at night. His blood sugar is normal.',
  specialty: 'Pediatric Endocrinology', system: 'Hormones & Metabolism', minutes: [15, 25],
  patient: { name: 'Quentin Harlow', age: 9, concern: 'Extreme thirst and peeing after a head injury', interests: ['BMX', 'Space facts'] },
  art: 'a 9-year-old white boy holding a huge water jug in a children’s clinic, a urine sample cup with very clear pale urine, a pediatric endocrinologist reviewing labs with his father, a BMX helmet on the chair',
  opening: {
    scene: 'Three weeks after a bike crash with a skull fracture, Quentin is drinking over 4 liters of water a day, wakes every two hours to pee and wets the bed for the first time in years. He prefers ice water above all.',
    dialogue: 'He gets up all night for water. He’s never done that.',
    narrator: 'Huge amounts of dilute urine with normal blood sugar point to a water-balance hormone problem.',
    narratorRole: 'Pediatric endocrinologist',
    speaker: 'Quentin’s father',
  },
  history: {
    min: 3, speaker: 'Quentin’s father',
    q: [
      ['How much does he drink?', 'Over 4 liters a day.', 'Polydipsia.'],
      ['Is his urine very pale?', 'Like water.', 'Dilute urine.'],
      ['When did it start?', 'After the crash.', 'Pituitary stalk injury.'],
      ['Any weight loss or headache?', 'Mild headaches.', 'Check other pituitary hormones.'],
      ['Any medicines?', 'No.', 'Lithium can cause nephrogenic DI.'],
    ],
  },
  exam: {
    text: 'The endocrinologist examines Quentin.',
    f: [['Hydration', 'Mildly dry mouth', 'note'], ['Growth', 'Normal', 'normal'], ['Vision fields', 'Normal', 'normal'], ['Healed scalp wound', 'Present', 'note']],
    junior: ['What does the hormone ADH normally do?', [
      ['Tells the kidneys to hold on to water', 'Right. Without it, water pours out.', true],
      ['Makes you hungry', 'No.'],
      ['Controls blood sugar', 'That’s insulin.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Central diabetes insipidus after traumatic pituitary stalk injury; confirm with water deprivation test and desmopressin response', 'Correct.', true],
      ['Primary polydipsia', 'Sodium would be low-normal and urine concentrates with deprivation.'],
      ['Diabetes mellitus', 'Glucose normal.'],
    ]],
  },
  model: {
    junior: {
      layers: [['brain', 'The brain makes ADH (water-saving hormone)', 'Released by the pituitary.'], ['injury', 'The head injury damaged the pituitary stalk', 'Little ADH released.'], ['kidney', 'Kidneys can’t save water', 'Pee is like water.'], ['thirst', 'Thirst kicks in to make up', 'Drinking all day.']],
      clues: [['crash', 'Skull fracture', 'injury', 'Damage.'], ['pale', 'Water-clear urine', 'kidney', 'Dilute.'], ['na', 'Sodium slightly high', 'thirst', 'Losing water.'], ['ddavp', 'Better after ADH medicine', 'brain', 'Missing hormone.'], ['ice', 'Craves ice water', 'thirst', 'Classic.']],
      wrap: 'Quentin’s head injury damaged the stalk that releases ADH, the water-saving hormone. His kidneys can’t hold water, so his urine is like water and thirst drives him to drink all day.',
    },
    senior: {
      layers: [['adh', 'Deficient vasopressin release', 'Posterior pituitary.'], ['v2', 'No V2-mediated aquaporin insertion', 'Collecting duct.'], ['polyuria', 'Hypotonic polyuria', 'Urine osm low.'], ['sodium', 'Hypernatremia if access to water is limited', 'Danger.']],
      clues: [['uosm', 'Urine osm 110 with serum Na 147', 'polyuria', 'Inappropriately dilute.'], ['wdt', 'No concentration with water deprivation', 'adh', 'DI.'], ['ddavpl', 'Urine osm rises over 50% with desmopressin', 'v2', 'Central, not nephrogenic.'], ['mri', 'Absent posterior pituitary bright spot', 'adh', 'Imaging.'], ['trauma', 'Recent trauma', 'adh', 'Cause.']],
      wrap: 'Your model predicts control with desmopressin, while watching for low sodium if he keeps drinking too much on the medicine.',
    },
  },
  ddx: {
    junior: { options: [
      ['di', 'Missing water-saving hormone (diabetes insipidus)', 'leading', 'Started after head injury, very pale urine.'],
      ['dm', 'Type 1 diabetes', 'unlikely', 'Blood sugar is normal.'],
      ['habit', 'Drinking too much by habit', 'possible', 'Water test tells.'],
    ] },
    senior: { options: [
      ['cdi', 'Central DI', 'leading', 'Classic.'],
      ['ndi', 'Nephrogenic DI', 'possible', 'No response to desmopressin.'],
      ['pp', 'Primary polydipsia', 'possible', 'Low-normal sodium.'],
      ['lch', 'LCH or germinoma', 'possible', 'Stalk thickening; check if no trauma.'],
      ['dm', 'Diabetes mellitus', 'unlikely', 'Normal glucose.'],
    ] },
  },
  labs: { r: [
    ['Serum sodium', '147', 'mmol/L', '135–145', 'high'],
    ['Urine osmolality', '110', 'mOsm/kg', '>600 when dehydrated', 'low'],
    ['Glucose', '88', 'mg/dL', '70–110', 'normal'],
    ['Water deprivation test', 'Urine stays dilute; rises after desmopressin', '', '—', 'abnormal'],
    ['Other pituitary hormones', 'Normal', '', 'normal', 'normal'],
  ] },
  decision: {
    junior: ['What helps Quentin?', [
      ['A medicine that replaces ADH, and drinking only when thirsty', 'Exactly.', true],
      ['Limit water severely', 'Dangerous without the hormone.'],
      ['Insulin', 'Not diabetes mellitus.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Desmopressin titrated to allow one breakthrough urination daily, drink to thirst, monitor sodium, check anterior pituitary hormones, emergency plan for illness', 'Correct.', true],
      ['Thiazide as first-line', 'Used for nephrogenic DI.'],
      ['Free water restriction without treatment', 'Risk of hypernatremia.'],
    ]],
    wrap: 'Quentin starts desmopressin. He sleeps through the night again and goes back to BMX with a new helmet.',
  },
  debrief: {
    science: 'ADH is made in the brain and released by the pituitary. It tells the kidneys to insert water channels so water returns to the blood. Without ADH, large amounts of dilute urine pour out.',
    pearl: 'Lots of very dilute urine with normal glucose: think diabetes insipidus. Central DI responds to desmopressin; nephrogenic DI does not.',
    uncertainty: 'Some post-traumatic DI recovers over months; others are permanent.',
    human: 'Quentin was embarrassed about bedwetting. Knowing it had a medical cause relieved him.',
    closing: 'One hormone controls a river.',
  },
  founder: 'Teaching point: ADH and aquaporins (homeostasis Senior Unit 2). Pairs with Matías (LCH with DI) and Chioma (SIADH, CASE-076).',
});

export const HYPERKALEMIA = makeCase({
  code: 'CASE-239', slug: 'hyperkalemia', room: 'emergency-department', emergency: true,
  title: 'Peaked T Waves', summary: 'Sixteen-year-old Moses has chronic kidney disease and missed dialysis because his ride fell through. He feels weak and his heart rhythm looks dangerous.',
  specialty: 'Pediatric Emergency Medicine and Nephrology', system: KU, minutes: [15, 25],
  patient: { name: 'Moses Adeyemi', age: 16, concern: 'Weakness after missed dialysis', interests: ['Chess', 'Afrobeats'] },
  art: 'a 16-year-old Nigerian American teen boy with a dialysis catheter in his chest on an emergency department stretcher, a cardiac monitor showing tall peaked T waves, a nurse hanging IV calcium, his aunt nearby',
  opening: {
    scene: 'Moses has kidney failure from a birth defect and gets dialysis three times a week. He missed two sessions because of transportation problems. Today he feels weak and tingly, and his legs feel heavy.',
    dialogue: 'My legs feel like jelly.',
    narrator: 'Potassium builds up when kidneys can’t remove it. High potassium can stop the heart.',
    narratorRole: 'Pediatric nephrologist',
  },
  history: {
    min: 3,
    q: [
      ['When was your last dialysis?', 'Five days ago.', 'Missed two sessions.'],
      ['What have you been eating?', 'Lots of bananas and fries.', 'High-potassium foods.'],
      ['Any palpitations?', 'My heart feels skippy.', 'Arrhythmia.'],
      ['Why did you miss dialysis?', 'My ride didn’t come.', 'Social barrier.'],
      ['Any new medicines?', 'No.', 'ACE inhibitors and some drugs raise potassium.'],
    ],
  },
  exam: {
    text: 'The emergency physician examines Moses.',
    f: [['Heart rate', '52, irregular', 'abnormal'], ['Leg strength', 'Weak', 'abnormal'], ['Swelling', 'Ankle edema', 'abnormal'], ['Blood pressure', '158/96', 'high'], ['ECG', 'Tall peaked T waves, wide QRS', 'abnormal']],
    junior: ['Why is high potassium dangerous?', [
      ['It disrupts the electrical signals that make the heart beat', 'Right.', true],
      ['It makes you hungry', 'No.'],
      ['It causes fever', 'No.'],
    ]],
    senior: ['What is the first treatment?', [
      ['IV calcium to stabilize the heart membrane, then shift potassium into cells (insulin with glucose, albuterol) and remove it (dialysis)', 'Correct.', true],
      ['Wait for repeat potassium', 'ECG changes mean act now.'],
      ['Potassium binder by mouth alone', 'Too slow.'],
    ]],
  },
  model: {
    junior: {
      layers: [['kidneys', 'Kidneys normally remove extra potassium', 'His don’t work.'], ['missed', 'Missed dialysis and high-potassium foods', 'Potassium piles up.'], ['membrane', 'High potassium changes cell electricity', 'Heart and muscles.'], ['danger', 'Slow, wide heartbeats', 'Can stop the heart.']],
      clues: [['dialysis', 'Missed two sessions', 'missed', 'Buildup.'], ['banana', 'Bananas and fries', 'missed', 'Extra potassium.'], ['k', 'Potassium 7.4', 'membrane', 'Very high.'], ['ecg', 'Peaked T waves', 'danger', 'Heart effect.'], ['weak', 'Weak legs', 'membrane', 'Muscle effect.']],
      wrap: 'Moses’s kidneys can’t remove potassium, and he missed dialysis while eating high-potassium foods. Potassium piled up, changing the electricity of his heart and muscles.',
    },
    senior: {
      layers: [['excretion', 'Absent renal potassium excretion', 'ESKD.'], ['rmp', 'Depolarized resting membrane potential', 'Sodium channel inactivation.'], ['ecgs', 'ECG progression', 'Peaked T, flat P, wide QRS, sine wave.'], ['treat', 'Stabilize, shift, remove', 'Three-step approach.']],
      clues: [['kl', 'K 7.4', 'excretion', 'Severe.'], ['qrs', 'QRS 140 ms', 'ecgs', 'Advanced.'], ['acid', 'Bicarbonate 14', 'excretion', 'Acidosis shifts K out.'], ['bradyl', 'Bradycardia', 'rmp', 'Conduction.'], ['bun', 'BUN 110', 'excretion', 'Uremia.']],
      wrap: 'Your model predicts ECG normalization within minutes of calcium, a drop in potassium with insulin and albuterol, and definitive removal by urgent dialysis.',
    },
  },
  ddx: {
    junior: { options: [
      ['hyperk', 'Dangerously high potassium', 'leading', 'Missed dialysis, peaked T waves.'],
      ['fluid', 'Too much fluid', 'possible', 'Also from missed dialysis.'],
      ['heart', 'Heart disease', 'possible', 'Rhythm problem is from potassium.'],
    ] },
    senior: { options: [
      ['hk', 'Severe hyperkalemia from missed dialysis', 'leading', 'Classic.'],
      ['pseudo', 'Pseudohyperkalemia from hemolyzed sample', 'unlikely', 'ECG changes are real.'],
      ['uremia', 'Uremic pericarditis', 'possible', 'Rub, effusion.'],
      ['volume', 'Volume overload', 'possible', 'Coexists.'],
    ] },
  },
  labs: { r: [
    ['Potassium', '7.4', 'mmol/L', '3.5–5.0', 'high'],
    ['Bicarbonate', '14', 'mmol/L', '22–28', 'low'],
    ['BUN', '110', 'mg/dL', '7–20', 'high'],
    ['Creatinine', '9.8', 'mg/dL', '0.5–1.0', 'high'],
    ['ECG', 'Peaked T waves, flattened P, QRS 140 ms', '', '—', 'abnormal'],
  ] },
  decision: {
    junior: ['What does Moses need right now, and how do we prevent this?', [
      ['IV calcium to protect his heart, medicines to move potassium into cells, urgent dialysis, and help arranging reliable rides', 'Exactly. Medicine and social support.', true],
      ['Eat more bananas', 'More potassium.'],
      ['Go home and rest', 'Life-threatening.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['IV calcium gluconate, insulin with dextrose, nebulized albuterol, consider bicarbonate for acidosis, urgent hemodialysis, continuous monitoring; social work for transportation, dietitian review, transplant evaluation', 'Correct.', true],
      ['Sodium polystyrene alone', 'Too slow and unreliable.'],
      ['IV potassium-containing fluids', 'Harmful.'],
    ]],
    wrap: 'Moses’s ECG normalizes after calcium, and urgent dialysis lowers his potassium. A social worker sets up medical transport. He’s also added to the transplant list.',
  },
  debrief: {
    science: 'Cells keep potassium high inside and low outside, creating the voltage that lets heart and muscle cells fire. When blood potassium rises, that voltage changes and heart signals slow and spread abnormally.',
    pearl: 'High potassium with ECG changes: calcium first to protect the heart, then shift and remove. Always look for why: missed dialysis, medicines, acidosis.',
    uncertainty: 'Newer potassium binders may help prevent emergencies; their role in teens is still being studied.',
    human: 'Moses missed dialysis because of a ride, not carelessness. Fixing the barrier is part of the treatment.',
    closing: 'Social problems can become medical emergencies.',
  },
  founder: 'Teaching point: membrane potential and potassium (Senior Unit 9 electric body). Pairs with Jordan (HCM) and Nadira (LQTS) for an ECG conference.',
});

export const ENURESIS = makeCase({
  code: 'CASE-240', slug: 'enuresis', room: 'childrens-clinic',
  title: 'Wet Sheets at Seven', summary: 'Seven-year-old Fitzgerald still wets the bed most nights. He’s dry during the day. He’s been invited to his first sleepover and is terrified.',
  specialty: 'General Pediatrics', system: KU, minutes: [10, 15],
  patient: { name: 'Fitzgerald Okoro-Lane', age: 7, concern: 'Bedwetting most nights', interests: ['Lego Star Wars', 'Swimming'] },
  art: 'a 7-year-old boy of mixed Nigerian and Irish heritage sitting in a children’s clinic hugging a sleeping bag, a simple drawing of a bladder alarm and a sticker chart on the table, his father smiling encouragingly',
  opening: {
    scene: 'Fitzgerald has never been dry at night for more than a few days. He’s dry during the day, poops daily and has no pain peeing. His dad wet the bed until age 9. A sleepover is in three weeks.',
    dialogue: 'What if I wet the sleeping bag and everyone finds out?',
    narrator: 'Bedwetting is common and usually not a disease. It runs in families and gets better with time and support.',
    narratorRole: 'Pediatrician',
  },
  history: {
    min: 3,
    q: [
      ['Has he ever been dry at night for 6 months?', 'Never.', 'Primary enuresis.'],
      ['Any daytime accidents or urgency?', 'No.', 'Monosymptomatic.'],
      ['Any constipation?', 'No.', 'Constipation worsens it.'],
      ['Is he very thirsty or losing weight?', 'No.', 'Rule out diabetes.'],
      ['Does anyone in the family have this?', 'Me, until 9.', 'Strong family link.'],
      ['Does he snore?', 'No.', 'Sleep apnea can contribute.'],
    ],
  },
  exam: {
    text: 'The pediatrician examines Fitzgerald.',
    f: [['Growth', 'Normal', 'normal'], ['Back', 'Normal, no dimple or tuft', 'normal'], ['Belly', 'Soft', 'normal'], ['Genitals', 'Normal', 'normal'], ['Leg reflexes', 'Normal', 'normal']],
    junior: ['Why do some kids wet the bed?', [
      ['They make lots of urine at night, have a small bladder at night or sleep very deeply', 'Right. A mix of reasons, not laziness.', true],
      ['They’re being lazy', 'Not true.'],
      ['They drink too much soda only', 'Not the main reason.'],
    ]],
    senior: ['What is the only routine test needed?', [
      ['Urinalysis to exclude glucose (diabetes) or dilute urine and infection', 'Correct.', true],
      ['Spinal MRI', 'Only with neuro or back findings.'],
      ['Renal ultrasound', 'Not for monosymptomatic enuresis.'],
    ]],
  },
  model: {
    junior: {
      layers: [['urine', 'He makes lots of urine at night', 'Less ADH at night.'], ['bladder', 'His bladder holds less at night', 'Fills up.'], ['wake', 'He sleeps too deeply to wake', 'Doesn’t feel the signal.'], ['family', 'It runs in families and improves with age', 'Most outgrow it.']],
      clues: [['dad', 'Dad wet the bed', 'family', 'Inherited.'], ['day', 'Dry in the day', 'bladder', 'Normal daytime.'], ['ua', 'Normal urine test', 'urine', 'No diabetes.'], ['deep', 'Hard to wake', 'wake', 'Deep sleep.'], ['age', 'Age 7', 'family', 'Common.']],
      wrap: 'Fitzgerald makes extra urine at night, his bladder holds less at night and he sleeps too deeply to wake up. It runs in his family and usually improves with time.',
    },
    senior: {
      layers: [['nocpoly', 'Nocturnal polyuria', 'Reduced nighttime vasopressin surge.'], ['capacity', 'Reduced nocturnal bladder capacity', 'Detrusor overactivity at night.'], ['arousal', 'Impaired arousal', 'Central factor.'], ['natural', 'Spontaneous resolution about 15% per year', 'Natural history.']],
      clues: [['primary', 'Primary monosymptomatic', 'nocpoly', 'Type.'], ['ua', 'Normal specific gravity and glucose', 'nocpoly', 'Excludes DI and DM.'], ['diary', 'Wet diaper weight shows large volumes', 'nocpoly', 'Desmopressin may help.'], ['fam', 'Paternal history', 'natural', 'Genetic.'], ['nored', 'No red flags', 'arousal', 'Benign.']],
      wrap: 'Your model predicts success with an enuresis alarm (best long-term) or desmopressin for sleepovers.',
    },
  },
  ddx: {
    junior: { options: [
      ['ne', 'Normal bedwetting that runs in families', 'leading', 'Dry by day, dad had it.'],
      ['dm', 'Diabetes', 'unlikely', 'Normal urine test.'],
      ['uti', 'Urine infection', 'unlikely', 'No pain or daytime symptoms.'],
    ] },
    senior: { options: [
      ['pme', 'Primary monosymptomatic enuresis', 'leading', 'Classic.'],
      ['dm', 'Diabetes mellitus or insipidus', 'unlikely', 'Normal urinalysis.'],
      ['osa', 'Obstructive sleep apnea', 'possible', 'Snoring.'],
      ['bbd', 'Bowel-bladder dysfunction', 'unlikely', 'No constipation.'],
      ['neuro', 'Spinal dysraphism', 'unlikely', 'Normal exam.'],
    ] },
  },
  labs: { r: [
    ['Urinalysis', 'Normal; no glucose, normal concentration', '', 'normal', 'normal'],
  ] },
  decision: {
    junior: ['What helps Fitzgerald, including at the sleepover?', [
      ['A bedwetting alarm at home, praise for dry nights, and a medicine for the sleepover night', 'Exactly. No punishment, lots of support.', true],
      ['Punish wet nights', 'Makes it worse.'],
      ['No drinks after lunch', 'Too restrictive; limit evening drinks only.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Reassurance and demystification, limit evening fluids and void before bed, enuresis alarm for 2 to 3 months, desmopressin (with fluid restriction after dose) for sleepovers, no punishment', 'Correct.', true],
      ['Oxybutynin first-line', 'For daytime bladder overactivity.'],
      ['Imaging', 'Not needed.'],
    ]],
    wrap: 'Fitzgerald uses an alarm and is dry most nights by 10 weeks. He takes desmopressin for the sleepover and has a great time.',
  },
  debrief: {
    science: 'Staying dry at night needs three things: making less urine at night (ADH), a bladder that holds enough, and waking when it’s full. Children develop these at different ages, and it runs in families.',
    pearl: 'Bedwetting in a child who’s dry by day with normal exam: check urinalysis only. Alarms work best long-term. Never punish.',
    uncertainty: 'Why some children respond to alarms and others to desmopressin isn’t fully predictable.',
    human: 'Fitzgerald’s dad told him about his own bedwetting. That shared story mattered more than any medicine.',
    closing: 'Shame is never a treatment.',
  },
  founder: 'Teaching point: ADH day-night rhythm, normal development. Pairs with Quentin (DI) on ADH.',
});

export const HSP = makeCase({
  code: 'CASE-241', slug: 'hsp', room: 'childrens-clinic',
  title: 'A Rash on the Legs and Swollen Ankles', summary: 'Six-year-old Ivana has raised purple spots on her legs and bottom, swollen ankles and belly pain after a cold. Her platelets are normal.',
  specialty: 'Pediatric Rheumatology and Nephrology', system: KU, minutes: [15, 25],
  patient: { name: 'Ivana Novak', age: 6, concern: 'Purple rash on legs, ankle swelling and belly pain', interests: ['Painting', 'Puppies'] },
  art: 'a 6-year-old Croatian American girl sitting on an exam table in a children’s clinic with raised purple spots on her lower legs and puffy ankles, a pediatrician gently pressing a spot that doesn’t fade, her mother beside her',
  opening: {
    scene: 'A week after a cold, Ivana developed raised purple spots on her legs and bottom. Her ankles are swollen and sore, and she has crampy belly pain. She’s otherwise playful.',
    dialogue: 'The spots don’t go away when I press them.',
    narrator: 'Purple spots you can feel, on the legs, with normal platelets point to inflamed small blood vessels.',
    narratorRole: 'Pediatric rheumatologist',
    speaker: 'Ivana’s mother',
  },
  history: {
    min: 3, speaker: 'Ivana’s mother',
    q: [
      ['Where are the spots?', 'Legs and bottom mostly.', 'Gravity-dependent areas.'],
      ['Any joint pain?', 'Ankles and knees.', 'Arthritis.'],
      ['Any belly pain, vomiting or blood in stool?', 'Crampy pain, no blood.', 'GI involvement; watch for intussusception.'],
      ['Any change in urine?', 'Not that I noticed.', 'Check for nephritis.'],
      ['Any fever or bleeding?', 'No.', 'Helps exclude sepsis and ITP.'],
    ],
  },
  exam: {
    text: 'The rheumatologist examines Ivana.',
    f: [['Skin', 'Raised purple spots on legs and buttocks that don’t blanch', 'abnormal'], ['Ankles', 'Swollen, tender', 'abnormal'], ['Belly', 'Mild diffuse tenderness', 'abnormal'], ['Blood pressure', '108/66', 'normal'], ['Temperature', 'Normal', 'normal']],
    junior: ['Why don’t these spots fade when pressed?', [
      ['They’re small bleeds from inflamed blood vessels, not just red skin', 'Right. That’s called purpura.', true],
      ['They’re bruises from falling', 'Not with this pattern.'],
      ['They’re a normal rash', 'Not normal.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['IgA vasculitis (HSP): palpable purpura with normal platelets, arthritis, abdominal pain; screen urine and BP for nephritis', 'Correct.', true],
      ['ITP', 'Platelets would be low; purpura flat.'],
      ['Meningococcemia', 'Ill child with fever.'],
    ]],
  },
  model: {
    junior: {
      layers: [['virus', 'A cold stirred up the immune system', 'Trigger.'], ['iga', 'IgA immune clumps form', 'Stick in small vessels.'], ['vessels', 'Small vessels get inflamed', 'Skin, joints, gut, kidneys.'], ['signs', 'Purple spots, sore joints, belly pain', 'And sometimes blood in urine.']],
      clues: [['cold', 'Cold a week ago', 'virus', 'Trigger.'], ['purpura', 'Raised purple spots', 'vessels', 'Leaky vessels.'], ['plt', 'Normal platelets', 'vessels', 'Not a platelet problem.'], ['ankles', 'Swollen ankles', 'signs', 'Joints.'], ['belly', 'Belly pain', 'signs', 'Gut vessels.']],
      wrap: 'A cold stirred up Ivana’s immune system. IgA clumps stuck in her small blood vessels, inflaming them in the skin, joints and gut, causing purple spots, sore ankles and belly pain.',
    },
    senior: {
      layers: [['igav', 'IgA1 immune complex vasculitis', 'Galactose-deficient IgA1.'], ['skin', 'Leukocytoclastic vasculitis', 'Palpable purpura.'], ['gi', 'Bowel wall edema and hemorrhage', 'Intussusception risk (ileoileal).'], ['kid', 'IgA nephritis', 'Can appear up to 6 months later.']],
      clues: [['pp', 'Palpable purpura, normal platelets', 'skin', 'Criteria.'], ['art', 'Arthritis', 'igav', 'Common.'], ['abd', 'Abdominal pain', 'gi', 'Monitor.'], ['ua', 'Microscopic hematuria, no protein', 'kid', 'Mild nephritis.'], ['coag', 'Normal coagulation', 'skin', 'Not a bleeding disorder.']],
      wrap: 'Your model predicts resolution within weeks with supportive care, but urine and blood pressure checks for 6 to 12 months to catch kidney involvement.',
    },
  },
  ddx: {
    junior: { options: [
      ['hsp', 'Inflamed small blood vessels (IgA vasculitis)', 'leading', 'Purple spots on legs, sore ankles, belly pain.'],
      ['itp', 'Low platelets (ITP)', 'possible', 'Platelets are normal.'],
      ['infection', 'Serious blood infection', 'cantmiss', 'She has no fever and looks well.'],
    ] },
    senior: { options: [
      ['igav', 'IgA vasculitis', 'leading', 'Classic.'],
      ['itp', 'ITP', 'unlikely', 'Normal platelets.'],
      ['mcc', 'Meningococcemia', 'cantmiss', 'Fever, ill appearance.'],
      ['sle', 'Lupus', 'possible', 'Complement, ANA.'],
      ['all', 'Leukemia', 'possible', 'Abnormal CBC.'],
    ] },
  },
  labs: { r: [
    ['Platelets', '310', '× 10³/µL', '150–450', 'normal'],
    ['Coagulation', 'Normal', '', 'normal', 'normal'],
    ['Urinalysis', 'Microscopic blood, no protein', '', 'negative', 'abnormal'],
    ['Creatinine', '0.4', 'mg/dL', '0.3–0.7', 'normal'],
  ] },
  decision: {
    junior: ['What helps Ivana?', [
      ['Rest, pain medicine for joints, and regular urine and blood pressure checks for months', 'Exactly. Most kids recover fully.', true],
      ['Platelet transfusion', 'Platelets are normal.'],
      ['No follow-up', 'Kidneys need watching.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Supportive care with acetaminophen or NSAIDs (if no significant renal involvement), steroids for severe abdominal pain, urinalysis and BP weekly then monthly for 6 to 12 months, nephrology referral for proteinuria or rising creatinine; watch for intussusception', 'Correct.', true],
      ['Steroids for everyone to prevent nephritis', 'Evidence doesn’t support routine prophylactic steroids.'],
      ['Kidney biopsy now', 'Only for significant nephritis.'],
    ]],
    wrap: 'Ivana’s rash fades over three weeks. Her urine checks stay mild and then clear by four months.',
  },
  debrief: {
    science: 'In IgA vasculitis, clumps of IgA antibodies stick in small vessels, attracting inflammatory cells. Vessels leak blood into skin (purpura), joints, gut and kidney filters.',
    pearl: 'Palpable purpura on legs and buttocks with normal platelets, joint and belly pain: IgA vasculitis. Monitor urine and BP for months.',
    uncertainty: 'Who will develop lasting kidney disease is hard to predict.',
    human: 'Ivana’s mom feared leukemia. Normal blood counts and a clear explanation calmed her.',
    closing: 'Normal platelets change the whole story.',
  },
  founder: 'Teaching point: vasculitis, IgA. Pairs with Dominic (PSGN) and Penelope (serum sickness).',
});

export const OJIA = makeCase({
  code: 'CASE-242', slug: 'ojia', room: 'childrens-clinic',
  title: 'The Morning Limp', summary: 'Three-year-old Clementine limps every morning, then loosens up by lunch. Her right knee has been swollen for two months. The eye doctor is part of the plan.',
  specialty: 'Pediatric Rheumatology', system: 'Bones, Joints & Sports', minutes: [15, 25],
  patient: { name: 'Clementine Durand', age: 3, concern: 'Morning limp and a swollen knee', interests: ['Ballet slippers', 'Picture books'] },
  art: 'a 3-year-old French American girl in a tutu sitting in a children’s clinic with a visibly swollen right knee, a rheumatologist gently bending it, an ophthalmologist’s slit lamp in the background, her grandmother beside her',
  opening: {
    scene: 'For two months, Clementine has limped every morning and after naps, then walks normally by lunch. Her right knee is swollen but not red. She has no fever or rash and is growing well.',
    dialogue: 'She walks like a little old lady in the morning.',
    narrator: 'Morning stiffness and swelling for more than six weeks in a young child is arthritis until proven otherwise.',
    narratorRole: 'Pediatric rheumatologist',
    speaker: 'Clementine’s grandmother',
  },
  history: {
    min: 3, speaker: 'Clementine’s grandmother',
    q: [
      ['How long has the knee been swollen?', 'Two months.', 'Over 6 weeks.'],
      ['Is it worse in the morning?', 'Yes, then better later.', 'Inflammatory pattern.'],
      ['Any fever, rash or weight loss?', 'No.', 'Helps exclude systemic disease and cancer.'],
      ['Any injury?', 'No.', 'Not traumatic.'],
      ['Any eye redness?', 'No.', 'Uveitis is often silent.'],
    ],
  },
  exam: {
    text: 'The rheumatologist examines Clementine.',
    f: [['Right knee', 'Swollen, warm, can’t fully straighten', 'abnormal'], ['Other joints', 'Normal', 'normal'], ['Leg length', 'Right leg slightly longer', 'note'], ['Skin', 'No rash', 'normal'], ['Liver and spleen', 'Normal', 'normal']],
    junior: ['Why does she need an eye doctor if her eyes look fine?', [
      ['This type of arthritis can quietly inflame the eyes without redness or pain', 'Right. Regular eye checks protect vision.', true],
      ['She needs glasses', 'Not the reason.'],
      ['It’s routine for everyone', 'It’s specific to this arthritis.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Oligoarticular JIA (4 or fewer joints, over 6 weeks) in a young girl, likely ANA positive with high uveitis risk', 'Correct.', true],
      ['Septic arthritis', 'Acute, febrile, very painful.'],
      ['Leukemia', 'Night pain, cytopenias.'],
    ]],
  },
  model: {
    junior: {
      layers: [['immune', 'The immune system attacks the joint lining', 'Synovium.'], ['swell', 'Fluid and thick lining build up', 'Swelling and stiffness.'], ['growth', 'Inflammation speeds the growth plate nearby', 'Longer leg.'], ['eye', 'It can also inflame the eye', 'Silently.']],
      clues: [['morning', 'Morning stiffness', 'swell', 'Inflammatory.'], ['twomonths', 'Two months', 'immune', 'Chronic.'], ['leg', 'Longer right leg', 'growth', 'Growth effect.'], ['ana', 'Positive ANA', 'eye', 'Eye risk.'], ['one', 'One joint', 'immune', 'Oligoarticular.']],
      wrap: 'Clementine’s immune system is attacking the lining of her knee, causing swelling and morning stiffness. The inflammation speeds growth near the knee, and it can quietly inflame her eyes too.',
    },
    senior: {
      layers: [['synovitis', 'Chronic synovitis', 'T-cell driven.'], ['oligo', 'Oligoarticular subtype', 'Most common JIA.'], ['uveitis', 'Anterior uveitis risk', 'Highest with ANA+, onset under 7.'], ['lld', 'Leg-length discrepancy', 'Growth plate hyperemia.']],
      clues: [['anal', 'ANA positive', 'uveitis', 'Risk.'], ['labs', 'Normal CBC and mildly high ESR', 'synovitis', 'Typical.'], ['us', 'Synovial thickening on ultrasound', 'synovitis', 'Imaging.'], ['knee', 'Single large joint', 'oligo', 'Subtype.'], ['slit', 'Slit lamp: no uveitis yet', 'uveitis', 'Baseline.']],
      wrap: 'Your model predicts excellent response to intra-articular steroid injection, with methotrexate if more joints or uveitis appear, plus slit-lamp exams every 3 months.',
    },
  },
  ddx: {
    junior: { options: [
      ['jia', 'Juvenile arthritis', 'leading', 'Swollen knee for 2 months, morning stiffness.'],
      ['injury', 'Injury', 'unlikely', 'No injury and lasted too long.'],
      ['leuk', 'Leukemia', 'cantmiss', 'Can cause joint pain; blood count checks.'],
    ] },
    senior: { options: [
      ['ojia', 'Oligoarticular JIA', 'leading', 'Classic.'],
      ['lyme', 'Lyme arthritis', 'possible', 'Exposure; serology.'],
      ['septic', 'Septic arthritis', 'unlikely', 'Chronic, afebrile.'],
      ['all', 'Leukemia', 'cantmiss', 'CBC, smear.'],
      ['pvns', 'Pigmented villonodular synovitis', 'unlikely', 'MRI.'],
    ] },
  },
  labs: { r: [
    ['CBC', 'Normal', '', 'normal', 'normal'],
    ['ESR', '28', 'mm/h', '0–20', 'high'],
    ['ANA', 'Positive 1:320', '', 'negative', 'abnormal'],
    ['Lyme serology', 'Negative', '', 'negative', 'normal'],
    ['Slit-lamp eye exam', 'No uveitis', '', '—', 'normal'],
  ] },
  decision: {
    junior: ['What helps Clementine?', [
      ['A steroid shot in the knee, physical therapy, and eye checks every few months', 'Exactly.', true],
      ['Rest the knee for months', 'Movement helps.'],
      ['No eye checks', 'Eye disease can be silent.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Intra-articular triamcinolone injection, NSAIDs as needed, physical therapy, slit-lamp screening every 3 months, escalate to methotrexate or biologic if persistent or uveitis', 'Correct.', true],
      ['Long-term oral steroids', 'Growth and bone harm.'],
      ['Arthroscopic surgery', 'Not indicated.'],
    ]],
    wrap: 'After a knee injection, Clementine walks normally within days. Her eye exams stay clear, and she dances again.',
  },
  debrief: {
    science: 'In juvenile arthritis, immune cells attack the joint lining, causing it to thicken and make extra fluid. Nearby growth plates get extra blood flow, and the same immune process can quietly inflame the eye.',
    pearl: 'Joint swelling over 6 weeks in a child: think JIA. Young girls with positive ANA need regular eye screening even without symptoms.',
    uncertainty: 'Some children stay in remission off medicines; predicting who will is still hard.',
    human: 'Clementine’s grandmother thought arthritis was only for older people. Learning otherwise surprised her.',
    closing: 'Arthritis isn’t just for grandparents.',
  },
  founder: 'Teaching point: synovium, autoimmunity. Pairs with sJIA and SLE cases.',
});
