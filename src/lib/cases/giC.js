import { makeCase } from './kit';

// Digestive system cases, part C: colitis, food intolerance, pancreas and diarrhea. Values are illustrative teaching values.

const GI = 'Digestive System';

export const UC = makeCase({
  code: 'CASE-218', slug: 'uc', room: 'childrens-clinic',
  title: 'Bloody Diarrhea for Six Weeks', summary: 'Fifteen-year-old Shreya has had bloody diarrhea, urgency and cramps for six weeks. Stool cultures are negative. Her colon is inflamed from the bottom up.',
  specialty: 'Pediatric Gastroenterology', system: GI, minutes: [20, 30],
  patient: { name: 'Shreya Iyer', age: 15, concern: 'Bloody diarrhea and urgency', interests: ['Classical dance', 'Debate'] },
  art: 'a 15-year-old Indian American teen girl looking tired in a children’s clinic, a gastroenterologist showing her and her mother a colonoscopy image with continuous red inflamed lining, a school planner on her lap',
  opening: {
    scene: 'Shreya has had 6 to 8 loose, bloody stools a day for six weeks, with urgency that wakes her at night and cramps before each one. She’s missed dance practice and school. Stool tests for infections were negative.',
    dialogue: 'I map out every bathroom before I leave the house.',
    narrator: 'Weeks of bloody diarrhea without infection point to inflammation that starts in the rectum and spreads upward.',
    narratorRole: 'Pediatric gastroenterologist',
  },
  history: {
    min: 3,
    q: [
      ['How many stools a day?', 'Six to eight, with blood.', 'Severity.'],
      ['Do you wake up at night to go?', 'Yes.', 'Nocturnal stools suggest organic disease.'],
      ['Any recent antibiotics or travel?', 'No.', 'C. difficile and infection less likely.'],
      ['Any weight loss?', '3 kg.', 'Moderate.'],
      ['Any joint, skin or eye problems?', 'No.', 'Extraintestinal check.'],
    ],
  },
  exam: {
    text: 'The gastroenterologist examines Shreya.',
    f: [['Heart rate', '102', 'high'], ['Belly', 'Mild tenderness in lower left', 'abnormal'], ['Perianal', 'Normal', 'normal'], ['Mouth', 'No ulcers', 'normal'], ['Color', 'Pale', 'note']],
    junior: ['How is UC different from Crohn disease?', [
      ['UC affects only the colon, starting at the rectum and continuing up without skipping', 'Right. Continuous and colon-only.', true],
      ['UC affects the mouth', 'That’s Crohn.'],
      ['They’re identical', 'They differ in pattern and depth.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Moderate ulcerative colitis (PUCAI in moderate range) after excluding infection', 'Correct.', true],
      ['Infectious colitis', 'Cultures and C. difficile negative; duration too long.'],
      ['Crohn colitis', 'Possible; histology and distribution help.'],
    ]],
  },
  model: {
    junior: {
      layers: [['immune', 'The immune system attacks the colon lining', 'Chronic.'], ['rectum', 'It starts at the rectum', 'And spreads up.'], ['ulcers', 'The surface gets raw and bleeds', 'Bloody diarrhea.'], ['urgency', 'An inflamed rectum feels full all the time', 'Urgency.']],
      clues: [['blood', 'Bloody diarrhea', 'ulcers', 'Raw lining.'], ['night', 'Waking at night', 'immune', 'Real inflammation.'], ['neg', 'Negative infection tests', 'immune', 'Not infection.'], ['scope', 'Continuous inflammation from rectum up', 'rectum', 'Pattern.'], ['urge', 'Sudden urges', 'urgency', 'Inflamed rectum.']],
      wrap: 'Shreya’s immune system attacks the lining of her colon, starting at the rectum and spreading upward without skips. The raw lining bleeds, and her inflamed rectum makes her feel she needs to go all the time.',
    },
    senior: {
      layers: [['mucosal', 'Mucosal-limited inflammation', 'Crypt abscesses.'], ['cont', 'Continuous from rectum proximally', 'Pancolitis common in children.'], ['ext', 'Extraintestinal and PSC risk', 'Check liver tests.'], ['tox', 'Acute severe colitis risk', 'Toxic megacolon.']],
      clues: [['endo', 'Continuous inflammation rectum to transverse colon', 'cont', 'Extensive.'], ['bx', 'Crypt abscesses, no granulomas', 'mucosal', 'UC histology.'], ['calp', 'Calprotectin 900', 'mucosal', 'Inflammation.'], ['ggt', 'Normal GGT', 'ext', 'No PSC sign.'], ['cdiff', 'C. difficile negative', 'mucosal', 'Excluded.']],
      wrap: 'Your model predicts response to induction therapy (oral steroids or, for some, biologics) followed by maintenance (5-ASA or advanced therapy); colectomy is curative for colon disease if medicines fail.',
    },
  },
  ddx: {
    junior: { options: [
      ['uc', 'Ulcerative colitis', 'leading', 'Weeks of bloody diarrhea, no infection.'],
      ['infect', 'Gut infection', 'possible', 'Tests were negative.'],
      ['crohn', 'Crohn disease', 'possible', 'Can also cause colitis.'],
    ] },
    senior: { options: [
      ['uc', 'Ulcerative colitis', 'leading', 'Classic.'],
      ['cd', 'Crohn colitis', 'possible', 'Skip lesions, granulomas.'],
      ['cdi', 'C. difficile colitis', 'possible', 'Test.'],
      ['infect', 'Bacterial colitis', 'possible', 'Cultures.'],
      ['hsp', 'IgA vasculitis', 'unlikely', 'Rash, joints.'],
    ] },
  },
  labs: { r: [
    ['Hemoglobin', '10.4', 'g/dL', '12–16', 'low'],
    ['CRP', '2.6', 'mg/dL', '<1', 'high'],
    ['Albumin', '3.3', 'g/dL', '3.5–5', 'low'],
    ['Fecal calprotectin', '900', 'µg/g', '<50', 'high'],
    ['Stool culture and C. difficile', 'Negative', '', 'negative', 'normal'],
    ['Colonoscopy', 'Continuous inflammation from rectum to mid-colon; crypt abscesses', '', '—', 'abnormal'],
  ] },
  decision: {
    junior: ['What helps Shreya?', [
      ['Medicine to calm the colon, then daily medicine to keep it calm, plus school support', 'Exactly.', true],
      ['Antibiotics', 'Not an infection.'],
      ['Stop eating', 'Nutrition matters.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Induction with oral corticosteroids (or biologic if high-risk), transition to maintenance (mesalamine or advanced therapy), iron, VTE awareness if severe, school accommodations (bathroom access), mental health support', 'Correct.', true],
      ['Long-term steroids for maintenance', 'Harmful.'],
      ['Colectomy now', 'Reserved for refractory or severe disease.'],
    ]],
    wrap: 'Shreya’s bleeding stops within two weeks of steroids, and she starts mesalamine for maintenance. She returns to dance with a 504 plan for bathroom access.',
  },
  debrief: {
    science: 'Ulcerative colitis is immune inflammation limited to the inner lining of the colon. It starts at the rectum and spreads upward continuously, causing ulcers that bleed and an inflamed rectum that causes urgency.',
    pearl: 'Bloody diarrhea for more than a couple of weeks with negative infection tests: think IBD. UC is continuous and colon-only; Crohn is patchy, deep and can affect any part of the gut.',
    uncertainty: 'Children with UC more often have extensive disease than adults; long-term choices between medicines and surgery are personal.',
    human: 'Shreya hid her symptoms out of embarrassment. Her care plan included talking to her school counselor.',
    closing: 'Where inflammation lives shapes the treatment.',
  },
  founder: 'Teaching point: IBD comparison. Pairs with Haruto (Crohn, CASE-217).',
});

