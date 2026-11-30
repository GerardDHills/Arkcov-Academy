import { makeCase } from './kit';

// Genetics cases, part A: chromosome conditions and imprinting. Values are illustrative teaching values.

const GM = 'Genetics & Metabolism';

export const DOWN = makeCase({
  code: 'CASE-263', slug: 'down', room: 'newborn-nursery',
  title: 'An Extra Chromosome, a Whole Child', summary: 'Newborn Gianna has low muscle tone, upslanting eyes and a single crease across her palm. Her family wants to know what Down syndrome means for her health and her future.',
  specialty: 'Neonatology and Genetics', system: GM, minutes: [20, 30],
  patient: { name: 'Baby Gianna Romano', age: '1 day', concern: 'Features of Down syndrome noticed at birth', interests: [] },
  art: 'a newborn Italian American baby girl with features of Down syndrome sleeping peacefully on her mother’s chest in a newborn nursery, her father and older brother smiling, a geneticist and nurse nearby, warm hopeful light',
  opening: {
    scene: 'Gianna was born at term. The nurse noted low muscle tone, upslanting eyes, a flat nasal bridge, small ears and a single crease across each palm. Prenatal screening wasn’t done. Her parents are surprised but eager to learn.',
    dialogue: 'What does this mean for her? What should we watch for?',
    narrator: 'An extra copy of chromosome 21 brings predictable health risks to screen for, and a child with her own personality and future.',
    narratorRole: 'Pediatric geneticist',
    speaker: 'Gianna’s mother',
  },
  history: {
    min: 3, speaker: 'Gianna’s parents',
    q: [
      ['Was prenatal screening done?', 'No.', 'Diagnosis at birth.'],
      ['How old is mom?', '38.', 'Risk rises with maternal age, though most babies with Down syndrome are born to younger mothers.'],
      ['Is she feeding well?', 'She’s sleepy and has a weak suck.', 'Low tone.'],
      ['Has she vomited or not passed stool?', 'She stooled normally.', 'GI anomalies: duodenal atresia, Hirschsprung.'],
      ['Any color change with feeds?', 'No.', 'Screen for heart defects.'],
    ],
  },
  exam: {
    text: 'The geneticist examines Gianna.',
    f: [['Tone', 'Low (floppy)', 'abnormal'], ['Face', 'Upslanting eyes, flat nasal bridge, small ears', 'abnormal'], ['Hands', 'Single palmar crease, short fingers', 'note'], ['Heart', 'Soft murmur', 'abnormal'], ['Neck', 'Extra skin at back of neck', 'note']],
    junior: ['What causes Down syndrome?', [
      ['An extra copy of chromosome 21, usually from a random error when the egg forms', 'Right. Not caused by anything the parents did.', true],
      ['An infection in pregnancy', 'No.'],
      ['Something the mother ate', 'No.'],
    ]],
    senior: ['What screening is most urgent in a newborn with trisomy 21?', [
      ['Echocardiogram (about half have heart defects, often AV septal defect), CBC for transient abnormal myelopoiesis, thyroid function, hearing and eye screening, feeding assessment', 'Correct.', true],
      ['Brain MRI', 'Not routine.'],
      ['No screening needed', 'Many conditions are treatable if found.'],
    ]],
  },
  model: {
    junior: {
      layers: [['extra', 'Three copies of chromosome 21', 'Instead of two.'], ['dose', 'Extra gene copies change development', 'Gene dosage.'], ['features', 'Low tone and recognizable features', 'Body.'], ['risks', 'Higher chances of heart, thyroid, gut and blood conditions', 'Screen and treat.']],
      clues: [['karyo', 'Karyotype: 47,XX,+21', 'extra', 'Extra chromosome.'], ['tone', 'Floppy', 'features', 'Low tone.'], ['murmur', 'Murmur', 'risks', 'Heart defect.'], ['crease', 'Single palm crease', 'features', 'Feature.'], ['age', 'Mom 38', 'extra', 'Risk factor.']],
      wrap: 'Gianna has three copies of chromosome 21. The extra genes change development, causing low tone and recognizable features, and raising chances of heart, thyroid, gut and blood conditions that we screen for.',
    },
    senior: {
      layers: [['nondisj', 'Maternal meiotic nondisjunction', 'About 95%.'], ['other', 'Translocation or mosaicism', 'About 5%; recurrence counseling.'], ['avsd', 'Cardiac defects', 'AVSD, VSD.'], ['heme', 'Hematologic', 'TAM, leukemia risk.'], ['life', 'Lifelong care', 'Thyroid, atlantoaxial, sleep apnea, development.']],
      clues: [['k', '47,XX,+21', 'nondisj', 'Free trisomy.'], ['echo', 'AVSD on echo', 'avsd', 'Common.'], ['cbc', 'Mild polycythemia, no blasts', 'heme', 'No TAM.'], ['tsh', 'Normal TSH', 'life', 'Screen yearly.'], ['hear', 'Hearing screen pass', 'life', 'Monitor.']],
      wrap: 'Your model predicts heart surgery in infancy for AVSD, early intervention therapies and lifelong screening per guidelines, with a good quality of life.',
    },
  },
  ddx: {
    junior: { options: [
      ['ds', 'Down syndrome', 'leading', 'Classic features.'],
      ['hypothyroid', 'Low thyroid', 'possible', 'Can cause low tone too.'],
      ['other', 'Another genetic condition', 'possible', 'Karyotype confirms.'],
    ] },
    senior: { options: [
      ['t21', 'Trisomy 21', 'leading', 'Classic.'],
      ['ch', 'Congenital hypothyroidism', 'possible', 'Newborn screen.'],
      ['zellweger', 'Zellweger spectrum', 'unlikely', 'Liver, seizures.'],
      ['mosaic', 'Mosaic trisomy 21', 'possible', 'Karyotype detail.'],
    ] },
  },
  labs: { r: [
    ['Karyotype', '47,XX,+21', '', '46,XX', 'abnormal'],
    ['Echocardiogram', 'Complete atrioventricular septal defect', '', '—', 'abnormal'],
    ['CBC', 'Hematocrit 64%; no blasts', '', '45–65%', 'note'],
    ['Newborn thyroid screen', 'Normal', '', 'normal', 'normal'],
  ] },
  decision: {
    junior: ['What helps Gianna thrive?', [
      ['Heart care, feeding help, early therapy and regular health checks, plus connecting her family with other families', 'Exactly.', true],
      ['Wait until she’s older to start therapy', 'Early support helps.'],
      ['Treat her differently from her brother', 'She’s a full member of her family.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Cardiology follow-up with AVSD repair at 3 to 6 months, feeding support, early intervention (PT, OT, speech), guideline-based screening (thyroid, hearing, vision, CBC, sleep), parent support organizations', 'Correct.', true],
      ['Defer heart repair to childhood', 'Risk of pulmonary hypertension.'],
      ['Routine neck X-rays in infancy', 'Not routinely recommended.'],
    ]],
    wrap: 'Gianna has heart surgery at 4 months and starts early intervention. At her first birthday, she’s sitting, babbling and adored by her brother.',
  },
  debrief: {
    science: 'Most Down syndrome comes from an egg with an extra chromosome 21. Having three copies of its genes changes development in many organs, leading to predictable patterns and health risks.',
    pearl: 'Newborn with trisomy 21: echo, CBC, thyroid, hearing and eye screening, feeding assessment. Use Down syndrome–specific growth charts.',
    uncertainty: 'Adults with Down syndrome now often live into their 60s; Alzheimer disease risk is a major research area.',
    human: 'Gianna’s parents were scared at first. Meeting other families helped them see a full future.',
    closing: 'A diagnosis is information, not a ceiling.',
  },
  founder: 'Teaching point: meiosis and nondisjunction (Junior Unit 4, Senior Unit 1). Future SVG: nondisjunction diagram (original). Pairs with Mirela (duodenal atresia).',
});

