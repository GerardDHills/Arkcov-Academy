import { makeCase } from './kit';

// Anchor cases for the Senior Cadet Program units, part D.
// Values are illustrative teaching values. Every case seeds as a draft.

export const JORDAN_HCM = makeCase({
  code: 'CASE-078', slug: 'jordan-hcm', room: 'heart-center', emergency: true,
  title: 'Down on the Court', summary: 'Jordan collapses during a basketball game. A teammate starts CPR and the coach grabs the AED. Learn the heart’s electrical system, and the hidden muscle problem behind it.',
  specialty: 'Pediatric Cardiology', system: 'Heart & Circulation', minutes: [20, 30],
  patient: { name: 'Jordan Ellis', age: 16, concern: 'Sudden collapse during a game', interests: ['Basketball', 'Sneaker design'] },
  art: 'a 16-year-old Black teenage basketball player lying on a gym floor while a coach places AED pads on his chest and a teammate kneels ready to do chest compressions, other players watching in shock, gym lights, urgent but controlled scene',
  opening: {
    scene: 'Late in the fourth quarter, Jordan sprints back on defense and suddenly drops to the floor. He isn’t breathing normally. A teammate who learned CPR in health class starts compressions. The coach opens the AED. It says: “Shock advised.”',
    dialogue: 'I remember running. Then I woke up with people everywhere.',
    narrator: 'Sudden cardiac arrest is an electrical problem. Every minute without CPR and a shock lowers survival by about 10%.',
    narratorRole: 'Pediatric cardiologist',
  },
  history: {
    min: 3,
    prompt: 'Jordan is now awake in the cardiac unit. Ask him and his family. Ask at least 3.',
    q: [
      ['Have you ever fainted during exercise?', 'Once last season. Coach thought I was dehydrated.', 'Fainting during exercise is a red flag for a heart problem. Fainting after exercise is usually less worrying.'],
      ['Have you had chest pain or felt your heart racing?', 'Sometimes chest tightness during sprints.', 'Exertional chest pain needs evaluation.'],
      ['Has anyone in your family died suddenly before age 50?', 'My uncle died in his sleep at 32. They never knew why.', 'Unexplained sudden death in a young relative suggests an inherited heart condition.', 'Mother'],
      ['Do you take any supplements or energy drinks?', 'One energy drink before games.', 'Stimulants can trigger arrhythmias in a vulnerable heart.'],
      ['Has anyone heard a murmur before?', 'A doctor mentioned one at a sports physical, but said it was probably nothing.', 'Some murmurs get louder with standing or straining; that’s a clue.'],
    ],
  },
  exam: {
    text: 'In the cardiac unit, the cardiologist examines Jordan.',
    f: [['Heart rate', '72, regular', 'normal'], ['Blood pressure', '118/70', 'normal'], ['Murmur sitting', 'Soft systolic murmur', 'note'], ['Murmur on standing', 'Louder', 'abnormal'], ['Murmur when squatting', 'Softer', 'note'], ['ECG', 'Very tall voltages and deep T-wave inversions', 'abnormal']],
    junior: ['Why did the AED shock help?', [
      ['His heart’s electrical signals were chaotic; the shock reset them so a normal rhythm could restart', 'Right. The AED reads the rhythm and only shocks when it should.', true],
      ['It restarted a heart that had stopped completely', 'A completely flat line isn’t shockable. The shock resets chaotic electricity.'],
      ['It gave him extra energy', 'It’s about electricity, not energy.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Survived sudden cardiac arrest from ventricular fibrillation; dynamic murmur and LVH on ECG suggest hypertrophic cardiomyopathy', 'Correct. A murmur that increases with standing and decreases with squatting suggests outflow obstruction.', true],
      ['Commotio cordis', 'Requires a blow to the chest at the wrong moment.'],
      ['Vasovagal syncope', 'Doesn’t cause a shockable rhythm.'],
    ]],
  },
  act: {
    title: 'Chain of survival',
    junior: {
      prompt: 'Put the chain of survival in order.',
      steps: [['Check if he responds and is breathing normally', 'Gasping is not normal breathing.'], ['Call 911 and send someone for the AED', 'Get help coming.'], ['Start hard, fast chest compressions', 'About 100 to 120 a minute, 5 cm deep.'], ['Turn on the AED and follow its voice', 'It tells you exactly what to do.'], ['Keep going until help arrives', 'Switch compressors every 2 minutes.']],
      distractors: [['Wait for the ambulance before touching him', 'Every minute counts.'], ['Give him water', 'He is unconscious.']],
    },
    senior: {
      prompt: 'Order the response to sudden cardiac arrest.',
      steps: [['Recognize: unresponsive, not breathing normally', 'Agonal breathing is common.'], ['Activate EMS and retrieve an AED', 'Public access defibrillation.'], ['High-quality CPR with minimal interruptions', 'Push hard and fast, full recoil.'], ['Defibrillate as soon as the AED is ready', 'VF responds to shock.'], ['Post-arrest care, ECG and echocardiogram', 'Find the cause.']],
      distractors: [['Check a pulse for 30 seconds', 'Pulse checks should be under 10 seconds.'], ['Pause CPR while waiting for EMS', 'Compressions keep the brain alive.']],
    },
  },
  model: {
    junior: {
      layers: [['gene', 'A gene change runs in his family', 'It makes the heart muscle grow too thick.'], ['thick', 'The heart wall is too thick', 'It can block blood leaving the heart.'], ['wire', 'Thick muscle disturbs the heart’s wiring', 'Chaotic electricity during hard exercise.'], ['arrest', 'The heart quivers instead of pumping', 'He collapses.']],
      clues: [['uncle', 'Uncle died suddenly at 32', 'gene', 'Possibly the same inherited condition.'], ['faint', 'Fainted during exercise before', 'thick', 'An early warning.'], ['murmur', 'Murmur louder when standing', 'thick', 'Blood squeezing past thick muscle.'], ['ecg', 'ECG with very tall waves', 'wire', 'Thick muscle makes bigger signals.'], ['aed', 'AED advised a shock', 'arrest', 'Chaotic rhythm.']],
      wrap: 'Jordan inherited a gene that made his heart muscle too thick. During intense exercise, the thick muscle disturbed his heart’s electrical wiring, and his heart quivered instead of pumping until the AED reset it.',
    },
    senior: {
      layers: [['sarc', 'Sarcomere gene mutation (autosomal dominant)', 'Often MYH7 or MYBPC3.'], ['lvh', 'Asymmetric septal hypertrophy', 'May cause LV outflow obstruction.'], ['fib', 'Myocyte disarray and fibrosis', 'Substrate for reentry.'], ['vf', 'Ventricular fibrillation', 'Triggered by exertion and catecholamines.']],
      clues: [['fam', 'Young sudden death in the family', 'sarc', 'Autosomal dominant pattern.'], ['dyn', 'Dynamic murmur', 'lvh', 'Outflow obstruction worsens with lower preload.'], ['volt', 'High voltages, deep T inversions', 'lvh', 'ECG markers.'], ['syncope', 'Prior exertional syncope', 'fib', 'High-risk feature.'], ['stim', 'Energy drink', 'vf', 'Catecholamine trigger.']],
      wrap: 'Your model predicts an echocardiogram showing a septum over 15 mm thick, an MRI with scar, and the need to screen his first-degree relatives.',
    },
  },
  ddx: {
    junior: { options: [
      ['hcm', 'A thick heart muscle from his genes (HCM)', 'leading', 'Family history, murmur, ECG and collapse during exercise.'],
      ['longqt', 'A heart rhythm problem from birth (long QT)', 'possible', 'Can cause sudden collapse; the ECG looks different.'],
      ['hit', 'A blow to the chest', 'possible', 'Can stop the heart, but no one hit him.'],
      ['dehyd', 'Dehydration', 'unlikely', 'Doesn’t cause a shockable heart rhythm.'],
    ] },
    senior: { options: [
      ['hcm', 'Hypertrophic cardiomyopathy', 'leading', 'Most common cause of sudden cardiac death in young US athletes.'],
      ['acaa', 'Anomalous coronary artery origin', 'cantmiss', 'Second most common cause; exertional ischemia.'],
      ['lqts', 'Long QT syndrome', 'possible', 'Torsades; QTc prolonged.'],
      ['arvc', 'Arrhythmogenic cardiomyopathy', 'possible', 'Right ventricular involvement.'],
      ['myo', 'Myocarditis', 'possible', 'Recent viral illness, troponin elevation.'],
    ] },
  },
  labs: { title: 'Cardiac testing', both: true, r: [
    ['Echocardiogram', 'Septum 24 mm thick (normal under 12); outflow obstruction', '', '—', 'abnormal'],
    ['Cardiac MRI', 'Patchy scar in the septum', '', '—', 'abnormal'],
    ['Coronary arteries', 'Normal origins', '', '—', 'normal'],
    ['Troponin', 'Mildly elevated after shocks', '', 'normal', 'high'],
    ['Genetic testing', 'MYH7 pathogenic variant', '', '—', 'abnormal'],
  ] },
  decision: {
    junior: ['What saved Jordan’s life?', [
      ['A teammate who knew CPR and a coach who used the AED, fast', 'Exactly. Bystanders are the first healers.', true],
      ['The ambulance crew alone', 'They helped, but CPR and the AED came first.'],
      ['Luck', 'Training and preparation, not luck.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Hypertrophic cardiomyopathy with aborted sudden cardiac death: implantable defibrillator, beta-blocker, shared decision about sports, screen family members', 'Correct.', true],
      ['Clear to return after rest', 'A survived arrest requires an ICD.'],
      ['Diuretics', 'Can worsen obstruction by lowering preload.'],
    ]],
    wrap: 'Jordan receives an implanted defibrillator. His mom tests positive for the same gene, and his little brother is watched closely. Jordan now teaches CPR to every freshman team.',
  },
  debrief: {
    science: 'The heart has its own electrical system. Each beat starts in the sinoatrial node and spreads in an orderly wave. In ventricular fibrillation, the wave breaks into chaos and the heart quivers. A defibrillator sends current through the whole heart at once, resetting every cell so the normal pacemaker can take over.',
    pearl: 'Fainting during exercise, chest pain with exertion, or a young relative who died suddenly: tell a doctor before the next game.',
    uncertainty: 'Experts still debate whether all athletes should get an ECG before playing sports.',
    human: 'Jordan’s teammate Malik was terrified to push on his best friend’s chest. He did it anyway. Courage is a clinical skill.',
    closing: 'Every school with an AED and every student who knows CPR is part of the healthcare system.',
  },
  founder: 'Anchor case for Senior Unit 9 (Energy, Fields & the Electric Body). Teaching point: conduction system, VF and defibrillation, HCM genetics. Every cadet should do hands-only CPR practice in this unit.',
});