export const LACTOSE = makeCase({
  code: 'CASE-219', slug: 'lactose', room: 'childrens-clinic',
  title: 'Gas After Ice Cream', summary: 'Eleven-year-old Kwesi gets bloating, gas and loose stools an hour after milk or ice cream. His family wonders if it’s an allergy.',
  specialty: 'General Pediatrics', system: GI, minutes: [10, 15],
  patient: { name: 'Kwesi Asante-Boateng', age: 11, concern: 'Bloating, gas and loose stools after dairy', interests: ['Soccer', 'Science fair'] },
  art: 'an 11-year-old Ghanaian American boy in a soccer jersey sitting in a children’s clinic, a food diary in his lap with ice cream and milk circled, a pediatrician pointing to a simple drawing of lactase cutting a sugar molecule',
  opening: {
    scene: 'Kwesi drank milk fine as a young child. Over the past year, he gets bloating, gas and loose stools about an hour after milk, cereal with milk or ice cream. Yogurt and cheese bother him less. He’s growing well.',
    dialogue: 'Every time we get ice cream, I regret it.',
    narrator: 'Many people slowly lose the enzyme that digests milk sugar after early childhood. That’s an intolerance, not an allergy.',
    narratorRole: 'Pediatrician',
  },
  history: {
    min: 3,
    q: [
      ['How soon after dairy do symptoms start?', 'About an hour.', 'Fermentation timing.'],
      ['Any hives, swelling or vomiting?', 'No.', 'Not IgE allergy.'],
      ['Do yogurt and hard cheese bother you?', 'Not much.', 'Lower lactose.'],
      ['Any blood in stool or weight loss?', 'No.', 'No red flags.'],
      ['Do family members have this?', 'My parents avoid milk.', 'Lactase non-persistence is common in many ancestries.'],
    ],
  },
  exam: {
    text: 'The pediatrician examines Kwesi.',
    f: [['Growth', 'Normal', 'normal'], ['Belly', 'Soft, not tender', 'normal'], ['Skin', 'Normal', 'normal']],
    junior: ['What’s the difference between lactose intolerance and milk allergy?', [
      ['Intolerance is a digestion problem with milk sugar; allergy is the immune system reacting to milk protein', 'Right. Different cause, different risk.', true],
      ['They’re the same', 'They aren’t.'],
      ['Intolerance is more dangerous', 'Allergy can be dangerous; intolerance is uncomfortable.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Primary lactase non-persistence (adult-type hypolactasia) with dose-dependent symptoms', 'Correct.', true],
      ['IgE milk allergy', 'No allergic signs.'],
      ['Celiac disease', 'Consider if weight loss or other signs; can cause secondary lactase deficiency.'],
    ]],
  },
  model: {
    junior: {
      layers: [['lactase', 'Lactase enzyme cuts milk sugar into smaller sugars', 'In the small intestine.'], ['drop', 'Lactase levels dropped after early childhood', 'Common.'], ['bacteria', 'Undigested lactose reaches gut bacteria', 'They ferment it.'], ['gas', 'Gas, bloating and loose stools', 'Uncomfortable but not dangerous.']],
      clues: [['hour', 'Symptoms an hour after', 'bacteria', 'Fermentation time.'], ['yogurt', 'Yogurt is OK', 'lactase', 'Less lactose.'], ['family', 'Parents avoid milk', 'drop', 'Inherited pattern.'], ['nohives', 'No hives', 'gas', 'Not allergy.'], ['breath', 'High hydrogen on breath test', 'bacteria', 'Fermentation.']],
      wrap: 'Kwesi’s lactase enzyme decreased after early childhood, which is common. Undigested milk sugar reaches gut bacteria, which ferment it into gas, causing bloating and loose stools.',
    },
    senior: {
      layers: [['lct', 'Lactase non-persistence (LCT regulation)', 'Most of the world’s population.'], ['osm', 'Osmotic effect of unabsorbed lactose', 'Water into lumen.'], ['ferment', 'Colonic fermentation', 'H2, CO2, short-chain fatty acids.'], ['dose', 'Dose-dependent symptoms', 'Small amounts often tolerated.']],
      clues: [['h2', 'Breath hydrogen rise after lactose', 'ferment', 'Diagnostic.'], ['ph', 'Acidic stools', 'ferment', 'Fermentation.'], ['tol', 'Tolerates cheese', 'dose', 'Low lactose.'], ['ancestry', 'West African ancestry', 'lct', 'High prevalence.'], ['growth', 'Normal growth', 'lct', 'Primary, benign.']],
      wrap: 'Your model predicts symptom relief with lactose reduction, lactase supplements or lactose-free milk, while keeping calcium and vitamin D intake adequate.',
    },
  },
  ddx: {
    junior: { options: [
      ['li', 'Lactose intolerance', 'leading', 'Gas and loose stools an hour after milk.'],
      ['allergy', 'Milk allergy', 'unlikely', 'No hives or swelling.'],
      ['ibs', 'Irritable bowel', 'possible', 'Pain with other triggers too.'],
    ] },
    senior: { options: [
      ['li', 'Primary lactase non-persistence', 'leading', 'Classic.'],
      ['secondary', 'Secondary lactase deficiency', 'possible', 'After gastroenteritis or celiac.'],
      ['ibs', 'IBS', 'possible', 'Broader triggers.'],
      ['giardia', 'Giardia', 'possible', 'Travel, camping.'],
    ] },
  },
  labs: { r: [
    ['Lactose hydrogen breath test', 'Rise of 35 ppm with symptoms', '', '<20 ppm rise', 'abnormal'],
  ] },
  decision: {
    junior: ['What helps Kwesi enjoy food again?', [
      ['Lactose-free milk, lactase pills before ice cream, and other calcium foods like yogurt and cheese', 'Exactly. He doesn’t have to give up everything.', true],
      ['Avoid all dairy forever and skip calcium', 'He needs calcium for growing bones.'],
      ['Epinephrine pen', 'Not an allergy.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Reduce lactose to tolerance, lactose-free milk or lactase enzyme, ensure calcium and vitamin D intake, reassure that it’s not dangerous', 'Correct.', true],
      ['Strict dairy elimination without calcium plan', 'Bone health risk.'],
      ['Allergy testing', 'Not indicated.'],
    ]],
    wrap: 'Kwesi switches to lactose-free milk and takes a lactase pill before ice cream. He’s back to enjoying post-game treats.',
  },
  debrief: {
    science: 'Lactase splits milk sugar so it can be absorbed. Most people worldwide make less lactase after early childhood. Unabsorbed lactose draws water into the gut and is fermented by bacteria, causing gas and diarrhea.',
    pearl: 'Bloating and loose stools a few hours after dairy, without hives or vomiting: lactose intolerance, not allergy. Keep calcium intake up.',
    uncertainty: 'How much lactose people tolerate varies a lot, even with the same genetics.',
    human: 'Kwesi’s grandmother worried he’d lose out on family dishes. Small changes kept traditions intact.',
    closing: 'Intolerance isn’t allergy, and the difference matters.',
  },
  founder: 'Teaching point: enzymes and carbohydrate digestion, evolution of lactase persistence. Pairs with Wynn (peanut) to contrast allergy vs intolerance.',
});

