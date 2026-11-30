import { makeCase } from './kit';

// Toxicology cases, part A. Values are illustrative teaching values.

const ER = 'Emergency & Resuscitation';

export const SALICYLATE = makeCase({
  code: 'CASE-320', slug: 'salicylate', room: 'emergency-department', seniorOnly: true, emergency: true,
  title: 'Ringing Ears and Fast Breathing', summary: 'Fifteen-year-old Delphina has ringing in her ears, vomiting and is breathing fast and deep. She took many tablets of a wintergreen-flavored pain reliever for weeks of headaches.',
  specialty: 'Pediatric Emergency Medicine and Toxicology', system: ER, minutes: [20, 30],
  patient: { name: 'Delphina Ortega', age: 15, concern: 'Ringing ears, vomiting, fast breathing', interests: ['Volleyball', 'Sketching'] },
  art: 'a 15-year-old Latina teen girl on an emergency department stretcher breathing fast, a bottle of aspirin-containing pain tablets in a clear bag, a nurse hanging an IV bicarbonate drip, a toxicologist reviewing a blood gas',
  opening: {
    scene: 'Delphina has had headaches for weeks and has been taking an aspirin-containing headache powder many times a day. Today her ears are ringing, she’s vomiting and breathing fast and deep. She says she didn’t mean to hurt herself.',
    dialogue: 'My ears won’t stop ringing.',
    narrator: 'Aspirin poisoning first speeds breathing, then causes acid buildup in the blood. Chronic overuse can be as dangerous as a single large dose.',
    narratorRole: 'Toxicologist',
  },
  history: {
    min: 3,
    q: [
      ['What did you take, and for how long?', 'Headache powders with aspirin, several a day for 3 weeks.', 'Chronic salicylate toxicity.'],
      ['Any ringing in your ears?', 'Yes, loud.', 'Tinnitus is classic.'],
      ['Did you take anything else?', 'No.', 'Check acetaminophen too.'],
      ['Are you feeling safe? Did you want to hurt yourself?', 'No, I just wanted the headaches to stop.', 'Always screen for self-harm.'],
      ['Any confusion?', 'I feel foggy.', 'CNS toxicity is serious.'],
    ],
  },
  exam: {
    text: 'The toxicologist examines Delphina.',
    f: [['Breathing', 'Fast and deep', 'abnormal'], ['Temperature', '38.3 °C', 'high'], ['Alertness', 'Slightly confused', 'abnormal'], ['Skin', 'Sweaty', 'note'], ['Hearing', 'Reduced, ringing', 'abnormal']],
    junior: ['Why is she breathing so fast?', [
      ['Aspirin directly stimulates her breathing center and her body is fighting acid buildup', 'Right.', true],
      ['She has asthma', 'Not this.'],
      ['She’s anxious', 'It’s a toxic effect.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Chronic salicylate toxicity: mixed respiratory alkalosis and anion gap metabolic acidosis, tinnitus, hyperthermia, altered mental status', 'Correct.', true],
      ['DKA', 'Glucose normal; salicylate level high.'],
      ['Sepsis', 'Consider, but history points to salicylate.'],
    ]],
  },
  model: {
    junior: {
      layers: [['overuse', 'Too much aspirin over weeks', 'Builds up.'], ['breath', 'Aspirin stimulates the breathing center', 'Fast breathing.'], ['energy', 'It disrupts cell energy production', 'Acid, heat.'], ['brain', 'High levels affect the brain', 'Confusion.']],
      clues: [['powders', 'Headache powders daily', 'overuse', 'Source.'], ['ears', 'Ringing ears', 'overuse', 'Classic sign.'], ['fast', 'Fast deep breathing', 'breath', 'Stimulation.'], ['fever', 'Fever and sweating', 'energy', 'Heat from cells.'], ['foggy', 'Confused', 'brain', 'Danger sign.']],
      wrap: 'Delphina took too much aspirin over weeks. It stimulated her breathing center and disrupted energy production in her cells, causing acid, heat and confusion.',
    },
    senior: {
      layers: [['resp', 'Direct medullary stimulation', 'Respiratory alkalosis early.'], ['uncouple', 'Uncoupling of oxidative phosphorylation', 'Lactic acidosis, hyperthermia.'], ['ion', 'Ion trapping', 'Alkalinization traps salicylate in urine and out of brain.'], ['hd', 'Hemodialysis indications', 'AMS, high levels, renal failure, pulmonary edema.']],
      clues: [['abg', 'pH 7.44, PaCO2 22, HCO3 14', 'uncouple', 'Mixed disorder.'], ['ag', 'Anion gap 22', 'uncouple', 'Acidosis.'], ['level', 'Salicylate 55 mg/dL', 'hd', 'High with AMS.'], ['ams', 'Confusion', 'hd', 'Indication for dialysis.'], ['apap', 'Acetaminophen negative', 'resp', 'Co-ingestion excluded.']],
      wrap: 'Your model predicts improvement with urinary alkalinization and, given confusion, urgent hemodialysis; avoid intubation if possible because losing hyperventilation can worsen acidosis.',
    },
  },
  ddx: {
    junior: { options: [
      ['asa', 'Aspirin poisoning', 'leading', 'Ringing ears, fast breathing, many tablets.'],
      ['dka', 'Diabetes crisis', 'possible', 'Sugar test tells.'],
      ['infection', 'Serious infection', 'possible', 'Fever, but history fits aspirin.'],
    ] },
    senior: { options: [
      ['sal', 'Chronic salicylate toxicity', 'leading', 'Classic.'],
      ['dka', 'DKA', 'possible', 'Glucose, ketones.'],
      ['sepsis', 'Sepsis', 'possible', 'Cultures.'],
      ['toxalc', 'Toxic alcohol', 'possible', 'Osmolar gap.'],
    ] },
  },
  labs: { r: [
    ['Salicylate level', '55', 'mg/dL', '<30 therapeutic', 'high'],
    ['Blood gas', 'pH 7.44, PaCO2 22, HCO3 14', '', 'pH 7.35–7.45', 'abnormal'],
    ['Anion gap', '22', '', '8–16', 'high'],
    ['Glucose', '92', 'mg/dL', '70–110', 'normal'],
    ['Acetaminophen level', 'Undetectable', '', '—', 'normal'],
  ] },
  decision: {
    junior: ['What does Delphina need?', [
      ['IV fluids and medicine to help her kidneys remove aspirin, possibly dialysis, and help with her headaches and mental health check', 'Exactly.', true],
      ['More pain medicine', 'Avoid more aspirin.'],
      ['Go home and drink water', 'Dangerous.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['IV fluids with sodium bicarbonate to alkalinize urine (keep potassium normal), serial salicylate and gas every 2 hours, urgent nephrology for hemodialysis given altered mental status, avoid intubation if possible, glucose to brain support, poison control, mental health evaluation and headache plan', 'Correct.', true],
      ['Activated charcoal alone', 'Insufficient for chronic toxicity.'],
      ['Intubate early with low ventilation', 'Worsens acidosis.'],
    ]],
    wrap: 'Delphina has hemodialysis, and her confusion clears. A headache specialist helps with a safe plan for her migraines.',
  },
  debrief: {
    science: 'Aspirin stimulates the brainstem breathing center and disrupts how cells make energy, causing acid and heat. Making the urine alkaline traps salicylate so it’s excreted.',
    pearl: 'Tinnitus, fast breathing, vomiting and confusion: check salicylate. Chronic toxicity in a sicker patient can occur with lower levels than acute.',
    uncertainty: 'Exact level thresholds for dialysis vary by guideline.',
    human: 'Delphina was trying to manage pain alone. Better headache care prevents this.',
    closing: 'Over-the-counter doesn’t mean harmless.',
  },
  founder: 'Teaching point: acid-base and pharmacology (Senior Unit 7). Sensitive: includes self-harm screening; teacher guide notes. Pairs with Valeria (acetaminophen, CASE-075).',
});

export const IRON_TOX = makeCase({
  code: 'CASE-321', slug: 'iron-tox', room: 'emergency-department', emergency: true,
  title: 'The Prenatal Vitamins', summary: 'Two-year-old Malachi got into his mother’s prenatal vitamins. An hour later he’s vomiting blood-streaked fluid and has diarrhea. His X-ray shows pills in his stomach.',
  specialty: 'Pediatric Emergency Medicine and Toxicology', system: ER, minutes: [15, 25],
  patient: { name: 'Malachi Pierce', age: 2, concern: 'Vomiting and diarrhea after swallowing vitamins', interests: ['Toy cars', 'Stickers'] },
  art: 'a 2-year-old Black boy on his mother’s lap in an emergency department looking pale and tired, an empty prenatal vitamin bottle in a clear bag, an abdominal X-ray on screen showing small bright pills, a nurse starting an IV',
  opening: {
    scene: 'Malachi climbed onto the counter and opened his mother’s prenatal vitamins. She thinks up to 20 tablets are missing. An hour later he vomited twice, with streaks of blood, and had diarrhea.',
    dialogue: 'I thought vitamins were safe.',
    narrator: 'Iron is one of the most dangerous pediatric ingestions. Early GI symptoms can be followed by a deceptively quiet phase, then shock.',
    narratorRole: 'Toxicologist',
    speaker: 'Malachi’s mother',
  },
  history: {
    min: 3, speaker: 'Malachi’s mother',
    q: [
      ['How many tablets and what strength?', 'Up to 20, each with 27 mg of iron.', 'About 540 mg elemental; dose per kg matters.'],
      ['How much does he weigh?', '12 kg.', 'About 45 mg/kg: potentially serious.'],
      ['When did he swallow them?', 'About an hour ago.', 'Timing.'],
      ['Any blood in vomit or stool?', 'Some streaks in vomit.', 'GI injury.'],
      ['Any other medicines missing?', 'No.', 'Single agent.'],
    ],
  },
  exam: {
    text: 'The emergency physician examines Malachi.',
    f: [['Heart rate', '150', 'high'], ['Alertness', 'Tired', 'note'], ['Belly', 'Tender', 'abnormal'], ['Hydration', 'Dry', 'abnormal'], ['Blood pressure', '92/54', 'normal']],
    junior: ['Why can vitamins with iron be dangerous for toddlers?', [
      ['Too much iron damages the stomach and poisons cells throughout the body', 'Right.', true],
      ['Vitamins are always safe', 'Iron can be deadly.'],
      ['Only the sugar coating is harmful', 'No.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Significant iron ingestion (over 40 mg/kg elemental) with GI phase, radiopaque tablets on X-ray; check serum iron at 4 to 6 hours and acid-base', 'Correct.', true],
      ['Viral gastroenteritis', 'History of ingestion.'],
      ['Mild ingestion; discharge', 'Dose and symptoms are significant.'],
    ]],
  },
  model: {
    junior: {
      layers: [['swallow', 'Many iron tablets swallowed', 'Too much iron.'], ['gut', 'Iron burns the stomach lining', 'Vomiting blood.'], ['quiet', 'He may seem better for a while', 'Quiet phase.'], ['cells', 'Then iron poisons cells and causes shock', 'Danger.']],
      clues: [['bottle', 'Empty vitamin bottle', 'swallow', 'Source.'], ['blood', 'Blood in vomit', 'gut', 'Burned lining.'], ['xray', 'Pills on X-ray', 'swallow', 'Still in stomach.'], ['level', 'High iron level', 'cells', 'Toxic.'], ['acid', 'Acid in blood', 'cells', 'Cell damage.']],
      wrap: 'Malachi swallowed many iron tablets. Iron burned his stomach lining, and once absorbed it can poison cells throughout his body and cause shock, even after a quiet phase.',
    },
    senior: {
      layers: [['corrosive', 'Direct corrosive GI injury', 'Phase 1.'], ['latent', 'Latent phase', '6 to 24 hours, deceptive.'], ['mito', 'Mitochondrial toxicity and free radicals', 'Metabolic acidosis, shock.'], ['hep', 'Hepatic failure, later strictures', 'Phases 4 and 5.']],
      clues: [['dose', '45 mg/kg elemental iron', 'corrosive', 'Moderate-severe.'], ['fe', 'Serum iron 520 µg/dL at 4 hours', 'mito', 'Toxic.'], ['ag', 'Anion gap acidosis', 'mito', 'Cellular.'], ['xr', 'Radiopaque tablets', 'corrosive', 'Remaining in gut.'], ['glu', 'Hyperglycemia, leukocytosis', 'mito', 'Supportive.']],
      wrap: 'Your model predicts improvement with IV fluids, whole bowel irrigation for remaining pills and IV deferoxamine for high levels or systemic toxicity.',
    },
  },
  ddx: {
    junior: { options: [
      ['iron', 'Iron poisoning', 'leading', 'Vitamins missing, vomiting blood.'],
      ['virus', 'Stomach bug', 'unlikely', 'Clear ingestion history.'],
      ['other', 'Another medicine', 'possible', 'Check all bottles.'],
    ] },
    senior: { options: [
      ['fe', 'Iron toxicity', 'leading', 'Classic.'],
      ['coingest', 'Co-ingestion', 'possible', 'Ask.'],
      ['ge', 'Gastroenteritis', 'unlikely', 'History.'],
      ['intuss', 'Intussusception', 'unlikely', 'Different picture.'],
    ] },
  },
  labs: { r: [
    ['Serum iron (4 hours)', '520', 'µg/dL', '50–150', 'high'],
    ['Bicarbonate', '15', 'mmol/L', '20–28', 'low'],
    ['Glucose', '160', 'mg/dL', '70–110', 'high'],
    ['Abdominal X-ray', 'Several radiopaque tablets in stomach', '', '—', 'abnormal'],
  ] },
  decision: {
    junior: ['What helps Malachi?', [
      ['IV fluids, flushing pills out of the gut, and a medicine that binds iron', 'Exactly. Then safety caps and high shelves.', true],
      ['Activated charcoal', 'Doesn’t bind iron.'],
      ['Go home if he looks better', 'Quiet phase is deceptive.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['IV fluids, whole bowel irrigation with PEG for radiopaque tablets, IV deferoxamine for serum iron over 500 or systemic toxicity, monitor for shock, acidosis and liver injury, poison control; prevention counseling', 'Correct.', true],
      ['Activated charcoal', 'Ineffective for iron.'],
      ['Discharge after 2 hours if well', 'Unsafe with this dose.'],
    ]],
    wrap: 'Malachi receives deferoxamine and bowel irrigation. His acidosis resolves. His family moves all vitamins to a locked cabinet.',
  },
  debrief: {
    science: 'Iron is corrosive to the gut and, once absorbed in excess, damages mitochondria, causing acid buildup and shock. Deferoxamine binds iron so it can be excreted.',
    pearl: 'Iron ingestion over 40 mg/kg elemental, GI symptoms or radiopaque pills: treat as serious. Don’t be fooled by the latent phase. Charcoal doesn’t bind iron.',
    uncertainty: 'Exact deferoxamine thresholds vary.',
    human: 'Malachi’s mom didn’t know vitamins could be dangerous. Poison prevention starts with information.',
    closing: 'Child-resistant isn’t child-proof.',
  },
  founder: 'Teaching point: dose per kilogram, toxic phases (Senior Unit 7). Pairs with Kaito (iron deficiency) to contrast too little vs too much.',
});

export const ORGANOPHOSPHATE = makeCase({
  code: 'CASE-322', slug: 'organophosphate', room: 'emergency-department', emergency: true,
  title: 'Drooling, Sweating and Pinpoint Pupils', summary: 'Seven-year-old Tomás was playing near a farm shed. Now he’s drooling, sweating, vomiting, has diarrhea and pinpoint pupils. His muscles are twitching.',
  specialty: 'Pediatric Emergency Medicine and Toxicology', system: ER, minutes: [20, 30],
  patient: { name: 'Tomás Ibarra', age: 7, concern: 'Drooling, sweating, vomiting, twitching', interests: ['Tractors', 'Soccer'] },
  art: 'a 7-year-old Mexican American boy on an emergency department stretcher drooling and sweating with tiny pupils, staff in gowns and gloves, his clothing removed and bagged, an atropine syringe being prepared',
  opening: {
    scene: 'Tomás was playing near a shed on the farm where his father works. An hour later he’s drooling, sweating heavily, vomiting, has diarrhea and wet his pants. His pupils are tiny and his muscles twitch. He’s wheezing.',
    dialogue: 'He was playing with an old spray bottle in the shed.',
    narrator: 'Some pesticides block the enzyme that breaks down acetylcholine. The nervous system floods with signals.',
    narratorRole: 'Toxicologist',
    speaker: 'Tomás’s father',
  },
  history: {
    min: 3, speaker: 'Tomás’s father',
    q: [
      ['What was in the spray bottle?', 'An insecticide for the crops.', 'Organophosphate.'],
      ['Did he drink it or spill it on himself?', 'Spilled on his shirt and hands.', 'Skin absorption.'],
      ['How long ago?', 'About an hour.', 'Timing.'],
      ['Has he had a seizure?', 'Not yet.', 'Risk.'],
      ['Has anyone else been exposed?', 'I washed his hands without gloves.', 'Secondary exposure.'],
    ],
  },
  exam: {
    text: 'The team examines Tomás.',
    f: [['Pupils', 'Pinpoint', 'abnormal'], ['Secretions', 'Drooling, tearing, sweating', 'abnormal'], ['Lungs', 'Wheezing and wet sounds', 'abnormal'], ['Heart rate', '54', 'low'], ['Muscles', 'Twitching, weak', 'abnormal']],
    junior: ['What should staff do first to protect themselves?', [
      ['Wear protective gear and remove and bag his clothes, then wash his skin', 'Right. Decontamination protects everyone.', true],
      ['Nothing; it’s not contagious', 'Chemicals on skin can spread.'],
      ['Wait for test results', 'Act now.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Organophosphate poisoning: cholinergic toxidrome (muscarinic: secretions, bronchorrhea, bradycardia, miosis; nicotinic: fasciculations, weakness)', 'Correct.', true],
      ['Opioid overdose', 'Miosis but dry, no secretions.'],
      ['Asthma attack', 'Doesn’t explain secretions and miosis.'],
    ]],
  },
  model: {
    junior: {
      layers: [['ach', 'Acetylcholine is a nerve signal chemical', 'Muscles, glands.'], ['enzyme', 'An enzyme normally clears it', 'Acetylcholinesterase.'], ['block', 'The pesticide blocks that enzyme', 'Signals pile up.'], ['flood', 'Too many signals: drooling, sweating, twitching', 'Wet and weak.']],
      clues: [['spray', 'Insecticide spill', 'block', 'Source.'], ['drool', 'Drooling and sweating', 'flood', 'Glands overactive.'], ['pupils', 'Tiny pupils', 'flood', 'Overstimulation.'], ['twitch', 'Twitching', 'flood', 'Muscles.'], ['slow', 'Slow heart', 'flood', 'Vagus overstimulated.']],
      wrap: 'Acetylcholine is a nerve signal normally cleared by an enzyme. The pesticide blocked that enzyme, so signals piled up, making Tomás drool, sweat, twitch and wheeze.',
    },
    senior: {
      layers: [['ache', 'Irreversible acetylcholinesterase inhibition', 'Phosphorylation, aging.'], ['musc', 'Muscarinic excess', 'Bronchorrhea, bradycardia (main killers).'], ['nic', 'Nicotinic excess', 'Fasciculations, paralysis.'], ['tx', 'Atropine and pralidoxime', 'Block receptors, reactivate enzyme.']],
      clues: [['brx', 'Bronchorrhea and wheeze', 'musc', 'Dangerous.'], ['brady', 'Bradycardia', 'musc', 'Vagal.'], ['fasc', 'Fasciculations', 'nic', 'Nicotinic.'], ['rbc', 'Low RBC cholinesterase', 'ache', 'Confirms.'], ['dermal', 'Skin exposure', 'ache', 'Absorption route.']],
      wrap: 'Your model predicts drying of secretions with repeated atropine doses titrated to dry lungs, plus pralidoxime early before enzyme aging, and benzodiazepines for seizures.',
    },
  },
  ddx: {
    junior: { options: [
      ['op', 'Pesticide poisoning', 'leading', 'Drooling, tiny pupils, twitching after spray.'],
      ['opioid', 'Opioid overdose', 'possible', 'Tiny pupils, but dry.'],
      ['asthma', 'Asthma', 'unlikely', 'Doesn’t explain everything.'],
    ] },
    senior: { options: [
      ['op', 'Organophosphate toxicity', 'leading', 'Classic.'],
      ['carbamate', 'Carbamate toxicity', 'possible', 'Reversible; shorter.'],
      ['nicotine', 'Nicotine toxicity', 'possible', 'E-liquid.'],
      ['opioid', 'Opioid toxicity', 'possible', 'No secretions.'],
    ] },
  },
  labs: { r: [
    ['RBC cholinesterase activity', 'Very low', '', 'normal', 'low'],
    ['Oxygen saturation', '89%', '', '>95%', 'low'],
    ['Glucose', 'Normal', '', 'normal', 'normal'],
  ] },
  decision: {
    junior: ['What helps Tomás right now?', [
      ['Remove his clothes and wash his skin, oxygen, and an antidote (atropine) to dry the secretions, plus another to restart the enzyme', 'Exactly.', true],
      ['Breathing treatments only', 'Not enough.'],
      ['Wait to see', 'Dangerous.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['PPE and decontamination, airway and oxygen, IV atropine doubled every 5 minutes until lungs dry and heart rate adequate, pralidoxime infusion, benzodiazepine for seizures, avoid succinylcholine; check father for exposure; report to poison control and occupational health', 'Correct.', true],
      ['Atropine single small dose', 'Often need large, repeated doses.'],
      ['Succinylcholine for intubation', 'Prolonged paralysis.'],
    ]],
    wrap: 'Tomás needs several doses of atropine and pralidoxime. His secretions dry, and he recovers in the ICU. The farm locks up pesticides.',
  },
  debrief: {
    science: 'Acetylcholine carries signals to glands and muscles. Organophosphates block the enzyme that clears it, so glands pour out fluid, airways fill and muscles twitch then weaken. Atropine blocks the gland effects; pralidoxime can reactivate the enzyme.',
    pearl: 'Wet patient with pinpoint pupils, slow heart and fasciculations: cholinergic toxidrome. Decontaminate, then large doses of atropine for secretions.',
    uncertainty: 'The benefit of pralidoxime varies by pesticide type.',
    human: 'Tomás’s father felt responsible. The team helped him plan safer storage.',
    closing: 'Toxidromes are patterns you can recognize.',
  },
  founder: 'Teaching point: neurotransmitters and enzymes (Junior Unit 3, Senior Unit 7). Atlas: toxidrome table (own words). Pairs with anticholinergic case (opposite).',
});

export const TCA = makeCase({
  code: 'CASE-323', slug: 'tca', room: 'emergency-department', seniorOnly: true, emergency: true,
  title: 'A Wide QRS After Grandma’s Pills', summary: 'Three-year-old Imogen swallowed pills from her grandmother’s pill box. Now she’s drowsy, has a fast heart rate and the ECG shows wide complexes.',
  specialty: 'Pediatric Emergency Medicine and Toxicology', system: ER, minutes: [20, 25],
  patient: { name: 'Imogen Hartley', age: 3, concern: 'Drowsy with abnormal heart rhythm after swallowing pills', interests: ['Dolls', 'Bubbles'] },
  art: 'a 3-year-old white girl lying drowsy on an emergency department bed with a cardiac monitor showing wide complexes, a weekly pill organizer in a clear bag, a nurse pushing IV sodium bicarbonate, her grandmother beside her',
  opening: {
    scene: 'Imogen was visiting her grandmother and opened a weekly pill organizer. Several of grandma’s amitriptyline tablets for nerve pain are missing. An hour later she’s drowsy, flushed, her pupils are large and her heart is racing.',
    dialogue: 'I didn’t think she could open the box.',
    narrator: 'A single adult tablet of some medicines can be dangerous to a toddler. This one affects the heart’s electrical system.',
    narratorRole: 'Toxicologist',
    speaker: 'Imogen’s grandmother',
  },
  history: {
    min: 3, speaker: 'Imogen’s grandmother',
    q: [
      ['Which medicine is missing?', 'Amitriptyline, for my nerve pain.', 'Tricyclic antidepressant.'],
      ['How many?', 'Maybe three 50 mg tablets.', 'Toxic dose for a toddler.'],
      ['When?', 'About an hour ago.', 'Timing.'],
      ['Any seizures?', 'Not yet.', 'Risk.'],
      ['Other medicines in the box?', 'Blood pressure pills.', 'Possible co-ingestion.'],
    ],
  },
  exam: {
    text: 'The emergency physician examines Imogen.',
    f: [['Heart rate', '168', 'high'], ['Pupils', 'Large', 'abnormal'], ['Skin', 'Flushed, dry', 'abnormal'], ['Alertness', 'Drowsy', 'abnormal'], ['ECG', 'QRS 130 ms, tall R in aVR', 'abnormal']],
    junior: ['Why is the ECG so important here?', [
      ['This medicine can block the heart’s electrical signals and cause dangerous rhythms', 'Right.', true],
      ['It isn’t important', 'It’s critical.'],
      ['To check for a heart attack', 'Not this.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Tricyclic antidepressant toxicity with sodium channel blockade (QRS over 100 ms, terminal R in aVR) and anticholinergic signs', 'Correct.', true],
      ['Simple anticholinergic toxicity', 'Wide QRS indicates sodium channel blockade.'],
      ['SVT', 'Wide complexes and drug history.'],
    ]],
  },
  model: {
    junior: {
      layers: [['drug', 'An adult antidepressant in a small body', 'High dose.'], ['sodium', 'It blocks sodium channels in the heart', 'Slow electrical spread.'], ['wide', 'Heartbeats look wide on ECG', 'Dangerous rhythms.'], ['brain', 'It also makes her drowsy and can cause seizures', 'Brain.']],
      clues: [['box', 'Pills missing', 'drug', 'Source.'], ['qrs', 'Wide QRS', 'wide', 'Sodium block.'], ['pupils', 'Big pupils', 'drug', 'Anticholinergic.'], ['flush', 'Flushed and dry', 'drug', 'Anticholinergic.'], ['drowsy', 'Drowsy', 'brain', 'CNS.']],
      wrap: 'Imogen swallowed an adult antidepressant that blocks sodium channels in her heart, slowing electrical signals so beats look wide and can become dangerous. It also makes her drowsy.',
    },
    senior: {
      layers: [['nachan', 'Fast sodium channel blockade', 'QRS widening, ventricular arrhythmias.'], ['antichol', 'Antimuscarinic effects', 'Tachycardia, mydriasis, dry skin.'], ['alpha', 'Alpha-blockade', 'Hypotension.'], ['bicarb', 'Sodium bicarbonate', 'Sodium load and alkalinization.']],
      clues: [['qrsl', 'QRS 130 ms', 'nachan', 'Over 100 predicts seizures; over 160 arrhythmias.'], ['avr', 'Terminal R in aVR', 'nachan', 'Classic.'], ['bp', 'BP 82/48', 'alpha', 'Hypotension.'], ['mydr', 'Mydriasis', 'antichol', 'Sign.'], ['narrow', 'QRS narrows after bicarbonate', 'bicarb', 'Response.']],
      wrap: 'Your model predicts QRS narrowing with sodium bicarbonate boluses then infusion (target pH 7.45 to 7.55), benzodiazepines for seizures, and ICU monitoring.',
    },
  },
  ddx: {
    junior: { options: [
      ['tca', 'Antidepressant poisoning', 'leading', 'Grandma’s pills, wide QRS.'],
      ['heart', 'Heart disease', 'unlikely', 'History points to pills.'],
      ['infection', 'Infection', 'unlikely', 'Sudden after pills.'],
    ] },
    senior: { options: [
      ['tca', 'TCA toxicity', 'leading', 'Classic.'],
      ['dph', 'Diphenhydramine toxicity', 'possible', 'Also widens QRS at high doses.'],
      ['ccb', 'Calcium channel blocker co-ingestion', 'cantmiss', 'Bradycardia, hyperglycemia.'],
      ['cocaine', 'Cocaine', 'unlikely', 'Exposure history.'],
    ] },
  },
  labs: { r: [
    ['ECG', 'QRS 130 ms, terminal R wave in aVR', '', 'QRS <90 ms', 'abnormal'],
    ['Blood gas', 'pH 7.31', '', '7.35–7.45', 'low'],
    ['Urine drug screen', 'Tricyclic positive', '', 'negative', 'abnormal'],
    ['Blood pressure', '82/48', 'mmHg', '>90/55', 'low'],
  ] },
  decision: {
    junior: ['What helps Imogen?', [
      ['A medicine (sodium bicarbonate) that protects the heart, close heart monitoring and seizure care', 'Exactly.', true],
      ['Make her vomit', 'Dangerous.'],
      ['Wait and watch at home', 'Needs ICU.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Sodium bicarbonate 1 to 2 mEq/kg boluses for QRS over 100 ms, then infusion; benzodiazepines for seizures; fluids then norepinephrine for hypotension; avoid class IA/IC antiarrhythmics and physostigmine; consider lipid emulsion if refractory; ICU; safe storage counseling', 'Correct.', true],
      ['Physostigmine for anticholinergic signs', 'Contraindicated in TCA toxicity.'],
      ['Procainamide for wide complex', 'Worsens sodium blockade.'],
    ]],
    wrap: 'Imogen’s QRS narrows after bicarbonate. She’s monitored in the ICU and goes home two days later. Grandma gets a locking pill box.',
  },
  debrief: {
    science: 'Tricyclic antidepressants block fast sodium channels in the heart, slowing electrical conduction and widening the QRS. Bicarbonate adds sodium and raises pH, helping overcome the block.',
    pearl: 'Toddler ingestion with wide QRS and anticholinergic signs: think TCA. Give bicarbonate for QRS over 100 ms. One adult pill can be dangerous.',
    uncertainty: 'Lipid emulsion’s role is still being studied.',
    human: 'Imogen’s grandmother felt terrible. The team focused on safety steps instead of blame.',
    closing: 'Some adult pills are dangerous even in tiny numbers.',
  },
  founder: 'Teaching point: cardiac action potential and sodium channels (Senior Unit 9). Future SVG: cardiac action potential adapted from the Froberg tox deck (credit adaptation). Pairs with Moses (hyperkalemia) for an ECG conference.',
});

export const TOXIC_ALCOHOL = makeCase({
  code: 'CASE-324', slug: 'toxic-alcohol', room: 'emergency-department', seniorOnly: true, emergency: true,
  title: 'The Sweet-Tasting Drink From the Garage', summary: 'Sixteen-year-old Rhett drank from a jug in the garage on a dare. Hours later he’s confused, breathing fast, and his blood is very acidic. The jug held antifreeze.',
  specialty: 'Pediatric Emergency Medicine and Toxicology', system: ER, minutes: [20, 30],
  patient: { name: 'Rhett Coleman', age: 16, concern: 'Confusion and fast breathing after drinking from a garage jug', interests: ['Car repair', 'Baseball'] },
  art: 'a 16-year-old white teen boy on an emergency department stretcher looking confused, a jug of green antifreeze in a clear bag, a nurse hanging an IV fomepizole infusion, a nephrologist preparing for dialysis',
  opening: {
    scene: 'Rhett and friends were in a garage. On a dare, he drank several gulps from a jug of green liquid that tasted sweet. He felt drunk at first. Eight hours later he’s confused, vomiting and breathing fast.',
    dialogue: 'It tasted sweet. I thought it was a joke.',
    narrator: 'Some alcohols are harmless at first; their breakdown products are what poison the body.',
    narratorRole: 'Toxicologist',
  },
  history: {
    min: 3,
    q: [
      ['What was in the jug?', 'Green stuff, sweet. Maybe antifreeze.', 'Ethylene glycol.'],
      ['When did you drink it?', 'About 8 hours ago.', 'Metabolites forming.'],
      ['Did you feel drunk at first?', 'Yes.', 'Parent alcohol effect.'],
      ['Any vision changes?', 'No.', 'Methanol affects vision.'],
      ['Did you drink regular alcohol too?', 'No.', 'Ethanol slows metabolism.'],
    ],
  },
  exam: {
    text: 'The emergency physician examines Rhett.',
    f: [['Breathing', 'Fast and deep', 'abnormal'], ['Alertness', 'Confused', 'abnormal'], ['Vision', 'Normal', 'normal'], ['Heart rate', '122', 'high'], ['Urine', 'Glows under ultraviolet light (some antifreeze dyes)', 'note']],
    junior: ['Why did he feel fine at first and worse later?', [
      ['The body breaks antifreeze down into acids that are toxic', 'Right. The breakdown products do the harm.', true],
      ['He’s just tired', 'No.'],
      ['It wore off', 'It got worse.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Ethylene glycol poisoning: high anion gap metabolic acidosis with elevated osmolar gap (early), calcium oxalate crystals, risk of kidney failure', 'Correct.', true],
      ['Methanol poisoning', 'Visual symptoms, formic acid.'],
      ['Ethanol intoxication', 'Doesn’t cause severe acidosis.'],
    ]],
  },
  model: {
    junior: {
      layers: [['eg', 'Antifreeze contains ethylene glycol', 'Sweet.'], ['enzyme', 'The liver enzyme breaks it down', 'Alcohol dehydrogenase.'], ['acids', 'Into toxic acids', 'Glycolic and oxalic.'], ['kidney', 'Crystals damage the kidneys', 'Kidney failure.']],
      clues: [['sweet', 'Sweet taste', 'eg', 'Antifreeze.'], ['drunk', 'Drunk feeling first', 'eg', 'Parent alcohol.'], ['acid', 'Very acidic blood', 'acids', 'Breakdown products.'], ['crystals', 'Crystals in urine', 'kidney', 'Oxalate.'], ['osm', 'Osmolar gap', 'eg', 'Unmetabolized alcohol.']],
      wrap: 'Antifreeze contains ethylene glycol. Rhett’s liver broke it down into toxic acids that made his blood acidic and formed crystals that can damage his kidneys.',
    },
    senior: {
      layers: [['adh', 'Alcohol dehydrogenase metabolism', 'Glycolaldehyde, glycolic acid.'], ['oxalate', 'Oxalic acid and calcium oxalate', 'Renal tubular injury, hypocalcemia.'], ['gaps', 'Osmolar gap early, anion gap later', 'Time course.'], ['block', 'Fomepizole blocks ADH', 'Plus dialysis removes parent and acids.']],
      clues: [['og', 'Osmolar gap 28', 'gaps', 'Early.'], ['ag', 'Anion gap 30', 'gaps', 'Later.'], ['ox', 'Calcium oxalate crystals', 'oxalate', 'Classic.'], ['ca', 'Low calcium', 'oxalate', 'Bound.'], ['cr', 'Rising creatinine', 'oxalate', 'Kidney injury.']],
      wrap: 'Your model predicts recovery with fomepizole, bicarbonate and hemodialysis; kidney function usually recovers with timely treatment.',
    },
  },
  ddx: {
    junior: { options: [
      ['eg', 'Antifreeze poisoning', 'leading', 'Sweet green liquid, acid, crystals.'],
      ['alcohol', 'Regular alcohol', 'unlikely', 'Doesn’t make blood this acidic.'],
      ['dka', 'Diabetes crisis', 'possible', 'Sugar test tells.'],
    ] },
    senior: { options: [
      ['eg', 'Ethylene glycol', 'leading', 'Classic.'],
      ['meoh', 'Methanol', 'possible', 'Vision changes.'],
      ['sal', 'Salicylate', 'possible', 'Tinnitus, level.'],
      ['dka', 'DKA', 'possible', 'Glucose, ketones.'],
      ['lactic', 'Lactic acidosis', 'possible', 'Lactate.'],
    ] },
  },
  labs: { r: [
    ['Blood gas', 'pH 7.12, HCO3 8', '', 'pH 7.35–7.45', 'abnormal'],
    ['Anion gap', '30', '', '8–16', 'high'],
    ['Osmolar gap', '28', '', '<10', 'high'],
    ['Urinalysis', 'Calcium oxalate crystals', '', 'none', 'abnormal'],
    ['Creatinine', '1.6', 'mg/dL', '0.6–1.1', 'high'],
    ['Ethylene glycol level', 'High', '', 'none', 'high'],
  ] },
  decision: {
    junior: ['What helps Rhett?', [
      ['An antidote that stops the body making toxic acids, and dialysis to clean his blood', 'Exactly.', true],
      ['Make him vomit', 'Too late and unsafe.'],
      ['Sleep it off', 'Dangerous.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['IV fomepizole immediately, sodium bicarbonate for acidosis, hemodialysis for severe acidosis or kidney injury, thiamine and pyridoxine, calcium only if symptomatic, ICU, poison control; substance and peer-pressure counseling', 'Correct.', true],
      ['Activated charcoal', 'Doesn’t bind alcohols.'],
      ['Wait for level before fomepizole', 'Start on suspicion.'],
    ]],
    wrap: 'Rhett receives fomepizole and dialysis. His kidneys recover over two weeks. He and his friends talk with a counselor about dares.',
  },
  debrief: {
    science: 'Ethylene glycol itself is mostly intoxicating, but liver enzymes turn it into acids that cause severe acidosis and oxalate crystals that damage the kidneys. Fomepizole blocks the first enzyme.',
    pearl: 'Unexplained high anion gap acidosis, especially with an osmolar gap or oxalate crystals: think toxic alcohol. Start fomepizole early.',
    uncertainty: 'Osmolar gap can be normal late in poisoning, so it can’t rule it out.',
    human: 'Rhett regretted the dare. The team treated him with respect and focused on safety.',
    closing: 'The poison can be what the body makes from it.',
  },
  founder: 'Teaching point: metabolism creating toxins, anion and osmolar gaps (Senior Unit 7). Pairs with Delphina (salicylate) for an acidosis conference.',
});
