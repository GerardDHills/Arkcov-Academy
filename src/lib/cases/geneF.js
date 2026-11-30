import { makeCase } from './kit';

// Newborn cases, part F: prematurity, infection, genital differences and growth. Values are illustrative teaching values.

export const BPD = makeCase({
  code: 'CASE-288', slug: 'bpd', room: 'newborn-nursery',
  title: 'Still on Oxygen at Term', summary: 'Born at 24 weeks, Augustin is now at his original due date and still needs oxygen. His lungs grew under the stress of breathing support.',
  specialty: 'Neonatology and Pulmonology', system: 'Newborn', minutes: [15, 25],
  patient: { name: 'Baby Augustin Rousseau', age: '16 weeks (born at 24 weeks)', concern: 'Still needs oxygen at due date', interests: [] },
  art: 'a premature baby boy now at term age with a nasal cannula in a newborn intensive care unit crib, his mother doing kangaroo care, a respiratory therapist adjusting an oxygen flow meter, a chest X-ray on screen',
  opening: {
    scene: 'Augustin was born at 24 weeks and needed a ventilator for 6 weeks, then CPAP. Now at 40 weeks corrected age, he still needs low-flow oxygen through a nasal cannula and breathes fast when feeding.',
    dialogue: 'When will he breathe without oxygen?',
    narrator: 'Very premature lungs are still forming. Breathing support saves lives but can also injure developing lungs.',
    narratorRole: 'Neonatologist',
    speaker: 'Augustin’s mother',
  },
  history: {
    min: 3, speaker: 'Augustin’s mother',
    q: [
      ['How long was he on a ventilator?', 'Six weeks.', 'Ventilator-induced injury.'],
      ['Did you get steroids before delivery?', 'Yes, one dose.', 'Helps lung maturity.'],
      ['Has he had infections?', 'One blood infection.', 'Inflammation adds injury.'],
      ['How does he feed?', 'He breathes hard and tires.', 'Increased work of breathing.'],
      ['Any heart problems?', 'A PDA was closed.', 'Fluid on lungs.'],
    ],
  },
  exam: {
    text: 'The neonatologist examines Augustin.',
    f: [['Oxygen', '0.25 L/min by cannula', 'abnormal'], ['Breathing rate', '64', 'high'], ['Retractions', 'Mild', 'abnormal'], ['Weight gain', 'Slow', 'low'], ['Heart', 'Normal sounds', 'normal']],
    junior: ['Why do very premature babies’ lungs get injured?', [
      ['Their lungs are still forming, and oxygen and pressure from machines can damage them', 'Right.', true],
      ['They breathe too much air', 'Not the reason.'],
      ['They catch colds', 'Not the main reason.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Bronchopulmonary dysplasia (moderate) at 36 weeks PMA and beyond: arrested alveolar development; screen for pulmonary hypertension', 'Correct.', true],
      ['Pneumonia', 'Chronic course, no infection signs now.'],
      ['Congenital heart disease', 'Echo distinguishes.'],
    ]],
  },
  model: {
    junior: {
      layers: [['immature', 'Lungs were very immature at 24 weeks', 'Few air sacs.'], ['support', 'Machines and oxygen kept him alive', 'But also stressed the lungs.'], ['arrest', 'Air sacs and vessels grew fewer and simpler', 'Less surface for oxygen.'], ['need', 'He needs extra oxygen while lungs keep growing', 'Improves over months.']],
      clues: [['24', 'Born at 24 weeks', 'immature', 'Very early.'], ['vent', 'Six weeks on ventilator', 'support', 'Stress.'], ['o2', 'Still on oxygen', 'need', 'Ongoing need.'], ['xray', 'Hazy, streaky lungs', 'arrest', 'Injury.'], ['fast', 'Fast breathing', 'arrest', 'Less surface.']],
      wrap: 'Augustin’s lungs were very immature at birth. The machines and oxygen that kept him alive also stressed his lungs, so fewer, simpler air sacs grew. He needs oxygen while his lungs keep growing.',
    },
    senior: {
      layers: [['newbpd', '“New” BPD', 'Alveolar simplification, dysmorphic vessels.'], ['factors', 'Contributing factors', 'Volutrauma, oxygen toxicity, infection, PDA.'], ['ph', 'BPD-associated pulmonary hypertension', 'Screen with echo.'], ['grow', 'Lung growth continues', 'Alveolarization through childhood.']],
      clues: [['pma', 'Oxygen at 36 weeks PMA', 'newbpd', 'Definition.'], ['cxr', 'Hyperinflation and streaky opacities', 'newbpd', 'Imaging.'], ['echo', 'Mild elevated pulmonary pressure', 'ph', 'Screen.'], ['growth', 'Poor weight gain', 'factors', 'Calories needed.'], ['sepsis', 'Prior sepsis', 'factors', 'Inflammation.']],
      wrap: 'Your model predicts weaning off oxygen over months with good nutrition, avoiding infections (RSV prevention), and monitoring for pulmonary hypertension.',
    },
  },
  ddx: {
    junior: { options: [
      ['bpd', 'Long-term lung injury from prematurity (BPD)', 'leading', 'Born at 24 weeks, still on oxygen.'],
      ['infection', 'Lung infection', 'possible', 'No fever now.'],
      ['heart', 'Heart problem', 'possible', 'Echo checks.'],
    ] },
    senior: { options: [
      ['bpd', 'Bronchopulmonary dysplasia', 'leading', 'Classic.'],
      ['ph', 'Pulmonary hypertension', 'possible', 'Echo.'],
      ['asp', 'Aspiration', 'possible', 'Feeding evaluation.'],
      ['tm', 'Tracheomalacia', 'possible', 'Noisy breathing.'],
    ] },
  },
  labs: { r: [
    ['Chest X-ray', 'Hyperinflation with streaky areas', '', '—', 'abnormal'],
    ['Echocardiogram', 'Mildly elevated pulmonary pressure', '', '—', 'abnormal'],
    ['Blood gas', 'Raised CO2, compensated', '', '—', 'note'],
  ] },
  decision: {
    junior: ['What helps Augustin grow strong lungs?', [
      ['Home oxygen, extra-calorie feeds, protection from colds and RSV, and regular check-ups', 'Exactly. Lungs keep growing.', true],
      ['Stop oxygen to make him stronger', 'Low oxygen harms growth and heart.'],
      ['Daycare right away', 'Too much infection exposure early.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Home oxygen targeting saturation 92 to 95%, high-calorie nutrition, RSV immunoprophylaxis, pulmonary hypertension surveillance, avoid smoke exposure, developmental follow-up, judicious diuretics', 'Correct.', true],
      ['Long-term systemic steroids', 'Neurodevelopmental risks.'],
      ['Target low saturations to prevent ROP', 'At this stage, higher targets protect the heart.'],
    ]],
    wrap: 'Augustin goes home on oxygen. By 9 months, he’s off oxygen and crawling. His family keeps their home smoke-free.',
  },
  debrief: {
    science: 'At 24 weeks, the lungs are just beginning to form air sacs. Breathing support and oxygen injure the developing lungs, so fewer and simpler air sacs and vessels grow.',
    pearl: 'Premature baby still needing oxygen at 36 weeks corrected: BPD. Screen for pulmonary hypertension; support growth and prevent infections.',
    uncertainty: 'Many lung-protective strategies are studied; none fully prevents BPD.',
    human: 'Augustin’s mother did kangaroo care every day. Her presence helped him grow.',
    closing: 'Lungs keep growing long after birth.',
  },
  founder: 'Teaching point: lung development stages, oxygen toxicity. Pairs with Seraphina (ROP) and apnea of prematurity.',
});

