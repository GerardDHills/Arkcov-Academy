import { makeCase } from './kit';

// Bones and connective tissue cases, part F. Values are illustrative teaching values.

const BJ = 'Bones, Joints & Sports';
const GM = 'Genetics & Metabolism';

export const ANKLE = makeCase({
  code: 'CASE-258', slug: 'ankle', room: 'sports-medicine-clinic',
  title: 'Rolled Ankle on the Court', summary: 'Fourteen-year-old Dashiell rolled his ankle inward landing a rebound. It’s swollen on the outside. Does he need an X-ray? A simple rule helps decide.',
  specialty: 'Sports Medicine', system: BJ, minutes: [10, 15],
  patient: { name: 'Dashiell Park', age: 14, concern: 'Swollen ankle after rolling it', interests: ['Basketball', 'Drawing manga'] },
  art: 'a 14-year-old Korean American boy sitting on a sports medicine clinic exam table with a swollen outer ankle, a doctor pressing along the back of the ankle bone, an ice pack and lace-up ankle brace nearby',
  opening: {
    scene: 'Dashiell landed on another player’s foot and rolled his ankle inward. He limped off but walked four steps to the bench. It’s swollen and bruised on the outside.',
    dialogue: 'Is it broken? I need to play Friday.',
    narrator: 'Most ankle injuries are sprains. Simple exam rules tell who needs an X-ray.',
    narratorRole: 'Sports medicine physician',
  },
  history: {
    min: 3,
    q: [
      ['How did it happen?', 'Rolled inward landing.', 'Inversion: lateral ligaments.'],
      ['Could you walk right after?', 'Four steps, limping.', 'Ottawa rule criterion.'],
      ['Any pop?', 'Maybe a small one.', 'Ligament injury.'],
      ['Prior ankle sprains?', 'Once last year.', 'Re-injury risk.'],
      ['Any pain in the foot?', 'Not really.', 'Check foot bones.'],
    ],
  },
  exam: {
    text: 'The sports medicine doctor examines Dashiell.',
    f: [['Outer ankle', 'Swollen, bruised, tender in front of the ankle bone', 'abnormal'], ['Back edge and tip of ankle bones', 'Not tender', 'normal'], ['Base of 5th metatarsal and navicular', 'Not tender', 'normal'], ['Walking', 'Can bear weight with a limp', 'note'], ['Stability', 'Mild looseness on drawer test', 'note']],
    junior: ['Which finding helps decide on an X-ray?', [
      ['Tenderness on the back edge or tip of the ankle bones, or not being able to walk 4 steps', 'Right. That’s the Ottawa ankle rule.', true],
      ['Any swelling', 'Swelling alone isn’t enough.'],
      ['Bruising', 'Common in sprains.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Lateral ankle sprain (ATFL), Ottawa rules negative; no X-ray needed', 'Correct.', true],
      ['Distal fibula physeal fracture', 'Physeal tenderness would be present.'],
      ['High ankle sprain', 'External rotation mechanism, squeeze test.'],
    ]],
  },
  model: {
    junior: {
      layers: [['roll', 'Ankle rolled inward', 'Stretches outer ligaments.'], ['atfl', 'The front outer ligament (ATFL) stretched or tore', 'Most common.'], ['swell', 'Swelling and bruising', 'Inflammation.'], ['heal', 'Ligaments heal with support and exercises', 'Weeks.']],
      clues: [['inward', 'Rolled inward', 'roll', 'Mechanism.'], ['front', 'Tender in front of ankle bone', 'atfl', 'Ligament.'], ['ottawa', 'No bone tenderness', 'atfl', 'Not fracture.'], ['walk', 'Walked 4 steps', 'atfl', 'Rule passed.'], ['prior', 'Sprained before', 'heal', 'Rehab prevents repeats.']],
      wrap: 'Dashiell’s ankle rolled inward and stretched the front outer ligament. It’s swollen and bruised, and it will heal with support and exercises over a few weeks.',
    },
    senior: {
      layers: [['inv', 'Inversion injury', 'ATFL then CFL.'], ['ottawa', 'Ottawa ankle rules', 'High sensitivity.'], ['grade', 'Grade II sprain', 'Partial tear.'], ['proprio', 'Proprioceptive training', 'Prevents recurrence.']],
      clues: [['tender', 'ATFL tenderness', 'inv', 'Site.'], ['neg', 'Ottawa negative', 'ottawa', 'No X-ray.'], ['drawer', 'Mild anterior drawer laxity', 'grade', 'Partial.'], ['recur', 'Prior sprain', 'proprio', 'Risk.'], ['wb', 'Weight-bearing', 'ottawa', 'Criterion.']],
      wrap: 'Your model predicts return to basketball in 2 to 4 weeks with a lace-up brace, early movement and balance training.',
    },
  },
  ddx: {
    junior: { options: [
      ['sprain', 'Ankle sprain', 'leading', 'Rolled in, outer swelling, no bone tenderness.'],
      ['fracture', 'Broken bone', 'possible', 'Ottawa rules say unlikely.'],
      ['growth', 'Growth plate injury', 'possible', 'Tender over bone tip would suggest it.'],
    ] },
    senior: { options: [
      ['las', 'Lateral ankle sprain', 'leading', 'Classic.'],
      ['salter', 'Salter-Harris I fibula', 'possible', 'Physeal tenderness.'],
      ['jones', '5th metatarsal fracture', 'possible', 'Base tenderness.'],
      ['high', 'Syndesmotic sprain', 'possible', 'Squeeze test.'],
    ] },
  },
  labs: { r: [
    ['X-ray', 'Not needed (Ottawa negative)', '', '—', 'note'],
  ] },
  decision: {
    junior: ['What helps Dashiell?', [
      ['Ice, a brace, early walking, then balance exercises before playing again', 'Exactly.', true],
      ['A cast for 6 weeks', 'Slows recovery.'],
      ['Play Friday without support', 'Risks re-injury.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Functional treatment: lace-up brace, early weight-bearing, ice and NSAIDs, progressive range, strength and balance training, return when hopping and cutting are pain-free', 'Correct.', true],
      ['Immobilization for 4 to 6 weeks', 'Functional is better for most sprains.'],
      ['MRI', 'Not needed.'],
    ]],
    wrap: 'Dashiell sits out one week, does balance drills and returns in a brace in three weeks.',
  },
  debrief: {
    science: 'Rolling the ankle inward stretches the ligaments on the outside, especially the front one. A sprain is a stretched or torn ligament. Balance training retrains the ankle’s position sense.',
    pearl: 'Use the Ottawa ankle rules: X-ray only if bone tenderness at key spots or unable to bear weight for 4 steps. In kids with open growth plates, check for physeal tenderness.',
    uncertainty: 'Repeated sprains can lead to chronic instability; prevention programs help.',
    human: 'Dashiell learned that patience now prevents more time out later.',
    closing: 'Good rules prevent unnecessary X-rays.',
  },
  founder: 'Teaching point: decision rules, ligaments. Pairs with Siobhan (ACL) for a sports injury conference.',
});

