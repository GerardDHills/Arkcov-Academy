import { makeCase } from './kit';

// Orthopedic and sports cases, part E. Values are illustrative teaching values.

const BJ = 'Bones, Joints & Sports';

export const PERTHES = makeCase({
  code: 'CASE-253', slug: 'perthes', room: 'sports-medicine-clinic',
  title: 'The Painless Limp', summary: 'Six-year-old Oliver has limped for two months. His knee aches sometimes, but his knee exam is normal. The problem is in his hip, where the blood supply was briefly lost.',
  specialty: 'Pediatric Orthopedics', system: BJ, minutes: [15, 20],
  patient: { name: 'Oliver Brennan', age: 6, concern: 'Limp for two months and knee aches', interests: ['Superheroes', 'Running races'] },
  art: 'a small, active 6-year-old white boy in a superhero shirt in a sports medicine clinic, a hip X-ray on a screen showing a flattened femoral head on one side, an orthopedist explaining to his mother',
  opening: {
    scene: 'Oliver has had an intermittent limp for two months, worse after running. He sometimes complains of knee pain. No fever, no injury. He’s small for his age and very active.',
    dialogue: 'He says his knee hurts, but the knee looks fine.',
    narrator: 'Hip problems often cause knee pain. Always examine the hip in a limping child with knee pain.',
    narratorRole: 'Pediatric orthopedist',
    speaker: 'Oliver’s mother',
  },
  history: {
    min: 3, speaker: 'Oliver’s mother',
    q: [
      ['How long has he limped?', 'Two months, on and off.', 'Subacute.'],
      ['Any fever?', 'No.', 'Not infection.'],
      ['Where does it hurt?', 'His knee, sometimes his thigh.', 'Referred pain from the hip.'],
      ['Any injury?', 'No.', 'Not traumatic.'],
      ['Is he small for his age?', 'Yes, always has been.', 'Associated with delayed bone age.'],
    ],
  },
  exam: {
    text: 'The orthopedist examines Oliver.',
    f: [['Knee', 'Normal', 'normal'], ['Hip', 'Limited inward rotation and spreading out', 'abnormal'], ['Thigh muscle', 'Slightly smaller on the affected side', 'note'], ['Gait', 'Painless limp', 'abnormal'], ['Temperature', 'Normal', 'normal']],
    junior: ['Why does a hip problem hurt in the knee?', [
      ['The same nerve carries feeling from both the hip and the knee', 'Right. Referred pain.', true],
      ['The knee is also injured', 'The knee exam is normal.'],
      ['Kids exaggerate', 'Not the reason.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Legg-Calvé-Perthes disease: idiopathic avascular necrosis of the femoral head in a 4 to 8-year-old boy', 'Correct.', true],
      ['SCFE', 'Older, often overweight adolescents.'],
      ['Transient synovitis', 'Shorter course.'],
    ]],
  },
  model: {
    junior: {
      layers: [['blood', 'Blood flow to the top of the thigh bone was briefly interrupted', 'Unknown cause.'], ['dies', 'Part of the bone ball died', 'Avascular necrosis.'], ['flat', 'The weak bone can flatten', 'Under weight.'], ['regrow', 'New bone grows back over 2 to 4 years', 'Shape matters.']],
      clues: [['limp', 'Painless limp', 'flat', 'Hip affected.'], ['knee', 'Knee pain with normal knee', 'blood', 'Referred.'], ['rot', 'Limited hip rotation', 'flat', 'Stiff hip.'], ['xray', 'Flattened bone ball on X-ray', 'dies', 'Necrosis.'], ['age', 'Age 6', 'regrow', 'Young kids remodel well.']],
      wrap: 'Blood flow to the top of Oliver’s thigh bone was briefly interrupted, and part of the ball died and weakened. It can flatten, but new bone grows back over a few years.',
    },
    senior: {
      layers: [['avn', 'Idiopathic femoral head ischemia', 'Possibly thrombophilia or vascular.'], ['stages', 'Necrosis, fragmentation, reossification, remodeling', 'Over years.'], ['containment', 'Containment principle', 'Keep head in acetabulum to remodel round.'], ['prog', 'Prognosis', 'Younger age and less head involvement are favorable.']],
      clues: [['xr', 'Sclerosis and fragmentation', 'stages', 'Stage.'], ['frog', 'Frog-leg view', 'avn', 'Best view.'], ['lat', 'Lateral pillar mostly preserved', 'prog', 'Favorable.'], ['age6', 'Age under 6 to 8', 'prog', 'Favorable.'], ['rom', 'Reduced abduction', 'containment', 'Maintain motion.']],
      wrap: 'Your model predicts a good outcome with activity modification and physical therapy to keep hip motion; older children or extensive involvement may need surgery for containment.',
    },
  },
  ddx: {
    junior: { options: [
      ['perthes', 'Hip bone lost its blood supply (Perthes)', 'leading', 'Painless limp, hip stiffness, age 6.'],
      ['ts', 'Harmless hip irritation', 'possible', 'Usually goes away in days.'],
      ['knee', 'Knee problem', 'unlikely', 'Knee is normal.'],
    ] },
    senior: { options: [
      ['lcp', 'Legg-Calvé-Perthes', 'leading', 'Classic.'],
      ['ts', 'Transient synovitis', 'possible', 'Short course.'],
      ['scfe', 'SCFE', 'unlikely', 'Age.'],
      ['jia', 'JIA of the hip', 'possible', 'Inflammation.'],
      ['skeletal', 'Skeletal dysplasia (bilateral)', 'possible', 'Both sides, short stature.'],
    ] },
  },
  labs: { r: [
    ['Hip X-ray (AP and frog-leg)', 'Flattening and fragmentation of the left femoral head', '', '—', 'abnormal'],
    ['ESR and CRP', 'Normal', '', 'normal', 'normal'],
  ] },
  decision: {
    junior: ['What helps Oliver?', [
      ['Physical therapy to keep the hip moving, swapping running for swimming for a while, and regular X-rays', 'Exactly.', true],
      ['Surgery on the knee', 'The knee is fine.'],
      ['Strict bed rest for years', 'Movement helps.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Activity modification (low-impact like swimming), physical therapy for range of motion, NSAIDs for pain, serial X-rays; surgical containment for older children or poor prognostic signs', 'Correct.', true],
      ['Antibiotics', 'Not infection.'],
      ['Immediate hip replacement', 'Not for children.'],
    ]],
    wrap: 'Oliver swims instead of running races for a year. His hip remodels round, and he’s racing again at 8.',
  },
  debrief: {
    science: 'In Perthes disease, blood supply to the ball of the hip is briefly lost and some bone dies. Over years it is replaced by new bone. Keeping the ball in its socket while it heals helps it remodel round.',
    pearl: 'Knee pain with a normal knee exam: check the hip. Painless limp in a 4 to 8-year-old boy: think Perthes.',
    uncertainty: 'The cause of the blood supply interruption is still unknown.',
    human: 'Oliver hated giving up races. Swim meets gave him new medals.',
    closing: 'Check the joint above and below.',
  },
  founder: 'Teaching point: bone blood supply and remodeling, referred pain. Pairs with Benji (transient synovitis) and Isla (DDH).',
});

