import { makeCase } from './kit';

// Heart cases, part D: everyday cardiology. Values are illustrative teaching values.

const HC = 'Heart & Circulation';

export const ROWAN_MYOCARDITIS = makeCase({
  code: 'CASE-108', slug: 'rowan-myocarditis', room: 'emergency-department', emergency: true,
  title: 'More Than a Stomach Bug', summary: 'Rowan had a cold, then vomiting. Now he is pale, breathless and his heart is racing. A virus has reached his heart muscle.',
  specialty: 'Pediatric Cardiology', system: HC, minutes: [20, 30],
  patient: { name: 'Rowan Fitzgerald', age: 11, concern: 'Vomiting, breathlessness and fatigue after a cold', interests: ['Baseball', 'Comic books'] },
  art: 'an 11-year-old white boy with red hair lying pale and breathless on an emergency room stretcher with an oxygen cannula, a doctor doing a bedside heart ultrasound, a chest x-ray with a large heart on a monitor, worried mother at the bedside',
  opening: {
    scene: 'Rowan had a cold a week ago. Three days ago he started vomiting and feeling exhausted. Today he can’t walk up the stairs without stopping, his belly hurts and he looks gray.',
    dialogue: 'I can’t catch my breath, and my stomach hurts on the right side.',
    narrator: 'Heart failure in children often disguises itself as a stomach illness. Healers check the heart when the story doesn’t fit.',
    narratorRole: 'Pediatric cardiologist',
  },
  history: {
    min: 3,
    q: [
      ['When did the breathlessness start?', 'Two days ago. It’s worse lying flat.', 'Breathlessness lying flat suggests fluid backing up into the lungs.'],
      ['Where does your belly hurt?', 'Under my right ribs.', 'A swollen liver from heart failure causes right upper belly pain.'],
      ['Do you have diarrhea?', 'No, just vomiting.', 'Vomiting without diarrhea is less typical of a stomach bug.'],
      ['Any chest pain or racing heart?', 'My heart feels like it’s pounding.', 'Palpitations can mean arrhythmias.'],
      ['Has anyone else at home been sick?', 'My sister had a cold.', 'Common viruses can cause myocarditis.'],
    ],
  },
  exam: {
    text: 'The team examines Rowan.',
    f: [['Heart rate', '145 at rest', 'high'], ['Blood pressure', '88/60', 'low'], ['Heart sounds', 'Gallop rhythm (extra sound)', 'abnormal'], ['Lungs', 'Crackles at both bases', 'abnormal'], ['Liver', '4 cm below the ribs', 'abnormal'], ['Hands and feet', 'Cool with slow capillary refill', 'abnormal']],
    junior: ['Which finding points to the heart instead of the stomach?', [
      ['A racing heart at rest with an extra heart sound and a big liver', 'Right. Those suggest the heart can’t pump well.', true],
      ['The vomiting', 'Vomiting happens in many illnesses, including heart failure.'],
      ['The cold last week', 'That’s the trigger, not the sign.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Acute decompensated heart failure with cardiogenic shock risk, likely viral myocarditis', 'Correct. Avoid large fluid boluses.', true],
      ['Dehydration from gastroenteritis', 'Crackles, gallop and hepatomegaly mean too much fluid, not too little.'],
      ['Pneumonia', 'Doesn’t explain the gallop and liver.'],
    ]],
  },
  act: {
    title: 'Support the failing heart',
    junior: {
      prompt: 'Put the steps in order.',
      steps: [['Give oxygen and keep him sitting up', 'Eases breathing.'], ['Put him on a heart monitor', 'Watch for dangerous rhythms.'], ['Give only small amounts of fluid', 'A weak heart can’t handle a lot.'], ['Give medicine to remove extra fluid and help the heart squeeze', 'Diuretics and inotropes.'], ['Move him to the cardiac ICU', 'Close watching.']],
      distractors: [['Give large fluid boluses like for a stomach bug', 'That can push a failing heart over the edge.'], ['Send him home with nausea medicine', 'He’s in heart failure.']],
    },
    senior: {
      prompt: 'Order the initial management of suspected myocarditis with heart failure.',
      steps: [['Oxygen, continuous monitoring, defibrillator pads ready', 'Arrhythmia risk.'], ['Bedside echo, ECG, troponin, BNP', 'Confirm ventricular dysfunction.'], ['Cautious small fluid boluses only if hypovolemic', 'Avoid overload.'], ['Diuretics and inotropes (e.g., milrinone)', 'Improve output and congestion.'], ['Cardiac ICU; prepare for ECMO if worsening', 'Mechanical support may be needed.']],
      distractors: [['20 mL/kg boluses repeated', 'Worsens pulmonary edema.'], ['Intubate without cardiac precautions', 'Induction can cause arrest in severe dysfunction.']],
    },
  },
  model: {
    junior: {
      layers: [['virus', 'A cold virus reached his heart muscle', 'Inflammation.'], ['weak', 'The heart muscle got weak', 'It can’t squeeze strongly.'], ['backup', 'Blood backs up into lungs and liver', 'Breathless, belly pain.'], ['low', 'Less blood reaches the body', 'Cool hands, low energy.']],
      clues: [['cold', 'Cold a week ago', 'virus', 'The trigger.'], ['gallop', 'Extra heart sound', 'weak', 'A stiff, struggling heart.'], ['crackles', 'Crackles in the lungs', 'backup', 'Fluid in the lungs.'], ['liver', 'Big, sore liver', 'backup', 'Fluid backing up.'], ['cool', 'Cool hands and feet', 'low', 'Less blood flow.']],
      wrap: 'A cold virus inflamed Rowan’s heart muscle and made it weak. Blood backs up into his lungs and liver, and too little reaches his body.',
    },
    senior: {
      layers: [['viral', 'Viral myocardial infection', 'Enterovirus, adenovirus, parvovirus B19 and others.'], ['inj', 'Myocyte injury and inflammation', 'Troponin release.'], ['sys', 'Systolic dysfunction', 'Low ejection fraction.'], ['cong', 'Congestion', 'Pulmonary and hepatic.'], ['arr', 'Arrhythmia risk', 'Inflamed myocardium is electrically unstable.']],
      clues: [['uri', 'Preceding viral illness', 'viral', 'Trigger.'], ['trop', 'Troponin elevated', 'inj', 'Injury.'], ['ef', 'Ejection fraction 25%', 'sys', 'Severe dysfunction.'], ['bnp', 'BNP 3,400', 'cong', 'Wall stress.'], ['ecg', 'Low voltages, ectopy', 'arr', 'Electrical instability.']],
      wrap: 'Your model predicts a dilated, poorly squeezing left ventricle on echo, elevated troponin, and cardiomegaly with pulmonary edema on X-ray.',
    },
  },
  ddx: {
    junior: { options: [
      ['myo', 'Inflamed heart muscle from a virus (myocarditis)', 'leading', 'After a cold: racing heart, big liver, breathless.'],
      ['gastro', 'Stomach bug', 'possible', 'Common, but doesn’t explain the heart signs.'],
      ['pneum', 'Pneumonia', 'possible', 'Can cause crackles and breathlessness.'],
      ['heartdefect', 'A heart problem from birth', 'possible', 'Echo will tell.'],
    ] },
    senior: { options: [
      ['myo', 'Acute viral myocarditis', 'leading', 'Classic presentation.'],
      ['dcm', 'Dilated cardiomyopathy (genetic)', 'possible', 'May present after a viral illness.'],
      ['alcapa', 'Anomalous coronary artery', 'possible', 'More common in infants.'],
      ['mis', 'MIS-C', 'cantmiss', 'Multisystem inflammation weeks after COVID-19.'],
      ['peri', 'Pericardial effusion with tamponade', 'cantmiss', 'Echo distinguishes.'],
    ] },
  },
  labs: { r: [
    ['Troponin', 'Elevated', '', 'normal', 'high'],
    ['BNP', '3,400', 'pg/mL', 'under 100', 'high'],
    ['Chest X-ray', 'Enlarged heart, fluid in the lungs', '', '—', 'abnormal'],
    ['Echocardiogram', 'Dilated left ventricle, ejection fraction 25%', '', 'over 55%', 'abnormal'],
    ['Respiratory viral panel', 'Enterovirus positive', '', 'negative', 'abnormal'],
  ] },
  decision: {
    junior: ['What does Rowan need?', [
      ['ICU care with medicines that help his heart squeeze and remove fluid while it heals', 'Exactly. Many kids recover heart function.', true],
      ['Lots of IV fluids for the vomiting', 'Too much fluid hurts a weak heart.'],
      ['Antibiotics', 'This is a virus.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Cardiac ICU, inotropes and diuretics, arrhythmia monitoring, consider IVIG per center practice, MRI to confirm; no competitive sports for 3 to 6 months', 'Correct.', true],
      ['Discharge with oral diuretics', 'Too unstable.'],
      ['Return to sports once he feels well', 'Exercise during recovery risks sudden death.'],
    ]],
    wrap: 'Rowan spends 10 days in the cardiac ICU. His ejection fraction climbs to 50% by discharge and normal by 3 months. He returns to baseball after a cardiology clearance.',
  },
  debrief: {
    science: 'Myocarditis is inflammation of the heart muscle, often from a common virus. Inflamed muscle squeezes poorly, so blood backs up into the lungs (breathlessness) and liver (belly pain). Heart failure in children often looks like a stomach illness.',
    pearl: 'A child with “gastroenteritis” who has a fast heart rate at rest, an enlarged liver or crackles needs a heart evaluation before more fluids.',
    uncertainty: 'Doctors are still studying whether immune treatments like IVIG help children with myocarditis.',
    human: 'Rowan’s mom said he “just looked wrong.” Parents’ instincts are data.',
    closing: 'When the story doesn’t fit, look again.',
  },
  founder: 'Teaching point: heart failure disguised as GI illness; fluid caution. Pairs with cardiogenic shock (CASE-006).',
});