export const OI = makeCase({
  code: 'CASE-259', slug: 'oi', room: 'genetics-metabolism-clinic',
  title: 'Too Many Broken Bones', summary: 'Three-year-old Eloise has had five fractures from minor falls. The whites of her eyes look blue-gray. Child protection asked: is this abuse or fragile bones?',
  specialty: 'Pediatric Genetics and Bone Health', system: GM, minutes: [20, 30],
  patient: { name: 'Eloise Fairbanks', age: 3, concern: 'Many fractures from small falls', interests: ['Picture books', 'Gentle swimming'] },
  art: 'a 3-year-old white girl with a small cast on her arm sitting gently on her mother’s lap in a genetics clinic, the whites of her eyes slightly blue-gray, a geneticist explaining a simple drawing of collagen, an X-ray on screen',
  opening: {
    scene: 'Eloise has had five fractures in two years, each from minor falls: tripping, rolling off a couch. A child protection team was consulted after the last one. Her eyes have blue-gray whites, and her mother had several fractures as a child and now wears hearing aids.',
    dialogue: 'People look at us like we hurt her. We would never.',
    narrator: 'Multiple fractures with minor trauma require careful thought: both abuse and fragile bone disorders must be considered fairly.',
    narratorRole: 'Pediatric geneticist',
    speaker: 'Eloise’s mother',
  },
  history: {
    min: 3, speaker: 'Eloise’s mother',
    q: [
      ['How did each fracture happen?', 'Small falls; once rolling off the couch.', 'Low-energy mechanisms.'],
      ['Do you have a history of fractures?', 'I broke many bones as a kid and have hearing loss.', 'Autosomal dominant inheritance.'],
      ['Are her teeth fragile?', 'They chip easily.', 'Dentinogenesis imperfecta.'],
      ['Is she growing normally?', 'She’s on the small side.', 'Short stature in some types.'],
      ['Any bruising elsewhere?', 'Bruises easily too.', 'Collagen also supports vessels.'],
    ],
  },
  exam: {
    text: 'The geneticist examines Eloise.',
    f: [['Sclerae', 'Blue-gray', 'abnormal'], ['Teeth', 'Grayish, translucent, chipped', 'abnormal'], ['Joints', 'Very flexible', 'note'], ['Height', '10th percentile', 'note'], ['Skin', 'A few bruises in usual places', 'note']],
    junior: ['Why are her eyes blue-gray?', [
      ['The white layer is thin because of weak collagen, so darker tissue shows through', 'Right.', true],
      ['She has an infection', 'No.'],
      ['It’s normal for every child', 'Not this degree.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Osteogenesis imperfecta type I (COL1A1), autosomal dominant from mother; still complete a careful, unbiased evaluation', 'Correct.', true],
      ['Non-accidental trauma only', 'Must be considered, but findings strongly support OI.'],
      ['Rickets', 'Different X-ray pattern and labs.'],
    ]],
  },
  model: {
    junior: {
      layers: [['collagen', 'Type I collagen is the frame of bones', 'Like rebar in concrete.'], ['gene', 'Her collagen gene makes too little', 'Inherited from mom.'], ['fragile', 'Bones are fragile', 'Break easily.'], ['other', 'Eyes, teeth and ears use it too', 'Blue sclerae, fragile teeth.']],
      clues: [['five', 'Five fractures', 'fragile', 'Fragile bones.'], ['blue', 'Blue-gray eyes', 'other', 'Thin sclera.'], ['teeth', 'Chipping teeth', 'other', 'Dentin.'], ['mom', 'Mom’s fractures and hearing loss', 'gene', 'Inherited.'], ['genetest', 'COL1A1 variant', 'gene', 'Confirms.']],
      wrap: 'Type I collagen is the frame of Eloise’s bones, eyes, teeth and ears. She inherited a gene from her mom that makes too little, so her bones break easily and her eyes look blue-gray.',
    },
    senior: {
      layers: [['col1', 'COL1A1 haploinsufficiency', 'Quantitative defect, type I OI.'], ['bone', 'Low bone mass and fragility', 'Fractures with minimal trauma.'], ['extra', 'Extraskeletal features', 'Sclerae, dentin, hearing, laxity.'], ['nat', 'Evaluating abuse fairly', 'Both diagnoses can coexist.']],
      clues: [['gene', 'COL1A1 null variant', 'col1', 'Diagnostic.'], ['wormian', 'Wormian bones on skull X-ray', 'bone', 'Supportive.'], ['dexa', 'Low bone density', 'bone', 'Fragility.'], ['labs', 'Normal calcium, phosphate, vitamin D, ALP', 'bone', 'Not rickets.'], ['fam', 'Mother affected', 'col1', 'Dominant.']],
      wrap: 'Your model predicts fewer fractures with bisphosphonates, physical therapy for safe strength, and hearing monitoring.',
    },
  },
  ddx: {
    junior: { options: [
      ['oi', 'Brittle bone disease (osteogenesis imperfecta)', 'leading', 'Many fractures, blue eyes, mom had it.'],
      ['abuse', 'Someone hurting her', 'cantmiss', 'Must always be carefully considered.'],
      ['rickets', 'Soft bones from low vitamin D', 'possible', 'Labs check.'],
    ] },
    senior: { options: [
      ['oi', 'OI type I', 'leading', 'Classic.'],
      ['nat', 'Non-accidental trauma', 'cantmiss', 'Careful multidisciplinary evaluation.'],
      ['rickets', 'Rickets', 'possible', 'Labs, X-ray pattern.'],
      ['menkes', 'Menkes disease', 'unlikely', 'Boys, hair changes.'],
      ['hypophos', 'Hypophosphatasia', 'possible', 'Low ALP.'],
    ] },
  },
  labs: { r: [
    ['Calcium, phosphate, vitamin D, ALP', 'Normal', '', 'normal', 'normal'],
    ['Skeletal survey', 'Thin bones, healed fractures, wormian bones', '', '—', 'abnormal'],
    ['Bone density (DXA)', 'Low for age', '', '—', 'low'],
    ['COL1A1 gene', 'Pathogenic variant', '', '—', 'abnormal'],
  ] },
  decision: {
    junior: ['What helps Eloise?', [
      ['Bone-strengthening medicine, careful activity like swimming, and support for her family', 'Exactly.', true],
      ['Keep her in bed', 'Movement keeps bones stronger.'],
      ['Calcium only', 'Not enough.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['IV bisphosphonate (pamidronate or zoledronate), PT with safe handling and swimming, orthopedic care for fractures and deformity, dental and hearing follow-up, genetic counseling, and documenting diagnosis for child protection', 'Correct.', true],
      ['Ignore abuse concerns entirely', 'Fair evaluation protects children and families.'],
      ['Long-term casting', 'Worsens bone loss.'],
    ]],
    wrap: 'Eloise starts bisphosphonate infusions and swims twice a week. She has one fracture in the next two years. The child protection team closes the case with the genetic diagnosis.',
  },
  debrief: {
    science: 'Type I collagen forms the framework that minerals attach to in bone. In osteogenesis imperfecta, too little or faulty collagen makes bones fragile. The same collagen is in eyes, teeth and ears.',
    pearl: 'Multiple low-energy fractures with blue sclerae, dental problems or family history: think OI. Always evaluate abuse fairly; the two can coexist, and families deserve an unbiased process.',
    uncertainty: 'New treatments that target bone formation are being tested in children.',
    human: 'Eloise’s family felt judged. A respectful process and clear answer restored trust.',
    closing: 'Fairness is part of good medicine.',
  },
  founder: 'Teaching point: collagen (pairs with Caspian, Alport), bone structure, child protection ethics. Atlas: OI vs NAT features.',
});

export const ACHONDROPLASIA = makeCase({
  code: 'CASE-260', slug: 'achondroplasia', room: 'genetics-metabolism-clinic',
  title: 'Short Arms, Big Head, Bright Mind', summary: 'Baby Leonidas has short arms and legs, a large head and a normal-length trunk. His parents are average height. One letter change in a growth signal gene explains it.',
  specialty: 'Pediatric Genetics', system: GM, minutes: [15, 25],
  patient: { name: 'Baby Leonidas Papadakis', age: '4 months', concern: 'Short limbs and large head', interests: [] },
  art: 'a happy 4-month-old Greek American baby boy with short arms and legs and a large head lying on a play mat in a genetics clinic, smiling at his parents, a geneticist and a little person advocate visiting the family',
  opening: {
    scene: 'Leonidas was noted to have short arms and legs on a late pregnancy ultrasound. He has a large head with a prominent forehead, short fingers and a normal-length trunk. He’s smiling and alert. Both parents are average height.',
    dialogue: 'We’ve never known anyone with dwarfism. What does his life look like?',
    narrator: 'The most common skeletal dysplasia usually arises from a brand-new gene change. Most people with it live full, independent lives.',
    narratorRole: 'Pediatric geneticist',
    speaker: 'Leonidas’s father',
  },
  history: {
    min: 3, speaker: 'Leonidas’s parents',
    q: [
      ['Is anyone in the family short-statured?', 'No.', 'Most cases are de novo.'],
      ['How old is the father?', '42.', 'Older paternal age increases de novo risk.'],
      ['Does he snore or pause breathing?', 'He snores sometimes.', 'Foramen magnum narrowing and airway.'],
      ['How is his head control?', 'A bit floppy.', 'Hypotonia and large head delay motor milestones.'],
      ['How does he feed?', 'Well.', 'Typical.'],
    ],
  },
  exam: {
    text: 'The geneticist examines Leonidas.',
    f: [['Limbs', 'Short upper arms and thighs', 'abnormal'], ['Head', 'Large, prominent forehead', 'abnormal'], ['Hands', 'Short fingers with a gap between middle fingers (trident hand)', 'abnormal'], ['Tone', 'Mildly low', 'note'], ['Development', 'Social smile, alert', 'normal']],
    junior: ['How could average-height parents have a child with achondroplasia?', [
      ['Most cases come from a brand-new gene change, not inherited', 'Right.', true],
      ['Something they did in pregnancy', 'No.'],
      ['It skipped generations', 'Not usually.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Achondroplasia (FGFR3 gain-of-function, de novo): rhizomelic shortening, macrocephaly, trident hand; screen for foramen magnum stenosis and sleep apnea', 'Correct.', true],
      ['Hypochondroplasia', 'Milder, often recognized later.'],
      ['Thanatophoric dysplasia', 'Lethal, severe.'],
    ]],
  },
  model: {
    junior: {
      layers: [['fgfr3', 'FGFR3 is a brake on bone growth', 'At growth plates.'], ['stuck', 'His brake is stuck “on”', 'Gene change.'], ['short', 'Long bones grow less', 'Short arms and legs.'], ['care', 'Watching the neck and breathing', 'Key safety checks.']],
      clues: [['parents', 'Average-height parents', 'stuck', 'New change.'], ['limbs', 'Short upper arms and thighs', 'short', 'Growth plates.'], ['head', 'Large head', 'short', 'Skull base grows differently.'], ['snore', 'Snoring', 'care', 'Airway.'], ['gene', 'FGFR3 change', 'fgfr3', 'Confirms.']],
      wrap: 'FGFR3 is a brake on bone growth at growth plates. In Leonidas, the brake is stuck on because of a new gene change, so long bones grow less. Doctors watch his neck and breathing closely.',
    },
    senior: {
      layers: [['gof', 'FGFR3 G380R gain-of-function', 'Over 95%.'], ['chondro', 'Reduced chondrocyte proliferation', 'Endochondral ossification.'], ['fm', 'Foramen magnum stenosis', 'Risk of sudden death in infancy.'], ['tx', 'CNP analog therapy', 'Vosoritide increases growth velocity.']],
      clues: [['g380r', 'FGFR3 c.1138G>A', 'gof', 'Diagnostic.'], ['xray', 'Short tubular bones, narrow interpedicular distance', 'chondro', 'Skeletal survey.'], ['mri', 'Mild foramen magnum narrowing', 'fm', 'Monitor.'], ['ps', 'Sleep study: mild obstructive apnea', 'fm', 'Airway.'], ['paternal', 'Older father', 'gof', 'De novo risk.']],
      wrap: 'Your model predicts typical intelligence and life expectancy with monitoring of the craniocervical junction, sleep and ear infections; vosoritide may increase growth velocity.',
    },
  },
  ddx: {
    junior: { options: [
      ['ach', 'Achondroplasia', 'leading', 'Short upper limbs, big head, trident hands.'],
      ['hypo', 'A milder related condition', 'possible', 'Hypochondroplasia.'],
      ['gh', 'Growth hormone deficiency', 'unlikely', 'Proportionate shortness.'],
    ] },
    senior: { options: [
      ['ach', 'Achondroplasia', 'leading', 'Classic.'],
      ['hypoch', 'Hypochondroplasia', 'possible', 'Milder.'],
      ['td', 'Thanatophoric dysplasia', 'unlikely', 'Severe.'],
      ['psach', 'Pseudoachondroplasia', 'unlikely', 'Normal head, later onset.'],
    ] },
  },
  labs: { r: [
    ['FGFR3 gene', 'Common achondroplasia variant', '', '—', 'abnormal'],
    ['Skeletal survey', 'Short long bones, characteristic pelvis', '', '—', 'abnormal'],
    ['Brain and spine MRI', 'Mild foramen magnum narrowing', '', '—', 'note'],
    ['Sleep study', 'Mild obstructive sleep apnea', '', '—', 'abnormal'],
  ] },
  decision: {
    junior: ['What helps Leonidas and his family?', [
      ['Regular checks of his neck and breathing, ear care, connecting with the little people community, and discussing growth medicine', 'Exactly.', true],
      ['Growth hormone alone', 'Not effective for achondroplasia.'],
      ['Avoid all activity', 'He can be active with some precautions.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Achondroplasia-specific growth charts, neurologic exams and MRI/sleep study per guidelines, car seat and positioning advice, ear and airway care, shared decision about vosoritide, family connection to advocacy organizations', 'Correct.', true],
      ['Limb lengthening in infancy', 'Not appropriate.'],
      ['No monitoring', 'Missed foramen magnum compression is dangerous.'],
    ]],
    wrap: 'Leonidas’s family meets a local little people group. His neck stays stable on follow-up, and he hits his milestones on achondroplasia-specific charts.',
  },
  debrief: {
    science: 'FGFR3 acts as a brake on cartilage growth at growth plates. A gain-of-function change makes the brake too strong, so long bones grow less. Most cases come from a new change in the father’s sperm.',
    pearl: 'Short upper arms and thighs, large head and trident hands: achondroplasia. Screen for foramen magnum narrowing and sleep apnea in infancy.',
    uncertainty: 'The community has varied views on growth-promoting medicines; families decide with full information.',
    human: 'Leonidas’s parents feared limits. Meeting thriving adults with achondroplasia changed their outlook.',
    closing: 'Difference isn’t the same as disease.',
  },
  founder: 'Teaching point: gain-of-function mutations, growth plates, disability perspectives. Pairs with Eloise (OI) for a skeletal genetics conference.',
});

export const EDS = makeCase({
  code: 'CASE-261', slug: 'eds', room: 'genetics-metabolism-clinic',
  title: 'Bendy Joints and Easy Bruises', summary: 'Fifteen-year-old Saffron’s shoulders pop out of place, her skin is soft and stretchy, and she bruises easily. She’s been told she’s “just flexible.”',
  specialty: 'Pediatric Genetics', system: GM, minutes: [15, 25],
  patient: { name: 'Saffron Hale-Whitmore', age: 15, concern: 'Joints that slip out, stretchy skin, easy bruising', interests: ['Contortion arts', 'Writing'] },
  art: 'a 15-year-old white teen girl in a genetics clinic demonstrating very flexible fingers bending backward, a geneticist gently assessing skin stretch on her forearm, a wide healed scar on her knee, her father nearby',
  opening: {
    scene: 'Saffron’s shoulders have partly dislocated several times. Her skin is velvety and stretches more than her friends’, cuts heal with wide, thin scars, and she bruises easily. Her joints ache after long days. Her dad is very flexible too.',
    dialogue: 'Everyone says I’m just bendy. But it hurts.',
    narrator: 'Hypermobile joints with skin changes and family history point to an inherited connective tissue disorder.',
    narratorRole: 'Pediatric geneticist',
  },
  history: {
    min: 3,
    q: [
      ['How often do joints slip out?', 'My shoulders, a few times a year.', 'Instability.'],
      ['How do cuts heal?', 'Wide, papery scars.', 'Atrophic scarring.'],
      ['Any family members flexible or with similar issues?', 'My dad.', 'Autosomal dominant.'],
      ['Any heart or vessel problems in the family?', 'No.', 'Vascular EDS is serious.'],
      ['Any fatigue or dizziness standing?', 'Sometimes dizzy.', 'POTS is common with hypermobility.'],
    ],
  },
  exam: {
    text: 'The geneticist examines Saffron.',
    f: [['Beighton score', '8 of 9', 'abnormal'], ['Skin', 'Soft, stretchy', 'abnormal'], ['Scars', 'Wide, thin scars on knees', 'abnormal'], ['Heart', 'Normal', 'normal'], ['Eyes and height', 'Normal, not tall', 'normal']],
    junior: ['What gives skin and joints their strength?', [
      ['Collagen and other connective tissue proteins', 'Right. When they’re different, joints and skin stretch more.', true],
      ['Muscle only', 'Not only.'],
      ['Fat', 'No.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Ehlers-Danlos syndrome, likely classical type (skin hyperextensibility, atrophic scars, hypermobility); exclude vascular EDS', 'Correct.', true],
      ['Marfan syndrome', 'Tall, lens and aortic issues.'],
      ['Benign joint hypermobility only', 'Skin findings point to EDS.'],
    ]],
  },
  model: {
    junior: {
      layers: [['collagen', 'Collagen gives tissues strength', 'Rope-like.'], ['change', 'Her collagen is built differently', 'Inherited.'], ['stretch', 'Joints and skin stretch too much', 'Dislocations, stretchy skin.'], ['heal', 'Wounds heal with wide scars', 'Weak repair.']],
      clues: [['beighton', 'Very flexible joints', 'stretch', 'Laxity.'], ['skin', 'Stretchy skin', 'stretch', 'Skin.'], ['scars', 'Wide scars', 'heal', 'Repair.'], ['dad', 'Dad flexible', 'change', 'Inherited.'], ['gene', 'COL5A1 change', 'collagen', 'Confirms.']],
      wrap: 'Saffron’s collagen is built differently, so her joints and skin stretch too much. Shoulders slip out, skin is stretchy, and wounds heal with wide scars.',
    },
    senior: {
      layers: [['col5', 'COL5A1/2 (classical EDS)', 'Type V collagen regulates fibril size.'], ['types', 'EDS subtypes', 'Hypermobile, classical, vascular and others.'], ['vascular', 'Vascular EDS (COL3A1)', 'Arterial and organ rupture.'], ['assoc', 'Associated features', 'Pain, dysautonomia.']],
      clues: [['gene', 'COL5A1 variant', 'col5', 'Classical.'], ['scars', 'Atrophic scars', 'col5', 'Criterion.'], ['col3', 'No COL3A1 variant', 'vascular', 'Excluded.'], ['echo', 'Normal echo', 'types', 'Screen.'], ['pots', 'Orthostatic dizziness', 'assoc', 'POTS evaluation.']],
      wrap: 'Your model predicts fewer dislocations with targeted strengthening, joint protection and pain management; careful wound closure and an emergency card help.',
    },
  },
  ddx: {
    junior: { options: [
      ['eds', 'Ehlers-Danlos syndrome', 'leading', 'Bendy joints, stretchy skin, wide scars.'],
      ['marfan', 'Marfan syndrome', 'possible', 'Tall, eye and heart problems.'],
      ['normal', 'Just flexible', 'possible', 'But skin changes point to EDS.'],
    ] },
    senior: { options: [
      ['ceds', 'Classical EDS', 'leading', 'Classic.'],
      ['heds', 'Hypermobile EDS', 'possible', 'No known gene; criteria.'],
      ['veds', 'Vascular EDS', 'cantmiss', 'Thin skin, visible veins, arterial rupture.'],
      ['marfan', 'Marfan syndrome', 'possible', 'Ghent criteria.'],
    ] },
  },
  labs: { r: [
    ['Echocardiogram', 'Normal aorta and valves', '', '—', 'normal'],
    ['Connective tissue gene panel', 'COL5A1 pathogenic variant; COL3A1 normal', '', '—', 'abnormal'],
  ] },
  decision: {
    junior: ['What helps Saffron?', [
      ['Physical therapy to strengthen around joints, careful wound care and support for pain and dizziness', 'Exactly.', true],
      ['Stop moving', 'Strength protects joints.'],
      ['Ignore it', 'Support helps.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['PT focused on stabilization and proprioception, joint protection, pain management, careful suturing (deep sutures, longer retention), POTS evaluation, genetic counseling for family, medical alert information', 'Correct.', true],
      ['Shoulder surgery first-line', 'Often less successful in EDS.'],
      ['Contortion training to increase flexibility', 'Worsens instability.'],
    ]],
    wrap: 'Saffron does PT focused on shoulder stability and has fewer dislocations. She learns to pace her energy and writes about living with EDS.',
  },
  debrief: {
    science: 'Collagen fibers give skin, joints and vessels their strength. In EDS, changes in collagen or related proteins make tissues stretchier and more fragile, causing joint instability, stretchy skin and poor scarring.',
    pearl: 'Hypermobility with stretchy skin, atrophic scars or family history: consider EDS. Always ask about vascular features to exclude vascular EDS.',
    uncertainty: 'Hypermobile EDS has no identified gene and is diagnosed by criteria; research is active.',
    human: 'Saffron felt dismissed for years. Being believed was part of healing.',
    closing: 'Flexibility can be a symptom.',
  },
  founder: 'Teaching point: collagen family (with Eloise OI, Caspian Alport), connective tissue. Pairs with Annika (Marfan, CASE-118).',
});

export const RICKETS = makeCase({
  code: 'CASE-262', slug: 'rickets', room: 'childrens-clinic',
  title: 'Bowed Legs and Late Walking', summary: 'Eighteen-month-old Amani has bowed legs, thick wrists and only just started walking. She’s exclusively breastfed, has dark skin and spends little time outdoors.',
  specialty: 'General Pediatrics', system: BJ, minutes: [15, 20],
  patient: { name: 'Amani Warsame', age: '18 months', concern: 'Bowed legs and delayed walking', interests: ['Bubbles', 'Singing'] },
  art: 'an 18-month-old Somali American toddler girl standing with bowed legs holding her mother’s hand in a children’s clinic, a wrist X-ray on screen showing cupped and frayed growth plates, a pediatrician offering vitamin D drops',
  opening: {
    scene: 'Amani just started walking at 17 months and her legs bow outward. Her wrists look thick. She’s exclusively breastfed, eats few solids and wears long clothing outdoors. Her family moved from a sunny climate to Minnesota.',
    dialogue: 'She’s only just walking. Her legs look curved.',
    narrator: 'Without enough vitamin D, growing bones can’t mineralize. Darker skin, little sun and exclusive breastfeeding without supplements raise risk.',
    narratorRole: 'Pediatrician',
    speaker: 'Amani’s mother',
  },
  history: {
    min: 3, speaker: 'Amani’s mother',
    q: [
      ['Does she get vitamin D drops?', 'No one told us to.', 'Breastfed infants need 400 IU daily.'],
      ['How much sun does she get?', 'Very little, especially in winter.', 'Low sun exposure.'],
      ['What does she eat?', 'Mostly breast milk.', 'Low dietary vitamin D and calcium.'],
      ['Any seizures or muscle spasms?', 'No.', 'Low calcium can cause them.'],
      ['Any teeth yet?', 'Only four.', 'Delayed dentition.'],
    ],
  },
  exam: {
    text: 'The pediatrician examines Amani.',
    f: [['Legs', 'Bowed outward', 'abnormal'], ['Wrists', 'Widened', 'abnormal'], ['Chest', 'Bumps along rib-cartilage junctions (rachitic rosary)', 'abnormal'], ['Fontanelle', 'Still slightly open', 'note'], ['Growth', 'Height 10th percentile', 'note']],
    junior: ['Why are her wrists thick?', [
      ['The growth plates are full of soft, unhardened bone', 'Right. Bone can’t harden without vitamin D.', true],
      ['She’s chubby', 'Not the reason.'],
      ['From an injury', 'No.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Nutritional vitamin D deficiency rickets: bowing, widened metaphyses, rachitic rosary, delayed milestones in an unsupplemented breastfed child with darker skin and low sun', 'Correct.', true],
      ['Physiologic bowing', 'Normal under 2 years, but not with wrist widening and rosary.'],
      ['X-linked hypophosphatemic rickets', 'Normal vitamin D, low phosphate, family history.'],
    ]],
  },
  model: {
    junior: {
      layers: [['vitd', 'Vitamin D comes from sun and supplements', 'Needed to absorb calcium.'], ['low', 'Amani had little of both', 'Low vitamin D.'], ['soft', 'Bones can’t harden at growth plates', 'Soft bone.'], ['bend', 'Soft bones bend under weight', 'Bowed legs.']],
      clues: [['nodrops', 'No vitamin D drops', 'low', 'Missing.'], ['sun', 'Little sun', 'low', 'Missing.'], ['wrists', 'Thick wrists', 'soft', 'Growth plates.'], ['legs', 'Bowed legs', 'bend', 'Weight on soft bones.'], ['xray', 'Cupped, frayed growth plates', 'soft', 'Confirms.']],
      wrap: 'Amani got little vitamin D from sun or supplements. Without it she can’t absorb enough calcium, so her bones can’t harden at the growth plates and they bend under her weight.',
    },
    senior: {
      layers: [['absorb', 'Low calcitriol', 'Reduced gut calcium absorption.'], ['pth', 'Secondary hyperparathyroidism', 'Phosphate wasting.'], ['mineral', 'Failed growth plate mineralization', 'Cupping, fraying.'], ['risk', 'Risk factors', 'Breastfeeding without supplement, dark skin, high latitude.']],
      clues: [['25oh', '25-OH vitamin D 6 ng/mL', 'absorb', 'Deficient.'], ['alp', 'ALP 1,100', 'mineral', 'High turnover.'], ['pthl', 'PTH high', 'pth', 'Secondary.'], ['phos', 'Low phosphate', 'pth', 'Wasting.'], ['xr', 'Wrist cupping and fraying', 'mineral', 'Classic.']],
      wrap: 'Your model predicts healing on X-ray within months with vitamin D (treatment dose) and adequate calcium; bowing often straightens with growth.',
    },
  },
  ddx: {
    junior: { options: [
      ['rickets', 'Soft bones from low vitamin D (rickets)', 'leading', 'Bowed legs, thick wrists, no vitamin D.'],
      ['normal', 'Normal toddler bowing', 'possible', 'Common, but not with thick wrists.'],
      ['oi', 'Brittle bones', 'unlikely', 'Different picture.'],
    ] },
    senior: { options: [
      ['ndr', 'Nutritional rickets', 'leading', 'Classic.'],
      ['xlh', 'X-linked hypophosphatemia', 'possible', 'Normal 25-OH D, low phosphate, high FGF23.'],
      ['blount', 'Blount disease', 'possible', 'Tibial bowing, normal labs.'],
      ['physio', 'Physiologic bowing', 'possible', 'Normal labs.'],
      ['renal', 'Renal osteodystrophy', 'unlikely', 'Kidney function.'],
    ] },
  },
  labs: { r: [
    ['25-OH vitamin D', '6', 'ng/mL', '>20', 'low'],
    ['Calcium', '8.4', 'mg/dL', '8.8–10.8', 'low'],
    ['Phosphate', '3.0', 'mg/dL', '4.0–6.5', 'low'],
    ['Alkaline phosphatase', '1100', 'U/L', '<500', 'high'],
    ['PTH', 'High', '', 'normal', 'high'],
    ['Wrist X-ray', 'Cupped, frayed, widened growth plates', '', '—', 'abnormal'],
  ] },
  decision: {
    junior: ['What helps Amani’s bones heal?', [
      ['Vitamin D medicine, calcium-rich foods, and daily vitamin D drops after', 'Exactly. Her legs often straighten as she grows.', true],
      ['Leg braces only', 'Treat the cause first.'],
      ['Stop breastfeeding', 'Breastfeeding is great; add vitamin D.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Vitamin D treatment dose (e.g., 2,000 IU daily for 3 months or stoss) plus calcium, then 400 to 600 IU maintenance, recheck labs and X-rays, counsel family and siblings on supplementation, culturally informed nutrition advice', 'Correct.', true],
      ['Calcium alone', 'Vitamin D needed.'],
      ['Surgery for bowing', 'Usually unnecessary.'],
    ]],
    wrap: 'Amani takes vitamin D and calcium. Six months later, her X-rays show healing and her legs are straightening. Her baby brother starts vitamin D drops too.',
  },
  debrief: {
    science: 'Vitamin D helps the gut absorb calcium and phosphate, which harden bone. Without it, growth plates fill with soft bone, wrists widen and legs bend under weight.',
    pearl: 'Bowed legs with widened wrists, a rachitic rosary or delayed walking: check vitamin D, calcium, phosphate, ALP and PTH. All breastfed infants need vitamin D supplements.',
    uncertainty: 'Ideal vitamin D levels for bone health are still debated.',
    human: 'Amani’s mother was never told about vitamin D drops. Prevention depends on good information.',
    closing: 'A drop a day prevents a lot.',
  },
  founder: 'Teaching point: vitamin D, calcium, sunlight and skin pigment (Junior Unit 10 earth and sky). Pairs with Teodor (scurvy) and Kaito (iron) for a nutrition conference.',
});
