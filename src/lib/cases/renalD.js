import { makeCase } from './kit';

// Rheumatology and hip cases, part D. Values are illustrative teaching values.

const BJ = 'Bones, Joints & Sports';

export const SLE = makeCase({
  code: 'CASE-248', slug: 'sle', room: 'childrens-clinic', seniorOnly: true,
  title: 'The Butterfly Across Her Face', summary: 'Fifteen-year-old Imara has a red rash over her cheeks and nose, painful joints, mouth sores and swollen ankles. Her urine is foamy. Many organs are involved at once.',
  specialty: 'Pediatric Rheumatology and Nephrology', system: 'Infection & Immunity', minutes: [20, 30],
  patient: { name: 'Imara Okafor-Reid', age: 15, concern: 'Facial rash, joint pain and swollen ankles', interests: ['Gospel choir', 'Fashion design'] },
  art: 'a 15-year-old Black teen girl with a faint red rash across her cheeks and nose sitting in a children’s clinic, sunglasses and a wide-brimmed hat on her lap, a rheumatologist reviewing lab results, her mother beside her',
  opening: {
    scene: 'Over two months, Imara has developed a red rash across her cheeks and nose that worsens in the sun, painful hands and knees, painless mouth sores, hair thinning and fatigue. This week her ankles are swollen and her urine is foamy.',
    dialogue: 'I’m tired all the time, and now my legs are puffy.',
    narrator: 'When skin, joints, blood, and kidneys are all involved, think of an autoimmune disease that can target almost any organ.',
    narratorRole: 'Pediatric rheumatologist',
  },
  history: {
    min: 3,
    q: [
      ['Does sun make the rash worse?', 'Yes, a lot.', 'Photosensitivity.'],
      ['Any mouth sores?', 'Painless ones on the roof of my mouth.', 'Oral ulcers.'],
      ['Any chest pain when breathing?', 'Sometimes.', 'Serositis.'],
      ['Is your urine foamy?', 'Yes.', 'Proteinuria.'],
      ['Any family autoimmune disease?', 'My aunt has lupus.', 'Genetic risk; more common in Black girls.'],
    ],
  },
  exam: {
    text: 'The rheumatologist examines Imara.',
    f: [['Face', 'Red rash over cheeks and nose, sparing the lines beside the nose', 'abnormal'], ['Mouth', 'Painless ulcers on hard palate', 'abnormal'], ['Joints', 'Swollen fingers and knees', 'abnormal'], ['Ankles', 'Pitting edema', 'abnormal'], ['Blood pressure', '142/94', 'high']],
    junior: ['Why can one disease affect so many parts of the body?', [
      ['The immune system makes antibodies against the body’s own cell parts, which can lodge anywhere', 'Right.', true],
      ['It’s several diseases at once', 'One disease.'],
      ['It spreads like an infection', 'Not contagious.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Systemic lupus erythematosus with likely lupus nephritis (proteinuria, edema, hypertension, low complement)', 'Correct. Biopsy guides therapy.', true],
      ['Dermatomyositis', 'Heliotrope rash and weakness.'],
      ['Drug-induced lupus', 'No offending drug; usually spares kidneys.'],
    ]],
  },
  model: {
    junior: {
      layers: [['self', 'The immune system attacks the body’s own DNA and proteins', 'Autoimmunity.'], ['complexes', 'Antibody clumps lodge in tissues', 'Skin, joints, kidneys.'], ['organs', 'Many organs become inflamed', 'Rash, arthritis, nephritis.'], ['triggers', 'Sunlight and infections can trigger flares', 'Protect skin.']],
      clues: [['ana', 'Positive ANA and dsDNA', 'self', 'Self-antibodies.'], ['c3', 'Low complement', 'complexes', 'Used up.'], ['rash', 'Butterfly rash', 'organs', 'Skin.'], ['foam', 'Foamy urine', 'organs', 'Kidneys.'], ['sun', 'Worse in sun', 'triggers', 'UV.']],
      wrap: 'Imara’s immune system attacks her own DNA and proteins. Antibody clumps lodge in her skin, joints and kidneys, inflaming them, and sunlight can trigger flares.',
    },
    senior: {
      layers: [['nets', 'Impaired clearance of apoptotic debris', 'Nuclear antigen exposure.'], ['ifn', 'Type I interferon signature', 'Drives disease.'], ['ic', 'Immune complex deposition', 'Complement consumption.'], ['ln', 'Lupus nephritis classes', 'Class III/IV need induction.']],
      clues: [['dsdna', 'Anti-dsDNA high', 'ic', 'Correlates with nephritis.'], ['comp', 'Low C3 and C4', 'ic', 'Consumption.'], ['upcr', 'UPCR 2.4', 'ln', 'Significant.'], ['bx', 'Class IV lupus nephritis', 'ln', 'Severe.'], ['cbc', 'Mild anemia, low lymphocytes', 'ifn', 'Hematologic.']],
      wrap: 'Your model predicts response to steroids plus mycophenolate (or cyclophosphamide) for class IV nephritis, with hydroxychloroquine for everyone with lupus.',
    },
  },
  ddx: {
    junior: { options: [
      ['sle', 'Lupus', 'leading', 'Butterfly rash, joints, kidneys.'],
      ['jia', 'Juvenile arthritis', 'possible', 'Joints only usually.'],
      ['infection', 'Infection', 'possible', 'Doesn’t explain everything.'],
    ] },
    senior: { options: [
      ['sle', 'SLE with nephritis', 'leading', 'Classic.'],
      ['mctd', 'Mixed connective tissue disease', 'possible', 'Anti-U1 RNP.'],
      ['jdm', 'Juvenile dermatomyositis', 'possible', 'Weakness, Gottron papules.'],
      ['igav', 'IgA vasculitis', 'unlikely', 'Normal complement.'],
      ['dil', 'Drug-induced lupus', 'unlikely', 'No drug.'],
    ] },
  },
  labs: { r: [
    ['ANA', 'Positive 1:1280', '', 'negative', 'abnormal'],
    ['Anti-dsDNA', 'High', '', 'negative', 'high'],
    ['C3 and C4', 'Low', '', 'normal', 'low'],
    ['Hemoglobin', '10.1', 'g/dL', '12–15', 'low'],
    ['Urine protein/creatinine', '2.4', 'g/g', '<0.2', 'high'],
    ['Kidney biopsy', 'Class IV lupus nephritis', '', '—', 'abnormal'],
  ] },
  decision: {
    junior: ['What helps Imara?', [
      ['Medicines that calm the immune system, sun protection and close kidney checks', 'Exactly. A long-term team approach.', true],
      ['Antibiotics', 'Not infection.'],
      ['Ignore the rash', 'It’s part of the disease.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Hydroxychloroquine for all, pulse IV methylprednisolone then oral taper, mycophenolate (or cyclophosphamide) induction, ACE inhibitor, BP control, sun protection, bone and mental health support, adherence and transition planning', 'Correct.', true],
      ['NSAIDs alone', 'Inadequate and harmful with nephritis.'],
      ['Steroids alone long-term', 'Toxicity; need steroid-sparing agents.'],
    ]],
    wrap: 'Imara starts induction therapy and hydroxychloroquine. Six months later her protein is falling and her rash is fading. She designs her own sun-protective hats.',
  },
  debrief: {
    science: 'In lupus, the immune system makes antibodies against parts of the body’s own cells, like DNA. These antibodies form clumps that settle in many tissues and activate complement, causing inflammation.',
    pearl: 'Teen girl with rash, joint pain, mouth sores and kidney or blood abnormalities: check ANA, dsDNA, complement and urinalysis. Lupus in children is often more severe than in adults.',
    uncertainty: 'New biologics for lupus are being tested in children.',
    human: 'Imara worried about missing choir and fitting in. Her team connected her with a lupus teen support group.',
    closing: 'One disease, many faces.',
  },
  founder: 'Teaching point: autoimmunity, complement, health disparities (more common and severe in Black and Hispanic youth). Pairs with neonatal lupus case.',
});

