import { makeCase } from './kit';

// Lungs cases part B, plus heart-related genetic syndromes. Values are illustrative teaching values.

const LB = 'Lungs & Breathing';
const GM = 'Genetics & Metabolism';

export const GIDEON_PTX = makeCase({
  code: 'CASE-118', slug: 'tall-teen-ptx', room: 'emergency-department', emergency: true,
  title: 'A Pop in the Chest', summary: 'Gideon, tall and thin, felt a sudden sharp pain in his chest while sitting in class. One side of his chest is quieter. A lung has partly collapsed.',
  specialty: 'Pediatric Surgery', system: LB, minutes: [15, 25],
  patient: { name: 'Gideon Hart', age: 17, concern: 'Sudden chest pain and shortness of breath', interests: ['Basketball', 'Chess club'] },
  art: 'a tall thin 17-year-old white teenage boy sitting upright on an emergency room stretcher holding his left side, an oxygen cannula in his nose, a chest x-ray on a monitor showing a collapsed left lung edge, a doctor pointing at it',
  opening: {
    scene: 'Gideon, 193 cm and lanky, was sitting in math class when he felt a sudden sharp pain on the left side of his chest and couldn’t take a full breath.',
    dialogue: 'It felt like something popped. It hurts to breathe in.',
    narrator: 'Tall, thin teenage boys are at risk for a sudden air leak from the lung. Physics and anatomy explain why.',
    narratorRole: 'Pediatric surgeon',
  },
  history: {
    min: 3,
    q: [
      ['Did anything happen right before?', 'No, I was just sitting.', 'Primary spontaneous pneumothorax often happens at rest.'],
      ['Do you smoke or vape?', 'I vape sometimes.', 'Smoking and vaping raise the risk.'],
      ['Has this happened before?', 'No.', 'Recurrence risk is meaningful after the first episode.'],
      ['Any family history of lung collapse or joint problems?', 'No.', 'Marfan and other connective tissue disorders raise risk.'],
      ['Is it getting harder to breathe?', 'About the same.', 'Worsening could mean tension pneumothorax.'],
    ],
  },
  exam: {
    text: 'The team examines Gideon.',
    f: [['Oxygen saturation', '95%', 'normal'], ['Heart rate', '104', 'high'], ['Blood pressure', '124/76', 'normal'], ['Left chest', 'Quiet breath sounds, extra hollow sound when tapped', 'abnormal'], ['Trachea', 'In the middle', 'normal']],
    junior: ['Why does tapping his left chest sound hollow?', [
      ['Air has leaked into the space around the lung, like tapping a drum', 'Right. Air outside the lung sounds hollow.', true],
      ['His lung is full of fluid', 'Fluid sounds dull, not hollow.'],
      ['It always sounds hollow', 'It should sound similar on both sides.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Primary spontaneous pneumothorax without tension physiology', 'Correct. Trachea midline, BP normal.', true],
      ['Tension pneumothorax', 'Would cause hypotension and tracheal deviation.'],
      ['Pericarditis', 'Doesn’t cause absent breath sounds or hyperresonance.'],
    ]],
  },
  model: {
    junior: {
      layers: [['bleb', 'A tiny weak bubble at the top of the lung', 'Called a bleb.'], ['pop', 'The bubble popped', 'Air leaked out.'], ['space', 'Air fills the space around the lung', 'Between the lung and chest wall.'], ['collapse', 'The lung partly collapses', 'Like a balloon losing air.']],
      clues: [['tall', 'Tall and thin', 'bleb', 'Tall lungs stretch more at the top.'], ['vape', 'Vapes sometimes', 'bleb', 'Damages lung tissue.'], ['sudden', 'Sudden pop at rest', 'pop', 'The bleb burst.'], ['hollow', 'Hollow sound, quiet breathing', 'space', 'Air outside the lung.'], ['xray', 'Lung edge visible on X-ray', 'collapse', 'Partial collapse.']],
      wrap: 'A weak bubble at the top of Gideon’s lung popped. Air leaked into the space around his lung, and the lung partly collapsed like a deflating balloon.',
    },
    senior: {
      layers: [['blebs', 'Apical subpleural blebs', 'Greater transpulmonary pressure at the apex in tall people.'], ['rupture', 'Bleb rupture', 'Air enters the pleural space.'], ['loss', 'Loss of negative pleural pressure', 'Lung recoils inward.'], ['tension', 'Risk of tension', 'One-way valve could trap air.']],
      clues: [['habitus', 'Tall, thin male', 'blebs', 'Classic risk.'], ['smoke', 'Vaping', 'blebs', 'Increases risk.'], ['hyper', 'Hyperresonance', 'loss', 'Air in pleural space.'], ['midline', 'Midline trachea, normal BP', 'tension', 'No tension physiology now.']],
      wrap: 'Your model predicts a visible pleural line on X-ray; small stable ones may resolve with oxygen, larger ones need aspiration or a chest tube.',
    },
  },
  ddx: {
    junior: { options: [
      ['ptx', 'Partly collapsed lung', 'leading', 'Sudden pain, hollow sound, tall and thin.'],
      ['muscle', 'Pulled chest muscle', 'possible', 'Wouldn’t change breath sounds.'],
      ['asthma', 'Asthma attack', 'possible', 'Usually wheeze on both sides.'],
      ['heart', 'Heart problem', 'cantmiss', 'Always considered with chest pain.'],
    ] },
    senior: { options: [
      ['psp', 'Primary spontaneous pneumothorax', 'leading', 'Classic.'],
      ['tension', 'Tension pneumothorax', 'cantmiss', 'Needle decompression if unstable.'],
      ['pe', 'Pulmonary embolism', 'cantmiss', 'Consider with risk factors.'],
      ['pneumomed', 'Pneumomediastinum', 'possible', 'Often after vomiting, asthma or lifting; crunching sound.'],
      ['marfan', 'Pneumothorax from Marfan syndrome', 'possible', 'Screen if other features.'],
    ] },
  },
  labs: { title: 'Imaging', r: [['Chest X-ray', 'Left pneumothorax, about 3 cm at the apex', '', '—', 'abnormal']] },
  decision: {
    junior: ['What helps Gideon?', [
      ['Remove the air with a small needle or tube so the lung re-expands, and quit vaping', 'Exactly. Most lungs heal well.', true],
      ['Ignore it', 'A large air leak needs treatment.'],
      ['Play basketball to open his lung', 'Rest until it heals.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Needle aspiration or small-bore chest tube for a large symptomatic pneumothorax; oxygen; smoking and vaping cessation; avoid flying and diving until resolved; surgery for recurrence', 'Correct.', true],
      ['Large chest tube and VATS for every first episode', 'Usually reserved for persistent leaks or recurrence.'],
      ['Discharge without follow-up', 'Repeat imaging is needed.'],
    ]],
    wrap: 'A small chest tube re-expands Gideon’s lung. He goes home in two days, deletes his vape and is cleared for basketball after four weeks.',
  },
  debrief: {
    science: 'The lung is held open by negative pressure in the thin space between it and the chest wall. If air leaks into that space, the lung’s natural elastic recoil pulls it inward and it collapses.',
    pearl: 'Sudden one-sided chest pain and breathlessness in a tall, thin teen: think pneumothorax.',
    uncertainty: 'About a third of people have a second episode. Surgeons debate the best time to operate.',
    human: 'Gideon didn’t think vaping counted as smoking. Learning that it damages lung tissue changed his mind.',
    closing: 'Pressure differences keep us breathing. When they change, we feel it immediately.',
  },
  founder: 'Teaching point: pleural pressure physics. From the pulmonary board review: tall, thin teen with chest pain; pneumomediastinum in asthmatic lifting weights.',
});

