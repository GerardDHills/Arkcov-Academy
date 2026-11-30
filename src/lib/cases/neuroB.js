import { makeCase } from './kit';

// Brain and nerves, part B: movement, weakness and headache. Values are illustrative teaching values.

const BN = 'Brain & Nerves';

export const CP_TODDLER = makeCase({
  code: 'CASE-128', slug: 'cp-toddler', room: 'brain-nerve-center',
  title: 'Walking on Tiptoes', summary: 'Born at 28 weeks, Javier walks on his toes with stiff legs at age 2. Learn how an early brain injury shapes movement, and how therapy helps.',
  specialty: 'Pediatric Neurology', system: BN, minutes: [15, 25],
  patient: { name: 'Javier Morales', age: '2 years', concern: 'Stiff legs and toe walking', interests: ['Music', 'Blocks'] },
  art: 'a 2-year-old Latino toddler boy wearing small leg braces practicing walking between parallel bars in a bright therapy gym, a physical therapist kneeling to guide his knees, his mother cheering, colorful mats',
  opening: {
    scene: 'Javier was born at 28 weeks and spent two months in the NICU. He sat late, began walking at 22 months, and walks on his tiptoes with stiff legs that cross like scissors. His arms and talking are near normal.',
    dialogue: 'His legs seem so tight. Will he always walk like this?',
    narrator: 'Cerebral palsy is a movement disorder from an early, non-progressive brain injury. The injury doesn’t worsen, but the body keeps growing around it.',
    narratorRole: 'Pediatric neurologist',
    speaker: 'Javier’s mother',
  },
  history: {
    min: 3, speaker: 'Javier’s mother',
    q: [
      ['Were there problems in the NICU?', 'Bleeding in his brain and a lung problem.', 'Prematurity and brain bleeding injure the white matter near the ventricles.'],
      ['Has he ever lost skills?', 'No, he keeps learning slowly.', 'CP is non-progressive; loss of skills suggests another diagnosis.'],
      ['How are his arms and hands?', 'Mostly fine, a bit clumsy.', 'Legs more than arms fits spastic diplegia.'],
      ['How is his talking and understanding?', 'He says about 30 words.', 'Cognition varies widely in CP.'],
      ['Any seizures?', 'No.', 'Epilepsy is more common in CP.'],
    ],
  },
  exam: {
    text: 'The neurologist examines Javier.',
    f: [['Leg tone', 'Increased, catches when moved quickly', 'abnormal'], ['Reflexes in legs', 'Brisk, with extra beats at the ankle (clonus)', 'abnormal'], ['Toes', 'Point up when the sole is stroked (Babinski)', 'abnormal'], ['Gait', 'Toe walking, legs crossing (scissoring)', 'abnormal'], ['Arms', 'Mildly increased tone', 'note']],
    junior: ['Why are his legs stiff?', [
      ['The brain area that calms leg muscles was injured, so the muscles tighten too easily', 'Right. The “brakes” on the muscles are weak.', true],
      ['His muscles are too strong', 'Tightness isn’t strength.'],
      ['He doesn’t stretch enough', 'Stretching helps, but the cause is in the brain.'],
    ]],
    senior: ['How do you interpret the exam?', [
      ['Spastic diplegic cerebral palsy from periventricular leukomalacia of prematurity: upper motor neuron signs, legs more than arms', 'Correct. Leg fibers run closest to the ventricles.', true],
      ['Spinal muscular atrophy', 'Lower motor neuron disease: floppy with absent reflexes.'],
      ['Muscular dystrophy', 'Progressive weakness with low reflexes, not spasticity.'],
    ]],
  },
  model: {
    junior: {
      layers: [['early', 'Born very early', 'The brain was still fragile.'], ['injury', 'Injury near the fluid spaces of the brain', 'Where leg-control wiring runs.'], ['signal', 'Signals to calm the leg muscles are weak', 'Muscles tighten too easily.'], ['walk', 'Toe walking and scissoring', 'Tight calf and inner thigh muscles.']],
      clues: [['28', 'Born at 28 weeks', 'early', 'High risk.'], ['bleed', 'Brain bleed in the NICU', 'injury', 'Damaged nearby wiring.'], ['tone', 'Stiff legs', 'signal', 'Muscles not calmed.'], ['babinski', 'Toes point up', 'signal', 'A sign of upper motor neuron injury.'], ['toes', 'Walks on tiptoes', 'walk', 'Tight calves.']],
      wrap: 'Javier was born very early and had a brain injury near the fluid spaces where leg-control wiring runs. His leg muscles don’t get “calm down” signals, so they tighten and he walks on his toes.',
    },
    senior: {
      layers: [['prem', 'Prematurity with vulnerable white matter', '24 to 32 weeks.'], ['pvl', 'Periventricular leukomalacia', 'Corticospinal fibers to the legs pass medially.'], ['umn', 'Upper motor neuron syndrome', 'Spasticity, hyperreflexia, Babinski.'], ['msk', 'Secondary musculoskeletal changes', 'Contractures, hip displacement over time.']],
      clues: [['ga', '28 weeks', 'prem', 'Risk.'], ['mri', 'Periventricular white matter loss on MRI', 'pvl', 'Structural correlate.'], ['clonus', 'Clonus and brisk reflexes', 'umn', 'UMN signs.'], ['diplegia', 'Legs more than arms', 'pvl', 'Topography.'], ['equinus', 'Toe walking', 'msk', 'Tight gastrocnemius.']],
      wrap: 'Your model predicts a static course with improving function through therapy, and a need to monitor hips and contractures as he grows.',
    },
  },
  ddx: {
    junior: { options: [
      ['cp', 'Cerebral palsy', 'leading', 'Born early, brain injury, stiff legs, not getting worse.'],
      ['habit', 'Habit toe walking', 'possible', 'Common, but with normal reflexes.'],
      ['muscle', 'Muscle disease', 'possible', 'Weakness that gets worse over time.'],
      ['spine', 'Spinal cord problem', 'cantmiss', 'Can cause stiff legs; MRI helps.'],
    ] },
    senior: { options: [
      ['cp', 'Spastic diplegic cerebral palsy', 'leading', 'Classic history and exam.'],
      ['hsp', 'Hereditary spastic paraplegia', 'possible', 'Progressive, family history.'],
      ['tethered', 'Tethered cord or spinal lesion', 'cantmiss', 'Bladder symptoms, back skin findings.'],
      ['dmd', 'Duchenne muscular dystrophy', 'possible', 'Toe walking but weak with low reflexes.'],
      ['metab', 'Neurometabolic disorder', 'possible', 'Regression would suggest this.'],
    ] },
  },
  labs: { title: 'Imaging', r: [['Brain MRI', 'Thin white matter around the lateral ventricles (periventricular leukomalacia)', '', '—', 'abnormal']] },
  decision: {
    junior: ['What helps Javier move better?', [
      ['Physical therapy, leg braces and sometimes medicine or shots to relax tight muscles', 'Exactly. CP care is a team sport.', true],
      ['Nothing; it will get worse', 'The brain injury doesn’t get worse, and therapy helps a lot.'],
      ['Surgery on his brain', 'Not how CP is treated.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Physical and occupational therapy, ankle-foot orthoses, botulinum toxin for focal spasticity, hip surveillance, speech therapy as needed', 'Correct.', true],
      ['Bed rest to protect the legs', 'Activity is essential.'],
      ['Repeat MRI every year', 'Not needed for a static injury.'],
    ]],
    wrap: 'With braces, therapy and botulinum toxin to his calves, Javier walks flat-footed with a walker by age 3. He drums along to every song in music class.',
  },
  debrief: {
    science: 'Motor signals travel from the brain down the spinal cord. Some brain areas also send “calm down” signals that keep muscles from overreacting. When those pathways are injured early in life, muscles become stiff (spastic). The injury doesn’t progress, but growth can make muscles tighter over time.',
    pearl: 'Upper motor neuron signs: stiff tone, brisk reflexes, Babinski sign. Lower motor neuron signs: floppy tone, weak or absent reflexes, muscle wasting.',
    uncertainty: 'Every child with CP is different. Predicting walking ability early is hard.',
    human: 'Javier’s mother cried at diagnosis, then celebrated every step. Therapists who cheer for small wins change families.',
    closing: 'A diagnosis names a challenge. Teams help children meet it.',
  },
  founder: 'Teaching point: upper vs lower motor neuron signs (big comparison table opportunity), periventricular anatomy. Invite a physical therapist.',
});