export const APNEA_PREM = makeCase({
  code: 'CASE-289', slug: 'apnea-prem', room: 'newborn-nursery',
  title: 'The Monitor Keeps Alarming', summary: 'Born at 29 weeks, two-week-old Clio has spells where she stops breathing for 20 seconds, her heart slows and her oxygen dips. A gentle rub restarts her.',
  specialty: 'Neonatology', system: 'Newborn', minutes: [10, 15],
  patient: { name: 'Baby Clio Anastasiou', age: '2 weeks (born at 29 weeks)', concern: 'Breathing pauses with slow heart rate', interests: [] },
  art: 'a premature baby girl in an isolette in a newborn intensive care unit with a monitor alarming, a nurse gently rubbing her back, a caffeine syringe on a tray, her father watching anxiously',
  opening: {
    scene: 'Clio was born at 29 weeks and is otherwise doing well. Several times a day, she stops breathing for 15 to 20 seconds, her heart rate drops and her oxygen dips. A gentle rub on her back starts her breathing again.',
    dialogue: 'Every alarm scares me.',
    narrator: 'The brain’s breathing center matures with time. Until then, premature babies forget to breathe.',
    narratorRole: 'Neonatologist',
    speaker: 'Clio’s father',
  },
  history: {
    min: 3, speaker: 'Clio’s father',
    q: [
      ['How long are the pauses?', '15 to 20 seconds.', 'Apnea definition.'],
      ['Do they happen more during feeds?', 'Some.', 'Feeding-related.'],
      ['Any fever or change in behavior?', 'No.', 'Sepsis can cause new apnea.'],
      ['Are they getting more frequent?', 'About the same.', 'Stable.'],
      ['Is she gaining weight?', 'Yes.', 'Reassuring.'],
    ],
  },
  exam: {
    text: 'The neonatologist examines Clio.',
    f: [['General', 'Pink and active between spells', 'normal'], ['Temperature', 'Normal', 'normal'], ['Belly', 'Soft', 'normal'], ['Fontanelle', 'Soft', 'normal'], ['Heart and lungs', 'Normal', 'normal']],
    junior: ['Why do premature babies forget to breathe?', [
      ['The brain’s breathing center isn’t fully mature yet', 'Right.', true],
      ['They’re lazy', 'No.'],
      ['Their lungs are full of fluid', 'Not the cause.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Apnea of prematurity (central and mixed) after excluding sepsis, anemia and other causes; treat with caffeine', 'Correct.', true],
      ['Seizures', 'Consider if associated movements.'],
      ['Sepsis', 'New or worsening apnea must prompt evaluation.'],
    ]],
  },
  model: {
    junior: {
      layers: [['brainstem', 'The breathing center is in the brainstem', 'Still maturing.'], ['pause', 'It sometimes forgets to send the signal', 'Breathing stops.'], ['drop', 'Oxygen and heart rate drop', 'Alarms.'], ['outgrow', 'It matures by about her due date', 'Pauses fade.']],
      clues: [['29', 'Born at 29 weeks', 'brainstem', 'Immature.'], ['20s', '20-second pauses', 'pause', 'Apnea.'], ['brady', 'Heart slows', 'drop', 'Linked.'], ['rub', 'Rub restarts breathing', 'pause', 'Arousal helps.'], ['well', 'Well between spells', 'outgrow', 'Not sepsis.']],
      wrap: 'Clio’s brainstem breathing center is still maturing and sometimes forgets to send the breathing signal. Her oxygen and heart rate drop, but this fades as she reaches her due date.',
    },
    senior: {
      layers: [['central', 'Immature central respiratory control', 'Blunted CO2 response.'], ['obstr', 'Obstructive component', 'Weak airway tone.'], ['caffeine', 'Methylxanthine therapy', 'Adenosine antagonist.'], ['resolve', 'Resolves by 37 to 44 weeks PMA', 'Natural course.']],
      clues: [['mixed', 'Mixed apnea', 'obstr', 'Common.'], ['hb', 'Hemoglobin normal', 'central', 'Not anemia.'], ['cbc', 'Normal CBC and CRP', 'central', 'Not sepsis.'], ['caf', 'Improves on caffeine', 'caffeine', 'Response.'], ['pma', '31 weeks PMA', 'resolve', 'Timeline.']],
      wrap: 'Your model predicts fewer events on caffeine, with discharge after an apnea-free period once mature.',
    },
  },
  ddx: {
    junior: { options: [
      ['aop', 'Breathing pauses from prematurity', 'leading', 'Born early, well between spells.'],
      ['infection', 'Infection', 'cantmiss', 'New pauses can mean infection.'],
      ['seizure', 'Seizures', 'possible', 'Look for movements.'],
    ] },
    senior: { options: [
      ['aop', 'Apnea of prematurity', 'leading', 'Classic.'],
      ['sepsis', 'Sepsis or NEC', 'cantmiss', 'New or worsening.'],
      ['anemia', 'Anemia of prematurity', 'possible', 'Hemoglobin.'],
      ['gerd', 'Reflux-related events', 'unlikely', 'Little evidence.'],
      ['seizure', 'Seizures', 'possible', 'EEG.'],
    ] },
  },
  labs: { r: [
    ['CBC and CRP', 'Normal', '', 'normal', 'normal'],
    ['Hemoglobin', '12.5', 'g/dL', '10–15', 'normal'],
    ['Glucose and electrolytes', 'Normal', '', 'normal', 'normal'],
  ] },
  decision: {
    junior: ['What helps Clio?', [
      ['A daily caffeine medicine and monitoring until her breathing center matures', 'Exactly.', true],
      ['Ignore the alarms', 'They need a response.'],
      ['Antibiotics', 'Not infection.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Caffeine citrate loading then maintenance, gentle stimulation for events, positioning, evaluate for sepsis if pattern changes, discontinue caffeine around 33 to 34 weeks PMA if event-free, observe before discharge', 'Correct.', true],
      ['Anti-reflux medicines', 'Not effective for apnea.'],
      ['Discharge with home monitor as standard', 'Not routine.'],
    ]],
    wrap: 'Clio’s spells drop from 8 a day to 1 on caffeine. By 35 weeks, she’s spell-free and goes home a week later.',
  },
  debrief: {
    science: 'The brainstem controls breathing by sensing CO2. In premature babies, this center is immature, so breathing can pause. Caffeine blocks adenosine, which helps stimulate breathing.',
    pearl: 'Apnea with bradycardia in a preemie who’s otherwise well: apnea of prematurity. New or worsening apnea needs a sepsis evaluation.',
    uncertainty: 'Caffeine may also help long-term development; the best stopping time is studied.',
    human: 'Clio’s father learned what the alarms meant and how the nurses respond. Understanding eased his fear.',
    closing: 'Some problems are solved by time and a little caffeine.',
  },
  founder: 'Teaching point: brainstem control of breathing (Junior Unit 3 brain signals). Pairs with BPD and ROP.',
});

