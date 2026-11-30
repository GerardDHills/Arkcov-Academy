import { makeCase } from './kit';

// Brain and nerves, part E: structure and development. Values are illustrative teaching values.

const BN = 'Brain & Nerves';

export const STURGE_WEBER = makeCase({
  code: 'CASE-143', slug: 'sturge-weber', room: 'brain-nerve-center',
  title: 'The Port-Wine Birthmark', summary: 'Baby Ivy has a dark red birthmark over her forehead and eyelid. At 6 months she has her first seizure. Learn why the birthmark’s location matters.',
  specialty: 'Pediatric Neurology', system: BN, minutes: [15, 25],
  patient: { name: 'Ivy Callahan', age: '6 months', concern: 'First seizure and a facial birthmark', interests: [] },
  art: 'a 6-month-old baby girl with a flat dark red port-wine birthmark over her right forehead and upper eyelid, sitting in her mother’s lap in a neurology clinic, a pediatric eye doctor checking her eye pressure gently',
  opening: {
    scene: 'Ivy was born with a flat, dark red birthmark covering her right forehead and upper eyelid. Today she had a seizure in which her left arm and leg jerked for three minutes.',
    dialogue: 'We were told it was just a birthmark.',
    narrator: 'Where a port-wine stain sits matters. On the forehead and eyelid, it can signal blood vessel changes in the brain and eye too.',
    narratorRole: 'Pediatric neurologist',
    speaker: 'Ivy’s mother',
  },
  history: {
    min: 3, speaker: 'Ivy’s mother',
    q: [
      ['Which side did the seizure affect?', 'Her left arm and leg.', 'Opposite the birthmark, because the right brain controls the left body.'],
      ['Has the birthmark changed?', 'It’s the same since birth.', 'Port-wine stains grow with the child but don’t spread.'],
      ['Is her right eye bigger or cloudy?', 'Her right eye looks a little bigger.', 'Glaucoma can enlarge an infant’s eye.'],
      ['Is she reaching with both hands?', 'She prefers her right hand.', 'Early hand preference can be a sign of weakness on the other side.'],
      ['Any family history?', 'No.', 'Caused by a mutation in the developing tissue, not inherited.'],
    ],
  },
  exam: {
    text: 'The neurologist and eye doctor examine Ivy.',
    f: [['Birthmark', 'Flat dark red stain over right forehead and upper eyelid', 'abnormal'], ['Right eye', 'Larger with high eye pressure', 'abnormal'], ['Left arm', 'Mildly weaker', 'abnormal'], ['Head size', 'Normal', 'normal']],
    junior: ['Why does the seizure affect the left side when the birthmark is on the right?', [
      ['Each side of the brain controls the opposite side of the body', 'Right. The right brain is affected.', true],
      ['It’s random', 'It follows the brain’s wiring.'],
      ['The birthmark spread', 'It didn’t.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Sturge-Weber syndrome: V1 port-wine stain, ipsilateral leptomeningeal angioma causing contralateral seizures and hemiparesis, with glaucoma', 'Correct. MRI with contrast.', true],
      ['Isolated port-wine stain', 'Seizures and glaucoma indicate brain and eye involvement.'],
      ['Infantile hemangioma', 'Hemangiomas are raised and grow, then shrink.'],
    ]],
  },
  model: {
    junior: {
      layers: [['mutation', 'A gene change in early blood vessel cells', 'Only in some tissue.'], ['vessels', 'Extra abnormal vessels in skin, brain covering and eye', 'Same area of the body.'], ['brain', 'Poor blood flow in that brain area', 'Causes seizures and weakness.'], ['eye', 'Raised pressure in the eye', 'Glaucoma.']],
      clues: [['stain', 'Birthmark on forehead and eyelid', 'vessels', 'Skin vessels.'], ['seizure', 'Left-sided seizure', 'brain', 'Right brain affected.'], ['eyepress', 'High eye pressure', 'eye', 'Glaucoma.'], ['hand', 'Prefers her right hand', 'brain', 'Left side weaker.'], ['mri', 'MRI shows abnormal vessels on the brain', 'vessels', 'Leptomeningeal angioma.']],
      wrap: 'A gene change in early blood vessel cells caused extra abnormal vessels in Ivy’s skin, brain covering and eye on the right side. Her right brain gets poor blood flow, causing seizures and left-sided weakness, and her right eye pressure is high.',
    },
    senior: {
      layers: [['gnaq', 'Somatic mosaic GNAQ mutation', 'Not inherited.'], ['angio', 'Capillary-venous malformations', 'Face (V1), leptomeninges, eye.'], ['isch', 'Venous stasis and cortical ischemia', 'Calcification and atrophy over time.'], ['sx', 'Seizures, hemiparesis, glaucoma', 'Main morbidity.']],
      clues: [['v1', 'V1 distribution stain', 'angio', 'Highest risk location.'], ['mri', 'Leptomeningeal enhancement', 'angio', 'Diagnostic.'], ['hemi', 'Contralateral weakness', 'isch', 'Cortical dysfunction.'], ['glauc', 'Raised IOP', 'sx', 'Glaucoma.'], ['sz', 'Focal motor seizure', 'sx', 'Epilepsy.']],
      wrap: 'Your model predicts that low-dose aspirin and seizure control may protect the brain, and that laser treatment can lighten the stain.',
    },
  },
  ddx: {
    junior: { options: [
      ['sws', 'Sturge-Weber syndrome', 'leading', 'Forehead birthmark, seizure and eye pressure.'],
      ['birthmark', 'Just a birthmark', 'unlikely', 'She has brain and eye findings.'],
      ['hemangioma', 'Strawberry birthmark (hemangioma)', 'possible', 'Those are raised and change size.'],
    ] },
    senior: { options: [
      ['sws', 'Sturge-Weber syndrome', 'leading', 'Classic.'],
      ['pws', 'Isolated port-wine stain', 'unlikely', 'Brain and eye involvement present.'],
      ['phace', 'PHACE syndrome', 'possible', 'Large segmental hemangioma, not a port-wine stain.'],
      ['ktw', 'Klippel-Trenaunay', 'possible', 'Limb overgrowth with vascular stain.'],
    ] },
  },
  labs: { title: 'Imaging and eye tests', both: true, r: [['MRI brain with contrast', 'Abnormal vessels over the right brain surface', '', '—', 'abnormal'], ['Eye pressure (right)', 'High', '', 'normal', 'high']] },
  decision: {
    junior: ['What helps Ivy?', [
      ['Seizure medicine, eye drops or surgery for her eye pressure, laser for the birthmark, and therapy for her left side', 'Exactly. A team approach.', true],
      ['Cover the birthmark with makeup', 'The birthmark is harmless itself; the brain and eye need care.'],
      ['Nothing', 'Her seizures and eye need treatment.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Antiseizure medication, low-dose aspirin per neurology, glaucoma treatment, pulsed-dye laser, developmental and therapy support', 'Correct.', true],
      ['Steroids', 'Not used.'],
      ['Observation only', 'Seizure control may protect development.'],
    ]],
    wrap: 'Ivy’s seizures are controlled, her eye pressure is treated, and laser sessions lighten her birthmark. At 2 she runs with a slight limp and laughs at everything.',
  },
  debrief: {
    science: 'Sturge-Weber happens when a gene changes in some cells early in development. Those cells form the blood vessels of the face, the brain covering and the eye on the same side. Slow blood flow starves nearby brain tissue.',
    pearl: 'A port-wine stain on the forehead or upper eyelid needs eye pressure checks and a neurology evaluation.',
    uncertainty: 'Whether treating before seizures begins improves long-term outcomes is still being studied.',
    human: 'Ivy’s family was told her birthmark was “just cosmetic.” They’re now advocates for early screening.',
    closing: 'Location turned a birthmark into a diagnosis.',
  },
  founder: 'Teaching point: somatic mosaicism; contralateral brain control. Atlas: neurocutaneous comparison table.',
});