export const T18 = makeCase({
  code: 'CASE-264', slug: 't18', room: 'newborn-nursery',
  title: 'Clenched Fists and a Big Decision', summary: 'Baby Noemi was born small with clenched fists, overlapping fingers and a heart defect. She has trisomy 18. Her family must decide what care fits their values.',
  specialty: 'Neonatology and Palliative Care', system: GM, minutes: [20, 30],
  patient: { name: 'Baby Noemi Herrera', age: '2 days', concern: 'Small size, clenched hands and heart defect', interests: [] },
  art: 'a tiny newborn Latina baby girl swaddled in a soft blanket in a quiet newborn nursery room, her small hand gently held by her mother, a neonatologist and palliative care nurse sitting with the family, calm gentle lighting',
  opening: {
    scene: 'Noemi was born at 37 weeks weighing 1.8 kg. She has clenched fists with overlapping fingers, rocker-bottom feet, a small jaw and a heart defect. Prenatal testing suggested trisomy 18, and her parents chose to continue the pregnancy.',
    dialogue: 'We want her to know she’s loved, however long we have.',
    narrator: 'Trisomy 18 is a serious condition. Care plans are shaped by honest information and the family’s values.',
    narratorRole: 'Neonatologist',
    speaker: 'Noemi’s mother',
  },
  history: {
    min: 3, speaker: 'Noemi’s parents',
    q: [
      ['What did prenatal testing show?', 'Trisomy 18 was likely.', 'Confirmed postnatally.'],
      ['What are your hopes for her?', 'Time together, comfort and to take her home.', 'Goals of care.'],
      ['Is she feeding?', 'She struggles to suck.', 'Feeding support.'],
      ['Any breathing pauses?', 'A few.', 'Central apnea is common.'],
      ['Who supports you?', 'Our families and church.', 'Support network.'],
    ],
  },
  exam: {
    text: 'The neonatologist examines Noemi gently.',
    f: [['Weight', '1.8 kg', 'low'], ['Hands', 'Clenched with overlapping fingers', 'abnormal'], ['Feet', 'Rounded soles (rocker-bottom)', 'abnormal'], ['Heart', 'Loud murmur', 'abnormal'], ['Breathing', 'Occasional pauses', 'abnormal']],
    junior: ['What matters most in planning Noemi’s care?', [
      ['Honest information and the family’s values and goals', 'Right. There isn’t one right plan for every family.', true],
      ['Doing every possible procedure no matter what', 'Some families choose that; others don’t. It’s individual.'],
      ['Doctors deciding alone', 'Decisions are shared.'],
    ]],
    senior: ['How do you approach care?', [
      ['Confirm trisomy 18, share honest prognosis (many infants die in the first year, but some live longer), support shared decision-making from comfort-focused to selective interventions, involve palliative care early', 'Correct.', true],
      ['Refuse all interventions automatically', 'Families’ choices deserve individualized discussion.'],
      ['Avoid discussing prognosis', 'Families need honesty.'],
    ]],
  },
  model: {
    junior: {
      layers: [['extra', 'Three copies of chromosome 18', 'Instead of two.'], ['organs', 'Many organs develop differently', 'Heart, brain, hands, feet.'], ['fragile', 'Breathing and feeding are hard', 'High-risk.'], ['care', 'Care plan built around family goals', 'Comfort and time.']],
      clues: [['fists', 'Clenched fists', 'organs', 'Hand differences.'], ['feet', 'Rocker-bottom feet', 'organs', 'Feet.'], ['heart', 'Heart defect', 'organs', 'Heart.'], ['apnea', 'Breathing pauses', 'fragile', 'Brain control.'], ['karyo', '47,XX,+18', 'extra', 'Confirmed.']],
      wrap: 'Noemi has three copies of chromosome 18, so many organs developed differently. Breathing and feeding are hard. Her care plan is built around her family’s goals.',
    },
    senior: {
      layers: [['t18', 'Trisomy 18 (Edwards syndrome)', 'Nondisjunction.'], ['multi', 'Multisystem anomalies', 'Cardiac, CNS, GI, renal.'], ['prog', 'Prognosis', 'High first-year mortality; survivors have profound disability.'], ['spdm', 'Shared decision-making', 'Range of options.']],
      clues: [['k', '47,XX,+18', 't18', 'Confirmed.'], ['vsd', 'Large VSD and PDA', 'multi', 'Cardiac.'], ['apn', 'Central apnea', 'prog', 'Main cause of death.'], ['feed', 'Poor suck', 'multi', 'Needs tube feeds.'], ['goals', 'Family goals: comfort and time at home', 'spdm', 'Guide care.']],
      wrap: 'Your model predicts that a family-centered plan (here, comfort-focused with tube feeding and home hospice support) can provide meaningful time together.',
    },
  },
  ddx: {
    junior: { options: [
      ['t18', 'Trisomy 18', 'leading', 'Clenched fists, heart defect, small.'],
      ['t13', 'Trisomy 13', 'possible', 'Similar severity; other features.'],
      ['other', 'Another syndrome', 'possible', 'Karyotype confirms.'],
    ] },
    senior: { options: [
      ['t18', 'Trisomy 18', 'leading', 'Classic.'],
      ['t13', 'Trisomy 13', 'possible', 'Cleft lip, polydactyly.'],
      ['pena', 'Pena-Shokeir (arthrogryposis)', 'possible', 'Normal karyotype.'],
      ['mosaic', 'Mosaic trisomy 18', 'possible', 'Milder.'],
    ] },
  },
  labs: { r: [
    ['Karyotype', '47,XX,+18', '', '46,XX', 'abnormal'],
    ['Echocardiogram', 'Large VSD and PDA', '', '—', 'abnormal'],
  ] },
  decision: {
    junior: ['How does the team support Noemi’s family?', [
      ['Listening to their goals, keeping her comfortable, helping with feeding and planning for time at home', 'Exactly.', true],
      ['Telling them what to choose', 'They choose with information.'],
      ['Ignoring the diagnosis', 'Honesty helps.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Palliative care consultation, feeding tube if aligned with goals, comfort-focused symptom plan, home hospice, memory-making, spiritual care, bereavement support; revisit goals as things change', 'Correct.', true],
      ['Automatic full surgical repair without discussion', 'Goals first.'],
      ['Discharge without support', 'Needs support.'],
    ]],
    wrap: 'Noemi goes home with a feeding tube and hospice support. Her family spends four months together, with baptism, photos and family gatherings.',
  },
  debrief: {
    science: 'An extra chromosome 18 affects development of the heart, brain, hands, feet and other organs. Breathing control problems and heart defects make the first months fragile.',
    pearl: 'Clenched fists with overlapping fingers, rocker-bottom feet and heart defects: trisomy 18. Involve palliative care early to support family goals.',
    uncertainty: 'Some centers now offer heart surgery for selected infants; outcomes and values are debated.',
    human: 'Noemi’s family measured her life in love, not length.',
    closing: 'Medicine can care, even when it can’t cure.',
  },
  founder: 'Teaching point: chromosome conditions, ethics and palliative care (Senior Unit 1). Sensitive case: teacher guide should prepare students. Pairs with Gianna (T21).',
});