export const RICARDO_TB = makeCase({
  code: 'CASE-119', slug: 'tb-teen', room: 'infection-immunity-clinic',
  title: 'The Cough That Lasted Two Months', summary: 'Ricardo has coughed for two months, sweats at night and has lost weight. His grandmother moved in last spring. Think about the oldest infection on Earth.',
  specialty: 'Pediatric Infectious Diseases', system: 'Infection & Immunity', minutes: [20, 30],
  patient: { name: 'Ricardo Flores', age: 15, concern: 'Two months of cough, night sweats and weight loss', interests: ['Soccer', 'Guitar'] },
  art: 'a thin 15-year-old Latino teenage boy wearing a surgical mask sitting in an infection and immunity clinic room, a doctor in an N95 mask looking at a chest x-ray with a cavity in the upper lung, a small tuberculin skin test mark on his forearm',
  opening: {
    scene: 'Ricardo has coughed for two months, lately bringing up some blood-streaked sputum. He soaks his sheets at night and has lost 6 kg. His grandmother, who moved from Guatemala in the spring, has a “chronic cough” too.',
    dialogue: 'I thought it was allergies, but now there’s blood when I cough.',
    narrator: 'Tuberculosis has infected humans for thousands of years. It spreads through the air and hides in plain sight.',
    narratorRole: 'Infectious disease specialist',
  },
  history: {
    min: 3,
    q: [
      ['How long have you coughed?', 'Two months.', 'Cough longer than 2 to 3 weeks needs a TB evaluation in at-risk people.'],
      ['Do you sweat at night or lose weight?', 'Soaked sheets, and I lost 6 kilos.', 'Night sweats and weight loss are classic TB symptoms.'],
      ['Who lives with you?', 'My parents, my sister and my grandma, who moved here this spring.', 'Household contact is the biggest risk factor.'],
      ['Does your grandma cough?', 'Yes, she’s coughed for a long time.', 'She may be the source and needs testing.'],
      ['Have you been tested for HIV?', 'No.', 'HIV increases TB risk; testing is recommended for anyone with TB.'],
    ],
  },
  exam: {
    text: 'The doctor examines Ricardo in an airborne isolation room.',
    f: [['Weight', 'Down 6 kg', 'low'], ['Temperature', '38.1 °C (evening)', 'high'], ['Lungs', 'Crackles at the top of the right lung', 'abnormal'], ['Lymph nodes', 'Mildly enlarged in the neck', 'note'], ['Skin test', '18 mm induration', 'abnormal']],
    junior: ['Why is Ricardo in a special room with staff wearing tight masks?', [
      ['TB spreads through tiny droplets in the air, so staff use special masks and the room pulls air out safely', 'Right. Airborne isolation protects everyone.', true],
      ['He’s very contagious by touch', 'TB spreads through air, not touch.'],
      ['It’s just routine', 'It’s specific for airborne germs like TB.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Probable active pulmonary tuberculosis with upper-lobe disease; household contact; airborne isolation and sputum testing', 'Correct. Teens can develop adult-type cavitary TB.', true],
      ['Community-acquired pneumonia', 'Two months of symptoms with night sweats and weight loss is not typical pneumonia.'],
      ['Latent TB infection', 'Symptoms and abnormal X-ray mean active disease.'],
    ]],
  },
  model: {
    junior: {
      layers: [['inhale', 'He breathed in TB germs', 'From someone coughing at home.'], ['hide', 'The germs settled at the top of his lung', 'Where oxygen is highest.'], ['fight', 'His immune system walls them off', 'But not completely.'], ['active', 'The infection grows and damages the lung', 'Cough, fever, weight loss.']],
      clues: [['grandma', 'Grandma coughing for months', 'inhale', 'The likely source.'], ['top', 'Crackles at the top of the lung', 'hide', 'TB loves the upper lungs.'], ['skin', 'Positive skin test', 'fight', 'His immune system has met TB.'], ['sweats', 'Night sweats, weight loss', 'active', 'The body fighting a long infection.'], ['blood', 'Blood in sputum', 'active', 'Lung damage.']],
      wrap: 'Ricardo breathed in TB germs from someone at home. They settled at the top of his lung, and although his immune system tried to wall them off, the infection grew and damaged his lung.',
    },
    senior: {
      layers: [['trans', 'Airborne droplet nuclei', 'From an infectious adult.'], ['prim', 'Primary infection', 'Ghon complex; may be contained.'], ['react', 'Progression to active disease', 'Adolescents can develop adult-type disease.'], ['cav', 'Apical cavitation', 'High oxygen tension; caseous necrosis.']],
      clues: [['contact', 'Household adult with chronic cough', 'trans', 'Source.'], ['tst', 'TST 18 mm', 'prim', 'Infection.'], ['cxr', 'Right upper lobe cavity', 'cav', 'Active disease.'], ['afb', 'AFB smear positive', 'react', 'Infectious.'], ['b', 'Fever, night sweats, weight loss', 'react', 'Systemic symptoms.']],
      wrap: 'Your model predicts acid-fast bacilli on sputum, growth of M. tuberculosis on culture and a long multidrug treatment course.',
    },
  },
  ddx: {
    junior: { options: [
      ['tb', 'Tuberculosis', 'leading', 'Long cough, night sweats, weight loss, sick grandma.'],
      ['pneumonia', 'Regular pneumonia', 'possible', 'Usually shorter illness.'],
      ['cancer', 'Lymphoma', 'possible', 'Night sweats and weight loss can also come from cancer.'],
      ['allergy', 'Allergies', 'unlikely', 'Don’t cause blood, fever and weight loss.'],
    ] },
    senior: { options: [
      ['ptb', 'Active pulmonary TB', 'leading', 'Classic.'],
      ['ntm', 'Nontuberculous mycobacteria', 'possible', 'Culture distinguishes.'],
      ['fungal', 'Endemic fungal infection (histoplasmosis)', 'possible', 'Geographic exposure.'],
      ['lymphoma', 'Lymphoma', 'cantmiss', 'B symptoms; mediastinal mass.'],
      ['hiv', 'HIV coinfection', 'cantmiss', 'Test everyone with TB.'],
    ] },
  },
  labs: { r: [
    ['Chest X-ray', 'Right upper lobe cavity', '', '—', 'abnormal'],
    ['Sputum AFB smear', 'Positive', '', 'negative', 'abnormal'],
    ['Sputum TB PCR', 'M. tuberculosis detected, no rifampin resistance', '', 'negative', 'abnormal'],
    ['HIV test', 'Negative', '', 'negative', 'normal'],
    ['Liver enzymes (baseline)', 'Normal', '', 'normal', 'normal'],
  ] },
  decision: {
    junior: ['What does Ricardo and his family need?', [
      ['Months of daily TB medicines watched by a nurse, plus testing everyone at home', 'Exactly. TB is curable when treatment is finished.', true],
      ['One week of antibiotics', 'TB needs months.'],
      ['Treat only Ricardo', 'His family needs testing too.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Four-drug therapy (RIPE) with directly observed therapy, airborne isolation until noninfectious, public health contact investigation, treat latent TB in contacts', 'Correct.', true],
      ['Single-drug isoniazid', 'That treats latent TB, not active disease; risks resistance.'],
      ['Stop treatment when he feels better', 'Must complete the full course.'],
    ]],
    wrap: 'Ricardo starts four drugs, watched by a public health nurse over video. His grandmother is diagnosed and treated too. After six months he is cured and back on the soccer field.',
  },
  debrief: {
    science: 'TB bacteria spread through the air. The immune system usually walls them off in small clumps called granulomas. If the walls fail, the bacteria grow and destroy lung tissue, preferring the oxygen-rich upper lungs.',
    pearl: 'A cough lasting more than 2 to 3 weeks with fever, night sweats or weight loss, especially with a known contact, needs a TB evaluation.',
    uncertainty: 'Drug-resistant TB is a growing global problem. New, shorter regimens are being studied.',
    human: 'Ricardo’s grandmother felt ashamed. Public health nurses focus on care, not blame.',
    closing: 'Public health is how we protect families we never meet.',
  },
  founder: 'Teaching point: airborne transmission, latent vs active TB, DOT. From the ID board review: PPD interpretation thresholds by risk group.',
});

