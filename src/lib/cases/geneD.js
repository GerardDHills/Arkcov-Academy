import { makeCase } from './kit';

// Metabolism cases, part D: sugars, glycogen and lysosomes. Values are illustrative teaching values.

const GM = 'Genetics & Metabolism';

export const HFI = makeCase({
  code: 'CASE-278', slug: 'hfi', room: 'genetics-metabolism-clinic',
  title: 'Sick After Fruit', summary: 'Since starting fruit purees, eight-month-old Matthias vomits, sweats and gets sleepy after meals. He now refuses anything sweet. His liver is getting bigger.',
  specialty: 'Pediatric Metabolism', system: GM, minutes: [15, 20],
  patient: { name: 'Matthias Berger', age: '8 months', concern: 'Vomiting and sleepiness after fruit', interests: ['Peekaboo', 'Bath toys'] },
  art: 'an 8-month-old Swiss American baby boy in a high chair in a genetics clinic turning his head away from a spoon of fruit puree, a metabolic specialist and his mother looking at a food diary with fruits crossed out',
  opening: {
    scene: 'Matthias was well on breast milk. At 6 months, he started apple and pear purees. Since then, he vomits, sweats and becomes pale and sleepy soon after these meals. He now turns his head away from sweet foods. His liver is enlarged.',
    dialogue: 'He used to love food. Now he refuses anything sweet.',
    narrator: 'Symptoms that start when a new food is introduced point to an inherited intolerance of that food’s sugar.',
    narratorRole: 'Metabolic specialist',
    speaker: 'Matthias’s mother',
  },
  history: {
    min: 3, speaker: 'Matthias’s mother',
    q: [
      ['When did symptoms start?', 'After starting fruit purees.', 'Fructose exposure.'],
      ['Which foods?', 'Apples, pears, also table sugar.', 'Fructose and sucrose.'],
      ['What happens after eating?', 'Vomiting, sweating, sleepy.', 'Hypoglycemia.'],
      ['Does he avoid sweets now?', 'Strongly.', 'Self-protective aversion.'],
      ['Any family history?', 'My uncle never ate fruit or candy.', 'Recessive; adults often self-select.'],
    ],
  },
  exam: {
    text: 'The metabolic specialist examines Matthias.',
    f: [['Liver', 'Enlarged', 'abnormal'], ['Growth', 'Slowed', 'low'], ['Teeth', 'No cavities', 'note'], ['Skin', 'Mildly yellow', 'abnormal']],
    junior: ['Why might his uncle never have eaten fruit?', [
      ['He may have had the same condition and learned to avoid fruit because it made him sick', 'Right.', true],
      ['He didn’t like the taste', 'Possibly, but it’s a clue.'],
      ['Fruit is unhealthy', 'Not true.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Hereditary fructose intolerance (aldolase B deficiency) presenting at fructose introduction with hypoglycemia, vomiting and liver injury', 'Correct.', true],
      ['Fructose malabsorption', 'GI symptoms only, no hypoglycemia or liver disease.'],
      ['Galactosemia', 'Presents earlier with milk.'],
    ]],
  },
  model: {
    junior: {
      layers: [['fructose', 'Fruit and sugar contain fructose', 'New foods.'], ['enzyme', 'His aldolase B enzyme is missing', 'Inherited.'], ['trap', 'Fructose gets trapped in liver cells', 'Locks up phosphate.'], ['sugar', 'Blood sugar drops; liver is damaged', 'Sick after meals.']],
      clues: [['fruit', 'Sick after fruit', 'fructose', 'Trigger.'], ['sweat', 'Sweaty and sleepy', 'sugar', 'Low sugar.'], ['liver', 'Big liver', 'trap', 'Liver damage.'], ['avoid', 'Refuses sweets', 'enzyme', 'Self-protection.'], ['uncle', 'Uncle avoided fruit', 'enzyme', 'Family.']],
      wrap: 'Fruit and table sugar contain fructose, and Matthias lacks the enzyme to process it. Fructose gets trapped in his liver cells, which drops his blood sugar and damages his liver.',
    },
    senior: {
      layers: [['aldob', 'Aldolase B deficiency', 'ALDOB, recessive.'], ['f1p', 'Fructose-1-phosphate accumulation', 'Phosphate trapping, ATP depletion.'], ['gng', 'Inhibited gluconeogenesis and glycogenolysis', 'Hypoglycemia.'], ['renal', 'Proximal tubulopathy', 'Fanconi-like.']],
      clues: [['glu', 'Glucose 38 after fruit', 'gng', 'Hypoglycemia.'], ['phos', 'Low phosphate', 'f1p', 'Trapped.'], ['ua', 'High uric acid', 'f1p', 'ATP breakdown.'], ['gene', 'ALDOB variants', 'aldob', 'Diagnosis.'], ['lft', 'High liver enzymes', 'f1p', 'Hepatotoxicity.']],
      wrap: 'Your model predicts full recovery of the liver with strict avoidance of fructose, sucrose and sorbitol, including in medicines.',
    },
  },
  ddx: {
    junior: { options: [
      ['hfi', 'Can’t process fruit sugar (hereditary fructose intolerance)', 'leading', 'Sick after fruit, big liver, uncle avoided fruit.'],
      ['allergy', 'Food allergy', 'possible', 'Would cause hives, not low sugar.'],
      ['virus', 'Stomach bug', 'unlikely', 'Happens with each fruit meal.'],
    ] },
    senior: { options: [
      ['hfi', 'Hereditary fructose intolerance', 'leading', 'Classic.'],
      ['fm', 'Fructose malabsorption', 'unlikely', 'No hypoglycemia.'],
      ['gsd1', 'Glycogen storage disease type I', 'possible', 'Fasting hypoglycemia.'],
      ['tyros', 'Tyrosinemia', 'possible', 'Succinylacetone.'],
    ] },
  },
  labs: { r: [
    ['Glucose (after fruit)', '38', 'mg/dL', '70–110', 'low'],
    ['Phosphate', 'Low', '', 'normal', 'low'],
    ['ALT and AST', 'High', '', 'normal', 'high'],
    ['ALDOB gene', 'Two pathogenic variants', '', '—', 'abnormal'],
  ] },
  decision: {
    junior: ['What helps Matthias?', [
      ['Avoid fruit, table sugar and sorbitol, including in medicines, and read labels carefully', 'Exactly.', true],
      ['Eat a little fruit to build tolerance', 'Doesn’t work for this condition.'],
      ['Stop breast milk', 'Breast milk has lactose, which is fine.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Strict fructose, sucrose and sorbitol elimination, dietitian support, check medicines and IV fluids (avoid fructose or sorbitol), vitamin C supplementation, medical alert, monitor liver and growth', 'Correct.', true],
      ['Oral fructose challenge test', 'Dangerous.'],
      ['Liver transplant', 'Not needed.'],
    ]],
    wrap: 'Matthias’s liver returns to normal size within months on a fructose-free diet. He has excellent teeth.',
  },
  debrief: {
    science: 'Aldolase B is needed to break down fructose in the liver. Without it, a fructose byproduct builds up, trapping phosphate and blocking the liver from releasing sugar, causing low blood sugar and liver damage.',
    pearl: 'Symptoms that start with fruit or sugar introduction, with aversion to sweets: think hereditary fructose intolerance. Remember sorbitol and sucrose in medicines.',
    uncertainty: 'How strictly small amounts must be avoided long-term is debated.',
    human: 'Matthias’s family learned to read every label. His uncle finally learned his own diagnosis.',
    closing: 'Children sometimes protect themselves before we understand why.',
  },
  founder: 'Teaching point: carbohydrate pathways (Senior Unit 4). Pairs with Ottoline (galactosemia) and Kwesi (lactose).',
});