export const NEONATAL_SEPSIS = makeCase({
  code: 'CASE-290', slug: 'neonatal-sepsis', room: 'newborn-nursery', emergency: true,
  title: 'The Newborn Who Doesn’t Look Right', summary: 'Twelve-hour-old Asher is grunting, his temperature is low and he isn’t feeding. His mother’s water broke 22 hours before delivery and she had a fever.',
  specialty: 'Neonatology', system: 'Newborn', minutes: [15, 20],
  patient: { name: 'Baby Asher Goldberg', age: '12 hours', concern: 'Grunting, low temperature and poor feeding', interests: [] },
  art: 'a 12-hour-old white newborn boy in a newborn nursery warmer grunting with a pulse oximeter, a nurse drawing blood cultures, IV antibiotics being prepared, his mother in a hospital gown nearby',
  opening: {
    scene: 'Asher’s mother’s water broke 22 hours before delivery, and she had a fever of 38.6 °C in labor. Her group B strep test was positive, but she delivered before getting antibiotics. Now Asher is grunting, his temperature is 36.0 °C and he won’t feed.',
    dialogue: 'He was fine at first. Now he just doesn’t look right.',
    narrator: 'Newborns don’t show infection the way older children do. A low temperature or poor feeding can be the first sign.',
    narratorRole: 'Neonatologist',
    speaker: 'Asher’s mother',
  },
  history: {
    min: 3, speaker: 'Asher’s mother',
    q: [
      ['How long before delivery did your water break?', '22 hours.', 'Prolonged rupture over 18 hours.'],
      ['Did you have a fever?', '38.6 °C in labor.', 'Intraamniotic infection.'],
      ['Were you GBS positive?', 'Yes.', 'Major risk.'],
      ['Did you get antibiotics in labor?', 'No, it was too fast.', 'Inadequate prophylaxis.'],
      ['Was he born early?', 'At 37 weeks.', 'Early term.'],
    ],
  },
  exam: {
    text: 'The neonatologist examines Asher.',
    f: [['Temperature', '36.0 °C', 'low'], ['Breathing', 'Grunting, fast', 'abnormal'], ['Color', 'Mottled', 'abnormal'], ['Tone', 'Low', 'abnormal'], ['Capillary refill', '4 seconds', 'abnormal']],
    junior: ['Why can a low temperature be a sign of infection in newborns?', [
      ['Newborns often can’t make a fever; their temperature may drop instead', 'Right.', true],
      ['They’re just cold', 'Not with these other signs.'],
      ['It’s normal at 12 hours', 'Not with grunting.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Early-onset neonatal sepsis (likely GBS) with respiratory distress and poor perfusion; cultures and immediate antibiotics', 'Correct.', true],
      ['Transient tachypnea of the newborn', 'Doesn’t explain temperature instability and mottling.'],
      ['Hypoglycemia alone', 'Check glucose, but sepsis must be treated.'],
    ]],
  },
  model: {
    junior: {
      layers: [['gbs', 'Group B strep lived in mom’s birth canal', 'Harmless to her.'], ['exposed', 'Long labor let bacteria reach the baby', 'Water broke early.'], ['infect', 'Bacteria spread in his blood', 'Sepsis.'], ['signs', 'Grunting, cold, poor feeding', 'Subtle signs.']],
      clues: [['gbspos', 'Mom GBS positive', 'gbs', 'Source.'], ['22h', 'Water broke 22 hours early', 'exposed', 'Risk.'], ['fever', 'Mom’s fever', 'exposed', 'Infection.'], ['culture', 'GBS in blood culture', 'infect', 'Confirms.'], ['cold', 'Low temperature', 'signs', 'Newborn sign.']],
      wrap: 'Group B strep lived harmlessly in Asher’s mom’s birth canal. A long labor let bacteria reach him, and they spread in his blood, causing subtle signs like grunting, low temperature and poor feeding.',
    },
    senior: {
      layers: [['ascend', 'Ascending intrapartum infection', 'GBS, E. coli.'], ['immature', 'Immature innate immunity', 'Low neutrophil reserve.'], ['shock', 'Septic shock physiology', 'Poor perfusion.'], ['prevent', 'Intrapartum antibiotic prophylaxis', 'Reduces early-onset GBS.']],
      clues: [['bcx', 'Blood culture GBS', 'ascend', 'Organism.'], ['it', 'I:T ratio 0.4', 'immature', 'Left shift.'], ['crp', 'CRP rising', 'immature', 'Inflammation.'], ['lact', 'Lactate 4', 'shock', 'Perfusion.'], ['csf', 'CSF normal', 'ascend', 'No meningitis.']],
      wrap: 'Your model predicts recovery with ampicillin plus gentamicin (narrowed to penicillin for GBS), fluids and respiratory support, for 10 days if bacteremia without meningitis.',
    },
  },
  ddx: {
    junior: { options: [
      ['sepsis', 'Newborn blood infection', 'leading', 'Mom’s fever, GBS, baby looks sick.'],
      ['ttn', 'Wet lungs after birth', 'possible', 'Fast breathing but baby looks well otherwise.'],
      ['sugar', 'Low blood sugar', 'possible', 'Checked too.'],
    ] },
    senior: { options: [
      ['eos', 'Early-onset GBS sepsis', 'leading', 'Classic.'],
      ['ttn', 'TTN', 'possible', 'Well-appearing otherwise.'],
      ['ccdh', 'Critical congenital heart disease', 'possible', 'Echo, pre/post-ductal sats.'],
      ['iem', 'Inborn error', 'possible', 'Usually after feeds.'],
    ] },
  },
  labs: { r: [
    ['Blood culture', 'Group B Streptococcus', '', 'no growth', 'abnormal'],
    ['White cells', '4.1 with many immature forms', '× 10³/µL', '9–30', 'low'],
    ['CRP', '4.2', 'mg/dL', '<1', 'high'],
    ['Lactate', '4.0', 'mmol/L', '<2', 'high'],
    ['Glucose', '52', 'mg/dL', '>45', 'normal'],
    ['Spinal fluid', 'Normal cells, culture negative', '', 'normal', 'normal'],
  ] },
  decision: {
    junior: ['What does Asher need right away?', [
      ['Blood cultures, then IV antibiotics right away, fluids and breathing support', 'Exactly. Don’t wait.', true],
      ['Wait for the culture', 'Treat first.'],
      ['Warm him up only', 'Infection needs treatment.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Blood culture and LP when stable, ampicillin and gentamicin immediately, fluid bolus, respiratory support, glucose monitoring; narrow to penicillin for GBS; 10 days for bacteremia (14 or more for meningitis)', 'Correct.', true],
      ['Oral antibiotics', 'Not for sepsis.'],
      ['Antibiotics only if mother had prophylaxis failure documented', 'Treat the ill baby.'],
    ]],
    wrap: 'Asher improves within 48 hours on antibiotics. He finishes 10 days of treatment and goes home breastfeeding.',
  },
  debrief: {
    science: 'Group B strep can live harmlessly in adults. During a long labor, it can ascend and infect the baby. Newborns have few reserve neutrophils and can’t mount a fever, so signs are subtle.',
    pearl: 'Newborn with temperature instability, grunting, poor feeding or lethargy: think sepsis. Risk factors are GBS colonization, prolonged rupture, maternal fever and prematurity.',
    uncertainty: 'Risk calculators help reduce unnecessary antibiotics in well-appearing babies; their best use is studied.',
    human: 'Asher’s mother worried she’d done something wrong. The team explained that labor moved too fast for antibiotics.',
    closing: 'In newborns, subtle signs can mean serious illness.',
  },
  founder: 'Teaching point: maternal-fetal transmission, newborn immunity. Pairs with Theodora (neonatal HSV) and Rafferty (SCID).',
});