export const HYDROCEPHALUS = makeCase({
  code: 'CASE-144', slug: 'hydrocephalus', room: 'brain-nerve-center',
  title: 'A Head Growing Too Fast', summary: 'Baby Nico’s head size has jumped across the growth chart, his soft spot bulges and his eyes drift downward. Fluid is building up in his brain.',
  specialty: 'Pediatric Neurosurgery', system: BN, minutes: [15, 25],
  patient: { name: 'Nico Petrakis', age: '4 months', concern: 'Rapidly growing head and vomiting', interests: [] },
  art: 'a 4-month-old baby boy with a large head and eyes looking downward lying in a neurosurgery clinic, a nurse measuring his head circumference with a tape measure, a head ultrasound image on a monitor, his parents nearby',
  opening: {
    scene: 'At each visit Nico’s head is bigger than expected. It crossed from the 50th to above the 97th percentile in two months. He’s been irritable and vomiting, and his eyes seem to look down.',
    dialogue: 'His head looks so big now, and he cries when we lay him down.',
    narrator: 'A baby’s skull can expand because its seams aren’t fused yet. That hides rising pressure, until the head size tells on it.',
    narratorRole: 'Pediatric neurosurgeon',
    speaker: 'Nico’s father',
  },
  history: {
    min: 3, speaker: 'Nico’s parents',
    q: [
      ['How fast has his head grown?', 'Across two lines in two months.', 'Crossing percentiles is the key sign.'],
      ['Is he vomiting?', 'Yes, most mornings.', 'Raised pressure causes vomiting.'],
      ['Was he born early or did he have bleeding in his brain?', 'He was born at 30 weeks with a brain bleed.', 'Bleeding can block fluid absorption.'],
      ['Is he reaching milestones?', 'He was holding his head up, but now less.', 'Losing skills is worrying.'],
      ['Any fevers?', 'No.', 'Infection can also cause hydrocephalus.'],
    ],
  },
  exam: {
    text: 'The neurosurgeon examines Nico.',
    f: [['Head circumference', 'Above the 97th percentile', 'high'], ['Soft spot (fontanelle)', 'Full and bulging', 'abnormal'], ['Skull seams', 'Widened', 'abnormal'], ['Eyes', 'Looking downward (sunsetting)', 'abnormal'], ['Scalp veins', 'Prominent', 'abnormal']],
    junior: ['Why does a baby’s head grow bigger when fluid builds up?', [
      ['A baby’s skull bones aren’t joined yet, so they spread apart', 'Right. Older kids’ skulls can’t expand.', true],
      ['He’s just a big baby', 'Crossing percentiles isn’t normal.'],
      ['Babies always have big heads', 'Not growing this fast.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Post-hemorrhagic hydrocephalus with signs of raised intracranial pressure (bulging fontanelle, sunsetting, split sutures)', 'Correct.', true],
      ['Benign familial macrocephaly', 'Wouldn’t cause bulging fontanelle and sunsetting.'],
      ['Benign extra-axial fluid', 'Normal development and soft fontanelle.'],
    ]],
  },
  model: {
    junior: {
      layers: [['bleed', 'A brain bleed after an early birth', 'Left scarring.'], ['block', 'Fluid can’t drain normally', 'It builds up.'], ['swell', 'The fluid spaces swell', 'Ventricles enlarge.'], ['pressure', 'Pressure rises and the head grows', 'Vomiting, irritability.']],
      clues: [['prem', 'Born at 30 weeks with a bleed', 'bleed', 'The cause.'], ['head', 'Head crossing percentiles', 'pressure', 'Skull spreading.'], ['fontanelle', 'Bulging soft spot', 'pressure', 'Pressure inside.'], ['sunset', 'Eyes looking down', 'pressure', 'Pressure on the brainstem.'], ['us', 'Big ventricles on ultrasound', 'swell', 'Fluid buildup.']],
      wrap: 'A brain bleed after Nico’s early birth left scarring, so fluid can’t drain. It builds up, the fluid spaces swell, and pressure makes his head grow and causes vomiting.',
    },
    senior: {
      layers: [['ivh', 'Intraventricular hemorrhage of prematurity', 'Germinal matrix.'], ['ob', 'Impaired CSF absorption or flow', 'Arachnoid granulations or aqueduct.'], ['vent', 'Ventriculomegaly', 'CSF accumulation.'], ['icp', 'Raised ICP', 'Macrocephaly, sunsetting, vomiting.']],
      clues: [['ga', '30 weeks with IVH', 'ivh', 'Risk.'], ['ofc', 'OFC above 97th', 'icp', 'Compensatory skull growth.'], ['sun', 'Sunsetting', 'icp', 'Dorsal midbrain pressure.'], ['huss', 'Dilated ventricles on ultrasound', 'vent', 'Confirms.'], ['ofb', 'Fontanelle bulging', 'icp', 'Pressure.']],
      wrap: 'Your model predicts improvement after CSF diversion with a ventriculoperitoneal shunt.',
    },
  },
  ddx: {
    junior: { options: [
      ['hydro', 'Fluid buildup in the brain (hydrocephalus)', 'leading', 'Head growing fast, bulging soft spot, eyes looking down.'],
      ['big', 'A big head that runs in the family', 'possible', 'Grows steadily, no other signs.'],
      ['infection', 'Brain infection', 'possible', 'Usually with fever.'],
    ] },
    senior: { options: [
      ['phh', 'Post-hemorrhagic hydrocephalus', 'leading', 'History and findings.'],
      ['aqs', 'Aqueductal stenosis', 'possible', 'Congenital obstruction.'],
      ['tumor', 'Posterior fossa tumor', 'cantmiss', 'Imaging distinguishes.'],
      ['bfm', 'Benign familial macrocephaly', 'unlikely', 'No ICP signs.'],
    ] },
  },
  labs: { title: 'Imaging', r: [['Head ultrasound', 'Markedly enlarged lateral ventricles', '', '—', 'abnormal']] },
  decision: {
    junior: ['What helps Nico?', [
      ['A shunt: a thin tube that drains extra fluid from his brain to his belly', 'Exactly.', true],
      ['Wait for his head to stop growing', 'Pressure can damage his brain.'],
      ['Medicine alone', 'He needs the fluid drained.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Ventriculoperitoneal shunt (or endoscopic third ventriculostomy in selected cases); teach shunt-failure signs', 'Correct.', true],
      ['Repeated lumbar punctures long term', 'Temporary measure only.'],
      ['Observation', 'Symptomatic hydrocephalus needs treatment.'],
    ]],
    wrap: 'Nico gets a shunt. His fontanelle softens and he smiles again within days. His parents learn the signs of a blocked shunt: vomiting, sleepiness and a bulging soft spot.',
  },
  debrief: {
    science: 'Cerebrospinal fluid is made in the ventricles, flows around the brain and is absorbed into veins. If absorption or flow is blocked, fluid builds up. In babies, the skull bones spread, so the head grows.',
    pearl: 'Measure head circumference at every infant visit. Crossing percentiles upward is a warning sign.',
    uncertainty: 'Shunts can fail or get infected, and children may need several revisions in their lifetime.',
    human: 'Nico’s parents learned to be shunt experts. Family education prevents emergencies.',
    closing: 'A tape measure is a neurologic test.',
  },
  founder: 'Teaching point: CSF production and absorption; head circumference charts. Board review: sunsetting eyes, Parinaud, shunts.',
});

