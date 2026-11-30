import { makeCase } from './kit';

// Digestive system cases, part D: newborn surgical problems and button battery. Values are illustrative teaching values.

export const NEC = makeCase({
  code: 'CASE-223', slug: 'nec', room: 'newborn-nursery', emergency: true,
  title: 'The Preemie’s Swollen Belly', summary: 'Born at 28 weeks, two-week-old Baby Juno was finally growing on formula feeds. Tonight her belly is swollen, she has bloody stools and her breathing pauses are back.',
  specialty: 'Neonatology and Pediatric Surgery', system: 'Newborn', minutes: [20, 30],
  patient: { name: 'Baby Juno Castellanos', age: '2 weeks (born at 28 weeks)', concern: 'Swollen belly, bloody stools and breathing pauses', interests: [] },
  art: 'a tiny premature baby girl in an isolette in a newborn intensive care unit with a visibly distended belly, a feeding tube, monitors on the wall, a neonatologist and nurse looking at an abdominal X-ray',
  opening: {
    scene: 'Juno was born at 28 weeks. Her mother’s milk supply was low, so she was moved to preterm formula and feeds were increased quickly. Tonight her belly is swollen and shiny, there’s leftover milk in her stomach before feeds, her stools are bloody and her breathing pauses have returned.',
    dialogue: 'She was doing so well. What changed?',
    narrator: 'In premature babies, a fragile gut can become inflamed and start to die. Fast feed increases and formula raise the risk.',
    narratorRole: 'Neonatologist',
    speaker: 'Juno’s mother',
  },
  history: {
    min: 3, speaker: 'Juno’s mother',
    q: [
      ['What is she fed?', 'Formula now; my milk ran low.', 'Breast milk is protective.'],
      ['Were feeds increased recently?', 'Yes, quickly this week.', 'Rapid advancement is a risk.'],
      ['Is there milk left in her stomach before feeds?', 'More than usual.', 'Feeding intolerance.'],
      ['Any blood in stool?', 'Yes, tonight.', 'Mucosal injury.'],
      ['Has she had breathing pauses?', 'They came back.', 'Systemic illness.'],
    ],
  },
  exam: {
    text: 'The neonatologist examines Juno.',
    f: [['Belly', 'Distended, shiny, tender, reddish', 'abnormal'], ['Bowel sounds', 'Quiet', 'abnormal'], ['Heart rate', '186', 'high'], ['Temperature', 'Unstable', 'abnormal'], ['Capillary refill', '4 seconds', 'abnormal']],
    junior: ['Why are premature babies at risk for this?', [
      ['Their gut, immune system and blood flow are still immature', 'Right.', true],
      ['They eat too little', 'Not the cause.'],
      ['They catch it from other babies', 'Not contagious in the usual sense.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Necrotizing enterocolitis (Bell stage II to III); look for pneumatosis and free air', 'Correct.', true],
      ['Simple feeding intolerance', 'Bloody stools and systemic signs make NEC likely.'],
      ['Spontaneous intestinal perforation', 'Usually earlier and without pneumatosis.'],
    ]],
  },
  model: {
    junior: {
      layers: [['immature', 'Immature gut lining and immunity', 'Premature.'], ['feed', 'Formula and fast feeds stress the gut', 'Bacteria grow.'], ['injury', 'Bacteria invade and damage the gut wall', 'Gas in the wall.'], ['sick', 'Bowel can die and break open', 'Very sick baby.']],
      clues: [['prem', 'Born at 28 weeks', 'immature', 'Fragile gut.'], ['formula', 'Fast formula increase', 'feed', 'Risk.'], ['xray', 'Bubbles in the gut wall on X-ray', 'injury', 'Pneumatosis.'], ['blood', 'Bloody stools', 'injury', 'Damaged lining.'], ['apnea', 'Breathing pauses', 'sick', 'Systemic illness.']],
      wrap: 'Juno’s immature gut was stressed by formula and fast feed increases. Bacteria invaded the gut wall, making gas bubbles and damage, and the bowel can die and break open.',
    },
    senior: {
      layers: [['barrier', 'Immature barrier and TLR4 signaling', 'Exaggerated inflammation.'], ['dysbiosis', 'Dysbiosis with formula feeding', 'Less protective flora.'], ['pneumat', 'Pneumatosis intestinalis', 'Gas-forming bacteria in wall.'], ['perf', 'Transmural necrosis and perforation', 'Surgical NEC.']],
      clues: [['pi', 'Pneumatosis on X-ray', 'pneumat', 'Diagnostic.'], ['pv', 'Portal venous gas', 'pneumat', 'Advanced.'], ['plt', 'Platelets 60, falling', 'perf', 'Severity marker.'], ['acid', 'Metabolic acidosis', 'perf', 'Ischemia.'], ['ff', 'Formula feeding', 'dysbiosis', 'Risk.']],
      wrap: 'Your model predicts that bowel rest, decompression, broad-spectrum antibiotics and serial X-rays may avoid surgery unless perforation (free air) appears.',
    },
  },
  ddx: {
    junior: { options: [
      ['nec', 'Inflamed, dying gut (NEC)', 'leading', 'Preemie, swollen belly, bloody stools.'],
      ['sepsis', 'Blood infection', 'cantmiss', 'Often together.'],
      ['intol', 'Feeding intolerance', 'possible', 'Milder.'],
    ] },
    senior: { options: [
      ['nec', 'Necrotizing enterocolitis', 'leading', 'Classic.'],
      ['sip', 'Spontaneous intestinal perforation', 'possible', 'ELBW, indomethacin, early.'],
      ['sepsis', 'Late-onset sepsis with ileus', 'cantmiss', 'Cultures.'],
      ['volv', 'Volvulus', 'cantmiss', 'Bilious emesis.'],
    ] },
  },
  labs: { r: [
    ['Abdominal X-ray', 'Bubbly gas in bowel wall (pneumatosis), portal venous gas, no free air', '', '—', 'abnormal'],
    ['Platelets', '60', '× 10³/µL', '150–450', 'low'],
    ['Blood gas', 'pH 7.21, bicarbonate 14', '', 'pH 7.35–7.45', 'abnormal'],
    ['Blood culture', 'Pending', '', '—', 'note'],
  ] },
  decision: {
    junior: ['What does Juno need?', [
      ['Stop feeds, a tube to empty her stomach, IV nutrition and antibiotics, and frequent X-rays', 'Exactly. Rest the gut.', true],
      ['More formula to help her grow', 'Feeding now could worsen it.'],
      ['Wait until morning', 'She needs care now.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['NPO, NG decompression, TPN, broad-spectrum antibiotics (including anaerobic coverage), serial X-rays every 6 to 8 hours, platelet support, surgical consult; laparotomy or drain if perforation; donor milk later for prevention', 'Correct.', true],
      ['Continue feeds at lower rate', 'Unsafe.'],
      ['Surgery immediately without perforation', 'Medical management first unless deteriorating.'],
    ]],
    wrap: 'Juno is managed without surgery. After 10 days of bowel rest and antibiotics, she restarts feeds slowly with donor milk.',
  },
  debrief: {
    science: 'Premature babies have a thin gut lining, immature immune signals and fragile blood flow. When bacteria overgrow, they can invade the wall, causing inflammation, gas bubbles and dead bowel.',
    pearl: 'Preemie with feeding intolerance, distension and bloody stools: think NEC. Breast milk (own or donor) is the strongest prevention.',
    uncertainty: 'Probiotics may lower NEC risk in some settings; safety and product quality are debated.',
    human: 'Juno’s mother felt guilty about low milk supply. The team made clear it was not her fault and offered donor milk.',
    closing: 'Human milk is medicine for preemies.',
  },
  founder: 'Teaching point: prematurity, gut barrier, human milk. Pairs with newborn batch cases.',
});

export const DUODENAL_ATRESIA = makeCase({
  code: 'CASE-224', slug: 'duodenal-atresia', room: 'newborn-nursery', emergency: true,
  title: 'The Double Bubble', summary: 'Baby Mirela, born with features of Down syndrome, started vomiting green after her very first feeds. Her X-ray shows two bubbles of air and nothing beyond.',
  specialty: 'Neonatology and Pediatric Surgery', system: 'Newborn', minutes: [15, 25],
  patient: { name: 'Baby Mirela Petrova', age: '8 hours', concern: 'Green vomiting after first feeds', interests: [] },
  art: 'a newborn Bulgarian American baby girl with features of Down syndrome sleeping peacefully in a newborn nursery bassinet with a feeding tube, an X-ray on the screen showing two round air bubbles, her parents with a neonatologist and surgeon',
  opening: {
    scene: 'Mirela was born at 37 weeks. Prenatal ultrasound showed extra amniotic fluid. At birth, she had features of Down syndrome. After each of her first two feeds, she vomited green fluid. Her belly is not swollen.',
    dialogue: 'She can’t keep anything down.',
    narrator: 'Vomiting from the first feeds plus a flat belly suggests a blockage high in the intestine.',
    narratorRole: 'Pediatric surgeon',
    speaker: 'Mirela’s father',
  },
  history: {
    min: 3, speaker: 'Mirela’s father',
    q: [
      ['When did vomiting start?', 'After her first feed.', 'Immediate.'],
      ['What color?', 'Green.', 'Blockage below bile entry.'],
      ['Was there extra fluid in pregnancy?', 'Yes, polyhydramnios.', 'Fetus couldn’t swallow and absorb fluid.'],
      ['Has she passed meconium?', 'A little.', 'Can still happen.'],
      ['Was Down syndrome suspected before birth?', 'Yes, and a heart scan is planned.', 'Associated heart defects.'],
    ],
  },
  exam: {
    text: 'The team examines Mirela.',
    f: [['Belly', 'Flat, soft, upper fullness', 'note'], ['Facial features', 'Upslanting eyes, flat nasal bridge', 'note'], ['Heart', 'Soft murmur', 'abnormal'], ['Tone', 'Low', 'note']],
    junior: ['Why is her belly flat despite a blockage?', [
      ['The blockage is very high, so air can’t reach the rest of the intestine', 'Right. Only the stomach and first part fill up.', true],
      ['There’s no blockage', 'There is.'],
      ['She hasn’t eaten', 'She has.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Duodenal atresia (double bubble, no distal gas) associated with trisomy 21; screen for cardiac defects', 'Correct.', true],
      ['Malrotation with volvulus', 'Distal gas usually present; urgency differs.'],
      ['Pyloric atresia', 'Single bubble, nonbilious.'],
    ]],
  },
  model: {
    junior: {
      layers: [['tube', 'The duodenum didn’t open up before birth', 'Blocked.'], ['fluid', 'Baby couldn’t swallow amniotic fluid through', 'Extra fluid in pregnancy.'], ['bubble', 'Air fills only stomach and duodenum', 'Double bubble.'], ['vomit', 'Milk comes back green', 'Blockage past bile.']],
      clues: [['poly', 'Extra amniotic fluid', 'fluid', 'Swallowing blocked.'], ['first', 'Vomiting from first feed', 'vomit', 'High blockage.'], ['xray', 'Two bubbles, no air beyond', 'bubble', 'Classic.'], ['ds', 'Down syndrome', 'tube', 'Associated.'], ['flat', 'Flat belly', 'bubble', 'No distal air.']],
      wrap: 'Mirela’s duodenum didn’t open fully before birth, so she couldn’t pass swallowed fluid (extra fluid in pregnancy). Air fills only her stomach and duodenum, making two bubbles, and milk comes back green.',
    },
    senior: {
      layers: [['recan', 'Failed recanalization of duodenum', 'Weeks 8 to 10.'], ['assoc', 'Trisomy 21 in about 30%', 'Also cardiac, annular pancreas, malrotation.'], ['poly', 'Polyhydramnios', 'Prenatal clue.'], ['repair', 'Duodenoduodenostomy', 'Diamond-shaped anastomosis.']],
      clues: [['db', 'Double bubble', 'recan', 'Diagnostic.'], ['nogas', 'No distal gas', 'recan', 'Complete atresia.'], ['echo', 'AV septal defect on echo', 'assoc', 'Associated.'], ['phyd', 'Polyhydramnios', 'poly', 'Prenatal.'], ['bil', 'Bilious emesis', 'recan', 'Postampullary.']],
      wrap: 'Your model predicts excellent outcome after surgical repair once stabilized; cardiac evaluation guides anesthesia.',
    },
  },
  ddx: {
    junior: { options: [
      ['da', 'Blocked duodenum (duodenal atresia)', 'leading', 'Double bubble, Down syndrome.'],
      ['volv', 'Twisted intestine', 'cantmiss', 'Also causes green vomit.'],
      ['reflux', 'Reflux', 'unlikely', 'Not green, not from first feed.'],
    ] },
    senior: { options: [
      ['da', 'Duodenal atresia', 'leading', 'Classic.'],
      ['ap', 'Annular pancreas', 'possible', 'Can cause similar obstruction.'],
      ['mv', 'Malrotation with volvulus', 'cantmiss', 'Distal gas present.'],
      ['web', 'Duodenal web', 'possible', 'Partial obstruction.'],
    ] },
  },
  labs: { r: [
    ['Abdominal X-ray', 'Double bubble, no gas beyond', '', '—', 'abnormal'],
    ['Echocardiogram', 'Atrioventricular septal defect', '', '—', 'abnormal'],
    ['Karyotype', 'Trisomy 21', '', '—', 'abnormal'],
    ['Electrolytes', 'Mild low chloride', '', '—', 'note'],
  ] },
  decision: {
    junior: ['What helps Mirela?', [
      ['A tube to empty her stomach, IV fluids, a heart check and surgery to connect the blocked parts', 'Exactly.', true],
      ['Smaller feeds', 'Milk can’t pass.'],
      ['Wait to see', 'She needs surgery.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['NG/OG decompression, IV fluids and electrolyte correction, echocardiogram, duodenoduodenostomy, genetics and Down syndrome care coordination', 'Correct.', true],
      ['Emergency surgery before any workup', 'Not a volvulus; stabilize first.'],
      ['Contrast enema', 'Not needed.'],
    ]],
    wrap: 'Mirela’s duodenum is repaired on day 2 and she feeds by day 7. Her heart repair is planned for later in infancy.',
  },
  debrief: {
    science: 'Early in development, the duodenum is solid and later opens up. If it doesn’t, food can’t pass. Before birth, the fetus can’t absorb swallowed amniotic fluid, so extra fluid builds up.',
    pearl: 'Bilious vomiting from the first feeds with a double bubble and no distal gas: duodenal atresia. Check for Down syndrome and heart defects.',
    uncertainty: 'Why duodenal atresia is so common with trisomy 21 isn’t fully known.',
    human: 'Mirela’s parents were adjusting to a Down syndrome diagnosis and surgery at once. A coordinated team made a plan together.',
    closing: 'One finding often travels with others.',
  },
  founder: 'Teaching point: gut embryology, trisomy 21 associations. Atlas: newborn obstruction table.',
});

export const TE_FISTULA = makeCase({
  code: 'CASE-225', slug: 'te-fistula', room: 'newborn-nursery', emergency: true,
  title: 'Bubbles and Coughing at the First Feed', summary: 'Newborn Cosmo is drooling frothy bubbles, and at his first feed he coughed, turned blue and milk came back out his nose. The feeding tube won’t pass.',
  specialty: 'Neonatology and Pediatric Surgery', system: 'Newborn', minutes: [15, 25],
  patient: { name: 'Baby Cosmo Albrecht', age: '2 hours', concern: 'Drooling, choking and turning blue with feeds', interests: [] },
  art: 'a newborn white baby boy in a newborn nursery warmer with frothy bubbles at his mouth, a suction catheter, a nurse holding a feeding tube that has coiled, an X-ray showing a tube curled in the upper chest, his mother nearby',
  opening: {
    scene: 'Cosmo was born at term. Prenatal ultrasound showed extra fluid and a small stomach bubble. Right after birth he had lots of frothy drool. At his first feed, he coughed, choked and turned blue.',
    dialogue: 'He keeps blowing bubbles and choking.',
    narrator: 'Frothy drooling and choking at the first feed point to a food pipe that ends in a pouch.',
    narratorRole: 'Neonatologist',
    speaker: 'Cosmo’s mother',
  },
  history: {
    min: 3, speaker: 'Cosmo’s mother',
    q: [
      ['What happened at the first feed?', 'He coughed and turned blue.', 'Aspiration.'],
      ['Was the pregnancy normal?', 'Extra fluid and a small stomach on ultrasound.', 'Prenatal clue.'],
      ['Any other differences found?', 'A heart murmur, they said.', 'VACTERL associations.'],
      ['Has he passed meconium?', 'Not yet.', 'Check anus.'],
      ['Any limb differences?', 'His thumb looks small.', 'Radial anomalies.'],
    ],
  },
  exam: {
    text: 'The neonatologist examines Cosmo.',
    f: [['Mouth', 'Frothy secretions', 'abnormal'], ['Feeding tube', 'Stops at 10 cm', 'abnormal'], ['Belly', 'Slightly full with air', 'note'], ['Heart', 'Murmur', 'abnormal'], ['Right thumb', 'Small', 'abnormal'], ['Anus', 'Normal', 'normal']],
    junior: ['Why does the feeding tube stop early?', [
      ['The food pipe ends in a blind pouch and doesn’t connect to the stomach', 'Right.', true],
      ['The tube is too big', 'Not the reason.'],
      ['He’s fighting it', 'No.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Esophageal atresia with distal tracheoesophageal fistula (air in stomach), plus possible VACTERL association', 'Correct.', true],
      ['Pure esophageal atresia', 'No air would be in the stomach.'],
      ['Laryngomalacia', 'Doesn’t stop the tube.'],
    ]],
  },
  model: {
    junior: {
      layers: [['split', 'Food pipe and windpipe didn’t separate properly', 'Before birth.'], ['pouch', 'Upper food pipe ends in a pouch', 'Saliva and milk pool and spill.'], ['fistula', 'Lower food pipe connects to the windpipe', 'Air enters stomach; acid can reach lungs.'], ['choke', 'Choking, coughing, turning blue', 'Aspiration.']],
      clues: [['froth', 'Frothy drool', 'pouch', 'Saliva pools.'], ['tube', 'Tube stops at 10 cm', 'pouch', 'Blind end.'], ['air', 'Air in stomach on X-ray', 'fistula', 'Connection to windpipe.'], ['blue', 'Blue at first feed', 'choke', 'Aspiration.'], ['poly', 'Extra fluid in pregnancy', 'split', 'Couldn’t swallow.']],
      wrap: 'Cosmo’s food pipe and windpipe didn’t separate properly before birth. His upper food pipe ends in a pouch where saliva and milk pool and spill into his lungs, and his lower food pipe connects to his windpipe.',
    },
    senior: {
      layers: [['foregut', 'Failed tracheoesophageal septation', 'Week 4 to 6.'], ['typec', 'Type C (proximal atresia, distal TEF)', 'Most common.'], ['vacterl', 'VACTERL association', 'Vertebral, anal, cardiac, TE, renal, limb.'], ['asp', 'Aspiration and gastric reflux into airway', 'Pneumonitis.']],
      clues: [['coil', 'Tube coiled in upper pouch on X-ray', 'typec', 'Atresia.'], ['gas', 'Gas in stomach', 'typec', 'Distal fistula.'], ['echo', 'VSD', 'vacterl', 'Cardiac.'], ['thumb', 'Hypoplastic thumb', 'vacterl', 'Limb.'], ['us', 'Renal ultrasound normal', 'vacterl', 'Screening.']],
      wrap: 'Your model predicts good outcomes after surgical repair, with later risks of strictures, reflux and tracheomalacia.',
    },
  },
  ddx: {
    junior: { options: [
      ['tef', 'Blocked food pipe with a connection to the windpipe', 'leading', 'Bubbles, choking, tube stops.'],
      ['reflux', 'Reflux', 'unlikely', 'Doesn’t stop the tube.'],
      ['infection', 'Lung infection', 'possible', 'Can follow aspiration.'],
    ] },
    senior: { options: [
      ['ea', 'EA with distal TEF', 'leading', 'Classic.'],
      ['pure', 'Pure EA', 'possible', 'Gasless abdomen.'],
      ['htype', 'H-type TEF', 'possible', 'Later, recurrent pneumonia; tube passes.'],
      ['choanal', 'Choanal atresia', 'possible', 'Can’t pass nasal tube; cyanosis relieved by crying.'],
    ] },
  },
  labs: { r: [
    ['Chest and belly X-ray', 'Tube coiled in upper chest; air in stomach', '', '—', 'abnormal'],
    ['Echocardiogram', 'Small VSD, right-sided aortic arch absent', '', '—', 'abnormal'],
    ['Spine and kidney ultrasound', 'Normal', '', '—', 'normal'],
  ] },
  decision: {
    junior: ['What helps Cosmo?', [
      ['No feeding by mouth, a suction tube in the pouch, and surgery to close the connection and join the food pipe', 'Exactly.', true],
      ['Try thicker milk', 'Milk can’t reach his stomach.'],
      ['Bottle feed slowly', 'Dangerous.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['NPO, continuous suction of upper pouch (Replogle tube), head elevated, IV fluids, echo for arch side, VACTERL screening, surgical TEF ligation and primary anastomosis', 'Correct.', true],
      ['Bag-mask ventilate aggressively', 'Inflates the stomach via the fistula.'],
      ['Gastrostomy feeding first in every case', 'Primary repair usually possible.'],
    ]],
    wrap: 'Cosmo has surgery on day 1 to close the fistula and join his food pipe. He feeds by mouth by day 8.',
  },
  debrief: {
    science: 'Early in development, a single tube splits into the windpipe and food pipe. If the split is incomplete, the food pipe may end in a pouch and connect to the windpipe. Saliva can’t pass and spills into the lungs.',
    pearl: 'Excess frothy drool, choking with the first feed and a tube that won’t pass: think esophageal atresia. Look for the other VACTERL features.',
    uncertainty: 'Long-term swallowing and breathing problems vary; follow-up into adulthood is improving.',
    human: 'Cosmo’s mother was scared to hold him with the tube. Nurses showed her how.',
    closing: 'The first feed tests the plumbing.',
  },
  founder: 'Teaching point: foregut embryology, VACTERL. Future SVG: EA/TEF types (original drawing).',
});

export const GASTROSCHISIS = makeCase({
  code: 'CASE-226', slug: 'gastroschisis', room: 'newborn-nursery', emergency: true,
  title: 'Intestines Outside the Belly', summary: 'Baby Phoenix was born with his intestines outside his body, next to his belly button, with no covering. His mother is 19. The team knew it was coming from an ultrasound.',
  specialty: 'Neonatology and Pediatric Surgery', system: 'Newborn', minutes: [15, 25],
  patient: { name: 'Baby Phoenix Rowe', age: '1 hour', concern: 'Intestines outside the belly wall at birth', interests: [] },
  art: 'a newborn baby boy in a newborn intensive care warmer with his lower body in a clear protective sterile bowel bag, a neonatal team arranging warm fluids, his young mother being comforted by a nurse',
  opening: {
    scene: 'Phoenix’s mother is 19. Ultrasound at 20 weeks showed intestines floating in the amniotic fluid. He was born at 36 weeks with loops of bowel outside his belly to the right of the umbilical cord, uncovered.',
    dialogue: 'They told us before he was born. Seeing it is still scary.',
    narrator: 'Exposed bowel loses heat and fluid fast. Protect it, keep the baby warm and give fluids.',
    narratorRole: 'Pediatric surgeon',
    speaker: 'Phoenix’s mother',
  },
  history: {
    min: 3, speaker: 'Phoenix’s mother',
    q: [
      ['How old are you?', '19.', 'Young maternal age is a risk factor.'],
      ['Any smoking or medicines in pregnancy?', 'I smoked early on.', 'Vasoactive exposures linked.'],
      ['Was it seen on ultrasound?', 'At 20 weeks.', 'Planned delivery.'],
      ['Any other differences seen?', 'No.', 'Gastroschisis is usually isolated.'],
      ['How was he born?', 'Vaginally at 36 weeks.', 'Either route is acceptable.'],
    ],
  },
  exam: {
    text: 'The team examines Phoenix.',
    f: [['Belly wall', 'Defect to the right of the cord; bowel loops outside, no sac', 'abnormal'], ['Bowel', 'Thickened, matted loops', 'abnormal'], ['Temperature', '36.0 °C', 'low'], ['Heart rate', '168', 'high'], ['Other features', 'None', 'normal']],
    junior: ['Why does Phoenix lose heat and fluid so quickly?', [
      ['His bowel is exposed with a large wet surface and no skin covering', 'Right. Wrap it in a sterile bag.', true],
      ['He’s too small', 'Not the main reason.'],
      ['The room is cold', 'Contributing, but the exposed bowel is the key.'],
    ]],
    senior: ['How do you distinguish gastroschisis from omphalocele?', [
      ['Gastroschisis: right of an intact cord, no sac, usually isolated. Omphalocele: through the cord with a sac, often with genetic syndromes and heart defects', 'Correct.', true],
      ['They’re the same', 'They differ in anatomy and associations.'],
      ['Omphalocele has no sac', 'It has a sac.'],
    ]],
  },
  model: {
    junior: {
      layers: [['wall', 'A small gap formed in the belly wall', 'Next to the cord.'], ['out', 'Intestines slipped out before birth', 'Floating in amniotic fluid.'], ['thick', 'Fluid irritated the bowel', 'Thick, matted loops.'], ['risk', 'After birth, exposed bowel loses heat and fluid', 'Needs protection.']],
      clues: [['us', 'Seen on ultrasound', 'out', 'Before birth.'], ['right', 'Right of the cord', 'wall', 'Location.'], ['nosac', 'No covering sac', 'out', 'Gastroschisis.'], ['matted', 'Thick loops', 'thick', 'Amniotic fluid irritation.'], ['cold', 'Low temperature', 'risk', 'Heat loss.']],
      wrap: 'A small gap formed in Phoenix’s belly wall next to his cord, and his intestines slipped out before birth. Amniotic fluid irritated them. After birth, the exposed bowel loses heat and fluid quickly.',
    },
    senior: {
      layers: [['defect', 'Full-thickness paraumbilical defect', 'Usually right side.'], ['serositis', 'Chemical serositis', 'Amniotic exposure.'], ['dysmotility', 'Bowel dysmotility', 'Prolonged TPN.'], ['complex', 'Complex gastroschisis', 'Atresia, necrosis, perforation.']],
      clues: [['loc', 'Right of cord', 'defect', 'Classic.'], ['peel', 'Inflammatory peel', 'serositis', 'Thickened.'], ['noatresia', 'No visible atresia', 'complex', 'Simple.'], ['iso', 'No other anomalies', 'defect', 'Usually isolated.'], ['age', 'Young mother', 'defect', 'Risk factor.']],
      wrap: 'Your model predicts successful closure (primary or after a silo), with weeks of TPN while gut function returns.',
    },
  },
  ddx: {
    junior: { options: [
      ['gastro', 'Gastroschisis', 'leading', 'Bowel out, right of cord, no sac.'],
      ['omph', 'Omphalocele', 'possible', 'Covered by a sac at the cord.'],
      ['hernia', 'Umbilical hernia', 'unlikely', 'Skin-covered.'],
    ] },
    senior: { options: [
      ['gs', 'Simple gastroschisis', 'leading', 'Classic.'],
      ['ruptured', 'Ruptured omphalocele', 'possible', 'Remnant sac, associated anomalies.'],
      ['complex', 'Complex gastroschisis', 'possible', 'Atresia found at surgery.'],
      ['bladder', 'Bladder or cloacal exstrophy', 'unlikely', 'Lower defect with bladder involvement.'],
    ] },
  },
  labs: { r: [
    ['Glucose', '52', 'mg/dL', '>45', 'normal'],
    ['Electrolytes', 'Normal', '', 'normal', 'normal'],
    ['Bowel inspection', 'Pink, no atresia or necrosis', '', '—', 'normal'],
  ] },
  decision: {
    junior: ['What does Phoenix need first?', [
      ['Bowel placed in a sterile bag, warmth, IV fluids, a stomach tube and surgery to put the bowel back', 'Exactly.', true],
      ['Push the bowel back in right away in the delivery room', 'Needs careful staged or surgical reduction.'],
      ['Feed him', 'Not yet.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Place lower body in sterile bowel bag, keep bowel midline and supported, warm, IV fluids at increased rates, OG decompression, antibiotics, then primary closure or silo with staged reduction; TPN until feeds tolerated', 'Correct.', true],
      ['Wrap in dry gauze only', 'Allows heat and fluid loss.'],
      ['Delay surgery for weeks', 'Close as soon as safe.'],
    ]],
    wrap: 'Phoenix has a silo placed and his bowel is gradually returned over 5 days. He goes home at 6 weeks, fully fed.',
  },
  debrief: {
    science: 'In gastroschisis, a small gap in the belly wall lets intestines slip out during development. Floating in amniotic fluid inflames the bowel, so it works slowly after birth.',
    pearl: 'Gastroschisis: right of the cord, no sac, usually isolated. Omphalocele: at the cord, with a sac, often with other anomalies. Protect, warm and hydrate.',
    uncertainty: 'Why gastroschisis is more common with young maternal age isn’t fully known.',
    human: 'Phoenix’s mom was young and frightened. A social worker and nurse supported her throughout the NICU stay.',
    closing: 'Prenatal diagnosis lets a team be ready.',
  },
  founder: 'Teaching point: abdominal wall defects comparison. Future SVG: gastroschisis vs omphalocele (original).',
});

export const BUTTON_BATTERY = makeCase({
  code: 'CASE-227', slug: 'button-battery', room: 'emergency-department', emergency: true,
  title: 'The Missing Remote Battery', summary: 'Eighteen-month-old Rory was playing with a TV remote. The battery is missing and he’s drooling and refusing to eat. A coin-shaped object is stuck in his food pipe.',
  specialty: 'Pediatric Emergency Medicine', system: 'Emergency & Resuscitation', minutes: [15, 20],
  patient: { name: 'Rory O’Sullivan', age: '18 months', concern: 'Drooling and refusing food after possible battery swallow', interests: ['Remote controls', 'Peekaboo'] },
  art: 'an 18-month-old white Irish toddler drooling in his father’s arms in an emergency department, a TV remote with an empty battery slot on the counter, a nurse spooning honey, an X-ray on a monitor showing a round object with a double ring',
  opening: {
    scene: 'Rory’s dad found him playing with the TV remote, battery cover off and the coin-sized battery missing. That was 90 minutes ago. Rory is drooling, gagging and won’t eat.',
    dialogue: 'I can’t find the battery anywhere.',
    narrator: 'A button battery stuck in the esophagus can burn through the wall in as little as two hours.',
    narratorRole: 'Pediatric emergency physician',
    speaker: 'Rory’s father',
  },
  history: {
    min: 3, speaker: 'Rory’s father',
    q: [
      ['When might he have swallowed it?', 'About 90 minutes ago.', 'Time is tissue.'],
      ['How big was the battery?', 'About the size of a nickel.', '20 mm lithium is most dangerous.'],
      ['Is he drooling or refusing food?', 'Yes.', 'Esophageal impaction.'],
      ['Any blood in vomit or stool?', 'No.', 'Late hemorrhage can be fatal.'],
      ['Has he had anything to drink?', 'No.', 'Honey can be given if older than 1 year and within 12 hours.'],
    ],
  },
  exam: {
    text: 'The emergency physician examines Rory.',
    f: [['Mouth', 'Drooling', 'abnormal'], ['Breathing', 'Mild noisy breathing', 'note'], ['Neck', 'No swelling', 'normal'], ['Belly', 'Soft', 'normal']],
    junior: ['What simple step can help before removal?', [
      ['Giving a few spoonfuls of honey to coat the battery (child over 1 year, swallowed within 12 hours)', 'Right. It slows the burn.', true],
      ['Make him vomit', 'Dangerous.'],
      ['Wait for it to pass', 'Batteries in the esophagus don’t wait.'],
    ]],
    senior: ['What does the X-ray “halo” or double-ring sign mean?', [
      ['A button battery rather than a coin; in the esophagus it requires emergent endoscopic removal', 'Correct.', true],
      ['A coin; observe 24 hours', 'Coins can be observed briefly; batteries can’t.'],
      ['It has passed to the stomach', 'Location is the esophagus on this film.'],
    ]],
  },
  model: {
    junior: {
      layers: [['stuck', 'Battery stuck in the food pipe', 'At a narrow spot.'], ['current', 'Saliva lets electricity flow', 'Creates a strong base (like lye).'], ['burn', 'The base burns the wall quickly', 'In hours.'], ['danger', 'Burn can reach big blood vessels or windpipe', 'Life-threatening.']],
      clues: [['remote', 'Missing remote battery', 'stuck', 'Source.'], ['drool', 'Drooling', 'stuck', 'Blocked.'], ['ring', 'Double ring on X-ray', 'stuck', 'Battery.'], ['time', '90 minutes passed', 'burn', 'Damage starts.'], ['honey', 'Honey slows the burn', 'current', 'Coats it.']],
      wrap: 'The battery got stuck in Rory’s food pipe. Saliva lets electricity flow, making a strong base that burns the wall in hours and can reach major blood vessels or the windpipe.',
    },
    senior: {
      layers: [['hydrox', 'Hydroxide generation at the negative pole', 'Liquefactive necrosis.'], ['ttime', 'Injury within 2 hours', 'Severe by 4 to 6 hours.'], ['site', 'Upper esophagus most common', 'Near aorta and trachea.'], ['late', 'Delayed complications', 'Fistula, stricture, aortoesophageal fistula.']],
      clues: [['halo', 'Halo sign', 'hydrox', 'Button battery.'], ['lat', 'Step-off on lateral view (negative pole faces away)', 'hydrox', 'Orientation.'], ['level', 'Upper esophagus', 'site', 'Location.'], ['nobleed', 'No hematemesis', 'late', 'No herald bleed yet.'], ['honeyl', 'Honey and sucralfate pre-removal', 'hydrox', 'Mitigation.']],
      wrap: 'Your model predicts that emergent removal plus acetic acid irrigation of the injury, then follow-up imaging, will reduce complications.',
    },
  },
  ddx: {
    junior: { options: [
      ['battery', 'Button battery stuck in food pipe', 'leading', 'Missing battery, drooling, double ring.'],
      ['coin', 'A coin', 'possible', 'X-ray helps tell them apart.'],
      ['virus', 'Sore throat from a virus', 'unlikely', 'History points elsewhere.'],
    ] },
    senior: { options: [
      ['bb', 'Esophageal button battery', 'leading', 'Emergency.'],
      ['coin', 'Esophageal coin', 'possible', 'No halo.'],
      ['magnets', 'Multiple magnets', 'possible', 'Different risk.'],
      ['croup', 'Croup', 'unlikely', 'History.'],
    ] },
  },
  labs: { r: [
    ['Neck and chest X-ray', 'Round object in upper esophagus with double ring (halo) sign', '', '—', 'abnormal'],
  ] },
  decision: {
    junior: ['What should happen right now?', [
      ['Honey while getting ready, then emergency removal with a scope', 'Exactly. Minutes matter.', true],
      ['Let it pass on its own', 'Not in the food pipe.'],
      ['Make him throw up', 'Can cause more injury.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Honey 10 mL every 10 minutes (up to 6 doses) if over 1 year and within 12 hours, NPO otherwise, emergent endoscopic removal, assess injury, consider CT or MRI for vascular proximity, observe for delayed complications', 'Correct.', true],
      ['Repeat X-ray in 24 hours', 'Dangerous delay.'],
      ['Ipecac', 'Contraindicated.'],
    ]],
    wrap: 'Rory gets honey and goes to the endoscopy suite within an hour. There is a shallow burn, which heals. His dad tapes the battery covers shut.',
  },
  debrief: {
    science: 'A button battery stuck against moist tissue completes a circuit. At the negative side, it creates hydroxide, a strong base that dissolves tissue quickly. Burns can extend to the aorta or windpipe.',
    pearl: 'Possible button battery swallow: X-ray right away. Esophageal battery = emergency removal. Give honey (over 1 year, within 12 hours) on the way.',
    uncertainty: 'How long to watch for delayed bleeding after removal is still being refined.',
    human: 'Rory’s dad felt terrible. The team said fast action was exactly the right thing.',
    closing: 'Small battery, big danger.',
  },
  founder: 'Teaching point: electrochemistry of injury, injury prevention. Pairs with caustic ingestion case.',
});