export const NURSEMAID = makeCase({
  code: 'CASE-254', slug: 'nursemaid', room: 'emergency-department',
  title: 'The Arm That Won’t Move After a Swing', summary: 'Two-year-old Leni was swung by her arms at the park. Now she holds her right arm still, slightly bent, and won’t use it. No swelling, no bruise.',
  specialty: 'Pediatric Emergency Medicine', system: BJ, minutes: [10, 15],
  patient: { name: 'Leni Schmidt', age: 2, concern: 'Won’t use her arm after being swung', interests: ['Swings', 'Stickers'] },
  art: 'a 2-year-old German American girl sitting on her uncle’s lap in an emergency department holding her right arm close to her body, slightly bent, a doctor gently holding her wrist and elbow, stickers on the table',
  opening: {
    scene: 'At the park, Leni’s uncle swung her by her hands. She cried briefly, and since then she won’t use her right arm. She holds it bent slightly with her palm down against her belly. There’s no swelling or bruising.',
    dialogue: 'I was just playing “one, two, three, whee!”',
    narrator: 'A pulled elbow happens when a small bone slips under a ligament. It’s fixed with a quick, gentle maneuver.',
    narratorRole: 'Pediatric emergency physician',
    speaker: 'Leni’s uncle',
  },
  history: {
    min: 3, speaker: 'Leni’s uncle',
    q: [
      ['How did it happen?', 'I swung her by the hands.', 'Classic mechanism: pull on an extended arm.'],
      ['Did she fall?', 'No.', 'No fall reduces concern for fracture.'],
      ['Any swelling or bruising?', 'No.', 'Reassuring.'],
      ['Has it happened before?', 'Once last year.', 'Recurrence is common.'],
      ['Does she use her hand?', 'She won’t reach with that arm.', 'Pseudoparalysis.'],
    ],
  },
  exam: {
    text: 'The emergency physician examines Leni.',
    f: [['Right arm', 'Held slightly bent, palm down', 'abnormal'], ['Swelling or bruising', 'None', 'normal'], ['Tenderness', 'Mild at the outer elbow', 'note'], ['Circulation and feeling', 'Normal', 'normal']],
    junior: ['Why do young children get pulled elbows?', [
      ['Their ligament around the radius bone is loose, so a pull lets the bone slip', 'Right. It tightens as they grow.', true],
      ['Their bones are soft', 'Not the reason.'],
      ['They have weak muscles', 'Not the cause.'],
    ]],
    senior: ['How do you interpret this, and do you need an X-ray?', [
      ['Radial head subluxation (nursemaid elbow); no X-ray needed with classic mechanism and no swelling or fall', 'Correct.', true],
      ['Supracondylar fracture', 'Usually after a fall with swelling.'],
      ['Child abuse', 'Always consider, but mechanism and presentation fit nursemaid elbow.'],
    ]],
  },
  model: {
    junior: {
      layers: [['ligament', 'A ring-shaped ligament holds the radius head', 'Loose in toddlers.'], ['pull', 'A pull on the arm slips the bone partly out', 'Annular ligament slides.'], ['pain', 'Moving hurts, so she won’t use it', 'Holds still.'], ['fix', 'A gentle twist pops it back', 'Reduction.']],
      clues: [['swing', 'Swung by the hands', 'pull', 'Mechanism.'], ['still', 'Arm held still', 'pain', 'Protecting.'], ['noswell', 'No swelling', 'ligament', 'Not fracture.'], ['before', 'Happened before', 'ligament', 'Loose ligament.'], ['click', 'Click felt with maneuver', 'fix', 'Back in place.']],
      wrap: 'A loose ring-shaped ligament holds Leni’s radius head. Being swung let the bone partly slip out, so moving hurt. A gentle twist pops it back.',
    },
    senior: {
      layers: [['annular', 'Annular ligament interposition', 'Between radial head and capitellum.'], ['age', 'Peak age 1 to 4', 'Loose ligament.'], ['maneuver', 'Hyperpronation or supination-flexion', 'Hyperpronation more successful.'], ['recur', 'Recurrence', 'Common until about 5.']],
      clues: [['mech', 'Axial traction', 'annular', 'Classic.'], ['pos', 'Pronated, slightly flexed', 'annular', 'Typical.'], ['nofx', 'No point tenderness elsewhere', 'annular', 'No fracture.'], ['hp', 'Hyperpronation click', 'maneuver', 'Successful.'], ['use', 'Uses arm in 15 minutes', 'maneuver', 'Confirms.']],
      wrap: 'Your model predicts she’ll be reaching for stickers within 15 minutes.',
    },
  },
  ddx: {
    junior: { options: [
      ['nme', 'Pulled elbow (nursemaid elbow)', 'leading', 'Swung by arms, no swelling.'],
      ['fracture', 'Broken bone', 'possible', 'Usually swelling after a fall.'],
      ['infection', 'Joint infection', 'unlikely', 'No fever.'],
    ] },
    senior: { options: [
      ['rhs', 'Radial head subluxation', 'leading', 'Classic.'],
      ['scf', 'Supracondylar fracture', 'possible', 'Fall, swelling.'],
      ['clav', 'Clavicle fracture', 'possible', 'Point tenderness.'],
      ['nat', 'Non-accidental trauma', 'cantmiss', 'Inconsistent history.'],
    ] },
  },
  labs: { r: [
    ['X-ray', 'Not needed', '', '—', 'note'],
  ] },
  decision: {
    junior: ['What helps Leni?', [
      ['A quick gentle twist of her forearm to slide the bone back, then no more swinging by the arms', 'Exactly.', true],
      ['A cast', 'Not needed.'],
      ['Wait a week', 'A simple fix is available now.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Hyperpronation reduction (or supination-flexion), observe for use within 15 to 30 minutes, X-ray only if not using arm or atypical, educate to lift under the armpits', 'Correct.', true],
      ['Sling for 2 weeks', 'Not needed after successful reduction.'],
      ['Routine X-ray first', 'Not needed for classic presentation.'],
    ]],
    wrap: 'With a gentle twist and a click, Leni reaches for a sticker 10 minutes later. Her uncle learns to lift her under the arms.',
  },
  debrief: {
    science: 'In toddlers, the ring of ligament around the top of the radius is loose. A sudden pull can slide the bone partly out of the ring, and the ligament gets caught. A twist slides it back.',
    pearl: 'Toddler won’t use an arm after being pulled, with no swelling: nursemaid elbow. Reduce without X-ray if the story is classic.',
    uncertainty: 'Which maneuver is best first is debated; hyperpronation succeeds slightly more often.',
    human: 'Leni’s uncle felt terrible. The team reassured him it’s common and easy to prevent.',
    closing: 'Some problems have quick fixes.',
  },
  founder: 'Teaching point: joint anatomy, mechanism of injury (Junior Unit 8 forces). Pairs with Mei (forearm fracture, CASE-079).',
});

