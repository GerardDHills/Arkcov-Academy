import { makeCase } from './kit';

// Genetics and newborn cases, part E. Values are illustrative teaching values.

const GM = 'Genetics & Metabolism';

export const HURLER = makeCase({
  code: 'CASE-283', slug: 'hurler', room: 'genetics-metabolism-clinic',
  title: 'Coarse Features and a Hump in the Back', summary: 'Eighteen-month-old Kasimir has coarse facial features, a big liver, cloudy corneas and a hump in his lower back. His development has slowed. Sugar chains are piling up in his cells.',
  specialty: 'Pediatric Genetics', system: GM, minutes: [20, 25],
  patient: { name: 'Kasimir Nowicki', age: '18 months', concern: 'Coarse features, slowing development, back hump', interests: ['Stacking cups', 'Music'] },
  art: 'an 18-month-old Polish American toddler with coarse facial features and slightly cloudy eyes sitting on a play mat in a genetics clinic, a small hump in his lower back, a geneticist and transplant physician talking with his parents',
  opening: {
    scene: 'Kasimir seemed typical as a baby, then his facial features became coarser, his tongue larger and his corneas cloudy. He has a hump in his lower back, stiff joints and frequent ear infections. His speech has stalled.',
    dialogue: 'He looks different than he did as a baby.',
    narrator: 'Features that change over time suggest something is accumulating in the body’s tissues.',
    narratorRole: 'Pediatric geneticist',
    speaker: 'Kasimir’s mother',
  },
  history: {
    min: 3, speaker: 'Kasimir’s mother',
    q: [
      ['When did his face change?', 'Over the past year.', 'Progressive storage.'],
      ['Any noisy breathing or snoring?', 'Loud snoring.', 'Airway narrowing.'],
      ['Any hernias?', 'He had two repaired.', 'Connective tissue.'],
      ['How is development?', 'Words stopped coming.', 'CNS involvement.'],
      ['Any heart murmur?', 'Doctor heard one.', 'Valve thickening.'],
    ],
  },
  exam: {
    text: 'The geneticist examines Kasimir.',
    f: [['Face', 'Coarse features, thick lips, large tongue', 'abnormal'], ['Eyes', 'Cloudy corneas', 'abnormal'], ['Back', 'Gibbus (hump) in lower spine', 'abnormal'], ['Liver and spleen', 'Enlarged', 'abnormal'], ['Joints', 'Stiff', 'abnormal']],
    junior: ['Why are his features changing over time?', [
      ['Sugar chains are building up in his tissues because his body can’t break them down', 'Right.', true],
      ['He’s growing normally', 'This isn’t normal growth.'],
      ['From his diet', 'Not diet.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Mucopolysaccharidosis type I (Hurler): coarse facies, corneal clouding, gibbus, hepatosplenomegaly, hernias, developmental decline', 'Correct.', true],
      ['Hunter syndrome (MPS II)', 'X-linked, no corneal clouding.'],
      ['Congenital hypothyroidism', 'Doesn’t explain skeletal and corneal findings.'],
    ]],
  },
  model: {
    junior: {
      layers: [['gag', 'Cells make long sugar chains (GAGs)', 'In connective tissue.'], ['enzyme', 'His enzyme to break them down is missing', 'IDUA.'], ['store', 'GAGs build up in lysosomes everywhere', 'Face, eyes, bones, brain.'], ['change', 'Features and abilities change over time', 'Progressive.']],
      clues: [['face', 'Coarse face', 'store', 'Storage.'], ['cornea', 'Cloudy eyes', 'store', 'Storage in cornea.'], ['hump', 'Back hump', 'store', 'Bones.'], ['urine', 'High GAGs in urine', 'gag', 'Spilling out.'], ['idua', 'Low IDUA enzyme', 'enzyme', 'Confirms.']],
      wrap: 'Kasimir’s cells can’t break down long sugar chains called GAGs because an enzyme is missing. GAGs build up in his face, eyes, bones, organs and brain, so his features and abilities change over time.',
    },
    senior: {
      layers: [['idua', 'Alpha-L-iduronidase deficiency', 'Heparan and dermatan sulfate accumulate.'], ['multi', 'Multisystem storage', 'Airway, heart valves, skeleton (dysostosis multiplex).'], ['cns', 'CNS involvement', 'Neurocognitive decline.'], ['hsct', 'HSCT before age 2 to 2.5', 'Preserves cognition.']],
      clues: [['ugag', 'High urine GAGs', 'idua', 'Screen.'], ['enz', 'Absent IDUA activity', 'idua', 'Diagnostic.'], ['xr', 'Dysostosis multiplex', 'multi', 'Skeleton.'], ['echo', 'Thickened mitral valve', 'multi', 'Heart.'], ['dq', 'Developmental quotient 75', 'cns', 'Still a transplant candidate.']],
      wrap: 'Your model predicts preserved cognition with stem cell transplant before age 2.5, with enzyme replacement before and around transplant; skeletal and eye problems may continue.',
    },
  },
  ddx: {
    junior: { options: [
      ['hurler', 'Sugar chains building up (Hurler syndrome)', 'leading', 'Coarse face, cloudy eyes, back hump.'],
      ['hunter', 'Hunter syndrome', 'possible', 'Similar, but clear eyes and boys only.'],
      ['thyroid', 'Low thyroid', 'possible', 'Coarse features, but not all of these.'],
    ] },
    senior: { options: [
      ['mps1', 'MPS I (Hurler)', 'leading', 'Classic.'],
      ['mps2', 'MPS II (Hunter)', 'possible', 'X-linked, no corneal clouding.'],
      ['mld', 'Mucolipidosis II (I-cell)', 'possible', 'Earlier, high serum enzymes.'],
      ['hypothyroid', 'Hypothyroidism', 'unlikely', 'TSH.'],
    ] },
  },
  labs: { r: [
    ['Urine glycosaminoglycans', 'Very high', '', 'normal', 'high'],
    ['IDUA enzyme activity', 'Absent', '', 'normal', 'abnormal'],
    ['Skeletal survey', 'Dysostosis multiplex', '', '—', 'abnormal'],
    ['Echocardiogram', 'Thickened mitral valve', '', '—', 'abnormal'],
  ] },
  decision: {
    junior: ['What could help Kasimir’s brain most?', [
      ['A stem cell transplant soon, with enzyme infusions, plus care for his airway, heart, eyes and bones', 'Exactly. Timing matters.', true],
      ['Wait until he’s older', 'Brain damage would progress.'],
      ['Speech therapy only', 'Helpful, but not enough.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Start laronidase ERT, urgent HSCT referral (under 2.5 years with preserved cognition), airway and anesthesia precautions, cardiology, ophthalmology, orthopedics for gibbus, hearing support; advocate for newborn screening', 'Correct.', true],
      ['ERT alone long-term', 'Doesn’t cross blood-brain barrier.'],
      ['Routine anesthesia without airway planning', 'Difficult airway risk.'],
    ]],
    wrap: 'Kasimir receives enzyme therapy and then a stem cell transplant at 22 months. His development begins to progress again.',
  },
  debrief: {
    science: 'GAGs are long sugar chains in connective tissue. Lysosomal enzymes break them down. In Hurler syndrome, GAGs build up in many tissues, changing facial features, bones, organs and the brain.',
    pearl: 'Coarsening features, corneal clouding, gibbus and developmental slowing: MPS I. Early transplant protects cognition.',
    uncertainty: 'Gene therapy approaches are being tested.',
    human: 'Kasimir’s parents had watched him change slowly. A diagnosis gave them a plan and hope.',
    closing: 'Changes over time are clues.',
  },
  founder: 'Teaching point: lysosomal storage diseases. Pairs with Bjorn (Pompe), Avital (Gaucher), Shoshana (Tay-Sachs).',
});