export const VON_GIERKE = makeCase({
  code: 'CASE-279', slug: 'von-gierke', room: 'genetics-metabolism-clinic',
  title: 'Doll Face and a Huge Liver', summary: 'Five-month-old Itzel has a round “doll-like” face, a very large liver and has low blood sugar if she goes more than 3 hours without feeding.',
  specialty: 'Pediatric Metabolism', system: GM, minutes: [20, 25],
  patient: { name: 'Baby Itzel Villanueva', age: '5 months', concern: 'Big belly, low sugar between feeds', interests: [] },
  art: 'a 5-month-old Mexican American baby girl with round full cheeks and a protuberant belly lying on a mat in a genetics clinic, a metabolic specialist measuring her liver edge, a glucose meter and cornstarch container on the table',
  opening: {
    scene: 'Itzel feeds every 2 to 3 hours. If a feed is late, she becomes sweaty and irritable, and once had a seizure. Her belly is large and her cheeks are very round. She breathes fast at times.',
    dialogue: 'If she sleeps longer than 3 hours, she wakes up shaky.',
    narrator: 'A baby who can’t fast even a few hours and has a huge liver may be unable to release stored sugar.',
    narratorRole: 'Metabolic specialist',
    speaker: 'Itzel’s mother',
  },
  history: {
    min: 3, speaker: 'Itzel’s mother',
    q: [
      ['How long can she go between feeds?', 'About 3 hours.', 'Very short fasting tolerance.'],
      ['Any seizures?', 'Once, when a feed was late.', 'Hypoglycemia.'],
      ['Any nosebleeds?', 'A few.', 'Platelet dysfunction.'],
      ['Any family history?', 'No.', 'Recessive.'],
      ['Is she growing?', 'She’s short but chubby.', 'Typical.'],
    ],
  },
  exam: {
    text: 'The specialist examines Itzel.',
    f: [['Liver', 'Very large, extending to pelvis', 'abnormal'], ['Face', 'Round “doll-like” cheeks', 'note'], ['Breathing', 'Fast and deep at times', 'abnormal'], ['Spleen', 'Not enlarged', 'normal'], ['Height', 'Short for age', 'low']],
    junior: ['Why is her liver so big?', [
      ['It’s packed with stored sugar (glycogen) it can’t release', 'Right.', true],
      ['It’s infected', 'No.'],
      ['She eats too much', 'Not the cause.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Glycogen storage disease type Ia (glucose-6-phosphatase deficiency): fasting hypoglycemia, lactic acidosis, hyperuricemia, hypertriglyceridemia, hepatomegaly', 'Correct.', true],
      ['Hyperinsulinism', 'Lactate and liver size argue against.'],
      ['GSD type III', 'Milder, with muscle involvement, normal lactate.'],
    ]],
  },
  model: {
    junior: {
      layers: [['store', 'The liver stores sugar as glycogen', 'For fasting.'], ['enzyme', 'Her final releasing enzyme is missing', 'G6Pase.'], ['stuck', 'Sugar stays stuck in the liver', 'Big liver.'], ['low', 'Blood sugar drops quickly between feeds', 'Shaky, seizures.']],
      clues: [['three', 'Can’t go past 3 hours', 'low', 'No release.'], ['liver', 'Huge liver', 'stuck', 'Glycogen stored.'], ['lactate', 'High lactic acid', 'stuck', 'Shunted pathways.'], ['face', 'Round cheeks', 'stuck', 'Fat deposits.'], ['seizure', 'Seizure with late feed', 'low', 'Hypoglycemia.']],
      wrap: 'Itzel’s liver stores sugar as glycogen but lacks the enzyme to release it. Sugar stays stuck, so her liver is huge and her blood sugar drops quickly between feeds.',
    },
    senior: {
      layers: [['g6pc', 'G6PC deficiency', 'GSD Ia.'], ['shunt', 'G6P shunts to glycolysis and lipogenesis', 'Lactate, triglycerides, urate.'], ['plt', 'Platelet dysfunction', 'Bleeding.'], ['long', 'Long-term risks', 'Hepatic adenomas, kidney disease.']],
      clues: [['glu', 'Glucose 35 at 3 hours', 'g6pc', 'Short fasting.'], ['lac', 'Lactate 6', 'shunt', 'High.'], ['tg', 'Triglycerides 900', 'shunt', 'High.'], ['ua', 'Uric acid high', 'shunt', 'High.'], ['gene', 'G6PC variants', 'g6pc', 'Diagnostic.']],
      wrap: 'Your model predicts normalized labs with frequent daytime feeds, overnight continuous feeds or uncooked cornstarch, and lifelong monitoring for liver adenomas and kidney disease.',
    },
  },
  ddx: {
    junior: { options: [
      ['gsd', 'Glycogen storage disease', 'leading', 'Huge liver, low sugar between feeds.'],
      ['hi', 'Too much insulin', 'possible', 'Liver wouldn’t be this big.'],
      ['liver', 'Liver infection', 'unlikely', 'Doesn’t explain the pattern.'],
    ] },
    senior: { options: [
      ['gsd1a', 'GSD Ia', 'leading', 'Classic.'],
      ['gsd1b', 'GSD Ib', 'possible', 'Plus neutropenia.'],
      ['gsd3', 'GSD III', 'possible', 'Muscle involvement, normal lactate.'],
      ['hi', 'Hyperinsulinism', 'unlikely', 'Insulin suppressed.'],
      ['fbp', 'Fructose-1,6-bisphosphatase deficiency', 'possible', 'Smaller liver.'],
    ] },
  },
  labs: { r: [
    ['Glucose (3-hour fast)', '35', 'mg/dL', '>70', 'low'],
    ['Lactate', '6.0', 'mmol/L', '<2', 'high'],
    ['Triglycerides', '900', 'mg/dL', '<150', 'high'],
    ['Uric acid', '9.5', 'mg/dL', '<5.5', 'high'],
    ['Neutrophils', 'Normal', '', 'normal', 'normal'],
    ['G6PC gene', 'Two pathogenic variants', '', '—', 'abnormal'],
  ] },
  decision: {
    junior: ['What helps Itzel?', [
      ['Frequent feeds by day, an overnight tube feed or slow-release cornstarch, and avoiding long fasts', 'Exactly.', true],
      ['Let her sleep through the night without feeding', 'Dangerous.'],
      ['High-sugar juice only', 'Not the right approach.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Frequent feeds with restriction of fructose, galactose and sucrose, continuous overnight feeds and later uncooked cornstarch, sick-day dextrose plan, monitor lactate, lipids, urate, kidneys; ultrasound surveillance for adenomas; consider newer modified starch', 'Correct.', true],
      ['High-protein, low-carb diet', 'Not appropriate.'],
      ['Liver transplant first-line', 'For complications.'],
    ]],
    wrap: 'Itzel starts overnight feeds and later cornstarch. Her liver shrinks, her labs improve and she grows.',
  },
  debrief: {
    science: 'The liver stores sugar as glycogen and releases glucose during fasting. G6Pase is the last step. Without it, glucose can’t leave the liver, so blood sugar falls and excess sugar is turned into lactate, fat and uric acid.',
    pearl: 'Fasting hypoglycemia with a very large liver, high lactate, triglycerides and uric acid: GSD type I. Doll-like face is a clue.',
    uncertainty: 'Gene therapy for GSD Ia is in trials.',
    human: 'Itzel’s parents were exhausted from night feeds. A pump made nights manageable.',
    closing: 'Storage is only useful if you can access it.',
  },
  founder: 'Teaching point: glycogen metabolism, fasting physiology (Senior Unit 4). Pairs with Jonah-Lee (MCAD) and Pompe.',
});