export const SCOLIOSIS = makeCase({
  code: 'CASE-255', slug: 'scoliosis', room: 'sports-medicine-clinic',
  title: 'One Shoulder Higher', summary: 'At her sports physical, twelve-year-old Harper’s doctor noticed one shoulder blade sticks out when she bends forward. She has no pain. Her growth spurt is just starting.',
  specialty: 'Pediatric Orthopedics', system: BJ, minutes: [15, 20],
  patient: { name: 'Harper Lindqvist', age: 12, concern: 'Uneven shoulders found at sports physical', interests: ['Volleyball', 'Ukulele'] },
  art: 'a 12-year-old white girl in a sports medicine clinic bending forward with arms hanging while an orthopedist uses a scoliometer on her back, a spine X-ray on the screen showing an S-shaped curve, her mother watching',
  opening: {
    scene: 'At her volleyball physical, Harper’s doctor noticed her right shoulder sits higher and her right shoulder blade sticks out when she bends forward. She has no back pain. She hasn’t started her period yet but is growing fast.',
    dialogue: 'I didn’t even notice. Does it hurt my spine?',
    narrator: 'A painless spinal curve in a growing girl is usually idiopathic. Pain or neurologic signs would change the plan.',
    narratorRole: 'Pediatric orthopedist',
  },
  history: {
    min: 3,
    q: [
      ['Any back pain?', 'No.', 'Pain suggests another cause.'],
      ['Any numbness, weakness or bladder changes?', 'No.', 'Neurologic red flags.'],
      ['Have your periods started?', 'Not yet.', 'Growth remaining.'],
      ['Any family history?', 'My aunt wore a brace.', 'Family link.'],
      ['How fast are you growing?', 'I grew 3 inches this year.', 'Peak growth.'],
    ],
  },
  exam: {
    text: 'The orthopedist examines Harper.',
    f: [['Forward bend test', 'Right rib hump', 'abnormal'], ['Scoliometer', '9 degrees', 'abnormal'], ['Shoulders', 'Right higher', 'abnormal'], ['Neuro exam', 'Normal reflexes, strength and belly reflexes', 'normal'], ['Skin', 'No café-au-lait spots or hairy patches', 'normal']],
    junior: ['Why does growth matter for scoliosis?', [
      ['Curves tend to get bigger during growth spurts', 'Right. More growth left means more watching.', true],
      ['Growth fixes curves', 'Not usually.'],
      ['It doesn’t matter', 'It matters a lot.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Adolescent idiopathic scoliosis, right thoracic curve; get standing PA spine X-ray to measure Cobb angle and skeletal maturity', 'Correct.', true],
      ['Neuromuscular scoliosis', 'Normal neuro exam.'],
      ['Postural asymmetry only', 'Rib hump indicates rotation.'],
    ]],
  },
  model: {
    junior: {
      layers: [['spine', 'The spine curves sideways and twists', 'Scoliosis.'], ['rib', 'Twisting pushes ribs back on one side', 'Rib hump.'], ['growth', 'Curves grow during growth spurts', 'Risk window.'], ['manage', 'Watching or bracing can stop progression', 'Most don’t need surgery.']],
      clues: [['hump', 'Rib hump on bending', 'rib', 'Rotation.'], ['shoulders', 'Uneven shoulders', 'spine', 'Curve.'], ['xray', 'Curve of 28 degrees', 'spine', 'Measured.'], ['period', 'No period yet', 'growth', 'More growth.'], ['nopain', 'No pain', 'manage', 'Idiopathic.']],
      wrap: 'Harper’s spine curves sideways and twists, pushing her ribs back on one side. Curves grow during growth spurts, so a brace now can keep it from getting worse.',
    },
    senior: {
      layers: [['ais', 'Adolescent idiopathic scoliosis', 'Multifactorial.'], ['cobb', 'Cobb angle', 'Over 10 degrees defines scoliosis.'], ['risser', 'Skeletal maturity (Risser, Sanders)', 'Predicts progression.'], ['brace', 'Bracing for 25 to 40 degrees in growing child', 'Reduces progression to surgery.']],
      clues: [['c28', 'Cobb 28 degrees', 'cobb', 'Moderate.'], ['r0', 'Risser 0', 'risser', 'Immature.'], ['right', 'Right thoracic curve', 'ais', 'Typical pattern.'], ['neuro', 'Normal neuro exam', 'ais', 'No MRI needed.'], ['fam', 'Family history', 'ais', 'Genetic contribution.']],
      wrap: 'Your model predicts that wearing a TLSO brace about 18 or more hours a day until skeletal maturity lowers the chance of needing surgery.',
    },
  },
  ddx: {
    junior: { options: [
      ['ais', 'Teen spine curve (idiopathic scoliosis)', 'leading', 'Painless, growth spurt, rib hump.'],
      ['posture', 'Just posture', 'unlikely', 'Rib hump means a real curve.'],
      ['tumor', 'Spine tumor', 'possible', 'Would cause pain.'],
    ] },
    senior: { options: [
      ['ais', 'Adolescent idiopathic scoliosis', 'leading', 'Classic.'],
      ['congenital', 'Congenital vertebral anomaly', 'possible', 'X-ray shows malformed vertebrae.'],
      ['neuro', 'Syrinx or tethered cord', 'possible', 'Left thoracic curve, abnormal reflexes.'],
      ['oo', 'Osteoid osteoma', 'possible', 'Painful curve.'],
      ['nf1', 'NF1 dystrophic scoliosis', 'possible', 'Café-au-lait spots.'],
    ] },
  },
  labs: { r: [
    ['Standing spine X-ray', 'Right thoracic curve, Cobb angle 28 degrees; Risser 0', '', '—', 'abnormal'],
  ] },
  decision: {
    junior: ['What helps Harper?', [
      ['A back brace worn most of the day until she stops growing, and she can still play volleyball', 'Exactly.', true],
      ['Surgery now', 'Not needed at this size.'],
      ['Stop all sports', 'Sports are encouraged.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Full-time TLSO bracing (18+ hours a day), X-rays every 4 to 6 months, continue sports, scoliosis-specific exercise as adjunct, surgery if curve exceeds about 45 to 50 degrees', 'Correct.', true],
      ['Observation only', 'Curve and immaturity favor bracing.'],
      ['Chiropractic manipulation', 'Not shown to change curve.'],
    ]],
    wrap: 'Harper wears her brace faithfully and takes it off for volleyball. By the end of growth, her curve is still 30 degrees.',
  },
  debrief: {
    science: 'In idiopathic scoliosis, the spine curves and rotates during growth. Curves can worsen during the adolescent growth spurt. Bracing holds the spine during growth to slow progression.',
    pearl: 'Painless curve in a growing teen with normal neuro exam: idiopathic scoliosis. Pain, left thoracic curve or neuro signs need further imaging.',
    uncertainty: 'Brace adherence is hard for teens; studies show more hours worn means better results.',
    human: 'Harper worried about being seen in a brace. Her teammates decorated it with her.',
    closing: 'Timing is everything in growing bodies.',
  },
  founder: 'Teaching point: spine anatomy, growth, screening. Pairs with Brennan (osteosarcoma growth spurt) and Gabe (NF1).',
});