export const HOMOCYSTINURIA = makeCase({
  code: 'CASE-284', slug: 'homocystinuria', room: 'genetics-metabolism-clinic', seniorOnly: true,
  title: 'Tall, Nearsighted and a Clot', summary: 'Fourteen-year-old Thorsten is tall and thin, has dislocated lenses and just had a blood clot in his leg. It looks like Marfan syndrome, but his lenses moved down, not up.',
  specialty: 'Pediatric Genetics and Hematology', system: GM, minutes: [20, 25],
  patient: { name: 'Thorsten Larsen', age: 14, concern: 'Leg clot, dislocated lenses and learning difficulties', interests: ['Basketball', 'Video games'] },
  art: 'a tall, thin 14-year-old Danish American teen boy with long fingers and thick glasses in a genetics clinic, his left leg wrapped, an eye exam image showing a lens displaced downward, a geneticist and hematologist reviewing labs',
  opening: {
    scene: 'Thorsten is tall and thin with long fingers. He wears thick glasses, and his eye doctor found lenses displaced downward. He has mild learning difficulties. This week he developed a blood clot in his left leg with no obvious cause.',
    dialogue: 'Everyone says I look like I have Marfan.',
    narrator: 'Marfan-like features plus clots and learning difficulties point to a different diagnosis that is treatable.',
    narratorRole: 'Pediatric geneticist',
  },
  history: {
    min: 3,
    q: [
      ['Which way did your lenses move?', 'The eye doctor said down.', 'Downward: homocystinuria; upward: Marfan.'],
      ['Any learning difficulties?', 'Yes, in math and reading.', 'Intellectual involvement.'],
      ['Any family clots?', 'No.', 'Thrombosis risk.'],
      ['Any heart murmur?', 'No.', 'Marfan would often have aortic root issues.'],
      ['What do you eat?', 'Lots of meat and eggs.', 'High methionine.'],
    ],
  },
  exam: {
    text: 'The geneticist examines Thorsten.',
    f: [['Height and limbs', 'Tall, long arms and fingers', 'note'], ['Lenses', 'Displaced downward', 'abnormal'], ['Left leg', 'Swollen, tender', 'abnormal'], ['Joints', 'Not hypermobile', 'note'], ['Heart', 'Normal', 'normal']],
    junior: ['Why does it matter that his lenses moved down instead of up?', [
      ['It points to a different condition than Marfan syndrome', 'Right. Direction is a clue.', true],
      ['It doesn’t matter', 'It does.'],
      ['It means he needs surgery', 'Not necessarily.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Classic homocystinuria (CBS deficiency): Marfanoid habitus, inferior lens dislocation, thrombosis, learning disability', 'Correct.', true],
      ['Marfan syndrome', 'Upward lens dislocation, hypermobility, aortic root.'],
      ['Factor V Leiden alone', 'Doesn’t explain eyes and habitus.'],
    ]],
  },
  model: {
    junior: {
      layers: [['enzyme', 'His CBS enzyme is weak', 'Processes homocysteine.'], ['build', 'Homocysteine builds up in the blood', 'Toxic.'], ['vessels', 'It damages blood vessel walls and promotes clots', 'Leg clot.'], ['tissues', 'It weakens lens supports and affects brain and bones', 'Lens dislocation, learning.']],
      clues: [['clot', 'Leg clot', 'vessels', 'Clotting.'], ['lens', 'Lenses moved down', 'tissues', 'Weak supports.'], ['tall', 'Tall and thin', 'tissues', 'Bone growth.'], ['learn', 'Learning difficulties', 'tissues', 'Brain.'], ['hcy', 'Very high homocysteine', 'build', 'Confirms.']],
      wrap: 'Thorsten’s CBS enzyme is weak, so homocysteine builds up in his blood. It damages vessel walls and promotes clots, weakens the supports of his lenses and affects his brain and bones.',
    },
    senior: {
      layers: [['cbs', 'Cystathionine beta-synthase deficiency', 'Recessive.'], ['hcy', 'Severe hyperhomocysteinemia', 'Over 100 µmol/L.'], ['fibrillin', 'Disrupted fibrillin crosslinking', 'Lens zonules, skeleton.'], ['b6', 'B6-responsive forms', 'Pyridoxine trial.']],
      clues: [['hcyl', 'Total homocysteine 220', 'hcy', 'Severe.'], ['met', 'High methionine', 'cbs', 'Pattern.'], ['dvt', 'DVT on ultrasound', 'hcy', 'Thrombosis.'], ['inf', 'Inferior lens dislocation', 'fibrillin', 'Distinctive.'], ['b6r', 'Partial response to B6', 'b6', 'Responsive.']],
      wrap: 'Your model predicts lowered homocysteine and fewer clots with B6, low-methionine diet, betaine, folate and B12, plus anticoagulation for the current clot.',
    },
  },
  ddx: {
    junior: { options: [
      ['hcu', 'Homocystinuria', 'leading', 'Tall, lenses moved down, clot.'],
      ['marfan', 'Marfan syndrome', 'possible', 'Lenses usually move up.'],
      ['clot', 'Clotting disorder alone', 'possible', 'Doesn’t explain eyes.'],
    ] },
    senior: { options: [
      ['hcu', 'Classic homocystinuria', 'leading', 'Classic.'],
      ['marfan', 'Marfan syndrome', 'possible', 'FBN1.'],
      ['fvl', 'Inherited thrombophilia', 'possible', 'Coexisting.'],
      ['ld', 'Loeys-Dietz syndrome', 'unlikely', 'Arterial tortuosity.'],
    ] },
  },
  labs: { r: [
    ['Total plasma homocysteine', '220', 'µmol/L', '<15', 'high'],
    ['Methionine', 'High', '', 'normal', 'high'],
    ['Leg ultrasound', 'Deep vein clot', '', '—', 'abnormal'],
    ['Echocardiogram', 'Normal aortic root', '', '—', 'normal'],
    ['CBS gene', 'Two pathogenic variants', '', '—', 'abnormal'],
  ] },
  decision: {
    junior: ['What helps Thorsten?', [
      ['Blood thinners for the clot, vitamin B6 and other supplements, and a special low-protein diet', 'Exactly.', true],
      ['Marfan heart medicine', 'Different condition.'],
      ['More eggs and meat', 'High methionine worsens it.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Anticoagulation for DVT, pyridoxine trial, methionine-restricted diet with metabolic formula, betaine, folate and B12, lens surgery if needed, avoid nitrous oxide anesthesia, screen siblings', 'Correct.', true],
      ['Losartan for Marfan', 'Wrong diagnosis.'],
      ['Treat only the clot', 'Misses cause.'],
    ]],
    wrap: 'Thorsten’s homocysteine falls with treatment, and his clot resolves. He learns to manage his diet. His younger sister is tested and starts treatment early.',
  },
  debrief: {
    science: 'CBS converts homocysteine into cystathionine. When it’s weak, homocysteine builds up, damaging vessel linings (causing clots), weakening lens fibers and affecting bone and brain development.',
    pearl: 'Marfan-like body with downward lens dislocation, clots or learning difficulty: check homocysteine. Treatment prevents complications.',
    uncertainty: 'Newborn screening for homocystinuria misses some cases; better methods are being studied.',
    human: 'Thorsten was told for years he “probably had Marfan.” The right diagnosis came with a treatment.',
    closing: 'Look-alike conditions can have very different treatments.',
  },
  founder: 'Teaching point: one-carbon metabolism, phenocopies. Pairs with Annika (Marfan, CASE-118) and Saffron (EDS).',
});