export const NEONATAL_LUPUS = makeCase({
  code: 'CASE-249', slug: 'neonatal-lupus', room: 'newborn-nursery', emergency: true,
  title: 'A Slow Heartbeat Before Birth', summary: 'Baby Selah’s heart rate was 55 on prenatal ultrasound. After birth, she has a ring-shaped rash around her eyes. Her mother has antibodies she never knew about.',
  specialty: 'Neonatology and Pediatric Cardiology', system: 'Newborn', minutes: [15, 25],
  patient: { name: 'Baby Selah Washington', age: '2 days', concern: 'Slow heart rate and a rash around the eyes', interests: [] },
  art: 'a newborn Black baby girl in a newborn nursery with a faint ring-shaped rash around her eyes, a heart monitor showing a slow rate, a cardiologist and neonatologist talking with her mother',
  opening: {
    scene: 'At 22 weeks, Selah’s heart rate was 55 on ultrasound. She was born at term and is stable but her heart rate stays around 60. On day 2, a ring-shaped red rash appears around her eyes. Her mother has dry eyes and mouth and some joint pain but no diagnosis.',
    dialogue: 'I didn’t know I had anything that could affect her.',
    narrator: 'Some maternal antibodies cross the placenta and can damage the baby’s heart conduction system.',
    narratorRole: 'Pediatric cardiologist',
    speaker: 'Selah’s mother',
  },
  history: {
    min: 3, speaker: 'Selah’s mother',
    q: [
      ['When was the slow heart rate found?', 'At 22 weeks.', 'Typical timing of injury, 18 to 24 weeks.'],
      ['Do you have dry eyes, dry mouth or joint pain?', 'Yes, all three.', 'Possible Sjögren or lupus.'],
      ['Has she had heart failure signs?', 'No.', 'Stable so far.'],
      ['Is she feeding well?', 'Yes.', 'Good tolerance.'],
      ['Any previous children affected?', 'This is my first.', 'Risk for future pregnancies.'],
    ],
  },
  exam: {
    text: 'The team examines Selah.',
    f: [['Heart rate', '58, regular', 'low'], ['Skin', 'Ring-shaped red patches around eyes', 'abnormal'], ['Liver', 'Slightly enlarged', 'note'], ['Breathing', 'Comfortable', 'normal'], ['Perfusion', 'Good', 'normal']],
    junior: ['How could the mother’s antibodies reach the baby?', [
      ['Some antibodies (IgG) cross the placenta during pregnancy', 'Right.', true],
      ['Through breastfeeding only', 'Mostly across the placenta.'],
      ['They can’t', 'They can.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Neonatal lupus with congenital complete heart block from maternal anti-Ro/SSA antibodies, plus cutaneous lupus', 'Correct.', true],
      ['Sinus bradycardia from hypothermia', 'ECG shows dissociation.'],
      ['Long QT syndrome', 'Can cause bradycardia, but rash and antibodies point to neonatal lupus.'],
    ]],
  },
  model: {
    junior: {
      layers: [['mom', 'Mom has antibodies against Ro proteins', 'Without knowing.'], ['cross', 'They crossed the placenta', 'During pregnancy.'], ['heart', 'They damaged the baby’s heart wiring', 'Signals blocked.'], ['skin', 'They cause a temporary rash', 'Fades as antibodies leave.']],
      clues: [['ultrasound', 'Slow heart at 22 weeks', 'heart', 'Damage before birth.'], ['ro', 'Mom anti-Ro positive', 'mom', 'Antibodies.'], ['ecg', 'Complete heart block on ECG', 'heart', 'Blocked signals.'], ['rash', 'Rash around eyes', 'skin', 'Skin.'], ['dry', 'Mom’s dry eyes and mouth', 'mom', 'Her own condition.']],
      wrap: 'Selah’s mother has anti-Ro antibodies. They crossed the placenta and damaged Selah’s heart wiring, blocking signals, and also cause a temporary rash.',
    },
    senior: {
      layers: [['ro', 'Anti-Ro/SSA (and anti-La/SSB)', 'Maternal IgG.'], ['avnode', 'Inflammation and fibrosis of AV node', 'Permanent block.'], ['transient', 'Transient findings', 'Rash, cytopenias, hepatitis resolve by 6 to 8 months.'], ['recurrence', 'Recurrence risk in future pregnancies', 'About 15 to 20%.']],
      clues: [['chb', 'AV dissociation, ventricular rate 58', 'avnode', 'Third-degree block.'], ['ab', 'Maternal anti-Ro positive', 'ro', 'Cause.'], ['lft', 'Mild transaminase rise', 'transient', 'Hepatic.'], ['echo', 'Mild dilation, normal function', 'avnode', 'Monitor.'], ['plt', 'Mildly low platelets', 'transient', 'Hematologic.']],
      wrap: 'Your model predicts permanent heart block needing a pacemaker if heart rate is too low or function declines; the rash and other transient findings fade by 6 to 8 months; hydroxychloroquine lowers recurrence in future pregnancies.',
    },
  },
  ddx: {
    junior: { options: [
      ['nl', 'Neonatal lupus (mom’s antibodies)', 'leading', 'Slow heart before birth, rash, mom’s symptoms.'],
      ['heart', 'Heart structure problem', 'possible', 'Echo checks.'],
      ['cold', 'Low temperature', 'unlikely', 'She’s warm.'],
    ] },
    senior: { options: [
      ['nl', 'Neonatal lupus with CHB', 'leading', 'Classic.'],
      ['chd', 'Structural heart disease with block (L-TGA, heterotaxy)', 'possible', 'Echo.'],
      ['lqts', 'Long QT with 2:1 block', 'possible', 'ECG.'],
      ['tinea', 'Annular rash from fungus', 'unlikely', 'Neonatal timing.'],
    ] },
  },
  labs: { r: [
    ['ECG', 'Complete heart block, ventricular rate 58', '', '—', 'abnormal'],
    ['Echocardiogram', 'Normal structure, good function', '', '—', 'normal'],
    ['Maternal anti-Ro/SSA', 'Positive', '', 'negative', 'abnormal'],
    ['Platelets', '120', '× 10³/µL', '150–450', 'low'],
    ['ALT', '68', 'U/L', '<50', 'high'],
  ] },
  decision: {
    junior: ['What helps Selah and her family?', [
      ['Close heart monitoring, a pacemaker if needed, sun protection for the rash, and a doctor visit for mom', 'Exactly.', true],
      ['Steroid cream on her heart', 'Not how it works.'],
      ['Nothing; it all goes away', 'The heart block is usually permanent.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Cardiology monitoring, pacemaker for symptomatic bradycardia, rate under about 55, wide QRS or ventricular dysfunction; avoid sun for rash; CBC and LFTs; maternal rheumatology referral; hydroxychloroquine in future pregnancies with fetal echo surveillance', 'Correct.', true],
      ['Dexamethasone now for the baby', 'Doesn’t reverse established block.'],
      ['No follow-up for skin or labs', 'Monitor transient findings.'],
    ]],
    wrap: 'Selah’s heart rate stays near 60 with good function, so she goes home with close follow-up. Her mother is diagnosed with Sjögren syndrome and plans hydroxychloroquine if she has another baby.',
  },
  debrief: {
    science: 'IgG antibodies cross the placenta to protect babies, but harmful ones cross too. Anti-Ro antibodies can inflame the baby’s heart conduction tissue, causing permanent heart block, and temporary skin, blood and liver problems.',
    pearl: 'Fetal bradycardia or a newborn with heart block or annular rash: check mother for anti-Ro antibodies. The skin and blood findings fade; the heart block usually doesn’t.',
    uncertainty: 'Whether early treatment in pregnancy can reverse incomplete block is debated.',
    human: 'Selah’s mother learned about her own condition through her baby. The team cared for both.',
    closing: 'A newborn can reveal a mother’s diagnosis.',
  },
  founder: 'Teaching point: placental IgG transfer, cardiac conduction. Pairs with Soraya (Rh) and Ansel (NAIT) for a maternal antibody conference, and Imara (SLE).',
});

