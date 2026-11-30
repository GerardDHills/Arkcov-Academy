import { makeCase } from './kit';

// Heart cases, part A: holes and narrowings. Values are illustrative teaching values.

const HC = 'Heart & Circulation';

export const KOFI_ASD = makeCase({
  code: 'CASE-093', slug: 'kofi-asd', room: 'heart-center',
  title: 'A Split That Doesn’t Change', summary: 'Kofi’s sports physical turns up a soft murmur and an unusual heart sound. Listen closely and find a hole between the upper chambers.',
  specialty: 'Pediatric Cardiology', system: HC, minutes: [15, 25],
  patient: { name: 'Kofi Mensah', age: 9, concern: 'Murmur found at a school sports physical', interests: ['Soccer', 'Science fair'] },
  art: 'a 9-year-old Ghanaian American boy in a soccer jersey sitting on a cardiology exam table while a cardiologist listens with a stethoscope, an echocardiogram screen in the background, bright clinic',
  opening: {
    scene: 'Kofi feels fine and plays soccer every weekend. At his sports physical, the doctor hears a soft murmur and something odd about his second heart sound, and sends him to the Heart Center.',
    dialogue: 'I feel totally normal. Do I have to stop soccer?',
    narrator: 'The heart talks in sounds. Learning its language means hearing what doesn’t change when it should.',
    narratorRole: 'Pediatric cardiologist',
  },
  history: {
    min: 3,
    q: [
      ['Do you get tired faster than friends when you run?', 'Maybe a little at the end of games.', 'Mild exercise intolerance can be the only symptom.'],
      ['Do you get a lot of chest colds?', 'Mom says I get bronchitis every winter.', 'Extra blood flow to the lungs can make chest infections more frequent.'],
      ['Have you ever fainted or had chest pain?', 'No.', 'Good. Those would point to other heart problems.'],
      ['Was a murmur ever heard before?', 'A doctor mentioned it when I was a baby, but said it would probably go away.', 'Some small holes close on their own; larger ones don’t.'],
      ['Does anyone in the family have heart disease?', 'No.', 'Most atrial septal defects aren’t inherited.'],
    ],
  },
  exam: {
    text: 'The cardiologist listens carefully as Kofi breathes in and out.',
    f: [['Growth', 'Normal', 'normal'], ['Heart rate', '84', 'normal'], ['Murmur', 'Soft systolic murmur at the upper left chest', 'abnormal'], ['Second heart sound', 'Widely split, same in and out', 'abnormal'], ['Pulses', 'Normal in all four limbs', 'normal']],
    junior: ['Which finding is the biggest clue?', [
      ['The second heart sound stays split the same whether he breathes in or out', 'Right. Usually the split widens when you breathe in and narrows when you breathe out. A fixed split points to extra blood on the right side.', true],
      ['His normal pulses', 'Good news, but not a clue to a hole.'],
      ['His heart rate', 'Normal for his age.'],
    ]],
    senior: ['How do you interpret the exam?', [
      ['Fixed wide splitting of S2 with a pulmonary flow murmur: atrial septal defect', 'Correct. The murmur comes from extra flow across the pulmonary valve, not from the hole itself.', true],
      ['Ventricular septal defect', 'VSDs cause a harsh holosystolic murmur at the lower left sternal border.'],
      ['Innocent Still murmur', 'Innocent murmurs don’t cause fixed splitting.'],
    ]],
  },
  model: {
    junior: {
      layers: [['hole', 'A hole between the two upper chambers', 'The atria.'], ['left', 'Blood leaks from left to right', 'The left side pushes a bit harder.'], ['right', 'The right side carries extra blood', 'It stretches to fit.'], ['sound', 'The heart sounds change', 'A murmur and a fixed split.']],
      clues: [['split', 'Fixed split second sound', 'right', 'The right side is always overfilled.'], ['murmur', 'Soft murmur at the upper left chest', 'right', 'Extra blood rushing through the lung valve.'], ['colds', 'Lots of chest colds', 'left', 'Extra blood flow to the lungs.'], ['tired', 'Tired at the end of games', 'right', 'The heart is working harder.'], ['echo', 'Echo shows a hole', 'hole', 'The cause.']],
      wrap: 'Kofi has a hole between his upper heart chambers. Blood leaks from the left side to the right, so the right side carries extra blood, causing a soft murmur and a split second sound that never changes.',
    },
    senior: {
      layers: [['defect', 'Secundum atrial septal defect', 'Most common type.'], ['shunt', 'Left-to-right shunt at the atrial level', 'Driven by compliance differences.'], ['vol', 'Right heart volume overload', 'RA and RV dilation.'], ['flow', 'Increased pulmonary blood flow', 'Relative pulmonary stenosis murmur.'], ['late', 'Late risks if untreated', 'Arrhythmias, pulmonary hypertension in adulthood.']],
      clues: [['s2', 'Fixed split S2', 'vol', 'Delayed pulmonic closure regardless of respiration.'], ['msm', 'Systolic ejection murmur at the LUSB', 'flow', 'Increased flow across the pulmonary valve.'], ['ecg', 'Right axis, incomplete RBBB', 'vol', 'RV volume load.'], ['echo', '14 mm secundum defect', 'defect', 'Too large to close spontaneously.'], ['adult', 'Untreated adults develop atrial arrhythmias', 'late', 'Reason to close.']],
      wrap: 'Your model predicts a dilated right ventricle on echo and a good result from device closure in the catheterization lab.',
    },
  },
  ddx: {
    junior: { options: [
      ['asd', 'A hole between the upper chambers (ASD)', 'leading', 'Fixed split and soft flow murmur.'],
      ['innocent', 'A harmless murmur', 'possible', 'Very common in kids, but no fixed split.'],
      ['vsd', 'A hole between the lower chambers (VSD)', 'possible', 'Louder, harsher murmur lower on the chest.'],
      ['valve', 'A narrow valve', 'possible', 'Can cause a murmur with a click.'],
    ] },
    senior: { options: [
      ['asd', 'Secundum ASD', 'leading', 'Classic auscultation.'],
      ['ps', 'Pulmonary valve stenosis', 'possible', 'Ejection click; S2 split widens but varies.'],
      ['pfo', 'Patent foramen ovale', 'possible', 'Small, usually silent.'],
      ['papvr', 'Partial anomalous pulmonary venous return', 'possible', 'Often with a sinus venosus defect; can mimic ASD.'],
      ['still', 'Still murmur', 'unlikely', 'Vibratory, softer lying down, normal S2.'],
    ] },
  },
  labs: { title: 'Heart tests', both: true, r: [
    ['ECG', 'Incomplete right bundle branch block, right axis', '', '—', 'abnormal'],
    ['Chest X-ray', 'Mildly enlarged heart, prominent lung vessels', '', '—', 'abnormal'],
    ['Echocardiogram', '14 mm secundum ASD, enlarged right ventricle, left-to-right flow', '', '—', 'abnormal'],
  ] },
  decision: {
    junior: ['What should Kofi’s plan be?', [
      ['Close the hole with a device threaded through a blood vessel; then back to soccer', 'Exactly. No big chest surgery needed for most of these.', true],
      ['Stop sports forever', 'After closure, he can play fully.'],
      ['Nothing; it will close', 'At 14 mm and age 9, it won’t close on its own.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Elective transcatheter device closure of the secundum ASD; follow-up echo', 'Correct. Secundum defects with adequate rims are usually closed in the cath lab.', true],
      ['Open-heart surgery urgently', 'Not urgent; device closure is usually possible.'],
      ['Observation until adulthood', 'Closure in childhood prevents later complications.'],
    ]],
    wrap: 'Kofi’s ASD is closed with a device through a vein in his leg. He goes home the next day and is back on the soccer field in two weeks.',
  },
  debrief: {
    science: 'Before birth, a flap between the atria lets blood bypass the lungs. It usually seals after birth. If a larger opening remains, blood flows from the left atrium to the right, overloading the right heart and the lungs.',
    pearl: 'S2 normally splits more when you breathe in. A split that never changes suggests an atrial septal defect.',
    uncertainty: 'Small ASDs often close on their own. Cardiologists decide when to wait and when to close.',
    human: 'Kofi was scared he’d lose soccer. His cardiologist made returning to play part of the plan.',
    closing: 'Listening carefully is a skill that never goes out of date.',
  },
  founder: 'Teaching point: physiologic vs fixed S2 splitting; left-to-right shunts. Diagram: fetal circulation and the foramen ovale.',
});