export const MILK_PROTEIN = makeCase({
  code: 'CASE-220', slug: 'milk-protein', room: 'newborn-nursery',
  title: 'Streaks of Blood in a Happy Baby', summary: 'Six-week-old Elowen is breastfed, happy and growing, but has streaks of blood and mucus in her diapers. Her mom drinks a lot of milk.',
  specialty: 'General Pediatrics', system: 'Newborn', minutes: [10, 15],
  patient: { name: 'Baby Elowen Pryce', age: '6 weeks', concern: 'Blood and mucus streaks in stool', interests: [] },
  art: 'a happy 6-week-old Welsh baby girl being breastfed by her mother in a calm newborn clinic room, a diaper with faint red streaks set aside on a changing mat, a pediatrician kindly explaining a food list',
  opening: {
    scene: 'Elowen is exclusively breastfed, feeding well, gaining weight and smiling. For a week, her stools have had streaks of red blood and mucus. Her mom drinks milk with every meal.',
    dialogue: 'She seems so happy. Why is there blood?',
    narrator: 'In a well, growing breastfed baby, blood-streaked stools often come from a reaction to cow’s milk protein passing through breast milk.',
    narratorRole: 'Pediatrician',
    speaker: 'Elowen’s mother',
  },
  history: {
    min: 3, speaker: 'Elowen’s mother',
    q: [
      ['Is she gaining weight?', 'Yes, well.', 'Reassuring.'],
      ['Is she fussy or vomiting?', 'No.', 'Well baby.'],
      ['How much dairy do you have?', 'Milk with every meal, cheese and yogurt.', 'Protein passes into breast milk.'],
      ['Any fever?', 'No.', 'Not infection.'],
      ['Any cracked nipples?', 'No.', 'Swallowed maternal blood is another cause.'],
    ],
  },
  exam: {
    text: 'The pediatrician examines Elowen.',
    f: [['Growth', 'Normal', 'normal'], ['Belly', 'Soft', 'normal'], ['Anus', 'No fissure', 'normal'], ['Skin', 'Mild eczema', 'note'], ['Behavior', 'Happy', 'normal']],
    junior: ['Should Elowen’s mom stop breastfeeding?', [
      ['No. She can keep breastfeeding and remove cow’s milk from her own diet', 'Right. Breastfeeding continues.', true],
      ['Yes, switch to regular formula', 'Regular formula has cow’s milk protein.'],
      ['Yes, the baby is allergic to breast milk', 'Babies aren’t allergic to breast milk itself.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Food protein–induced allergic proctocolitis (cow’s milk via breast milk) in a well infant', 'Correct.', true],
      ['Necrotizing enterocolitis', 'Ill infant, usually preterm.'],
      ['Infectious colitis', 'Fever, ill appearance.'],
    ]],
  },
  model: {
    junior: {
      layers: [['protein', 'Cow’s milk protein from mom’s diet', 'Passes into breast milk.'], ['react', 'Elowen’s lower gut reacts to it', 'Not IgE.'], ['inflame', 'The lining of the last part of the colon gets inflamed', 'Mild.'], ['streaks', 'Small streaks of blood and mucus', 'Baby stays well.']],
      clues: [['dairy', 'Mom drinks lots of milk', 'protein', 'Source.'], ['streak', 'Blood streaks', 'streaks', 'Inflamed lining.'], ['happy', 'Happy, growing', 'react', 'Mild reaction.'], ['mucus', 'Mucus', 'inflame', 'Inflammation.'], ['better', 'Improves off dairy', 'protein', 'Confirms.']],
      wrap: 'Cow’s milk protein from her mom’s diet passes into breast milk. Elowen’s lower gut reacts to it, causing mild inflammation and blood streaks while she stays happy and well.',
    },
    senior: {
      layers: [['nonige', 'Non-IgE-mediated reaction', 'Eosinophilic proctocolitis.'], ['transfer', 'Maternal dietary protein in breast milk', 'Cow’s milk most common.'], ['benign', 'Benign course', 'Resolves by 12 months typically.'], ['rechallenge', 'Reintroduction later', 'Usually tolerated.']],
      clues: [['well', 'Well-appearing, growing', 'benign', 'Key.'], ['blood', 'Hematochezia with mucus', 'nonige', 'Distal colitis.'], ['diet', 'Maternal dairy', 'transfer', 'Exposure.'], ['nolab', 'No testing needed', 'benign', 'Clinical.'], ['resolve', 'Resolves after elimination', 'transfer', 'Diagnostic trial.']],
      wrap: 'Your model predicts bleeding resolves within 1 to 2 weeks (sometimes longer) after maternal dairy elimination, with reintroduction trial around 9 to 12 months.',
    },
  },
  ddx: {
    junior: { options: [
      ['fpiap', 'Reaction to cow’s milk in breast milk', 'leading', 'Happy baby, blood streaks, mom drinks lots of milk.'],
      ['fissure', 'Small tear at the bottom', 'possible', 'Usually seen on exam.'],
      ['infection', 'Gut infection', 'unlikely', 'Baby is well.'],
    ] },
    senior: { options: [
      ['fpiap', 'Allergic proctocolitis', 'leading', 'Classic.'],
      ['fissure', 'Anal fissure', 'possible', 'Visible tear.'],
      ['swallowed', 'Swallowed maternal blood', 'possible', 'Apt test, cracked nipples.'],
      ['nec', 'NEC', 'cantmiss', 'Ill or preterm.'],
      ['intuss', 'Intussusception', 'possible', 'Ill, pain.'],
    ] },
  },
  labs: { r: [
    ['Testing', 'Not needed in a well infant', '', '—', 'note'],
  ] },
  decision: {
    junior: ['What helps Elowen?', [
      ['Mom keeps breastfeeding and removes cow’s milk from her diet, with calcium and vitamin D for herself', 'Exactly.', true],
      ['Stop breastfeeding', 'Not needed.'],
      ['Antibiotics', 'Not an infection.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Continue breastfeeding, maternal cow’s milk elimination (with dietitian support and maternal calcium/vitamin D), recheck in 2 to 4 weeks, extensively hydrolyzed formula if formula needed, reintroduce dairy around 1 year', 'Correct.', true],
      ['Soy formula switch for breastfed baby', 'Unnecessary.'],
      ['Endoscopy', 'Not needed.'],
    ]],
    wrap: 'Elowen’s mom removes dairy from her diet. Within two weeks, the streaks stop. At 11 months, Elowen tolerates yogurt.',
  },
  debrief: {
    science: 'Proteins from what a breastfeeding parent eats can appear in breast milk. Some babies’ lower colons react to cow’s milk protein, causing mild inflammation and small amounts of blood, while they stay healthy and growing.',
    pearl: 'Well, growing infant with blood-streaked stools: think allergic proctocolitis. Continue breastfeeding; remove dairy from the parent’s diet.',
    uncertainty: 'Some babies improve without diet change; over-diagnosis is possible.',
    human: 'Elowen’s mom feared her milk was “bad.” Hearing that it wasn’t, and that she could continue, mattered.',
    closing: 'Supporting the parent supports the baby.',
  },
  founder: 'Teaching point: non-IgE food reactions, breastfeeding support. Pairs with Bodhi (FPIES) and Wynn (peanut).',
});