export const IDM = makeCase({
  code: 'CASE-285', slug: 'idm', room: 'newborn-nursery', emergency: true,
  title: 'The Big Jittery Baby', summary: 'Baby Theo-James weighs 4.7 kg, and his mother had poorly controlled diabetes in pregnancy. An hour after birth, he’s jittery with a blood sugar of 25.',
  specialty: 'Neonatology', system: 'Newborn', minutes: [15, 20],
  patient: { name: 'Baby Theo-James Morris', age: '1 hour', concern: 'Large baby, jittery, low blood sugar', interests: [] },
  art: 'a large newborn Black baby boy in a newborn nursery being fed by his mother, a nurse checking a heel-stick glucose, a small dextrose gel tube on the table, the mother’s insulin pen in her bag',
  opening: {
    scene: 'Theo-James was born at 38 weeks weighing 4.7 kg after a hard delivery. His mother has type 2 diabetes that was poorly controlled during pregnancy. At one hour, he’s jittery and his blood sugar is 25.',
    dialogue: 'He’s so big and shaky. Is that my fault?',
    narrator: 'Babies of mothers with high blood sugar make extra insulin before birth. After birth, the sugar supply stops but the insulin doesn’t.',
    narratorRole: 'Neonatologist',
    speaker: 'Theo-James’s mother',
  },
  history: {
    min: 3, speaker: 'Theo-James’s mother',
    q: [
      ['How was your diabetes in pregnancy?', 'Hard to control; my A1c was high.', 'Fetal hyperinsulinism.'],
      ['Was delivery difficult?', 'His shoulder got stuck.', 'Shoulder dystocia risk.'],
      ['Is he breathing comfortably?', 'A little fast.', 'Respiratory distress risk.'],
      ['Has he fed?', 'Once, briefly.', 'Early feeding helps.'],
      ['Any heart concerns on ultrasound?', 'Thick heart walls, they said.', 'Septal hypertrophy.'],
    ],
  },
  exam: {
    text: 'The neonatologist examines Theo-James.',
    f: [['Weight', '4.7 kg', 'high'], ['Behavior', 'Jittery', 'abnormal'], ['Breathing', 'Mildly fast', 'note'], ['Skin', 'Ruddy', 'note'], ['Right arm', 'Moves less (possible brachial plexus stretch)', 'abnormal']],
    junior: ['Why is his blood sugar low if his mom’s was high?', [
      ['He made extra insulin before birth, and it keeps lowering his sugar after the supply from mom stops', 'Right.', true],
      ['He has diabetes', 'Not diabetes.'],
      ['He didn’t eat in the womb', 'He got sugar from mom.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Infant of diabetic mother: macrosomia, transient hyperinsulinemic hypoglycemia, polycythemia, birth injury risk, hypertrophic septum', 'Correct.', true],
      ['Beckwith-Wiedemann syndrome', 'Possible but maternal diabetes explains it.'],
      ['Neonatal sepsis', 'Consider, but sugar is the emergency.'],
    ]],
  },
  model: {
    junior: {
      layers: [['sugar', 'Mom’s high sugar crossed the placenta', 'Baby got lots of sugar.'], ['insulin', 'Baby made extra insulin', 'To handle it.'], ['grow', 'Insulin acts like a growth signal', 'Big baby.'], ['crash', 'After birth, sugar supply stops but insulin stays high', 'Low sugar.']],
      clues: [['a1c', 'Mom’s high A1c', 'sugar', 'High sugar.'], ['big', '4.7 kg', 'grow', 'Overgrowth.'], ['jitter', 'Jittery', 'crash', 'Low sugar.'], ['glu', 'Sugar 25', 'crash', 'Very low.'], ['arm', 'Arm weakness', 'grow', 'Hard delivery from size.']],
      wrap: 'Mom’s high sugar crossed the placenta, and Theo-James made extra insulin, which also made him grow big. After birth, his sugar supply stopped but his insulin stayed high, so his sugar dropped.',
    },
    senior: {
      layers: [['pedersen', 'Fetal hyperglycemia-hyperinsulinemia', 'Pedersen hypothesis.'], ['macro', 'Macrosomia', 'Birth injury.'], ['metab', 'Neonatal metabolic issues', 'Hypoglycemia, hypocalcemia, polycythemia, hyperbilirubinemia.'], ['heart', 'Septal hypertrophy', 'Usually resolves.']],
      clues: [['glu', 'Glucose 25 at 1 hour', 'metab', 'Hypoglycemia.'], ['hct', 'Hematocrit 68%', 'metab', 'Polycythemia.'], ['ca', 'Calcium 7.2 on day 2', 'metab', 'Hypocalcemia.'], ['erb', 'Erb palsy', 'macro', 'Injury.'], ['echo', 'Septal thickening', 'heart', 'Transient.']],
      wrap: 'Your model predicts that sugar stabilizes within 1 to 3 days with early feeds, dextrose gel and IV dextrose if needed; arm weakness usually recovers.',
    },
  },
  ddx: {
    junior: { options: [
      ['idm', 'Baby of a mom with diabetes', 'leading', 'Big, jittery, low sugar, mom’s diabetes.'],
      ['infection', 'Infection', 'possible', 'Checked if he gets worse.'],
      ['bws', 'Overgrowth syndrome', 'unlikely', 'Mom’s diabetes explains it.'],
    ] },
    senior: { options: [
      ['idm', 'Infant of diabetic mother', 'leading', 'Classic.'],
      ['bws', 'Beckwith-Wiedemann', 'possible', 'If persists.'],
      ['chi', 'Congenital hyperinsulinism', 'possible', 'If persists beyond days.'],
      ['sepsis', 'Sepsis', 'possible', 'Monitor.'],
    ] },
  },
  labs: { r: [
    ['Glucose (1 hour)', '25', 'mg/dL', '>40 first hours', 'low'],
    ['Hematocrit', '68', '%', '45–65', 'high'],
    ['Calcium (day 2)', '7.2', 'mg/dL', '8–10.5', 'low'],
    ['Echocardiogram', 'Thickened septum, normal function', '', '—', 'note'],
  ] },
  decision: {
    junior: ['What helps Theo-James?', [
      ['Feed early and often, dextrose gel, IV sugar if needed, and frequent sugar checks', 'Exactly.', true],
      ['Insulin', 'He already has too much.'],
      ['Wait for the next feed in 4 hours', 'Too long.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Early feeding, buccal dextrose gel, IV dextrose (bolus then infusion) if persistent or symptomatic, glucose checks per protocol, monitor calcium, bilirubin and hematocrit, PT for brachial plexus injury, support mother’s postpartum diabetes care', 'Correct.', true],
      ['Glucagon routinely', 'Not first-line.'],
      ['Discharge at 12 hours', 'Needs monitoring.'],
    ]],
    wrap: 'Theo-James’s sugars stabilize by day 2 on frequent feeds. His arm improves with gentle therapy. His mom gets help for her diabetes care.',
  },
  debrief: {
    science: 'Glucose crosses the placenta, but insulin doesn’t. When mom’s sugar is high, the fetus makes extra insulin, which also acts as a growth hormone. After birth, the insulin remains while the sugar supply stops.',
    pearl: 'Large baby of a mother with diabetes: check sugars early and often. Watch for low calcium, high hematocrit, jaundice and birth injury.',
    uncertainty: 'Tighter control in pregnancy reduces these risks; the best targets are still being refined.',
    human: 'Theo-James’s mother felt guilty. The team supported her health too.',
    closing: 'Mother and baby are one system before birth.',
  },
  founder: 'Teaching point: placental transport, insulin as growth factor. Pairs with Maximilian (BWS) and Darius (T1D).',
});