export const RILEY_FOREARM = makeCase({
  code: 'CASE-079', slug: 'riley-forearm', room: 'sports-medicine-clinic',
  title: 'What the X-Ray Shows', summary: 'Mei fell off a skateboard and her forearm hurts. Read the X-ray, learn why bones glow white, and find a break that’s easy to miss.',
  specialty: 'Pediatric Orthopedics', system: 'Bones, Joints & Sports', minutes: [15, 25],
  patient: { name: 'Mei Chen', age: 13, concern: 'Forearm pain after a skateboard fall', interests: ['Skateboarding', 'Animation'] },
  art: 'a 13-year-old Chinese American girl with a skateboard helmet in her lap, holding her right forearm, sitting next to an X-ray viewing screen showing a forearm with a bent bone, a radiology technician pointing at the image, cool blue X-ray room light',
  opening: {
    scene: 'Mei wiped out on a ramp and landed on her right forearm. There’s swelling halfway up the arm. The X-ray tech positions her arm under the machine.',
    dialogue: 'Is it broken? It doesn’t look bent, but it really hurts.',
    narrator: 'X-rays are waves too, just with far more energy than light. Bones stop them; soft tissue lets them through.',
    narratorRole: 'Pediatric radiologist',
  },
  history: {
    min: 3,
    q: [
      ['How did you land?', 'On the side of my forearm on the ramp edge.', 'A direct blow can break the bones of the forearm.'],
      ['Does your wrist or elbow hurt?', 'My elbow aches a little.', 'In forearm fractures, always image the joint above and below.'],
      ['Can you move your fingers and feel them?', 'Yes.', 'Nerves and blood flow are working.'],
      ['Have you broken bones before?', 'No.', 'Frequent fractures with little force could suggest weak bones.'],
      ['Were you wearing wrist guards?', 'No, just a helmet.', 'Wrist guards reduce forearm fractures in skateboarders.'],
    ],
  },
  exam: {
    text: 'The doctor examines Mei’s arm and then reviews the X-ray with you.',
    f: [['Forearm', 'Swollen and tender in the middle', 'abnormal'], ['Elbow', 'Mildly tender near the outside', 'abnormal'], ['Fingers', 'Warm, pink, full feeling', 'normal'], ['X-ray, forearm', 'Ulna broken and angled', 'abnormal'], ['X-ray, elbow', 'Radial head not lined up with the capitellum', 'abnormal']],
    junior: ['Why do bones look white on an X-ray?', [
      ['Dense bone absorbs the X-rays, so fewer reach the detector', 'Right. Air lets almost all through (black); bone blocks the most (white).', true],
      ['Bones glow by themselves', 'They don’t. The pattern comes from what absorbs the X-rays.'],
      ['The machine colors them in', 'The image is just how many X-rays got through.'],
    ]],
    senior: ['What does the full X-ray series show?', [
      ['Ulna fracture with radial head dislocation: a Monteggia injury', 'Correct. Imaging the elbow caught it. Missed radial head dislocations cause lasting problems.', true],
      ['Isolated ulnar shaft fracture', 'The radial head isn’t aligned with the capitellum.'],
      ['Normal elbow', 'A line through the radius should point at the capitellum on every view.'],
    ]],
  },
  model: {
    junior: {
      layers: [['xray', 'X-rays pass through the arm', 'High-energy waves.'], ['absorb', 'Bone absorbs more than muscle', 'Calcium is dense.'], ['image', 'The detector records the shadow', 'White bone, gray muscle, black air.'], ['break', 'A break shows as a dark line', 'Where X-rays slip through the gap.']],
      clues: [['white', 'White bones on the image', 'absorb', 'Dense bone blocks X-rays.'], ['gray', 'Gray soft tissue', 'image', 'Partly absorbs.'], ['line', 'Dark line across the ulna', 'break', 'The fracture.'], ['joint', 'Elbow bone out of place', 'break', 'A second injury.'], ['beam', 'Arm placed under the machine', 'xray', 'The beam passes through.']],
      wrap: 'X-rays pass through Mei’s arm. Bone absorbs them most, so it shows white. The break lets X-rays through as a dark line, and the elbow view shows a second problem.',
    },
    senior: {
      layers: [['em', 'Ionizing electromagnetic radiation', 'Short wavelength, high energy.'], ['atten', 'Differential attenuation', 'Depends on density and atomic number.'], ['proj', 'Projection imaging', 'Two views at right angles are needed.'], ['inj', 'Injury pattern', 'Forearm is a ring: a break in one bone often means a second injury.']],
      clues: [['ca', 'Calcium in bone', 'atten', 'High attenuation.'], ['two', 'AP and lateral views', 'proj', 'One view can hide displacement.'], ['ulna', 'Angulated ulnar fracture', 'inj', 'First break in the ring.'], ['rad', 'Radial head misaligned', 'inj', 'Second injury.'], ['dose', 'Low radiation dose', 'em', 'About the same as a few days of natural background.']],
      wrap: 'Your model predicts that reducing the ulna will bring the radial head back into place, confirmed on a follow-up X-ray.',
    },
  },
  ddx: {
    junior: { options: [
      ['frac', 'Broken forearm bone plus an elbow injury', 'leading', 'Seen on the X-rays.'],
      ['bruise', 'A deep bruise', 'possible', 'Can swell and hurt, but the X-ray shows a break.'],
      ['sprain', 'Sprained elbow', 'possible', 'Doesn’t move the bone out of line.'],
      ['wrist', 'Broken wrist', 'possible', 'Always check the joints above and below.'],
    ] },
    senior: { options: [
      ['monteggia', 'Monteggia fracture-dislocation', 'leading', 'Ulnar fracture plus radial head dislocation.'],
      ['galeazzi', 'Galeazzi fracture-dislocation', 'possible', 'Radius fracture with distal radioulnar joint injury.'],
      ['ulna', 'Isolated ulnar fracture', 'possible', 'Only after the elbow is shown to be normal.'],
      ['comp', 'Compartment syndrome', 'cantmiss', 'Severe pain with passive finger stretch.'],
    ] },
  },
  decision: {
    junior: ['What does Mei need?', [
      ['The bones set back in place and a cast, and wrist guards next time', 'Exactly. Kids’ bones heal fast.', true],
      ['Just ice', 'Broken bones need to be lined up and held still.'],
      ['Surgery right away', 'Many children’s fractures can be set without surgery.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Closed reduction of the ulna to relocate the radial head, long-arm cast, repeat X-ray in a week', 'Correct.', true],
      ['Short-arm cast only', 'Doesn’t control the elbow.'],
      ['No follow-up imaging', 'Must confirm the radial head stays in place.'],
    ]],
    wrap: 'Mei’s arm is set under sedation. The follow-up X-ray shows the radial head lined up. She animates a short film called “How X-Rays See Bones” for her class.',
  },
  debrief: {
    science: 'X-rays and visible light are both electromagnetic waves, but X-rays carry far more energy. Dense materials with heavy atoms, like the calcium in bone, absorb more X-rays. The image is a shadow map of absorption.',
    pearl: 'For any forearm fracture, image the wrist and elbow too. In the forearm, one break often hides a second injury.',
    uncertainty: 'All imaging with ionizing radiation carries a tiny risk. Healers use the lowest dose that answers the question.',
    human: 'Mei was worried she would have to quit skating. Healers help patients return to what they love more safely.',
    closing: 'Physics lets us see inside the body without a single cut.',
  },
  founder: 'Anchor case for Senior Unit 10 (Waves, Radiation & Imaging). Teaching point: attenuation, projection, two-view rule. Pair with the radiation-claims evaluation activity.',
});