export const PANCREATITIS = makeCase({
  code: 'CASE-221', slug: 'pancreatitis', room: 'emergency-department', emergency: true,
  title: 'Pain Through to the Back', summary: 'Twelve-year-old Leopold has severe upper belly pain that goes through to his back, and he can’t stop vomiting. He crashed his bike into the handlebars two days ago.',
  specialty: 'Pediatric Emergency Medicine and Gastroenterology', system: GI, minutes: [15, 25],
  patient: { name: 'Leopold Hartmann', age: 12, concern: 'Severe upper belly pain and vomiting', interests: ['Mountain biking', 'Lego Technic'] },
  art: 'a 12-year-old white German American boy curled up on his side on an emergency department stretcher holding his upper belly, a faint bruise across his upper abdomen, a bike helmet on a chair, a nurse starting IV fluids',
  opening: {
    scene: 'Two days ago, Leopold crashed his mountain bike and the handlebar hit his upper belly. Today he has severe pain in the middle of his upper belly that goes straight through to his back. He keeps vomiting and feels better leaning forward.',
    dialogue: 'It feels like a knife going through me.',
    narrator: 'A handlebar to the upper belly can crush the pancreas against the spine.',
    narratorRole: 'Pediatric emergency physician',
  },
  history: {
    min: 3,
    q: [
      ['Where exactly is the pain?', 'Middle top of my belly, through to my back.', 'Classic pancreatic pain.'],
      ['What makes it better?', 'Leaning forward.', 'Typical.'],
      ['Any recent injury?', 'Handlebar to my belly two days ago.', 'Trauma is a common cause in children.'],
      ['Any gallstones, medicines or family pancreatitis?', 'No.', 'Other causes.'],
      ['Can you keep anything down?', 'No.', 'Persistent vomiting.'],
    ],
  },
  exam: {
    text: 'The emergency physician examines Leopold.',
    f: [['Upper belly', 'Very tender, bruise from handlebar', 'abnormal'], ['Heart rate', '122', 'high'], ['Temperature', '37.8 °C', 'note'], ['Bowel sounds', 'Quiet', 'abnormal'], ['Hydration', 'Dry', 'abnormal']],
    junior: ['Why can a handlebar injury hurt the pancreas?', [
      ['The pancreas sits deep across the spine, so a hard hit squeezes it against the bone', 'Right.', true],
      ['The pancreas is right under the skin', 'It’s deep.'],
      ['It can’t', 'It can.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Traumatic acute pancreatitis; assess for ductal injury and pseudocyst', 'Correct.', true],
      ['Gastritis', 'Doesn’t explain mechanism and back radiation.'],
      ['Duodenal hematoma', 'Also from handlebars; bilious vomiting and obstruction; can coexist.'],
    ]],
  },
  model: {
    junior: {
      layers: [['crush', 'The handlebar crushed the pancreas against the spine', 'Injury.'], ['leak', 'Digestive enzymes leak out', 'Into the pancreas itself.'], ['inflame', 'The pancreas becomes inflamed', 'Pain and vomiting.'], ['fluid', 'Fluid shifts out of the blood', 'Dehydration.']],
      clues: [['handlebar', 'Handlebar hit', 'crush', 'Mechanism.'], ['back', 'Pain to the back', 'inflame', 'Pancreas location.'], ['lipase', 'Lipase very high', 'leak', 'Enzymes in blood.'], ['ct', 'Swollen pancreas on CT', 'inflame', 'Confirms.'], ['dry', 'Dry and fast heart rate', 'fluid', 'Fluid loss.']],
      wrap: 'The handlebar crushed Leopold’s pancreas against his spine. Digestive enzymes leaked into the pancreas itself, inflaming it and causing severe pain, vomiting and fluid loss.',
    },
    senior: {
      layers: [['trauma', 'Blunt pancreatic trauma', 'Body crosses spine.'], ['activation', 'Premature trypsin activation', 'Autodigestion.'], ['sirs', 'Systemic inflammation', 'Third spacing.'], ['duct', 'Ductal disruption', 'Pseudocyst risk.']],
      clues: [['lip', 'Lipase 2,100', 'activation', 'Over 3x normal.'], ['ctl', 'CT: pancreatic edema, no transection', 'trauma', 'Grade.'], ['mech', 'Handlebar mechanism', 'trauma', 'Classic.'], ['hr', 'Tachycardia', 'sirs', 'Fluid shift.'], ['mrcp', 'MRCP: duct intact', 'duct', 'Reassuring.']],
      wrap: 'Your model predicts recovery with aggressive IV fluids, pain control and early feeding as tolerated; watch for pseudocyst on follow-up imaging.',
    },
  },
  ddx: {
    junior: { options: [
      ['panc', 'Inflamed pancreas from injury', 'leading', 'Handlebar, pain to back.'],
      ['spleen', 'Injured spleen or liver', 'cantmiss', 'Check for bleeding.'],
      ['gastritis', 'Stomach upset', 'unlikely', 'Too severe.'],
    ] },
    senior: { options: [
      ['ap', 'Traumatic acute pancreatitis', 'leading', 'Classic.'],
      ['dh', 'Duodenal hematoma', 'possible', 'Bilious vomiting.'],
      ['solid', 'Splenic or liver laceration', 'cantmiss', 'FAST, CT.'],
      ['nat', 'Non-accidental trauma', 'possible', 'Pancreatic injury in young children.'],
      ['bowel', 'Hollow viscus injury', 'cantmiss', 'Free air.'],
    ] },
  },
  labs: { r: [
    ['Lipase', '2100', 'U/L', '<60', 'high'],
    ['White cells', '15', '× 10³/µL', '4.5–13.5', 'high'],
    ['Calcium', '8.6', 'mg/dL', '8.8–10.8', 'low'],
    ['CT abdomen with contrast', 'Swollen pancreas with surrounding fluid; duct intact on MRCP', '', '—', 'abnormal'],
  ] },
  decision: {
    junior: ['What helps Leopold heal?', [
      ['Lots of IV fluids, pain medicine, and slowly starting food when he feels ready', 'Exactly.', true],
      ['Emergency surgery', 'Usually not needed.'],
      ['No pain medicine', 'Pain control matters.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Aggressive isotonic fluids, opioid analgesia as needed, antiemetics, early oral or enteral feeding when tolerated, monitor for complications; surgery only for duct transection', 'Correct.', true],
      ['NPO for a week', 'Early feeding is preferred.'],
      ['Prophylactic antibiotics', 'Not indicated.'],
    ]],
    wrap: 'Leopold’s pain eases over three days and he eats again on day 2. A follow-up ultrasound six weeks later shows no pseudocyst.',
  },
  debrief: {
    science: 'The pancreas makes powerful digestive enzymes. When injured, enzymes activate too early and start digesting the pancreas itself, causing inflammation, pain and fluid leakage.',
    pearl: 'Severe upper belly pain through to the back with vomiting: check lipase. In children, think trauma (handlebars, abuse), gallstones, medicines and genetic causes.',
    uncertainty: 'Children with repeated pancreatitis may have genetic causes; when to test is evolving.',
    human: 'Leopold worried he’d have to give up biking. With a better helmet and handlebar pads, he’s back.',
    closing: 'Mechanism points to the organ.',
  },
  founder: 'Teaching point: pancreatic anatomy and enzymes. Atlas: pancreatitis causes in children. Pairs with gallstones case.',
});