export const CRYPTORCHID = makeCase({
  code: 'CASE-291', slug: 'cryptorchid', room: 'newborn-nursery',
  title: 'Only One Descended', summary: 'At his newborn exam, baby Laszlo has only one testicle in the scrotum. The other is felt high in the groin. Will it come down?',
  specialty: 'Pediatrics and Urology', system: 'Newborn', minutes: [10, 15],
  patient: { name: 'Baby Laszlo Horvath', age: '2 days', concern: 'One undescended testicle', interests: [] },
  art: 'a healthy newborn Hungarian American baby boy in a newborn nursery bassinet wrapped in a blanket, a pediatrician explaining to his parents with a simple diagram showing the path of testicle descent',
  opening: {
    scene: 'Laszlo was born at 37 weeks. On his newborn exam, his left testicle is in the scrotum, but his right is felt high in the groin. He has no other differences and is feeding well.',
    dialogue: 'Is something wrong? Will it fix itself?',
    narrator: 'Testicles travel from inside the belly to the scrotum before birth. Some arrive late, and some need help.',
    narratorRole: 'Pediatric urologist',
    speaker: 'Laszlo’s father',
  },
  history: {
    min: 3, speaker: 'Laszlo’s father',
    q: [
      ['Was he born early?', 'At 37 weeks.', 'More common in preterm.'],
      ['Is the penis normal?', 'Yes.', 'Hypospadias with undescended testes would need endocrine/genetic evaluation.'],
      ['Any family history?', 'My brother had surgery for this.', 'Familial.'],
      ['Are both sides affected?', 'Only the right.', 'Unilateral.'],
      ['Any hernia bulge?', 'No.', 'Associated with patent processus.'],
    ],
  },
  exam: {
    text: 'The pediatrician examines Laszlo.',
    f: [['Left testicle', 'In scrotum', 'normal'], ['Right testicle', 'Felt in groin, can’t be brought down', 'abnormal'], ['Penis', 'Normal', 'normal'], ['Groin', 'No hernia', 'normal']],
    junior: ['Why might surgery be recommended if it doesn’t come down?', [
      ['A testicle outside the scrotum is too warm, which can affect future fertility and cancer risk', 'Right.', true],
      ['For appearance only', 'More than appearance.'],
      ['Surgery is never needed', 'Sometimes it is.'],
    ]],
    senior: ['How do you interpret this and plan?', [
      ['Unilateral palpable undescended testis; may descend by 3 to 6 months; refer for orchiopexy if not descended by 6 months; no ultrasound needed', 'Correct.', true],
      ['Retractile testis', 'Retractile testes can be brought down and stay.'],
      ['Immediate surgery', 'Wait to see if descent occurs.'],
    ]],
  },
  model: {
    junior: {
      layers: [['inside', 'Testicles form inside the belly', 'Near the kidneys.'], ['travel', 'They travel down before birth', 'Pulled by a cord.'], ['stuck', 'Laszlo’s right one stopped in the groin', 'Undescended.'], ['warm', 'It needs to be cooler in the scrotum', 'For healthy development.']],
      clues: [['groin', 'Felt in groin', 'stuck', 'Location.'], ['37', 'Born at 37 weeks', 'travel', 'Ran out of time.'], ['uncle', 'Uncle had it', 'travel', 'Family.'], ['normal', 'Normal penis', 'inside', 'Isolated.'], ['scrotum', 'Scrotum cooler', 'warm', 'Function.']],
      wrap: 'Testicles form inside the belly and travel down before birth. Laszlo’s right one stopped in his groin. It needs to reach the cooler scrotum to develop healthily.',
    },
    senior: {
      layers: [['descent', 'Transabdominal and inguinoscrotal descent', 'Hormone and gubernaculum dependent.'], ['risk', 'Risks if untreated', 'Infertility, germ cell tumor, torsion, hernia.'], ['timing', 'Spontaneous descent by 6 months', 'Rare after.'], ['orchiopexy', 'Orchiopexy at 6 to 18 months', 'Improves outcomes.']],
      clues: [['palp', 'Palpable inguinal testis', 'descent', 'Type.'], ['uni', 'Unilateral', 'risk', 'Lower risk than bilateral.'], ['nous', 'No ultrasound needed', 'timing', 'Guidelines.'], ['ga', 'Early term', 'descent', 'Risk factor.'], ['fh', 'Family history', 'descent', 'Familial.']],
      wrap: 'Your model predicts possible spontaneous descent by 6 months; if not, orchiopexy before 18 months improves fertility and allows self-exam later.',
    },
  },
  ddx: {
    junior: { options: [
      ['ut', 'Undescended testicle', 'leading', 'Felt in groin, can’t be brought down.'],
      ['retractile', 'Retractile testicle', 'possible', 'Can be brought down and stays.'],
      ['absent', 'Missing testicle', 'unlikely', 'It can be felt.'],
    ] },
    senior: { options: [
      ['ut', 'Palpable undescended testis', 'leading', 'Classic.'],
      ['ret', 'Retractile testis', 'possible', 'Exam.'],
      ['dsd', 'Difference of sex development', 'unlikely', 'Only if bilateral nonpalpable or with hypospadias.'],
      ['hernia', 'Inguinal hernia', 'possible', 'Coexists.'],
    ] },
  },
  labs: { r: [
    ['Imaging', 'Not needed', '', '—', 'note'],
  ] },
  decision: {
    junior: ['What should Laszlo’s family do?', [
      ['Check again at a few months; if it hasn’t come down by 6 months, see a surgeon', 'Exactly.', true],
      ['Ultrasound right away', 'Not needed.'],
      ['Surgery today', 'Too early.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Re-examine at well visits, urology referral by 6 months corrected age if undescended, orchiopexy ideally by 18 months, teach testicular self-exam in adolescence', 'Correct.', true],
      ['Hormonal therapy routinely', 'Not recommended.'],
      ['Wait until puberty', 'Worse outcomes.'],
    ]],
    wrap: 'Laszlo’s right testicle hasn’t descended by 6 months. He has a simple outpatient orchiopexy at 9 months.',
  },
  debrief: {
    science: 'Testicles start near the kidneys and are guided into the scrotum before birth by hormones and a cord-like structure. The scrotum is cooler, which sperm-making cells need.',
    pearl: 'Undescended testis at birth: wait until about 6 months, then refer for orchiopexy by 18 months. Ultrasound is not needed. Bilateral nonpalpable testes or hypospadias need further evaluation.',
    uncertainty: 'Long-term fertility after early orchiopexy is generally good, but varies.',
    human: 'Laszlo’s parents felt reassured that waiting a few months was the right plan.',
    closing: 'Development follows a path, and sometimes needs a guide.',
  },
  founder: 'Teaching point: genital development, temperature and fertility. Pairs with hypospadias case.',
});