export const POMPE = makeCase({
  code: 'CASE-280', slug: 'pompe', room: 'genetics-metabolism-clinic', emergency: true,
  title: 'Floppy With a Huge Heart', summary: 'Three-month-old Bjorn is very floppy, feeds poorly and his chest X-ray shows a massive heart. His tongue is large. Glycogen is building up in his muscles.',
  specialty: 'Pediatric Metabolism and Cardiology', system: GM, minutes: [20, 25],
  patient: { name: 'Baby Bjorn Lindgren-Diaz', age: '3 months', concern: 'Floppy, poor feeding, huge heart', interests: [] },
  art: 'a 3-month-old baby boy of Swedish and Mexican heritage lying floppy in a genetics clinic exam cradle with a large tongue, a chest X-ray showing a very large heart on screen, a cardiologist and metabolic specialist with his parents',
  opening: {
    scene: 'Bjorn was always a bit floppy and is now struggling to feed and breathe. He can’t hold his head up. His tongue looks large. His chest X-ray shows a very large heart.',
    dialogue: 'He feels like a rag doll.',
    narrator: 'A floppy baby with a huge heart and big tongue points to a storage disease of muscle, which now has a treatment.',
    narratorRole: 'Metabolic specialist',
    speaker: 'Bjorn’s father',
  },
  history: {
    min: 3, speaker: 'Bjorn’s father',
    q: [
      ['How is his feeding?', 'Slow, he tires.', 'Weakness and heart failure.'],
      ['Can he hold his head up?', 'No.', 'Hypotonia.'],
      ['Any breathing problems?', 'He breathes fast.', 'Heart failure and weak muscles.'],
      ['Was his newborn screen normal?', 'Our state doesn’t screen for Pompe yet.', 'Screening varies.'],
      ['Any family history?', 'No.', 'Recessive.'],
    ],
  },
  exam: {
    text: 'The team examines Bjorn.',
    f: [['Tone', 'Very floppy', 'abnormal'], ['Reflexes', 'Absent', 'abnormal'], ['Tongue', 'Large', 'abnormal'], ['Heart', 'Murmur, fast rate', 'abnormal'], ['Liver', 'Mildly enlarged', 'note']],
    junior: ['Why would a big tongue and a big heart happen together?', [
      ['Both are muscles filling up with stored glycogen', 'Right.', true],
      ['Coincidence', 'They’re linked.'],
      ['From too much milk', 'No.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Infantile-onset Pompe disease (GAA deficiency, GSD II): hypertrophic cardiomyopathy, hypotonia, macroglossia, high CK; urgent enzyme replacement', 'Correct.', true],
      ['SMA type 1', 'No cardiomyopathy or macroglossia.'],
      ['Congenital hypothyroidism', 'Not cardiomyopathy.'],
    ]],
  },
  model: {
    junior: {
      layers: [['lysosome', 'Lysosomes are cell recycling centers', 'Break down glycogen.'], ['enzyme', 'Bjorn’s acid maltase enzyme is missing', 'GAA.'], ['fill', 'Glycogen fills muscle cells', 'Heart, tongue, skeletal muscle.'], ['weak', 'Muscles become weak; heart thickens', 'Floppy, heart failure.']],
      clues: [['heart', 'Huge heart', 'fill', 'Heart muscle full.'], ['tongue', 'Big tongue', 'fill', 'Tongue muscle full.'], ['floppy', 'Floppy', 'weak', 'Skeletal muscle.'], ['ck', 'High CK', 'weak', 'Muscle damage.'], ['gaa', 'Low GAA enzyme', 'enzyme', 'Confirms.']],
      wrap: 'Bjorn’s cell recycling centers lack an enzyme to break down glycogen, so glycogen fills his muscle cells, including his heart and tongue. His muscles are weak and his heart is thickened.',
    },
    senior: {
      layers: [['gaa', 'Acid alpha-glucosidase deficiency', 'Lysosomal glycogen storage.'], ['hcm', 'Hypertrophic cardiomyopathy', 'Short PR, giant QRS.'], ['crim', 'CRIM status', 'Predicts immune response to ERT.'], ['ert', 'Enzyme replacement therapy', 'Improves survival.']],
      clues: [['ecg', 'Short PR, very tall QRS', 'hcm', 'Classic ECG.'], ['echo', 'Severe LV hypertrophy', 'hcm', 'Echo.'], ['ckl', 'CK 900', 'gaa', 'Muscle.'], ['dbs', 'Low GAA activity', 'gaa', 'Diagnostic.'], ['crimst', 'CRIM-negative', 'crim', 'Needs immune tolerance induction.']],
      wrap: 'Your model predicts improved heart size and survival with urgent enzyme replacement plus immune tolerance induction given CRIM-negative status.',
    },
  },
  ddx: {
    junior: { options: [
      ['pompe', 'Glycogen filling muscles (Pompe disease)', 'leading', 'Floppy, huge heart, big tongue.'],
      ['sma', 'Spinal muscular atrophy', 'possible', 'Floppy but heart is normal.'],
      ['thyroid', 'Low thyroid', 'possible', 'Big tongue, floppy.'],
    ] },
    senior: { options: [
      ['pompe', 'Infantile-onset Pompe', 'leading', 'Classic.'],
      ['sma', 'SMA type 1', 'possible', 'Normal heart.'],
      ['danon', 'Danon disease', 'possible', 'X-linked, older.'],
      ['myocarditis', 'Myocarditis', 'possible', 'Doesn’t explain hypotonia and macroglossia.'],
    ] },
  },
  labs: { r: [
    ['Chest X-ray', 'Very large heart', '', '—', 'abnormal'],
    ['ECG', 'Short PR interval, very large QRS voltages', '', '—', 'abnormal'],
    ['Echocardiogram', 'Severe heart muscle thickening', '', '—', 'abnormal'],
    ['CK', '900', 'U/L', '<200', 'high'],
    ['GAA enzyme activity', 'Very low', '', 'normal', 'low'],
  ] },
  decision: {
    junior: ['What helps Bjorn?', [
      ['Enzyme replacement infusions started quickly, heart care and breathing support', 'Exactly. Time matters.', true],
      ['Wait to see if he gets stronger', 'He’ll get weaker without treatment.'],
      ['Physical therapy only', 'Not enough.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Start alglucosidase or avalglucosidase alfa urgently, immune tolerance induction for CRIM-negative, careful cardiac management (avoid afterload reduction pitfalls, inotropes cautiously), respiratory and feeding support, PT; advocate for newborn screening', 'Correct.', true],
      ['Digoxin as primary heart treatment', 'Can worsen outflow obstruction.'],
      ['Diet change alone', 'Doesn’t treat lysosomal storage.'],
    ]],
    wrap: 'Bjorn starts enzyme replacement within a week. Over six months, his heart shrinks toward normal and he learns to hold his head up.',
  },
  debrief: {
    science: 'Lysosomes break down glycogen with acid maltase. In Pompe disease, glycogen collects in lysosomes of heart and skeletal muscle, thickening the heart and weakening muscles.',
    pearl: 'Floppy infant with cardiomyopathy and big tongue: Pompe disease. Early enzyme replacement changes outcomes; newborn screening is expanding.',
    uncertainty: 'Long-term muscle outcomes on enzyme therapy are still emerging; gene therapy is being studied.',
    human: 'Bjorn’s parents learned their state didn’t screen yet. They became advocates.',
    closing: 'Earlier diagnosis means more options.',
  },
  founder: 'Teaching point: lysosomes (Junior Unit 1 cell organelles tie-in). Pairs with Lucia (SMA, CASE-130) and Jordan (HCM).',
});