export const MYELOMENINGOCELE = makeCase({
  code: 'CASE-145', slug: 'myelomeningocele', room: 'newborn-nursery',
  title: 'An Opening on the Back', summary: 'Baby Amelia is born with a sac on her lower back. Learn how the spinal cord forms, and why a vitamin before pregnancy prevents most cases.',
  specialty: 'Neonatology', system: 'Newborn', minutes: [20, 30],
  patient: { name: 'Amelia Novak', age: 'Newborn', concern: 'Open spinal defect at birth', interests: [] },
  art: 'a newborn baby girl lying on her tummy in a neonatal warmer with a sterile moist dressing over her lower back, a neurosurgeon and neonatologist examining her legs, her parents watching from nearby, soft delivery room light',
  opening: {
    scene: 'Amelia’s prenatal ultrasound showed a spinal defect. She is born by planned cesarean. A sac sits on her lower back with nerves visible inside. She moves her hips but not her ankles.',
    dialogue: 'Will she be able to walk?',
    narrator: 'The spinal cord starts as a flat plate that rolls into a tube in the first month of pregnancy. If it doesn’t close, the nerves are exposed.',
    narratorRole: 'Neonatologist',
    speaker: 'Amelia’s mother',
  },
  history: {
    min: 3, speaker: 'Amelia’s parents',
    q: [
      ['Did you take folic acid before pregnancy?', 'No, the pregnancy was a surprise.', 'Folic acid before conception prevents most neural tube defects.'],
      ['Any medicines during pregnancy?', 'Valproate for seizures.', 'Valproate increases neural tube defect risk.'],
      ['Any family history?', 'My sister’s baby had spina bifida.', 'Family history raises risk.'],
      ['Was fetal surgery discussed?', 'They said she wasn’t a candidate.', 'Some fetuses can have repair before birth.'],
      ['Did the ultrasound show brain changes?', 'Some fluid in the brain.', 'Chiari II malformation and hydrocephalus are common.'],
    ],
  },
  exam: {
    text: 'The team examines Amelia.',
    f: [['Lower back', 'Open sac with exposed neural tissue', 'abnormal'], ['Legs', 'Moves hips, not knees or ankles', 'abnormal'], ['Head', 'Slightly large, soft fontanelle', 'note'], ['Anus', 'Loose tone', 'abnormal'], ['Feet', 'Clubbed', 'abnormal']],
    junior: ['Why cover the sac with a sterile, moist dressing right away?', [
      ['To protect the exposed nerves from infection and drying', 'Right. The nerves need protection until surgery.', true],
      ['To hide it from the parents', 'Families should see and understand it.'],
      ['It doesn’t matter', 'It’s urgent protection.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Lumbosacral myelomeningocele with lower motor deficits below L3 to L4, neurogenic bowel and likely Chiari II', 'Correct. Closure within 48 hours.', true],
      ['Spina bifida occulta', 'That’s hidden, without a sac or deficits.'],
      ['Sacrococcygeal teratoma', 'A tumor, not a neural tube defect.'],
    ]],
  },
  model: {
    junior: {
      layers: [['plate', 'The spinal cord starts as a flat plate', 'Week 3 to 4 of pregnancy.'], ['close', 'It should roll into a tube', 'Folic acid helps.'], ['open', 'The bottom part stayed open', 'Nerves exposed.'], ['effects', 'Nerves below are damaged', 'Legs, bladder and bowel.']],
      clues: [['folate', 'No folic acid', 'close', 'Higher risk.'], ['valproate', 'Seizure medicine in pregnancy', 'close', 'Interferes with closure.'], ['sac', 'Open sac on the back', 'open', 'The defect.'], ['legs', 'Can’t move her ankles', 'effects', 'Nerves damaged.'], ['anus', 'Loose anal tone', 'effects', 'Bowel nerves affected.']],
      wrap: 'Amelia’s spinal cord started as a flat plate that should have rolled into a tube. Without folic acid and with valproate exposure, the bottom stayed open, damaging nerves to her legs, bladder and bowel.',
    },
    senior: {
      layers: [['ntd', 'Failure of caudal neural tube closure', 'Day 26 to 28 post-conception.'], ['risk', 'Risk factors', 'Folate deficiency, valproate, diabetes, obesity, genetics.'], ['lmn', 'Segmental motor and sensory loss', 'Level determines function.'], ['chiari', 'Chiari II and hydrocephalus', 'Hindbrain herniation.']],
      clues: [['folate', 'No preconception folate', 'risk', 'Major preventable factor.'], ['vpa', 'Valproate exposure', 'risk', 'Teratogen.'], ['level', 'Hip flexion only', 'lmn', 'L2 to L3 function.'], ['afp', 'Elevated maternal AFP earlier', 'ntd', 'Screening marker.'], ['vent', 'Ventriculomegaly', 'chiari', 'Hydrocephalus.']],
      wrap: 'Your model predicts surgical closure, likely shunt for hydrocephalus, neurogenic bladder needing catheterization, and mobility depending on level.',
    },
  },
  ddx: {
    junior: { options: [
      ['mmc', 'Open spinal cord defect (myelomeningocele)', 'leading', 'Open sac with nerves.'],
      ['occulta', 'Hidden spina bifida', 'unlikely', 'No sac, no weakness.'],
      ['tumor', 'A tumor on the tailbone', 'possible', 'A different kind of mass.'],
    ] },
    senior: { options: [
      ['mmc', 'Myelomeningocele', 'leading', 'Open defect with neural elements.'],
      ['mc', 'Meningocele', 'possible', 'Sac without neural tissue; fewer deficits.'],
      ['sct', 'Sacrococcygeal teratoma', 'possible', 'Below the sacrum.'],
      ['lipo', 'Lipomyelomeningocele', 'possible', 'Skin-covered.'],
    ] },
  },
  decision: {
    junior: ['What does Amelia need?', [
      ['Surgery in the first days to close the opening, then a team for her brain fluid, bladder, legs and learning', 'Exactly. Many people with spina bifida lead full lives.', true],
      ['Nothing; it will close', 'It needs surgery.'],
      ['Surgery years later', 'Closure is done within days.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Sterile moist dressing, prone positioning, antibiotics, closure within 48 hours, monitor for hydrocephalus, latex precautions, multidisciplinary spina bifida clinic', 'Correct.', true],
      ['Delay closure for weeks', 'Increases infection risk.'],
      ['Latex gloves are fine', 'High risk of latex allergy.'],
    ]],
    wrap: 'Amelia’s back is closed on day 1. She later gets a shunt. At 5 she uses forearm crutches and a wheelchair for long distances, and is learning to catheterize herself.',
  },
  debrief: {
    science: 'In the fourth week of pregnancy, the neural plate rolls into a tube that becomes the brain and spinal cord. Folic acid supports the rapid cell division needed for closure. That’s why folic acid is needed before most people even know they’re pregnant.',
    pearl: 'Everyone who could become pregnant should take 400 mcg of folic acid daily. Some higher-risk people need 4 mg.',
    uncertainty: 'Fetal surgery improves some outcomes but carries risks for the mother and baby.',
    human: 'Amelia’s parents met other families through a spina bifida association. Community helps as much as medicine.',
    closing: 'A vitamin taken before a pregnancy can change a whole life.',
  },
  founder: 'Teaching point: neural tube embryology and folate. Public health tie-in: food fortification. Pairs with the Junior Unit 1 cell division theme.',
});