export const BABY_VSD = makeCase({
  code: 'CASE-094', slug: 'baby-vsd', room: 'heart-center',
  title: 'Sweaty Feeds', summary: 'At 6 weeks, baby Arjun sweats and breathes fast during feeds and isn’t gaining weight. A loud murmur leads to a hole between the pumping chambers.',
  specialty: 'Pediatric Cardiology', system: HC, minutes: [15, 25],
  patient: { name: 'Arjun Patel', age: '6 weeks', concern: 'Fast breathing, sweating with feeds, poor weight gain', interests: [] },
  art: 'a 6-week-old South Asian baby boy breathing fast in his mother’s arms while bottle feeding, small beads of sweat on his forehead, a cardiologist listening to his chest with a tiny stethoscope, soft clinic light',
  opening: {
    scene: 'Arjun was a healthy newborn. Around 4 weeks old he started taking longer to finish bottles, breathing fast and sweating on his forehead while he eats. He has barely gained weight in two weeks.',
    dialogue: 'He gets tired halfway through every bottle, and his head gets sweaty.',
    narrator: 'For a baby, eating is exercise. Heart failure in infants often shows up at feeding time.',
    narratorRole: 'Pediatric cardiologist',
    speaker: 'Arjun’s mother',
  },
  history: {
    min: 3, speaker: 'Arjun’s parents',
    q: [
      ['How long does a feeding take?', 'Almost 45 minutes, and he still doesn’t finish.', 'Long feeds with tiring suggest the heart can’t keep up.'],
      ['Does he sweat when he eats?', 'His forehead gets wet every time.', 'Sweating with feeds is a sign of heart failure in babies.'],
      ['Was a murmur heard at birth?', 'No, they said everything sounded fine.', 'VSD murmurs often appear at a few weeks as lung pressures fall.'],
      ['Is he breathing fast when sleeping?', 'Yes, his belly moves fast.', 'Fast breathing at rest means fluid in the lungs.'],
      ['Has he turned blue?', 'Never.', 'Left-to-right shunts don’t cause cyanosis early on.'],
    ],
  },
  exam: {
    text: 'The cardiologist examines Arjun.',
    f: [['Weight', 'Dropped from 50th to 10th percentile', 'low'], ['Breathing', '68 breaths per minute', 'high'], ['Murmur', 'Loud, harsh murmur at the lower left chest through all of systole', 'abnormal'], ['Liver', 'Edge 3 cm below the ribs', 'abnormal'], ['Color', 'Pink, oxygen 98%', 'normal']],
    junior: ['Why does Arjun breathe fast even while sleeping?', [
      ['Extra blood is being pushed into his lungs, making them wet and stiff', 'Right. The hole sends blood the wrong way, into the lungs.', true],
      ['He has a cold', 'No cold symptoms, and it’s getting worse over weeks.'],
      ['Babies always breathe this fast', 'Newborns breathe fast, but 68 at rest is too fast.'],
    ]],
    senior: ['How do you interpret the exam?', [
      ['Large VSD with left-to-right shunt causing congestive heart failure and failure to thrive', 'Correct. Symptoms appear as pulmonary vascular resistance falls over the first weeks.', true],
      ['Bronchiolitis', 'No viral symptoms; murmur and hepatomegaly point to the heart.'],
      ['Tetralogy of Fallot', 'Would cause cyanosis.'],
    ]],
  },
  model: {
    junior: {
      layers: [['hole', 'A hole between the two pumping chambers', 'The ventricles.'], ['shunt', 'Blood squirts from left to right', 'The left side pushes much harder.'], ['lungs', 'Too much blood floods the lungs', 'Lungs get wet and heavy.'], ['work', 'The heart and lungs work overtime', 'Eating becomes exhausting.']],
      clues: [['harsh', 'Loud, harsh murmur', 'shunt', 'Blood jetting through the hole.'], ['fast', 'Breathing 68 at rest', 'lungs', 'Wet, stiff lungs.'], ['sweat', 'Sweaty forehead while eating', 'work', 'His body is working hard.'], ['weight', 'Not gaining weight', 'work', 'He burns more calories than he can eat.'], ['liver', 'Big liver', 'lungs', 'Backed-up fluid.']],
      wrap: 'Arjun has a hole between his pumping chambers. Blood squirts from the strong left side into the right and floods his lungs, so eating has become exhausting work.',
    },
    senior: {
      layers: [['vsd', 'Large perimembranous VSD', 'Nonrestrictive.'], ['pvr', 'Falling pulmonary vascular resistance', 'Shunt grows over the first 4 to 8 weeks.'], ['qpqs', 'High Qp:Qs ratio', 'Pulmonary overcirculation.'], ['chf', 'Congestive heart failure', 'Tachypnea, hepatomegaly, diaphoresis, FTT.'], ['risk', 'Risk of pulmonary vascular disease', 'Eisenmenger physiology if not repaired.']],
      clues: [['onset', 'Symptoms at 4 weeks, not at birth', 'pvr', 'PVR falls after birth.'], ['holo', 'Harsh holosystolic murmur, LLSB', 'vsd', 'Classic.'], ['ftt', 'Weight falling off curve', 'chf', 'High metabolic demand.'], ['cxr', 'Cardiomegaly and increased vascular markings', 'qpqs', 'Overcirculation.'], ['time', 'Untreated over years', 'risk', 'Irreversible pulmonary hypertension.']],
      wrap: 'Your model predicts cardiomegaly on X-ray, LV dilation on echo and improvement with diuretics, then surgical repair within months.',
    },
  },
  ddx: {
    junior: { options: [
      ['vsd', 'A hole between the pumping chambers (VSD)', 'leading', 'Loud murmur and heart failure signs.'],
      ['lungs', 'A lung infection', 'possible', 'Fast breathing, but no fever or cough.'],
      ['feeding', 'A feeding problem', 'possible', 'Doesn’t explain sweating and a big liver.'],
      ['pda', 'An open blood vessel (PDA)', 'possible', 'Another hole that floods the lungs.'],
    ] },
    senior: { options: [
      ['vsd', 'Large VSD with CHF', 'leading', 'Classic timing and findings.'],
      ['avsd', 'Atrioventricular septal defect', 'possible', 'Especially with Down syndrome.'],
      ['pda', 'Large PDA', 'possible', 'Continuous machine-like murmur, bounding pulses.'],
      ['coarct', 'Coarctation of the aorta', 'cantmiss', 'Check four-limb blood pressures and femoral pulses.'],
      ['alcapa', 'Anomalous left coronary artery from the pulmonary artery', 'cantmiss', 'Infant heart failure with infarct pattern on ECG.'],
    ] },
  },
  labs: { title: 'Heart tests', both: true, r: [
    ['Chest X-ray', 'Enlarged heart, wet-looking lungs', '', '—', 'abnormal'],
    ['ECG', 'Biventricular hypertrophy', '', '—', 'abnormal'],
    ['Echocardiogram', '7 mm perimembranous VSD, left-to-right, dilated left heart', '', '—', 'abnormal'],
    ['Four-limb blood pressures', 'Equal', '', '—', 'normal'],
  ] },
  decision: {
    junior: ['What will help Arjun grow?', [
      ['Medicine to remove extra fluid, high-calorie feeds, and heart surgery to close the hole', 'Exactly. After repair, babies usually grow well.', true],
      ['Feed him more often and wait', 'Calories help, but the hole is too big to close by itself.'],
      ['Antibiotics', 'This isn’t an infection.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Diuretics and calorie-dense feeds now; surgical VSD closure by 3 to 6 months or sooner if growth fails', 'Correct. Repair prevents irreversible pulmonary vascular disease.', true],
      ['Wait for spontaneous closure for years', 'Large symptomatic defects rarely close.'],
      ['Device closure in the cath lab', 'Uncommon for perimembranous VSDs in infants.'],
    ]],
    wrap: 'Arjun starts furosemide and fortified formula. At 4 months his VSD is patched. By his first birthday he is on the 40th percentile and crawling everywhere.',
  },
  debrief: {
    science: 'The left ventricle pumps at about four times the pressure of the right. A hole between them lets blood rush to the right side and into the lungs. After birth, lung blood vessels relax over several weeks, so the shunt and the symptoms grow.',
    pearl: 'Sweating and fast breathing during feeds, with poor weight gain, can be infant heart failure. Listen to the heart.',
    uncertainty: 'Small VSDs often close on their own. Large ones need repair, but timing varies by child.',
    human: 'Arjun’s mother worried she was feeding him wrong. The problem was his heart, not her care.',
    closing: 'Babies can’t tell you they’re tired. Their bodies show you.',
  },
  founder: 'Teaching point: pressure gradients, PVR fall after birth, CHF in infants. Pair with the ASD case for shunt comparison.',
});