export const TAY_SACHS = makeCase({
  code: 'CASE-281', slug: 'tay-sachs', room: 'genetics-metabolism-clinic',
  title: 'The Startle and the Cherry-Red Spot', summary: 'Seven-month-old Shoshana startles strongly at every noise, has stopped sitting up and is losing skills. The eye doctor sees a cherry-red spot.',
  specialty: 'Pediatric Genetics and Neurology', system: GM, minutes: [20, 25],
  patient: { name: 'Baby Shoshana Levi', age: '7 months', concern: 'Losing skills and strong startle to sounds', interests: [] },
  art: 'a 7-month-old Ashkenazi Jewish baby girl held lovingly by her mother in a quiet genetics clinic room, a retinal photo showing a cherry-red spot on a screen, a neurologist and genetic counselor sitting with the family',
  opening: {
    scene: 'Shoshana was developing normally until 5 months. Now she can’t sit, startles strongly at sounds and seems not to follow faces. Her parents are of Ashkenazi Jewish heritage and didn’t have carrier screening.',
    dialogue: 'She was sitting. Now she can’t. What’s happening?',
    narrator: 'Losing skills is always serious. Here, a fatty substance is building up inside nerve cells.',
    narratorRole: 'Pediatric neurologist',
    speaker: 'Shoshana’s mother',
  },
  history: {
    min: 3, speaker: 'Shoshana’s mother',
    q: [
      ['When did she start losing skills?', 'Around 5 months.', 'Regression.'],
      ['Does she startle to sounds?', 'Even small noises.', 'Hyperacusis.'],
      ['Any seizures?', 'Not yet.', 'Common later.'],
      ['What is your heritage?', 'Ashkenazi Jewish.', 'Higher carrier frequency.'],
      ['Was carrier screening done?', 'No.', 'Prevention opportunity.'],
    ],
  },
  exam: {
    text: 'The neurologist examines Shoshana.',
    f: [['Startle', 'Exaggerated to sound', 'abnormal'], ['Tone', 'Low', 'abnormal'], ['Visual tracking', 'Poor', 'abnormal'], ['Eye exam', 'Cherry-red spot in the retina', 'abnormal'], ['Liver and spleen', 'Normal size', 'normal']],
    junior: ['Why is losing skills more worrying than being slow to gain them?', [
      ['It suggests something is actively damaging the brain', 'Right.', true],
      ['It isn’t worrying', 'It always needs evaluation.'],
      ['Babies often lose skills', 'Not normally.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Infantile Tay-Sachs disease (HEXA deficiency, GM2 gangliosidosis): regression, hyperacusis, cherry-red spot, no organomegaly', 'Correct.', true],
      ['Niemann-Pick type A', 'Cherry-red spot but with hepatosplenomegaly.'],
      ['Sandhoff disease', 'Similar; has organomegaly and HEXB.'],
    ]],
  },
  model: {
    junior: {
      layers: [['lysosome', 'Lysosomes break down fats in nerve cells', 'Recycling.'], ['enzyme', 'Her HEX A enzyme is missing', 'Inherited.'], ['build', 'A fatty substance builds up in nerve cells', 'GM2.'], ['loss', 'Nerve cells stop working', 'Losing skills.']],
      clues: [['regress', 'Losing skills', 'loss', 'Damage.'], ['startle', 'Strong startle', 'loss', 'Brain change.'], ['cherry', 'Cherry-red spot', 'build', 'Storage in retina.'], ['heritage', 'Ashkenazi heritage', 'enzyme', 'Carrier frequency.'], ['hexa', 'Low HEX A', 'enzyme', 'Confirms.']],
      wrap: 'Shoshana’s nerve cells lack the HEX A enzyme that breaks down a certain fat. The fat builds up and nerve cells stop working, so she’s losing skills.',
    },
    senior: {
      layers: [['hexa', 'Beta-hexosaminidase A deficiency', 'HEXA, recessive.'], ['gm2', 'GM2 ganglioside accumulation', 'Neuronal lysosomes.'], ['retina', 'Cherry-red spot', 'Ganglion cell storage around fovea.'], ['carrier', 'Carrier screening success', 'Dramatically reduced incidence.']],
      clues: [['enz', 'Absent HEX A, normal HEX B', 'hexa', 'Tay-Sachs.'], ['crs', 'Cherry-red spot', 'retina', 'Sign.'], ['noorgan', 'No hepatosplenomegaly', 'gm2', 'Distinguishes.'], ['mri', 'Basal ganglia changes', 'gm2', 'Brain.'], ['eth', 'Ashkenazi heritage', 'carrier', 'Founder variants.']],
      wrap: 'Your model predicts progressive neurodegeneration with care focused on comfort and quality of life; gene therapy trials are underway.',
    },
  },
  ddx: {
    junior: { options: [
      ['ts', 'Tay-Sachs disease', 'leading', 'Losing skills, startle, cherry-red spot.'],
      ['np', 'Niemann-Pick disease', 'possible', 'Would have a big liver and spleen.'],
      ['infection', 'Brain infection', 'unlikely', 'No fever; slow course.'],
    ] },
    senior: { options: [
      ['ts', 'Tay-Sachs disease', 'leading', 'Classic.'],
      ['sandhoff', 'Sandhoff disease', 'possible', 'HEXB, organomegaly.'],
      ['npa', 'Niemann-Pick A', 'possible', 'Organomegaly.'],
      ['krabbe', 'Krabbe disease', 'possible', 'Irritability, high CSF protein.'],
    ] },
  },
  labs: { r: [
    ['Hexosaminidase A activity', 'Absent', '', 'normal', 'abnormal'],
    ['Hexosaminidase B activity', 'Normal', '', 'normal', 'normal'],
    ['Retinal exam', 'Cherry-red spot', '', '—', 'abnormal'],
    ['HEXA gene', 'Two pathogenic variants', '', '—', 'abnormal'],
  ] },
  decision: {
    junior: ['How does the team help Shoshana and her family?', [
      ['Comfort-focused care, seizure and feeding support, emotional support and information about future pregnancies', 'Exactly.', true],
      ['Promise a cure', 'Be honest about what’s possible now.'],
      ['Stop all care', 'Care continues; the focus changes.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Palliative and supportive care (seizures, feeding, secretions, comfort), family-centered goals, clinical trial information, genetic counseling with carrier testing for relatives and reproductive options', 'Correct.', true],
      ['Enzyme replacement IV', 'Doesn’t reach the brain effectively.'],
      ['No genetic counseling', 'Important for the family.'],
    ]],
    wrap: 'Shoshana’s family chooses comfort-focused care at home with palliative support. They connect with other families and enroll in a natural history study.',
  },
  debrief: {
    science: 'Nerve cells constantly recycle fatty molecules in lysosomes. In Tay-Sachs, the enzyme that breaks down GM2 ganglioside is missing, so it builds up and nerve cells fail.',
    pearl: 'Developmental regression with exaggerated startle and a cherry-red spot without organomegaly: Tay-Sachs. Carrier screening is a public health success.',
    uncertainty: 'Gene therapy is in early trials.',
    human: 'Shoshana’s parents faced terrible news. The team stayed with them, offering honesty and support.',
    closing: 'Sometimes care means walking alongside.',
  },
  founder: 'Sensitive case. Teaching point: lysosomal storage, carrier screening and population genetics (Senior Unit 5). Pairs with Abram (MSUD) on founder effects.',
});