export const GBS_TEEN = makeCase({
  code: 'CASE-129', slug: 'gbs-teen', room: 'emergency-department', emergency: true,
  title: 'Weakness Climbing Up', summary: 'Two weeks after a stomach bug, Brandon’s feet felt tingly. Now his legs are weak and it’s climbing toward his chest. Watch his breathing closely.',
  specialty: 'Pediatric Neurology', system: BN, minutes: [20, 30],
  patient: { name: 'Brandon Kowalski', age: 14, concern: 'Leg weakness that keeps getting worse', interests: ['Hockey', 'Fishing'] },
  art: 'a 14-year-old white teenage boy sitting in an emergency room bed unable to lift his legs, a neurologist tapping his knee with a reflex hammer and getting no response, a respiratory therapist with a small breathing meter, his father anxious nearby',
  opening: {
    scene: 'Brandon had diarrhea after a family barbecue two weeks ago. Four days ago his feet tingled. Then climbing stairs got hard. Today he couldn’t stand up from the toilet.',
    dialogue: 'My legs feel like they’re made of sand. It’s moving up.',
    narrator: 'Weakness that climbs from the feet upward after an infection is a neurologic emergency, because it can reach the breathing muscles.',
    narratorRole: 'Pediatric neurologist',
  },
  history: {
    min: 3,
    q: [
      ['Were you sick in the last month?', 'Bad diarrhea after a barbecue.', 'Campylobacter infection is a classic trigger.'],
      ['Where did it start?', 'Tingling in my feet, then weak legs.', 'Ascending pattern.'],
      ['Any trouble breathing or swallowing?', 'It’s a little hard to take a deep breath.', 'Respiratory muscle involvement is the main danger.'],
      ['Any trouble peeing or back pain?', 'My back aches a bit; peeing is fine.', 'Back pain is common in GBS; bladder problems suggest a spinal cord cause.'],
      ['Any tick bites?', 'Not that I know of.', 'Tick paralysis can mimic GBS.'],
    ],
  },
  exam: {
    text: 'The neurologist examines Brandon.',
    f: [['Leg strength', 'Can’t lift legs against gravity', 'abnormal'], ['Arm strength', 'Mildly weak', 'abnormal'], ['Reflexes', 'Absent at knees and ankles', 'abnormal'], ['Sensation', 'Mildly reduced in the feet', 'note'], ['Breathing test (forced vital capacity)', '24 mL/kg, falling', 'low'], ['Scalp and hair', 'No tick', 'normal']],
    junior: ['Which finding is most dangerous?', [
      ['His breathing strength is dropping', 'Right. If the breathing muscles weaken, he could need a ventilator.', true],
      ['His tingly feet', 'Uncomfortable, but not dangerous.'],
      ['His back ache', 'Common in this condition.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Guillain-Barré syndrome: ascending symmetric weakness with areflexia after Campylobacter, with declining vital capacity', 'Correct. Admit to ICU-level monitoring.', true],
      ['Transverse myelitis', 'Would show a sensory level and bladder dysfunction with early hyperreflexia later.'],
      ['Myasthenia gravis', 'Fatigable weakness with normal reflexes.'],
    ]],
  },
  model: {
    junior: {
      layers: [['infect', 'A stomach infection', 'Campylobacter bacteria.'], ['confuse', 'The immune system gets confused', 'Antibodies attack nerve coatings.'], ['coat', 'Nerve coatings (myelin) are damaged', 'Signals slow down.'], ['weak', 'Weakness climbs upward', 'Longest nerves first.']],
      clues: [['bbq', 'Diarrhea after a barbecue', 'infect', 'The trigger.'], ['tingle', 'Tingly feet first', 'coat', 'Longest nerves affected first.'], ['noreflex', 'No reflexes', 'coat', 'Slow signals.'], ['climb', 'Weakness moving up', 'weak', 'Ascending.'], ['breath', 'Harder to breathe deeply', 'weak', 'Reaching the chest muscles.']],
      wrap: 'After a stomach infection, Brandon’s immune system mistakenly attacked his nerve coatings. Signals slowed, starting in his longest nerves, so weakness climbs from his feet toward his breathing muscles.',
    },
    senior: {
      layers: [['trigger', 'Antecedent infection', 'Campylobacter jejuni, CMV, EBV, others.'], ['mimicry', 'Molecular mimicry', 'Antibodies against ganglioside-like antigens.'], ['demyel', 'Peripheral demyelination (AIDP)', 'Conduction slowing and block.'], ['resp', 'Neuromuscular respiratory failure', 'Diaphragm and intercostals.'], ['auto', 'Autonomic instability', 'Arrhythmias and blood pressure swings.']],
      clues: [['campy', 'Prior bloody diarrhea', 'trigger', 'Classic.'], ['csf', 'High CSF protein, normal cells', 'demyel', 'Albuminocytologic dissociation.'], ['areflexia', 'Areflexia', 'demyel', 'Peripheral nerve disease.'], ['fvc', 'FVC 24 mL/kg', 'resp', 'Approaching intubation threshold.'], ['hr', 'Heart rate swings', 'auto', 'Dysautonomia.']],
      wrap: 'Your model predicts high CSF protein with normal cell count, slowed nerve conduction, and stabilization with IVIG.',
    },
  },
  ddx: {
    junior: { options: [
      ['gbs', 'Guillain-Barré syndrome', 'leading', 'Weakness climbing up after an infection, no reflexes.'],
      ['spine', 'Spinal cord problem', 'cantmiss', 'Would usually affect peeing and cause a numb level.'],
      ['tick', 'Tick paralysis', 'cantmiss', 'A hidden tick can cause the same weakness. Always check the scalp.'],
      ['tired', 'Muscle tiredness', 'unlikely', 'Doesn’t remove reflexes.'],
    ] },
    senior: { options: [
      ['gbs', 'Guillain-Barré syndrome (AIDP)', 'leading', 'Classic.'],
      ['tm', 'Transverse myelitis', 'cantmiss', 'Sensory level, bladder involvement.'],
      ['tick', 'Tick paralysis', 'cantmiss', 'Rapid recovery after tick removal.'],
      ['botulism', 'Botulism', 'possible', 'Descending paralysis with cranial nerve signs first.'],
      ['mg', 'Myasthenia gravis', 'possible', 'Normal reflexes, fatigability.'],
    ] },
  },
  labs: { r: [
    ['CSF protein', '180', 'mg/dL', '15–45', 'high'],
    ['CSF white cells', '2', '/µL', 'under 5', 'normal'],
    ['Nerve conduction study', 'Slowed conduction, conduction block', '', '—', 'abnormal'],
    ['Stool culture (earlier)', 'Campylobacter jejuni', '', '—', 'abnormal'],
    ['Spine MRI', 'No cord lesion; nerve roots enhance', '', '—', 'abnormal'],
  ] },
  decision: {
    junior: ['What does Brandon need?', [
      ['Close watching of his breathing in the ICU and a medicine (IVIG) to calm the immune attack', 'Exactly. Most kids recover, sometimes over months.', true],
      ['Rest at home', 'His breathing could fail.'],
      ['Antibiotics', 'The infection is already over; the immune response is the problem.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['ICU monitoring of FVC and autonomic function, IVIG (or plasmapheresis), intubation if FVC under 20 mL/kg or rapid decline, DVT prevention, rehab', 'Correct.', true],
      ['High-dose steroids', 'Not effective in GBS.'],
      ['Discharge when stable', 'Weakness can progress for up to 4 weeks.'],
    ]],
    wrap: 'Brandon receives IVIG. His breathing stabilizes without a ventilator. After six weeks of rehab he walks out of the hospital, and by summer he’s fishing with his dad.',
  },
  debrief: {
    science: 'Myelin is the insulation on nerves that makes signals travel fast. In Guillain-Barré syndrome, antibodies made against an infection cross-react with nerve parts and strip the insulation. The longest nerves, to the feet, show it first.',
    pearl: 'Ascending weakness + absent reflexes + recent infection = think GBS. Measure breathing strength often.',
    uncertainty: 'Recovery can take months, and some people have lasting weakness. Predicting who will is still imperfect.',
    human: 'Brandon was scared he’d never skate again. Physical therapists became his coaches.',
    closing: 'Healers watch for the danger that hasn’t happened yet.',
  },
  founder: 'Teaching point: myelin and conduction; ascending vs descending paralysis (contrast with botulism). Board review: albuminocytologic dissociation, respiratory risk, IVIG.',
});

export const INFANT_BOTULISM = makeCase({
  code: 'CASE-130', slug: 'infant-botulism', room: 'emergency-department', emergency: true,
  title: 'The Floppy Baby', summary: 'Four-month-old Willow is constipated, feeds weakly and has a soft cry. Now her eyelids droop. A toxin from the soil is blocking her nerves.',
  specialty: 'Pediatric Neurology', system: BN, minutes: [20, 30],
  patient: { name: 'Willow Grant', age: '4 months', concern: 'Weak cry, poor feeding and floppiness', interests: [] },
  art: 'a floppy 4-month-old baby girl with droopy eyelids lying on an emergency room bed, her head lagging as a doctor gently lifts her arms, her mother holding a pacifier, construction work visible through the window outside',
  opening: {
    scene: 'Willow hasn’t pooped in five days, she tires out halfway through feeds and her cry has become faint. Today she seems floppy and her eyelids droop. The family lives next to a construction site where soil has been dug up for months.',
    dialogue: 'She used to hold her head up. Now she flops like a rag doll.',
    narrator: 'A baby who becomes floppy from the top down, starting with the eyes and mouth, may have botulism.',
    narratorRole: 'Pediatric neurologist',
    speaker: 'Willow’s mother',
  },
  history: {
    min: 3, speaker: 'Willow’s mother',
    q: [
      ['When did the constipation start?', 'Five days ago.', 'Constipation is often the first sign of infant botulism.'],
      ['Has she had honey?', 'No, never.', 'Honey is a known source; dust and soil are more common.'],
      ['Is there construction or soil nearby?', 'Next door, for months.', 'Spores in disturbed soil can be inhaled or swallowed.'],
      ['Does she still move her arms and legs?', 'Less and less.', 'Descending weakness.'],
      ['Any fever?', 'No.', 'Botulism is a toxin, not an infection with fever.'],
    ],
  },
  exam: {
    text: 'The team examines Willow.',
    f: [['Eyelids', 'Drooping (ptosis)', 'abnormal'], ['Pupils', 'Large, sluggish to light', 'abnormal'], ['Suck and gag', 'Weak', 'abnormal'], ['Head control', 'Poor head lag', 'abnormal'], ['Reflexes', 'Decreased', 'note'], ['Temperature', '36.9 °C', 'normal']],
    junior: ['Why does weakness starting in the face and eyes matter?', [
      ['It spreads downward, so her breathing muscles may be next', 'Right. That’s why she needs close watching.', true],
      ['It means she’s sleepy', 'She’s weak, not just sleepy.'],
      ['It’s normal for babies', 'Drooping eyelids are not normal.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Infant botulism: descending symmetric paralysis with cranial nerve findings, constipation, afebrile, soil exposure', 'Correct. Give botulism immune globulin without waiting for confirmation.', true],
      ['Sepsis', 'Afebrile with focal cranial nerve findings.'],
      ['Spinal muscular atrophy', 'SMA spares the eyes and face.'],
    ]],
  },
  model: {
    junior: {
      layers: [['spores', 'Spores from soil reached her gut', 'Babies’ guts let them grow.'], ['toxin', 'The bacteria make a toxin', 'One of the strongest toxins known.'], ['block', 'The toxin blocks nerve messages to muscles', 'Muscles can’t get the “move” signal.'], ['floppy', 'Weakness spreads from top to bottom', 'Eyes, mouth, then body.']],
      clues: [['dig', 'Construction site next door', 'spores', 'Spores in soil.'], ['poop', 'No poop for 5 days', 'block', 'Gut muscles affected first.'], ['eyes', 'Droopy eyelids', 'floppy', 'Top-down weakness.'], ['suck', 'Weak suck and cry', 'floppy', 'Face and throat muscles.'], ['nofever', 'No fever', 'toxin', 'A toxin, not an infection response.']],
      wrap: 'Soil spores grew in Willow’s gut and made a toxin that blocks nerve messages to muscles. Weakness spread from her eyes and mouth downward.',
    },
    senior: {
      layers: [['col', 'Intestinal colonization by C. botulinum', 'Immature infant microbiome.'], ['bont', 'In vivo toxin production', 'Botulinum neurotoxin.'], ['snare', 'Cleavage of SNARE proteins', 'Blocks acetylcholine release.'], ['nmj', 'Presynaptic neuromuscular blockade', 'Descending flaccid paralysis.'], ['auto', 'Autonomic involvement', 'Constipation, dilated pupils.']],
      clues: [['soil', 'Disturbed soil exposure', 'col', 'Source of spores.'], ['stool', 'Toxin in stool', 'bont', 'Diagnostic.'], ['ptosis', 'Ptosis, weak suck', 'nmj', 'Cranial nerves first.'], ['mydr', 'Sluggish dilated pupils', 'auto', 'Cholinergic blockade.'], ['emg', 'Incremental response on repetitive stimulation', 'snare', 'Presynaptic defect.']],
      wrap: 'Your model predicts toxin in the stool and recovery over weeks as nerve terminals regrow, faster with BabyBIG.',
    },
  },
  ddx: {
    junior: { options: [
      ['bot', 'Infant botulism', 'leading', 'Constipation, droopy eyes, top-down weakness.'],
      ['infection', 'Serious infection', 'cantmiss', 'Babies can be floppy from sepsis; she has no fever.'],
      ['sma', 'Spinal muscular atrophy', 'possible', 'Floppy, but face and eyes are spared.'],
      ['dehyd', 'Dehydration', 'possible', 'Can make babies weak, but not with droopy eyes.'],
    ] },
    senior: { options: [
      ['ib', 'Infant botulism', 'leading', 'Classic.'],
      ['sepsis', 'Sepsis or meningitis', 'cantmiss', 'Cultures if febrile or toxic.'],
      ['sma', 'SMA type 1', 'possible', 'Tongue fasciculations, spared extraocular muscles.'],
      ['mg', 'Congenital myasthenic syndrome', 'possible', 'Fatigable weakness from birth.'],
      ['metab', 'Metabolic disorder', 'possible', 'Check glucose, ammonia.'],
    ] },
  },
  labs: { r: [
    ['Stool botulinum toxin', 'Positive (type A)', '', 'negative', 'abnormal'],
    ['Glucose', '88', 'mg/dL', '70–140', 'normal'],
    ['CSF', 'Normal', '', 'normal', 'normal'],
    ['EMG', 'Incremental response at high-rate stimulation', '', '—', 'abnormal'],
  ] },
  decision: {
    junior: ['What helps Willow?', [
      ['An antitoxin made for babies, plus ICU support with breathing and feeding until her nerves recover', 'Exactly. Babies with botulism usually recover completely.', true],
      ['Antibiotics', 'Antibiotics don’t help and can release more toxin.'],
      ['Wait at home', 'Her breathing could fail.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Botulism immune globulin (BabyBIG) as early as possible, ICU monitoring, nasogastric feeds, ventilation if needed; avoid aminoglycosides', 'Correct. Aminoglycosides worsen neuromuscular blockade.', true],
      ['Gentamicin', 'Worsens blockade.'],
      ['Steroids', 'Not helpful.'],
    ]],
    wrap: 'Willow receives BabyBIG and is fed through a tube for two weeks. Her cry gets louder each day. At 6 months she’s rolling over and laughing.',
  },
  debrief: {
    science: 'Nerves tell muscles to move by releasing acetylcholine. Botulinum toxin cuts the proteins that release it, so the signal never arrives. The nerve ending has to regrow before strength returns.',
    pearl: 'No honey before age 1. A floppy, constipated infant with droopy eyelids and weak suck needs evaluation for botulism.',
    uncertainty: 'Spores are everywhere in soil and dust, and scientists aren’t sure why only some babies get sick.',
    human: 'Willow’s mother blamed herself for living near the construction site. The team explained that spores are everywhere.',
    closing: 'A tiny toxin can stop a big signal. Antitoxin gives the nerves time to rebuild.',
  },
  founder: 'Teaching point: neuromuscular junction and acetylcholine; descending (botulism) vs ascending (GBS) paralysis. Board review: honey, weak cry, constipation, supportive care with antitoxin.',
});

export const BABY_SMA = makeCase({
  code: 'CASE-131', slug: 'baby-sma', room: 'brain-nerve-center',
  title: 'Bright Eyes, Weak Body', summary: 'Three-month-old Lucia smiles and follows faces, but she can’t lift her arms or legs, and her tongue quivers. A single gene, and a new era of treatments.',
  specialty: 'Pediatric Neurology', system: BN, minutes: [20, 30],
  patient: { name: 'Lucia Ferreira', age: '3 months', concern: 'Very floppy, weak movements', interests: [] },
  art: 'a 3-month-old baby girl lying on her back on a neurology exam table, bright alert eyes smiling at her father, arms lying flat like a frog, a neurologist gently testing her muscle tone, warm clinic light',
  opening: {
    scene: 'Lucia is alert, smiles and tracks her parents’ faces. But she barely moves her arms and legs, can’t lift her head, and breathes mostly with her belly. Her newborn screen was done in a state that didn’t yet test for SMA.',
    dialogue: 'She looks at us like she understands everything, but she can’t move.',
    narrator: 'When the mind is bright but the body is weak, look at the nerves and muscles, not the brain.',
    narratorRole: 'Pediatric neurologist',
    speaker: 'Lucia’s father',
  },
  history: {
    min: 3, speaker: 'Lucia’s parents',
    q: [
      ['When did you notice she was weak?', 'Around 6 weeks, she stopped kicking much.', 'SMA type 1 typically appears before 6 months.'],
      ['Is she feeding well?', 'She tires out and sometimes chokes.', 'Bulbar weakness affects swallowing.'],
      ['Does she follow faces and smile?', 'Yes, all the time.', 'Normal cognition and social development.'],
      ['Any family history of weak babies?', 'My cousin had a baby who died young of “weak muscles.”', 'Autosomal recessive inheritance.'],
      ['How does she breathe?', 'Her belly moves more than her chest.', 'Weak chest wall muscles with a working diaphragm.'],
    ],
  },
  exam: {
    text: 'The neurologist examines Lucia.',
    f: [['Alertness', 'Bright, social smile', 'normal'], ['Tone', 'Very floppy, frog-leg posture', 'abnormal'], ['Reflexes', 'Absent', 'abnormal'], ['Tongue', 'Small quivering movements (fasciculations)', 'abnormal'], ['Breathing', 'Belly breathing, bell-shaped chest', 'abnormal'], ['Eye movements', 'Normal', 'normal']],
    junior: ['What does the quivering tongue suggest?', [
      ['The nerve cells that control muscles are dying', 'Right. Muscles twitch when they lose their nerve supply.', true],
      ['She’s cold', 'This isn’t shivering.'],
      ['She’s hungry', 'Hunger doesn’t make the tongue quiver.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['SMA type 1: lower motor neuron weakness with areflexia, tongue fasciculations, paradoxical breathing, intact cognition and eye movements', 'Correct. Confirm with SMN1 testing urgently.', true],
      ['Hypoxic brain injury', 'Would affect alertness and cause increased reflexes.'],
      ['Infant botulism', 'Would cause ptosis, poor pupils and constipation.'],
    ]],
  },
  model: {
    junior: {
      layers: [['gene', 'Both copies of the SMN1 gene are missing', 'One from each parent.'], ['protein', 'Too little SMN protein', 'Motor nerve cells need it to survive.'], ['loss', 'Motor nerve cells in the spinal cord die', 'Muscles lose their signal.'], ['weak', 'Muscles weaken and twitch', 'Including breathing muscles.']],
      clues: [['cousin', 'Cousin’s baby with weak muscles', 'gene', 'A recessive condition in the family.'], ['tongue', 'Tongue quivering', 'loss', 'Muscle without nerve supply.'], ['floppy', 'Floppy, no reflexes', 'weak', 'Lower motor neurons lost.'], ['smile', 'Bright and smiling', 'protein', 'Thinking parts of the brain are spared.'], ['belly', 'Belly breathing', 'weak', 'Chest muscles weak.']],
      wrap: 'Lucia is missing both copies of the SMN1 gene. Without enough SMN protein, the motor nerve cells in her spinal cord are dying, so her muscles, including breathing muscles, are weakening.',
    },
    senior: {
      layers: [['smn1', 'Homozygous SMN1 deletion', 'Autosomal recessive.'], ['smn2', 'SMN2 backup gene', 'Makes mostly truncated protein; copy number affects severity.'], ['ahc', 'Anterior horn cell degeneration', 'Lower motor neuron loss.'], ['resp', 'Respiratory and bulbar weakness', 'Main cause of death without treatment.']],
      clues: [['del', 'SMN1 deletion on testing', 'smn1', 'Diagnosis.'], ['copies', '2 copies of SMN2', 'smn2', 'Predicts type 1.'], ['fasc', 'Tongue fasciculations', 'ahc', 'Denervation.'], ['para', 'Paradoxical breathing', 'resp', 'Intercostal weakness.'], ['swallow', 'Choking with feeds', 'resp', 'Bulbar weakness.']],
      wrap: 'Your model predicts that gene therapy or SMN-boosting medicines started early can preserve motor neurons and change her outlook dramatically.',
    },
  },
  ddx: {
    junior: { options: [
      ['sma', 'Spinal muscular atrophy', 'leading', 'Bright baby, floppy body, tongue quivering.'],
      ['bot', 'Infant botulism', 'possible', 'Floppy, but with droopy eyes and constipation.'],
      ['brain', 'A brain injury', 'possible', 'Usually affects alertness too.'],
      ['muscle', 'A muscle disease', 'possible', 'Weak, but no tongue quivering.'],
    ] },
    senior: { options: [
      ['sma1', 'SMA type 1', 'leading', 'Classic.'],
      ['pompe', 'Pompe disease', 'possible', 'Cardiomyopathy and large tongue.'],
      ['cmd', 'Congenital myopathy', 'possible', 'Often facial weakness, normal tongue.'],
      ['pw', 'Prader-Willi syndrome', 'possible', 'Central hypotonia with normal reflexes, poor suck.'],
      ['ib', 'Infant botulism', 'possible', 'Cranial nerves and autonomic signs.'],
    ] },
  },
  labs: { both: true, r: [
    ['SMN1 genetic test', 'Both copies deleted', '', '2 copies', 'abnormal'],
    ['SMN2 copy number', '2 copies', '', '—', 'note'],
    ['CK', 'Normal to mildly high', '', 'normal', 'normal'],
  ] },
  decision: {
    junior: ['What can help Lucia?', [
      ['New treatments that replace or boost the missing gene’s protein, plus breathing and feeding support', 'Exactly. These treatments changed SMA from a terminal diagnosis to a treatable one.', true],
      ['Nothing can be done', 'That was true years ago, not now.'],
      ['Exercise alone', 'Therapy helps, but she needs the gene-targeted medicine.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Urgent disease-modifying therapy (onasemnogene gene therapy, nusinersen or risdiplam), plus respiratory, nutrition and therapy support; push for newborn screening', 'Correct. Earlier is better; ideally before symptoms.', true],
      ['Supportive care only', 'Disease-modifying therapy is standard.'],
      ['Wait to see the course', 'Every week of delay loses motor neurons.'],
    ]],
    wrap: 'Lucia receives gene therapy at 3 months. By 18 months she sits on her own and reaches for toys. Her cousin’s family now has newborn screening in their state.',
  },
  debrief: {
    science: 'SMN protein keeps motor neurons alive. The SMN1 gene makes most of it. A backup gene, SMN2, makes a little. New treatments either deliver a working SMN1 gene or help SMN2 make full-length protein.',
    pearl: 'An alert, social infant who is very floppy with absent reflexes and tongue fasciculations: test for SMA now.',
    uncertainty: 'Long-term results of gene therapy are still being followed. These treatments are also very expensive, raising access questions.',
    human: 'Lucia’s parents grieved, then hoped. The care team held both feelings with them.',
    closing: 'Genetics turned a mystery into a target, and science hit it.',
  },
  founder: 'Teaching point: lower motor neuron disease; gene therapy and antisense oligonucleotides. Senior Unit 1 connection: splicing and gene copies. Board review: nusinersen.',
});

export const MIGRAINE_TEEN = makeCase({
  code: 'CASE-132', slug: 'migraine-teen', room: 'brain-nerve-center',
  title: 'Zigzag Lights, Then the Pain', summary: 'Sienna sees zigzag lights before her headaches, then needs a dark, quiet room. Learn to tell a migraine from a dangerous headache.',
  specialty: 'Pediatric Neurology', system: BN, minutes: [15, 25],
  patient: { name: 'Sienna Morales-Cho', age: 14, concern: 'Recurring severe headaches with visual changes', interests: ['Dance', 'Photography'] },
  art: 'a 14-year-old girl of mixed Korean and Mexican heritage sitting in a softly lit neurology clinic room holding her temples, a headache diary notebook on her lap with zigzag drawings, a neurologist kindly reviewing it',
  opening: {
    scene: 'Twice a month, Sienna sees shimmering zigzag lines for about 20 minutes. Then a throbbing pain starts on one side of her head. Light and sound are unbearable and she throws up. She sleeps it off. Her mom has migraines too.',
    dialogue: 'First the zigzags, then it feels like my head is pounding with my heartbeat.',
    narrator: 'Most headaches in teens are primary headaches like migraine. The skill is spotting the few that aren’t.',
    narratorRole: 'Pediatric neurologist',
  },
  history: {
    min: 3,
    q: [
      ['What happens before the headache?', 'Zigzag shimmering lights for 20 minutes.', 'A visual aura that builds and fades.'],
      ['What does the pain feel like?', 'Throbbing, on one side.', 'Pulsating and unilateral are migraine features.'],
      ['What makes it worse?', 'Light, noise and moving.', 'Photophobia, phonophobia and worse with activity.'],
      ['Does it wake you from sleep or come with vomiting in the morning?', 'No, it starts in the afternoon.', 'Red flag features are absent.'],
      ['What are your triggers?', 'Skipping lunch, not sleeping, and my period.', 'Common migraine triggers.'],
      ['How often do you take pain medicine?', 'Maybe 4 days a week.', 'Frequent use can cause rebound headaches.'],
    ],
  },
  exam: {
    text: 'The neurologist examines Sienna between headaches.',
    f: [['Blood pressure', '112/70', 'normal'], ['Optic discs', 'Sharp, no swelling', 'normal'], ['Neurologic exam', 'Normal', 'normal'], ['Neck', 'Supple', 'normal'], ['Headache diary', '2 migraines a month, pain medicine 4 days a week for tension headaches', 'note']],
    junior: ['What makes this headache less likely to be dangerous?', [
      ['A long pattern of similar headaches, a family history and a normal exam', 'Right. Red flags are new, worsening, or with abnormal exam findings.', true],
      ['She’s 14', 'Age doesn’t tell you.'],
      ['The pain is severe', 'Severity alone doesn’t mean dangerous.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Migraine with aura, plus risk of medication-overuse headache from frequent analgesic use; normal exam, no red flags', 'Correct. Imaging is not needed.', true],
      ['Idiopathic intracranial hypertension', 'Discs are normal.'],
      ['Brain tumor', 'Normal exam and chronic stable pattern make this very unlikely.'],
    ]],
  },
  model: {
    junior: {
      layers: [['brain', 'A brain that is extra sensitive', 'Runs in families.'], ['wave', 'A slow electrical wave crosses the vision area', 'Zigzag lights.'], ['nerve', 'Pain nerves around brain vessels activate', 'Throbbing pain.'], ['sense', 'Light and sound feel too strong', 'The brain is overloaded.']],
      clues: [['mom', 'Mom has migraines', 'brain', 'Genetic tendency.'], ['zigzag', 'Zigzag lights', 'wave', 'Aura.'], ['throb', 'Throbbing one-sided pain', 'nerve', 'Trigeminal pain pathways.'], ['dark', 'Needs a dark, quiet room', 'sense', 'Sensory sensitivity.'], ['trigger', 'Skipping meals and sleep', 'brain', 'Triggers tip a sensitive brain.']],
      wrap: 'Sienna has a sensitive brain like her mom’s. A slow electrical wave across her vision area causes zigzag lights, then pain nerves fire, causing throbbing pain and sensitivity to light and sound.',
    },
    senior: {
      layers: [['gen', 'Genetic hyperexcitability', 'Polygenic.'], ['csd', 'Cortical spreading depression', 'Aura.'], ['tg', 'Trigeminovascular activation', 'CGRP release, neurogenic inflammation.'], ['sens', 'Central sensitization', 'Photophobia, phonophobia, allodynia.'], ['moh', 'Medication overuse', 'Chronic daily headache risk.']],
      clues: [['fh', 'Maternal migraine', 'gen', 'Heritability.'], ['aura', 'Visual aura over 20 minutes', 'csd', 'Spreading wave.'], ['puls', 'Pulsating unilateral pain', 'tg', 'Vascular-nerve interaction.'], ['photo', 'Photo- and phonophobia', 'sens', 'Sensitization.'], ['nsaid', 'Analgesics 4 days a week', 'moh', 'Overuse.']],
      wrap: 'Your model predicts fewer headaches with sleep, meals, hydration and limiting rescue medicine to 2 to 3 days a week; prevention if still frequent.',
    },
  },
  ddx: {
    junior: { options: [
      ['mig', 'Migraine with aura', 'leading', 'Zigzags, throbbing, family history, normal exam.'],
      ['tension', 'Tension headache', 'possible', 'Band-like, without zigzags or vomiting.'],
      ['rebound', 'Headaches from too much pain medicine', 'possible', 'Using medicine most days can cause more headaches.'],
      ['tumor', 'Brain tumor', 'cantmiss', 'Red flags would be morning vomiting, waking at night, abnormal exam.'],
    ] },
    senior: { options: [
      ['mwa', 'Migraine with aura', 'leading', 'ICHD criteria met.'],
      ['moh', 'Medication-overuse headache', 'possible', 'Coexisting.'],
      ['tth', 'Tension-type headache', 'possible', 'Coexisting.'],
      ['iih', 'IIH', 'unlikely', 'Normal discs.'],
      ['avm', 'Vascular malformation', 'cantmiss', 'Aura always on the same side or atypical features would prompt imaging.'],
    ] },
  },
  decision: {
    junior: ['What helps Sienna most?', [
      ['Regular sleep and meals, water, a headache diary, and medicine early in an attack but not too often', 'Exactly. Habits are powerful headache medicine.', true],
      ['A brain scan', 'Not needed with a normal exam and classic pattern.'],
      ['Pain medicine every day', 'That can make headaches worse.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Lifestyle and trigger management, NSAID early with a triptan if needed, limit acute medicine to 2 to 3 days a week, consider CBT or prevention if frequent', 'Correct.', true],
      ['Opioids', 'Not recommended for migraine.'],
      ['MRI with contrast', 'Not indicated.'],
    ]],
    wrap: 'Sienna sets an alarm for lunch, keeps a water bottle in her dance bag and treats migraines early with ibuprofen and a triptan. Her headaches drop to once a month.',
  },
  debrief: {
    science: 'Migraine involves a sensitive brain. A slow wave of activity crossing the visual cortex causes the aura. Pain nerves around brain blood vessels then release inflammatory signals like CGRP. Some new migraine medicines block CGRP.',
    pearl: 'Headache red flags: wakes from sleep, morning vomiting, worst ever, new neurologic signs, swollen optic discs, worsening pattern, or under age 6. These need urgent evaluation.',
    uncertainty: 'Why some teens develop chronic migraine and others outgrow it is still being studied.',
    human: 'Sienna had been told she was “just stressed.” Being believed and given a plan helped.',
    closing: 'A careful history is the best brain scan for most headaches.',
  },
  founder: 'Teaching point: primary vs secondary headache; red flags; medication overuse. Board review: tension vs migraine vs increased ICP features table (redraw as a comparison chart).',
});