export const TODDLER_DIARRHEA = makeCase({
  code: 'CASE-222', slug: 'toddler-diarrhea', room: 'childrens-clinic',
  title: 'Juice All Day', summary: 'Two-year-old Ottilie has four or five loose stools a day with bits of food in them. She’s growing well and full of energy. She drinks apple juice all day.',
  specialty: 'General Pediatrics', system: GI, minutes: [10, 15],
  patient: { name: 'Ottilie Brandt', age: 2, concern: 'Loose stools with undigested food', interests: ['Dancing', 'Bubbles'] },
  art: 'an energetic 2-year-old white toddler girl dancing in a children’s clinic holding a sippy cup of apple juice, a growth chart showing healthy growth on the screen, a pediatrician chatting with her mother',
  opening: {
    scene: 'For months, Ottilie has had 4 or 5 loose stools a day, often with pieces of carrots or peas. She never has diarrhea at night. She’s growing well and active. She drinks about 4 cups of apple juice a day and eats a low-fat diet.',
    dialogue: 'Her diapers are always loose. Is something wrong with her gut?',
    narrator: 'A thriving toddler with loose stools often has a diet problem, not a gut disease.',
    narratorRole: 'Pediatrician',
    speaker: 'Ottilie’s mother',
  },
  history: {
    min: 3, speaker: 'Ottilie’s mother',
    q: [
      ['How much juice does she drink?', 'About 4 cups a day.', 'Excess fructose and sorbitol.'],
      ['Does she have diarrhea at night?', 'Never.', 'Functional pattern.'],
      ['Is she growing?', 'Yes, right on track.', 'Reassuring.'],
      ['Any blood, vomiting or belly swelling?', 'No.', 'No red flags.'],
      ['How much fat is in her diet?', 'We use skim milk and low-fat everything.', 'Low fat speeds transit.'],
    ],
  },
  exam: {
    text: 'The pediatrician examines Ottilie.',
    f: [['Growth', '50th percentile, steady', 'normal'], ['Belly', 'Soft', 'normal'], ['Energy', 'High', 'normal'], ['Skin', 'Normal', 'normal']],
    junior: ['Why can lots of juice cause loose stools?', [
      ['Juice has sugars that aren’t fully absorbed, which pull water into the gut', 'Right.', true],
      ['Juice is spoiled', 'No.'],
      ['Juice kills good bacteria', 'Not the main reason.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Functional diarrhea (toddler’s diarrhea) driven by excess juice and low fat intake in a thriving child', 'Correct.', true],
      ['Celiac disease', 'Growth is normal; screen only if other signs.'],
      ['Giardia', 'Consider if exposures; not with this pattern.'],
    ]],
  },
  model: {
    junior: {
      layers: [['juice', 'Lots of apple juice', 'Fructose and sorbitol.'], ['water', 'Unabsorbed sugar pulls water into the gut', 'Loose stools.'], ['fast', 'Low-fat food moves through quickly', 'Bits of food show up.'], ['ok', 'She’s still growing well', 'Not a disease.']],
      clues: [['cups', '4 cups of juice', 'juice', 'Source.'], ['bits', 'Food bits in stool', 'fast', 'Fast transit.'], ['night', 'No night diarrhea', 'ok', 'Functional.'], ['growth', 'Growing well', 'ok', 'Reassuring.'], ['lowfat', 'Low-fat diet', 'fast', 'Fat slows the gut.']],
      wrap: 'Ottilie drinks lots of apple juice, whose sugars pull water into her gut. Her low-fat diet lets food move through quickly. She’s growing well, so it isn’t a disease.',
    },
    senior: {
      layers: [['osmotic', 'Osmotic load from fructose and sorbitol', 'Exceeds absorption.'], ['transit', 'Rapid small bowel transit', 'Low dietary fat.'], ['func', 'Functional diarrhea criteria', 'Painless, 4+ stools, 6 to 60 months.'], ['nored', 'No organic disease', 'Normal growth.']],
      clues: [['juice', 'Apple juice 32 oz/day', 'osmotic', 'Sugar alcohols.'], ['undigested', 'Undigested food', 'transit', 'Rapid.'], ['awake', 'Daytime only', 'func', 'Functional.'], ['growth', 'Normal growth', 'nored', 'Key.'], ['rome', 'Meets Rome IV', 'func', 'Diagnosis.']],
      wrap: 'Your model predicts improvement with less juice, more fat and fiber in the diet, and reassurance; most outgrow it by school age.',
    },
  },
  ddx: {
    junior: { options: [
      ['td', 'Toddler diarrhea from juice and diet', 'leading', 'Healthy, growing, lots of juice.'],
      ['celiac', 'Celiac disease', 'possible', 'Usually poor growth.'],
      ['infect', 'Gut infection', 'unlikely', 'Lasted months, she’s well.'],
    ] },
    senior: { options: [
      ['fd', 'Functional diarrhea', 'leading', 'Classic.'],
      ['celiac', 'Celiac disease', 'possible', 'Growth failure.'],
      ['giardia', 'Giardia', 'possible', 'Daycare.'],
      ['cf', 'Cystic fibrosis', 'possible', 'Greasy stools, poor growth.'],
    ] },
  },
  labs: { r: [
    ['Testing', 'Not needed with normal growth and no red flags', '', '—', 'note'],
  ] },
  decision: {
    junior: ['What helps Ottilie?', [
      ['Less juice (water instead), whole milk and more healthy fats, and fiber', 'Exactly. Small diet changes.', true],
      ['Anti-diarrhea medicine', 'Not needed.'],
      ['Stop all fruit', 'Whole fruit is fine.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Limit juice (AAP suggests no more than 4 oz/day at this age), normalize fat intake, increase fiber, reassure; follow growth', 'Correct.', true],
      ['Extensive stool testing', 'Not needed.'],
      ['Lactose-free diet', 'Not indicated.'],
    ]],
    wrap: 'Ottilie switches to water and whole milk. Within two weeks her stools firm up.',
  },
  debrief: {
    science: 'Fruit juice contains sugars like fructose and sorbitol that the small intestine absorbs poorly. They pull water into the gut. Low-fat diets also speed movement through the gut, so food passes before being fully digested.',
    pearl: 'A thriving toddler with painless daytime loose stools and visible food bits: ask about juice and fat intake before testing.',
    uncertainty: 'Why some toddlers are more sensitive than others is not well understood.',
    human: 'Ottilie’s mom thought juice was healthy. The team respected her effort and suggested easy swaps.',
    closing: 'Growth tells you how worried to be.',
  },
  founder: 'Teaching point: osmotic diarrhea, functional GI disorders. Pairs with Kaito (excess milk) and Kwesi (lactose).',
});