export const OSGOOD = makeCase({
  code: 'CASE-256', slug: 'osgood', room: 'sports-medicine-clinic',
  title: 'The Bump Below the Knee', summary: 'Thirteen-year-old Tiago has a painful bump below both kneecaps that hurts after soccer and kneeling. He’s grown 4 inches this year.',
  specialty: 'Sports Medicine', system: BJ, minutes: [10, 15],
  patient: { name: 'Tiago Ferreira-Lopes', age: 13, concern: 'Painful bump below the knees', interests: ['Soccer', 'Futsal'] },
  art: 'a 13-year-old Brazilian American boy in soccer gear sitting in a sports medicine clinic pointing to a tender bump just below his kneecap, an ice pack on the table, a sports medicine doctor showing a simple diagram of the knee',
  opening: {
    scene: 'Tiago plays soccer and futsal six days a week. For two months, the bump below both kneecaps has hurt after games, when kneeling and going upstairs. He’s grown 4 inches this year.',
    dialogue: 'It hurts right on that bump, especially when I kneel.',
    narrator: 'During growth spurts, the tendon pulls on a growing bone spot below the knee. It’s an overuse injury, not a dangerous one.',
    narratorRole: 'Sports medicine physician',
  },
  history: {
    min: 3,
    q: [
      ['When does it hurt?', 'After playing, kneeling and stairs.', 'Activity-related.'],
      ['Any swelling of the knee joint or locking?', 'No.', 'Not internal derangement.'],
      ['Any night pain?', 'No.', 'Reassuring.'],
      ['How much do you play?', 'Six days a week.', 'Overuse.'],
      ['Have you grown recently?', 'Four inches this year.', 'Growth spurt.'],
    ],
  },
  exam: {
    text: 'The sports medicine doctor examines Tiago.',
    f: [['Below kneecaps', 'Tender, prominent bumps on both sides', 'abnormal'], ['Knee joint', 'No swelling, stable', 'normal'], ['Thigh muscles', 'Tight hamstrings and quads', 'note'], ['Hips', 'Normal', 'normal']],
    junior: ['Why does the bump hurt during a growth spurt?', [
      ['Bones grow faster than muscles stretch, so the tendon tugs hard on the growing spot', 'Right.', true],
      ['The bone is broken', 'Not broken.'],
      ['It’s a tumor', 'No.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Osgood-Schlatter disease: traction apophysitis of the tibial tubercle; clinical diagnosis', 'Correct.', true],
      ['Patellar tendon rupture', 'Can’t extend knee.'],
      ['Osteosarcoma', 'Night pain, mass in metaphysis.'],
    ]],
  },
  model: {
    junior: {
      layers: [['growth', 'Growth spurt makes bones longer fast', 'Muscles tighten.'], ['pull', 'The kneecap tendon pulls on a growth spot', 'Tibial tubercle.'], ['irritate', 'Repeated pulling irritates it', 'Kicking and jumping.'], ['bump', 'A tender bump forms', 'Settles after growth.']],
      clues: [['inches', 'Grew 4 inches', 'growth', 'Spurt.'], ['soccer', 'Six days of soccer', 'irritate', 'Overuse.'], ['bumpc', 'Tender bump', 'bump', 'Site.'], ['tight', 'Tight thighs', 'pull', 'More tension.'], ['kneel', 'Hurts to kneel', 'bump', 'Direct pressure.']],
      wrap: 'Tiago’s growth spurt made his bones grow faster than his muscles stretch. His kneecap tendon pulls hard on a growth spot below the knee, and repeated kicking irritates it.',
    },
    senior: {
      layers: [['apoph', 'Traction apophysitis', 'Tibial tubercle.'], ['quads', 'Quadriceps tightness', 'Increased tension.'], ['self', 'Self-limited', 'Resolves at physeal closure.'], ['ossicle', 'Possible residual ossicle', 'Rarely needs excision.']],
      clues: [['site', 'Tubercle tenderness', 'apoph', 'Location.'], ['bilat', 'Both sides', 'apoph', 'Common.'], ['flex', 'Tight quads and hamstrings', 'quads', 'Contributor.'], ['noxray', 'No X-ray needed if classic', 'self', 'Clinical.'], ['age', 'Age 13', 'self', 'Peak age.']],
      wrap: 'Your model predicts symptom control with activity modification, ice, stretching and a patellar strap; full resolution when growth ends.',
    },
  },
  ddx: {
    junior: { options: [
      ['osd', 'Growth-spot irritation (Osgood-Schlatter)', 'leading', 'Bump below kneecap, growth spurt, soccer.'],
      ['sinding', 'Irritation at the bottom of the kneecap', 'possible', 'Sinding-Larsen-Johansson.'],
      ['fracture', 'Fracture', 'unlikely', 'No injury.'],
    ] },
    senior: { options: [
      ['osd', 'Osgood-Schlatter', 'leading', 'Classic.'],
      ['slj', 'Sinding-Larsen-Johansson', 'possible', 'Inferior patellar pole.'],
      ['pfps', 'Patellofemoral pain', 'possible', 'Around kneecap.'],
      ['tumor', 'Bone tumor', 'cantmiss', 'Night pain.'],
    ] },
  },
  labs: { r: [
    ['Imaging', 'Not needed for classic presentation', '', '—', 'note'],
  ] },
  decision: {
    junior: ['What helps Tiago keep playing?', [
      ['Ice after games, stretching thighs, a knee strap, knee pads and playing as pain allows', 'Exactly.', true],
      ['Stop soccer for a year', 'Not necessary.'],
      ['Surgery', 'Not needed.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Relative rest guided by pain, ice, NSAIDs as needed, quadriceps and hamstring stretching, patellar tendon strap, kneeling pads; reassurance about self-limited course', 'Correct.', true],
      ['Cast for 6 weeks', 'Rarely needed.'],
      ['Steroid injection', 'Not recommended.'],
    ]],
    wrap: 'Tiago cuts back to four days a week, stretches daily and wears a knee strap. His pain drops enough to play every match.',
  },
  debrief: {
    science: 'Growth spots at tendon attachments are weaker than mature bone. During growth spurts, tight muscles pull hard on them. Repeated kicking and jumping irritate the spot below the kneecap.',
    pearl: 'Tender bump at the tibial tubercle in an active teen during a growth spurt: Osgood-Schlatter. It resolves when growth finishes.',
    uncertainty: 'How much to limit activity is individualized.',
    human: 'Tiago feared being benched. Learning he could keep playing with adjustments helped.',
    closing: 'Growing pains can be real and treatable.',
  },
  founder: 'Teaching point: tendons, growth plates, overuse. Pairs with Brennan (osteosarcoma) to teach red flags vs benign knee pain.',
});