export const PREEMIE_PDA = makeCase({
  code: 'CASE-095', slug: 'preemie-pda', room: 'newborn-nursery',
  title: 'The Vessel That Stayed Open', summary: 'A tiny premature baby needs more oxygen on day 4 and has bounding pulses. A fetal blood vessel never closed.',
  specialty: 'Neonatology', system: 'Newborn', minutes: [15, 25],
  patient: { name: 'Baby Esperanza Cruz', age: '4 days (born at 27 weeks)', concern: 'Rising oxygen needs and a new murmur', interests: [] },
  art: 'a tiny premature baby girl in a NICU incubator with soft cushions, CPAP tubing, monitor leads and a pink knit hat, her mother’s hand reaching through the porthole, a neonatologist listening with a tiny stethoscope, dim warm NICU light',
  opening: {
    scene: 'Esperanza was born at 27 weeks weighing 950 grams. She was doing well on CPAP, but on day 4 she needs more oxygen, her pulses bound against the nurse’s fingertips and a new murmur appears.',
    dialogue: 'Is she getting worse? She was doing so well.',
    narrator: 'Before birth, a vessel called the ductus arteriosus lets blood skip the lungs. In tiny preemies it often stays open.',
    narratorRole: 'Neonatologist',
    speaker: 'Esperanza’s mother',
  },
  history: {
    min: 3, speaker: 'the NICU nurse',
    prompt: 'Ask Esperanza’s nurse. Ask at least 3.',
    q: [
      ['When did the oxygen need increase?', 'Over the last 12 hours.', 'Blood flooding the lungs makes them stiffer.'],
      ['How are her pulses?', 'Bounding, I can see them in her palms.', 'Wide pulse pressure from blood running off into the lungs.'],
      ['How is her urine output?', 'Lower today.', 'Less blood reaching the kidneys.'],
      ['How is she tolerating feeds?', 'Her belly looks a little full.', 'Reduced gut blood flow raises the risk of NEC.'],
      ['Did mom get steroids before delivery?', 'One dose.', 'Antenatal steroids help lungs mature.'],
    ],
  },
  exam: {
    text: 'The neonatologist examines Esperanza in her incubator.',
    f: [['Pulses', 'Bounding', 'abnormal'], ['Blood pressure', '42/18 (wide pulse pressure)', 'abnormal'], ['Murmur', 'Continuous murmur under the left collarbone', 'abnormal'], ['Precordium', 'Active, heaving', 'abnormal'], ['Oxygen need', 'Increased from 25% to 40%', 'abnormal']],
    junior: ['Why are her pulses bounding?', [
      ['Blood leaks from her main artery into her lungs between beats, so the pressure swings high and low', 'Right. Big swings feel like strong, bounding pulses.', true],
      ['She’s very strong', 'It’s a sign of blood flowing the wrong way.'],
      ['She has a fever', 'Fever doesn’t cause bounding pulses like this.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Hemodynamically significant patent ductus arteriosus with pulmonary overcirculation and systemic steal', 'Correct. Low diastolic pressure steals flow from the gut and kidneys.', true],
      ['Sepsis', 'Always considered in preemies, but the murmur and pulses point to a PDA.'],
      ['Worsening RDS only', 'Doesn’t explain bounding pulses and a continuous murmur.'],
    ]],
  },
  model: {
    junior: {
      layers: [['fetal', 'A shortcut vessel from before birth', 'The ductus lets blood skip the lungs in the womb.'], ['open', 'It stayed open', 'Preemies are born before it’s ready to close.'], ['flood', 'Blood floods into her lungs', 'Stiffer lungs, more oxygen needed.'], ['steal', 'Less blood for her belly and kidneys', 'Less urine, full belly.']],
      clues: [['early', 'Born at 27 weeks', 'open', 'Too early for it to close.'], ['murmur', 'Continuous murmur', 'flood', 'Blood flowing through all the time.'], ['oxygen', 'Needs more oxygen', 'flood', 'Wet lungs.'], ['urine', 'Less urine', 'steal', 'Kidneys get less blood.'], ['pulses', 'Bounding pulses', 'steal', 'Pressure drops between beats.']],
      wrap: 'The ductus, a shortcut vessel from before birth, stayed open because Esperanza was born early. Blood floods her lungs and is stolen from her belly and kidneys.',
    },
    senior: {
      layers: [['imm', 'Ductal immaturity', 'Less oxygen-sensitive muscle; high prostaglandin levels.'], ['lr', 'Left-to-right ductal shunt', 'As PVR falls.'], ['pulm', 'Pulmonary overcirculation', 'Edema, worsening compliance.'], ['steal', 'Diastolic runoff and systemic steal', 'Kidneys, gut, brain at risk.']],
      clues: [['ga', '27 weeks gestation', 'imm', 'Highest risk.'], ['cont', 'Continuous machine-like murmur', 'lr', 'Flow in systole and diastole.'], ['fio2', 'FiO₂ 25% to 40%', 'pulm', 'Worse compliance.'], ['ppa', 'Wide pulse pressure', 'steal', 'Diastolic runoff.'], ['uo', 'Low urine output', 'steal', 'Renal hypoperfusion.']],
      wrap: 'Your model predicts a large left-to-right PDA with left atrial enlargement on echo, and response to a prostaglandin-blocking medicine.',
    },
  },
  ddx: {
    junior: { options: [
      ['pda', 'The fetal shortcut vessel stayed open (PDA)', 'leading', 'Preemie, bounding pulses, continuous murmur.'],
      ['infection', 'Infection', 'cantmiss', 'Preemies get infections easily; always check.'],
      ['lungs', 'Lungs not mature yet', 'possible', 'Part of her story, but doesn’t explain the murmur.'],
      ['hole', 'A hole in the heart wall', 'possible', 'Echo will show.'],
    ] },
    senior: { options: [
      ['pda', 'Hemodynamically significant PDA', 'leading', 'Classic findings.'],
      ['sepsis', 'Late-onset sepsis', 'cantmiss', 'Cultures if any doubt.'],
      ['nec', 'Early NEC', 'cantmiss', 'Abdominal distension; watch closely.'],
      ['vsd', 'VSD', 'possible', 'Holosystolic rather than continuous murmur.'],
      ['ivh', 'Intraventricular hemorrhage', 'possible', 'Common in this age group; screen with head ultrasound.'],
    ] },
  },
  labs: { title: 'Tests', both: true, r: [
    ['Echocardiogram', '2.5 mm PDA, left-to-right, enlarged left atrium', '', '—', 'abnormal'],
    ['Blood culture', 'No growth at 48 hours', '', 'no growth', 'normal'],
    ['Creatinine', '1.2', 'mg/dL', 'falling after birth', 'high'],
    ['Abdominal X-ray', 'Gas pattern normal, no air in bowel wall', '', '—', 'normal'],
  ] },
  decision: {
    junior: ['What should the team do?', [
      ['Give medicine that helps the vessel close, and watch her lungs, belly and kidneys', 'Exactly. Many PDAs close with medicine.', true],
      ['Nothing; it’s normal before birth', 'It was normal before birth, but now it’s causing problems.'],
      ['Big heart surgery today', 'Medicine is tried first.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Pharmacologic closure (acetaminophen, ibuprofen or indomethacin), fluid adjustment and close monitoring; catheter or surgical closure if it fails', 'Correct. These block prostaglandins that keep the ductus open.', true],
      ['Prostaglandin E1', 'That would keep the ductus open.'],
      ['Ignore it since many close later', 'Some do, but this one is causing harm now.'],
    ]],
    wrap: 'After a course of medicine, Esperanza’s ductus closes. Her oxygen need falls and her feeds advance. Her mother holds her skin to skin for the first time.',
  },
  debrief: {
    science: 'In the womb, the lungs are full of fluid and the ductus arteriosus sends blood from the pulmonary artery to the aorta. After birth, rising oxygen and falling prostaglandins close it. Premature babies have high prostaglandin levels and an immature ductus, so it often stays open.',
    pearl: 'Prostaglandin keeps the ductus open; blocking prostaglandin helps close it. Doctors use both on purpose for different babies.',
    uncertainty: 'Neonatologists actively debate which preemie PDAs need treatment and which can be watched.',
    human: 'Esperanza’s mother felt every setback deeply. The team named small wins every day.',
    closing: 'The first days of life are a huge physiologic transition, and healers guide babies through it.',
  },
  founder: 'Teaching point: fetal circulation, ductus physiology, prostaglandin pharmacology. Diagram: fetal vs postnatal circulation.',
});