export const IUGR = makeCase({
  code: 'CASE-286', slug: 'iugr', room: 'newborn-nursery',
  title: 'Small for His Age', summary: 'Baby Kalani was born at term weighing only 2.1 kg. His mother had high blood pressure and smoked in pregnancy. His head is normal size but his body is thin.',
  specialty: 'Neonatology', system: 'Newborn', minutes: [15, 20],
  patient: { name: 'Baby Kalani Akana', age: '1 day', concern: 'Small size at birth, low sugar', interests: [] },
  art: 'a small, thin newborn Native Hawaiian baby boy in a newborn nursery bassinet with skin-to-skin contact with his mother, a nurse checking his temperature, a growth chart showing low weight',
  opening: {
    scene: 'Kalani was born at 39 weeks weighing 2.1 kg. His mother had high blood pressure in pregnancy and smoked. Ultrasounds showed slow growth in the third trimester. His head size is near normal, but his body is thin with loose skin.',
    dialogue: 'He’s so tiny. Will he catch up?',
    narrator: 'When the placenta doesn’t deliver enough, babies protect the brain and grow less elsewhere.',
    narratorRole: 'Neonatologist',
    speaker: 'Kalani’s mother',
  },
  history: {
    min: 3, speaker: 'Kalani’s mother',
    q: [
      ['When did growth slow?', 'In the last trimester.', 'Placental insufficiency pattern.'],
      ['Did you have high blood pressure or preeclampsia?', 'Yes, preeclampsia.', 'Placental cause.'],
      ['Did you smoke?', 'Yes, I’m trying to quit.', 'Vasoconstriction.'],
      ['Any infections in pregnancy?', 'No.', 'TORCH causes symmetric growth restriction.'],
      ['Is he feeding?', 'He tires quickly.', 'Low energy stores.'],
    ],
  },
  exam: {
    text: 'The neonatologist examines Kalani.',
    f: [['Weight', '2.1 kg (below 3rd percentile)', 'low'], ['Head circumference', '25th percentile', 'normal'], ['Body', 'Thin, loose skin, little fat', 'abnormal'], ['Temperature', '36.2 °C', 'low'], ['Glucose', '38 mg/dL', 'low']],
    junior: ['Why is Kalani’s head normal size when his body is small?', [
      ['When nutrition is limited, the body sends more to the brain first', 'Right. Brain sparing.', true],
      ['His head is swollen', 'No.'],
      ['Coincidence', 'It’s a pattern.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Asymmetric (head-sparing) fetal growth restriction from placental insufficiency (preeclampsia, smoking), with hypoglycemia and hypothermia risk', 'Correct.', true],
      ['Symmetric IUGR from congenital infection', 'Head would also be small.'],
      ['Constitutionally small baby', 'Doesn’t explain wasting and risks.'],
    ]],
  },
  model: {
    junior: {
      layers: [['placenta', 'The placenta didn’t deliver enough', 'Preeclampsia and smoking.'], ['spare', 'The body protected the brain', 'Head grows.'], ['thin', 'Body fat and liver stores stayed low', 'Thin baby.'], ['risks', 'Low sugar and cold after birth', 'Few reserves.']],
      clues: [['bp', 'Mom’s preeclampsia', 'placenta', 'Poor flow.'], ['smoke', 'Smoking', 'placenta', 'Less oxygen.'], ['head', 'Normal head', 'spare', 'Brain sparing.'], ['skin', 'Loose skin, thin', 'thin', 'Little fat.'], ['sugar', 'Low sugar', 'risks', 'Low stores.']],
      wrap: 'Kalani’s placenta didn’t deliver enough because of preeclampsia and smoking. His body protected his brain, but built little fat and few energy stores, so he’s at risk for low sugar and cold.',
    },
    senior: {
      layers: [['pi', 'Uteroplacental insufficiency', 'Third trimester.'], ['asym', 'Asymmetric growth restriction', 'Brain sparing.'], ['neonatal', 'Neonatal risks', 'Hypoglycemia, hypothermia, polycythemia.'], ['long', 'Long-term programming', 'Cardiometabolic risk (DOHaD).']],
      clues: [['doppler', 'Abnormal umbilical artery Doppler (prenatal)', 'pi', 'Placental.'], ['hc', 'Head relatively spared', 'asym', 'Pattern.'], ['glu', 'Glucose 38', 'neonatal', 'Low stores.'], ['hct', 'Hematocrit 66%', 'neonatal', 'Chronic hypoxia.'], ['temp', 'Temperature 36.2', 'neonatal', 'Low fat.']],
      wrap: 'Your model predicts good catch-up growth in most asymmetric IUGR babies within 2 years, with early feeding support and growth monitoring.',
    },
  },
  ddx: {
    junior: { options: [
      ['iugr', 'Small from poor placenta flow', 'leading', 'Mom’s high blood pressure and smoking, head spared.'],
      ['infection', 'Infection before birth', 'possible', 'Usually small head too.'],
      ['genetic', 'Genetic condition', 'possible', 'Check if other features.'],
    ] },
    senior: { options: [
      ['ai', 'Asymmetric FGR (placental)', 'leading', 'Classic.'],
      ['si', 'Symmetric FGR (infection, genetic)', 'possible', 'Small head.'],
      ['sga', 'Constitutionally small', 'possible', 'Small parents, no wasting.'],
      ['rss', 'Russell-Silver syndrome', 'possible', 'Relative macrocephaly, asymmetry.'],
    ] },
  },
  labs: { r: [
    ['Glucose', '38', 'mg/dL', '>45', 'low'],
    ['Hematocrit', '66', '%', '45–65', 'high'],
    ['Temperature', '36.2', '°C', '36.5–37.5', 'low'],
  ] },
  decision: {
    junior: ['What helps Kalani?', [
      ['Keep him warm with skin-to-skin, feed often, check his sugar and help mom quit smoking', 'Exactly.', true],
      ['Bathe him right away', 'He’ll lose heat.'],
      ['Wait to feed', 'He needs early feeds.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Thermoregulation (skin-to-skin, warmer), early frequent feeds, glucose monitoring, dextrose gel or IV if needed, monitor hematocrit, growth follow-up, smoking cessation support for mother', 'Correct.', true],
      ['Formula only and stop breastfeeding', 'Breastfeeding encouraged.'],
      ['No follow-up', 'Monitor growth and development.'],
    ]],
    wrap: 'Kalani stays warm with skin-to-skin and his sugars stabilize. By 6 months he’s on the 15th percentile and climbing. His mom joins a quit-smoking program.',
  },
  debrief: {
    science: 'The placenta delivers oxygen and nutrients. When it can’t keep up, the fetus redirects blood to the brain and grows less elsewhere, with little fat and few energy stores at birth.',
    pearl: 'Small baby with normal head size and wasted body: placental insufficiency. Watch for low sugar, cold and high hematocrit.',
    uncertainty: 'Growth restriction may raise lifelong risk of heart disease and diabetes; how to reduce it is studied.',
    human: 'Kalani’s mother wanted to quit smoking. Support without shame made the difference.',
    closing: 'The placenta is the baby’s first lifeline.',
  },
  founder: 'Teaching point: placenta, fetal programming (Junior Unit 2 food and energy). Pairs with Theo-James (IDM) as opposites.',
});

