import { makeCase } from './kit';

// Metabolism cases, part C: inborn errors found by newborn screening and in crisis. Values are illustrative teaching values.

const GM = 'Genetics & Metabolism';

export const MMA = makeCase({
  code: 'CASE-273', slug: 'mma', room: 'newborn-nursery', emergency: true,
  title: 'The Newborn Who Breathes Too Fast', summary: 'Four-day-old Rayan was feeding well, then stopped, began vomiting and is breathing fast and deep. His blood is very acidic with a large anion gap.',
  specialty: 'Neonatology and Metabolism', system: GM, minutes: [20, 30],
  patient: { name: 'Baby Rayan Haddad', age: '4 days', concern: 'Vomiting, lethargy and fast breathing', interests: [] },
  art: 'a 4-day-old Lebanese American baby boy lying limp in a newborn intensive care unit isolette, breathing fast, IV lines in place, a metabolic specialist and neonatologist reviewing blood gas results with his parents',
  opening: {
    scene: 'Rayan fed well for three days. On day 4, he stopped feeding, vomited and became very sleepy. He’s breathing fast and deep. His parents are first cousins. His newborn screen result is pending.',
    dialogue: 'He was perfect for three days. Now he barely wakes.',
    narrator: 'A newborn who was well and then crashes after starting feeds may have an inborn error of metabolism.',
    narratorRole: 'Metabolic specialist',
    speaker: 'Rayan’s father',
  },
  history: {
    min: 3, speaker: 'Rayan’s father',
    q: [
      ['When did he get sick?', 'Day 4, after feeding well.', 'Symptom-free interval then crash.'],
      ['Are you related to his mother?', 'We are first cousins.', 'Autosomal recessive risk.'],
      ['Any previous babies who died?', 'No.', 'First child.'],
      ['Any fever?', 'No.', 'Sepsis still must be treated.'],
      ['Any unusual smell?', 'No.', 'Some disorders have odors.'],
    ],
  },
  exam: {
    text: 'The neonatologist examines Rayan.',
    f: [['Breathing', 'Fast and deep (Kussmaul)', 'abnormal'], ['Alertness', 'Lethargic', 'abnormal'], ['Tone', 'Low', 'abnormal'], ['Hydration', 'Dry', 'abnormal'], ['Temperature', 'Normal', 'normal']],
    junior: ['Why is Rayan breathing fast and deep?', [
      ['His body is blowing off carbon dioxide to fight acid in his blood', 'Right.', true],
      ['He has pneumonia', 'Lungs are clear.'],
      ['He’s excited', 'No.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Organic acidemia (methylmalonic acidemia) with high anion gap metabolic acidosis, ketosis, hyperammonemia and neutropenia after protein exposure', 'Correct.', true],
      ['Neonatal sepsis', 'Treat empirically, but labs point to organic acidemia.'],
      ['Urea cycle disorder', 'Usually alkalosis, no ketoacidosis.'],
    ]],
  },
  model: {
    junior: {
      layers: [['protein', 'Feeding brings protein', 'Broken down into acids.'], ['enzyme', 'One enzyme in that breakdown is missing', 'MMA enzyme.'], ['acid', 'Acid builds up in his blood', 'Very acidic.'], ['crash', 'He becomes sick and sleepy', 'Brain and body affected.']],
      clues: [['day4', 'Sick on day 4', 'protein', 'After feeding.'], ['breath', 'Deep breathing', 'acid', 'Blowing off acid.'], ['gap', 'High anion gap', 'acid', 'Extra acid.'], ['ketones', 'Ketones in urine', 'acid', 'Unusual for a newborn.'], ['cousins', 'Parents are cousins', 'enzyme', 'Recessive.']],
      wrap: 'Feeding brought protein that Rayan breaks down into acids. One enzyme in that pathway is missing, so methylmalonic acid built up in his blood, making him very sick and sleepy.',
    },
    senior: {
      layers: [['mut', 'Methylmalonyl-CoA mutase deficiency', 'Or cobalamin defects.'], ['hagma', 'High anion gap metabolic acidosis', 'With ketosis.'], ['tox', 'Secondary effects', 'Hyperammonemia, neutropenia, hypoglycemia.'], ['long', 'Long-term complications', 'Kidney disease, basal ganglia stroke.']],
      clues: [['ph', 'pH 7.05, HCO3 6', 'hagma', 'Severe acidosis.'], ['ag', 'Anion gap 28', 'hagma', 'High.'], ['nh3', 'Ammonia 220', 'tox', 'Secondary.'], ['uoa', 'Very high urine methylmalonic acid', 'mut', 'Diagnostic.'], ['anc', 'Neutropenia', 'tox', 'Marrow suppression.']],
      wrap: 'Your model predicts improvement with stopping protein, high-calorie dextrose, carnitine, B12 trial, bicarbonate and possibly dialysis; long-term protein restriction and transplant evaluation for severe cases.',
    },
  },
  ddx: {
    junior: { options: [
      ['oa', 'Acid buildup from a missing enzyme (organic acidemia)', 'leading', 'Well then crash, very acidic.'],
      ['sepsis', 'Serious infection', 'cantmiss', 'Treated at the same time.'],
      ['heart', 'Heart problem', 'possible', 'Can cause acidosis.'],
    ] },
    senior: { options: [
      ['mma', 'Methylmalonic acidemia', 'leading', 'Classic.'],
      ['pa', 'Propionic acidemia', 'possible', 'Urine organic acids distinguish.'],
      ['msud', 'MSUD', 'possible', 'Maple syrup odor.'],
      ['sepsis', 'Sepsis', 'cantmiss', 'Cultures.'],
      ['ucd', 'Urea cycle disorder', 'possible', 'No acidosis typically.'],
    ] },
  },
  labs: { r: [
    ['Blood gas', 'pH 7.05, bicarbonate 6', '', 'pH 7.35–7.45', 'abnormal'],
    ['Anion gap', '28', '', '8–16', 'high'],
    ['Ammonia', '220', 'µmol/L', '<100 newborn', 'high'],
    ['Urine ketones', 'Large', '', 'negative', 'abnormal'],
    ['Neutrophils', '0.8', '× 10³/µL', '>1.5', 'low'],
    ['Urine organic acids', 'Very high methylmalonic acid', '', '—', 'abnormal'],
  ] },
  decision: {
    junior: ['What does Rayan need right now?', [
      ['Stop protein, give sugar and calories by IV, medicines to clear acid and possibly dialysis', 'Exactly.', true],
      ['Keep feeding formula', 'Protein is the trigger.'],
      ['Wait for the newborn screen', 'Treat now.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Stop protein for 24 to 48 hours, IV dextrose (high GIR) plus lipids, L-carnitine, hydroxocobalamin trial, bicarbonate for severe acidosis, ammonia scavengers, dialysis if severe; antibiotics until sepsis excluded; reintroduce protein carefully with metabolic formula', 'Correct.', true],
      ['IV fluids without calories', 'Fuels catabolism.'],
      ['Prolonged protein restriction beyond 48 hours', 'Causes catabolism.'],
    ]],
    wrap: 'Rayan needs dialysis for a day, then improves. He goes home on a special formula with an emergency letter for sick days.',
  },
  debrief: {
    science: 'Some amino acids break down through a chain of enzymes. When one enzyme is missing, toxic acids build up after protein is eaten, causing acidosis, ammonia rise and suppression of the bone marrow.',
    pearl: 'Newborn who was well and then crashes with high anion gap acidosis and ketones: think organic acidemia. Check ammonia, glucose, lactate and urine organic acids; stop protein and give calories.',
    uncertainty: 'Liver or combined liver-kidney transplant improves stability in severe cases; long-term outcomes are still studied.',
    human: 'Rayan’s parents felt guilty about being cousins. The team explained genetics without judgment.',
    closing: 'In the newborn, think metabolic when the story doesn’t fit sepsis alone.',
  },
  founder: 'Teaching point: amino acid metabolism, anion gap (Senior Units 4 and 7). Pairs with Ignatius (OTC) for a hyperammonemia conference.',
});

