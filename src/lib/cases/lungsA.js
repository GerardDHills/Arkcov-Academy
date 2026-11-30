import { makeCase } from './kit';

// Lungs and airway cases, part A. Values are illustrative teaching values.

const LB = 'Lungs & Breathing';

export const ALEX_CF = makeCase({
  code: 'CASE-113', slug: 'alex-cf', room: 'childrens-clinic',
  title: 'Salty Kisses', summary: 'Baby Mateus coughs constantly, has greasy stools and isn’t growing, and his mom says he tastes salty. One faulty channel explains it all.',
  specialty: 'Pediatric Pulmonology', system: LB, minutes: [20, 30],
  patient: { name: 'Mateus Silva', age: '8 months', concern: 'Chronic cough, oily stools and poor growth', interests: [] },
  art: 'an 8-month-old Brazilian American baby boy sitting on his mother’s lap in a pediatric clinic, thin with a slightly round belly, coughing, a pulmonologist explaining a sweat test device, warm afternoon light',
  opening: {
    scene: 'Mateus was adopted from Brazil at 6 months, and his newborn screen wasn’t available. He coughs every day, has had two pneumonias and his diapers are greasy and foul-smelling. His mom notices his skin tastes salty when she kisses him.',
    dialogue: 'He eats all the time but stays so small. And he tastes like the ocean.',
    narrator: 'When the lungs, the gut and the sweat all misbehave together, think about one channel that runs through all of them.',
    narratorRole: 'Pediatric pulmonologist',
    speaker: 'Mateus’s mother',
  },
  history: {
    min: 3, speaker: 'Mateus’s mother',
    q: [
      ['What are his stools like?', 'Big, greasy, float and smell terrible.', 'Fat in the stool suggests the pancreas isn’t making digestive enzymes.'],
      ['How many lung infections has he had?', 'Two pneumonias and a cough that never goes away.', 'Thick mucus traps bacteria.'],
      ['Does he eat well?', 'He’s always hungry.', 'Eating well but not growing means calories are being lost.'],
      ['Was he tested at birth?', 'We don’t have his newborn records.', 'US newborn screens test for CF.'],
      ['Did he have trouble pooping as a newborn?', 'His records mention a blocked bowel surgery at birth.', 'Meconium ileus is a classic newborn sign of CF.'],
    ],
  },
  exam: {
    text: 'The pulmonologist examines Mateus.',
    f: [['Weight', 'Below the 3rd percentile', 'low'], ['Breathing', 'Mild crackles, wet cough', 'abnormal'], ['Belly', 'Round and bloated', 'note'], ['Fingers', 'Normal', 'normal'], ['Skin', 'Salty taste reported', 'note']],
    junior: ['Which test helps most here?', [
      ['A sweat test to measure the salt in his sweat', 'Right. Very salty sweat is the hallmark of cystic fibrosis.', true],
      ['A cough medicine trial', 'Cough medicine won’t explain the stools or growth.'],
      ['An X-ray of his belly', 'May help, but doesn’t diagnose the cause.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Suspected cystic fibrosis: chronic wet cough, pancreatic insufficiency, failure to thrive and history of meconium ileus', 'Correct. Confirm with sweat chloride.', true],
      ['Celiac disease', 'Can cause poor growth and diarrhea, but not recurrent pneumonias and salty skin.'],
      ['Primary ciliary dyskinesia', 'Wet cough and infections, but normal pancreas and growth.'],
    ]],
  },
  model: {
    junior: {
      layers: [['gene', 'A faulty CFTR gene from each parent', 'CFTR is a salt-and-water channel.'], ['salt', 'Salt and water can’t move properly', 'Mucus gets thick and sticky.'], ['lungs', 'Sticky mucus traps germs in the lungs', 'Cough and infections.'], ['gut', 'Sticky mucus blocks the pancreas', 'Food isn’t digested, so he doesn’t grow.']],
      clues: [['salty', 'Salty-tasting skin', 'salt', 'Salt stays on the skin.'], ['cough', 'Daily wet cough', 'lungs', 'Mucus in the airways.'], ['stools', 'Greasy, floating stools', 'gut', 'Fat isn’t being digested.'], ['small', 'Hungry but small', 'gut', 'Calories lost in the stool.'], ['meconium', 'Bowel blockage at birth', 'gene', 'An early sign of CF.']],
      wrap: 'Mateus inherited two faulty CFTR genes, so salt and water can’t move properly. Thick mucus traps germs in his lungs and blocks his pancreas, so food isn’t digested and he doesn’t grow.',
    },
    senior: {
      layers: [['cftr', 'Biallelic CFTR mutations', 'Autosomal recessive.'], ['chan', 'Defective chloride transport', 'Dehydrated airway surface liquid.'], ['muco', 'Impaired mucociliary clearance', 'Chronic infection and inflammation.'], ['panc', 'Pancreatic duct obstruction', 'Exocrine insufficiency, fat malabsorption.'], ['sweat', 'Failed chloride reabsorption in sweat ducts', 'High sweat chloride.']],
      clues: [['mi', 'Meconium ileus', 'cftr', 'Pathognomonic in most cases.'], ['sc', 'Sweat chloride 98', 'sweat', 'Diagnostic over 60.'], ['fe', 'Low fecal elastase', 'panc', 'Pancreatic insufficiency.'], ['cx', 'Staph aureus on airway culture', 'muco', 'Typical early organism.'], ['geno', 'F508del on both alleles', 'cftr', 'Most common variant.']],
      wrap: 'Your model predicts a sweat chloride over 60, low fecal elastase, and dramatic improvement with CFTR modulators, enzymes and airway clearance.',
    },
  },
  ddx: {
    junior: { options: [
      ['cf', 'Cystic fibrosis', 'leading', 'Lungs, gut and salty skin together.'],
      ['celiac', 'Celiac disease', 'possible', 'Poor growth and diarrhea, but not lung infections.'],
      ['immune', 'Weak immune system', 'possible', 'Many infections, but not greasy stools.'],
      ['asthma', 'Asthma', 'unlikely', 'Doesn’t affect growth or stools.'],
    ] },
    senior: { options: [
      ['cf', 'Cystic fibrosis', 'leading', 'Multisystem CFTR picture.'],
      ['sds', 'Shwachman-Diamond syndrome', 'possible', 'Pancreatic insufficiency with neutropenia and bone changes.'],
      ['pcd', 'Primary ciliary dyskinesia', 'possible', 'Respiratory only; situs inversus in half.'],
      ['immuno', 'Primary immunodeficiency', 'possible', 'Check immunoglobulins.'],
      ['celiac', 'Celiac disease', 'possible', 'tTG-IgA.'],
    ] },
  },
  labs: { both: true, r: [
    ['Sweat chloride', '98', 'mmol/L', 'under 30 normal; 60 or more is CF', 'high'],
    ['Fecal elastase', '18', 'mcg/g', 'over 200', 'low'],
    ['Throat culture', 'Staphylococcus aureus', '', '—', 'abnormal'],
    ['CFTR genetic testing', 'F508del / F508del', '', '—', 'abnormal'],
    ['Vitamin E', 'Low', '', 'normal', 'low', 'Fat-soluble vitamins are poorly absorbed'],
  ] },
  decision: {
    junior: ['What helps Mateus?', [
      ['Enzymes with every meal, vitamins, daily chest therapy, and a medicine that helps the faulty channel work', 'Exactly. CF care has changed lives dramatically.', true],
      ['Cough syrup', 'Won’t address the cause.'],
      ['Eating less fat', 'He needs extra calories and fat, plus enzymes.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Pancreatic enzymes, ADEK vitamins, high-calorie diet, airway clearance, CF center care, and a CFTR modulator when eligible', 'Correct.', true],
      ['Antibiotics only', 'Treats infections but not the underlying disease.'],
      ['Lung transplant evaluation', 'Far in the future, if ever.'],
    ]],
    wrap: 'Mateus starts enzymes and vitamins and his parents learn chest physiotherapy. Six months later he has climbed to the 15th percentile and his cough is quieter.',
  },
  debrief: {
    science: 'CFTR is a channel that moves chloride out of cells, pulling water with it. Without it, mucus in the lungs and pancreas becomes thick and sticky. In sweat glands, the same channel normally pulls salt back in, so people with CF have very salty sweat.',
    pearl: 'Salty skin, chronic wet cough and greasy stools in a child who isn’t growing: get a sweat test.',
    uncertainty: 'CFTR modulators have transformed CF, but not every variant responds, and long-term effects are still being studied.',
    human: 'Mateus’s parents had to learn a whole new daily routine. CF care teams include dietitians, therapists and social workers for that reason.',
    closing: 'One channel, many organs. Understanding the mechanism unlocks the treatment.',
  },
  founder: 'Teaching point: CFTR physiology; recessive inheritance; multisystem disease. Atlas pairing: CF vs PCD comparison table (from the pulmonary board review). Pairs with Senior Unit 1 (DNA to protein).',
});

