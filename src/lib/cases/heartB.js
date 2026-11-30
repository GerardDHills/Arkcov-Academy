import { makeCase } from './kit';

// Heart cases, part B: blue babies. Values are illustrative teaching values.

const HC = 'Heart & Circulation';

export const BLUE_TGA = makeCase({
  code: 'CASE-098', slug: 'blue-newborn-tga', room: 'newborn-nursery', emergency: true,
  title: 'Blue From the First Hour', summary: 'Baby Rafael is deeply blue an hour after birth, but breathing comfortably. Oxygen barely helps. Find two arteries in the wrong places.',
  specialty: 'Neonatology', system: 'Newborn', minutes: [20, 30],
  patient: { name: 'Rafael Moreno', age: '1 hour', concern: 'Deep cyanosis soon after birth', interests: [] },
  art: 'a newborn baby boy with bluish skin lying on a radiant warmer in a delivery room, an oxygen sensor on his foot, a neonatologist watching a monitor reading 68 percent, a nurse preparing an IV pump, focused delivery room light',
  opening: {
    scene: 'Rafael was born at term after a normal pregnancy. Within an hour his skin is dusky blue. He breathes calmly and doesn’t seem distressed, but his oxygen saturation is 68% and barely rises with oxygen.',
    dialogue: 'Why is he blue if he’s breathing fine?',
    narrator: 'A blue baby who isn’t working hard to breathe usually has a heart problem, not a lung problem.',
    narratorRole: 'Neonatologist',
    speaker: 'Rafael’s father',
  },
  history: {
    min: 3, speaker: 'the delivery team',
    prompt: 'Ask the delivery team. Ask at least 3.',
    q: [
      ['Was the prenatal ultrasound normal?', 'The anatomy scan said the heart looked normal.', 'The four-chamber view can look normal in TGA; the outflow views are key.'],
      ['Is Mom diabetic?', 'Yes, type 1 diabetes, well controlled.', 'Maternal diabetes increases the risk of congenital heart disease, including TGA.'],
      ['Is he working hard to breathe?', 'No, just breathing a little fast.', 'Comfortable cyanosis points to the heart.'],
      ['Did oxygen help?', 'Only from 66% to 70%.', 'Poor response to oxygen suggests mixing problems, not lungs.'],
      ['Any fever in mom or concerns for infection?', 'No.', 'Sepsis is less likely.'],
    ],
  },
  exam: {
    text: 'The neonatologist examines Rafael.',
    f: [['Oxygen saturation', '68% on 100% oxygen', 'low'], ['Breathing', 'Mildly fast, no retractions', 'note'], ['Murmur', 'None', 'note'], ['Second heart sound', 'Loud and single', 'abnormal'], ['Pulses', 'Normal in all limbs', 'normal']],
    junior: ['Why doesn’t extra oxygen fix his color?', [
      ['Blood from his body goes back to his body without ever reaching his lungs', 'Right. Oxygen in the lungs can’t reach blood that never goes there.', true],
      ['His lungs are full of fluid', 'His breathing is comfortable, so his lungs are probably fine.'],
      ['The oxygen tank is empty', 'The equipment is working.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Failed hyperoxia test with comfortable breathing: cyanotic congenital heart disease, likely transposition of the great arteries', 'Correct. Start prostaglandin E1 and get an echo.', true],
      ['Respiratory distress syndrome', 'Would cause retractions and improve with oxygen and pressure.'],
      ['Persistent pulmonary hypertension', 'Possible, but the single loud S2 and comfortable breathing favor TGA.'],
    ]],
  },
  act: {
    title: 'Keep the blood mixing',
    junior: {
      prompt: 'Put the steps in order.',
      steps: [['Check breathing and give oxygen', 'Always start with the basics.'], ['Start medicine to keep the fetal vessel open', 'Lets blood mix.'], ['Do an echocardiogram', 'See the heart’s structure.'], ['Open the wall between the upper chambers if needed', 'More mixing.'], ['Plan the switch surgery', 'Puts the arteries in the right place.']],
      distractors: [['Wait a few days to see if he pinks up', 'He could get much worse as the vessel closes.'], ['Send him home with oxygen', 'He needs surgery.']],
    },
    senior: {
      prompt: 'Order the management of suspected TGA.',
      steps: [['Stabilize airway and breathing', 'ABCs.'], ['Start prostaglandin E1', 'Maintain ductal mixing.'], ['Urgent echocardiogram', 'Confirm anatomy and atrial septum size.'], ['Balloon atrial septostomy if mixing is inadequate', 'Rashkind procedure.'], ['Arterial switch operation in the first weeks', 'Definitive repair.']],
      distractors: [['Treat as pneumonia with antibiotics alone', 'Misses a ductal-dependent lesion.'], ['Delay prostaglandin until the echo is done', 'Start when suspected.']],
    },
  },
  model: {
    junior: {
      layers: [['switch', 'The two big arteries are switched', 'The aorta comes off the right side; the lung artery off the left.'], ['loops', 'Two separate loops', 'Body blood goes back to the body; lung blood goes back to the lungs.'], ['mix', 'Only small holes let them mix', 'The fetal shortcut and a hole in the upper wall.'], ['blue', 'Not enough oxygen reaches the body', 'He turns blue.']],
      clues: [['blue', 'Blue an hour after birth', 'blue', 'Little oxygen-rich blood reaches the body.'], ['oxy', 'Oxygen barely helps', 'loops', 'Lung oxygen stays in the lung loop.'], ['calm', 'Breathing comfortably', 'switch', 'His lungs are fine.'], ['echo', 'Echo shows switched arteries', 'switch', 'The cause.'], ['diabetes', 'Mom has diabetes', 'switch', 'A known risk factor.']],
      wrap: 'Rafael’s two big arteries are switched, making two separate loops. Blood from his body goes right back to his body, so only small mixing spots get oxygen to him.',
    },
    senior: {
      layers: [['dtga', 'D-transposition of the great arteries', 'Ventriculoarterial discordance.'], ['parallel', 'Parallel circulations', 'Survival depends on mixing.'], ['mixing', 'Mixing sites: PFO, PDA, VSD', 'Atrial-level mixing matters most.'], ['hypox', 'Severe hypoxemia and acidosis', 'If mixing is inadequate.']],
      clues: [['hyperox', 'Failed hyperoxia test', 'parallel', 'Oxygen can’t reach systemic circulation.'], ['s2', 'Single loud S2', 'dtga', 'Anterior aorta close to the chest wall.'], ['egg', 'Egg-on-a-string heart on X-ray', 'dtga', 'Narrow mediastinum.'], ['pfo', 'Restrictive PFO on echo', 'mixing', 'Reason for septostomy.'], ['idm', 'Infant of a diabetic mother', 'dtga', 'Risk factor.']],
      wrap: 'Your model predicts improved saturations after balloon septostomy and an arterial switch operation within about two weeks.',
    },
  },
  ddx: {
    junior: { options: [
      ['tga', 'Switched big arteries (TGA)', 'leading', 'Blue from birth, comfortable breathing, oxygen doesn’t help.'],
      ['lungs', 'A lung problem', 'possible', 'Lungs usually cause hard breathing.'],
      ['tof', 'Tetralogy of Fallot', 'possible', 'Usually a loud murmur.'],
      ['infection', 'Infection', 'cantmiss', 'Always considered in sick newborns.'],
    ] },
    senior: { options: [
      ['tga', 'D-transposition of the great arteries', 'leading', 'Most common cyanotic lesion in the first day.'],
      ['pphn', 'Persistent pulmonary hypertension', 'possible', 'Pre/post-ductal saturation difference.'],
      ['tapvr', 'Obstructed TAPVR', 'cantmiss', 'Severe cyanosis with respiratory distress and a white-out lung.'],
      ['pa', 'Pulmonary atresia', 'possible', 'Ductal-dependent pulmonary flow.'],
      ['rds', 'Respiratory distress syndrome', 'unlikely', 'Term infant, comfortable breathing.'],
    ] },
  },
  labs: { title: 'Tests', both: true, r: [
    ['Hyperoxia test (PaO₂ on 100% O₂)', '38', 'mmHg', 'over 150 if lungs are the problem', 'low'],
    ['Chest X-ray', 'Egg-on-a-string heart shape', '', '—', 'abnormal'],
    ['Echocardiogram', 'Aorta from right ventricle, pulmonary artery from left; small atrial opening', '', '—', 'abnormal'],
  ] },
  decision: {
    junior: ['What does Rafael need?', [
      ['Medicine to keep mixing, a small balloon procedure, then surgery to switch his arteries back', 'Exactly. The arterial switch gives most babies a normal life.', true],
      ['More oxygen', 'Oxygen alone can’t fix the plumbing.'],
      ['Nothing; babies are often blue', 'Hands and feet can be blue, but not the whole body.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['PGE1, balloon atrial septostomy, arterial switch operation with coronary transfer', 'Correct.', true],
      ['Fontan pathway', 'Used for single-ventricle hearts, not TGA.'],
      ['Long-term oxygen and watchful waiting', 'Fatal without repair.'],
    ]],
    wrap: 'After a balloon septostomy, Rafael’s saturations rise to the 80s. At 6 days old he has the arterial switch. He goes home pink at 3 weeks.',
  },
  debrief: {
    science: 'Normally, blood goes body → right heart → lungs → left heart → body. In TGA, the arteries are swapped, creating two separate circles. The baby survives only where blood can cross between them.',
    pearl: 'A blue newborn who breathes comfortably and doesn’t improve with oxygen has a heart problem until proven otherwise.',
    uncertainty: 'Adults who had the arterial switch as babies are now being studied for long-term coronary and valve health.',
    human: 'Rafael’s parents had to watch surgeons take their newborn away within days of birth. Hospitals that let families stay close help them cope.',
    closing: 'Plumbing problems need plumbing solutions. Surgeons rebuilt the right path.',
  },
  founder: 'Teaching point: series vs parallel circulation; hyperoxia test. Diagram: normal circulation vs TGA.',
});

export const BABY_TRUNCUS = makeCase({
  code: 'CASE-099', slug: 'baby-truncus', room: 'heart-center',
  title: 'One Artery for Everything', summary: 'Baby Nalani breathes fast, has a mild blue tint and low calcium. One big artery leaves her heart, and a missing piece of chromosome 22 links it all.',
  specialty: 'Pediatric Cardiology', system: HC, minutes: [20, 30],
  patient: { name: 'Nalani Akana', age: '5 days', concern: 'Fast breathing, mild cyanosis and jitteriness', interests: [] },
  art: 'a 5-day-old Native Hawaiian baby girl in a hospital bassinet breathing fast, small IV in her hand, a cardiologist with an echocardiogram probe and a geneticist holding a chromosome chart, her parents at the bedside, soft hospital light',
  opening: {
    scene: 'Nalani’s oxygen saturation is 88%, she breathes fast, and today she is jittery with a seizure-like episode. Her calcium is low. The cardiology and genetics teams arrive together.',
    dialogue: 'Her heart, her calcium and now genetics? Are these connected?',
    narrator: 'When several body systems are affected at once, look for one cause. In medicine, this is called unifying the diagnosis.',
    narratorRole: 'Pediatric geneticist',
    speaker: 'Nalani’s mother',
  },
  history: {
    min: 3, speaker: 'Nalani’s parents',
    q: [
      ['How is she feeding?', 'Slowly. Milk sometimes comes out her nose.', 'Nasal regurgitation suggests a palate problem.'],
      ['When did the jitteriness start?', 'This morning.', 'Low calcium causes jitteriness and seizures.'],
      ['Has anyone in the family had heart defects, learning problems or cleft palate?', 'My brother had a heart surgery as a baby and has learning problems.', '22q11.2 deletion can be inherited.'],
      ['Has she had infections?', 'Not yet.', 'Small or absent thymus can lower T-cells.'],
      ['Were there any prenatal concerns?', 'They said they couldn’t see the heart well.', 'Truncus is often missed prenatally.'],
    ],
  },
  exam: {
    text: 'The team examines Nalani.',
    f: [['Oxygen saturation', '88%', 'low'], ['Pulses', 'Bounding', 'abnormal'], ['Murmur', 'Systolic murmur with an ejection click', 'abnormal'], ['Face', 'Small jaw, wide-set eyes, small ears', 'note'], ['Palate', 'Small cleft at the back of the soft palate', 'abnormal'], ['Ionized calcium', 'Low', 'low']],
    junior: ['What is the best way to think about Nalani’s problems?', [
      ['Look for one cause that explains the heart, the calcium and the palate together', 'Right. One genetic change can affect many organs that form at the same time.', true],
      ['Treat each problem as a separate disease', 'You can, but you might miss the connection.'],
      ['It’s bad luck', 'There’s a pattern here.'],
    ]],
    senior: ['What unifying diagnosis fits?', [
      ['22q11.2 deletion syndrome with truncus arteriosus, hypocalcemia from hypoparathyroidism and palate anomaly', 'Correct. Remember CATCH-22: Cardiac, Abnormal face, Thymic hypoplasia, Cleft palate, Hypocalcemia.', true],
      ['Isolated truncus arteriosus', 'Doesn’t explain hypocalcemia and cleft palate.'],
      ['Neonatal sepsis', 'Doesn’t unify these findings.'],
    ]],
  },
  model: {
    junior: {
      layers: [['gene', 'A tiny missing piece of chromosome 22', 'Some genes are missing.'], ['build', 'Organs forming at the same time are affected', 'Heart arteries, palate, thymus, parathyroid glands.'], ['heart', 'One big artery leaves the heart', 'Blood mixes and floods the lungs.'], ['calcium', 'Low calcium', 'Small parathyroid glands.']],
      clues: [['uncle', 'Uncle with heart surgery and learning problems', 'gene', 'It can run in families.'], ['click', 'Murmur with a click', 'heart', 'One big valve.'], ['blue', 'Oxygen 88%', 'heart', 'Mixed blood.'], ['jitter', 'Jittery, low calcium', 'calcium', 'Parathyroid glands too small.'], ['palate', 'Cleft palate, milk from nose', 'build', 'The palate formed incompletely.']],
      wrap: 'Nalani is missing a tiny piece of chromosome 22. Organs that form at the same time were affected: one big artery leaves her heart, her parathyroid glands are small so her calcium is low, and her palate didn’t fully close.',
    },
    senior: {
      layers: [['del', '22q11.2 microdeletion (TBX1)', 'Third and fourth pharyngeal pouch development.'], ['conot', 'Conotruncal anomaly', 'Truncus arteriosus.'], ['para', 'Hypoparathyroidism', 'Hypocalcemia.'], ['thy', 'Thymic hypoplasia', 'T-cell deficiency.'], ['flow', 'Pulmonary overcirculation', 'CHF as PVR falls.']],
      clues: [['fish', 'Deletion found on microarray', 'del', 'Diagnosis.'], ['single', 'Single great artery with truncal valve', 'conot', 'Truncus.'], ['ca', 'Ionized calcium 0.8', 'para', 'Low PTH.'], ['cd3', 'Low CD3 count', 'thy', 'T-cell lymphopenia.'], ['bound', 'Bounding pulses, tachypnea', 'flow', 'Diastolic runoff to the lungs.']],
      wrap: 'Your model predicts a low PTH, low T-cell counts, and the need for irradiated blood products until immune status is known.',
    },
  },
  ddx: {
    junior: { options: [
      ['22q', 'A missing piece of chromosome 22', 'leading', 'Heart, calcium and palate together.'],
      ['heart', 'A heart defect only', 'possible', 'Doesn’t explain the calcium and palate.'],
      ['sepsis', 'Infection', 'cantmiss', 'Can cause seizures in newborns.'],
      ['down', 'Down syndrome', 'possible', 'Another cause of heart defects, with different features.'],
    ] },
    senior: { options: [
      ['22q', '22q11.2 deletion with truncus arteriosus', 'leading', 'Unifies all findings.'],
      ['charge', 'CHARGE syndrome', 'possible', 'Coloboma, choanal atresia, ear anomalies.'],
      ['iaa', 'Interrupted aortic arch type B', 'possible', 'Also 22q11-associated; check echo.'],
      ['hypoca', 'Isolated neonatal hypocalcemia', 'possible', 'From maternal factors; doesn’t explain the heart.'],
      ['sepsis', 'Neonatal sepsis', 'cantmiss', 'Cultures if febrile or unstable.'],
    ] },
  },
  labs: { both: true, r: [
    ['Ionized calcium', '0.8', 'mmol/L', '1.1–1.4', 'low'],
    ['Parathyroid hormone', 'Low', '', 'normal', 'low'],
    ['CD3 T-cell count', 'Low', '', 'normal for age', 'low'],
    ['Echocardiogram', 'Single great artery (truncus) over a VSD', '', '—', 'abnormal'],
    ['Chromosomal microarray', '22q11.2 deletion', '', '—', 'abnormal'],
  ] },
  decision: {
    junior: ['What does Nalani’s care team plan?', [
      ['Calcium now, heart surgery soon, palate repair later, and genetic testing for the family', 'Exactly. One diagnosis guides the whole team.', true],
      ['Only heart surgery', 'Her calcium and immune system need care too.'],
      ['Nothing until she is older', 'The heart and calcium need treatment now.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['IV calcium; irradiated, CMV-safe blood products; truncus repair in the first weeks; immunology, endocrine, palate and development follow-up; parental testing', 'Correct.', true],
      ['Routine blood transfusion during surgery', 'Must be irradiated to prevent graft-versus-host disease.'],
      ['Live vaccines on schedule', 'Hold until T-cell function is known.'],
    ]],
    wrap: 'Nalani’s calcium normalizes and her truncus is repaired at 2 weeks. Her uncle is tested and has the same deletion, which finally explains his history too.',
  },
  debrief: {
    science: 'Early in development, structures called pharyngeal pouches form the thymus, parathyroid glands, parts of the face and the heart’s outflow tracts. A deletion on chromosome 22 disturbs all of these at once.',
    pearl: 'Heart defect plus low calcium in a newborn: think 22q11.2 deletion. Use irradiated blood until immune function is known.',
    uncertainty: 'The same deletion can cause very different severity in different family members. Researchers are still learning why.',
    human: 'Nalani’s diagnosis also gave her uncle answers he’d waited 30 years for.',
    closing: 'Genetics connects patients across generations.',
  },
  founder: 'Teaching point: pharyngeal pouch embryology; unifying diagnosis; CATCH-22 mnemonic (used in his Atlas). Pairs with DiGeorge in the immunology batch.',
});

export const BABY_TAPVR = makeCase({
  code: 'CASE-100', slug: 'baby-tapvr', room: 'newborn-nursery', emergency: true,
  title: 'The Veins That Went the Wrong Way', summary: 'Baby Ikenna is blue and struggling to breathe on his second day. His chest X-ray looks like pneumonia. It isn’t.',
  specialty: 'Neonatology', system: 'Newborn', minutes: [20, 30],
  patient: { name: 'Ikenna Eze', age: '2 days', concern: 'Severe cyanosis and breathing distress', interests: [] },
  art: 'a 2-day-old Nigerian American baby boy on a NICU warmer in respiratory distress with an oxygen mask, a chest X-ray on a monitor showing hazy lungs, a neonatologist and cardiologist reviewing an echo together, tense but focused NICU light',
  opening: {
    scene: 'Ikenna breathes fast and grunts. His saturation is 74% despite oxygen and his chest X-ray shows hazy, white lungs. The resident suspects pneumonia, but antibiotics and oxygen aren’t helping.',
    dialogue: 'They said it might be pneumonia. Why isn’t he getting better?',
    narrator: 'When a “lung problem” doesn’t act like a lung problem, look at the heart.',
    narratorRole: 'Pediatric cardiologist',
    speaker: 'Ikenna’s father',
  },
  history: {
    min: 3, speaker: 'the NICU team',
    prompt: 'Ask the NICU team. Ask at least 3.',
    q: [
      ['Is the heart size large on X-ray?', 'No, it looks small.', 'A small heart with wet lungs suggests obstructed venous return.'],
      ['Did antibiotics or surfactant help?', 'Neither.', 'Lung treatments failing points elsewhere.'],
      ['Is there a murmur?', 'No murmur.', 'Obstructed TAPVR often has no murmur.'],
      ['Was the pregnancy normal?', 'Yes.', 'TAPVR is hard to detect prenatally.'],
      ['What is his blood gas?', 'Acidotic.', 'Severe hypoxemia and low output.'],
    ],
  },
  exam: {
    text: 'The cardiologist examines Ikenna.',
    f: [['Oxygen saturation', '74% on high-flow oxygen', 'low'], ['Breathing', 'Grunting, retracting', 'abnormal'], ['Murmur', 'None', 'note'], ['Liver', 'Enlarged', 'abnormal'], ['Chest X-ray', 'Small heart, diffuse white lungs', 'abnormal']],
    junior: ['Why might the lungs look wet if the problem is in the heart?', [
      ['Blood leaving the lungs can’t get back to the heart, so it backs up and fluid leaks into the lungs', 'Right. A traffic jam in the lung veins.', true],
      ['He has pneumonia for sure', 'Antibiotics didn’t help, so think again.'],
      ['He swallowed milk into his lungs', 'Possible, but doesn’t explain this severe, worsening picture.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Obstructed total anomalous pulmonary venous return: pulmonary venous congestion with a small heart', 'Correct. This is one of the few true cardiac surgical emergencies in newborns.', true],
      ['Respiratory distress syndrome', 'Term infant; surfactant didn’t help.'],
      ['PPHN', 'Can mimic; echo distinguishes.'],
    ]],
  },
  model: {
    junior: {
      layers: [['wrong', 'The lung veins connect to the wrong place', 'Not to the left heart.'], ['block', 'Their path is squeezed', 'Blood can’t drain from the lungs.'], ['wet', 'The lungs fill with fluid', 'A traffic jam.'], ['blue', 'Little oxygen reaches the body', 'He turns blue.']],
      clues: [['white', 'White, wet-looking lungs', 'wet', 'Fluid backup.'], ['small', 'Small heart on X-ray', 'block', 'Blood isn’t reaching the heart easily.'], ['noabx', 'Antibiotics didn’t help', 'wrong', 'It isn’t an infection.'], ['sat', 'Oxygen 74%', 'blue', 'Too little oxygen.'], ['echo', 'Echo shows veins draining below the diaphragm', 'wrong', 'The cause.']],
      wrap: 'Ikenna’s lung veins drain to the wrong place through a squeezed path. Blood backs up in his lungs, which fill with fluid, and too little oxygen reaches his body.',
    },
    senior: {
      layers: [['anat', 'Anomalous pulmonary venous connection', 'Infradiaphragmatic type here.'], ['obst', 'Venous obstruction', 'Through the liver or ductus venosus.'], ['edema', 'Pulmonary venous hypertension and edema', 'Ground-glass lungs.'], ['mix', 'Obligatory right-to-left atrial shunt', 'All blood mixes at the atrial level.']],
      clues: [['ivc', 'Vertical vein to the portal system', 'anat', 'Infracardiac.'], ['hep', 'Hepatomegaly', 'obst', 'Venous congestion.'], ['ground', 'Ground-glass lungs, small heart', 'edema', 'Classic X-ray.'], ['asd', 'Right-to-left flow at the PFO', 'mix', 'Only route to the left heart.'], ['acid', 'Metabolic acidosis', 'obst', 'Low cardiac output.']],
      wrap: 'Your model predicts that prostaglandin won’t fix this (it may even worsen congestion) and that emergency surgery to reconnect the veins to the left atrium is needed.',
    },
  },
  ddx: {
    junior: { options: [
      ['tapvr', 'Lung veins connected to the wrong place', 'leading', 'Wet lungs, small heart, lung treatments failing.'],
      ['pneumonia', 'Pneumonia', 'possible', 'The first guess, but treatment didn’t help.'],
      ['tga', 'Switched big arteries', 'possible', 'Blue, but usually with comfortable breathing.'],
      ['lungs', 'Immature lungs', 'unlikely', 'He was born at term.'],
    ] },
    senior: { options: [
      ['tapvr', 'Obstructed infracardiac TAPVR', 'leading', 'Classic X-ray and failed lung therapy.'],
      ['pphn', 'PPHN', 'possible', 'Echo shows normal venous connections.'],
      ['pneumonia', 'Congenital pneumonia', 'possible', 'Should respond to antibiotics and support.'],
      ['hlhs', 'HLHS with restrictive atrial septum', 'cantmiss', 'Also causes pulmonary venous congestion.'],
      ['mas', 'Meconium aspiration', 'unlikely', 'No meconium history.'],
    ] },
  },
  labs: { r: [
    ['Arterial pH', '7.18', '', '7.35–7.45', 'low'],
    ['PaO₂', '28', 'mmHg', '60–90', 'low'],
    ['Echocardiogram', 'All pulmonary veins drain to a vessel below the diaphragm; obstructed', '', '—', 'abnormal'],
  ] },
  decision: {
    junior: ['What does Ikenna need?', [
      ['Emergency heart surgery to connect his lung veins to the correct chamber', 'Exactly. This one can’t wait.', true],
      ['More antibiotics', 'It isn’t an infection.'],
      ['Wait for his lungs to mature', 'His lungs are mature; the plumbing is wrong.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Emergent surgical repair of obstructed TAPVR; support with intubation and possibly ECMO', 'Correct.', true],
      ['Prostaglandin E1 as definitive bridge', 'Doesn’t relieve venous obstruction and may worsen edema.'],
      ['Surfactant and high-frequency ventilation only', 'Delays the needed surgery.'],
    ]],
    wrap: 'Surgeons reconnect Ikenna’s pulmonary veins that night. His lungs clear within days, and he goes home at 4 weeks.',
  },
  debrief: {
    science: 'The four pulmonary veins carry oxygen-rich blood from the lungs to the left atrium. In TAPVR, they drain into a vein on the wrong side. If that path is narrowed, blood backs up in the lungs and the baby becomes blue and breathless.',
    pearl: 'A newborn with severe cyanosis, white lungs and a small heart on X-ray who doesn’t respond to lung treatment: think obstructed TAPVR.',
    uncertainty: 'Some children develop narrowing of the repaired veins later, which is hard to treat.',
    human: 'Ikenna’s father had already started to grieve when the surgeon explained there was a fix.',
    closing: 'Good healers revisit their first guess when the evidence doesn’t fit.',
  },
  founder: 'Teaching point: anchoring bias (pneumonia), pulmonary venous obstruction. Use in a session on diagnostic reasoning.',
});

export const BABY_HLHS = makeCase({
  code: 'CASE-101', slug: 'baby-hlhs', room: 'newborn-nursery', emergency: true,
  title: 'Half a Heart', summary: 'Baby Wren was diagnosed before birth with a tiny left heart. Learn how surgeons rebuild a circulation that works with one pumping chamber.',
  specialty: 'Pediatric Cardiology', system: 'Newborn', minutes: [20, 30],
  patient: { name: 'Wren Abernathy', age: '1 day', concern: 'Prenatal diagnosis of hypoplastic left heart syndrome', interests: [] },
  art: 'a newborn baby girl in a cardiac ICU bed with an IV line and soft monitor leads, a small prostaglandin infusion pump beside her, her parents leaning close and holding her tiny hand, a cardiac surgeon showing them a hand-drawn heart diagram, gentle hopeful light',
  opening: {
    scene: 'At Wren’s 20-week ultrasound, her left ventricle was tiny. Her parents met the heart team before she was born. She arrives on a prostaglandin infusion, pink and calm, waiting for her first surgery.',
    dialogue: 'They told us she has half a heart. How can she live?',
    narrator: 'Some hearts can’t be fixed back to normal. Surgeons can rebuild the plumbing so one ventricle does the work of two.',
    narratorRole: 'Pediatric cardiac surgeon',
    speaker: 'Wren’s mother',
  },
  history: {
    min: 3, speaker: 'Wren’s parents and the team',
    q: [
      ['Why is she on a medicine drip already?', 'To keep the ductus open.', 'Her whole body depends on blood crossing the ductus from the right ventricle.'],
      ['Why is her oxygen only 85%, and is that OK?', 'The team says that’s the target.', 'In single-ventricle circulation, mixed blood is expected; too high can mean too much lung flow.'],
      ['How many surgeries will she need?', 'Usually three in the first few years.', 'Norwood, Glenn, Fontan.'],
      ['What would happen without treatment?', 'She would go into shock when the ductus closes.', 'HLHS is fatal without intervention.'],
      ['Are there other options?', 'Transplant in some cases, or comfort care.', 'Families are offered all options with honest information.'],
    ],
  },
  exam: {
    text: 'The cardiologist examines Wren.',
    f: [['Oxygen saturation', '85%', 'note'], ['Pulses', 'Equal, a little weak', 'note'], ['Second heart sound', 'Single', 'abnormal'], ['Breathing', 'Comfortable', 'normal'], ['Echo', 'Tiny left ventricle and aorta; right ventricle doing all the work', 'abnormal']],
    junior: ['Why is the ductus so important for Wren?', [
      ['It’s the only path for blood from her working right side to reach her body', 'Right. Without it, her body gets almost no blood.', true],
      ['It brings blood to her lungs', 'In HLHS, it brings blood to her body.'],
      ['It doesn’t matter', 'It’s life or death for her right now.'],
    ]],
    senior: ['How do you interpret her physiology?', [
      ['Ductal-dependent systemic circulation with a single right ventricle supplying both lungs and body', 'Correct. Balancing lung and body flow is the challenge until surgery.', true],
      ['Ductal-dependent pulmonary circulation', 'That’s lesions like pulmonary atresia.'],
      ['Normal transitional circulation', 'The left heart can’t support the body.'],
    ]],
  },
  model: {
    junior: {
      layers: [['small', 'The left pump never grew', 'Too small to pump to the body.'], ['right', 'The right pump does all the work', 'Pumping to lungs and body.'], ['duct', 'The ductus carries blood to the body', 'Kept open with medicine.'], ['plan', 'Surgeons reroute the plumbing in stages', 'So one pump can do the job.']],
      clues: [['echo', 'Tiny left ventricle', 'small', 'The cause.'], ['pge', 'On a medicine drip', 'duct', 'Keeps the path open.'], ['sat85', 'Oxygen 85% is the goal', 'right', 'Blood is mixed in one pump.'], ['three', 'Three surgeries planned', 'plan', 'Step by step.'], ['single', 'Single heart sound', 'small', 'The aortic valve is tiny.']],
      wrap: 'Wren’s left pump never grew. Her right pump does all the work, and the ductus carries blood to her body until surgeons reroute her plumbing in stages.',
    },
    senior: {
      layers: [['hypo', 'Hypoplasia of LV, mitral and aortic valves, ascending aorta', 'Left heart can’t support systemic output.'], ['sv', 'Single right ventricle', 'Pumps to both circulations.'], ['balance', 'Qp:Qs balance', 'Too much lung flow steals from the body.'], ['staged', 'Staged palliation', 'Norwood, then bidirectional Glenn, then Fontan.']],
      clues: [['tiny', 'Diminutive LV and aorta', 'hypo', 'Diagnosis.'], ['pge1', 'PGE1 infusion', 'sv', 'Ductus supplies the systemic circulation.'], ['target', 'SpO₂ target 75 to 85%', 'balance', 'Avoids pulmonary overcirculation.'], ['o2', 'Avoid high oxygen', 'balance', 'Oxygen lowers PVR and steals systemic flow.'], ['fontan', 'Fontan by age 2 to 4', 'staged', 'Passive lung blood flow.']],
      wrap: 'Your model predicts that after the Fontan, blood from the body flows passively into the lungs without a pumping chamber, and the single ventricle pumps only to the body.',
    },
  },
  ddx: {
    junior: { options: [
      ['hlhs', 'Underdeveloped left heart (HLHS)', 'leading', 'Seen before birth and confirmed by echo.'],
      ['coarc', 'Pinched aorta', 'possible', 'Can also depend on the ductus.'],
      ['as', 'A tight aortic valve', 'possible', 'A milder relative of HLHS.'],
      ['normal', 'A normal heart', 'unlikely', 'The echo is clear.'],
    ] },
    senior: { options: [
      ['hlhs', 'Hypoplastic left heart syndrome', 'leading', 'Prenatal and postnatal echo.'],
      ['cas', 'Critical aortic stenosis', 'possible', 'Some may be candidates for two-ventricle repair.'],
      ['coarc', 'Coarctation with borderline LV', 'possible', 'Careful echo measurements.'],
      ['ras', 'Restrictive atrial septum', 'cantmiss', 'Needs emergency septal intervention at birth.'],
    ] },
  },
  decision: {
    junior: ['What is the plan for Wren?', [
      ['Three surgeries over a few years to reroute blood so her one pump can serve her whole body', 'Exactly. Many kids with HLHS go to school, play and grow up.', true],
      ['One surgery to grow a new left ventricle', 'A ventricle can’t be grown; the plumbing is rerouted.'],
      ['Medicine alone forever', 'Medicine keeps her safe until surgery.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Continue PGE1, avoid excess oxygen, Norwood procedure in the first week, then Glenn at 4 to 6 months and Fontan at 2 to 4 years; families offered transplant and comfort care options too', 'Correct.', true],
      ['Arterial switch', 'For TGA.'],
      ['Give 100% oxygen to raise saturation', 'Would steal flow from the body.'],
    ]],
    wrap: 'Wren has her Norwood at 5 days old. Her parents learn to track her oxygen and weight at home. At her Glenn surgery, she’s cooing at the nurses.',
  },
  debrief: {
    science: 'In a single-ventricle heart, surgeons gradually connect the veins from the body straight to the lung arteries, so blood flows to the lungs without a pump. The one ventricle then pumps only to the body. This is the Fontan circulation.',
    pearl: 'In single-ventricle babies, “more oxygen” isn’t always better. Balance between lung and body flow is the goal.',
    uncertainty: 'Adults living with a Fontan circulation face liver and heart challenges that researchers are actively studying.',
    human: 'Wren’s parents were offered every option, including comfort care. Supporting a family’s informed choice is part of healing.',
    closing: 'Medicine sometimes builds new solutions where nature left a gap.',
  },
  founder: 'Teaching point: single-ventricle physiology, staged palliation, Qp:Qs balance; ethics of shared decision-making. Senior case conference topic.',
});

export const BABY_TRICUSPID = makeCase({
  code: 'CASE-102', slug: 'baby-tricuspid', room: 'heart-center',
  title: 'The Missing Door', summary: 'Baby Jasper is blue and his ECG points left when a newborn’s should point right. One heart valve never formed.',
  specialty: 'Pediatric Cardiology', system: HC, minutes: [15, 25],
  patient: { name: 'Jasper Lindgren', age: '3 days', concern: 'Persistent cyanosis', interests: [] },
  art: 'a 3-day-old baby boy with slightly blue lips in a heart center bassinet, an ECG strip printing on a cart, a cardiologist pointing at the tracing while explaining to his parents, calm clinical light',
  opening: {
    scene: 'Jasper’s saturation has stayed around 80% since birth. He feeds a little slowly but isn’t in distress. His ECG surprises the resident: the axis points up and to the left.',
    dialogue: 'The ECG is backwards for a newborn, isn’t it?',
    narrator: 'An ECG is a map of the heart’s muscle. When one ventricle is missing, the map shifts.',
    narratorRole: 'Pediatric cardiologist',
    speaker: 'The pediatric resident',
  },
  history: {
    min: 3, speaker: 'Jasper’s parents and the resident',
    q: [
      ['Has he been blue since birth?', 'Yes, mostly around his lips.', 'Cyanosis from birth suggests a structural heart problem.'],
      ['Does he breathe hard?', 'No.', 'Comfortable cyanosis.'],
      ['Is there a murmur?', 'A soft one at the lower left chest.', 'Flow through a small VSD.'],
      ['Why is the axis unusual?', 'Newborns usually have right-sided dominance.', 'Left axis deviation in a cyanotic newborn is a classic clue.'],
      ['Any family history of heart defects?', 'No.', 'Most are sporadic.'],
    ],
  },
  exam: {
    text: 'The cardiologist examines Jasper.',
    f: [['Oxygen saturation', '80%', 'low'], ['Murmur', 'Soft holosystolic murmur', 'abnormal'], ['Breathing', 'Comfortable', 'normal'], ['ECG', 'Left axis deviation, small right-sided forces', 'abnormal'], ['Liver', 'Normal', 'normal']],
    junior: ['What could explain a newborn’s ECG pointing to the left?', [
      ['His right pumping chamber is very small, so the left side’s electricity dominates', 'Right. Newborns usually have big right sides; Jasper doesn’t.', true],
      ['The ECG leads are on backwards', 'A good thing to check, but they were placed correctly.'],
      ['He’s older than he looks', 'Age doesn’t explain it.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Cyanotic newborn with left axis deviation: tricuspid atresia', 'Correct. A classic board pairing.', true],
      ['Tetralogy of Fallot', 'TOF shows right axis and RVH.'],
      ['AV canal defect', 'Also has a superior axis, but usually isn’t this cyanotic.'],
    ]],
  },
  model: {
    junior: {
      layers: [['nodoor', 'The door between the right chambers never formed', 'The tricuspid valve.'], ['detour', 'Blood takes a detour through the upper wall', 'From right atrium to left atrium.'], ['mix', 'Blue and red blood mix in the left side', 'Mixed blood goes to the body.'], ['smallrv', 'The right pump stays small', 'Little blood enters it.']],
      clues: [['blue', 'Oxygen 80%', 'mix', 'Mixed blood.'], ['axis', 'Left axis on ECG', 'smallrv', 'Small right side.'], ['murmur', 'Soft murmur', 'smallrv', 'Some blood squeezes through a small hole into the right pump.'], ['echo', 'Echo shows no tricuspid valve', 'nodoor', 'The cause.']],
      wrap: 'Jasper’s tricuspid valve never formed, so blood detours through the upper wall and mixes in the left side. His right pump stays small, which flips his ECG.',
    },
    senior: {
      layers: [['atresia', 'Absent tricuspid valve', 'No RA-to-RV flow.'], ['asd', 'Obligatory atrial shunt', 'Right-to-left.'], ['vsd', 'VSD supplies the hypoplastic RV', 'And pulmonary flow.'], ['lv', 'LV dominance', 'Left axis deviation.']],
      clues: [['lad', 'Left axis deviation', 'lv', 'Classic.'], ['cyan', 'Saturation 80%', 'asd', 'Complete mixing.'], ['hss', 'Holosystolic murmur', 'vsd', 'Flow across the VSD.'], ['echo', 'Plate of tissue instead of a tricuspid valve', 'atresia', 'Diagnosis.']],
      wrap: 'Your model predicts the single-ventricle pathway (Glenn, then Fontan), similar to HLHS but with the left ventricle as the pumping chamber.',
    },
  },
  ddx: {
    junior: { options: [
      ['ta', 'Missing tricuspid valve', 'leading', 'Blue newborn with a left-pointing ECG.'],
      ['tof', 'Tetralogy of Fallot', 'possible', 'Blue with a murmur, but the ECG points right.'],
      ['tga', 'Switched big arteries', 'possible', 'Blue from birth.'],
      ['lung', 'Lung problem', 'unlikely', 'Breathing is comfortable.'],
    ] },
    senior: { options: [
      ['ta', 'Tricuspid atresia', 'leading', 'LAD plus cyanosis.'],
      ['tof', 'Tetralogy of Fallot', 'possible', 'RAD and RVH.'],
      ['ebstein', 'Ebstein anomaly', 'possible', 'Huge right atrium, WPW association.'],
      ['pa-ivs', 'Pulmonary atresia with intact septum', 'possible', 'Ductal-dependent pulmonary flow.'],
    ] },
  },
  labs: { title: 'Heart tests', both: true, r: [
    ['ECG', 'Left axis deviation, left ventricular dominance', '', '—', 'abnormal'],
    ['Echocardiogram', 'No tricuspid valve, small right ventricle, ASD and small VSD', '', '—', 'abnormal'],
  ] },
  decision: {
    junior: ['What is Jasper’s plan?', [
      ['A series of surgeries that let his left pump serve his whole body, like the plan for HLHS', 'Exactly. One good pump, rerouted plumbing.', true],
      ['Build him a new valve now', 'A new valve wouldn’t fix the tiny right chamber.'],
      ['Nothing', 'He needs a plan to grow safely.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Monitor saturation and growth; shunt or banding as needed; Glenn at 4 to 6 months; Fontan later', 'Correct. Initial steps depend on how much lung flow he has.', true],
      ['Arterial switch', 'For TGA.'],
      ['Valve replacement', 'Not the approach for tricuspid atresia.'],
    ]],
    wrap: 'Jasper’s lung flow is balanced, so he goes home and returns for his Glenn at 5 months. He is a smiley, chubby baby by then.',
  },
  debrief: {
    science: 'An ECG reads the electrical activity of heart muscle. More muscle on one side pulls the axis toward it. Newborns normally have big right ventricles from fetal life, so their axis points right. A small right ventricle flips that.',
    pearl: 'Cyanotic newborn + left axis deviation on ECG = think tricuspid atresia.',
    uncertainty: 'The best timing for each stage of single-ventricle surgery is still being refined.',
    human: 'Jasper’s parents kept a journal of every oxygen reading. Data from families helps care teams.',
    closing: 'The ECG is physics you can read.',
  },
  founder: 'Teaching point: ECG axis and ventricular mass. Pairs with HLHS for single-ventricle physiology.',
});