export const MCAD = makeCase({
  code: 'CASE-274', slug: 'mcad', room: 'emergency-department', emergency: true,
  title: 'Low Sugar After a Stomach Bug', summary: 'Eighteen-month-old Jonah-Lee hasn’t eaten for a day because of vomiting. Now he’s limp with a very low blood sugar and no ketones in his urine. His body can’t burn fat for fuel.',
  specialty: 'Pediatric Emergency Medicine and Metabolism', system: GM, minutes: [15, 25],
  patient: { name: 'Jonah-Lee Carter', age: '18 months', concern: 'Limp and hard to wake after vomiting', interests: ['Blocks', 'Peekaboo'] },
  art: 'an 18-month-old white toddler boy lying limp on his mother’s lap in an emergency department, a nurse checking a fingerstick glucose meter reading low, an IV bag of dextrose being hung, a metabolic emergency letter in the mother’s hand',
  opening: {
    scene: 'Jonah-Lee caught a stomach bug, vomited all night and hasn’t eaten in 18 hours. This morning he’s limp and hard to wake. His newborn screen was abnormal for MCAD deficiency, but the family moved and missed follow-up.',
    dialogue: 'They told us something about his newborn screen, but we never got the appointment.',
    narrator: 'When fasting, the body burns fat for fuel. If it can’t, sugar runs out fast.',
    narratorRole: 'Metabolic specialist',
    speaker: 'Jonah-Lee’s mother',
  },
  history: {
    min: 3, speaker: 'Jonah-Lee’s mother',
    q: [
      ['When did he last eat?', 'About 18 hours ago.', 'Prolonged fast.'],
      ['Was his newborn screen abnormal?', 'Yes, they mentioned MCAD.', 'Missed follow-up.'],
      ['Any seizures?', 'No.', 'Hypoglycemia can cause them.'],
      ['Any family history of sudden infant death?', 'A cousin died suddenly as a baby.', 'Possible undiagnosed FAOD.'],
      ['Is he urinating?', 'Less than usual.', 'Dehydration.'],
    ],
  },
  exam: {
    text: 'The emergency physician examines Jonah-Lee.',
    f: [['Alertness', 'Lethargic, barely responsive', 'abnormal'], ['Glucose (fingerstick)', '32 mg/dL', 'low'], ['Liver', 'Slightly enlarged', 'note'], ['Hydration', 'Dry', 'abnormal'], ['Temperature', '37.4 °C', 'normal']],
    junior: ['Why are there no ketones in his urine even though he’s been fasting?', [
      ['His body can’t break down fat into ketones for energy', 'Right. That’s the clue.', true],
      ['He drank a lot of juice', 'He hasn’t eaten.'],
      ['Ketones are never in urine', 'They usually appear with fasting.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Hypoketotic hypoglycemia during fasting: MCAD deficiency (fatty acid oxidation disorder) known from newborn screen', 'Correct.', true],
      ['Ketotic hypoglycemia', 'Ketones would be high.'],
      ['Hyperinsulinism', 'Insulin suppressed here.'],
    ]],
  },
  model: {
    junior: {
      layers: [['fast', 'When fasting, sugar stores run out', 'After several hours.'], ['fat', 'The body normally burns fat next', 'Makes ketones.'], ['enzyme', 'His fat-burning enzyme (MCAD) doesn’t work', 'Inherited.'], ['low', 'Sugar drops and toxic fats build up', 'Limp and sleepy.']],
      clues: [['eighteen', '18 hours without food', 'fast', 'Stores gone.'], ['sugar', 'Very low sugar', 'low', 'No backup.'], ['noketone', 'No ketones', 'enzyme', 'Fat not burned.'], ['screen', 'Abnormal newborn screen', 'enzyme', 'Known risk.'], ['acyl', 'High C8 on acylcarnitine', 'enzyme', 'Confirms.']],
      wrap: 'Fasting used up Jonah-Lee’s sugar stores. His body normally burns fat next to make ketones, but his MCAD enzyme doesn’t work, so his sugar dropped and he became limp.',
    },
    senior: {
      layers: [['beta', 'Impaired medium-chain fatty acid beta-oxidation', 'MCAD.'], ['hypoket', 'Hypoketotic hypoglycemia', 'No ketone production.'], ['toxic', 'Accumulating acylcarnitines', 'Liver and brain toxicity.'], ['prevent', 'Avoid fasting', 'Emergency letter.']],
      clues: [['glu', 'Glucose 32', 'hypoket', 'Low.'], ['bohb', 'Beta-hydroxybutyrate low', 'hypoket', 'Inappropriately low.'], ['c8', 'Elevated C8 acylcarnitine', 'beta', 'Diagnostic.'], ['lft', 'Mildly elevated liver enzymes', 'toxic', 'Liver.'], ['nh3', 'Mild ammonia rise', 'toxic', 'Secondary.']],
      wrap: 'Your model predicts rapid recovery with IV dextrose at a high glucose infusion rate, and future safety with a fasting plan and emergency letter.',
    },
  },
  ddx: {
    junior: { options: [
      ['mcad', 'Can’t burn fat for fuel (MCAD deficiency)', 'leading', 'Low sugar, no ketones, abnormal newborn screen.'],
      ['ketotic', 'Common low sugar from not eating', 'possible', 'Would have ketones.'],
      ['infection', 'Severe infection', 'possible', 'Check, but sugar is the emergency.'],
    ] },
    senior: { options: [
      ['mcad', 'MCAD deficiency', 'leading', 'Classic.'],
      ['kh', 'Ketotic hypoglycemia', 'unlikely', 'Ketones absent.'],
      ['hi', 'Hyperinsulinism', 'unlikely', 'Insulin suppressed.'],
      ['gsd', 'Glycogen storage disease', 'possible', 'Lactate, hepatomegaly.'],
      ['ai', 'Adrenal insufficiency', 'possible', 'Cortisol.'],
    ] },
  },
  labs: { r: [
    ['Glucose', '32', 'mg/dL', '70–110', 'low'],
    ['Beta-hydroxybutyrate', 'Low', '', 'high during fasting', 'low'],
    ['Insulin', 'Suppressed', '', 'suppressed', 'normal'],
    ['Acylcarnitine profile', 'High C8', '', '—', 'abnormal'],
    ['ALT', '88', 'U/L', '<40', 'high'],
  ] },
  decision: {
    junior: ['What does Jonah-Lee need now and later?', [
      ['IV sugar right away, then a plan to never go too long without food, especially when sick', 'Exactly.', true],
      ['Glucagon only', 'Glycogen is used up; IV dextrose is needed.'],
      ['Fast him to rest his stomach', 'Dangerous.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['IV 10% dextrose bolus then continuous infusion at high GIR, admit until eating, then avoid fasting beyond age-appropriate limits, cornstarch at bedtime if needed, emergency letter, sick-day IV dextrose early, genetic counseling and sibling testing', 'Correct.', true],
      ['High-fat diet', 'Not appropriate.'],
      ['Routine carnitine megadoses', 'Not routinely needed for MCAD.'],
    ]],
    wrap: 'Jonah-Lee wakes up within an hour of IV dextrose. His family gets an emergency letter and a metabolic clinic appointment that day.',
  },
  debrief: {
    science: 'During fasting, the body first uses stored sugar (glycogen), then burns fat into ketones for energy. In MCAD deficiency, fat can’t be broken down, so sugar runs out and toxic fat byproducts build up.',
    pearl: 'Low sugar without ketones during fasting or illness: think fatty acid oxidation disorder. Newborn screening catches MCAD; follow-up matters.',
    uncertainty: 'Some deaths labeled “sudden infant death” were later found to be undiagnosed metabolic disorders.',
    human: 'Jonah-Lee’s family moved and lost track of follow-up. The team connected them with a care coordinator.',
    closing: 'A newborn screen only helps if follow-up happens.',
  },
  founder: 'Teaching point: fasting physiology and fuel switching (Senior Unit 4). Future SVG: fed vs fasting fuel map (original). Pairs with Darius (T1D) on glucose.',
});

export const PKU = makeCase({
  code: 'CASE-275', slug: 'pku', room: 'genetics-metabolism-clinic',
  title: 'The Newborn Screen That Saved a Brain', summary: 'Baby Linnea’s newborn screen showed a very high phenylalanine level. She looks perfectly healthy. A special diet started now protects her developing brain.',
  specialty: 'Pediatric Genetics and Metabolism', system: GM, minutes: [15, 20],
  patient: { name: 'Baby Linnea Johansson', age: '8 days', concern: 'Abnormal newborn screen for PKU', interests: [] },
  art: 'a healthy 8-day-old Swedish American baby girl being bottle-fed special formula in a genetics and metabolism clinic, a dietitian showing the parents a food list, a heel-stick blood spot card on the table',
  opening: {
    scene: 'Linnea is a healthy, feeding, alert newborn. Her newborn screen showed phenylalanine of 1,200 µmol/L. Her parents are worried and confused because she seems perfect.',
    dialogue: 'She seems totally healthy. Why does she need a special diet?',
    narrator: 'PKU is invisible at birth. Without treatment, a buildup of phenylalanine slowly damages the brain. With treatment from early on, children develop normally.',
    narratorRole: 'Metabolic specialist',
    speaker: 'Linnea’s father',
  },
  history: {
    min: 3, speaker: 'Linnea’s father',
    q: [
      ['How is she feeding?', 'Great, breast milk.', 'Breast milk contains phenylalanine.'],
      ['Any symptoms?', 'None.', 'Typical at this age.'],
      ['Any family history?', 'No.', 'Recessive; carriers usually unaware.'],
      ['Any unusual smell to her urine?', 'No.', 'Musty odor appears later in untreated PKU.'],
      ['Was the screen repeated?', 'Yes, still high.', 'Confirmed.'],
    ],
  },
  exam: {
    text: 'The metabolic specialist examines Linnea.',
    f: [['Growth', 'Normal', 'normal'], ['Tone and alertness', 'Normal', 'normal'], ['Skin', 'Fair', 'note'], ['Development', 'Normal for age', 'normal']],
    junior: ['Why treat a baby who looks healthy?', [
      ['Damage from high phenylalanine builds up slowly; preventing it is far better than trying to fix it', 'Right.', true],
      ['To be safe for no reason', 'There’s a clear reason.'],
      ['Because she’s sick now', 'She isn’t yet.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Classic phenylketonuria (PAH deficiency) on newborn screening; confirm and start phenylalanine-restricted diet promptly', 'Correct.', true],
      ['BH4 cofactor deficiency', 'Must be excluded (pterin testing).'],
      ['Transient hyperphenylalaninemia', 'Level too high and persistent.'],
    ]],
  },
  model: {
    junior: {
      layers: [['phe', 'Phenylalanine is an amino acid in protein', 'Found in milk and food.'], ['enzyme', 'Her body can’t convert it (PAH enzyme missing)', 'Inherited.'], ['build', 'Phenylalanine builds up', 'Toxic to the brain.'], ['diet', 'A special diet keeps it low', 'Normal development.']],
      clues: [['screen', 'High phenylalanine on screen', 'build', 'Buildup.'], ['healthy', 'Looks healthy', 'build', 'Damage is slow.'], ['fair', 'Fair skin', 'enzyme', 'Less tyrosine for pigment.'], ['gene', 'PAH variants', 'enzyme', 'Cause.'], ['formula', 'Special formula', 'diet', 'Treatment.']],
      wrap: 'Phenylalanine is a building block in protein. Linnea’s body can’t convert it, so it builds up and would slowly harm her brain. A special diet keeps it low so she develops normally.',
    },
    senior: {
      layers: [['pah', 'Phenylalanine hydroxylase deficiency', 'Autosomal recessive.'], ['tyr', 'Tyrosine becomes essential', 'Less melanin and neurotransmitters.'], ['neuro', 'Phe neurotoxicity', 'White matter, intellectual disability if untreated.'], ['life', 'Lifelong management', 'Including maternal PKU risk later.']],
      clues: [['phe1200', 'Phe 1,200 µmol/L', 'neuro', 'Classic PKU.'], ['ptr', 'Normal pterins', 'pah', 'Not BH4 defect.'], ['tyrl', 'Low-normal tyrosine', 'tyr', 'Supplement.'], ['bh4', 'Sapropterin trial planned', 'pah', 'Some respond.'], ['future', 'Maternal PKU risk counseling later', 'life', 'Long-term.']],
      wrap: 'Your model predicts normal development with phenylalanine kept in target range through medical formula and protein restriction, monitored with frequent blood spots.',
    },
  },
  ddx: {
    junior: { options: [
      ['pku', 'PKU', 'leading', 'Very high phenylalanine on screen.'],
      ['error', 'Lab error', 'unlikely', 'Repeated and confirmed.'],
      ['cofactor', 'A rarer related problem', 'possible', 'Special tests check it.'],
    ] },
    senior: { options: [
      ['pku', 'Classic PKU', 'leading', 'Classic.'],
      ['bh4', 'BH4 deficiency', 'possible', 'Pterins, DHPR.'],
      ['hpa', 'Mild hyperphenylalaninemia', 'unlikely', 'Lower levels.'],
      ['liver', 'Liver disease', 'unlikely', 'Other amino acids raised too.'],
    ] },
  },
  labs: { r: [
    ['Phenylalanine', '1200', 'µmol/L', '<120', 'high'],
    ['Tyrosine', 'Low-normal', '', 'normal', 'note'],
    ['Pterin studies', 'Normal', '', 'normal', 'normal'],
    ['PAH gene', 'Two pathogenic variants', '', '—', 'abnormal'],
  ] },
  decision: {
    junior: ['What helps Linnea grow and learn normally?', [
      ['A special formula with low phenylalanine, some breast milk, frequent blood checks and lifelong diet management', 'Exactly.', true],
      ['Stop all protein forever', 'She needs some phenylalanine to grow.'],
      ['Wait for symptoms', 'Damage would be permanent.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Start phenylalanine-free medical formula with measured breast milk, target Phe 120 to 360 µmol/L, weekly blood spots in infancy, dietitian, sapropterin responsiveness trial, lifelong care and transition planning', 'Correct.', true],
      ['Stop breastfeeding entirely', 'Breast milk can be measured in.'],
      ['Relax the diet in adolescence', 'Lifelong control recommended.'],
    ]],
    wrap: 'Linnea’s phenylalanine falls into range within a week. Her parents learn to count protein. At age 5, she’s thriving in kindergarten.',
  },
  debrief: {
    science: 'The PAH enzyme converts phenylalanine into tyrosine. Without it, phenylalanine builds up and harms the developing brain. Limiting phenylalanine in the diet prevents damage.',
    pearl: 'PKU is the classic success of newborn screening. Start treatment quickly; keep levels in range for life.',
    uncertainty: 'New enzyme therapies may allow more dietary freedom for adults; their place for children is studied.',
    human: 'Linnea’s parents were overwhelmed by the diet. A dietitian and PKU family group made it manageable.',
    closing: 'Newborn screening turns invisible diseases into preventable ones.',
  },
  founder: 'Teaching point: enzymes and pathways, newborn screening history (Junior Unit 4). Pairs with Rafferty (SCID screening) and Jonah-Lee (MCAD screen).',
});

export const MSUD = makeCase({
  code: 'CASE-276', slug: 'msud', room: 'newborn-nursery', emergency: true,
  title: 'The Sweet-Smelling Diaper', summary: 'Five-day-old Abram, from an Old Order Mennonite family, is feeding poorly, has stiff then floppy movements, and his diaper smells like maple syrup.',
  specialty: 'Neonatology and Metabolism', system: GM, minutes: [15, 25],
  patient: { name: 'Baby Abram Zimmerman', age: '5 days', concern: 'Poor feeding, abnormal movements, sweet smell', interests: [] },
  art: 'a 5-day-old baby boy from an Old Order Mennonite family lying in a newborn care isolette with IV lines, his parents in plain dress sitting beside him, a metabolic specialist and nurse reviewing labs, gentle lighting',
  opening: {
    scene: 'Abram was born at home in a Mennonite community. He fed well for two days, then became sleepy and stopped feeding. His arms and legs alternate between stiff and floppy, and his diaper smells sweet, like maple syrup or burnt sugar.',
    dialogue: 'His diaper smells like pancake syrup.',
    narrator: 'Some metabolic disorders have tell-tale smells. This one is more common in certain communities.',
    narratorRole: 'Metabolic specialist',
    speaker: 'Abram’s mother',
  },
  history: {
    min: 3, speaker: 'Abram’s mother',
    q: [
      ['When did he become ill?', 'Day 3.', 'After starting feeds.'],
      ['Was a newborn screen done?', 'Not yet; we had a home birth.', 'Missed early screen.'],
      ['Any family history?', 'A cousin’s baby had a similar illness.', 'Founder variant in community.'],
      ['Any seizures?', 'He had stiff episodes.', 'Encephalopathy.'],
      ['What does the diaper smell like?', 'Sweet, like maple syrup.', 'Sotolone.'],
    ],
  },
  exam: {
    text: 'The team examines Abram.',
    f: [['Alertness', 'Lethargic', 'abnormal'], ['Tone', 'Alternating stiff and floppy', 'abnormal'], ['Smell', 'Sweet maple-like odor', 'abnormal'], ['Fontanelle', 'Full', 'abnormal'], ['Glucose', '48 mg/dL', 'low']],
    junior: ['Why does Abram’s diaper smell sweet?', [
      ['Byproducts of certain amino acids he can’t break down have a maple syrup smell', 'Right.', true],
      ['He’s eating syrup', 'He’s a newborn.'],
      ['Infection', 'Not this smell.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Maple syrup urine disease (branched-chain ketoacid dehydrogenase deficiency) with leucine encephalopathy and cerebral edema risk', 'Correct.', true],
      ['Neonatal sepsis', 'Treat empirically; odor and labs point to MSUD.'],
      ['Kernicterus', 'Different picture.'],
    ]],
  },
  model: {
    junior: {
      layers: [['bcaa', 'Three branched-chain amino acids come from protein', 'Leucine, isoleucine, valine.'], ['enzyme', 'Abram’s enzyme to break them down is missing', 'Inherited.'], ['leucine', 'Leucine builds up and swells the brain', 'Stiff, sleepy.'], ['smell', 'A byproduct smells like maple syrup', 'Clue.']],
      clues: [['sweet', 'Maple smell', 'smell', 'Byproduct.'], ['stiff', 'Stiff then floppy', 'leucine', 'Brain effect.'], ['day3', 'Sick after feeds', 'bcaa', 'Protein load.'], ['family', 'Cousin’s baby similar', 'enzyme', 'Inherited.'], ['aa', 'Very high leucine', 'leucine', 'Confirms.']],
      wrap: 'Abram can’t break down three amino acids from protein. Leucine builds up and swells his brain, making him stiff and sleepy, and a byproduct smells like maple syrup.',
    },
    senior: {
      layers: [['bckdh', 'BCKDH complex deficiency', 'Founder variant in Mennonite community.'], ['leu', 'Leucine neurotoxicity', 'Cerebral edema.'], ['allo', 'Alloisoleucine', 'Pathognomonic marker.'], ['manage', 'Acute and chronic management', 'Anabolism and BCAA restriction.']],
      clues: [['leul', 'Leucine 2,200 µmol/L', 'leu', 'Severe.'], ['alloi', 'Alloisoleucine present', 'allo', 'Diagnostic.'], ['ket', 'Urine ketones', 'bckdh', 'Ketoacids.'], ['mri', 'Brain edema on imaging', 'leu', 'Danger.'], ['comm', 'Mennonite community', 'bckdh', 'High carrier rate.']],
      wrap: 'Your model predicts falling leucine with dialysis if needed, high-calorie dextrose and lipids, BCAA-free formula with isoleucine and valine supplements; liver transplant is curative for some.',
    },
  },
  ddx: {
    junior: { options: [
      ['msud', 'Maple syrup urine disease', 'leading', 'Sweet smell, sick after feeds.'],
      ['sepsis', 'Serious infection', 'cantmiss', 'Treated at the same time.'],
      ['other', 'Another metabolic disease', 'possible', 'Labs separate them.'],
    ] },
    senior: { options: [
      ['msud', 'MSUD', 'leading', 'Classic.'],
      ['oa', 'Other organic acidemia', 'possible', 'Organic acids.'],
      ['sepsis', 'Sepsis', 'cantmiss', 'Cultures.'],
      ['hsv', 'Neonatal HSV', 'cantmiss', 'Acyclovir until excluded.'],
    ] },
  },
  labs: { r: [
    ['Plasma leucine', '2200', 'µmol/L', '<200', 'high'],
    ['Alloisoleucine', 'Present', '', 'absent', 'abnormal'],
    ['Urine ketones', 'Positive', '', 'negative', 'abnormal'],
    ['Head ultrasound', 'Brain swelling', '', '—', 'abnormal'],
  ] },
  decision: {
    junior: ['What does Abram need?', [
      ['Stop protein briefly, give lots of IV calories, possibly dialysis, then a special lifelong formula', 'Exactly.', true],
      ['More breast milk', 'More protein worsens it now.'],
      ['Antibiotics only', 'Doesn’t treat the cause.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Hemodialysis for severe leucine with encephalopathy, IV dextrose with insulin and lipids for anabolism, BCAA-free formula with isoleucine and valine supplementation, manage cerebral edema, sick-day plan, community-informed genetic counseling, transplant evaluation', 'Correct.', true],
      ['Restrict all three amino acids equally without supplements', 'Isoleucine and valine often need supplementing.'],
      ['Discharge after one day', 'Too early.'],
    ]],
    wrap: 'Abram needs dialysis, and his leucine falls over 48 hours. He goes home on special formula. A community clinic helps the family with monitoring nearby.',
  },
  debrief: {
    science: 'The branched-chain amino acids are broken down by one enzyme complex. When it fails, leucine builds up and is toxic to the brain, causing swelling. A byproduct gives urine and earwax a sweet smell.',
    pearl: 'Sick newborn with a sweet, maple-like odor: MSUD. Some communities have high carrier rates, so local newborn screening and early testing matter.',
    uncertainty: 'Liver transplant can essentially cure MSUD; deciding who benefits most is individualized.',
    human: 'Abram’s family values community care. A local clinic built trust and kept him close to home.',
    closing: 'Some diseases have a smell.',
  },
  founder: 'Teaching point: founder effects and population genetics (Senior Unit 5). Pairs with Rayan (MMA) and Linnea (PKU).',
});

export const GALACTOSEMIA = makeCase({
  code: 'CASE-277', slug: 'galactosemia', room: 'newborn-nursery', emergency: true,
  title: 'Jaundice, Vomiting and E. coli', summary: 'Six-day-old Ottoline is jaundiced, vomiting after every breastfeed, and her blood culture grows E. coli. Her body can’t process the sugar in milk.',
  specialty: 'Neonatology and Metabolism', system: GM, minutes: [15, 25],
  patient: { name: 'Baby Ottoline Grace Webb', age: '6 days', concern: 'Jaundice, vomiting and infection', interests: [] },
  art: 'a 6-day-old white baby girl with yellow skin in a newborn intensive care isolette, IV antibiotics running, a soy formula bottle on the side table, a neonatologist and metabolic specialist with her mother',
  opening: {
    scene: 'Ottoline was breastfed from birth. By day 4 she was vomiting after feeds and became yellow. Today she’s lethargic with a swollen liver. Her blood culture grows E. coli. The newborn screen lab just called about an abnormal galactose result.',
    dialogue: 'She can’t keep any milk down.',
    narrator: 'A newborn with jaundice, liver problems and E. coli sepsis after starting milk should make you think of galactose.',
    narratorRole: 'Metabolic specialist',
    speaker: 'Ottoline’s mother',
  },
  history: {
    min: 3, speaker: 'Ottoline’s mother',
    q: [
      ['What is she fed?', 'Breast milk.', 'Contains lactose (glucose plus galactose).'],
      ['When did symptoms start?', 'After a few days of feeding.', 'Exposure.'],
      ['Any bleeding or bruising?', 'Some oozing from the heel prick.', 'Liver dysfunction.'],
      ['Any cloudiness in the eyes?', 'Not that I noticed.', 'Cataracts.'],
      ['Any family history?', 'No.', 'Recessive.'],
    ],
  },
  exam: {
    text: 'The team examines Ottoline.',
    f: [['Skin', 'Jaundiced', 'abnormal'], ['Liver', 'Enlarged', 'abnormal'], ['Alertness', 'Lethargic', 'abnormal'], ['Eyes (red reflex)', 'Hazy oil-droplet cataracts', 'abnormal'], ['Temperature', '38.3 °C', 'high']],
    junior: ['Why does stopping milk help Ottoline?', [
      ['Milk sugar contains galactose, which her body can’t process', 'Right.', true],
      ['She’s allergic to milk protein', 'Not the problem.'],
      ['Milk causes all infections', 'No.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Classic galactosemia (GALT deficiency): jaundice, liver dysfunction, cataracts, E. coli sepsis after lactose exposure', 'Correct.', true],
      ['Neonatal sepsis alone', 'Doesn’t explain cataracts and liver pattern.'],
      ['Biliary atresia', 'Acholic stools, no sepsis association.'],
    ]],
  },
  model: {
    junior: {
      layers: [['lactose', 'Milk sugar contains galactose', 'Breast milk and formula.'], ['enzyme', 'Her GALT enzyme is missing', 'Inherited.'], ['build', 'Galactose products build up', 'Liver, eyes, brain.'], ['infection', 'Damaged cells help E. coli thrive', 'Serious infection.']],
      clues: [['milk', 'Breastfeeding', 'lactose', 'Exposure.'], ['yellow', 'Jaundice', 'build', 'Liver injury.'], ['cataract', 'Cloudy eyes', 'build', 'Lens damage.'], ['ecoli', 'E. coli in blood', 'infection', 'Classic link.'], ['screen', 'Abnormal newborn screen', 'enzyme', 'Confirms.']],
      wrap: 'Milk sugar contains galactose, and Ottoline lacks the enzyme to process it. Galactose products build up and damage her liver and eyes, and weakened defenses let E. coli cause a serious infection.',
    },
    senior: {
      layers: [['galt', 'GALT deficiency', 'Galactose-1-phosphate accumulates.'], ['tox', 'Hepatotoxicity and galactitol in lens', 'Cataracts.'], ['sepsis', 'E. coli sepsis association', 'Impaired neutrophil function.'], ['long', 'Long-term issues despite diet', 'Ovarian insufficiency, speech and learning.']],
      clues: [['enz', 'Absent GALT activity', 'galt', 'Diagnostic.'], ['gal1p', 'High galactose-1-phosphate', 'galt', 'Toxic metabolite.'], ['bc', 'E. coli bacteremia', 'sepsis', 'Classic.'], ['inr', 'High INR', 'tox', 'Liver.'], ['red', 'Oil-drop cataracts', 'tox', 'Galactitol.']],
      wrap: 'Your model predicts rapid improvement with stopping lactose (soy formula), antibiotics and vitamin K; cataracts often clear; long-term developmental and ovarian monitoring.',
    },
  },
  ddx: {
    junior: { options: [
      ['gal', 'Can’t process milk sugar (galactosemia)', 'leading', 'Jaundice, cloudy eyes, E. coli.'],
      ['sepsis', 'Infection alone', 'possible', 'Doesn’t explain eyes and liver.'],
      ['jaundice', 'Normal newborn jaundice', 'unlikely', 'She’s too sick.'],
    ] },
    senior: { options: [
      ['gal', 'Classic galactosemia', 'leading', 'Classic.'],
      ['sepsis', 'Gram-negative sepsis alone', 'possible', 'Coexists.'],
      ['tyros', 'Tyrosinemia type 1', 'possible', 'Succinylacetone.'],
      ['hfi', 'Hereditary fructose intolerance', 'unlikely', 'Fructose exposure needed.'],
    ] },
  },
  labs: { r: [
    ['Total bilirubin (mixed)', '16', 'mg/dL', '—', 'high'],
    ['INR', '2.4', '', '0.9–1.2', 'high'],
    ['Blood culture', 'E. coli', '', 'no growth', 'abnormal'],
    ['GALT enzyme activity', 'Absent', '', 'normal', 'abnormal'],
    ['Urine reducing substances', 'Positive (non-glucose)', '', 'negative', 'abnormal'],
  ] },
  decision: {
    junior: ['What helps Ottoline?', [
      ['Stop breast milk and regular formula, switch to soy formula, give antibiotics and vitamin K', 'Exactly.', true],
      ['Keep breastfeeding', 'Lactose is the trigger.'],
      ['Lactose-free cow’s milk formula is always fine', 'Some still contain galactose; soy is standard.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Immediately stop lactose (soy-based formula), IV antibiotics for E. coli, vitamin K and FFP for coagulopathy, ophthalmology, lifelong galactose restriction, speech and developmental follow-up, ovarian function monitoring in girls', 'Correct.', true],
      ['Wait for enzyme confirmation before stopping milk', 'Stop on suspicion.'],
      ['Liver transplant', 'Not needed.'],
    ]],
    wrap: 'Ottoline improves within days of switching to soy formula and antibiotics. Her cataracts clear by 3 months.',
  },
  debrief: {
    science: 'Milk sugar (lactose) splits into glucose and galactose. GALT is needed to convert galactose for use. Without it, toxic galactose products damage the liver, lens and brain, and immune defenses weaken.',
    pearl: 'Newborn with jaundice, liver dysfunction, cataracts or E. coli sepsis after starting milk: stop lactose and test for galactosemia.',
    uncertainty: 'Even with early diet, some long-term problems still occur; why is unclear.',
    human: 'Ottoline’s mom grieved stopping breastfeeding. The team supported her feelings and her baby’s safety.',
    closing: 'Sometimes the safest milk is a different milk.',
  },
  founder: 'Teaching point: carbohydrate metabolism, newborn sepsis clues. Pairs with Kwesi (lactose intolerance) to contrast.',
});