export const JDM = makeCase({
  code: 'CASE-250', slug: 'jdm', room: 'childrens-clinic',
  title: 'Can’t Climb the Stairs', summary: 'Eight-year-old Wilhelmina struggles to climb stairs or get off the floor. She has purple eyelids and red bumps over her knuckles. Her muscles are inflamed.',
  specialty: 'Pediatric Rheumatology', system: BJ, minutes: [20, 25],
  patient: { name: 'Wilhelmina Strand', age: 8, concern: 'Weakness climbing stairs, purple eyelids', interests: ['Gymnastics', 'Lego'] },
  art: 'an 8-year-old white girl with purplish eyelids and red scaly bumps on her knuckles sitting on the floor of a children’s clinic trying to stand using her hands on her thighs, a rheumatologist watching, her father nearby',
  opening: {
    scene: 'Over two months, Wilhelmina has had trouble climbing stairs and getting off the floor. She quit gymnastics. Her eyelids look purple and puffy, and red scaly bumps have appeared over her knuckles and elbows.',
    dialogue: 'She has to push on her legs to stand up.',
    narrator: 'Weakness of the hip and shoulder muscles plus a characteristic rash point to inflamed muscle and skin vessels.',
    narratorRole: 'Pediatric rheumatologist',
    speaker: 'Wilhelmina’s father',
  },
  history: {
    min: 3, speaker: 'Wilhelmina’s father',
    q: [
      ['Which tasks are hard?', 'Stairs, getting up, lifting her arms to brush hair.', 'Proximal weakness.'],
      ['Any trouble swallowing?', 'Sometimes she coughs on drinks.', 'Pharyngeal weakness is serious.'],
      ['When did the eyelid color change?', 'About two months ago.', 'Heliotrope rash.'],
      ['Any belly pain?', 'Occasionally.', 'GI vasculopathy can occur.'],
      ['Any recent illness?', 'A cold before it started.', 'Possible trigger.'],
    ],
  },
  exam: {
    text: 'The rheumatologist examines Wilhelmina.',
    f: [['Eyelids', 'Violet discoloration with puffiness', 'abnormal'], ['Knuckles and elbows', 'Red scaly bumps (Gottron papules)', 'abnormal'], ['Hip and shoulder strength', 'Weak', 'abnormal'], ['Getting up from floor', 'Uses hands on thighs (Gowers sign)', 'abnormal'], ['Nailfolds', 'Dilated capillaries', 'abnormal']],
    junior: ['Why does she push on her legs to stand?', [
      ['Her hip and thigh muscles are weak, so she uses her arms to help', 'Right. That’s the Gowers sign.', true],
      ['She’s tired', 'Not just tired.'],
      ['Her knees hurt', 'Not the reason.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Juvenile dermatomyositis: heliotrope rash, Gottron papules, proximal weakness, nailfold capillary changes; assess swallowing', 'Correct.', true],
      ['Duchenne muscular dystrophy', 'Boys, no rash, very high CK from early age.'],
      ['Post-viral myositis', 'Calf pain, short-lived, no rash.'],
    ]],
  },
  model: {
    junior: {
      layers: [['immune', 'The immune system attacks small blood vessels', 'In muscle and skin.'], ['muscle', 'Muscles get inflamed and weak', 'Hips and shoulders.'], ['skin', 'Skin shows a typical rash', 'Eyelids, knuckles.'], ['enzymes', 'Muscle enzymes leak into blood', 'Blood test.']],
      clues: [['stairs', 'Can’t climb stairs', 'muscle', 'Proximal weakness.'], ['eyelids', 'Purple eyelids', 'skin', 'Heliotrope.'], ['knuckles', 'Knuckle bumps', 'skin', 'Gottron papules.'], ['ck', 'High CK', 'enzymes', 'Muscle damage.'], ['nails', 'Abnormal nailfold vessels', 'immune', 'Vessel disease.']],
      wrap: 'Wilhelmina’s immune system attacks small blood vessels in her muscles and skin. Her hip and shoulder muscles are weak, she has a typical rash, and muscle enzymes leak into her blood.',
    },
    senior: {
      layers: [['vasc', 'Complement-mediated microangiopathy', 'Capillary dropout.'], ['ifn', 'Type I interferon signature', 'Perifascicular atrophy.'], ['sys', 'Systemic risks', 'Dysphagia, GI vasculopathy, calcinosis.'], ['ab', 'Myositis-specific antibodies', 'Prognostic (e.g., anti-NXP2, anti-TIF1).']],
      clues: [['ckl', 'CK 2,800, aldolase high', 'vasc', 'Muscle injury.'], ['mri', 'Muscle edema on MRI', 'ifn', 'Inflammation.'], ['nfc', 'Nailfold capillary dropout', 'vasc', 'Vasculopathy.'], ['swallow', 'Cough with drinks', 'sys', 'Pharyngeal weakness.'], ['msa', 'Anti-NXP2 positive', 'ab', 'Calcinosis risk.']],
      wrap: 'Your model predicts recovery of strength with steroids plus methotrexate, sun protection and physical therapy; early aggressive treatment lowers calcinosis risk.',
    },
  },
  ddx: {
    junior: { options: [
      ['jdm', 'Inflamed muscles and skin (dermatomyositis)', 'leading', 'Weakness plus eyelid and knuckle rash.'],
      ['md', 'Muscular dystrophy', 'possible', 'Usually no rash.'],
      ['virus', 'Viral muscle ache', 'unlikely', 'Too long.'],
    ] },
    senior: { options: [
      ['jdm', 'Juvenile dermatomyositis', 'leading', 'Classic.'],
      ['dmd', 'Muscular dystrophy', 'possible', 'Genetics.'],
      ['sle', 'Lupus', 'possible', 'Overlap.'],
      ['hypo', 'Hypothyroid myopathy', 'unlikely', 'Check TSH.'],
      ['infect', 'Infectious myositis', 'unlikely', 'Acute.'],
    ] },
  },
  labs: { r: [
    ['CK', '2800', 'U/L', '<200', 'high'],
    ['Aldolase and LDH', 'High', '', 'normal', 'high'],
    ['Thigh MRI', 'Muscle swelling both sides', '', '—', 'abnormal'],
    ['Myositis antibodies', 'Anti-NXP2 positive', '', '—', 'abnormal'],
    ['Swallow study', 'Mild aspiration risk', '', '—', 'abnormal'],
  ] },
  decision: {
    junior: ['What helps Wilhelmina get stronger?', [
      ['Medicines to calm the immune system, physical therapy, sunscreen and help with swallowing safely', 'Exactly.', true],
      ['Lots of exercise to push through', 'Therapy should be guided.'],
      ['Wait for it to pass', 'Needs treatment.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['IV pulse methylprednisolone then oral steroids with methotrexate, add IVIG or other agents for severe or refractory disease, hydroxychloroquine for skin, sun protection, speech therapy for swallowing, PT, monitor for calcinosis', 'Correct.', true],
      ['Topical steroids only', 'Systemic disease.'],
      ['Muscle biopsy before any treatment in all', 'Often not needed with classic features and MRI.'],
    ]],
    wrap: 'Wilhelmina’s strength returns over months. By summer, she’s cartwheeling again in long-sleeved sun shirts.',
  },
  debrief: {
    science: 'In juvenile dermatomyositis, the immune system damages small blood vessels in muscle and skin. Muscles near the body’s center weaken, and the skin shows violet eyelids and bumps over knuckles.',
    pearl: 'Proximal weakness plus heliotrope rash or Gottron papules: JDM. Always assess swallowing and breathing muscles.',
    uncertainty: 'Calcium deposits (calcinosis) can develop later; how best to prevent them is studied.',
    human: 'Wilhelmina missed gymnastics badly. Her PT built exercises around her favorite moves.',
    closing: 'Skin can tell you what muscles are doing.',
  },
  founder: 'Teaching point: muscle structure and enzymes, Gowers sign. Pairs with Rhys (Duchenne) for a weakness conference.',
});

export const DDH = makeCase({
  code: 'CASE-251', slug: 'ddh', room: 'newborn-nursery',
  title: 'The Clunk in the Hip', summary: 'At her newborn exam, baby Isla’s left hip makes a clunk when gently moved. She was breech and is a firstborn girl. Her hip socket is shallow.',
  specialty: 'Pediatrics and Orthopedics', system: 'Newborn', minutes: [10, 15],
  patient: { name: 'Baby Isla MacLeod', age: '2 days', concern: 'Hip clunk on newborn exam', interests: [] },
  art: 'a newborn Scottish baby girl lying on a changing table in a newborn nursery, a pediatrician gently examining her hips with knees bent, a soft harness (Pavlik) shown on a nearby table, her parents watching',
  opening: {
    scene: 'Isla is a healthy firstborn girl delivered by C-section because she was breech. On her newborn exam, the pediatrician feels a clunk when gently moving her left hip. Her aunt had a hip problem as a baby.',
    dialogue: 'Is her hip broken?',
    narrator: 'A newborn hip that slips in and out of its socket can be fixed simply if found early.',
    narratorRole: 'Pediatric orthopedist',
    speaker: 'Isla’s mother',
  },
  history: {
    min: 3, speaker: 'Isla’s mother',
    q: [
      ['Was she breech?', 'Yes, the whole pregnancy.', 'Major risk factor.'],
      ['Is she your first child?', 'Yes.', 'Tighter uterus.'],
      ['Any family hip problems?', 'My sister wore a brace as a baby.', 'Family history.'],
      ['Was there low amniotic fluid?', 'No.', 'Another risk factor.'],
      ['Any other differences, like foot shape?', 'No.', 'Packaging conditions.'],
    ],
  },
  exam: {
    text: 'The pediatrician examines Isla.',
    f: [['Left hip', 'Clunks out and back in with gentle maneuvers (Barlow and Ortolani)', 'abnormal'], ['Right hip', 'Normal', 'normal'], ['Skin folds', 'Slightly uneven thigh folds', 'note'], ['Feet and spine', 'Normal', 'normal']],
    junior: ['Why is finding this early so important?', [
      ['A soft harness can guide the hip into place while bones are still forming', 'Right. Later, it may need surgery.', true],
      ['It doesn’t matter', 'It does.'],
      ['It fixes itself always', 'Not always.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Developmental dysplasia of the hip (dislocatable and reducible) in a breech firstborn girl; ultrasound at about 4 to 6 weeks and orthopedic referral', 'Correct.', true],
      ['Normal ligament laxity', 'A clunk (not a click) is significant.'],
      ['Septic hip', 'Ill infant, fever.'],
    ]],
  },
  model: {
    junior: {
      layers: [['socket', 'The hip socket is shallow', 'Ball doesn’t sit deep.'], ['loose', 'Loose ligaments let it slip', 'Hormones and position.'], ['breech', 'Breech position squeezes the hips', 'Risk.'], ['fix', 'Holding it in place helps the socket grow deep', 'Harness.']],
      clues: [['clunk', 'Hip clunk', 'loose', 'Slips in and out.'], ['breechc', 'Breech', 'breech', 'Risk.'], ['girl', 'Firstborn girl', 'loose', 'Higher risk.'], ['aunt', 'Aunt had it', 'socket', 'Family.'], ['us', 'Shallow socket on ultrasound', 'socket', 'Confirms.']],
      wrap: 'Isla’s hip socket is shallow and her ligaments loose, especially after a breech position. Her hip slips in and out. Holding it in place helps the socket grow deeper.',
    },
    senior: {
      layers: [['acet', 'Shallow acetabulum', 'Alpha angle reduced.'], ['lax', 'Capsular laxity', 'Maternal relaxin, female sex.'], ['concentric', 'Concentric reduction drives normal development', 'Remodeling window.'], ['late', 'Late DDH consequences', 'Limp, early arthritis.']],
      clues: [['ortolani', 'Positive Ortolani', 'lax', 'Reducible.'], ['alpha', 'Alpha angle 50°', 'acet', 'Dysplastic.'], ['breechl', 'Breech presentation', 'acet', 'Risk factor.'], ['female', 'Female, firstborn', 'lax', 'Risk factors.'], ['window', 'Under 6 months', 'concentric', 'Pavlik window.']],
      wrap: 'Your model predicts normal hip development with a Pavlik harness worn full-time for several weeks, confirmed by ultrasound.',
    },
  },
  ddx: {
    junior: { options: [
      ['ddh', 'Loose, shallow hip (DDH)', 'leading', 'Clunk, breech, girl, family history.'],
      ['click', 'Harmless click', 'possible', 'A click is different from a clunk.'],
      ['infection', 'Hip infection', 'unlikely', 'She’s well.'],
    ] },
    senior: { options: [
      ['ddh', 'DDH', 'leading', 'Classic.'],
      ['benign', 'Benign hip click', 'possible', 'Ligament snap, no instability.'],
      ['teratologic', 'Teratologic dislocation', 'unlikely', 'Irreducible, syndromic.'],
      ['septic', 'Septic arthritis', 'unlikely', 'Ill.'],
    ] },
  },
  labs: { r: [
    ['Hip ultrasound (5 weeks)', 'Shallow left socket, unstable hip', '', '—', 'abnormal'],
  ] },
  decision: {
    junior: ['What helps Isla’s hip?', [
      ['A soft harness that holds her legs bent and apart for a few weeks, plus check-up ultrasounds', 'Exactly.', true],
      ['Tight swaddling with legs straight', 'Worsens DDH.'],
      ['Surgery right away', 'Not needed early.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Pavlik harness full-time with serial ultrasound, avoid tight leg swaddling (hip-healthy swaddling), orthopedic follow-up; closed reduction and spica if harness fails', 'Correct.', true],
      ['Wait until walking age', 'Misses the window.'],
      ['Double diapering', 'Ineffective.'],
    ]],
    wrap: 'Isla wears a Pavlik harness for 8 weeks. Her ultrasound then shows a normal, deep hip socket.',
  },
  debrief: {
    science: 'The hip socket deepens as the ball sits in it. If the socket is shallow and ligaments are loose at birth, the ball can slip out, and the socket won’t develop normally unless the ball is held in place.',
    pearl: 'Breech position, firstborn girl and family history raise DDH risk. Screen every newborn hip; ultrasound high-risk babies at 6 weeks. Avoid tight swaddling with legs straight.',
    uncertainty: 'Who needs universal ultrasound screening differs by country.',
    human: 'Isla’s parents worried about the harness. Nurses showed them how to bathe and dress her.',
    closing: 'Growing bones can be guided.',
  },
  founder: 'Teaching point: bone and joint development, screening. Pairs with transient synovitis and Perthes for a limping child conference.',
});

export const TRANSIENT_SYNOVITIS = makeCase({
  code: 'CASE-252', slug: 'transient-synovitis', room: 'childrens-clinic',
  title: 'The Limp After a Cold', summary: 'Four-year-old Benji woke up limping and holding his right leg. He had a cold last week. He has no fever and walks a little. Is this a harmless hip irritation or a hip infection?',
  specialty: 'General Pediatrics and Orthopedics', system: BJ, minutes: [15, 20],
  patient: { name: 'Benji Rosenberg', age: 4, concern: 'Limping and hip pain after a cold', interests: ['Trains', 'Jumping in puddles'] },
  art: 'a 4-year-old white boy limping slightly in a children’s clinic hallway holding his father’s hand, a hip ultrasound image on a screen, a pediatrician observing his walk, toy trains on a table',
  opening: {
    scene: 'Benji had a runny nose last week. This morning he woke up limping and said his right leg hurt. He has no fever, eats normally and walks with a limp. He holds his hip slightly bent.',
    dialogue: 'He just doesn’t want to put full weight on it.',
    narrator: 'A limp after a viral illness is often a harmless hip irritation. But a hip infection must not be missed.',
    narratorRole: 'Pediatric orthopedist',
    speaker: 'Benji’s father',
  },
  history: {
    min: 3, speaker: 'Benji’s father',
    q: [
      ['Any fever?', 'No.', 'Key factor.'],
      ['Can he walk?', 'Yes, with a limp.', 'Weight-bearing is reassuring.'],
      ['Any injury?', 'No.', 'No trauma.'],
      ['Any recent illness?', 'A cold last week.', 'Common preceding event.'],
      ['Any night pain or weight loss?', 'No.', 'Less concern for tumor or leukemia.'],
    ],
  },
  exam: {
    text: 'The pediatrician examines Benji.',
    f: [['Temperature', '37.0 °C', 'normal'], ['Right hip', 'Mildly limited rotation, held slightly bent', 'abnormal'], ['Gait', 'Mild limp, bears weight', 'note'], ['Skin', 'No redness', 'normal'], ['General', 'Playful', 'normal']],
    junior: ['Which signs would make doctors worry about a hip infection?', [
      ['High fever, refusing to walk, very high blood inflammation markers', 'Right.', true],
      ['Having had a cold', 'That fits transient synovitis.'],
      ['Being four', 'Age alone doesn’t decide.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Probable transient synovitis: afebrile, bears weight, normal ESR and WBC (Kocher criteria low risk)', 'Correct.', true],
      ['Septic arthritis', 'Kocher criteria low.'],
      ['Perthes disease', 'Longer course, older age, X-ray changes.'],
    ]],
  },
  model: {
    junior: {
      layers: [['virus', 'A cold stirred up his immune system', 'Last week.'], ['fluid', 'The hip lining makes a bit of extra fluid', 'Irritation.'], ['pain', 'Hip feels sore', 'Limp.'], ['heal', 'It settles on its own in days', 'Harmless.']],
      clues: [['cold', 'Cold last week', 'virus', 'Trigger.'], ['nofever', 'No fever', 'heal', 'Reassuring.'], ['walks', 'Still walks', 'heal', 'Reassuring.'], ['us', 'Small hip fluid on ultrasound', 'fluid', 'Irritation.'], ['labs', 'Normal blood tests', 'heal', 'Not infection.']],
      wrap: 'Benji’s cold stirred up his immune system, and his hip lining made a little extra fluid, making it sore. It usually settles on its own within days.',
    },
    senior: {
      layers: [['ts', 'Transient synovitis', 'Self-limited post-viral inflammation.'], ['kocher', 'Kocher criteria', 'Fever, non-weight-bearing, ESR over 40, WBC over 12.'], ['effusion', 'Small effusion', 'Ultrasound.'], ['followup', 'Follow-up', 'Return if worse; consider Perthes if persistent.']],
      clues: [['k0', '0 of 4 Kocher criteria', 'kocher', 'Low risk.'], ['crp', 'CRP under 2', 'kocher', 'Additional criterion.'], ['usl', 'Small effusion', 'effusion', 'Finding.'], ['wb', 'Bears weight', 'kocher', 'Reassuring.'], ['age', 'Age 4', 'ts', 'Typical age 3 to 8.']],
      wrap: 'Your model predicts recovery in 3 to 10 days with NSAIDs and rest; worsening or fever would prompt aspiration.',
    },
  },
  ddx: {
    junior: { options: [
      ['ts', 'Harmless hip irritation after a cold', 'leading', 'No fever, walks, cold last week.'],
      ['septic', 'Hip infection', 'cantmiss', 'Would have fever, refuse to walk.'],
      ['injury', 'Hidden injury', 'possible', 'Toddler fractures happen.'],
    ] },
    senior: { options: [
      ['ts', 'Transient synovitis', 'leading', 'Low-risk features.'],
      ['sa', 'Septic arthritis', 'cantmiss', 'Kocher criteria, aspiration.'],
      ['lcp', 'Legg-Calvé-Perthes', 'possible', 'Persistent limp.'],
      ['om', 'Osteomyelitis', 'possible', 'Fever, focal tenderness.'],
      ['all', 'Leukemia', 'possible', 'CBC.'],
    ] },
  },
  labs: { r: [
    ['White cells', '9.1', '× 10³/µL', '5–15', 'normal'],
    ['ESR', '14', 'mm/h', '0–20', 'normal'],
    ['CRP', '0.6', 'mg/dL', '<1', 'normal'],
    ['Hip ultrasound', 'Small right hip effusion', '', '—', 'note'],
  ] },
  decision: {
    junior: ['What helps Benji?', [
      ['Ibuprofen, rest and coming back if he gets a fever or stops walking', 'Exactly.', true],
      ['Hip surgery', 'Not needed.'],
      ['IV antibiotics', 'Not an infection.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['NSAIDs, rest, return precautions (fever, refusal to bear weight), follow-up in 1 week; X-ray if limp persists beyond 2 to 3 weeks', 'Correct.', true],
      ['Joint aspiration for all', 'Not for low-risk.'],
      ['MRI routinely', 'Not needed.'],
    ]],
    wrap: 'Benji is jumping in puddles again by day 5.',
  },
  debrief: {
    science: 'After a viral illness, the lining of the hip joint can become briefly irritated and make extra fluid. It hurts and causes a limp, but settles without treatment.',
    pearl: 'Limping child without fever who can bear weight, with normal labs: transient synovitis. Fever, refusal to walk and high inflammation markers point to septic arthritis.',
    uncertainty: 'The exact cause is unknown; viral triggers are suspected.',
    human: 'Benji’s dad feared a serious infection. Clear criteria gave confidence.',
    closing: 'Rules help, and so does watching closely.',
  },
  founder: 'Teaching point: decision rules (Kocher), limping child algorithm. Pairs with Isla (DDH), Perthes and Ignacio (osteomyelitis).',
});