export const ACL = makeCase({
  code: 'CASE-257', slug: 'acl', room: 'sports-medicine-clinic',
  title: 'The Pop on the Pivot', summary: 'Sixteen-year-old Siobhan planted her foot and pivoted during a basketball game. She heard a pop, her knee swelled within an hour and now it feels unstable.',
  specialty: 'Sports Medicine and Orthopedics', system: BJ, minutes: [15, 20],
  patient: { name: 'Siobhan Keane', age: 16, concern: 'Knee pop, swelling and instability after a pivot', interests: ['Basketball', 'Track'] },
  art: 'a 16-year-old Irish American girl in basketball gear sitting on an exam table in a sports medicine clinic with a swollen right knee, crutches leaning nearby, a sports medicine doctor performing a gentle knee stability test',
  opening: {
    scene: 'During a game, Siobhan planted her right foot and turned to drive. She felt and heard a pop and fell. Her knee swelled within an hour. Now it feels like it might give way.',
    dialogue: 'I heard it pop. My knee feels wobbly.',
    narrator: 'A pop, rapid swelling and instability after a non-contact pivot point to a torn ligament inside the knee.',
    narratorRole: 'Sports medicine physician',
  },
  history: {
    min: 3,
    q: [
      ['Did you get hit?', 'No, I just turned.', 'Non-contact mechanism.'],
      ['How fast did it swell?', 'Within an hour.', 'Blood in the joint (hemarthrosis).'],
      ['Does it give way?', 'It feels like it will.', 'Instability.'],
      ['Can you straighten it?', 'Almost.', 'Locking suggests meniscus tear.'],
      ['Any prior knee injury?', 'No.', 'First injury.'],
    ],
  },
  exam: {
    text: 'The sports medicine doctor examines Siobhan.',
    f: [['Right knee', 'Large swelling', 'abnormal'], ['Lachman test', 'Increased forward movement of shin, soft end', 'abnormal'], ['Joint line', 'Mild tenderness on the outside', 'note'], ['Kneecap', 'Stable', 'normal'], ['Circulation', 'Normal', 'normal']],
    junior: ['What does the ACL do?', [
      ['It keeps the shin bone from sliding forward and helps with twisting', 'Right.', true],
      ['It holds the kneecap', 'That’s other tissues.'],
      ['It connects muscle to bone', 'That’s a tendon.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['ACL tear (positive Lachman, rapid hemarthrosis, non-contact pivot); MRI to assess meniscus and other ligaments', 'Correct.', true],
      ['Patellar dislocation', 'Kneecap stable.'],
      ['MCL sprain alone', 'Valgus mechanism, no hemarthrosis usually.'],
    ]],
  },
  model: {
    junior: {
      layers: [['acl', 'The ACL is a rope inside the knee', 'Prevents sliding and twisting.'], ['pivot', 'Planting and turning stretched it too far', 'It tore.'], ['bleed', 'Torn ligament bleeds into the joint', 'Fast swelling.'], ['unstable', 'Without it, the knee feels wobbly', 'Gives way.']],
      clues: [['pop', 'Heard a pop', 'pivot', 'Tear.'], ['swell', 'Swelling in an hour', 'bleed', 'Blood.'], ['lachman', 'Shin slides forward', 'unstable', 'No ACL.'], ['mri', 'MRI shows ACL tear', 'acl', 'Confirms.'], ['nocontact', 'No hit', 'pivot', 'Classic.']],
      wrap: 'Siobhan’s ACL is a rope inside the knee. Planting and turning stretched it until it tore. It bled into her joint, and now her knee feels wobbly.',
    },
    senior: {
      layers: [['acll', 'ACL rupture', 'Anterior tibial translation.'], ['female', 'Higher risk in female athletes', 'Neuromuscular control, anatomy.'], ['assoc', 'Associated injuries', 'Meniscus, bone bruises.'], ['recon', 'Reconstruction and rehab', 'Return to sport 9 to 12 months.']],
      clues: [['mril', 'Complete ACL tear, lateral meniscus tear, bone bruises', 'assoc', 'Pattern.'], ['lach', 'Positive Lachman', 'acll', 'Most sensitive test.'], ['hem', 'Hemarthrosis', 'acll', 'Classic.'], ['phys', 'Near-closed growth plates', 'recon', 'Adult-type technique possible.'], ['sport', 'Pivoting sport', 'female', 'Risk.']],
      wrap: 'Your model predicts good return to play after ACL reconstruction with meniscus repair and a long rehab, plus an injury-prevention program to lower re-injury risk.',
    },
  },
  ddx: {
    junior: { options: [
      ['acl', 'Torn ACL', 'leading', 'Pop, fast swelling, wobbly knee.'],
      ['patella', 'Kneecap dislocation', 'possible', 'Kneecap is stable.'],
      ['sprain', 'Mild sprain', 'unlikely', 'Too much swelling and instability.'],
    ] },
    senior: { options: [
      ['aclt', 'ACL tear with meniscus tear', 'leading', 'Classic.'],
      ['pd', 'Patellar dislocation', 'possible', 'Apprehension test.'],
      ['ttf', 'Tibial spine avulsion', 'possible', 'Younger, open physes.'],
      ['mcl', 'MCL injury', 'possible', 'Valgus stress.'],
    ] },
  },
  labs: { r: [
    ['Knee X-ray', 'No fracture', '', '—', 'normal'],
    ['Knee MRI', 'Complete ACL tear, small lateral meniscus tear, bone bruises', '', '—', 'abnormal'],
  ] },
  decision: {
    junior: ['What helps Siobhan get back to basketball?', [
      ['Physical therapy first, then surgery to rebuild the ACL, then months of rehab and a prevention program', 'Exactly.', true],
      ['Play through it', 'Risks more damage.'],
      ['A brace alone forever', 'Not enough for pivoting sports.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Prehab to restore motion and reduce swelling, ACL reconstruction with meniscus repair, structured rehab with return-to-sport testing at 9 to 12 months, neuromuscular injury-prevention program', 'Correct.', true],
      ['Return to play in 2 weeks', 'Unsafe.'],
      ['Steroid injection', 'Not appropriate.'],
    ]],
    wrap: 'Siobhan has ACL reconstruction and works hard in rehab. Ten months later she passes her return-to-sport tests and joins her team’s injury-prevention warmup.',
  },
  debrief: {
    science: 'The ACL connects the thigh bone to the shin inside the knee and keeps the shin from sliding forward or twisting too far. A sudden plant and pivot can tear it. Torn ligaments bleed into the joint.',
    pearl: 'Pop, swelling within hours and instability after a pivot: ACL tear until proven otherwise. Prevention programs reduce risk, especially for girls.',
    uncertainty: 'The best timing and technique for surgery in teens near growth plate closure is still studied.',
    human: 'Siobhan grieved missing the season. Her team made her assistant coach during rehab.',
    closing: 'Prevention programs are medicine too.',
  },
  founder: 'Teaching point: ligaments, forces and torque (Senior Unit 8). Pairs with Tiago (Osgood) and ankle sprain.',
});