export const ROP = makeCase({
  code: 'CASE-287', slug: 'rop', room: 'newborn-nursery',
  title: 'Blood Vessels Growing the Wrong Way', summary: 'Born at 25 weeks, baby Seraphina is now 8 weeks old. Her eye exam shows abnormal blood vessels growing at the edge of her retina.',
  specialty: 'Neonatology and Ophthalmology', system: 'Newborn', minutes: [15, 20],
  patient: { name: 'Baby Seraphina Abernathy', age: '8 weeks (born at 25 weeks)', concern: 'Abnormal retinal blood vessels on screening exam', interests: [] },
  art: 'a tiny premature baby girl in an isolette in a newborn intensive care unit with eye shields off, a pediatric ophthalmologist performing a gentle retinal exam with a headlamp, a nurse holding a pacifier, her parents watching',
  opening: {
    scene: 'Seraphina was born at 25 weeks and needed oxygen for weeks. At her scheduled eye screening, the ophthalmologist finds abnormal new blood vessels growing at the boundary between developed and undeveloped retina.',
    dialogue: 'Will she be able to see?',
    narrator: 'In very premature babies, retinal blood vessels haven’t finished growing. Oxygen shifts can make them grow abnormally.',
    narratorRole: 'Pediatric ophthalmologist',
    speaker: 'Seraphina’s father',
  },
  history: {
    min: 3, speaker: 'Seraphina’s father',
    q: [
      ['How early was she born?', '25 weeks.', 'Major risk factor.'],
      ['How long did she need oxygen?', 'Weeks, sometimes high levels.', 'Oxygen fluctuations.'],
      ['What was her birth weight?', '720 grams.', 'Very low birth weight.'],
      ['Has she had infections?', 'One blood infection.', 'Adds risk.'],
      ['Is she gaining weight now?', 'Slowly.', 'Poor growth adds risk.'],
    ],
  },
  exam: {
    text: 'The ophthalmologist examines Seraphina.',
    f: [['Retina (zone II)', 'Ridge with extra blood vessels growing off it (stage 3)', 'abnormal'], ['Vessels near the optic nerve', 'Dilated and twisty (plus disease)', 'abnormal'], ['Front of the eye', 'Normal', 'normal']],
    junior: ['Why do premature babies need eye exams?', [
      ['Their retina’s blood vessels are still growing and can grow abnormally', 'Right. Early treatment saves vision.', true],
      ['To check for glasses', 'Not the main reason.'],
      ['Every baby needs this', 'Only at-risk preemies.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Type 1 retinopathy of prematurity (zone II, stage 3 with plus disease): treatment indicated', 'Correct.', true],
      ['Mild ROP to observe', 'Plus disease requires treatment.'],
      ['Retinoblastoma', 'Different appearance.'],
    ]],
  },
  model: {
    junior: {
      layers: [['incomplete', 'Retinal vessels hadn’t finished growing', 'Born too early.'], ['oxygen', 'High oxygen first stopped their growth', 'After birth.'], ['signal', 'Then the oxygen-starved retina called for vessels', 'VEGF signal.'], ['wrong', 'Vessels grow abnormally into the eye', 'Can pull the retina.']],
      clues: [['25', 'Born at 25 weeks', 'incomplete', 'Unfinished.'], ['o2', 'Weeks on oxygen', 'oxygen', 'Stopped growth.'], ['ridge', 'Ridge with extra vessels', 'wrong', 'Abnormal growth.'], ['plus', 'Twisty vessels', 'signal', 'Strong signal.'], ['weight', '720 grams', 'incomplete', 'Risk.']],
      wrap: 'Seraphina’s retinal vessels hadn’t finished growing when she was born. Oxygen first stopped their growth, then the oxygen-starved retina sent a strong signal, and vessels started growing abnormally.',
    },
    senior: {
      layers: [['phase1', 'Phase 1: hyperoxia-induced vaso-obliteration', 'VEGF suppressed.'], ['phase2', 'Phase 2: hypoxia-driven neovascularization', 'VEGF surge.'], ['stage', 'Staging by zone, stage and plus', 'Treatment thresholds.'], ['tx', 'Laser or anti-VEGF', 'Prevent detachment.']],
      clues: [['zone', 'Zone II', 'stage', 'Location.'], ['s3', 'Stage 3', 'stage', 'Extraretinal neovascularization.'], ['plusl', 'Plus disease', 'stage', 'Treatment threshold.'], ['ga', '25 weeks, 720 g', 'phase1', 'Risk.'], ['sepsis', 'Prior sepsis', 'phase2', 'Risk factor.']],
      wrap: 'Your model predicts regression with laser photocoagulation or intravitreal anti-VEGF, with close follow-up; long-term risks include nearsightedness and strabismus.',
    },
  },
  ddx: {
    junior: { options: [
      ['rop', 'Retinopathy of prematurity', 'leading', 'Born very early, abnormal retinal vessels.'],
      ['infection', 'Eye infection', 'unlikely', 'Different look.'],
      ['normal', 'Normal immature retina', 'unlikely', 'Extra vessels aren’t normal.'],
    ] },
    senior: { options: [
      ['rop', 'Type 1 ROP', 'leading', 'Classic.'],
      ['fevr', 'Familial exudative vitreoretinopathy', 'possible', 'Term babies, family history.'],
      ['incont', 'Incontinentia pigmenti', 'possible', 'Skin findings, girls.'],
      ['coats', 'Coats disease', 'unlikely', 'Older children.'],
    ] },
  },
  labs: { r: [
    ['Retinal exam', 'Zone II, stage 3 with plus disease, both eyes', '', '—', 'abnormal'],
  ] },
  decision: {
    junior: ['What helps protect Seraphina’s vision?', [
      ['A treatment soon (laser or eye injection) and frequent eye checks', 'Exactly.', true],
      ['Wait until she’s older', 'Damage can happen fast.'],
      ['Glasses now', 'Not the treatment.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Treat within 72 hours with laser photocoagulation or intravitreal anti-VEGF, weekly follow-up exams, long-term ophthalmology for refractive error and strabismus; careful oxygen targeting for other preemies', 'Correct.', true],
      ['Observation only', 'Type 1 requires treatment.'],
      ['More oxygen', 'Doesn’t treat ROP.'],
    ]],
    wrap: 'Seraphina receives anti-VEGF injections. Her abnormal vessels regress over weeks. At age 2, she wears glasses and loves picture books.',
  },
  debrief: {
    science: 'Retinal blood vessels grow outward during the last months of pregnancy. In very premature babies, high oxygen first stops this growth; later, the oxygen-starved retina releases VEGF and vessels grow abnormally into the eye.',
    pearl: 'All very premature or very low birth weight babies need scheduled retinal exams. Plus disease and stage 3 need prompt treatment.',
    uncertainty: 'Long-term effects of anti-VEGF on the developing body are still being studied.',
    human: 'Seraphina’s parents were overwhelmed by NICU news. The ophthalmologist explained each step clearly.',
    closing: 'Too much of a good thing (oxygen) can be harmful.',
  },
  founder: 'Teaching point: angiogenesis, oxygen as a drug. Pairs with Juno (NEC) and BPD, apnea of prematurity.',
});