export const NADIA_TUMOR = makeCase({
  code: 'CASE-080', slug: 'nadia-medulloblastoma', room: 'brain-nerve-center',
  title: 'Morning Headaches', summary: 'Nadia wakes up with headaches and vomiting, then feels better by lunch. Her walk has become wobbly. An MRI reveals the answer.',
  specialty: 'Pediatric Neuro-Oncology', system: 'Blood & Cancer', minutes: [20, 30],
  patient: { name: 'Nadia Haddad', age: 8, concern: 'Morning headaches, vomiting and clumsy walking', interests: ['Dance', 'Soccer'] },
  art: 'an 8-year-old Arab American girl sitting on a neurology clinic exam table, trying to walk heel to toe along a tape line while a neurologist watches, her father holding her hand, an MRI image of a brain on a wall screen, warm clinic light',
  opening: {
    scene: 'For a month, Nadia has woken up with bad headaches and vomited before breakfast. By lunch she feels better. Her dance teacher says she keeps losing her balance, and she’s been bumping into doorways.',
    dialogue: 'My head hurts the most when I wake up. Then I throw up and it gets a little better.',
    narrator: 'A headache that wakes a child, with vomiting and new clumsiness, is a red flag. Pressure inside the skull follows physics.',
    narratorRole: 'Pediatric neurologist',
  },
  history: {
    min: 3,
    q: [
      ['When are the headaches worst?', 'When I wake up.', 'Lying flat overnight raises pressure inside the skull.'],
      ['Do you throw up?', 'Almost every morning.', 'Morning vomiting with headache suggests raised pressure.'],
      ['Have you noticed changes in your walking or dancing?', 'I fall over when I spin.', 'Balance problems point to the cerebellum at the back of the brain.'],
      ['Do you ever see double?', 'Sometimes when I look to the side.', 'Raised pressure can stretch the nerve that moves the eye outward.'],
      ['Has anyone in your family had migraines?', 'My mom does.', 'Migraine is common, but it doesn’t cause clumsiness or double vision.'],
    ],
  },
  exam: {
    text: 'The neurologist examines Nadia.',
    f: [['Blood pressure', '124/80 (high for age)', 'high'], ['Eyes, back of the eye', 'Swollen optic discs (papilledema)', 'abnormal'], ['Eye movement', 'Right eye can’t move fully outward', 'abnormal'], ['Walking', 'Wide-based, can’t walk heel to toe', 'abnormal'], ['Finger to nose', 'Normal', 'normal']],
    junior: ['Which finding shows pressure is building inside her head?', [
      ['Swollen optic discs at the back of her eyes', 'Right. Pressure inside the skull pushes on the optic nerve.', true],
      ['Her normal finger-to-nose test', 'That’s normal.'],
      ['Her mom’s migraines', 'Family history doesn’t show pressure.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Raised intracranial pressure (papilledema, sixth nerve palsy) with truncal ataxia: posterior fossa mass with hydrocephalus until proven otherwise', 'Correct. Urgent MRI.', true],
      ['Migraine without aura', 'Papilledema and ataxia are not migraine features.'],
      ['Idiopathic intracranial hypertension', 'Would not cause ataxia; imaging must exclude a mass first.'],
    ]],
  },
  model: {
    junior: {
      layers: [['tumor', 'A growth at the back of the brain', 'In the cerebellum, the balance center.'], ['block', 'It blocks fluid drainage', 'Brain fluid backs up.'], ['pressure', 'Pressure rises inside the skull', 'The skull can’t stretch.'], ['signs', 'Headache, vomiting, balance trouble', 'What Nadia feels.']],
      clues: [['balance', 'Falls when spinning', 'tumor', 'The cerebellum controls balance.'], ['morning', 'Worse in the morning', 'pressure', 'Pressure rises lying flat.'], ['disc', 'Swollen optic discs', 'pressure', 'Pressure on the eye nerve.'], ['vomit', 'Morning vomiting', 'signs', 'Pressure on the vomiting center.'], ['double', 'Double vision', 'pressure', 'Stretch on an eye-moving nerve.']],
      wrap: 'A growth in Nadia’s cerebellum is blocking the brain’s fluid drainage. Pressure builds inside her skull, causing morning headaches and vomiting, while the growth itself upsets her balance.',
    },
    senior: {
      layers: [['mass', 'Posterior fossa mass', 'Medulloblastoma, astrocytoma or ependymoma.'], ['obst', 'Fourth ventricle obstruction', 'Obstructive hydrocephalus.'], ['icp', 'Raised ICP (Monro-Kellie)', 'Fixed skull volume: brain, blood and CSF.'], ['cereb', 'Cerebellar dysfunction', 'Midline lesion causes truncal ataxia.']],
      clues: [['ataxia', 'Truncal ataxia, normal finger-to-nose', 'cereb', 'Vermis (midline) involvement.'], ['am', 'Morning headache and emesis', 'icp', 'Supine position and nighttime CO₂.'], ['pap', 'Papilledema', 'icp', 'Raised pressure transmitted to the optic nerve sheath.'], ['cn6', 'Sixth nerve palsy', 'icp', 'False localizing sign.'], ['bp', 'Rising blood pressure', 'icp', 'Early Cushing response.']],
      wrap: 'Your model predicts an MRI showing a midline cerebellar mass with dilated lateral and third ventricles, and the need to image the spine for spread.',
    },
  },
  ddx: {
    junior: { options: [
      ['tumor', 'A brain tumor causing pressure', 'leading', 'Morning headaches, vomiting, clumsy walking and swollen discs.'],
      ['migraine', 'Migraine', 'possible', 'Common in families, but doesn’t cause clumsiness or swollen discs.'],
      ['stomach', 'Stomach bug', 'unlikely', 'Doesn’t last a month.'],
      ['vision', 'Needs glasses', 'unlikely', 'Can cause headaches, but not vomiting and falls.'],
    ] },
    senior: { options: [
      ['mb', 'Medulloblastoma', 'leading', 'Most common malignant brain tumor in children; midline cerebellum.'],
      ['pa', 'Pilocytic astrocytoma', 'possible', 'Cystic cerebellar tumor, often in a hemisphere.'],
      ['epen', 'Ependymoma', 'possible', 'Fourth ventricle floor.'],
      ['dipg', 'Diffuse midline glioma of the pons', 'possible', 'Multiple cranial nerve palsies, long tract signs.'],
      ['iih', 'Idiopathic intracranial hypertension', 'unlikely', 'Diagnosis of exclusion; no ataxia.'],
    ] },
  },
  labs: { title: 'Imaging', both: true, r: [
    ['MRI brain', '4 cm enhancing mass in the midline cerebellum filling the fourth ventricle', '', '—', 'abnormal'],
    ['Ventricles', 'Enlarged (hydrocephalus)', '', '—', 'abnormal'],
    ['MRI spine', 'No spread', '', '—', 'normal'],
  ] },
  decision: {
    junior: ['What is causing Nadia’s symptoms?', [
      ['A tumor at the back of her brain blocking fluid; surgeons can remove it and relieve the pressure', 'Exactly. A team of specialists will care for her.', true],
      ['Migraines like her mom', 'Her exam shows pressure and balance problems.'],
      ['She needs more sleep', 'Her symptoms are a warning sign.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Steroids for swelling, neurosurgical resection, pathology and molecular subtyping to guide radiation and chemotherapy', 'Correct. Molecular subgroups now guide medulloblastoma treatment.', true],
      ['Lumbar puncture first', 'Dangerous with a posterior fossa mass: risk of herniation.'],
      ['Treat as migraine and reassess in 3 months', 'Red flags require urgent imaging.'],
    ]],
    wrap: 'Surgeons remove the tumor. Pathology shows medulloblastoma of a favorable subgroup. After treatment, Nadia returns to dance class and performs her first recital solo a year later.',
  },
  debrief: {
    science: 'The skull is a closed box holding brain, blood and cerebrospinal fluid. If one grows, another must shrink or pressure rises. A tumor blocking fluid flow causes hydrocephalus. MRI uses magnetic fields and radio waves, with no ionizing radiation, to show soft tissue in detail.',
    pearl: 'Headache red flags: wakes the child, morning vomiting, new clumsiness, double vision, or a change in personality. These need imaging.',
    uncertainty: 'Treatments for childhood brain tumors are improving, and researchers are working to lower long-term side effects of radiation on the developing brain.',
    human: 'Nadia asked if she would still be able to dance. Her team made getting back to dance part of her treatment goals.',
    closing: 'Medicine sees inside the body with physics and heals with teamwork.',
  },
  founder: 'Second anchor for Senior Unit 10 (Waves, Radiation & Imaging): MRI and radiation therapy. Teaching point: Monro-Kellie doctrine, posterior fossa tumors, headache red flags.',
});