export const TODDLER_FB = makeCase({
  code: 'CASE-114', slug: 'toddler-fb', room: 'emergency-department', emergency: true,
  title: 'The Peanut Snack', summary: 'Two-year-old Zane started coughing while eating peanuts, then calmed down. Now one side of his chest whistles. Find what went down the wrong pipe.',
  specialty: 'Pediatric Emergency Medicine', system: LB, minutes: [15, 25],
  patient: { name: 'Zane Whitaker', age: 2, concern: 'Sudden choking episode, now wheezing', interests: ['Trains', 'Bubbles'] },
  art: 'a 2-year-old white toddler boy sitting on his mother’s lap in an emergency room coughing, a small bowl of peanuts circled on a tablet image, a doctor listening to one side of his chest, a chest x-ray on a monitor',
  opening: {
    scene: 'Zane was eating peanuts with his older brother when he suddenly coughed and gagged for a minute. He seemed fine after, but six hours later he’s wheezing on the right side and still coughing.',
    dialogue: 'He choked on something, then he was fine. Now he’s whistling when he breathes.',
    narrator: 'A sudden choking episode followed by a quiet period is the classic story of something stuck in an airway.',
    narratorRole: 'Pediatric emergency physician',
    speaker: 'Zane’s mother',
  },
  history: {
    min: 3, speaker: 'Zane’s mother',
    q: [
      ['What was he eating?', 'Peanuts from his brother’s snack.', 'Nuts are a top cause of aspiration in toddlers.'],
      ['Did the cough start suddenly?', 'All at once, while eating.', 'A sudden choking episode is the most important clue.'],
      ['Has he had a cold?', 'No.', 'Wheezing without cold symptoms points away from asthma or bronchiolitis.'],
      ['Has he wheezed before?', 'Never.', 'First-time wheeze with a choking story is foreign body until proven otherwise.'],
      ['Is he turning blue or struggling?', 'No, just coughing.', 'Partial obstruction.'],
    ],
  },
  exam: {
    text: 'The doctor examines Zane.',
    f: [['Oxygen saturation', '96%', 'normal'], ['Breathing', 'Mildly fast', 'note'], ['Right chest', 'Less air movement, wheeze on that side only', 'abnormal'], ['Left chest', 'Clear', 'normal'], ['Throat', 'Nothing visible', 'normal']],
    junior: ['Why does a wheeze on just one side matter?', [
      ['Something may be blocking one airway, not all of them like asthma', 'Right. One-sided findings suggest a local blockage.', true],
      ['It means asthma', 'Asthma usually wheezes on both sides.'],
      ['It doesn’t matter', 'It’s a key clue.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Probable right mainstem bronchus foreign body', 'Correct. The right bronchus is wider and more vertical.', true],
      ['Bronchiolitis', 'No viral prodrome; unilateral findings.'],
      ['First asthma attack', 'Unilateral and with a choking story.'],
    ]],
  },
  model: {
    junior: {
      layers: [['inhale', 'A peanut went down the windpipe', 'Instead of the food pipe.'], ['right', 'It slid into the right airway', 'The right side is straighter and wider.'], ['partial', 'It partly blocks the airway', 'Air squeezes past it, whistling.'], ['trap', 'Air gets trapped behind it', 'One lung looks puffy on X-ray.']],
      clues: [['choke', 'Sudden choking while eating peanuts', 'inhale', 'The moment it went in.'], ['quiet', 'Seemed fine after', 'right', 'It settled in place.'], ['wheeze', 'Wheeze on the right only', 'partial', 'Narrowed airway.'], ['xray', 'Right lung puffy on exhale X-ray', 'trap', 'Air can get in but not out.']],
      wrap: 'A peanut went down Zane’s windpipe and into his right airway. It partly blocks it, so air whistles past and gets trapped behind it.',
    },
    senior: {
      layers: [['asp', 'Aspiration event', 'Toddlers lack molars and coordinated swallowing.'], ['anat', 'Right mainstem predilection', 'Wider, more vertical.'], ['valve', 'Ball-valve effect', 'Air enters on inspiration, can’t exit.'], ['inflam', 'Organic material swells and inflames', 'Peanuts cause airway inflammation.']],
      clues: [['ep', 'Choking episode', 'asp', 'Most sensitive history.'], ['rt', 'Right-sided findings', 'anat', 'Typical location.'], ['hyper', 'Hyperinflation on expiratory film', 'valve', 'Air trapping.'], ['nut', 'Peanut', 'inflam', 'Oils irritate the mucosa.']],
      wrap: 'Your model predicts air trapping on the right on expiratory or decubitus films (X-ray is often normal) and removal by rigid bronchoscopy.',
    },
  },
  ddx: {
    junior: { options: [
      ['fb', 'Something stuck in the airway', 'leading', 'Choking story and one-sided wheeze.'],
      ['asthma', 'Asthma', 'possible', 'Usually both sides and with colds.'],
      ['cold', 'A chest cold', 'possible', 'No cold symptoms.'],
      ['croup', 'Croup', 'unlikely', 'Barky cough with a cold.'],
    ] },
    senior: { options: [
      ['fb', 'Bronchial foreign body', 'leading', 'Classic triad: choking, cough, unilateral wheeze.'],
      ['asthma', 'Asthma', 'possible', 'Bilateral, responds to albuterol.'],
      ['pna', 'Pneumonia', 'possible', 'Fever and focal crackles.'],
      ['eso', 'Esophageal foreign body', 'possible', 'Drooling, refusing food; can compress the trachea.'],
      ['ring', 'Vascular ring', 'unlikely', 'Chronic symptoms.'],
    ] },
  },
  labs: { title: 'Imaging', r: [
    ['Chest X-ray (inspiration)', 'Looks nearly normal', '', '—', 'note', 'Most nuts don’t show on X-ray'],
    ['Chest X-ray (expiration)', 'Right lung stays inflated', '', '—', 'abnormal'],
    ['Right lateral decubitus film', 'Right lung doesn’t deflate when lying on it', '', '—', 'abnormal'],
  ] },
  decision: {
    junior: ['What does Zane need?', [
      ['A doctor to look into his airway with a scope and pull the peanut out', 'Exactly. And no whole nuts until he’s older.', true],
      ['An inhaler and go home', 'Medicine won’t remove a peanut.'],
      ['Wait for him to cough it out', 'It could move and block more.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Rigid bronchoscopy for removal under general anesthesia; avoid blind finger sweeps; counsel on choking hazards under age 4', 'Correct.', true],
      ['Back blows now', 'For complete obstruction in a choking child; he’s stable with partial obstruction.'],
      ['Treat with antibiotics and recheck', 'Delays definitive care.'],
    ]],
    wrap: 'The ENT team removes half a peanut from Zane’s right bronchus. He’s eating ice cream an hour later. His family moves nuts out of reach.',
  },
  debrief: {
    science: 'The windpipe splits into right and left bronchi. The right is wider and more vertical, so inhaled objects usually land there. A partly blocked airway lets air in but not out, like a one-way valve, and the trapped air is the clue on X-ray.',
    pearl: 'No whole nuts, popcorn, whole grapes, hard candy or hot dog rounds for children under 4. A sudden choking episode followed by cough or wheeze needs evaluation, even if the child seems fine.',
    uncertainty: 'X-rays are normal in many children with airway foreign bodies, so history drives the decision.',
    human: 'Zane’s brother felt terrible. The doctor gave him a job: being the family’s snack safety captain.',
    closing: 'One sentence in a history (“he choked on something”) can be the whole diagnosis.',
  },
  founder: 'Teaching point: bronchial anatomy and ball-valve physics. From the pulmonary board review: sudden onset, asymmetric wheeze, rigid bronchoscopy.',
});