export const AUTISM = makeCase({
  code: 'CASE-146', slug: 'autism', room: 'behavioral-health-center',
  title: 'Lining Up the Cars', summary: 'Two-year-old Jun doesn’t point, rarely looks at faces and lines up his toy cars perfectly. Learn how autism is recognized, and why early support helps.',
  specialty: 'Developmental-Behavioral Pediatrics', system: 'Mind & Behavior', minutes: [15, 25],
  patient: { name: 'Jun Park', age: '2 years', concern: 'Not talking yet, not pointing, plays alone', interests: ['Toy cars', 'Spinning wheels'] },
  art: 'a 2-year-old Korean American toddler boy sitting on the floor of a calm developmental clinic lining up toy cars in a perfect row, a developmental pediatrician kneeling nearby with a toy, his parents watching warmly',
  opening: {
    scene: 'Jun says only a few words, doesn’t point to show things and rarely answers to his name. He lines up his cars perfectly and gets very upset when they’re moved. He loves spinning wheels and flaps his hands when excited.',
    dialogue: 'He’s so smart with puzzles, but he doesn’t seem to notice us calling him.',
    narrator: 'Autism is a difference in how the brain develops social communication and behavior. Early support makes a real difference.',
    narratorRole: 'Developmental pediatrician',
    speaker: 'Jun’s father',
  },
  history: {
    min: 3, speaker: 'Jun’s parents',
    q: [
      ['Does he point to show you things?', 'No, he pulls my hand to what he wants.', 'Lack of pointing to share interest is an early sign.'],
      ['Does he answer to his name?', 'Rarely.', 'Inconsistent response to name is common.'],
      ['Did he ever have words and lose them?', 'He said “ball” at 15 months, then stopped.', 'Regression occurs in some children with autism.'],
      ['How does he react to changes or sounds?', 'He covers his ears with the vacuum and melts down if routines change.', 'Sensory differences and need for sameness.'],
      ['Has his hearing been tested?', 'Not since birth.', 'Always check hearing in a child with speech delay.'],
    ],
  },
  exam: {
    text: 'The developmental pediatrician plays with Jun and watches.',
    f: [['Eye contact', 'Brief', 'note'], ['Joint attention', 'Doesn’t follow a point to a toy', 'abnormal'], ['Play', 'Lines up cars, spins wheels', 'note'], ['Words', 'About 3 words', 'low'], ['Motor skills and puzzles', 'Strong', 'normal'], ['Screening tool (M-CHAT)', 'High risk', 'abnormal']],
    junior: ['What should be checked first in any child with delayed speech?', [
      ['Hearing', 'Right. A child who can’t hear well can’t learn to talk.', true],
      ['Eyesight only', 'Hearing is key for speech.'],
      ['Nothing; wait until age 4', 'Waiting loses precious time.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Autism spectrum disorder is likely: deficits in social communication plus restricted, repetitive behaviors and sensory differences', 'Correct. Hearing test and comprehensive evaluation; start services now.', true],
      ['Isolated speech delay', 'Social and repetitive features suggest autism.'],
      ['Hearing loss only', 'Must be tested, but doesn’t explain repetitive play.'],
    ]],
  },
  model: {
    junior: {
      layers: [['brain', 'The brain develops differently', 'Influenced mostly by genes.'], ['social', 'Social communication is different', 'Pointing, eye contact, words.'], ['repeat', 'Strong interests and routines', 'Lining up, spinning.'], ['sense', 'Senses can feel stronger', 'Loud sounds hurt.']],
      clues: [['point', 'Doesn’t point', 'social', 'Sharing attention.'], ['name', 'Rarely answers to name', 'social', 'Social attention.'], ['cars', 'Lines up cars', 'repeat', 'Repetitive play.'], ['vacuum', 'Covers ears for the vacuum', 'sense', 'Sensory sensitivity.'], ['puzzle', 'Great at puzzles', 'brain', 'Different, not less.']],
      wrap: 'Jun’s brain develops differently, mostly because of genes. Social communication like pointing works differently, he has strong routines and interests, and loud sounds feel overwhelming.',
    },
    senior: {
      layers: [['gen', 'Strong genetic contribution', 'Polygenic plus some single-gene causes.'], ['neuro', 'Atypical neural connectivity', 'Social brain networks.'], ['sc', 'Social communication differences', 'DSM criterion A.'], ['rrb', 'Restricted and repetitive behaviors', 'DSM criterion B, including sensory.']],
      clues: [['ja', 'Lacks joint attention', 'sc', 'Early sign.'], ['reg', 'Lost a word', 'neuro', 'Regression in some.'], ['line', 'Lining up objects', 'rrb', 'Repetitive play.'], ['sens', 'Hyperacusis', 'rrb', 'Sensory.'], ['mchat', 'Positive M-CHAT', 'sc', 'Screen.']],
      wrap: 'Your model predicts a normal hearing test, a confirmed autism diagnosis on structured evaluation and better outcomes with early intensive intervention.',
    },
  },
  ddx: {
    junior: { options: [
      ['asd', 'Autism', 'leading', 'Social differences plus repetitive play.'],
      ['hearing', 'Hearing loss', 'cantmiss', 'Always test hearing.'],
      ['speech', 'Speech delay only', 'possible', 'Usually without repetitive play.'],
      ['shy', 'Just shy', 'unlikely', 'Shy children still point and share.'],
    ] },
    senior: { options: [
      ['asd', 'Autism spectrum disorder', 'leading', 'Meets criteria.'],
      ['hl', 'Hearing loss', 'cantmiss', 'Audiology.'],
      ['gdd', 'Global developmental delay', 'possible', 'Delays across all areas.'],
      ['fxs', 'Fragile X syndrome', 'possible', 'Genetic testing recommended in autism.'],
      ['rett', 'Rett syndrome', 'possible', 'Girls with regression and hand-wringing.'],
    ] },
  },
  labs: { r: [['Hearing test', 'Normal', '', 'normal', 'normal'], ['Chromosomal microarray and fragile X', 'Normal', '', 'normal', 'normal']] },
  decision: {
    junior: ['What helps Jun most?', [
      ['Starting speech and behavior therapy now, building on his strengths and interests', 'Exactly. Early support helps children thrive.', true],
      ['Waiting until he talks', 'Waiting loses time.'],
      ['Trying to stop his favorite play', 'His interests are a bridge to learning.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Early intervention with evidence-based behavioral and developmental therapy, speech therapy, family coaching, genetic testing, school planning', 'Correct.', true],
      ['Special diets as main treatment', 'Not supported by evidence.'],
      ['Medicine first', 'Medicines treat specific symptoms, not autism itself.'],
    ]],
    wrap: 'Jun starts therapy at 26 months. At 4 he speaks in sentences, tells everyone about car engines and has a best friend at preschool.',
  },
  debrief: {
    science: 'Autism is a neurodevelopmental difference with strong genetic roots. Vaccines do not cause autism; this has been studied in millions of children. Early support takes advantage of the brain’s plasticity in the first years.',
    pearl: 'Red flags by age 2: no pointing to share interest, not responding to name, no two-word phrases, or losing skills. Screen and test hearing.',
    uncertainty: 'Autism looks very different from person to person. Many autistic people see it as part of their identity, not a disease.',
    human: 'Jun’s parents worried about labels. A diagnosis opened doors to help.',
    closing: 'Different minds make the world richer.',
  },
  founder: 'Teaching point: developmental milestones and early signs; strength-based framing; vaccines myth addressed with evidence. Invite an autistic self-advocate as a guest speaker.',
});