export const T13 = makeCase({
  code: 'CASE-265', slug: 't13', room: 'newborn-nursery', seniorOnly: true,
  title: 'Extra Fingers and a Cleft Lip', summary: 'Newborn Ezekiel has a cleft lip and palate, an extra finger on each hand, small eyes and a scalp defect. His family learned of trisomy 13 only after birth.',
  specialty: 'Neonatology and Genetics', system: GM, minutes: [20, 30],
  patient: { name: 'Baby Ezekiel Brooks', age: '1 day', concern: 'Cleft lip, extra fingers and other differences at birth', interests: [] },
  art: 'a newborn Black baby boy wrapped in a soft blanket in a quiet newborn nursery room held by his father, a neonatologist and genetic counselor sitting with the parents, gentle calm lighting',
  opening: {
    scene: 'Ezekiel was born at term without prenatal care. He has a cleft lip and palate, an extra finger on each hand, small eyes and a small area of missing scalp skin. He has breathing pauses.',
    dialogue: 'We didn’t know anything was different. Is he in pain?',
    narrator: 'Trisomy 13 affects the brain and midline structures. Comfort, honesty and the family’s values guide care.',
    narratorRole: 'Neonatologist',
    speaker: 'Ezekiel’s father',
  },
  history: {
    min: 3, speaker: 'Ezekiel’s parents',
    q: [
      ['Was there prenatal care?', 'No.', 'Unexpected diagnosis.'],
      ['Is he feeding?', 'He can’t latch.', 'Cleft and neurologic.'],
      ['Any seizures?', 'Not that we saw.', 'Common with holoprosencephaly.'],
      ['What questions or worries do you have?', 'Is he hurting? What happens next?', 'Center the family.'],
      ['Any family history of genetic conditions?', 'No.', 'Usually sporadic.'],
    ],
  },
  exam: {
    text: 'The neonatologist examines Ezekiel gently.',
    f: [['Face', 'Cleft lip and palate, small eyes', 'abnormal'], ['Hands', 'Extra finger on each hand', 'abnormal'], ['Scalp', 'Small punched-out area of missing skin', 'abnormal'], ['Heart', 'Murmur', 'abnormal'], ['Breathing', 'Pauses', 'abnormal']],
    junior: ['Why is honest, kind communication so important here?', [
      ['Families need clear facts and support to make choices that fit their values', 'Right.', true],
      ['To make decisions for them', 'Decisions are shared.'],
      ['It isn’t important', 'It’s central.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Trisomy 13 (Patau syndrome): midline defects (cleft, holoprosencephaly), polydactyly, aplasia cutis, microphthalmia, heart defects', 'Correct.', true],
      ['Isolated cleft lip with polydactyly', 'Too many features.'],
      ['Trisomy 18', 'Different pattern.'],
    ]],
  },
  model: {
    junior: {
      layers: [['extra', 'Three copies of chromosome 13', 'Extra genes.'], ['midline', 'The middle of the face and brain form differently', 'Cleft lip, brain.'], ['other', 'Extra fingers, small eyes, scalp defect', 'Many organs.'], ['care', 'Care focuses on comfort and family goals', 'Support.']],
      clues: [['cleft', 'Cleft lip and palate', 'midline', 'Midline.'], ['fingers', 'Extra fingers', 'other', 'Limbs.'], ['scalp', 'Missing scalp skin', 'other', 'Skin.'], ['mri', 'Brain didn’t divide normally', 'midline', 'Holoprosencephaly.'], ['karyo', '47,XY,+13', 'extra', 'Confirmed.']],
      wrap: 'Ezekiel has three copies of chromosome 13. The middle of his face and brain formed differently, and he has extra fingers, small eyes and a scalp defect. His care centers on comfort and his family’s goals.',
    },
    senior: {
      layers: [['t13', 'Trisomy 13', 'Nondisjunction or translocation.'], ['hpe', 'Holoprosencephaly', 'Failed forebrain division.'], ['assoc', 'Associated anomalies', 'Cardiac, renal, aplasia cutis.'], ['prog', 'Prognosis', 'Most die in infancy; survivors have profound disability.']],
      clues: [['k', '47,XY,+13', 't13', 'Free trisomy.'], ['us', 'Alobar holoprosencephaly', 'hpe', 'Severe.'], ['ac', 'Aplasia cutis', 'assoc', 'Classic.'], ['pd', 'Postaxial polydactyly', 'assoc', 'Classic.'], ['apnea', 'Central apnea', 'prog', 'Risk.']],
      wrap: 'Your model predicts that the family’s choice of comfort-focused care, with symptom management and time together, can be honored with palliative care support.',
    },
  },
  ddx: {
    junior: { options: [
      ['t13', 'Trisomy 13', 'leading', 'Cleft, extra fingers, scalp defect.'],
      ['t18', 'Trisomy 18', 'possible', 'Different pattern.'],
      ['isolated', 'Separate small differences', 'unlikely', 'Too many together.'],
    ] },
    senior: { options: [
      ['t13', 'Trisomy 13', 'leading', 'Classic.'],
      ['meckel', 'Meckel-Gruber syndrome', 'possible', 'Encephalocele, cystic kidneys.'],
      ['smith', 'Smith-Lemli-Opitz', 'possible', 'Low cholesterol, polydactyly.'],
      ['t18', 'Trisomy 18', 'unlikely', 'Different features.'],
    ] },
  },
  labs: { r: [
    ['Karyotype', '47,XY,+13', '', '46,XY', 'abnormal'],
    ['Head ultrasound', 'Alobar holoprosencephaly', '', '—', 'abnormal'],
    ['Echocardiogram', 'VSD', '', '—', 'abnormal'],
  ] },
  decision: {
    junior: ['What does good care look like for Ezekiel?', [
      ['Comfort, feeding support, time with family and honest updates', 'Exactly.', true],
      ['Hide information from the family', 'Never.'],
      ['Many surgeries without discussion', 'Goals first.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Palliative care involvement, family meeting on goals, comfort measures, gentle feeding (tube if desired), seizure and pain management, spiritual and bereavement support, genetic counseling about recurrence', 'Correct.', true],
      ['Cleft repair immediately', 'Not a priority now.'],
      ['Withdraw care without family input', 'Never.'],
    ]],
    wrap: 'Ezekiel’s parents hold him, give him a name ceremony and take him home with hospice. He dies peacefully at three weeks, surrounded by family.',
  },
  debrief: {
    science: 'An extra chromosome 13 disrupts development of the brain and face midline, along with the heart, kidneys and limbs.',
    pearl: 'Cleft lip and palate, polydactyly, scalp defects and small eyes together: trisomy 13. Involve palliative care early.',
    uncertainty: 'Some children live years; care decisions vary across families and centers.',
    human: 'Ezekiel’s parents asked if he was in pain. The team made comfort the first promise.',
    closing: 'Comfort is a form of care.',
  },
  founder: 'Sensitive case for Senior students. Teaching point: midline development, ethics, grief. Pairs with Noemi (T18).',
});