export const HYPOSPADIAS = makeCase({
  code: 'CASE-292', slug: 'hypospadias', room: 'newborn-nursery',
  title: 'The Opening in the Wrong Place', summary: 'At his newborn exam, baby Remy’s urethral opening is on the underside of his penis rather than the tip. His parents ask about circumcision.',
  specialty: 'Pediatrics and Urology', system: 'Newborn', minutes: [10, 15],
  patient: { name: 'Baby Remy Fontaine', age: '1 day', concern: 'Urethral opening on the underside of the penis', interests: [] },
  art: 'a newborn baby boy of French Canadian heritage in a newborn nursery bassinet, a pediatrician kneeling to explain to his parents using a simple anatomy drawing, a note about deferring circumcision on the chart',
  opening: {
    scene: 'Remy’s urethral opening is partway down the underside of his penis, and his foreskin is incomplete on the underside like a hood. Both testicles are in the scrotum. His parents planned a circumcision.',
    dialogue: 'Can we still do the circumcision tomorrow?',
    narrator: 'In hypospadias, the foreskin may be needed for repair, so circumcision waits.',
    narratorRole: 'Pediatric urologist',
    speaker: 'Remy’s mother',
  },
  history: {
    min: 3, speaker: 'Remy’s mother',
    q: [
      ['Are both testicles down?', 'Yes.', 'Reassuring; otherwise DSD evaluation.'],
      ['Does his urine stream look normal?', 'It points downward.', 'Location of opening.'],
      ['Any family history?', 'His uncle had surgery.', 'Familial.'],
      ['Any other concerns?', 'No.', 'Isolated.'],
      ['Was IVF or hormone exposure involved?', 'No.', 'Possible risk factors.'],
    ],
  },
  exam: {
    text: 'The pediatrician examines Remy.',
    f: [['Urethral opening', 'On underside, near the middle of the shaft', 'abnormal'], ['Foreskin', 'Incomplete underneath (hooded)', 'abnormal'], ['Penis curvature', 'Mild downward curve', 'abnormal'], ['Testicles', 'Both in scrotum', 'normal'], ['Scrotum', 'Normal', 'normal']],
    junior: ['Why wait on circumcision?', [
      ['The foreskin may be used to repair the opening later', 'Right.', true],
      ['Circumcision is never allowed', 'It’s just delayed.'],
      ['For no reason', 'There’s a good reason.'],
    ]],
    senior: ['When is further evaluation needed beyond urology?', [
      ['If hypospadias occurs with one or both testes undescended, to evaluate for a difference of sex development', 'Correct.', true],
      ['For every hypospadias', 'Not for isolated distal or mid-shaft.'],
      ['Never', 'Sometimes it is.'],
    ]],
  },
  model: {
    junior: {
      layers: [['folds', 'Before birth, folds close to form the urethra', 'Like a zipper.'], ['incomplete', 'Remy’s zipper didn’t close all the way', 'Opening is lower.'], ['foreskin', 'Foreskin also didn’t close underneath', 'Hooded.'], ['repair', 'Surgery can move the opening to the tip', 'Around 6 to 18 months.']],
      clues: [['opening', 'Opening on underside', 'incomplete', 'Partial closure.'], ['hood', 'Hooded foreskin', 'foreskin', 'Incomplete.'], ['curve', 'Slight curve', 'incomplete', 'Tissue tethering.'], ['testes', 'Both testes down', 'folds', 'Isolated.'], ['uncle', 'Uncle had it', 'folds', 'Family.']],
      wrap: 'Before birth, folds close like a zipper to form the urethra. Remy’s didn’t close all the way, so the opening is lower and the foreskin is hooded. Surgery can move the opening to the tip.',
    },
    senior: {
      layers: [['androgen', 'Androgen-dependent urethral fold fusion', 'Weeks 8 to 14.'], ['class', 'Classification by meatal location', 'Distal, midshaft, proximal.'], ['assoc', 'Associated findings', 'Chordee, cryptorchidism.'], ['repair', 'Single-stage repair often', 'Preserve foreskin.']],
      clues: [['mid', 'Midshaft meatus', 'class', 'Type.'], ['chord', 'Mild chordee', 'assoc', 'Curvature.'], ['desc', 'Bilateral descended testes', 'assoc', 'No DSD workup needed.'], ['fh', 'Family history', 'androgen', 'Genetic.'], ['hood', 'Dorsal hooded foreskin', 'repair', 'Tissue for repair.']],
      wrap: 'Your model predicts a good functional and cosmetic result after repair between 6 and 18 months, with follow-up for fistula or narrowing.',
    },
  },
  ddx: {
    junior: { options: [
      ['hypo', 'Hypospadias', 'leading', 'Opening on underside, hooded foreskin.'],
      ['dsd', 'Difference of sex development', 'unlikely', 'Both testes are down.'],
      ['normal', 'Normal variation', 'unlikely', 'Opening is not at the tip.'],
    ] },
    senior: { options: [
      ['hypo', 'Isolated midshaft hypospadias', 'leading', 'Classic.'],
      ['dsd', 'DSD (e.g., CAH, partial AIS)', 'possible', 'If testes undescended.'],
      ['chordee', 'Isolated chordee', 'unlikely', 'Meatus is abnormal.'],
      ['megameatus', 'Megameatus intact prepuce variant', 'possible', 'Found at circumcision; foreskin complete.'],
    ] },
  },
  labs: { r: [
    ['Testing', 'Not needed for isolated hypospadias with descended testes', '', '—', 'note'],
  ] },
  decision: {
    junior: ['What should Remy’s family do?', [
      ['Skip circumcision for now and see a pediatric urologist for repair planning', 'Exactly.', true],
      ['Circumcise tomorrow', 'Foreskin may be needed.'],
      ['Nothing ever', 'Repair is usually recommended.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Defer circumcision, pediatric urology referral, repair at 6 to 18 months, karyotype and endocrine evaluation only if associated with undescended testes or ambiguous findings', 'Correct.', true],
      ['Immediate newborn repair', 'Wait for growth.'],
      ['Full DSD workup for all', 'Not for isolated cases.'],
    ]],
    wrap: 'Remy has a successful repair at 10 months. His parents are glad they waited on circumcision.',
  },
  debrief: {
    science: 'In early pregnancy, androgens help genital folds close to form the urethra. If closure is incomplete, the opening sits on the underside of the penis.',
    pearl: 'Hypospadias: defer circumcision. If combined with undescended testes, evaluate for a difference of sex development (including CAH).',
    uncertainty: 'Some studies suggest rising rates; environmental causes are debated.',
    human: 'Remy’s parents had cultural plans for circumcision. The team helped them adjust the timing respectfully.',
    closing: 'Sometimes the best plan is to wait.',
  },
  founder: 'Teaching point: genital development and androgens. Pairs with Laszlo (cryptorchidism) and the newborn CAH case (CASE-091).',
});