export const LAILA_MARFAN = makeCase({
  code: 'CASE-120', slug: 'laila-marfan', room: 'genetics-metabolism-clinic',
  title: 'Tall, Flexible and Nearsighted', summary: 'Annika is the tallest girl in her school, has long fingers and just had a lens slip in her eye. Connect them to one protein, and to her heart.',
  specialty: 'Medical Genetics', system: GM, minutes: [20, 30],
  patient: { name: 'Annika Price', age: 14, concern: 'Dislocated lens and tall stature', interests: ['Volleyball', 'Violin'] },
  art: 'a very tall 14-year-old girl with long arms and long slender fingers standing in a genetics clinic holding a violin, wearing thick glasses, a geneticist measuring her arm span, an echocardiogram image of a heart on a screen nearby',
  opening: {
    scene: 'Annika’s eye doctor found that the lens in her right eye has slipped upward. She is 183 cm tall, her fingers are very long, and her chest sinks in. Her dad, also tall, had heart surgery at 35.',
    dialogue: 'I always thought being tall and flexible was just how I am.',
    narrator: 'When the eyes, the skeleton and the heart all share one problem, look for a protein that holds them all together.',
    narratorRole: 'Medical geneticist',
  },
  history: {
    min: 3,
    q: [
      ['What surgery did your dad have?', 'His aorta was “stretched” and they replaced part of it.', 'Aortic root dilation is the most dangerous part of Marfan syndrome.'],
      ['Have you had chest pain or shortness of breath?', 'No.', 'Aortic dissection causes sudden tearing chest or back pain.'],
      ['Do you have back curvature?', 'I have scoliosis.', 'Common in Marfan syndrome.'],
      ['Are you very flexible?', 'I can bend my thumb to my wrist.', 'Joint hypermobility.'],
      ['Any stretch marks without weight change?', 'On my lower back.', 'Skin findings are a minor feature.'],
    ],
  },
  exam: {
    text: 'The geneticist examines Annika.',
    f: [['Height', '183 cm, above the 99th percentile', 'high'], ['Arm span', 'Longer than height', 'abnormal'], ['Thumb and wrist signs', 'Both positive', 'abnormal'], ['Chest', 'Sunken (pectus excavatum)', 'abnormal'], ['Eyes', 'Lens displaced upward', 'abnormal'], ['Heart', 'Soft murmur of a floppy mitral valve', 'abnormal']],
    junior: ['Which finding is most important for Annika’s safety?', [
      ['Her heart and aorta, because the main artery can stretch and tear', 'Right. That’s why her dad needed surgery.', true],
      ['Her height', 'Being tall isn’t dangerous by itself.'],
      ['Her flexibility', 'It’s a clue, not the main danger.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Marfan syndrome: ectopia lentis, systemic skeletal score and family history; evaluate the aortic root urgently', 'Correct. Revised Ghent criteria.', true],
      ['Homocystinuria', 'Lens dislocates downward, with intellectual disability and clotting.'],
      ['Ehlers-Danlos syndrome', 'Hypermobility without lens dislocation or tall stature.'],
    ]],
  },
  model: {
    junior: {
      layers: [['gene', 'A change in the fibrillin gene', 'Inherited from her dad.'], ['fiber', 'Weak stretchy fibers in connective tissue', 'The body’s support cables.'], ['parts', 'Eyes, bones and heart are affected', 'Lens slips, bones grow long, aorta stretches.'], ['risk', 'The aorta can tear if it stretches too much', 'The biggest danger.']],
      clues: [['dad', 'Dad’s aorta surgery', 'gene', 'Runs in the family.'], ['lens', 'Lens slipped upward', 'parts', 'Weak lens fibers.'], ['tall', 'Very tall with long fingers', 'parts', 'Long bone growth.'], ['murmur', 'Floppy valve murmur', 'fiber', 'Weak valve tissue.'], ['echo', 'Wide aortic root on echo', 'risk', 'Stretching.']],
      wrap: 'Annika inherited a fibrillin gene change from her dad. Her body’s support fibers are weaker, so her lens slipped, her bones grew long and her aorta is stretching.',
    },
    senior: {
      layers: [['fbn1', 'FBN1 mutation (autosomal dominant)', 'Fibrillin-1.'], ['tgf', 'Excess TGF-beta signaling', 'Drives tissue overgrowth and weakness.'], ['ct', 'Connective tissue weakness', 'Zonules, periosteum, valves, aortic media.'], ['ao', 'Aortic root dilation', 'Risk of dissection.']],
      clues: [['ad', 'Affected father', 'fbn1', 'Inheritance.'], ['el', 'Ectopia lentis (superior)', 'ct', 'Zonule weakness.'], ['sk', 'Skeletal features', 'tgf', 'Overgrowth.'], ['mvp', 'Mitral valve prolapse', 'ct', 'Myxomatous valve.'], ['z', 'Aortic root Z-score 3.4', 'ao', 'Dilated.']],
      wrap: 'Your model predicts an FBN1 variant and slowing of aortic growth with losartan or a beta-blocker, plus exercise guidance.',
    },
  },
  ddx: {
    junior: { options: [
      ['marfan', 'Marfan syndrome', 'leading', 'Eye, bones and heart, plus family history.'],
      ['tall', 'Just tall', 'unlikely', 'Doesn’t explain the lens or aorta.'],
      ['homo', 'Homocystinuria', 'possible', 'Similar look but lens slips down.'],
      ['eds', 'Ehlers-Danlos syndrome', 'possible', 'Flexible, but not tall with lens problems.'],
    ] },
    senior: { options: [
      ['marfan', 'Marfan syndrome', 'leading', 'Meets criteria.'],
      ['lds', 'Loeys-Dietz syndrome', 'possible', 'Arterial tortuosity, bifid uvula, more aggressive aortic disease.'],
      ['hcu', 'Homocystinuria', 'possible', 'Inferior lens dislocation, thrombosis.'],
      ['heds', 'Hypermobile Ehlers-Danlos', 'possible', 'No ectopia lentis.'],
      ['kline', 'Klinefelter syndrome', 'unlikely', 'Male, hypogonadism.'],
    ] },
  },
  labs: { both: true, r: [
    ['Echocardiogram', 'Aortic root dilated (Z-score 3.4); mitral valve prolapse', '', 'Z under 2', 'abnormal'],
    ['Genetic testing', 'FBN1 pathogenic variant', '', '—', 'abnormal'],
    ['Plasma homocysteine', 'Normal', '', 'normal', 'normal'],
  ] },
  decision: {
    junior: ['What will keep Annika safe?', [
      ['A daily medicine to protect her aorta, regular heart scans, eye care and avoiding very heavy lifting or collision sports', 'Exactly. She can still play music and stay active.', true],
      ['No changes; she feels fine', 'Her aorta needs protecting.'],
      ['Stop all physical activity', 'Moderate activity is healthy.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Losartan or beta-blocker, yearly echo, avoid isometric and collision sports, ophthalmology, scoliosis care, prophylactic aortic surgery at threshold size', 'Correct.', true],
      ['Annual follow-up only', 'Needs medication now.'],
      ['High-intensity weightlifting to build strength', 'Raises aortic wall stress.'],
    ]],
    wrap: 'Annika starts losartan and switches from volleyball to swimming. She plays violin in the youth orchestra. Her younger brother is tested and doesn’t have the variant.',
  },
  debrief: {
    science: 'Fibrillin forms microfibrils that support elastic tissue in the lens, bones, heart valves and aorta. Defective fibrillin also lets a growth signal called TGF-beta run unchecked. That’s why medicines that block this signal (like losartan) may help.',
    pearl: 'A tall person with long limbs and a dislocated lens needs an echocardiogram. Sudden tearing chest pain in someone with Marfan syndrome is an emergency.',
    uncertainty: 'Doctors still debate which medicine best slows aortic growth.',
    human: 'Annika loved volleyball. Her team helped her find a new sport and kept her on the bench as their captain.',
    closing: 'One protein, many organs. Genetics connects the dots.',
  },
  founder: 'Teaching point: connective tissue biology, autosomal dominant inheritance. Atlas pearl: Marfan lens up, homocystinuria lens down.',
});