export const BABY_LARYNGOMALACIA = makeCase({
  code: 'CASE-115', slug: 'baby-laryngomalacia', room: 'childrens-clinic',
  title: 'The Noisy Breather', summary: 'Baby Freya makes a squeaky sound when she breathes in, louder when lying on her back. Is it dangerous? Learn the most common cause of noisy breathing in babies.',
  specialty: 'Pediatric Otolaryngology', system: LB, minutes: [15, 20],
  patient: { name: 'Freya Johansson', age: '6 weeks', concern: 'Squeaky noise with every breath', interests: [] },
  art: 'a 6-week-old baby girl with blond fuzz lying contentedly on her tummy on her father’s chest in a pediatric clinic, a pediatrician listening to her breathing, a growth chart on the wall showing steady growth',
  opening: {
    scene: 'Freya has made a high-pitched squeak with each breath since she was 2 weeks old. It’s loudest when she’s on her back, crying or feeding, and quieter when she lies on her tummy. She’s eating and growing well.',
    dialogue: 'It sounds like a squeaky toy. Is she OK?',
    narrator: 'Noisy breathing in on inspiration means the narrowing is above the chest, in the upper airway.',
    narratorRole: 'Pediatric ENT surgeon',
    speaker: 'Freya’s father',
  },
  history: {
    min: 3, speaker: 'Freya’s father',
    q: [
      ['When is the noise loudest?', 'On her back, when she cries or eats.', 'Floppy tissue collapses more with strong breaths and on the back.'],
      ['Is she growing well?', 'Right on track.', 'Good growth is the most reassuring sign.'],
      ['Does she turn blue or stop breathing?', 'Never.', 'Those would be red flags.'],
      ['Does she choke or spit up a lot?', 'She spits up some.', 'Reflux often accompanies laryngomalacia.'],
      ['Is her cry normal?', 'Yes, loud and strong.', 'A hoarse or weak cry would suggest a vocal cord problem.'],
    ],
  },
  exam: {
    text: 'The ENT surgeon examines Freya and looks at her voice box with a tiny flexible scope.',
    f: [['Noise', 'High-pitched squeak on breathing in', 'abnormal'], ['Position', 'Quieter on her tummy', 'note'], ['Breathing effort', 'No retractions', 'normal'], ['Oxygen saturation', '99%', 'normal'], ['Scope', 'Floppy tissue above the vocal cords collapses inward with each breath', 'abnormal']],
    junior: ['What makes this noise less worrying?', [
      ['She’s growing well, never turns blue, has a normal cry and breathes easily', 'Right. Those are the most important checks.', true],
      ['It’s very loud', 'Loudness doesn’t equal danger.'],
      ['It started early', 'Timing alone doesn’t reassure.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Laryngomalacia: inspiratory stridor worse supine and with feeding, normal growth, floppy supraglottic tissue on laryngoscopy', 'Correct. Most common cause of infant stridor.', true],
      ['Vocal cord paralysis', 'Weak or hoarse cry, often after heart surgery.'],
      ['Subglottic hemangioma', 'Biphasic stridor, often with a beard-distribution hemangioma.'],
    ]],
  },
  model: {
    junior: {
      layers: [['soft', 'The tissue above her voice box is soft and floppy', 'It will firm up as she grows.'], ['suck', 'Breathing in pulls it inward', 'Like a wet straw collapsing.'], ['noise', 'Air rushing past makes a squeak', 'Stridor.'], ['better', 'Gravity and growth help', 'Tummy time and age improve it.']],
      clues: [['squeak', 'Squeak breathing in', 'noise', 'Upper airway narrowing.'], ['back', 'Louder on her back', 'suck', 'Tissue falls back.'], ['tummy', 'Quieter on her tummy', 'better', 'Gravity pulls tissue forward.'], ['scope', 'Floppy tissue on the scope', 'soft', 'The cause.'], ['grow', 'Growing well', 'better', 'Not affecting her feeding or oxygen.']],
      wrap: 'The tissue above Freya’s voice box is soft and collapses inward when she breathes in, making a squeak. As she grows, the tissue will firm up and the noise will fade.',
    },
    senior: {
      layers: [['imm', 'Immature laryngeal cartilage and tone', 'Supraglottic collapse.'], ['venturi', 'Negative inspiratory pressure (Bernoulli)', 'Pulls tissue inward.'], ['strid', 'Inspiratory stridor', 'Extrathoracic obstruction.'], ['gerd', 'Reflux worsens edema', 'Common coexisting condition.']],
      clues: [['insp', 'Inspiratory only', 'strid', 'Extrathoracic.'], ['feed', 'Worse with feeding and crying', 'venturi', 'Higher airflow.'], ['spit', 'Spitting up', 'gerd', 'Reflux.'], ['omega', 'Omega-shaped epiglottis, short aryepiglottic folds', 'imm', 'Classic scope findings.']],
      wrap: 'Your model predicts peak noise at 4 to 8 months and resolution by 12 to 24 months in most babies.',
    },
  },
  ddx: {
    junior: { options: [
      ['lm', 'Floppy tissue above the voice box (laryngomalacia)', 'leading', 'Squeak breathing in, better on her tummy, growing well.'],
      ['croup', 'Croup', 'unlikely', 'Comes with a cold and a barky cough.'],
      ['cords', 'Vocal cords not moving', 'possible', 'Would cause a weak cry.'],
      ['nose', 'Stuffy nose', 'possible', 'Makes snorty noises, not a high squeak.'],
    ] },
    senior: { options: [
      ['lm', 'Laryngomalacia', 'leading', 'Most common cause of congenital stridor.'],
      ['vcp', 'Vocal cord paralysis', 'possible', 'Second most common; weak cry.'],
      ['sgs', 'Subglottic stenosis', 'possible', 'Often after intubation; biphasic stridor.'],
      ['hem', 'Subglottic hemangioma', 'cantmiss', 'Grows in the first months; treated with propranolol.'],
      ['ring', 'Vascular ring', 'possible', 'Biphasic or expiratory noise, feeding trouble.'],
    ] },
  },
  decision: {
    junior: ['What should Freya’s family hear?', [
      ['This is common and usually goes away by itself; watch growth and call if she turns blue or struggles', 'Exactly. Reassurance with a safety plan.', true],
      ['She needs surgery now', 'Only for severe cases that affect breathing or growth.'],
      ['Keep her on her back all the time', 'Safe sleep on the back is still right at night; the noise there is expected.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Reassurance, treat reflux symptoms if bothersome, safe sleep on the back, monitor growth; supraglottoplasty only for severe disease', 'Correct.', true],
      ['Tracheostomy', 'Rarely needed.'],
      ['Steroids', 'Not helpful for laryngomalacia.'],
    ]],
    wrap: 'Freya’s squeak peaks at 6 months and fades by her first birthday. Her dad records her laughing instead.',
  },
  debrief: {
    science: 'When you breathe in, air speeds up through narrow spots and pressure drops (the Bernoulli effect). Soft tissue near that spot gets pulled inward. In babies, the tissue above the voice box is soft, so it flutters and squeaks.',
    pearl: 'Inspiratory stridor = upper airway (above the chest). Expiratory wheeze = lower airways. Biphasic = fixed narrowing in between.',
    uncertainty: 'A small number of babies have severe laryngomalacia that needs surgery. Growth and breathing effort guide that decision.',
    human: 'Freya’s parents slept better once they knew which signs to watch for.',
    closing: 'Physics explains a squeak, and growth fixes it.',
  },
  founder: 'Teaching point: Bernoulli principle in airways; inspiratory vs expiratory noise. From the pulmonary board review: most common cause of neonatal stridor, inspiratory only.',
});