export const PRADER_WILLI = makeCase({
  code: 'CASE-266', slug: 'prader-willi', room: 'genetics-metabolism-clinic',
  title: 'Floppy Baby, Hungry Child', summary: 'As a baby, Lorcan was floppy and couldn’t feed. Now he’s four and always hungry, sneaking food at night. The same missing gene region explains both.',
  specialty: 'Pediatric Genetics and Endocrinology', system: GM, minutes: [20, 25],
  patient: { name: 'Lorcan Whitaker', age: 4, concern: 'Constant hunger and fast weight gain after floppy infancy', interests: ['Puzzles', 'Fire trucks'] },
  art: 'a 4-year-old white boy with almond-shaped eyes doing a puzzle in a genetics clinic, a locked pantry illustration on a family planning sheet, a geneticist and dietitian talking with his parents',
  opening: {
    scene: 'Lorcan was very floppy as a newborn and needed a feeding tube for two months. Around age 3, he became constantly hungry, sneaking food and having tantrums when meals end. He’s gained weight quickly and is shorter than peers.',
    dialogue: 'First he couldn’t eat, now he can’t stop.',
    narrator: 'Two opposite feeding problems at different ages can come from one genetic change in the brain’s hunger center.',
    narratorRole: 'Pediatric geneticist',
    speaker: 'Lorcan’s mother',
  },
  history: {
    min: 3, speaker: 'Lorcan’s mother',
    q: [
      ['How was he as a baby?', 'Very floppy; he needed a feeding tube.', 'Neonatal hypotonia and poor suck.'],
      ['When did the hunger start?', 'Around 3.', 'Hyperphagia phase.'],
      ['Does he ever seem full?', 'Never.', 'Lack of satiety.'],
      ['How is his development?', 'Speech is a bit behind.', 'Developmental delay.'],
      ['Any breathing problems at night?', 'He snores.', 'Sleep apnea.'],
    ],
  },
  exam: {
    text: 'The geneticist examines Lorcan.',
    f: [['Weight', 'Above 97th percentile', 'high'], ['Height', '10th percentile', 'low'], ['Eyes', 'Almond-shaped', 'note'], ['Hands and feet', 'Small', 'note'], ['Genitals', 'Small, undescended testes repaired', 'note']],
    junior: ['Why did Lorcan’s feeding change so much?', [
      ['The brain’s hunger and fullness control works differently, changing with age', 'Right. It’s biology, not willpower.', true],
      ['He’s spoiled', 'No.'],
      ['He learned bad habits', 'It’s a brain signal problem.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Prader-Willi syndrome: neonatal hypotonia and poor feeding, then hyperphagia, short stature, hypogonadism; due to missing paternal 15q11-q13 expression', 'Correct.', true],
      ['Simple obesity', 'Doesn’t explain infancy and short stature.'],
      ['Angelman syndrome', 'Maternal deletion; seizures, happy demeanor.'],
    ]],
  },
  model: {
    junior: {
      layers: [['region', 'A region on chromosome 15 from dad is missing', 'Or not working.'], ['imprint', 'Only dad’s copy works there', 'Imprinting.'], ['hypothal', 'The brain’s hunger center is affected', 'Hypothalamus.'], ['effects', 'Floppy baby, then constant hunger, short height', 'Changes with age.']],
      clues: [['floppy', 'Floppy newborn', 'hypothal', 'Tone.'], ['hungry', 'Never full', 'hypothal', 'Hunger center.'], ['short', 'Short stature', 'hypothal', 'Growth hormone.'], ['methyl', 'Abnormal methylation test', 'imprint', 'Confirms.'], ['dad', 'Paternal deletion', 'region', 'Cause.']],
      wrap: 'Lorcan is missing a working copy of a region on chromosome 15 from his dad. Only dad’s copy works there, so his brain’s hunger center is affected, causing floppiness as a baby and constant hunger now.',
    },
    senior: {
      layers: [['pat', 'Loss of paternal 15q11-q13 expression', 'Deletion, maternal UPD, imprinting defect.'], ['snord', 'SNORD116 cluster', 'Key genes.'], ['hyp', 'Hypothalamic dysfunction', 'Hyperphagia, GH deficiency, hypogonadism.'], ['risks', 'Risks', 'Obesity, sleep apnea, choking, gastric rupture, high pain tolerance.']],
      clues: [['meth', 'Abnormal DNA methylation', 'pat', 'Diagnostic test.'], ['del', 'Paternal deletion on FISH', 'pat', 'Subtype.'], ['gh', 'Low IGF-1', 'hyp', 'GH deficiency.'], ['osa', 'Snoring', 'risks', 'Sleep study.'], ['hypog', 'Cryptorchidism', 'hyp', 'Hypogonadism.']],
      wrap: 'Your model predicts better body composition and development with growth hormone, strict food security at home, and behavioral support.',
    },
  },
  ddx: {
    junior: { options: [
      ['pws', 'Prader-Willi syndrome', 'leading', 'Floppy baby, now always hungry.'],
      ['obesity', 'Regular childhood obesity', 'unlikely', 'Doesn’t explain baby floppiness or short height.'],
      ['thyroid', 'Low thyroid', 'possible', 'Can cause weight gain.'],
    ] },
    senior: { options: [
      ['pws', 'Prader-Willi syndrome', 'leading', 'Classic.'],
      ['mc4r', 'MC4R obesity', 'possible', 'Tall, early obesity.'],
      ['hypothyroid', 'Hypothyroidism', 'possible', 'TSH.'],
      ['fragx', 'Fragile X (PWS-like)', 'possible', 'Testing.'],
    ] },
  },
  labs: { r: [
    ['DNA methylation (15q11-q13)', 'Only maternal pattern present', '', 'both', 'abnormal'],
    ['FISH', 'Paternal deletion', '', '—', 'abnormal'],
    ['IGF-1', 'Low', '', 'normal', 'low'],
    ['TSH', 'Normal', '', 'normal', 'normal'],
  ] },
  decision: {
    junior: ['What helps Lorcan?', [
      ['A structured meal routine, locked food at home, growth hormone, exercise and family support', 'Exactly. Food security helps everyone relax.', true],
      ['Let him eat as much as he wants', 'Hunger doesn’t turn off; that’s dangerous.'],
      ['Blame him for sneaking food', 'It isn’t a willpower issue.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Growth hormone (after sleep study), environmental food security (locks, routine), dietitian, daily activity, behavioral support, monitor for scoliosis, sleep apnea and endocrine issues', 'Correct.', true],
      ['Bariatric surgery', 'Not recommended in children with PWS.'],
      ['Appetite stimulants', 'Opposite of needed.'],
    ]],
    wrap: 'Lorcan starts growth hormone and his family locks the pantry with a visual meal schedule. His weight stabilizes and his tantrums ease when food is predictable.',
  },
  debrief: {
    science: 'For some genes, only the copy from one parent is active (imprinting). In Prader-Willi syndrome, genes on chromosome 15 that only work from dad’s copy are missing or silent, affecting the brain’s hunger, growth and hormone control.',
    pearl: 'Floppy newborn with poor suck who later develops insatiable hunger: Prader-Willi. Test DNA methylation first.',
    uncertainty: 'New medicines to reduce hunger are being studied.',
    human: 'Lorcan’s parents felt judged for his weight. Explaining the biology changed how others treated them.',
    closing: 'Hunger can be a symptom.',
  },
  founder: 'Teaching point: genomic imprinting (Senior Unit 5). Future SVG: imprinting diagram for Prader-Willi vs Angelman (original). Pairs with next case.',
});