export const OKAFOR_SPACE = makeCase({
  code: 'CASE-081', slug: 'cmdr-okafor-bone', room: 'adult-clinic',
  title: 'Back From Orbit', summary: 'Commander Okafor just spent six months on the space station. Now she has a kidney stone and weaker bones. Discover what gravity does for the body.',
  specialty: 'Aerospace Medicine', system: 'Bones, Joints & Sports', minutes: [20, 30],
  patient: { name: 'Commander Adaeze Okafor', age: 44, concern: 'Sudden severe flank pain after returning from space', interests: ['Flight', 'Mentoring STEM students'] },
  art: 'a 44-year-old Black woman astronaut in a navy flight jacket with mission patches, sitting on an exam table in a modern clinic, clutching her right side in pain, a flight surgeon with a tablet showing a bone density scan, a framed photo of the International Space Station on the wall',
  opening: {
    scene: 'Commander Okafor landed three weeks ago after 180 days on the International Space Station. Today she woke with crushing right flank pain that comes in waves and travels to her groin.',
    dialogue: 'I’ve trained for every emergency in orbit. This pain is something else.',
    narrator: 'Gravity is a stress your bones depend on. Take it away, and the skeleton starts to dissolve.',
    narratorRole: 'Flight surgeon',
  },
  history: {
    min: 3,
    q: [
      ['How long were you in space?', 'Six months.', 'Bones lose about 1 to 1.5% of their mass per month in microgravity.'],
      ['How much did you exercise in orbit?', 'Two hours a day, but I missed some sessions during a repair mission.', 'Resistance exercise in space slows bone loss.'],
      ['Does the pain move?', 'From my back down to my groin, in waves.', 'Colicky flank-to-groin pain is classic for a kidney stone moving down the ureter.'],
      ['Any blood in your urine?', 'It looked pink this morning.', 'Stones scrape the lining of the urinary tract.'],
      ['Did you drink enough water in space?', 'Probably not. Thirst feels different up there.', 'Low fluid intake concentrates urine.'],
    ],
  },
  exam: {
    text: 'The flight surgeon examines Commander Okafor.',
    f: [['Temperature', '36.9 °C', 'normal'], ['Heart rate', '102', 'high'], ['Back', 'Tender at the right flank', 'abnormal'], ['Belly', 'Soft', 'normal'], ['Restlessness', 'Can’t find a comfortable position', 'abnormal']],
    junior: ['Why does she keep moving around?', [
      ['Kidney stone pain comes in waves and no position helps', 'Right. People with belly inflammation lie still; people with stones can’t.', true],
      ['She is bored', 'She is in severe pain.'],
      ['She has appendicitis', 'People with appendicitis usually lie very still.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Probable right ureteral stone, likely related to microgravity-induced bone resorption and hypercalciuria', 'Correct. Unloaded bone releases calcium into the urine.', true],
      ['Pyelonephritis', 'No fever; pain pattern fits obstruction.'],
      ['Musculoskeletal back strain', 'Colicky radiation to the groin and hematuria point to a stone.'],
    ]],
  },
  model: {
    junior: {
      layers: [['nogravity', 'No gravity means bones aren’t loaded', 'Bones stay strong by carrying weight.'], ['loss', 'Bone breaks down faster than it’s rebuilt', 'Calcium leaves the bones.'], ['urine', 'Extra calcium goes into the urine', 'Concentrated urine forms crystals.'], ['stone', 'A stone gets stuck', 'Waves of pain.']],
      clues: [['iss', 'Six months in space', 'nogravity', 'Weightless for months.'], ['missed', 'Missed exercise sessions', 'loss', 'Less loading, more loss.'], ['water', 'Drank less water', 'urine', 'Urine more concentrated.'], ['pink', 'Pink urine', 'stone', 'The stone scraped the lining.'], ['waves', 'Pain in waves to the groin', 'stone', 'The ureter squeezes around it.']],
      wrap: 'Without gravity, Commander Okafor’s bones weren’t loaded, so they released calcium. Extra calcium in concentrated urine formed a stone that’s now stuck on its way out.',
    },
    senior: {
      layers: [['unload', 'Mechanical unloading', 'Osteocytes sense less strain.'], ['resorb', 'Osteoclast resorption exceeds formation', 'Especially hips and spine.'], ['hypercalciuria', 'Hypercalciuria', 'Calcium released and filtered.'], ['supersat', 'Urine supersaturation', 'Low volume plus high calcium.'], ['obstruct', 'Ureteral obstruction', 'Colic and hematuria.']],
      clues: [['mission', '180-day mission', 'unload', 'Microgravity.'], ['dexa', 'Hip bone density down 8%', 'resorb', 'Measured bone loss.'], ['ucal', 'High 24-hour urine calcium', 'hypercalciuria', 'Excess calcium excretion.'], ['fluid', 'Low fluid intake', 'supersat', 'Concentrated urine.'], ['ct', '5 mm stone at the ureterovesical junction', 'obstruct', 'Common place for stones to lodge.']],
      wrap: 'Your model predicts high urine calcium, a calcium stone on CT and measurable hip bone loss, and explains why exercise and hydration are prescribed in orbit.',
    },
  },
  ddx: {
    junior: { options: [
      ['stone', 'Kidney stone', 'leading', 'Waves of flank pain to the groin with pink urine.'],
      ['appendix', 'Appendicitis', 'possible', 'Right-sided pain, but people lie still.'],
      ['infection', 'Kidney infection', 'possible', 'Usually with fever.'],
      ['muscle', 'Pulled back muscle', 'unlikely', 'Doesn’t cause blood in urine.'],
    ] },
    senior: { options: [
      ['stone', 'Ureterolithiasis (calcium stone)', 'leading', 'Colic, hematuria, risk factors.'],
      ['pyelo', 'Obstructed infected kidney', 'cantmiss', 'Fever with a stone is a urologic emergency.'],
      ['aaa', 'Aortic aneurysm', 'cantmiss', 'Consider in older adults with flank pain.'],
      ['appy', 'Appendicitis', 'possible', 'Right lower quadrant tenderness.'],
      ['ovary', 'Ovarian torsion', 'possible', 'Pelvic pain in people with ovaries.'],
    ] },
  },
  labs: { r: [
    ['Urinalysis', 'Red blood cells, no white cells or nitrite', '', 'negative', 'abnormal'],
    ['Creatinine', '0.9', 'mg/dL', '0.6–1.1', 'normal'],
    ['Low-dose CT', '5 mm stone at the right ureterovesical junction, mild hydronephrosis', '', '—', 'abnormal'],
    ['24-hour urine calcium', '340', 'mg/day', 'under 250', 'high'],
    ['Hip bone density (DXA)', 'Down 8% since launch', '', '—', 'low'],
  ] },
  decision: {
    junior: ['What caused Commander Okafor’s stone?', [
      ['Months without gravity made her bones release calcium, which formed a stone in her urine', 'Exactly. Space medicine is physics and physiology together.', true],
      ['Bad food in space', 'Diet matters, but bone loss is the main reason.'],
      ['An infection', 'No fever or infection on her tests.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Pain control, fluids and an alpha-blocker to help the 5 mm stone pass; then resistance rehab and bone-density follow-up', 'Correct. Most stones under 5 to 6 mm pass on their own.', true],
      ['Immediate surgery', 'Reserved for larger stones, infection or failure to pass.'],
      ['Ignore the bone loss', 'Rehab rebuilds most, though not always all, of the lost bone.'],
    ]],
    wrap: 'The stone passes in two days. Commander Okafor starts a heavy resistance program. She visits Arkcov Academy to talk with cadets about the Mars missions ahead.',
  },
  debrief: {
    science: 'Bone is living tissue that constantly breaks down and rebuilds. Osteocytes sense mechanical strain from gravity and movement. Without that load, breakdown wins and calcium leaves the skeleton. Astronauts use resistance machines in orbit to fight this.',
    pearl: 'Weight-bearing exercise builds bone at every age, especially the teen years, when most peak bone mass is built.',
    uncertainty: 'A trip to Mars could take years. Protecting bones, muscles, eyes and the immune system that long is one of space medicine’s biggest unsolved problems.',
    human: 'Commander Okafor was frustrated that her body “failed.” Her flight surgeon reminded her that her body adapted exactly as physics predicts.',
    closing: 'Every step you take on Earth is a quiet workout for your skeleton.',
  },
  founder: 'Anchor case for Senior Unit 11 (Planetary Health & Space Medicine). Teaching point: bone remodeling and mechanical loading, hypercalciuria. Adult patient; great for an invited aerospace speaker.',
});