export const GAUCHER = makeCase({
  code: 'CASE-282', slug: 'gaucher', room: 'genetics-metabolism-clinic',
  title: 'A Huge Spleen and Bone Pain', summary: 'Ten-year-old Avital has a very large spleen, bruises easily, is short and has bone pain. Her platelets are low. Storage cells fill her spleen and marrow.',
  specialty: 'Pediatric Hematology and Metabolism', system: GM, minutes: [20, 25],
  patient: { name: 'Avital Katz', age: 10, concern: 'Big belly, bruising, bone pain', interests: ['Gymnastics', 'Baking challah'] },
  art: 'a 10-year-old Ashkenazi Jewish girl sitting in a genetics clinic with a visibly full left belly, a few bruises on her shins, a hematologist feeling her spleen, an MRI of the femur on the screen, her father beside her',
  opening: {
    scene: 'Avital’s belly has gotten bigger on the left. She bruises easily, has nosebleeds and had episodes of severe bone pain in her thigh. She’s shorter than her friends. Her family is Ashkenazi Jewish.',
    dialogue: 'My spleen is so big it hurts to do gymnastics.',
    narrator: 'A big spleen, low platelets and bone pain without signs of cancer can come from a storage disease.',
    narratorRole: 'Pediatric hematologist',
    speaker: 'Avital’s father',
  },
  history: {
    min: 3, speaker: 'Avital’s father',
    q: [
      ['When did her belly start growing?', 'Over two years.', 'Slow splenomegaly.'],
      ['Any bone pain?', 'Bad episodes in her thigh.', 'Bone crises.'],
      ['Bruising or nosebleeds?', 'Yes.', 'Low platelets.'],
      ['Any fevers, night sweats or weight loss?', 'No.', 'Less like lymphoma or leukemia.'],
      ['Any family history?', 'A cousin had her spleen removed.', 'Recessive.'],
    ],
  },
  exam: {
    text: 'The hematologist examines Avital.',
    f: [['Spleen', 'Massive, reaching below the belly button', 'abnormal'], ['Liver', 'Enlarged', 'abnormal'], ['Skin', 'Bruises on shins', 'abnormal'], ['Height', '5th percentile', 'low'], ['Lymph nodes', 'Normal', 'normal']],
    junior: ['Why are her platelets low?', [
      ['Her huge spleen traps platelets, and storage cells crowd the bone marrow', 'Right.', true],
      ['She doesn’t eat enough', 'No.'],
      ['From bruises', 'Low platelets cause bruises, not the reverse.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Gaucher disease type 1 (glucocerebrosidase deficiency): splenomegaly, cytopenias, bone crises, growth delay, no neurologic involvement', 'Correct.', true],
      ['Leukemia', 'Marrow will distinguish; no blasts.'],
      ['Portal hypertension', 'Doesn’t explain bone disease.'],
    ]],
  },
  model: {
    junior: {
      layers: [['enzyme', 'Glucocerebrosidase enzyme is low', 'Lysosomes.'], ['macro', 'Cleanup cells fill up with fatty material', 'Gaucher cells.'], ['organs', 'They pile up in spleen, liver and marrow', 'Big spleen.'], ['effects', 'Low platelets, bone pain, slow growth', 'Effects.']],
      clues: [['spleen', 'Huge spleen', 'organs', 'Storage.'], ['plt', 'Low platelets', 'effects', 'Trapped and crowded.'], ['bone', 'Bone pain', 'effects', 'Marrow.'], ['enz', 'Low enzyme activity', 'enzyme', 'Confirms.'], ['heritage', 'Ashkenazi heritage', 'enzyme', 'Common variant.']],
      wrap: 'Avital’s enzyme to break down a fatty material is low, so her cleanup cells fill up and pile up in her spleen, liver and bone marrow, causing a big spleen, low platelets and bone pain.',
    },
    senior: {
      layers: [['gba', 'GBA1 deficiency', 'Glucocerebroside accumulates in macrophages.'], ['type1', 'Type 1 (non-neuronopathic)', 'N370S common in Ashkenazi.'], ['bone', 'Bone disease', 'Erlenmeyer flask, avascular necrosis, crises.'], ['ert', 'Enzyme replacement or substrate reduction', 'Effective.']],
      clues: [['enzl', 'Low glucocerebrosidase', 'gba', 'Diagnostic.'], ['chito', 'High chitotriosidase', 'gba', 'Biomarker.'], ['mri', 'Marrow infiltration on femur MRI', 'bone', 'Bone.'], ['plt', 'Platelets 55', 'type1', 'Hypersplenism.'], ['n370s', 'N370S variant', 'type1', 'Type 1 genotype.']],
      wrap: 'Your model predicts spleen shrinkage, platelet rise, fewer bone crises and catch-up growth with enzyme replacement therapy.',
    },
  },
  ddx: {
    junior: { options: [
      ['gaucher', 'Gaucher disease', 'leading', 'Huge spleen, bone pain, low platelets.'],
      ['leuk', 'Leukemia', 'cantmiss', 'Must be ruled out.'],
      ['itp', 'ITP', 'unlikely', 'Spleen would be normal.'],
    ] },
    senior: { options: [
      ['gd1', 'Gaucher type 1', 'leading', 'Classic.'],
      ['leuk', 'Leukemia', 'cantmiss', 'Marrow.'],
      ['npb', 'Niemann-Pick B (ASMD)', 'possible', 'Lung disease, lipids.'],
      ['ph', 'Portal hypertension', 'possible', 'Varices.'],
    ] },
  },
  labs: { r: [
    ['Platelets', '55', '× 10³/µL', '150–450', 'low'],
    ['Hemoglobin', '10.1', 'g/dL', '11.5–15.5', 'low'],
    ['Glucocerebrosidase activity', 'Low', '', 'normal', 'low'],
    ['Chitotriosidase', 'High', '', 'normal', 'high'],
    ['GBA1 gene', 'N370S / L444P', '', '—', 'abnormal'],
    ['Femur MRI', 'Marrow infiltration', '', '—', 'abnormal'],
  ] },
  decision: {
    junior: ['What helps Avital?', [
      ['Regular enzyme infusions to clear the stored material, and avoiding contact sports while her spleen is big', 'Exactly.', true],
      ['Remove the spleen first', 'Not first-line now.'],
      ['Platelet transfusions forever', 'Doesn’t fix the cause.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Enzyme replacement therapy (imiglucerase, velaglucerase or taliglucerase) every 2 weeks, monitor spleen, counts, biomarkers and bone MRI, avoid contact sports until spleen shrinks, genetic counseling', 'Correct.', true],
      ['Splenectomy', 'Worsens bone disease; avoided.'],
      ['Chemotherapy', 'Not cancer.'],
    ]],
    wrap: 'Avital starts infusions. A year later, her spleen has shrunk by half, her platelets are near normal and she’s back to gymnastics.',
  },
  debrief: {
    science: 'Macrophages recycle old cell membranes in lysosomes. In Gaucher disease, the enzyme that breaks down glucocerebroside is low, so macrophages swell and crowd the spleen, liver and bone marrow.',
    pearl: 'Massive spleen, low platelets and bone pain without signs of cancer: think Gaucher. Check enzyme activity.',
    uncertainty: 'GBA1 variants also raise Parkinson disease risk in adulthood; the link is actively studied.',
    human: 'Avital feared missing gymnastics forever. Watching her spleen shrink on ultrasound was motivating.',
    closing: 'Enzymes are medicine too.',
  },
  founder: 'Teaching point: lysosomal storage, macrophages, ERT. Pairs with Shoshana (Tay-Sachs) and Bjorn (Pompe) for a lysosome conference.',
});