export const EPIGLOTTITIS = makeCase({
  code: 'CASE-116', slug: 'epiglottitis', room: 'emergency-department', emergency: true,
  title: 'Sitting Up and Drooling', summary: 'Four-year-old Pita is sitting forward, drooling and won’t lie down. He has never had a vaccine. Protect the airway before anything else.',
  specialty: 'Pediatric Emergency Medicine', system: LB, minutes: [15, 25],
  patient: { name: 'Pita Faleolo', age: 4, concern: 'High fever, drooling and trouble breathing', interests: ['Rugby balls', 'Dinosaurs'] },
  art: 'a 4-year-old Samoan American boy sitting upright on his father’s lap in an emergency room, leaning forward with his chin out, drooling, looking frightened, an anesthesiologist and ENT surgeon calmly preparing nearby, quiet urgent scene',
  opening: {
    scene: 'Pita woke with a sore throat and fever of 40 °C. Within hours he refused to swallow, started drooling and now sits leaning forward with his chin pushed out. His family didn’t vaccinate.',
    dialogue: 'He won’t lie down and he can’t swallow his own spit.',
    narrator: 'Some emergencies are about what you don’t do. Don’t upset him, don’t lay him down, don’t look in his throat.',
    narratorRole: 'Pediatric anesthesiologist',
    speaker: 'Pita’s father',
  },
  history: {
    min: 3, speaker: 'Pita’s father',
    q: [
      ['How fast did this come on?', 'Over about 6 hours.', 'Rapid onset fits epiglottitis.'],
      ['Has he been vaccinated?', 'No. We decided not to.', 'Hib vaccine has made epiglottitis rare in vaccinated children.'],
      ['Does he have a barky cough?', 'No cough at all.', 'A barky cough suggests croup instead.'],
      ['Can he swallow?', 'He won’t even swallow juice.', 'Painful swallowing and drooling are key signs.'],
      ['Has he been around anyone sick?', 'Not that we know.', 'Close contacts may need preventive antibiotics.'],
    ],
  },
  exam: {
    text: 'From across the room, the team observes Pita without upsetting him.',
    f: [['Position', 'Sitting forward, neck extended (tripod, sniffing)', 'abnormal'], ['Drooling', 'Yes', 'abnormal'], ['Voice', 'Muffled', 'abnormal'], ['Temperature', '40.1 °C', 'high'], ['Stridor', 'Soft, low-pitched', 'abnormal'], ['Appearance', 'Toxic, anxious', 'abnormal']],
    junior: ['What should the team NOT do right now?', [
      ['Make him lie down or look in his throat with a tongue depressor', 'Right. Upsetting him could close his swollen airway completely.', true],
      ['Keep his father with him', 'Keeping a parent close keeps him calm.'],
      ['Call the anesthesia team', 'That’s exactly what they should do.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Suspected acute epiglottitis: the “4 Ds” (drooling, dysphagia, dysphonia, distress), toxic, unvaccinated', 'Correct. Secure the airway in the operating room with ENT ready.', true],
      ['Croup', 'Croup is gradual, with a barky cough and a well-appearing child.'],
      ['Peritonsillar abscess', 'Unilateral swelling, uvula deviation, usually older children.'],
    ]],
  },
  act: {
    title: 'Protect the airway',
    junior: {
      prompt: 'Put the steps in order.',
      steps: [['Keep him calm on his father’s lap, sitting up', 'Crying can close the airway.'], ['Give oxygen gently if he accepts it', 'Don’t force a mask.'], ['Call anesthesia and the ENT surgeon', 'Airway experts.'], ['Place the breathing tube in the operating room', 'With surgery ready if needed.'], ['Then start IV antibiotics', 'After the airway is safe.']],
      distractors: [['Look in his throat with a tongue depressor', 'Could trigger complete blockage.'], ['Put the IV in first while he cries', 'Wait until the airway is safe.']],
    },
    senior: {
      prompt: 'Order the management.',
      steps: [['Minimize agitation; position of comfort with parent', 'Prevent complete obstruction.'], ['Mobilize anesthesia and ENT', 'Difficult airway team.'], ['Controlled intubation in the OR with tracheostomy backup', 'Inhalational induction.'], ['Blood cultures and IV ceftriaxone after airway secured', 'Cover Hib and others.'], ['Rifampin prophylaxis for close contacts as indicated', 'Hib exposure.']],
      distractors: [['Lateral neck X-ray before securing the airway in an unstable child', 'Never send an unstable child to radiology.'], ['Nebulized racemic epinephrine as the main treatment', 'Used for croup, not epiglottitis.']],
    },
  },
  model: {
    junior: {
      layers: [['germ', 'A bacterium infected the epiglottis', 'The flap that covers the windpipe when you swallow.'], ['swell', 'The flap swelled up fast', 'Like a cherry.'], ['narrow', 'It narrows the airway', 'Hard to breathe and swallow.'], ['position', 'He leans forward to keep the airway open', 'His body knows.']],
      clues: [['novax', 'Not vaccinated', 'germ', 'No protection against Hib.'], ['fast', 'Six hours from fine to sick', 'swell', 'Fast swelling.'], ['drool', 'Drooling', 'narrow', 'Can’t swallow past the swelling.'], ['tripod', 'Sitting forward, chin out', 'position', 'Opens the airway.'], ['muffled', 'Muffled voice', 'narrow', 'Swelling above the vocal cords.']],
      wrap: 'Bacteria infected Pita’s epiglottis, which swelled quickly like a cherry. It narrows his airway so he can’t swallow, and he leans forward to keep breathing.',
    },
    senior: {
      layers: [['hib', 'Haemophilus influenzae type b (or strep, staph)', 'Unvaccinated host.'], ['cell', 'Supraglottic cellulitis', 'Epiglottis and aryepiglottic folds.'], ['obst', 'Dynamic supraglottic obstruction', 'Risk of sudden complete occlusion.'], ['sys', 'Bacteremia', 'Toxic appearance.']],
      clues: [['vax', 'Unimmunized', 'hib', 'Hib risk.'], ['4d', 'Drooling, dysphagia, dysphonia, distress', 'cell', 'Supraglottic inflammation.'], ['thumb', 'Thumbprint sign on X-ray', 'cell', 'Swollen epiglottis.'], ['bc', 'Blood culture grows Hib', 'sys', 'Confirms.']],
      wrap: 'Your model predicts a swollen cherry-red epiglottis at intubation and Hib in the blood culture.',
    },
  },
  ddx: {
    junior: { options: [
      ['epi', 'Swollen epiglottis (epiglottitis)', 'leading', 'Drooling, sitting forward, high fever, unvaccinated.'],
      ['croup', 'Croup', 'possible', 'Barky cough and usually less sick.'],
      ['abscess', 'Throat abscess', 'possible', 'Can cause drooling and muffled voice.'],
      ['fb', 'Something stuck in the throat', 'possible', 'Usually without high fever.'],
    ] },
    senior: { options: [
      ['epi', 'Acute epiglottitis', 'leading', 'Classic.'],
      ['trach', 'Bacterial tracheitis', 'cantmiss', 'Toxic with croupy cough after a viral illness.'],
      ['rpa', 'Retropharyngeal abscess', 'possible', 'Neck stiffness, widened prevertebral space.'],
      ['pta', 'Peritonsillar abscess', 'possible', 'Uvular deviation, trismus.'],
      ['croup', 'Croup', 'unlikely', 'Gradual, barky, nontoxic.'],
    ] },
  },
  labs: { title: 'After the airway is secured', r: [
    ['Direct view in the OR', 'Cherry-red, swollen epiglottis', '', '—', 'abnormal'],
    ['Blood culture', 'Haemophilus influenzae type b', '', 'no growth', 'abnormal'],
    ['White blood cells', '24.5', '× 10³/µL', '5–15', 'high'],
  ] },
  decision: {
    junior: ['What kept Pita safe?', [
      ['A calm team that protected his airway first, then antibiotics, and now vaccines', 'Exactly. The Hib vaccine prevents this disease.', true],
      ['Looking in his throat right away', 'That could have closed his airway.'],
      ['Sending him home with antibiotics', 'He needed his airway protected.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['ICU with secured airway, IV ceftriaxone, extubate when swelling resolves, catch-up immunizations, prophylaxis for contacts', 'Correct.', true],
      ['Steroids instead of antibiotics', 'Antibiotics are essential.'],
      ['No vaccine changes', 'Catch-up vaccination prevents recurrence and protects others.'],
    ]],
    wrap: 'Pita is extubated after two days. His parents talk with the team, ask lots of questions and decide to start catch-up vaccines for him and his sister.',
  },
  debrief: {
    science: 'The epiglottis is a flap that covers the windpipe when you swallow. When infected, it swells and narrows the opening to the airway. Agitation increases airflow and can suck the swollen tissue shut.',
    pearl: 'Drooling, muffled voice, sitting forward and toxic appearance: protect the airway first, quietly, with experts.',
    uncertainty: 'Epiglottitis is now rare, so many healthcare workers have never seen a case. Simulation training matters.',
    human: 'Pita’s parents had questions about vaccines for years. Respectful conversations after the crisis changed their minds.',
    closing: 'Vaccines turned a common killer into a textbook rarity.',
  },
  founder: 'Teaching point: airway anatomy; “what not to do” in emergencies; Hib vaccine impact. Contrast with croup (CASE-053).',
});

export const BABY_PERTUSSIS = makeCase({
  code: 'CASE-117', slug: 'baby-pertussis', room: 'emergency-department', emergency: true,
  title: 'Coughing Until Blue', summary: 'Six-week-old Noor has coughing fits so strong she turns blue, then stops breathing. Find the germ, and the family members who brought it home.',
  specialty: 'Pediatric Infectious Diseases', system: LB, minutes: [20, 30],
  patient: { name: 'Noor Haddadin', age: '6 weeks', concern: 'Coughing fits and pauses in breathing', interests: [] },
  art: 'a 6-week-old Middle Eastern baby girl in a hospital crib with a nasal cannula, a nurse gently suctioning her nose, a monitor showing oxygen levels, her teenage brother wearing a mask and coughing into his elbow in the doorway, soft hospital light',
  opening: {
    scene: 'Noor started with a runny nose two weeks ago. Now she has fits of rapid coughs, turns red then blue, and twice stopped breathing until her mom picked her up. Her 15-year-old brother has had a cough for a month.',
    dialogue: 'She coughs and coughs and then she just stops breathing. Her brother has had a cough forever.',
    narrator: 'In older kids, whooping cough is a nuisance. In young babies, it can be deadly.',
    narratorRole: 'Pediatric infectious disease specialist',
    speaker: 'Noor’s mother',
  },
  history: {
    min: 3, speaker: 'Noor’s mother',
    q: [
      ['Has she had any vaccines?', 'Her first ones are at 2 months.', 'Too young to be protected by her own vaccines.'],
      ['Did you get a Tdap vaccine during pregnancy?', 'No, I didn’t know about it.', 'Tdap in pregnancy passes antibodies that protect newborns.'],
      ['Does she have fever?', 'No.', 'Pertussis usually causes little or no fever.'],
      ['How is her brother’s cough?', 'Fits of coughing, sometimes he vomits after.', 'Teens and adults often spread pertussis without knowing.'],
      ['Is she feeding?', 'She’s too tired after coughing fits.', 'Poor feeding and dehydration are risks.'],
    ],
  },
  exam: {
    text: 'The team examines Noor between coughing fits.',
    f: [['Between fits', 'Looks almost well', 'note'], ['During a fit', 'Rapid coughs, turns blue, oxygen drops to 78%', 'abnormal'], ['Temperature', '37.2 °C', 'normal'], ['Lungs', 'Clear between fits', 'normal'], ['Eyes', 'Small red spots in the whites of the eyes', 'abnormal']],
    junior: ['Why is Noor at higher risk than her brother?', [
      ['She’s too young for her own vaccines, her airways are tiny, and babies can stop breathing with this germ', 'Right. Babies under 3 months have the most severe disease.', true],
      ['Babies have stronger coughs', 'It’s the opposite.'],
      ['She isn’t at higher risk', 'Young infants are at the highest risk.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Infant pertussis with paroxysmal cough, apnea and cyanosis; brother is the likely source', 'Correct. Admit for monitoring; check a white blood cell count.', true],
      ['Bronchiolitis', 'Bronchiolitis has wheeze and crackles; she’s clear between fits.'],
      ['Reflux with choking', 'Doesn’t explain the cough pattern and the sick brother.'],
    ]],
  },
  model: {
    junior: {
      layers: [['spread', 'Her brother spread the germ', 'His cough wasn’t treated.'], ['toxin', 'The bacteria release toxins', 'That damage airway cleaning hairs.'], ['fits', 'Thick mucus causes coughing fits', 'Rapid coughs without time to breathe.'], ['apnea', 'Tiny babies may stop breathing', 'The most dangerous part.']],
      clues: [['brother', 'Brother coughing for a month', 'spread', 'The source.'], ['novax', 'Too young for vaccines; mom had no Tdap', 'spread', 'No protection.'], ['fits', 'Fits until blue', 'fits', 'Paroxysms.'], ['stops', 'Stops breathing', 'apnea', 'A sign of severe disease.'], ['nofever', 'No fever', 'toxin', 'The toxin, not inflammation, drives symptoms.']],
      wrap: 'Noor’s brother spread the whooping cough bacteria. Their toxins wreck her airway cleaning hairs, so she coughs in fits until she turns blue, and as a tiny baby she sometimes stops breathing.',
    },
    senior: {
      layers: [['bp', 'Bordetella pertussis transmission', 'Adolescent or adult household source.'], ['ptx', 'Pertussis toxin', 'Lymphocytosis, impaired immune response.'], ['cilia', 'Ciliary damage', 'Paroxysmal cough.'], ['infant', 'Infant complications', 'Apnea, pulmonary hypertension with very high WBC.']],
      clues: [['sib', 'Sibling with month-long cough', 'bp', 'Source.'], ['lymph', 'Lymphocyte count 22,000', 'ptx', 'Toxin effect.'], ['par', 'Paroxysms with posttussive cyanosis', 'cilia', 'Mucus clearance failure.'], ['apnea', 'Apnea', 'infant', 'Infant-specific danger.'], ['pcr', 'Positive PCR', 'bp', 'Diagnosis.']],
      wrap: 'Your model predicts a positive pertussis PCR and marked lymphocytosis; very high counts raise concern for pulmonary hypertension.',
    },
  },
  ddx: {
    junior: { options: [
      ['pert', 'Whooping cough (pertussis)', 'leading', 'Coughing fits, turns blue, sick brother.'],
      ['rsv', 'RSV bronchiolitis', 'possible', 'Common in babies, usually with wheeze.'],
      ['choke', 'Choking on spit-up', 'possible', 'Doesn’t explain the brother’s cough.'],
      ['heart', 'Heart problem', 'possible', 'Blue spells can be from the heart.'],
    ] },
    senior: { options: [
      ['pert', 'Pertussis', 'leading', 'Classic infant presentation with household contact.'],
      ['rsv', 'RSV', 'possible', 'Apnea possible in young infants.'],
      ['chlam', 'Chlamydia pneumonia', 'possible', 'Staccato cough at 4 to 12 weeks, conjunctivitis.'],
      ['brue', 'BRUE from reflux', 'possible', 'Diagnosis of exclusion.'],
      ['cyan', 'Cyanotic heart disease', 'cantmiss', 'Check saturations between fits.'],
    ] },
  },
  labs: { r: [
    ['Pertussis PCR (nose swab)', 'Positive', '', 'negative', 'abnormal'],
    ['White blood cells', '28.0', '× 10³/µL', '5–19.5', 'high', 'Mostly lymphocytes'],
    ['Chest X-ray', 'Mild peribronchial thickening', '', '—', 'note'],
    ['Brother’s PCR', 'Positive', '', 'negative', 'abnormal'],
  ] },
  decision: {
    junior: ['What helps Noor and protects others?', [
      ['Hospital monitoring, an antibiotic, and antibiotics for everyone at home', 'Exactly. And Tdap in every future pregnancy.', true],
      ['Cough medicine at home', 'She needs monitoring for breathing pauses.'],
      ['Treat only Noor', 'The whole household needs treatment.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Admit with apnea monitoring, azithromycin, supportive care; treat all household contacts; Tdap in every pregnancy; report to public health', 'Correct.', true],
      ['Erythromycin', 'Linked to pyloric stenosis in young infants; azithromycin preferred.'],
      ['No antibiotics because cough has lasted weeks', 'Still treat infants and contacts to stop spread.'],
    ]],
    wrap: 'Noor stays in the hospital for a week with a few more pauses that respond to stimulation. Everyone at home takes azithromycin. Her mother promises Tdap in her next pregnancy.',
  },
  debrief: {
    science: 'Pertussis bacteria release toxins that paralyze the hair-like cilia that sweep mucus out of the airways. Mucus builds up, causing violent coughing fits. In tiny babies, the airways are so small and breathing control so immature that they may stop breathing instead.',
    pearl: 'Tdap during every pregnancy protects babies before they can be vaccinated. Teens and adults with weeks of cough can carry pertussis.',
    uncertainty: 'Protection from pertussis vaccines fades over time, which is why boosters and pregnancy vaccination matter.',
    human: 'Noor’s brother felt awful. The family learned that preventing spread is everyone’s job, not one person’s fault.',
    closing: 'Protecting a newborn takes a whole family.',
  },
  founder: 'Teaching point: cocooning and maternal Tdap; toxin-mediated disease. Pairs with measles (CASE-074) for vaccine-preventable disease.',
});