export const KENJI_PERICARDITIS = makeCase({
  code: 'CASE-109', slug: 'kenji-pericarditis', room: 'heart-center',
  title: 'Better When Leaning Forward', summary: 'Kenji’s sharp chest pain eases when he sits up and leans forward. Listen for a scratchy rub and read an ECG that changes everywhere.',
  specialty: 'Pediatric Cardiology', system: HC, minutes: [15, 25],
  patient: { name: 'Kenji Watanabe', age: 16, concern: 'Sharp chest pain for two days', interests: ['Cross-country', 'Piano'] },
  art: 'a 16-year-old Japanese American teenage boy sitting on a heart center exam table leaning forward with his arms on his knees, wincing slightly, a cardiologist listening to his chest, an ECG strip on the counter, bright clinic',
  opening: {
    scene: 'After a cold last week, Kenji has had sharp chest pain for two days. It’s worse when he lies down or takes a deep breath, and better when he sits up and leans forward.',
    dialogue: 'It stabs when I breathe in. Leaning forward is the only thing that helps.',
    narrator: 'The heart sits in a sac. When the sac is inflamed, the layers rub together, and position changes the pain.',
    narratorRole: 'Pediatric cardiologist',
  },
  history: {
    min: 3,
    q: [
      ['Is the pain sharp or pressure-like?', 'Sharp, like a stab.', 'Sharp, pleuritic pain fits pericarditis.'],
      ['What makes it better or worse?', 'Worse lying flat, better leaning forward.', 'Classic positional change.'],
      ['Have you been sick recently?', 'A cold last week.', 'Viruses are the most common cause.'],
      ['Any shortness of breath or fainting?', 'No.', 'Those could mean fluid is squeezing the heart.'],
      ['Any joint pain, rash or weight loss?', 'No.', 'Would raise concern for autoimmune causes.'],
    ],
  },
  exam: {
    text: 'The cardiologist examines Kenji.',
    f: [['Temperature', '37.9 °C', 'note'], ['Heart rate', '96', 'normal'], ['Heart sounds', 'A scratchy, three-part rub', 'abnormal'], ['Blood pressure', '118/74, no big drop with breathing in', 'normal'], ['Neck veins', 'Not distended', 'normal']],
    junior: ['What is the scratchy sound?', [
      ['The inflamed layers of the heart’s sac rubbing together', 'Right. It’s called a pericardial friction rub.', true],
      ['A murmur from a leaky valve', 'Murmurs are smoother and swooshing.'],
      ['Lung crackles', 'Those come from the lungs and sound different.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Acute viral pericarditis without tamponade', 'Correct. Positional pleuritic pain plus rub; no pulsus paradoxus or JVD.', true],
      ['Myocardial infarction', 'Rare in teens; pain is pressure-like and not positional.'],
      ['Costochondritis', 'Reproducible chest wall tenderness, no rub.'],
    ]],
  },
  model: {
    junior: {
      layers: [['virus', 'A virus inflamed the heart’s sac', 'The pericardium.'], ['rub', 'The two layers rub', 'Like sandpaper.'], ['pain', 'Sharp pain that changes with position', 'Leaning forward eases pressure.'], ['ecg', 'The ECG changes in many leads', 'Inflammation covers the whole heart surface.']],
      clues: [['cold', 'Cold last week', 'virus', 'Trigger.'], ['scratch', 'Scratchy rub', 'rub', 'Layers rubbing.'], ['lean', 'Better leaning forward', 'pain', 'Less contact between layers.'], ['st', 'ST changes in almost every lead', 'ecg', 'The whole surface is inflamed.']],
      wrap: 'A virus inflamed the sac around Kenji’s heart. Its layers rub like sandpaper, causing sharp pain that eases when he leans forward, and the ECG changes everywhere.',
    },
    senior: {
      layers: [['viral', 'Viral pericardial inflammation', 'Idiopathic or viral in most cases.'], ['fric', 'Inflamed visceral and parietal layers', 'Friction rub.'], ['diff', 'Diffuse epicardial injury current', 'Widespread ST elevation, PR depression.'], ['eff', 'Effusion risk', 'Tamponade if fluid accumulates fast.']],
      clues: [['uri', 'Recent URI', 'viral', 'Trigger.'], ['rub', 'Three-component rub', 'fric', 'Diagnostic sign.'], ['ecg', 'Diffuse ST elevation, PR depression', 'diff', 'Classic ECG.'], ['echo', 'Small effusion, normal function', 'eff', 'No tamponade.']],
      wrap: 'Your model predicts relief with NSAIDs and colchicine, and a normal heart squeeze on echo.',
    },
  },
  ddx: {
    junior: { options: [
      ['peri', 'Inflamed heart sac (pericarditis)', 'leading', 'Sharp, positional pain with a rub.'],
      ['muscle', 'Sore chest muscle', 'possible', 'Pressing on the chest would hurt more.'],
      ['lung', 'Collapsed lung', 'cantmiss', 'Sudden pain and breathlessness in tall teens; his lungs sound normal.'],
      ['heartattack', 'Heart attack', 'unlikely', 'Very rare in healthy teens.'],
    ] },
    senior: { options: [
      ['peri', 'Acute pericarditis', 'leading', 'Two or more criteria: pain, rub, ECG, effusion.'],
      ['myoperi', 'Myopericarditis', 'possible', 'Check troponin and ventricular function.'],
      ['ptx', 'Spontaneous pneumothorax', 'cantmiss', 'Tall thin teens; check breath sounds and X-ray.'],
      ['pe', 'Pulmonary embolism', 'cantmiss', 'Risk factors, hypoxia, tachycardia.'],
      ['cc', 'Costochondritis', 'possible', 'Reproducible tenderness.'],
    ] },
  },
  labs: { r: [
    ['ECG', 'ST elevation in most leads with PR depression', '', '—', 'abnormal'],
    ['Troponin', 'Normal', '', 'normal', 'normal'],
    ['CRP', '4.8', 'mg/dL', 'under 1', 'high'],
    ['Echocardiogram', 'Small effusion, normal squeeze', '', '—', 'note'],
  ] },
  decision: {
    junior: ['What helps Kenji?', [
      ['Anti-inflammatory medicine and rest from hard exercise until it heals', 'Exactly. Most kids recover fully.', true],
      ['Surgery to drain the sac', 'Only if a lot of fluid builds up.'],
      ['Keep running cross-country', 'Exercise can make it worse while inflamed.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['NSAIDs plus colchicine, restrict strenuous exercise until symptoms and CRP resolve, return precautions for breathlessness or fainting', 'Correct. Colchicine lowers the recurrence rate.', true],
      ['Steroids first-line', 'Increase recurrence risk; reserved for specific causes.'],
      ['Pericardiocentesis', 'Only for tamponade or diagnostic need.'],
    ]],
    wrap: 'Kenji’s pain fades within a week. He’s back to cross-country after a month and plays the piano at his school’s winter recital.',
  },
  debrief: {
    science: 'The pericardium is a two-layered sac around the heart with a thin film of fluid between the layers. When inflamed, the layers rub. Because inflammation covers the whole heart surface, ECG changes appear in many leads, unlike a heart attack, which affects one region.',
    pearl: 'Chest pain that is sharp, worse lying flat and better leaning forward suggests pericarditis. Listen for a rub.',
    uncertainty: 'Some people get repeated episodes, and the reasons aren’t fully understood.',
    human: 'Kenji worried he was having a heart attack. Explaining the difference calmed him.',
    closing: 'Position, sound and an ECG pattern together tell a story no single test can.',
  },
  founder: 'Teaching point: pericardium anatomy, diffuse vs regional ST changes. Pairs with Rowan (myocarditis).',
});

export const ISABEL_MURMUR = makeCase({
  code: 'CASE-110', slug: 'isabel-murmur', room: 'heart-center',
  title: 'A Musical Murmur', summary: 'A pediatrician hears a murmur in 5-year-old Isabel. Learn how to tell a harmless murmur from one that needs a closer look.',
  specialty: 'Pediatric Cardiology', system: HC, minutes: [15, 20],
  patient: { name: 'Isabel Romero', age: 5, concern: 'Murmur heard at a well-child visit', interests: ['Princesses', 'Soccer'] },
  art: 'a 5-year-old Latina girl in a sparkly dress sitting on a heart center exam table holding a stuffed bunny while a cardiologist listens with a stethoscope, her mother sitting nearby looking anxious, cheerful bright clinic',
  opening: {
    scene: 'Isabel is healthy and active. At her kindergarten checkup, the pediatrician heard a murmur for the first time and referred her to cardiology. Her mother hasn’t slept well since.',
    dialogue: 'Does she have a hole in her heart?',
    narrator: 'Most children have a murmur at some point. The art is knowing which ones are innocent.',
    narratorRole: 'Pediatric cardiologist',
    speaker: 'Isabel’s mother',
  },
  history: {
    min: 3, speaker: 'Isabel’s mother',
    q: [
      ['Does she get tired or breathless with play?', 'Never. She runs all day.', 'Normal exercise tolerance is reassuring.'],
      ['Has she fainted or had chest pain?', 'No.', 'Red flags are absent.'],
      ['Is she growing well?', 'Right on her curve.', 'Normal growth is reassuring.'],
      ['Was she sick when the murmur was heard?', 'She had a fever that day.', 'Fever increases blood flow and makes innocent murmurs louder.'],
      ['Any family history of heart defects or sudden death?', 'No.', 'Reassuring.'],
    ],
  },
  exam: {
    text: 'The cardiologist listens with Isabel lying down, then sitting and standing.',
    f: [['Murmur sound', 'Soft, vibratory, musical (like a twanging string)', 'note'], ['Murmur loudness', 'Grade 2 of 6', 'note'], ['Position change', 'Louder lying down, softer standing', 'note'], ['Second heart sound', 'Splits normally with breathing', 'normal'], ['Pulses and growth', 'Normal', 'normal']],
    junior: ['Which clue suggests the murmur is harmless?', [
      ['It’s soft and musical, changes with position, and everything else is normal', 'Right. Innocent murmurs come from normal blood flow.', true],
      ['It’s loud and harsh', 'Loud, harsh murmurs are more concerning.'],
      ['It never changes', 'Innocent murmurs often change with position.'],
    ]],
    senior: ['How do you interpret the exam?', [
      ['Still murmur: innocent, vibratory, soft, louder supine, with normal S2 and normal exam', 'Correct. Echo is usually not needed.', true],
      ['VSD', 'Harsh, holosystolic and doesn’t vary with position.'],
      ['ASD', 'Fixed split S2.'],
    ]],
  },
  model: {
    junior: {
      layers: [['flow', 'Blood flows through a normal heart', 'Like water through a pipe.'], ['vib', 'Normal structures vibrate', 'Making a musical sound.'], ['loud', 'Louder with fever or lying down', 'More flow, closer to the stethoscope.'], ['normal', 'Everything else is normal', 'Harmless.']],
      clues: [['musical', 'Musical, twangy sound', 'vib', 'Typical vibration.'], ['fever', 'Heard during a fever', 'loud', 'Fever speeds up blood flow.'], ['supine', 'Louder lying down', 'loud', 'Position changes flow.'], ['s2', 'Normal heart sounds', 'normal', 'No structural problem.'], ['play', 'Runs all day', 'normal', 'Healthy heart.']],
      wrap: 'Isabel’s murmur is the sound of blood flowing through a normal heart. It got louder with fever and lying down, and everything else is normal.',
    },
    senior: {
      layers: [['lvot', 'Normal LV outflow vibration', 'Low-frequency harmonic.'], ['hyper', 'High-output states', 'Fever, anemia, anxiety increase intensity.'], ['pos', 'Positional variation', 'Preload changes.'], ['red', 'Absence of red flags', 'No pathologic features.']],
      clues: [['vibr', 'Vibratory quality', 'lvot', 'Still murmur.'], ['febrile', 'First heard with fever', 'hyper', 'High output.'], ['stand', 'Softer standing', 'pos', 'Reduced preload.'], ['grade', 'Grade 2 or less', 'red', 'No thrill.'], ['split', 'Normal S2 split', 'red', 'Reassuring.']],
      wrap: 'Your model predicts that an echo, if done, would be normal, and that the murmur will fade by adolescence.',
    },
  },
  ddx: {
    junior: { options: [
      ['innocent', 'A harmless (innocent) murmur', 'leading', 'Musical, soft, changes with position.'],
      ['vsd', 'A hole between the pumping chambers', 'possible', 'Louder and harsh.'],
      ['valve', 'A narrow valve', 'possible', 'Often has a click.'],
    ] },
    senior: { options: [
      ['still', 'Still murmur', 'leading', 'Classic features.'],
      ['vh', 'Venous hum', 'possible', 'Continuous, disappears lying down or with neck compression.'],
      ['asd', 'ASD', 'possible', 'Fixed split S2.'],
      ['hcm', 'HCM', 'cantmiss', 'Louder with standing or Valsalva.'],
      ['as', 'Aortic stenosis', 'possible', 'Ejection click, radiates to the neck.'],
    ] },
  },
  decision: {
    junior: ['What should Isabel’s mom hear?', [
      ['Her heart is healthy; this is a normal sound many kids have, and she can play freely', 'Exactly. Reassurance is treatment too.', true],
      ['She needs surgery', 'Nothing needs fixing.'],
      ['She should stop soccer', 'No limits are needed.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Reassure; no activity restrictions; no routine echo; return if new symptoms', 'Correct.', true],
      ['Echo and ECG for every murmur', 'Not needed when classic innocent features are present.'],
      ['Endocarditis prophylaxis', 'Not indicated.'],
    ]],
    wrap: 'Isabel’s mother cries with relief. Isabel asks to listen to her own heart and declares it “the best song.”',
  },
  debrief: {
    science: 'A murmur is the sound of blood flowing turbulently. Normal hearts can make murmurs, especially in children with thin chests. Fever, excitement and anemia increase flow and make them louder.',
    pearl: 'Red flags in a murmur: loud (grade 3 or more), harsh, holosystolic, diastolic, with a thrill or click, abnormal S2, or with symptoms. Without these, most murmurs are innocent.',
    uncertainty: 'Even experts sometimes order an echo to be sure. That’s reasonable when unsure.',
    human: 'Isabel’s mother had imagined the worst for weeks. Fast access to reassurance prevents a lot of worry.',
    closing: 'Knowing what’s normal is just as important as knowing what’s wrong.',
  },
  founder: 'Teaching point: innocent vs pathologic murmurs (the “7 S” features of innocent murmurs: sensitive to position, short, single, small, soft, sweet, systolic). Great live auscultation session.',
});

export const TERRENCE_HTN = makeCase({
  code: 'CASE-111', slug: 'terrence-htn', room: 'adult-clinic',
  title: 'A Number That Kept Coming Back', summary: 'Terrence’s blood pressure is high at three visits in a row. He feels fine. Learn why silent numbers matter and how to look for causes.',
  specialty: 'Pediatric Nephrology', system: HC, minutes: [15, 25],
  patient: { name: 'Terrence Hollis', age: 16, concern: 'High blood pressure at three visits', interests: ['Football', 'Gaming'] },
  art: 'a 16-year-old Black teenage boy in a football hoodie sitting in a clinic chair with a blood pressure cuff on his arm, a nurse reading the monitor, a plate with chips and soda drawn on a whiteboard nutrition chart behind them, bright clinic',
  opening: {
    scene: 'At his sports physical, Terrence’s blood pressure was 142/88. It was high again at two more visits, measured carefully with the right cuff size. He feels completely fine.',
    dialogue: 'I don’t feel anything. How can my blood pressure be a problem?',
    narrator: 'High blood pressure is silent. Over years, it quietly damages the heart, kidneys, brain and eyes.',
    narratorRole: 'Pediatric nephrologist',
  },
  history: {
    min: 3,
    q: [
      ['What do you eat on a usual day?', 'Chips, fast food, energy drinks, ramen.', 'High salt and sugar intake raise blood pressure.'],
      ['Do you snore or feel tired during the day?', 'My brother says I snore loudly.', 'Sleep apnea is linked to hypertension.'],
      ['Do you take any supplements or medicines?', 'Pre-workout powder and sometimes decongestants.', 'Stimulants raise blood pressure.'],
      ['Does anyone in the family have high blood pressure?', 'My dad and grandma both do.', 'Strong family history fits primary hypertension.'],
      ['Any headaches, vision changes or chest pain?', 'No.', 'Those would suggest hypertensive urgency.'],
    ],
  },
  exam: {
    text: 'The nephrologist examines Terrence.',
    f: [['Blood pressure (right arm, correct cuff)', '144/90', 'high'], ['Leg blood pressure', '156/92', 'normal'], ['BMI', '96th percentile', 'high'], ['Neck', 'Dark velvety skin (acanthosis)', 'abnormal'], ['Heart', 'Normal, no murmur', 'normal'], ['Pulses', 'Strong in arms and legs', 'normal']],
    junior: ['Why measure his leg blood pressure too?', [
      ['To check for a narrowed aorta, which would make leg pressure lower than arm pressure', 'Right. His legs are higher, which is normal.', true],
      ['Legs always have lower pressure', 'Normally leg pressures are a bit higher.'],
      ['It isn’t useful', 'It’s a quick way to rule out coarctation.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Stage 2 hypertension in an adolescent with obesity, insulin resistance and family history; likely primary, but screen for secondary causes and end-organ effects', 'Correct.', true],
      ['White-coat hypertension', 'Possible; ambulatory monitoring can check, but repeated careful readings and risk factors suggest true hypertension.'],
      ['Coarctation of the aorta', 'Leg pressures are higher and femoral pulses are strong.'],
    ]],
  },
  model: {
    junior: {
      layers: [['habits', 'Salt, sugar, stimulants and little sleep', 'Everyday habits.'], ['vessels', 'Blood vessels tighten and stiffen', 'Kidneys hold more salt and water.'], ['pressure', 'Pressure rises', 'Silent.'], ['damage', 'Over years, organs are damaged', 'Heart, kidneys, eyes, brain.']],
      clues: [['chips', 'Chips, ramen, fast food', 'habits', 'Lots of salt.'], ['snore', 'Loud snoring', 'habits', 'Poor sleep raises pressure.'], ['family', 'Dad and grandma with high BP', 'vessels', 'Genes matter.'], ['bp', '144/90 three times', 'pressure', 'Confirmed high.'], ['lvh', 'Thickened heart wall on echo', 'damage', 'The heart is already adapting.']],
      wrap: 'Salt, stimulants, poor sleep and family genes made Terrence’s vessels tighten and his kidneys hold extra salt and water. His pressure rose silently, and his heart wall has already thickened.',
    },
    senior: {
      layers: [['risk', 'Genetic and lifestyle risk', 'Obesity, salt, sleep apnea.'], ['ns', 'Sympathetic activation and insulin resistance', 'Raises vascular tone and sodium retention.'], ['htn', 'Primary hypertension', 'Diagnosis of exclusion in teens.'], ['eod', 'End-organ effects', 'LVH, microalbuminuria, retinal changes.']],
      clues: [['bmi', 'BMI at 96th percentile', 'risk', 'Obesity.'], ['acanth', 'Acanthosis nigricans', 'ns', 'Insulin resistance.'], ['osa', 'Snoring', 'ns', 'Sleep apnea raises sympathetic tone.'], ['echo', 'LVH on echo', 'eod', 'Target-organ damage.'], ['labs', 'Normal creatinine, renin and urinalysis', 'htn', 'No secondary cause found.']],
      wrap: 'Your model predicts improvement with lifestyle changes and treatment of sleep apnea, and that LVH means medication is warranted now.',
    },
  },
  ddx: {
    junior: { options: [
      ['primary', 'High blood pressure from habits and genes', 'leading', 'Family history, diet, weight.'],
      ['kidney', 'Kidney disease', 'possible', 'A common cause of high BP in younger children; his tests are normal.'],
      ['coarc', 'Narrowed aorta', 'possible', 'Leg pressure would be lower.'],
      ['whitecoat', 'Nervous at the doctor', 'possible', 'Home or 24-hour readings can check.'],
    ] },
    senior: { options: [
      ['primary', 'Primary hypertension', 'leading', 'Most common in adolescents with obesity and family history.'],
      ['renal', 'Renal parenchymal or renovascular disease', 'possible', 'More common in younger children.'],
      ['endo', 'Endocrine (hyperthyroidism, Cushing, hyperaldosteronism)', 'possible', 'Screen if suggested.'],
      ['drug', 'Stimulant or decongestant-induced', 'possible', 'Stop them and recheck.'],
      ['wch', 'White-coat hypertension', 'possible', 'ABPM confirms.'],
    ] },
  },
  labs: { r: [
    ['24-hour ambulatory BP', 'Average 140/86, hypertensive day and night', '', 'under 130/80', 'high'],
    ['Creatinine', '0.9', 'mg/dL', '0.6–1.1', 'normal'],
    ['Urine albumin-to-creatinine ratio', '42', 'mg/g', 'under 30', 'high'],
    ['Hemoglobin A1c', '6.0', '%', 'under 5.7', 'high', 'Prediabetes'],
    ['Echocardiogram', 'Mild left ventricular hypertrophy', '', '—', 'abnormal'],
    ['Sleep study', 'Moderate obstructive sleep apnea', '', '—', 'abnormal'],
  ] },
  decision: {
    junior: ['What should Terrence’s plan include?', [
      ['Less salt and energy drinks, more sleep and activity, treatment for snoring, and a blood pressure medicine', 'Exactly. Small changes plus medicine protect his heart.', true],
      ['Nothing since he feels fine', 'High BP is silent but harmful.'],
      ['Only stop football', 'Activity helps lower blood pressure.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Lifestyle changes (DASH-style diet, activity, stop stimulants), treat OSA, and start an ACE inhibitor given LVH and albuminuria; recheck in weeks', 'Correct.', true],
      ['Lifestyle alone for a year', 'End-organ damage warrants medicine now.'],
      ['Restrict all sports', 'Not needed once BP is controlled.'],
    ]],
    wrap: 'Terrence swaps energy drinks for water, uses CPAP at night and starts lisinopril. Three months later his BP is 122/76 and his albumin is down.',
  },
  debrief: {
    science: 'Blood pressure is the force of blood against artery walls. Salt makes the body hold water; stress hormones and poor sleep tighten blood vessels. Over time, the heart thickens to push against higher pressure, and small kidney vessels start leaking protein.',
    pearl: 'Use the right cuff size and repeat readings. Diagnose hypertension in children only after three separate high readings.',
    uncertainty: 'High blood pressure in children is often missed. Healthcare systems are still working on better screening.',
    human: 'Terrence’s whole family changed their cooking. Health habits are a team sport.',
    closing: 'A silent number can be the loudest warning.',
  },
  founder: 'Teaching point: BP measurement technique, primary vs secondary hypertension, end-organ damage. Ties into equity and food environment discussions.',
});

export const JONAH_SYNCOPE = makeCase({
  code: 'CASE-112', slug: 'jonah-syncope', room: 'heart-center',
  title: 'Fainting at the Blood Drive', summary: 'Jonah faints while watching blood being drawn at a school blood drive. Learn the difference between a common faint and a dangerous one.',
  specialty: 'Pediatric Cardiology', system: HC, minutes: [15, 20],
  patient: { name: 'Jonah Kaplan', age: 17, concern: 'Fainted at a school blood drive', interests: ['Theater', 'Photography'] },
  art: 'a 17-year-old Jewish American teenage boy lying on a cot at a school blood drive with his legs raised on a pillow, a nurse offering juice and crackers, a classmate holding a phone, banners for the blood drive in the background',
  opening: {
    scene: 'Jonah was waiting to donate blood. Watching the needle go into a friend’s arm, he felt warm and sweaty, his vision went gray and he slumped to the floor. He woke within seconds.',
    dialogue: 'I felt hot, my ears rang, and everything went gray. Then I was on the floor.',
    narrator: 'Most fainting in teens is a reflex: the body overreacts and briefly drops blood pressure and heart rate.',
    narratorRole: 'Pediatric cardiologist',
  },
  history: {
    min: 3,
    q: [
      ['Did you have warning signs?', 'Hot, sweaty, ringing ears, gray vision.', 'Warning signs (a prodrome) point to vasovagal syncope.'],
      ['What were you doing?', 'Standing and watching a blood draw.', 'Emotional triggers and standing are classic.'],
      ['Did you eat or drink today?', 'I skipped breakfast and lunch.', 'Low fluid intake makes fainting more likely.'],
      ['Have you ever fainted during exercise?', 'Never.', 'Exercise-related fainting is a red flag.'],
      ['Any family history of sudden death or fainting?', 'No.', 'Reassuring.'],
    ],
  },
  exam: {
    text: 'The cardiologist examines Jonah after he recovers.',
    f: [['Lying blood pressure and heart rate', '118/72, 70', 'normal'], ['Standing blood pressure and heart rate', '114/70, 82', 'normal'], ['Heart', 'Normal, no murmur', 'normal'], ['ECG', 'Normal, QTc 410 ms', 'normal'], ['Neurologic exam', 'Normal', 'normal']],
    junior: ['Which detail makes this a common faint rather than a heart problem?', [
      ['He had warning signs, was standing, saw something upsetting, and recovered quickly', 'Right. That’s the pattern of a vasovagal faint.', true],
      ['He fainted, so it must be his heart', 'Most faints in teens are not heart problems.'],
      ['He’s 17', 'Age alone doesn’t tell.'],
    ]],
    senior: ['How do you interpret the evaluation?', [
      ['Vasovagal (reflex) syncope with a classic trigger, prodrome, quick recovery and normal ECG', 'Correct. No further testing needed.', true],
      ['Seizure', 'Brief jerks can occur with fainting, but quick full recovery and prodrome favor syncope.'],
      ['Long QT syndrome', 'Normal QTc and non-exertional context.'],
    ]],
  },
  model: {
    junior: {
      layers: [['trigger', 'Something upsetting triggers a reflex', 'Seeing blood or needles.'], ['vagus', 'The vagus nerve slows the heart', 'And blood vessels relax.'], ['drop', 'Blood pressure drops', 'Less blood reaches the brain.'], ['faint', 'He faints, then recovers lying down', 'Gravity helps blood return to the brain.']],
      clues: [['needle', 'Watching a blood draw', 'trigger', 'Emotional trigger.'], ['warm', 'Hot, sweaty, ringing ears', 'vagus', 'Warning signs of the reflex.'], ['skip', 'Skipped meals and water', 'drop', 'Less fluid in the blood vessels.'], ['quick', 'Woke within seconds', 'faint', 'Lying flat restored blood flow.'], ['ecg', 'Normal ECG', 'faint', 'No heart rhythm problem.']],
      wrap: 'Seeing the needle triggered a reflex through Jonah’s vagus nerve. His heart slowed and his blood vessels relaxed, his pressure dropped, and he fainted, then recovered lying down.',
    },
    senior: {
      layers: [['trig', 'Central or orthostatic trigger', 'Emotion, prolonged standing.'], ['bezold', 'Paradoxical reflex', 'Sympathetic withdrawal and vagal surge.'], ['hypo', 'Transient cerebral hypoperfusion', 'Hypotension and bradycardia.'], ['rec', 'Rapid spontaneous recovery', 'Supine position restores perfusion.']],
      clues: [['blood', 'Blood-injury trigger', 'trig', 'Classic.'], ['pro', 'Prodrome of warmth, diaphoresis, tunnel vision', 'bezold', 'Autonomic surge.'], ['vol', 'Poor intake', 'hypo', 'Lower preload.'], ['fast', 'Seconds to recover', 'rec', 'Typical.'], ['norm', 'Normal ECG and exam', 'rec', 'No red flags.']],
      wrap: 'Your model predicts no recurrence if Jonah hydrates, eats and uses counter-pressure maneuvers when he feels it coming.',
    },
  },
  ddx: {
    junior: { options: [
      ['vaso', 'A common faint (vasovagal)', 'leading', 'Trigger, warning signs, quick recovery.'],
      ['heart', 'A heart rhythm problem', 'cantmiss', 'Exercise faints without warning are the worry. Not his story.'],
      ['seizure', 'Seizure', 'possible', 'Longer confusion afterward usually.'],
      ['sugar', 'Low blood sugar', 'possible', 'He skipped meals, but recovered without food.'],
    ] },
    senior: { options: [
      ['vvs', 'Vasovagal syncope', 'leading', 'Classic.'],
      ['ortho', 'Orthostatic hypotension or POTS', 'possible', 'Orthostatic vitals normal.'],
      ['arr', 'Arrhythmic syncope', 'cantmiss', 'Exertional, no prodrome, abnormal ECG, family history.'],
      ['sz', 'Seizure', 'possible', 'Prolonged postictal state.'],
      ['preg', 'Pregnancy, anemia', 'possible', 'Consider in appropriate patients.'],
    ] },
  },
  decision: {
    junior: ['What should Jonah do next time?', [
      ['Eat and drink before, lie down or sit when warning signs start, and cross his legs and squeeze his muscles', 'Exactly. These moves keep blood flowing to the brain.', true],
      ['Never donate blood', 'He can try again lying down with snacks first.'],
      ['Get a heart monitor for a month', 'Not needed with a classic story and normal ECG.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Reassurance, hydration and salt, counter-pressure maneuvers, donate lying down; return precautions for exertional or red-flag syncope', 'Correct.', true],
      ['Tilt table test and Holter for all', 'Not needed with a classic presentation.'],
      ['Start a beta-blocker', 'Not first-line.'],
    ]],
    wrap: 'Jonah returns to the next blood drive with a full breakfast and donates lying down. He photographs the event for the school paper.',
  },
  debrief: {
    science: 'Standing makes blood pool in the legs. Normally, reflexes tighten blood vessels and speed up the heart. In a vasovagal faint, a trigger flips that reflex, the heart slows and vessels relax. Lying flat lets gravity send blood back to the brain.',
    pearl: 'Red flags for fainting: during exercise, without warning, while lying down, with chest pain or palpitations, or with a family history of sudden death. These need a cardiology evaluation.',
    uncertainty: 'Some teens faint repeatedly despite good habits. Treatments help, but none are perfect.',
    human: 'Jonah was embarrassed. Learning that fainting is common and harmless helped.',
    closing: 'A good history is the most powerful test in medicine.',
  },
  founder: 'Teaching point: autonomic reflexes and syncope red flags. Pair with Nadira (long QT) to contrast benign vs dangerous syncope.',
});