export const ANGELMAN = makeCase({
  code: 'CASE-267', slug: 'angelman', room: 'genetics-metabolism-clinic',
  title: 'The Happy Child Who Doesn’t Talk', summary: 'Three-year-old Cleo laughs often, flaps her hands, walks unsteadily and has no words. She’s had seizures. The same chromosome 15 region as Prader-Willi, but from mom.',
  specialty: 'Pediatric Genetics and Neurology', system: GM, minutes: [20, 25],
  patient: { name: 'Cleo Marchetti', age: 3, concern: 'No words, unsteady walking and seizures', interests: ['Water play', 'Music'] },
  art: 'a joyful 3-year-old Italian American girl laughing and splashing at a water table in a genetics clinic, arms raised, her mother smiling, a neurologist reviewing an EEG tracing on a tablet',
  opening: {
    scene: 'Cleo laughs often and loves water. She has no words, walks with a stiff, wide gait with arms raised and has had several seizures. She sleeps poorly. Her head size has fallen below average.',
    dialogue: 'She’s so happy, but she can’t tell us anything.',
    narrator: 'Prader-Willi and Angelman syndromes involve the same chromosome region; which parent’s copy is missing changes everything.',
    narratorRole: 'Pediatric geneticist',
    speaker: 'Cleo’s mother',
  },
  history: {
    min: 3, speaker: 'Cleo’s mother',
    q: [
      ['How does she communicate?', 'Gestures and laughter; no words.', 'Severe speech impairment.'],
      ['When did seizures start?', 'Around age 2.', 'Typical.'],
      ['How does she sleep?', 'Poorly; wakes often.', 'Common.'],
      ['Does she love water?', 'She’s fascinated by it.', 'Characteristic.'],
      ['Has her head growth slowed?', 'Yes.', 'Acquired microcephaly.'],
    ],
  },
  exam: {
    text: 'The geneticist examines Cleo.',
    f: [['Head size', 'Below 3rd percentile', 'low'], ['Gait', 'Wide-based, jerky, arms up', 'abnormal'], ['Behavior', 'Frequent laughter, hand flapping', 'note'], ['Speech', 'No words', 'abnormal'], ['Tongue', 'Often protrudes', 'note']],
    junior: ['How can Angelman and Prader-Willi involve the same chromosome region?', [
      ['Prader-Willi loses dad’s working copy; Angelman loses mom’s working copy of a different gene there', 'Right. Imprinting.', true],
      ['They are the same condition', 'They differ.'],
      ['It’s random', 'It depends on the parent of origin.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Angelman syndrome (loss of maternal UBE3A expression): severe speech impairment, ataxic gait, happy demeanor, seizures, acquired microcephaly', 'Correct.', true],
      ['Rett syndrome', 'Regression after normal development, hand-wringing.'],
      ['Autism alone', 'Doesn’t explain seizures, gait and microcephaly pattern.'],
    ]],
  },
  model: {
    junior: {
      layers: [['ube3a', 'UBE3A gene works only from mom’s copy in neurons', 'Imprinted.'], ['missing', 'Cleo’s maternal copy is missing', 'Deletion.'], ['neurons', 'Brain cells can’t clear certain proteins', 'Development affected.'], ['signs', 'No words, unsteady walk, seizures, happy demeanor', 'Pattern.']],
      clues: [['laugh', 'Frequent laughter', 'signs', 'Feature.'], ['words', 'No words', 'neurons', 'Speech.'], ['gait', 'Unsteady walk', 'neurons', 'Movement.'], ['eeg', 'Abnormal EEG', 'neurons', 'Seizures.'], ['meth', 'Only paternal pattern', 'missing', 'Confirms.']],
      wrap: 'In brain cells, the UBE3A gene only works from mom’s copy. Cleo’s maternal copy is missing, so her neurons develop differently, causing no words, unsteady walking, seizures and frequent laughter.',
    },
    senior: {
      layers: [['mat', 'Loss of maternal UBE3A expression', 'Deletion, paternal UPD, imprinting defect, UBE3A variant.'], ['neuro', 'Neuronal UBE3A requirement', 'Paternal copy silenced in neurons.'], ['seiz', 'Epilepsy', 'Characteristic EEG.'], ['therapies', 'Emerging therapies', 'Antisense oligos to unsilence paternal copy.']],
      clues: [['methl', 'Abnormal methylation', 'mat', 'Diagnosis.'], ['del', 'Maternal deletion', 'mat', 'Subtype.'], ['eegl', 'High-amplitude delta pattern', 'seiz', 'Classic EEG.'], ['ataxia', 'Ataxia', 'neuro', 'Motor.'], ['mc', 'Acquired microcephaly', 'neuro', 'Growth.']],
      wrap: 'Your model predicts seizure control with anti-seizure medicines, benefit from communication devices and therapy, and possible future gene-targeted treatments.',
    },
  },
  ddx: {
    junior: { options: [
      ['as', 'Angelman syndrome', 'leading', 'Happy, no words, unsteady, seizures.'],
      ['rett', 'Rett syndrome', 'possible', 'Loses skills after normal start.'],
      ['autism', 'Autism', 'possible', 'Doesn’t explain seizures and walk.'],
    ] },
    senior: { options: [
      ['as', 'Angelman syndrome', 'leading', 'Classic.'],
      ['rett', 'Rett syndrome', 'possible', 'MECP2.'],
      ['pitt', 'Pitt-Hopkins syndrome', 'possible', 'Breathing irregularities.'],
      ['cp', 'Ataxic cerebral palsy', 'unlikely', 'Doesn’t explain whole picture.'],
    ] },
  },
  labs: { r: [
    ['DNA methylation (15q11-q13)', 'Only paternal pattern present', '', 'both', 'abnormal'],
    ['FISH', 'Maternal deletion', '', '—', 'abnormal'],
    ['EEG', 'High-amplitude slow waves', '', '—', 'abnormal'],
  ] },
  decision: {
    junior: ['What helps Cleo communicate and stay safe?', [
      ['Seizure medicine, a picture-based communication device, therapies and good sleep routines', 'Exactly.', true],
      ['Wait for words to come on their own', 'Communication supports help now.'],
      ['Limit social time', 'She loves people.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Anti-seizure medicines (avoid those that worsen myoclonus), AAC devices, PT, OT and speech therapy, sleep management, water safety plan, genetic counseling on recurrence by subtype, clinical trial information', 'Correct.', true],
      ['Growth hormone', 'For Prader-Willi, not Angelman.'],
      ['No seizure treatment', 'Seizures need control.'],
    ]],
    wrap: 'Cleo’s seizures are controlled, and she uses a picture tablet to ask for “water” and “music.” Her family joins a clinical trial registry.',
  },
  debrief: {
    science: 'In neurons, only the maternal copy of UBE3A is active; the paternal copy is silenced. When the maternal copy is lost, neurons lack UBE3A, affecting speech, movement and seizure control.',
    pearl: 'Severe speech delay, ataxic gait, happy demeanor and seizures: Angelman. Same region as Prader-Willi; the parent of origin decides which syndrome.',
    uncertainty: 'Treatments that wake up the silenced paternal copy are in trials.',
    human: 'Cleo’s laughter fills every room. Her family wants people to see her joy and her needs.',
    closing: 'Which parent a gene comes from can matter.',
  },
  founder: 'Teaching point: genomic imprinting, parent of origin. Pairs with Lorcan (Prader-Willi) and Hazel (Rett, CASE-151).',
});