export const BABY_WILLIAMS = makeCase({
  code: 'CASE-121', slug: 'baby-williams', room: 'genetics-metabolism-clinic',
  title: 'The Friendliest Toddler', summary: 'Poppy loves everyone, has a heart murmur, high calcium and a distinctive smile. A missing piece of chromosome 7 ties it together.',
  specialty: 'Medical Genetics', system: GM, minutes: [15, 25],
  patient: { name: 'Poppy Lawson', age: 2, concern: 'Heart murmur, irritability and slow development', interests: ['Music', 'Waving at strangers'] },
  art: 'a 2-year-old girl with a wide smile, full cheeks and starry blue eyes waving happily at a geneticist in a bright genetics clinic, her mother holding her and a small xylophone toy, cheerful light',
  opening: {
    scene: 'Poppy waves at every stranger and loves music. She has a heart murmur, was colicky and constipated as a baby, and is late to talk. A blood test showed high calcium.',
    dialogue: 'She’ll hug anyone, and she lights up with music. But she’s behind on words.',
    narrator: 'Some genetic syndromes have a personality pattern as well as a physical pattern.',
    narratorRole: 'Medical geneticist',
    speaker: 'Poppy’s mother',
  },
  history: {
    min: 3, speaker: 'Poppy’s mother',
    q: [
      ['Was she fussy as a baby?', 'Very colicky and constipated.', 'High calcium causes irritability and constipation.'],
      ['How is she with strangers?', 'She loves everyone, no fear at all.', 'Overly friendly behavior is classic.'],
      ['Does she react to sounds?', 'Loud noises upset her, but she loves music.', 'Hyperacusis and musical interest are common.'],
      ['How is her development?', 'Walking but only a few words.', 'Developmental delay is common, with relative strength in language later.'],
      ['Any family history?', 'No.', 'Most deletions occur for the first time in the child.'],
    ],
  },
  exam: {
    text: 'The geneticist examines Poppy.',
    f: [['Face', 'Broad forehead, full cheeks, wide mouth, short upturned nose', 'note'], ['Eyes', 'Star-like pattern in the iris', 'note'], ['Murmur', 'Harsh murmur at the upper right chest', 'abnormal'], ['Blood pressure', 'Right arm higher than left', 'abnormal'], ['Growth', 'Small for age', 'low']],
    junior: ['What could connect her friendliness, murmur and high calcium?', [
      ['One genetic change that affects many genes at once', 'Right. A tiny missing piece of chromosome 7.', true],
      ['They’re unrelated', 'The pattern fits one syndrome.'],
      ['Too much vitamin D in her food', 'Would explain calcium, not the heart and personality.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Williams syndrome: elfin facies, supravalvular aortic stenosis, hypercalcemia, overfriendly personality', 'Correct. Confirm with FISH or microarray for the 7q11.23 deletion.', true],
      ['22q11.2 deletion', 'Low calcium, not high; different heart defects.'],
      ['Noonan syndrome', 'Pulmonary stenosis and webbed neck.'],
    ]],
  },
  model: {
    junior: {
      layers: [['del', 'A tiny piece of chromosome 7 is missing', 'About 25 genes.'], ['elastin', 'The elastin gene is missing one copy', 'Stretchy tissue in arteries.'], ['heart', 'The aorta is narrow above the valve', 'A murmur.'], ['brain', 'Other missing genes affect brain and calcium', 'Friendly personality, high calcium, learning differences.']],
      clues: [['murmur', 'Harsh murmur', 'heart', 'Narrow aorta.'], ['bp', 'Arm pressures differ', 'elastin', 'Narrowed arteries.'], ['friendly', 'Friendly with everyone', 'brain', 'A known feature.'], ['calcium', 'High calcium', 'brain', 'Linked genes.'], ['fish', 'Deletion on chromosome 7', 'del', 'Diagnosis.']],
      wrap: 'Poppy is missing a tiny piece of chromosome 7, including the elastin gene. Her aorta narrowed above the valve, causing a murmur, and other missing genes affect her calcium, development and friendly personality.',
    },
    senior: {
      layers: [['del', '7q11.23 microdeletion', 'Contiguous gene syndrome.'], ['eln', 'ELN haploinsufficiency', 'Arteriopathy.'], ['svas', 'Supravalvular aortic stenosis', 'And peripheral pulmonary stenosis.'], ['neuro', 'Neurocognitive profile', 'Hypersocial, visuospatial weakness, hyperacusis.'], ['ca', 'Hypercalcemia in infancy', 'Mechanism incompletely understood.']],
      clues: [['fish', 'FISH positive', 'del', 'Diagnosis.'], ['svas', 'Supravalvular narrowing on echo', 'svas', 'Elastin arteriopathy.'], ['coanda', 'Right arm BP higher', 'eln', 'Coanda effect from SVAS jet.'], ['social', 'Hypersocial', 'neuro', 'Classic.'], ['calc', 'Calcium 11.8', 'ca', 'Infantile hypercalcemia.']],
      wrap: 'Your model predicts SVAS on echo, a deletion including ELN, and lifelong monitoring of blood pressure and vessels.',
    },
  },
  ddx: {
    junior: { options: [
      ['williams', 'A missing piece of chromosome 7 (Williams syndrome)', 'leading', 'Friendly, high calcium, murmur, distinctive face.'],
      ['22q', 'A missing piece of chromosome 22', 'possible', 'Heart defects too, but low calcium.'],
      ['noonan', 'Noonan syndrome', 'possible', 'Heart defects and short stature.'],
      ['autism', 'Autism', 'unlikely', 'Poppy is very socially engaged.'],
    ] },
    senior: { options: [
      ['ws', 'Williams syndrome', 'leading', 'Classic constellation.'],
      ['iso', 'Isolated ELN mutation (familial SVAS)', 'possible', 'Heart findings without the other features.'],
      ['22q', '22q11.2 deletion', 'possible', 'Hypocalcemia, conotruncal defects.'],
      ['fhh', 'Familial hypocalciuric hypercalcemia', 'possible', 'High calcium only.'],
    ] },
  },
  labs: { both: true, r: [
    ['Calcium', '11.8', 'mg/dL', '8.8–10.8', 'high'],
    ['Echocardiogram', 'Supravalvular aortic stenosis, branch pulmonary narrowing', '', '—', 'abnormal'],
    ['FISH / microarray', '7q11.23 deletion including ELN', '', '—', 'abnormal'],
  ] },
  decision: {
    junior: ['What helps Poppy?', [
      ['Heart checkups, a low-calcium diet for now, speech and developmental therapy, and families who share her joy in music', 'Exactly. Many people with Williams syndrome are gifted musicians.', true],
      ['Nothing; it’s just her personality', 'Her heart and calcium need care.'],
      ['Teach her never to talk to anyone', 'Gentle safety skills help, but her warmth is a strength.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Cardiology follow-up with possible SVAS repair, monitor calcium and blood pressure, early intervention therapies, endocrine screening, safety and social skills support', 'Correct.', true],
      ['Vitamin D supplements', 'Could worsen hypercalcemia.'],
      ['Annual check only', 'Needs multidisciplinary care.'],
    ]],
    wrap: 'Poppy starts speech therapy and music lessons. Her calcium settles with diet changes. At her next visit she sings the whole alphabet song to the geneticist.',
  },
  debrief: {
    science: 'Elastin gives arteries their stretch. Missing one copy makes arterial walls thicker and narrower, especially just above the aortic valve. Nearby genes on the same deleted segment affect brain development and personality.',
    pearl: 'Supravalvular aortic stenosis + hypercalcemia + friendly personality = Williams syndrome.',
    uncertainty: 'Scientists are still mapping which deleted genes shape the Williams personality and learning profile.',
    human: 'Poppy’s mother worried about stranger danger. Her team helped her teach safety without dimming Poppy’s warmth.',
    closing: 'Genes shape personality as well as anatomy.',
  },
  founder: 'Teaching point: contiguous gene deletion; elastin arteriopathy. Pair with 22q11 (Nalani) to contrast calcium high vs low.',
});