export const NEWBORN_COARCT = makeCase({
  code: 'CASE-096', slug: 'newborn-coarct', room: 'emergency-department', emergency: true,
  title: 'Gray at One Week', summary: 'Baby Theo was fine at discharge. At 8 days he is gray, breathing hard and his legs are cold. Feel for the pulses that tell the story.',
  specialty: 'Pediatric Cardiology', system: HC, minutes: [20, 30],
  patient: { name: 'Theo Walsh', age: '8 days', concern: 'Poor feeding, fast breathing and pale gray skin', interests: [] },
  art: 'an 8-day-old baby boy lying on an emergency room warmer looking pale and gray, breathing hard, a doctor feeling for a pulse in his groin while a nurse places a blood pressure cuff on his leg, worried parents at the edge of the frame, urgent ER light',
  opening: {
    scene: 'Theo went home healthy on day 2. Over the past day he has stopped eating and become sleepy, and now he is gray and grunting. His parents rush him to the emergency department.',
    dialogue: 'He was perfect a few days ago. Now he won’t wake up.',
    narrator: 'A newborn in shock in the first two weeks: think infection, think metabolic, and think the ductus closing on a hidden heart lesion.',
    narratorRole: 'Pediatric emergency physician',
    speaker: 'Theo’s father',
  },
  history: {
    min: 3, speaker: 'Theo’s parents',
    q: [
      ['When did he stop feeding well?', 'Yesterday. He gets tired after a few sucks.', 'Feeding is a stress test for a baby’s heart.'],
      ['Has he had a fever?', 'No.', 'Sepsis is still possible without fever in newborns.'],
      ['Were his newborn heart screens normal?', 'The oxygen screen was fine.', 'Pulse oximetry screening can miss coarctation because the ductus is still open.'],
      ['Is he peeing?', 'Only one wet diaper today.', 'Poor kidney perfusion.'],
      ['Were there any problems in the pregnancy?', 'No, the ultrasounds were normal.', 'Some heart defects are hard to see before birth.'],
    ],
  },
  exam: {
    text: 'The team examines Theo.',
    f: [['Heart rate', '210', 'high'], ['Breathing', '80, grunting', 'high'], ['Right arm blood pressure', '92/60', 'normal'], ['Leg blood pressure', '48/30', 'low'], ['Femoral pulses', 'Can’t be felt', 'abnormal'], ['Liver', 'Large', 'abnormal']],
    junior: ['What does it mean that his arm pressure is much higher than his leg pressure?', [
      ['A narrowing in the main artery is blocking blood from reaching his lower body', 'Right. Blood gets to the arms before the narrowing, but not past it.', true],
      ['The cuff on his leg is broken', 'Possible, but missing groin pulses confirm a real difference.'],
      ['Babies always have low leg pressure', 'Leg pressure should be the same or higher.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Critical coarctation of the aorta presenting with shock as the ductus closes', 'Correct. Start prostaglandin E1 now to reopen the ductus.', true],
      ['Septic shock', 'Give antibiotics too, but the arm-leg gradient and absent femorals point to coarctation.'],
      ['SVT', 'HR 210 can be sinus tachycardia in shock; check the ECG for P waves.'],
    ]],
  },
  act: {
    title: 'Reopen the ductus',
    junior: {
      prompt: 'Put the steps in order.',
      steps: [['Support breathing', 'He’s working very hard.'], ['Get IV access', 'For medicines.'], ['Start medicine that reopens the fetal vessel (prostaglandin)', 'It lets blood bypass the narrowing.'], ['Give antibiotics just in case', 'Infection can look the same.'], ['Call the heart surgeons', 'To fix the narrowing.']],
      distractors: [['Give lots of oxygen and nothing else', 'Oxygen helps close the ductus, the opposite of what he needs.'], ['Wait for the echo before any medicine', 'Prostaglandin should start right away.']],
    },
    senior: {
      prompt: 'Order the management of a newborn in shock with suspected ductal-dependent lesion.',
      steps: [['Airway and breathing support (watch for apnea with prostaglandin)', 'May need intubation.'], ['IV or IO access, glucose check, cultures', 'Rule out hypoglycemia and sepsis.'], ['Start prostaglandin E1 infusion', 'Reopens the ductus.'], ['Inotropes and correct acidosis', 'Support the failing LV.'], ['Echo, then surgical repair once stable', 'Definitive treatment.']],
      distractors: [['High-flow 100% oxygen as main therapy', 'Can promote ductal closure.'], ['Withhold antibiotics until cultures result', 'Treat empirically.']],
    },
  },
  model: {
    junior: {
      layers: [['narrow', 'The main artery is pinched', 'Just past the arteries to the arms.'], ['bypass', 'The fetal shortcut vessel was helping', 'It carried blood around the pinch.'], ['close', 'The shortcut closed this week', 'That happens naturally after birth.'], ['shock', 'His lower body lost blood flow', 'Cold legs, little urine, shock.']],
      clues: [['arm', 'Arm pressure higher than leg', 'narrow', 'Blood gets stuck at the pinch.'], ['femoral', 'No groin pulses', 'shock', 'Little blood reaching the legs.'], ['day8', 'Sick at 8 days, fine at 2', 'close', 'The shortcut closed.'], ['urine', 'One wet diaper', 'shock', 'Kidneys not getting blood.'], ['liver', 'Big liver', 'narrow', 'The heart is struggling against the blockage.']],
      wrap: 'Theo’s aorta is pinched. A fetal shortcut vessel carried blood around the pinch until it closed this week, and now his lower body isn’t getting enough blood.',
    },
    senior: {
      layers: [['coarc', 'Juxtaductal aortic coarctation', 'Distal to the left subclavian artery.'], ['duct', 'Ductal dependence', 'PDA supplied the descending aorta.'], ['closure', 'Ductal closure in week 1 to 2', 'Abrupt afterload increase.'], ['lv', 'LV failure and low cardiac output', 'Hepatomegaly, pulmonary edema.'], ['acid', 'Lower body hypoperfusion and acidosis', 'Lactate, renal failure.']],
      clues: [['grad', 'Arm-leg BP gradient', 'coarc', 'Obstruction.'], ['fem', 'Absent femoral pulses', 'acid', 'Poor distal flow.'], ['time', 'Presentation at 8 days', 'closure', 'Timing of ductal closure.'], ['hep', 'Hepatomegaly', 'lv', 'Congestion.'], ['lact', 'Lactate 8', 'acid', 'Shock.']],
      wrap: 'Your model predicts improving leg pulses and lactate within hours of prostaglandin, a bicuspid aortic valve on echo in many cases, and surgical repair.',
    },
  },
  ddx: {
    junior: { options: [
      ['coarc', 'Pinched main artery (coarctation)', 'leading', 'Arm-leg pressure difference, no groin pulses.'],
      ['sepsis', 'Serious infection', 'cantmiss', 'Newborns in shock always get antibiotics.'],
      ['hlhs', 'Underdeveloped left heart', 'possible', 'Another ductus-dependent heart defect.'],
      ['metab', 'A metabolism problem', 'possible', 'Some cause sudden illness in week one.'],
    ] },
    senior: { options: [
      ['coarc', 'Critical coarctation of the aorta', 'leading', 'Gradient, absent femorals, timing.'],
      ['hlhs', 'Hypoplastic left heart syndrome', 'possible', 'Shock with ductal closure; echo distinguishes.'],
      ['iaa', 'Interrupted aortic arch', 'possible', 'Associated with 22q11 deletion.'],
      ['sepsis', 'Neonatal sepsis', 'cantmiss', 'Empiric antibiotics.'],
      ['iem', 'Inborn error of metabolism', 'cantmiss', 'Check ammonia and glucose.'],
    ] },
  },
  labs: { r: [
    ['Lactate', '8.0', 'mmol/L', 'under 2', 'high'],
    ['pH', '7.12', '', '7.35–7.45', 'low'],
    ['Glucose', '82', 'mg/dL', 'over 60', 'normal'],
    ['Creatinine', '1.4', 'mg/dL', 'under 0.6', 'high'],
    ['Echocardiogram', 'Severe juxtaductal coarctation, bicuspid aortic valve, depressed LV function', '', '—', 'abnormal'],
  ] },
  decision: {
    junior: ['What saved Theo?', [
      ['Medicine that reopened his fetal shortcut vessel, then surgery to fix the pinch', 'Exactly. Fast thinking and the right medicine.', true],
      ['Oxygen alone', 'Oxygen can actually help the shortcut close.'],
      ['Antibiotics alone', 'Important just in case, but they don’t fix the pinch.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Prostaglandin E1, inotropes, empiric antibiotics, then surgical coarctation repair; lifelong BP monitoring', 'Correct.', true],
      ['Balloon angioplasty in the ED', 'Not first-line in neonates.'],
      ['Discharge after improvement', 'Requires repair.'],
    ]],
    wrap: 'On prostaglandin, Theo’s leg pulses return within hours. Two days later surgeons remove the narrowed segment. At his 6-month visit his blood pressures are equal in arms and legs.',
  },
  debrief: {
    science: 'Some heart defects depend on the ductus arteriosus to deliver blood to the body. When it closes naturally in the first days or weeks, the baby suddenly crashes. Prostaglandin E1 relaxes the ductus and reopens it.',
    pearl: 'In any newborn in shock, feel the femoral pulses and compare arm and leg blood pressures.',
    uncertainty: 'Some coarctations narrow again after repair, so children need lifelong follow-up.',
    human: 'Theo’s parents asked if they missed something. Coarctation can hide until the ductus closes; they brought him in exactly when it mattered.',
    closing: 'Four blood pressures and two hands on two groins can save a baby’s life.',
  },
  founder: 'Teaching point: ductal-dependent systemic circulation; PGE1. Pair with HLHS for a case conference on the ductus.',
});