export const SPEECH_DELAY = makeCase({
  code: 'CASE-147', slug: 'speech-delay', room: 'childrens-clinic',
  title: 'Only a Few Words', summary: 'Rosalind is 2 and says only three words. She’s social, points and plays pretend. The answer is in her ears.',
  specialty: 'General Pediatrics', system: 'Eyes, Ears, Nose & Throat', minutes: [15, 20],
  patient: { name: 'Rosalind Okeke', age: '2 years', concern: 'Few words for her age', interests: ['Dolls', 'Bubbles'] },
  art: 'a 2-year-old Nigerian American girl with puffs pointing excitedly at a picture book in a pediatric clinic, her grandmother smiling, an audiologist preparing small earphones and a tympanometer on the counter',
  opening: {
    scene: 'Rosalind is cheerful, points to everything and feeds her doll pretend food. But she says only three words. She’s had many ear infections and often says “huh?”',
    dialogue: 'She understands what she wants to, but she doesn’t talk much.',
    narrator: 'Before any child can learn to talk, they need to hear clearly.',
    narratorRole: 'Pediatrician',
    speaker: 'Rosalind’s grandmother',
  },
  history: {
    min: 3, speaker: 'Rosalind’s grandmother',
    q: [
      ['How many ear infections has she had?', 'Six this year.', 'Fluid can stay behind the eardrum between infections.'],
      ['Does she point and play pretend?', 'All the time.', 'Normal social communication.'],
      ['Does she follow simple directions?', 'Sometimes, if I face her.', 'May be relying on visual cues.'],
      ['Has she lost any words?', 'No.', 'No regression.'],
      ['Does anyone in the family have hearing loss?', 'No.', 'Less likely genetic.'],
    ],
  },
  exam: {
    text: 'The pediatrician examines Rosalind and sends her to audiology.',
    f: [['Eardrums', 'Dull, with fluid behind both', 'abnormal'], ['Social play', 'Engaged, points, pretend play', 'normal'], ['Words', '3 words', 'low'], ['Tympanometry', 'Flat on both sides', 'abnormal'], ['Hearing test', 'Mild to moderate hearing loss in both ears', 'abnormal']],
    junior: ['Why is her pretend play and pointing reassuring?', [
      ['It shows her social and thinking skills are on track; the problem is likely hearing', 'Right.', true],
      ['It means she doesn’t need help', 'She still needs help with hearing and speech.'],
      ['It doesn’t matter', 'It helps narrow the cause.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Expressive language delay from conductive hearing loss due to chronic bilateral middle ear effusion', 'Correct. Social communication is intact.', true],
      ['Autism', 'Joint attention and pretend play are intact.'],
      ['Global developmental delay', 'Other areas are normal.'],
    ]],
  },
  model: {
    junior: {
      layers: [['infect', 'Many ear infections', 'Fluid stays behind the eardrum.'], ['muffle', 'Sounds are muffled', 'Like hearing underwater.'], ['learn', 'Hard to learn words', 'She misses sounds.'], ['fix', 'Clear the fluid, improve hearing', 'Words follow.']],
      clues: [['six', 'Six ear infections', 'infect', 'Repeated fluid.'], ['fluid', 'Fluid behind eardrums', 'muffle', 'Blocks sound.'], ['huh', 'Says “huh?” a lot', 'muffle', 'Can’t hear well.'], ['words', 'Only 3 words', 'learn', 'Speech delay.'], ['pretend', 'Pretend play', 'fix', 'Thinking skills are strong.']],
      wrap: 'Rosalind’s many ear infections left fluid behind her eardrums, muffling sounds like being underwater. It’s hard to learn words she can’t hear clearly.',
    },
    senior: {
      layers: [['ome', 'Chronic otitis media with effusion', 'Eustachian tube dysfunction.'], ['chl', 'Conductive hearing loss', 'Reduced eardrum movement.'], ['lang', 'Expressive language delay', 'Critical period for language.'], ['tubes', 'Ventilation tubes', 'Restore hearing.']],
      clues: [['tymp', 'Flat tympanograms', 'ome', 'Effusion.'], ['aud', '25 to 40 dB loss', 'chl', 'Conductive.'], ['expr', '3 words at 2 years', 'lang', 'Delay.'], ['social', 'Intact joint attention', 'lang', 'Isolated language delay.']],
      wrap: 'Your model predicts normal hearing after ear tubes and a burst of new words within months, helped by speech therapy.',
    },
  },
  ddx: {
    junior: { options: [
      ['hearing', 'Hearing loss from ear fluid', 'leading', 'Many ear infections, fluid, says “huh?”'],
      ['autism', 'Autism', 'possible', 'Her pointing and pretend play make it less likely.'],
      ['late', 'Late talker', 'possible', 'But her hearing test is abnormal.'],
    ] },
    senior: { options: [
      ['chl', 'Conductive hearing loss from OME', 'leading', 'Audiology confirms.'],
      ['snhl', 'Sensorineural hearing loss', 'possible', 'Normal tympanometry, permanent.'],
      ['asd', 'Autism', 'unlikely', 'Social skills intact.'],
      ['gdd', 'Global delay', 'unlikely', 'Other domains normal.'],
    ] },
  },
  decision: {
    junior: ['What will help Rosalind talk?', [
      ['Ear tubes to drain the fluid and speech therapy', 'Exactly.', true],
      ['Wait until she starts school', 'Waiting costs language time.'],
      ['Antibiotics forever', 'Not the answer.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Tympanostomy tubes for chronic bilateral effusion with hearing loss and speech delay; speech therapy; repeat audiology', 'Correct.', true],
      ['Steroids or decongestants', 'Not effective for OME.'],
      ['Watchful waiting another year', 'Not with documented hearing loss and language delay.'],
    ]],
    wrap: 'After ear tubes, Rosalind turns to every sound. Three months later she has 50 words and sings “Twinkle, Twinkle” to her doll.',
  },
  debrief: {
    science: 'Sound travels through the ear canal, vibrates the eardrum and tiny bones, and reaches the inner ear. Fluid behind the eardrum dampens the vibration, like a drum with water in it.',
    pearl: 'Every child with a speech delay needs a formal hearing test, no matter how well they seem to hear.',
    uncertainty: 'Many ear effusions clear on their own. Doctors balance waiting against language time lost.',
    human: 'Rosalind’s grandmother noticed she watched lips closely. Caregivers’ observations are valuable.',
    closing: 'To speak, first hear.',
  },
  founder: 'Teaching point: middle ear mechanics; hearing and language development. Pairs with Zuri (newborn hearing, CASE-069) and Jalen (otitis, CASE-065).',
});