export const FTT = makeCase({
  code: 'CASE-293', slug: 'ftt', room: 'childrens-clinic',
  title: 'Falling Off the Growth Chart', summary: 'Nine-month-old Mireille has crossed two weight lines on her growth chart. She’s alert and sweet. The answer is in how much she’s actually eating and why.',
  specialty: 'General Pediatrics', system: 'Newborn', minutes: [15, 25],
  patient: { name: 'Mireille Toussaint', age: '9 months', concern: 'Poor weight gain', interests: ['Peekaboo', 'Soft blocks'] },
  art: 'a thin, alert 9-month-old Haitian American baby girl sitting on her mother’s lap in a children’s clinic, a growth chart on the screen with weight dropping across lines, a pediatrician and dietitian observing a feeding with a bottle',
  opening: {
    scene: 'Mireille’s weight has dropped from the 50th to the 5th percentile over four months. Her length is starting to slow too. She’s alert and social. Her mother works two jobs and her grandmother feeds her during the day. Formula is mixed to make it last longer.',
    dialogue: 'We make each can last as long as we can.',
    narrator: 'Most poor weight gain comes from not getting enough calories. Finding out why takes careful, non-judgmental questions.',
    narratorRole: 'Pediatrician',
    speaker: 'Mireille’s mother',
  },
  history: {
    min: 3, speaker: 'Mireille’s mother',
    q: [
      ['How is the formula mixed?', 'With extra water to make it last.', 'Diluted formula: inadequate calories and risk of low sodium.'],
      ['How much does she drink?', 'About 20 ounces a day.', 'Too little for age.'],
      ['Any vomiting, diarrhea or breathing problems?', 'No.', 'Reassuring.'],
      ['Do you have enough food at home?', 'Sometimes we run short at the end of the month.', 'Food insecurity.'],
      ['Are you getting WIC?', 'We were, but the paperwork lapsed.', 'Resource gap.'],
    ],
  },
  exam: {
    text: 'The pediatrician examines Mireille.',
    f: [['Weight', '5th percentile (from 50th)', 'low'], ['Length', '25th percentile', 'note'], ['Head', '50th percentile', 'normal'], ['Fat', 'Little fat on thighs and buttocks', 'abnormal'], ['Development', 'Sitting, babbling, social', 'normal']],
    junior: ['What is the most common cause of poor weight gain in babies?', [
      ['Not getting enough calories', 'Right. Then we ask why.', true],
      ['A rare disease', 'Less common.'],
      ['Bad parenting', 'Most families are doing their best; look for barriers.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Failure to thrive from inadequate intake (diluted formula, food insecurity) with weight affected more than length and head; minimal labs, address social needs', 'Correct.', true],
      ['Malabsorption', 'No GI symptoms.'],
      ['Endocrine short stature', 'Weight falls first here.'],
    ]],
  },
  model: {
    junior: {
      layers: [['calories', 'She isn’t getting enough calories', 'Diluted formula.'], ['why', 'Because money and food ran short', 'Food insecurity.'], ['weight', 'Weight falls first, then length', 'Body protects the head.'], ['fix', 'More calories and support help her catch up', 'Fast.']],
      clues: [['water', 'Extra water in formula', 'calories', 'Diluted.'], ['20oz', '20 ounces a day', 'calories', 'Too little.'], ['wic', 'WIC lapsed', 'why', 'Resource gap.'], ['chart', 'Weight crossed lines', 'weight', 'First sign.'], ['head', 'Normal head', 'weight', 'Protected.']],
      wrap: 'Mireille isn’t getting enough calories because her formula is diluted to make it last when food runs short. Her weight fell first while her body protected her head. More calories and support will help her catch up.',
    },
    senior: {
      layers: [['intake', 'Inadequate caloric intake', 'Most common cause.'], ['sdoh', 'Social determinants', 'Food insecurity, program access.'], ['pattern', 'Weight before length before head', 'Undernutrition pattern.'], ['risk', 'Diluted formula risks', 'Hyponatremia, seizures.']],
      clues: [['na', 'Sodium 133', 'risk', 'Mildly low.'], ['cbc', 'Normal CBC except mild anemia', 'intake', 'Nutritional.'], ['ua', 'Normal urinalysis', 'intake', 'Not renal.'], ['dev', 'Normal development', 'pattern', 'Reassuring.'], ['fi', 'Food insecurity screen positive', 'sdoh', 'Cause.']],
      wrap: 'Your model predicts catch-up weight gain within weeks with correctly mixed formula, WIC reenrollment, food resources and close follow-up.',
    },
  },
  ddx: {
    junior: { options: [
      ['intake', 'Not enough calories (from diluted formula)', 'leading', 'Formula stretched with water, food running short.'],
      ['disease', 'Hidden disease', 'possible', 'Exam and growth pattern point to intake.'],
      ['neglect', 'Neglect', 'unlikely', 'Family is trying hard with limited resources.'],
    ] },
    senior: { options: [
      ['inad', 'Inadequate intake (food insecurity)', 'leading', 'Classic.'],
      ['malab', 'Malabsorption (celiac, CF)', 'possible', 'GI symptoms.'],
      ['cardiac', 'Cardiac or renal disease', 'unlikely', 'Normal exam.'],
      ['neglect', 'Neglect', 'possible', 'Assess compassionately; resources first.'],
    ] },
  },
  labs: { r: [
    ['Sodium', '133', 'mmol/L', '135–145', 'low'],
    ['Hemoglobin', '10.4', 'g/dL', '10.5–13.5', 'low'],
    ['Urinalysis', 'Normal', '', 'normal', 'normal'],
    ['Food insecurity screen', 'Positive', '', 'negative', 'abnormal'],
  ] },
  decision: {
    junior: ['What helps Mireille?', [
      ['Teach correct formula mixing, reconnect WIC and food help, and frequent weight checks', 'Exactly.', true],
      ['Lots of blood tests', 'Not needed first.'],
      ['Report the family', 'Support comes first; they’re doing their best.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Correct formula preparation, calorie goals for catch-up, social work for WIC reenrollment and food resources, weekly weight checks, dietitian, minimal targeted labs; escalate if no gain despite adequate intake', 'Correct.', true],
      ['Hospitalize all FTT', 'Only if severe or failing outpatient care.'],
      ['Extensive GI workup first', 'Low yield.'],
    ]],
    wrap: 'With WIC restarted and a food pantry connection, Mireille drinks properly mixed formula. She gains 40 grams a day and is back on the 25th percentile in three months.',
  },
  debrief: {
    science: 'Babies need many calories to grow. When intake falls short, the body uses fat stores, then slows growth in length, and protects the head last.',
    pearl: 'Poor weight gain: check how formula is mixed and screen for food insecurity before ordering many tests. Diluted formula can cause dangerous low sodium.',
    uncertainty: 'How best to connect families to resources quickly from clinics is studied.',
    human: 'Mireille’s family was stretching every can because they loved her. Help, not blame, was the treatment.',
    closing: 'Ask how families are doing, not just what they’re doing.',
  },
  founder: 'Teaching point: social determinants of health (Senior Unit 6), growth charts. Pairs with Kaito (excess milk) as the opposite intake problem.',
});