export const TET_SPELL = makeCase({
  code: 'CASE-097', slug: 'tet-spell', room: 'heart-center', emergency: true,
  title: 'Blue When Crying', summary: 'Baby Kai turns blue and limp during a crying fit. His mother pulls his knees to his chest. Learn the four parts of a famous heart defect.',
  specialty: 'Pediatric Cardiology', system: HC, minutes: [20, 30],
  patient: { name: 'Kai Kealoha', age: '4 months', concern: 'Blue spells when crying', interests: [] },
  art: 'a 4-month-old Native Hawaiian baby boy with bluish lips being held by his mother with his knees tucked up to his chest, a cardiologist and nurse giving oxygen in a heart center room, calm but urgent',
  opening: {
    scene: 'Kai has a murmur that was being watched. This morning, after his bath, he cried hard, turned deep blue and went limp. His mother brought his knees to his chest as the nurse had taught her, and he began to pink up.',
    dialogue: 'He turned so blue. The nurse told me knees to chest if this ever happened.',
    narrator: 'Tetralogy of Fallot is four findings and one physiology: blood choosing the easier path.',
    narratorRole: 'Pediatric cardiologist',
    speaker: 'Kai’s mother',
  },
  history: {
    min: 3, speaker: 'Kai’s mother',
    q: [
      ['What triggers the spells?', 'Crying, especially in the morning, or when he’s stooling.', 'Agitation and straining trigger spells.'],
      ['How long did it last?', 'About two minutes.', 'Long spells can cause brain injury.'],
      ['Has he been sick or dehydrated?', 'He had diarrhea yesterday.', 'Dehydration makes spells more likely.'],
      ['Was a heart problem found before?', 'They saw a murmur at birth and said they’d follow it.', 'TOF is often diagnosed on prenatal or newborn echo.'],
      ['Is he growing?', 'Yes, slowly.', 'Most babies with TOF grow reasonably until spells begin.'],
    ],
  },
  exam: {
    text: 'The cardiologist examines Kai after the spell.',
    f: [['Oxygen saturation', '82% now (was 65% during the spell)', 'low'], ['Murmur', 'Harsh systolic murmur, softer during the spell', 'abnormal'], ['Breathing', 'Deep and fast during the spell', 'abnormal'], ['Lips', 'Slightly blue', 'abnormal'], ['Lungs', 'Clear', 'normal']],
    junior: ['Why did pulling his knees to his chest help?', [
      ['It squeezes leg arteries, raising pressure in the body so more blood goes to the lungs', 'Right. It nudges blood toward the lungs to pick up oxygen.', true],
      ['It calmed him down', 'Calming helps too, but the position changes blood flow.'],
      ['It warmed him up', 'It’s about pressure, not temperature.'],
    ]],
    senior: ['Why did the murmur get softer during the spell?', [
      ['Less blood was crossing the narrowed pulmonary outflow; more was shunting right to left through the VSD', 'Correct. A softer murmur in a tet spell is an ominous sign.', true],
      ['His heart was beating more slowly', 'Rate isn’t the main reason.'],
      ['The VSD closed', 'VSDs don’t close in minutes.'],
    ]],
  },
  act: {
    title: 'Treat the tet spell',
    junior: {
      prompt: 'Put the steps in order.',
      steps: [['Calm him and hold him knees to chest', 'Raises body pressure.'], ['Give oxygen', 'Every bit helps.'], ['Give fluids if he is dry', 'Fills the heart.'], ['Medicine to relax and calm him', 'Slows breathing and crying.'], ['Plan surgery soon', 'To fix the heart for good.']],
      distractors: [['Make him stand up and walk', 'He’s 4 months old, and lying flat in a panic worsens it.'], ['Give a medicine that lowers blood pressure', 'That sends even more blood away from the lungs.']],
    },
    senior: {
      prompt: 'Order the management of a hypercyanotic spell.',
      steps: [['Knee-chest position and calm the infant', 'Increase SVR.'], ['Supplemental oxygen', 'Pulmonary vasodilator.'], ['IV fluid bolus', 'Increase preload.'], ['Morphine (or intranasal fentanyl)', 'Reduce agitation and hyperpnea.'], ['Phenylephrine if refractory; urgent surgical consult', 'Raise SVR; plan repair.']],
      distractors: [['Inotropes like dopamine', 'Can worsen infundibular spasm.'], ['Vasodilators', 'Lower SVR and worsen the right-to-left shunt.']],
    },
  },
  model: {
    junior: {
      layers: [['four', 'Four problems in one heart', 'A hole, a narrow lung valve, a shifted aorta and a thick right side.'], ['narrow', 'Blood has trouble getting to the lungs', 'The lung exit is narrow.'], ['skip', 'Blood skips through the hole to the body', 'Without picking up oxygen.'], ['blue', 'He turns blue', 'Especially when upset.']],
      clues: [['murmur', 'Harsh murmur', 'narrow', 'Blood squeezing through the narrow exit.'], ['cry', 'Blue when crying', 'skip', 'Upset makes more blood skip the lungs.'], ['knees', 'Better with knees to chest', 'skip', 'Pushes blood back toward the lungs.'], ['sat', 'Oxygen 82%', 'blue', 'Less oxygen in his blood.'], ['echo', 'Echo shows four findings', 'four', 'Tetralogy.']],
      wrap: 'Kai’s heart has four problems. The narrow exit to his lungs makes blood skip through a hole straight to his body without oxygen, and when he’s upset, even more skips, turning him blue.',
    },
    senior: {
      layers: [['anat', 'Anterior malalignment of the outlet septum', 'VSD, RVOT obstruction, overriding aorta, RVH.'], ['rvoto', 'Dynamic RVOT obstruction', 'Infundibular spasm with agitation.'], ['svr', 'SVR versus PVR balance', 'Low SVR increases right-to-left flow.'], ['cyan', 'Right-to-left shunting', 'Hypoxemia; hyperpnea worsens the cycle.']],
      clues: [['boot', 'Boot-shaped heart on X-ray', 'anat', 'RVH and small pulmonary artery.'], ['soft', 'Murmur softens in a spell', 'rvoto', 'Less flow across the RVOT.'], ['dehyd', 'Diarrhea yesterday', 'svr', 'Low preload worsens obstruction.'], ['kc', 'Knee-chest helps', 'svr', 'Raises SVR.'], ['sat', 'Saturation 65% in spell', 'cyan', 'Shunt reversal.']],
      wrap: 'Your model predicts a boot-shaped heart on X-ray and that complete surgical repair (VSD closure and relief of RVOT obstruction) will stop the spells.',
    },
  },
  ddx: {
    junior: { options: [
      ['tof', 'Tetralogy of Fallot', 'leading', 'Murmur and blue spells when upset.'],
      ['breath', 'Breath-holding spell', 'possible', 'Kids can turn blue when crying, but don’t have murmurs or low oxygen afterward.'],
      ['seizure', 'Seizure', 'possible', 'Can cause blue spells; the murmur points to the heart.'],
      ['tga', 'Switched big arteries', 'possible', 'Blue from birth, not just in spells.'],
    ] },
    senior: { options: [
      ['tof', 'Tetralogy of Fallot with hypercyanotic spell', 'leading', 'Classic.'],
      ['bhs', 'Cyanotic breath-holding spell', 'possible', 'Normal heart, normal baseline saturation.'],
      ['pa', 'Pulmonary atresia with VSD', 'possible', 'More severe; ductal dependent.'],
      ['dorv', 'Double outlet right ventricle with PS', 'possible', 'Similar physiology.'],
      ['sz', 'Seizure with apnea', 'possible', 'Consider if no cardiac findings.'],
    ] },
  },
  labs: { title: 'Heart tests', both: true, r: [
    ['Chest X-ray', 'Boot-shaped heart, dark (underfilled) lung fields', '', '—', 'abnormal'],
    ['Echocardiogram', 'VSD, narrowed pulmonary outflow, overriding aorta, thick right ventricle', '', '—', 'abnormal'],
    ['Hemoglobin', '15.8', 'g/dL', '9.5–14 at 4 months', 'high', 'Body making more red cells to carry oxygen'],
  ] },
  decision: {
    junior: ['What does Kai need?', [
      ['Heart surgery soon to close the hole and widen the lung exit', 'Exactly. After repair, most kids live active lives.', true],
      ['Just keep pulling his knees up', 'A first-aid move, not a fix.'],
      ['Oxygen at home forever', 'Surgery fixes the cause.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Spells mean it’s time: complete surgical repair now (or a temporary shunt if anatomy requires); beta-blocker as a bridge', 'Correct.', true],
      ['Wait until age 2', 'Spells indicate need for repair.'],
      ['Digoxin', 'Not useful for RVOT obstruction.'],
    ]],
    wrap: 'Kai has his complete repair the next week. His lips turn pink for good. His mother keeps the knee-chest instructions in his baby book as a memory.',
  },
  debrief: {
    science: 'Tetralogy of Fallot has four parts: a VSD, a narrowed pulmonary outflow, an aorta that sits over the VSD, and a thickened right ventricle. Blood takes the path of least resistance. When resistance to the body drops or the outflow spasms, blood skips the lungs and the child turns blue.',
    pearl: 'Older children with unrepaired TOF learn to squat after running. Squatting, like knee-chest, raises body resistance and sends more blood to the lungs.',
    uncertainty: 'Adults with repaired TOF may need valve replacement later. Lifelong cardiology follow-up matters.',
    human: 'Kai’s mother saved him by remembering one instruction. Teaching families is treatment.',
    closing: 'Blood follows physics. Healers change the pressures.',
  },
  founder: 'Teaching point: resistance and shunt direction (SVR vs PVR); four components of TOF. Classic diagram to redraw: TOF anatomy.',
});