export const OSCAR_NOONAN = makeCase({
  code: 'CASE-122', slug: 'baby-noonan', room: 'genetics-metabolism-clinic',
  title: 'Short, With a Clicking Valve', summary: 'Oscar is short, has a webbed neck and a murmur from a narrow lung valve. He looks a bit like a girl with Turner syndrome, but he’s a boy with normal chromosomes.',
  specialty: 'Medical Genetics', system: GM, minutes: [15, 25],
  patient: { name: 'Oscar Lindqvist-Reyes', age: 6, concern: 'Short stature and a heart murmur', interests: ['Legos', 'Space'] },
  art: 'a 6-year-old boy with wide-set eyes, low-set ears and a broad neck sitting on a genetics clinic exam table holding a toy rocket, a geneticist measuring his height, his father nearby, bright clinic',
  opening: {
    scene: 'Oscar is the shortest in his first-grade class. A murmur was heard as a baby. He has wide-set eyes, low-set ears and a broad, webbed neck. His father is also short and had “heart valve surgery” as a child.',
    dialogue: 'My dad says I look just like him when he was little.',
    narrator: 'Noonan syndrome looks like Turner syndrome, but it affects boys and girls and the chromosomes are normal.',
    narratorRole: 'Medical geneticist',
  },
  history: {
    min: 3,
    q: [
      ['What heart surgery did your dad have?', 'A narrow lung valve was opened.', 'Pulmonary valve stenosis is the most common heart finding in Noonan syndrome.'],
      ['Do you bruise easily?', 'Sometimes big bruises.', 'Bleeding problems are common in Noonan syndrome.'],
      ['How is school?', 'Good, but I need help with reading.', 'Learning differences are common but usually mild.'],
      ['Were his testicles undescended?', 'Yes, he had surgery as a baby.', 'Cryptorchidism is common in boys with Noonan.'],
      ['Did his mom have extra fluid during pregnancy?', 'Yes, they mentioned extra fluid.', 'Polyhydramnios and fluid behind the neck are prenatal clues.'],
    ],
  },
  exam: {
    text: 'The geneticist examines Oscar.',
    f: [['Height', 'Below the 3rd percentile', 'low'], ['Neck', 'Webbed, low hairline', 'abnormal'], ['Chest', 'Broad with widely spaced nipples, sunken lower chest', 'abnormal'], ['Murmur', 'Harsh murmur at the upper left chest with a click', 'abnormal'], ['Face', 'Wide-set, downslanting eyes; low-set ears', 'note']],
    junior: ['Oscar looks a bit like girls with Turner syndrome. Why can’t he have it?', [
      ['Turner syndrome only affects girls because it means a missing X chromosome', 'Right. Oscar is a boy, so think of a different syndrome.', true],
      ['He can have it', 'Turner syndrome is 45,X, only in females.'],
      ['He’s too young', 'Age isn’t the issue.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Noonan syndrome: short stature, webbed neck, pulmonary valve stenosis, cryptorchidism, autosomal dominant family history', 'Correct. Commonly PTPN11 (RAS pathway).', true],
      ['Turner syndrome', 'Female only; usually coarctation or bicuspid aortic valve.'],
      ['Williams syndrome', 'Supravalvular aortic stenosis and hypercalcemia.'],
    ]],
  },
  model: {
    junior: {
      layers: [['gene', 'A change in a growth-signaling gene', 'Passed down from his dad.'], ['signal', 'A cell signaling pathway is too active', 'The RAS pathway.'], ['dev', 'Heart valve, neck, face and growth develop differently', 'Many tissues use this pathway.'], ['signs', 'Short, webbed neck, narrow valve', 'What we see.']],
      clues: [['dad', 'Dad has similar features and a valve surgery', 'gene', 'Autosomal dominant.'], ['valve', 'Murmur with a click', 'dev', 'Narrow lung valve.'], ['neck', 'Webbed neck', 'dev', 'Extra fluid before birth stretched the neck skin.'], ['short', 'Short stature', 'signs', 'Growth affected.'], ['bruise', 'Big bruises', 'signal', 'Clotting factors are affected too.']],
      wrap: 'Oscar inherited a gene change that makes a cell growth pathway too active. His heart valve, neck, face and growth developed differently, like his dad’s.',
    },
    senior: {
      layers: [['ptpn11', 'PTPN11 gain-of-function (RASopathy)', 'Autosomal dominant.'], ['ras', 'Increased RAS-MAPK signaling', 'Affects development broadly.'], ['ps', 'Dysplastic pulmonary valve stenosis', 'Also HCM in some.'], ['lymph', 'Lymphatic dysplasia', 'Nuchal edema leaves a webbed neck.'], ['other', 'Other features', 'Coagulopathy, cryptorchidism, short stature.']],
      clues: [['fam', 'Affected father', 'ptpn11', 'Inheritance.'], ['click', 'Ejection click', 'ps', 'Pulmonary stenosis.'], ['web', 'Webbed neck', 'lymph', 'Prenatal fluid.'], ['fxi', 'Low factor XI', 'other', 'Bleeding tendency.'], ['crypt', 'Undescended testes', 'other', 'Common feature.']],
      wrap: 'Your model predicts a PTPN11 variant, pulmonary valve stenosis on echo, a normal karyotype and possible benefit from growth hormone.',
    },
  },
  ddx: {
    junior: { options: [
      ['noonan', 'Noonan syndrome', 'leading', 'Boy with Turner-like features, narrow lung valve, dad affected.'],
      ['turner', 'Turner syndrome', 'unlikely', 'Only in girls.'],
      ['familial', 'Just short like dad', 'possible', 'Doesn’t explain the valve and neck.'],
      ['williams', 'Williams syndrome', 'possible', 'Different heart defect and personality.'],
    ] },
    senior: { options: [
      ['ns', 'Noonan syndrome', 'leading', 'Classic.'],
      ['cfc', 'Cardiofaciocutaneous syndrome', 'possible', 'Another RASopathy with skin and hair findings.'],
      ['costello', 'Costello syndrome', 'possible', 'Coarse face, papillomas, tumor risk.'],
      ['nf1', 'NF1-Noonan overlap', 'possible', 'Café-au-lait spots.'],
      ['turner', 'Turner syndrome', 'unlikely', 'Male with normal karyotype.'],
    ] },
  },
  labs: { both: true, r: [
    ['Karyotype', '46,XY', '', '—', 'normal'],
    ['Echocardiogram', 'Thick, narrow pulmonary valve', '', '—', 'abnormal'],
    ['Factor XI', 'Low', '', 'normal', 'low'],
    ['RASopathy gene panel', 'PTPN11 pathogenic variant', '', '—', 'abnormal'],
  ] },
  decision: {
    junior: ['What helps Oscar?', [
      ['Heart checkups and possibly a balloon to open the valve, growth hormone, help with reading, and a bleeding plan before surgery', 'Exactly. A team approach.', true],
      ['Nothing; he’s just short', 'His heart and bleeding risk need care.'],
      ['A new chromosome', 'Chromosomes can’t be changed, but symptoms can be treated.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Balloon valvuloplasty if the gradient is significant, growth hormone (FDA-approved for Noonan), coagulation workup before procedures, developmental and endocrine follow-up', 'Correct.', true],
      ['Ignore the bleeding tendency', 'Risky before procedures.'],
      ['Karyotype only', 'Already normal; gene panel needed.'],
    ]],
    wrap: 'Oscar’s valve is opened with a balloon. He starts growth hormone and builds a Lego model of the Noonan RAS pathway for his science fair.',
  },
  debrief: {
    science: 'The RAS pathway relays growth signals inside cells. In Noonan syndrome, a change makes the relay too active, which affects how the heart valves, lymph vessels and skeleton form.',
    pearl: 'Turner-like features in a boy, or in a girl with a normal karyotype, suggest Noonan syndrome. Pulmonary stenosis is the classic heart finding.',
    uncertainty: 'Drugs that turn down the RAS pathway are being studied for some RASopathies.',
    human: 'Oscar’s dad finally understood his own childhood. A diagnosis can explain a whole family’s story.',
    closing: 'Family resemblance can carry medical clues.',
  },
  founder: 'Teaching point: RAS-MAPK pathway; Turner vs Noonan comparison (Atlas comparison table). Pairs with Turner (CASE-041).',
});