export const DESTINY_HEAT = makeCase({
  code: 'CASE-082', slug: 'destiny-heatwave', room: 'emergency-department', emergency: true,
  title: 'The Fourth Day of the Heat Wave', summary: 'During a heat wave, a cadet finds her grandmother confused in a hot apartment. Climate is a health story, and the oldest and youngest feel it first.',
  specialty: 'Emergency Medicine', system: 'Emergency & Resuscitation', minutes: [20, 30],
  patient: { name: 'Mrs. Loretta Price', age: 78, concern: 'Confusion and weakness during a heat wave', interests: ['Gardening', 'Church choir'] },
  art: 'a 78-year-old Black grandmother lying on an ER stretcher with cool wet towels on her neck and arms, an IV in place, her 15-year-old granddaughter in an Arkcov Academy hoodie holding her hand, a box fan and a nurse in the background, city skyline heat haze through the window',
  opening: {
    scene: 'It’s the fourth day over 37 °C (99 °F) in the city. Destiny, a Senior Cadet, stops by to check on her grandmother. The apartment is stifling; the window AC broke last week. Grandma is on the couch, confused, and hasn’t eaten or drunk much.',
    dialogue: 'Baby, I’m fine. Just tired. Did you feed the cat?',
    narrator: 'Heat waves kill more people in the United States than any other weather disaster, mostly quietly, at home.',
    narratorRole: 'Emergency physician',
    speaker: 'Mrs. Price',
  },
  history: {
    min: 3,
    speaker: 'Destiny and Mrs. Price',
    q: [
      ['How long has the apartment been this hot?', 'The AC broke a week ago. She didn’t want to bother anyone.', 'Older adults often underreport problems, and social isolation adds risk.', 'Destiny'],
      ['What medicines does she take?', 'A water pill for blood pressure and something for her heart.', 'Diuretics and some heart medicines impair the body’s ability to handle heat.', 'Destiny'],
      ['How much has she been drinking?', 'Hardly anything. She says she isn’t thirsty.', 'Thirst sensation weakens with age.', 'Destiny'],
      ['Has she been peeing?', 'Not much, I think.', 'Low urine output suggests dehydration and kidney stress.', 'Destiny'],
      ['Grandma, do you know where you are?', 'At... church? No, home.', 'New confusion is a red flag.', 'Mrs. Price'],
    ],
  },
  exam: {
    text: 'In the emergency department, the team examines Mrs. Price.',
    f: [['Temperature', '39.4 °C', 'high'], ['Heart rate', '112', 'high'], ['Blood pressure', '92/58 (usually 140s)', 'low'], ['Mouth', 'Very dry', 'abnormal'], ['Skin', 'Hot, dry', 'abnormal'], ['Mental status', 'Confused, drowsy', 'abnormal']],
    junior: ['Why is Grandma more at risk in a heat wave than Destiny?', [
      ['Older bodies sweat less, feel less thirst, and some medicines make heat harder to handle', 'Right. The very old and very young are most vulnerable.', true],
      ['Older people like hot weather', 'Personal preference doesn’t protect anyone.'],
      ['She is not at more risk', 'Age, medicines and living alone all raise risk.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Classic (nonexertional) heat stroke with dehydration and possible acute kidney injury, worsened by a diuretic', 'Correct. Rapid cooling and careful fluids.', true],
      ['Urinary tract infection with delirium', 'Possible contributor, but the environment explains it.'],
      ['Stroke', 'Check for focal deficits, but the temperature points to heat.'],
    ]],
  },
  act: {
    title: 'Cool and rehydrate',
    junior: {
      prompt: 'Put the steps in order.',
      steps: [['Call 911', 'Confusion in heat is an emergency.'], ['Move her somewhere cool', 'Out of the hot apartment.'], ['Cool her with wet cloths and a fan', 'Evaporation carries heat away.'], ['Give fluids carefully', 'In the hospital, through an IV.'], ['Find a cooling plan before she goes home', 'A cooling center, a fixed AC, or family check-ins.']],
      distractors: [['Let her sleep it off', 'She could get worse.'], ['Give her lots of water quickly while she’s confused', 'Confused people can choke. Let the team give IV fluids.']],
    },
    senior: {
      prompt: 'Order the management of classic heat stroke.',
      steps: [['ABCs and core temperature', 'Rectal or esophageal.'], ['Evaporative cooling with misting and fans, ice packs to groin and armpits', 'Better tolerated than immersion in frail elders.'], ['Cautious IV isotonic fluids', 'Watch for heart failure.'], ['Labs: electrolytes, kidney function, CK, liver tests, glucose', 'Organ injury.'], ['Hold the diuretic; plan safe discharge', 'Social work, cooling resources.']],
      distractors: [['Antipyretics', 'Ineffective in heat stroke.'], ['Discharge once temperature normalizes', 'Needs observation and a safe home.']],
    },
  },
  model: {
    junior: {
      layers: [['heat', 'Days of extreme heat in a closed apartment', 'No AC, no break from heat.'], ['body', 'Her body couldn’t cool itself', 'Less sweating, less thirst.'], ['dry', 'She became dehydrated', 'Water pill plus little drinking.'], ['brain', 'Her brain overheated', 'Confusion.']],
      clues: [['ac', 'Broken AC for a week', 'heat', 'No escape from heat.'], ['age', 'Age 78', 'body', 'Weaker cooling.'], ['pill', 'Water pill', 'dry', 'More water lost.'], ['thirst', 'Not thirsty', 'dry', 'Thirst fades with age.'], ['confused', 'Thinks she’s at church', 'brain', 'Heat affects the brain.']],
      wrap: 'Days of heat with no AC, an older body that cools poorly, a water pill and little drinking added up. Mrs. Price became dehydrated and her brain overheated.',
    },
    senior: {
      layers: [['env', 'Environmental heat load', 'Urban heat island effect.'], ['vuln', 'Impaired thermoregulation', 'Aging, diuretics, beta-blockers, isolation.'], ['vol', 'Volume depletion', 'Reduced skin blood flow and sweating.'], ['ms', 'CNS dysfunction', 'Heat stroke.'], ['aki', 'Prerenal kidney injury', 'Low perfusion.']],
      clues: [['island', 'Top-floor city apartment', 'env', 'Heat islands trap heat.'], ['diur', 'Diuretic', 'vuln', 'Volume loss.'], ['bp', 'BP 92/58 (baseline 140s)', 'vol', 'Relative hypotension.'], ['temp', '39.4 °C with confusion', 'ms', 'Classic heat stroke can occur below 40 °C in elders.'], ['cr', 'Creatinine doubled', 'aki', 'Kidney injury.']],
      wrap: 'Your model predicts a high sodium, elevated creatinine and urea, and a need for cautious rehydration and social planning before discharge.',
    },
  },
  ddx: {
    junior: { options: [
      ['heat', 'Heat illness (heat stroke)', 'leading', 'Very hot apartment, high temperature and confusion.'],
      ['infection', 'An infection', 'possible', 'Older people can get confused with infections.'],
      ['stroke', 'A stroke', 'cantmiss', 'Check her face, arms and speech.'],
      ['tired', 'Just tired', 'unlikely', 'Confusion is never just tired.'],
    ] },
    senior: { options: [
      ['chs', 'Classic heat stroke', 'leading', 'Environmental exposure plus CNS dysfunction.'],
      ['sepsis', 'Sepsis', 'cantmiss', 'Fever and confusion; check cultures and urinalysis.'],
      ['cva', 'Stroke', 'cantmiss', 'Focal deficits.'],
      ['hypernat', 'Hypernatremic dehydration', 'possible', 'Contributes to confusion.'],
      ['nms', 'Medication-induced hyperthermia', 'possible', 'Antipsychotics or serotonergic drugs.'],
    ] },
  },
  labs: { r: [
    ['Sodium', '152', 'mmol/L', '135–145', 'high'],
    ['Creatinine', '2.1', 'mg/dL (baseline 1.0)', '0.6–1.1', 'high'],
    ['Creatine kinase', '1,200', 'U/L', 'under 200', 'high'],
    ['Urinalysis', 'Concentrated, no infection', '', 'negative', 'normal'],
    ['Head CT', 'No stroke or bleeding', '', '—', 'normal'],
  ] },
  decision: {
    junior: ['What made Mrs. Price so sick, and what will keep her safe?', [
      ['Heat stroke from days in a hot apartment; she needs cooling now and a cool place to live during heat waves', 'Exactly. And Destiny’s visit may have saved her life.', true],
      ['An infection; give antibiotics', 'Her tests point to heat.'],
      ['Old age', 'Age raised her risk, but heat caused this.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Classic heat stroke with hypernatremic dehydration and AKI: evaporative cooling, cautious fluids, hold diuretic, social work for AC repair and daily check-ins', 'Correct.', true],
      ['Discharge after fluids', 'She’d return to the same apartment.'],
      ['Start antibiotics empirically and stop there', 'Doesn’t address the cause.'],
    ]],
    wrap: 'Mrs. Price recovers over three days. Destiny organizes a building-wide “heat buddy” check-in list with her church youth group, and the city repairs the AC.',
  },
  debrief: {
    science: 'Climate change is making heat waves more frequent and intense. Cities trap heat in pavement and buildings. Older adults sweat less, feel less thirsty and often take medicines that affect fluid balance, so heat strains their hearts and kidneys.',
    pearl: 'During a heat wave, check on older neighbors at least once a day. Know where your local cooling center is.',
    uncertainty: 'Communities are still learning how best to protect isolated older adults during heat emergencies.',
    human: 'Mrs. Price didn’t want to be a burden. Destiny reminded her that checking in is what family and community are for.',
    closing: 'Planetary health starts with the person next door.',
  },
  founder: 'Second anchor for Senior Unit 11 (Planetary Health): climate and health equity. Adult patient seen through a cadet’s eyes. Teaching point: classic vs exertional heat stroke, heat vulnerability.',
});
