import { makeCase } from './kit';

// Brain and nerves, part C. Values are illustrative teaching values.

const BN = 'Brain & Nerves';

export const PSEUDOTUMOR = makeCase({
  code: 'CASE-133', slug: 'pseudotumor', room: 'brain-nerve-center', seniorOnly: true,
  title: 'Pressure Without a Tumor', summary: 'Rae has daily headaches, a whooshing sound in her ears and blurry spells. Her optic nerves are swollen, but her MRI is clear.',
  specialty: 'Pediatric Neurology', system: BN, minutes: [20, 30],
  patient: { name: 'Rae Simmons', age: 15, concern: 'Daily headaches and blurry vision', interests: ['Singing', 'Fashion design'] },
  art: 'a 15-year-old Black teenage girl sitting in a dim neurology exam room while an ophthalmologist examines the back of her eye with a bright light, a retinal photo with swollen optic discs on a screen, her mother holding her bag',
  opening: {
    scene: 'For two months Rae has had headaches every day, worse lying down. She hears a whooshing in her ears that matches her heartbeat and her vision goes gray for a few seconds when she stands up. She started an acne medicine (a tetracycline) three months ago.',
    dialogue: 'Sometimes when I stand up, everything goes gray for a second.',
    narrator: 'Pressure can rise inside the skull without a tumor. The eyes show it first.',
    narratorRole: 'Pediatric neurologist',
  },
  history: {
    min: 3,
    q: [
      ['What medicines do you take?', 'Minocycline for acne.', 'Tetracyclines are a known trigger of raised intracranial pressure.'],
      ['Do you hear sounds in your ears?', 'A whooshing with my heartbeat.', 'Pulsatile tinnitus is common in IIH.'],
      ['Any double vision?', 'Sometimes when I look to the side.', 'Sixth nerve palsy from raised pressure.'],
      ['Have you gained weight recently?', 'About 9 kilograms this year.', 'Recent weight gain is a strong risk factor in teens.'],
      ['Any vitamin A supplements?', 'A “hair and skin” vitamin.', 'High-dose vitamin A can raise pressure.'],
    ],
  },
  exam: {
    text: 'The neurologist and ophthalmologist examine Rae.',
    f: [['Optic discs', 'Swollen on both sides (papilledema)', 'abnormal'], ['Visual fields', 'Enlarged blind spots', 'abnormal'], ['Eye movement', 'Mild left sixth nerve weakness', 'abnormal'], ['Mental status', 'Normal', 'normal'], ['Rest of the neurologic exam', 'Normal', 'normal']],
    junior: ['Why is the eye doctor so important here?', [
      ['High pressure can damage the optic nerves and cause permanent vision loss', 'Right. Protecting her vision is the main goal.', true],
      ['She needs glasses', 'This isn’t about glasses.'],
      ['The headache comes from her eyes', 'The headache comes from pressure in her skull.'],
    ]],
    senior: ['How do you interpret the findings after a normal MRI?', [
      ['Idiopathic intracranial hypertension, possibly drug-related (minocycline, vitamin A); confirm high opening pressure with normal CSF on LP', 'Correct. Imaging first to exclude a mass or venous sinus thrombosis.', true],
      ['Migraine', 'Papilledema is never migraine.'],
      ['Brain tumor', 'MRI excluded a mass.'],
    ]],
  },
  model: {
    junior: {
      layers: [['trigger', 'Triggers like certain medicines and weight gain', 'Change how fluid drains.'], ['fluid', 'Brain fluid doesn’t drain well', 'It builds up.'], ['pressure', 'Pressure rises inside the skull', 'No tumor.'], ['nerve', 'The optic nerves swell', 'Vision is at risk.']],
      clues: [['mino', 'Acne medicine (minocycline)', 'trigger', 'A known trigger.'], ['weight', 'Recent weight gain', 'trigger', 'Risk factor.'], ['whoosh', 'Whooshing in her ears', 'pressure', 'Pressure changes blood flow sounds.'], ['disc', 'Swollen optic discs', 'nerve', 'Pressure on the eye nerves.'], ['mri', 'Normal MRI', 'fluid', 'No tumor blocking flow.']],
      wrap: 'Rae’s acne medicine and weight gain affected how her brain fluid drains. Pressure built up inside her skull without a tumor, and it’s swelling her optic nerves.',
    },
    senior: {
      layers: [['risk', 'Risk factors', 'Obesity, female sex, tetracyclines, vitamin A, steroids withdrawal.'], ['csf', 'Impaired CSF absorption or venous outflow', 'Mechanism incompletely understood.'], ['icp', 'Raised intracranial pressure', 'Opening pressure over 28 cm H₂O in children.'], ['eye', 'Papilledema and visual loss', 'Main morbidity.']],
      clues: [['tetra', 'Minocycline', 'risk', 'Known association.'], ['op', 'Opening pressure 38 cm H₂O', 'icp', 'Diagnostic.'], ['normal', 'Normal CSF composition', 'csf', 'No infection or inflammation.'], ['cn6', 'Sixth nerve palsy', 'icp', 'False localizing sign.'], ['vf', 'Enlarged blind spots', 'eye', 'Early field loss.']],
      wrap: 'Your model predicts relief after LP, improvement with acetazolamide, stopping minocycline and vitamin A, and gradual weight management.',
    },
  },
  ddx: {
    junior: { options: [
      ['iih', 'High pressure without a tumor (IIH)', 'leading', 'Swollen optic discs, normal MRI, acne medicine.'],
      ['tumor', 'Brain tumor', 'cantmiss', 'MRI is normal.'],
      ['migraine', 'Migraine', 'possible', 'Doesn’t swell the optic nerves.'],
      ['clot', 'A clot in a brain vein', 'cantmiss', 'Can cause the same pressure; MR venography checks.'],
    ] },
    senior: { options: [
      ['iih', 'Idiopathic intracranial hypertension', 'leading', 'Modified Dandy criteria.'],
      ['cvst', 'Cerebral venous sinus thrombosis', 'cantmiss', 'MRV needed.'],
      ['mass', 'Mass lesion', 'cantmiss', 'Excluded by MRI.'],
      ['mening', 'Chronic meningitis', 'possible', 'CSF would be abnormal.'],
      ['pseudo', 'Optic disc drusen (pseudopapilledema)', 'possible', 'Ophthalmology imaging distinguishes.'],
    ] },
  },
  labs: { r: [
    ['MRI and MR venography', 'No mass, no clot; flattened back of the eyes', '', '—', 'note'],
    ['LP opening pressure', '38', 'cm H₂O', 'under 28 in children', 'high'],
    ['CSF cells, protein, glucose', 'Normal', '', 'normal', 'normal'],
  ] },
  decision: {
    junior: ['What protects Rae’s vision?', [
      ['Stop the acne medicine and vitamin, take a medicine that lowers fluid, have regular eye checks and work on healthy weight', 'Exactly.', true],
      ['Pain medicine only', 'Doesn’t protect her vision.'],
      ['Brain surgery', 'Only if vision keeps getting worse despite treatment.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Stop minocycline and vitamin A, acetazolamide, serial visual field and fundus exams, weight management; shunt or optic nerve sheath fenestration if vision worsens', 'Correct.', true],
      ['Repeated LPs alone', 'Temporary relief only.'],
      ['Steroids long-term', 'Can worsen IIH with weight gain.'],
    ]],
    wrap: 'Rae stops minocycline and starts acetazolamide. Her headaches fade and her optic nerves look normal by 4 months. She designs a line of “vision protection” t-shirts for her class project.',
  },
  debrief: {
    science: 'The brain floats in cerebrospinal fluid made in the ventricles and absorbed into veins. If absorption slows, pressure inside the skull rises. The optic nerves are surrounded by the same fluid, so they swell with pressure.',
    pearl: 'Papilledema plus a normal MRI: think IIH, and always check medications like tetracyclines, vitamin A and recently stopped steroids.',
    uncertainty: 'IIH in younger children, especially before puberty, behaves differently and its causes are less clear.',
    human: 'Rae was frustrated that people called her headaches “stress.” A careful eye exam proved otherwise.',
    closing: 'The eyes are a window to pressure in the brain.',
  },
  founder: 'Senior track. Teaching point: CSF dynamics and papilledema. Board review: vitamin A, steroids, tetracyclines; acetazolamide.',
});

export const CEREBELLAR_ATAXIA = makeCase({
  code: 'CASE-134', slug: 'cerebellar-ataxia', room: 'childrens-clinic',
  title: 'Wobbly After Chickenpox', summary: 'Three-year-old Benny recovered from chickenpox, then suddenly started walking like he’s on a boat. Most children get better, but some causes can’t be missed.',
  specialty: 'Pediatric Neurology', system: BN, minutes: [15, 25],
  patient: { name: 'Benny Ruiz', age: 3, concern: 'Sudden wobbly walking', interests: ['Cars', 'Puppies'] },
  art: 'a 3-year-old Latino toddler boy with a few healing chickenpox scabs walking unsteadily with feet wide apart across a pediatric clinic floor toward his father’s outstretched arms, a doctor watching carefully',
  opening: {
    scene: 'Benny had chickenpox two weeks ago. Yesterday morning he started stumbling, walking with his feet wide apart and falling when he turns. His speech sounds a bit slurred.',
    dialogue: 'He walks like he’s on a boat. He was fine two days ago.',
    narrator: 'The cerebellum is the brain’s balance and coordination center. Infections can briefly upset it.',
    narratorRole: 'Pediatric neurologist',
    speaker: 'Benny’s father',
  },
  history: {
    min: 3, speaker: 'Benny’s father',
    q: [
      ['When did he have chickenpox?', 'About two weeks ago.', 'Post-infectious ataxia follows by days to weeks.'],
      ['Could he have gotten into any medicines?', 'His grandma visited with her pill box.', 'Toxic ingestion is a common cause of acute ataxia in toddlers.'],
      ['Is he sleepy or vomiting?', 'No, he’s alert and eating.', 'Sleepiness and vomiting would suggest something more serious.'],
      ['Any head injury?', 'No.', 'Trauma can cause ataxia.'],
      ['Any jerky eye movements?', 'His eyes wiggle a little.', 'Nystagmus can occur; rapid chaotic eye movements suggest another diagnosis.'],
    ],
  },
  exam: {
    text: 'The neurologist examines Benny.',
    f: [['Gait', 'Wide-based, unsteady', 'abnormal'], ['Reaching for toys', 'Overshoots, shaky', 'abnormal'], ['Speech', 'Mildly slurred', 'abnormal'], ['Alertness', 'Normal', 'normal'], ['Strength and reflexes', 'Normal', 'normal'], ['Eyes', 'Mild nystagmus, no chaotic jerks', 'note']],
    junior: ['Which part of the brain controls smooth, coordinated movement?', [
      ['The cerebellum', 'Right. It sits at the back of the brain.', true],
      ['The frontal lobe', 'That handles planning and personality.'],
      ['The spinal cord', 'It carries signals, but coordination is the cerebellum’s job.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Acute post-infectious cerebellar ataxia after varicella; must exclude ingestion and posterior fossa lesions', 'Correct. Tox screen; imaging if red flags.', true],
      ['Guillain-Barré syndrome', 'Strength and reflexes are normal.'],
      ['Opsoclonus-myoclonus syndrome', 'Chaotic eye movements and myoclonus are absent.'],
    ]],
  },
  model: {
    junior: {
      layers: [['virus', 'A chickenpox infection', 'Two weeks ago.'], ['immune', 'The immune response irritated the cerebellum', 'Temporarily.'], ['coord', 'Coordination is off', 'Wobbly walking, shaky reaching.'], ['heal', 'It heals over weeks', 'Most kids fully recover.']],
      clues: [['pox', 'Chickenpox scabs', 'virus', 'The trigger.'], ['wide', 'Feet wide apart', 'coord', 'Balance problem.'], ['overshoot', 'Overshoots reaching', 'coord', 'Coordination problem.'], ['alert', 'Alert and eating', 'heal', 'A good sign.'], ['tox', 'Negative tox screen', 'immune', 'Points away from medicine poisoning.']],
      wrap: 'After chickenpox, Benny’s immune response briefly irritated his cerebellum, the brain’s coordination center. He wobbles now, but most children recover fully over weeks.',
    },
    senior: {
      layers: [['inf', 'Antecedent viral infection', 'Varicella classically.'], ['auto', 'Immune-mediated cerebellitis', 'Molecular mimicry.'], ['cereb', 'Cerebellar dysfunction', 'Truncal and limb ataxia, dysarthria.'], ['course', 'Self-limited', 'Resolves in weeks to months.']],
      clues: [['vzv', 'Varicella 2 weeks ago', 'inf', 'Typical lag.'], ['gait', 'Wide-based gait', 'cereb', 'Truncal ataxia.'], ['dys', 'Dysarthria', 'cereb', 'Speech coordination.'], ['tox', 'Negative toxicology', 'auto', 'Excludes ingestion.'], ['ms', 'Normal mental status', 'course', 'Reassuring.']],
      wrap: 'Your model predicts normal toxicology and recovery within weeks without treatment.',
    },
  },
  ddx: {
    junior: { options: [
      ['aca', 'Cerebellum irritation after chickenpox', 'leading', 'Classic timing and normal alertness.'],
      ['pills', 'Swallowed medicine', 'cantmiss', 'Grandma’s pill box. A tox screen checks.'],
      ['tumor', 'Brain tumor', 'cantmiss', 'Usually slower, with headache and vomiting.'],
      ['ear', 'Inner ear problem', 'possible', 'Causes dizziness and balance trouble.'],
    ] },
    senior: { options: [
      ['apica', 'Acute post-infectious cerebellar ataxia', 'leading', 'Most common cause in toddlers.'],
      ['ingest', 'Toxic ingestion', 'cantmiss', 'Second most common; anticonvulsants, benzodiazepines, alcohol.'],
      ['pf', 'Posterior fossa tumor', 'cantmiss', 'Subacute, headache, papilledema.'],
      ['oms', 'Opsoclonus-myoclonus (neuroblastoma)', 'cantmiss', 'Chaotic eye movements; check for neuroblastoma.'],
      ['adem', 'ADEM', 'possible', 'Encephalopathy and multifocal signs.'],
    ] },
  },
  labs: { r: [['Urine and serum toxicology', 'Negative', '', 'negative', 'normal'], ['Glucose', '92', 'mg/dL', '70–140', 'normal']] },
  decision: {
    junior: ['What should Benny’s family expect?', [
      ['He should get better over a few weeks; keep him safe from falls and come back if he gets sleepy or vomits', 'Exactly.', true],
      ['He needs surgery', 'Not for this.'],
      ['He’ll always be wobbly', 'Most children recover fully.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Supportive care, fall precautions, follow-up exam; imaging if not improving, red flags, or atypical features', 'Correct.', true],
      ['Steroids', 'Not routinely needed.'],
      ['MRI under sedation for every case', 'Not required with a classic presentation and normal toxicology.'],
    ]],
    wrap: 'Benny is steadier within two weeks and running again by four. Grandma now keeps her pill box locked in her purse.',
  },
  debrief: {
    science: 'The cerebellum compares what you intend to do with what your body is actually doing and fine-tunes movement. When inflamed, movements overshoot, walking widens and speech slurs.',
    pearl: 'Sudden wobbly walking in a toddler: check for medicines they could have swallowed, look at the eyes for chaotic movements, and think about a recent infection.',
    uncertainty: 'Why only some children get ataxia after common viruses isn’t known.',
    human: 'Benny’s grandma felt terrible about her pills. The team praised her for helping solve the puzzle.',
    closing: 'Balance is a calculation the brain makes thousands of times a second.',
  },
  founder: 'Teaching point: cerebellar function and acute ataxia differential. Board review: post-infectious most common; consider ingestion, neuroblastoma (opsoclonus-myoclonus).',
});

export const BELLS_PALSY = makeCase({
  code: 'CASE-135', slug: 'bells-palsy', room: 'childrens-clinic',
  title: 'Half a Smile', summary: 'Jaylen woke up and couldn’t close his left eye or smile on that side. Is it a stroke, a tick bite or something that will heal on its own?',
  specialty: 'Pediatrics', system: BN, minutes: [15, 25],
  patient: { name: 'Jaylen Mitchell', age: 12, concern: 'Left side of face drooping', interests: ['Basketball', 'Camping'] },
  art: 'a 12-year-old Black boy in a camping t-shirt in a pediatric clinic trying to smile, the left side of his face drooping, unable to close his left eye fully, a doctor asking him to raise his eyebrows, his mother watching',
  opening: {
    scene: 'Jaylen woke up and his left eye wouldn’t close all the way. His smile was crooked and water dribbled out the left side of his mouth. Three weeks ago he went camping in Pennsylvania.',
    dialogue: 'My face feels heavy on one side. Is it a stroke?',
    narrator: 'The forehead tells the story. Whether it can wrinkle separates a nerve problem from a brain problem.',
    narratorRole: 'Pediatrician',
  },
  history: {
    min: 3,
    q: [
      ['When did it start?', 'I noticed when I woke up.', 'Sudden onset over hours fits Bell palsy.'],
      ['Can you wrinkle your forehead on that side?', 'No, it won’t move.', 'Forehead involvement means the facial nerve itself is affected.'],
      ['Any weakness in your arm or leg, or trouble talking?', 'No.', 'Would suggest a stroke.'],
      ['Did you have a tick bite or rash after camping?', 'I had a red ring on my back a couple weeks ago.', 'Possible Lyme disease.'],
      ['Any ear pain or blisters in your ear?', 'No.', 'Ear blisters suggest shingles (Ramsay Hunt).'],
    ],
  },
  exam: {
    text: 'The pediatrician examines Jaylen.',
    f: [['Forehead', 'Can’t wrinkle on the left', 'abnormal'], ['Eye closure', 'Incomplete on the left', 'abnormal'], ['Smile', 'Droops on the left', 'abnormal'], ['Arms and legs', 'Normal strength', 'normal'], ['Ear', 'No blisters', 'normal'], ['Skin', 'Fading red ring on his back', 'abnormal']],
    junior: ['Why does it matter that his forehead doesn’t move?', [
      ['It means the facial nerve is affected, not the brain', 'Right. In a stroke, the forehead usually still moves.', true],
      ['It means he has a stroke', 'Strokes usually spare the forehead.'],
      ['It doesn’t matter', 'It’s the key exam finding.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Peripheral facial nerve palsy, likely early disseminated Lyme disease given recent EM rash and camping', 'Correct. Lyme causes facial palsy in endemic areas, sometimes on both sides.', true],
      ['Stroke', 'Central lesions spare the forehead.'],
      ['Idiopathic Bell palsy only', 'Possible, but the history points to Lyme.'],
    ]],
  },
  model: {
    junior: {
      layers: [['tick', 'A tick bite on a camping trip', 'Lyme bacteria entered.'], ['spread', 'The bacteria spread through the body', 'A few weeks later.'], ['nerve', 'They irritated the facial nerve', 'Which controls one side of the face.'], ['face', 'The whole side of his face is weak', 'Including the forehead.']],
      clues: [['camp', 'Camping 3 weeks ago', 'tick', 'Tick habitat.'], ['ring', 'Red ring on his back', 'tick', 'The Lyme rash.'], ['forehead', 'Can’t wrinkle forehead', 'nerve', 'The nerve itself is affected.'], ['eye', 'Can’t close his eye', 'face', 'Facial muscle weakness.'], ['limbs', 'Normal arms and legs', 'nerve', 'Not a brain problem.']],
      wrap: 'A tick on Jaylen’s camping trip gave him Lyme bacteria. They spread and irritated his facial nerve, weakening the whole left side of his face.',
    },
    senior: {
      layers: [['bb', 'Borrelia burgdorferi dissemination', 'Weeks after the bite.'], ['cn7', 'Facial nerve (CN VII) inflammation', 'Peripheral lesion.'], ['lmn', 'Lower motor neuron pattern', 'Whole hemiface including forehead.'], ['eye', 'Corneal exposure risk', 'Incomplete eye closure.']],
      clues: [['em', 'Recent erythema migrans', 'bb', 'Lyme.'], ['serology', 'Positive Lyme serology', 'bb', 'Confirms.'], ['brow', 'Forehead involved', 'lmn', 'Peripheral.'], ['close', 'Incomplete eye closure', 'eye', 'Needs eye protection.']],
      wrap: 'Your model predicts positive Lyme serology and recovery of facial movement over weeks with doxycycline.',
    },
  },
  ddx: {
    junior: { options: [
      ['lyme', 'Facial nerve palsy from Lyme disease', 'leading', 'Camping, red ring, whole side of face weak.'],
      ['bell', 'Bell palsy with no known cause', 'possible', 'Common, but his history points to Lyme.'],
      ['stroke', 'Stroke', 'cantmiss', 'Forehead usually still moves, and arms or legs are often weak.'],
      ['ear', 'Ear infection affecting the nerve', 'possible', 'His ear looks normal.'],
    ] },
    senior: { options: [
      ['lyme', 'Lyme facial palsy', 'leading', 'Endemic exposure and EM.'],
      ['bell', 'Idiopathic Bell palsy', 'possible', 'Diagnosis of exclusion.'],
      ['rh', 'Ramsay Hunt syndrome', 'possible', 'Vesicles in the ear canal.'],
      ['stroke', 'Central facial palsy', 'cantmiss', 'Forehead sparing.'],
      ['tumor', 'Parotid or brainstem tumor', 'possible', 'Slow progression, other cranial nerves.'],
    ] },
  },
  labs: { r: [['Lyme ELISA with Western blot', 'Positive IgM and IgG', '', 'negative', 'abnormal']] },
  decision: {
    junior: ['What helps Jaylen?', [
      ['Antibiotic pills for Lyme, eye drops and taping his eye shut at night to protect it', 'Exactly. Most facial palsies recover.', true],
      ['Nothing', 'His eye needs protection and the infection needs treatment.'],
      ['Surgery', 'Not needed.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Oral doxycycline for 14 days, artificial tears and nighttime eye taping, follow-up for recovery; LP only if meningitis signs', 'Correct.', true],
      ['IV ceftriaxone for isolated facial palsy', 'Oral therapy is effective.'],
      ['Steroids alone', 'Treat the Lyme infection.'],
    ]],
    wrap: 'Jaylen takes doxycycline and wears an eye patch at night. By six weeks his smile is even again. On his next camping trip he does tick checks every evening.',
  },
  debrief: {
    science: 'The facial nerve controls all the muscles of one side of the face. The forehead gets signals from both sides of the brain, so a brain lesion usually spares it. A nerve lesion weakens everything on that side, forehead included.',
    pearl: 'Forehead spared = think brain (stroke). Forehead involved = think nerve (Bell palsy, Lyme, ear infection).',
    uncertainty: 'Some idiopathic Bell palsy may be caused by viruses, but proving it is hard.',
    human: 'Jaylen was embarrassed to eat in front of friends. His doctor reassured him it would likely pass.',
    closing: 'One wrinkle in the forehead can separate a brain problem from a nerve problem.',
  },
  founder: 'Teaching point: upper vs lower motor neuron facial palsy (forehead rule). Pairs with Sophie (Lyme EM, CASE-066) for the Lyme stages.',
});

export const MYASTHENIA = makeCase({
  code: 'CASE-136', slug: 'myasthenia', room: 'brain-nerve-center', seniorOnly: true,
  title: 'Droopy by Dinnertime', summary: 'Every evening, Priyanka’s eyelids droop and she sees double. In the morning she’s fine. An ice pack might reveal the answer.',
  specialty: 'Pediatric Neurology', system: BN, minutes: [20, 30],
  patient: { name: 'Priyanka Iyer', age: 16, concern: 'Droopy eyelids and double vision that worsen through the day', interests: ['Debate', 'Classical dance'] },
  art: 'a 16-year-old Indian American teenage girl in a neurology clinic with one eyelid drooping, holding an ice pack over that eye while a neurologist times it, her father watching, late afternoon light through the window',
  opening: {
    scene: 'For two months, Priyanka’s eyelids droop by evening and she sees double when she reads. After a long debate tournament, her voice got weak and nasal. After a night’s sleep she feels normal again.',
    dialogue: 'By dinner I can barely keep my eyes open. In the morning I’m fine.',
    narrator: 'Weakness that gets worse with use and better with rest points to the junction where nerves talk to muscles.',
    narratorRole: 'Pediatric neurologist',
  },
  history: {
    min: 3,
    q: [
      ['When are your symptoms worst?', 'End of the day or after debate.', 'Fatigable weakness is the hallmark.'],
      ['Any trouble swallowing or breathing?', 'Chewing gets tiring at dinner.', 'Bulbar weakness can progress to breathing problems.'],
      ['Does rest help?', 'Yes, a lot.', 'Recovery with rest.'],
      ['Any thyroid symptoms?', 'No.', 'Autoimmune thyroid disease can coexist.'],
      ['Do you take any new medicines?', 'An antibiotic for an infection last month made it worse.', 'Some antibiotics worsen neuromuscular transmission.'],
    ],
  },
  exam: {
    text: 'The neurologist examines Priyanka in the late afternoon.',
    f: [['Eyelids', 'Right eyelid droops; worsens after looking up for 60 seconds', 'abnormal'], ['Ice pack test', 'Eyelid lifts after 2 minutes of ice', 'abnormal'], ['Voice', 'Nasal after counting to 50', 'abnormal'], ['Reflexes and sensation', 'Normal', 'normal'], ['Breathing strength', 'Normal', 'normal']],
    junior: ['Why does the ice pack help?', [
      ['Cold slows the enzyme that breaks down the nerve’s message, so the signal lasts longer', 'Right. A clever bedside test.', true],
      ['It reduces swelling', 'It’s about chemistry at the nerve-muscle junction.'],
      ['It wakes her up', 'It’s a specific test.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Generalized myasthenia gravis: fatigable ptosis and diplopia, bulbar fatigue, positive ice pack test, normal reflexes', 'Correct. Check AChR antibodies and chest imaging for thymoma.', true],
      ['Botulism', 'Pupils involved, not fluctuating.'],
      ['Guillain-Barré (Miller Fisher)', 'Ataxia and areflexia.'],
    ]],
  },
  model: {
    junior: {
      layers: [['ab', 'Antibodies attack muscle receivers', 'The acetylcholine receptors.'], ['fewer', 'Fewer receivers', 'Messages from nerves are weaker.'], ['tire', 'With use, the message fades', 'Muscles tire.'], ['rest', 'Rest restores the message', 'Better in the morning.']],
      clues: [['evening', 'Worse by evening', 'tire', 'Fatigue with use.'], ['morning', 'Fine in the morning', 'rest', 'Recovered overnight.'], ['ice', 'Better with ice', 'fewer', 'Message lasts longer when cool.'], ['voice', 'Voice fades with talking', 'tire', 'Throat muscles tire.'], ['achr', 'Positive receptor antibodies', 'ab', 'The cause.']],
      wrap: 'Priyanka’s immune system attacks the receivers on her muscles. With fewer receivers, nerve messages weaken with use, so her muscles tire through the day and recover with rest.',
    },
    senior: {
      layers: [['auto', 'Anti-AChR autoantibodies', 'Complement-mediated damage.'], ['nmj', 'Reduced postsynaptic receptors', 'Lower safety factor.'], ['fat', 'Fatigable weakness', 'Decrement with repetition.'], ['thy', 'Thymic abnormality', 'Hyperplasia or thymoma.'], ['crisis', 'Myasthenic crisis risk', 'Respiratory failure.']],
      clues: [['ab', 'AChR antibodies positive', 'auto', 'Diagnosis.'], ['rns', 'Decrement on repetitive nerve stimulation', 'nmj', 'Postsynaptic defect.'], ['ptosis', 'Fatigable ptosis', 'fat', 'Classic.'], ['ct', 'Enlarged thymus on chest CT', 'thy', 'Thymic hyperplasia.'], ['abx', 'Worse with an antibiotic', 'crisis', 'Aminoglycosides and others can precipitate crisis.']],
      wrap: 'Your model predicts response to pyridostigmine, benefit from thymectomy and the need to avoid certain medicines.',
    },
  },
  ddx: {
    junior: { options: [
      ['mg', 'Myasthenia gravis', 'leading', 'Weakness worse with use, better with rest and ice.'],
      ['tired', 'Just tired from school', 'unlikely', 'Tiredness doesn’t cause one droopy eyelid and double vision.'],
      ['stroke', 'Stroke', 'cantmiss', 'Doesn’t come and go daily.'],
      ['thyroid', 'Thyroid eye disease', 'possible', 'Can cause double vision.'],
    ] },
    senior: { options: [
      ['mg', 'Generalized myasthenia gravis', 'leading', 'Classic.'],
      ['lems', 'Lambert-Eaton syndrome', 'possible', 'Improves with use; rare in teens.'],
      ['cn3', 'Third nerve palsy', 'cantmiss', 'Pupil involvement, constant.'],
      ['mito', 'Mitochondrial myopathy', 'possible', 'Progressive, not fluctuating.'],
      ['ted', 'Graves orbitopathy', 'possible', 'Proptosis, thyroid labs.'],
    ] },
  },
  labs: { r: [
    ['Acetylcholine receptor antibodies', 'Positive', '', 'negative', 'abnormal'],
    ['Repetitive nerve stimulation', 'Decremental response', '', '—', 'abnormal'],
    ['Chest CT', 'Enlarged thymus, no thymoma', '', '—', 'abnormal'],
    ['TSH', 'Normal', '', 'normal', 'normal'],
  ] },
  decision: {
    junior: ['What helps Priyanka?', [
      ['A medicine that makes nerve messages last longer, possibly surgery to remove her thymus, and avoiding medicines that worsen it', 'Exactly. Most people with myasthenia live full lives.', true],
      ['More sleep only', 'Rest helps but doesn’t treat it.'],
      ['Stop debate forever', 'Treatment lets her keep doing what she loves.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Pyridostigmine, immunotherapy as needed, thymectomy for generalized AChR-positive MG, avoid aminoglycosides, fluoroquinolones and magnesium; crisis plan', 'Correct.', true],
      ['High-dose steroids alone at once', 'Can transiently worsen weakness; start carefully.'],
      ['Observation', 'Generalized disease needs treatment.'],
    ]],
    wrap: 'On pyridostigmine, Priyanka’s eyelids stay open through debate finals. After thymectomy she needs less medicine. She wins her regional tournament.',
  },
  debrief: {
    science: 'At the neuromuscular junction, nerves release acetylcholine, which binds receptors on muscle. In myasthenia gravis, antibodies reduce the number of receptors. With repeated use, less acetylcholine is released each time, and with fewer receptors the muscle stops responding.',
    pearl: 'Weakness that worsens with use and improves with rest, especially droopy eyelids and double vision: think myasthenia gravis.',
    uncertainty: 'Why the thymus is involved and why thymectomy helps aren’t fully understood.',
    human: 'Priyanka was told she was “just tired.” A neurologist who watched her eyelids at the end of the day believed her.',
    closing: 'Timing of symptoms is itself a clue.',
  },
  founder: 'Senior track. Teaching point: neuromuscular junction (compare presynaptic botulism vs postsynaptic MG). Board review: ice pack test, thymus, pyridostigmine.',
});

export const DUCHENNE = makeCase({
  code: 'CASE-137', slug: 'duchenne', room: 'brain-nerve-center',
  title: 'Climbing Up His Legs', summary: 'Five-year-old Rhys has big calves, falls often and uses his hands to push himself up from the floor. One missing protein explains it.',
  specialty: 'Pediatric Neuromuscular Medicine', system: BN, minutes: [20, 30],
  patient: { name: 'Rhys Brooks', age: 5, concern: 'Frequent falls and trouble climbing stairs', interests: ['Superheroes', 'Building forts'] },
  art: 'a 5-year-old white boy with large calves pushing himself up from the floor by walking his hands up his legs in a neurology clinic, a neuromuscular doctor watching closely, his mother sitting nearby, bright clinic',
  opening: {
    scene: 'Rhys walked late, at 18 months. He falls more than other kids, can’t keep up running and needs the railing for stairs. His calves look muscular. His mom’s brother used a wheelchair as a teen.',
    dialogue: 'His calves are so big, but he’s weaker than his friends.',
    narrator: 'How a child gets up off the floor can tell you a lot about their muscles.',
    narratorRole: 'Neuromuscular specialist',
    speaker: 'Rhys’s mother',
  },
  history: {
    min: 3, speaker: 'Rhys’s mother',
    q: [
      ['When did he walk?', 'At 18 months.', 'Late walking is a common early sign.'],
      ['Does anyone in the family have muscle problems?', 'My brother used a wheelchair by 12 and died at 24.', 'X-linked inheritance through the mother.'],
      ['Is he falling more?', 'Yes, and getting worse.', 'Progressive weakness.'],
      ['How is his learning?', 'His speech was a bit late.', 'Learning differences are common.'],
      ['Any trouble breathing or heart problems?', 'No.', 'Those come later in the disease.'],
    ],
  },
  exam: {
    text: 'The specialist examines Rhys and asks him to get up from the floor.',
    f: [['Getting up', 'Walks his hands up his legs to stand (Gowers sign)', 'abnormal'], ['Calves', 'Enlarged and firm', 'abnormal'], ['Hip and thigh strength', 'Weak', 'abnormal'], ['Reflexes', 'Reduced at the knees', 'note'], ['Walk', 'Waddling, on toes', 'abnormal']],
    junior: ['Why does Rhys use his hands to stand up?', [
      ['His hip and thigh muscles are too weak to lift his body alone', 'Right. That’s called the Gowers sign.', true],
      ['He’s being silly', 'It’s a sign of weakness.'],
      ['His arms are stronger than normal', 'His legs are weaker.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Duchenne muscular dystrophy: proximal weakness, Gowers sign, calf pseudohypertrophy, X-linked family history', 'Correct. Check CK and dystrophin gene testing.', true],
      ['Spinal muscular atrophy', 'Would show fasciculations and absent reflexes; no calf enlargement.'],
      ['Cerebral palsy', 'Upper motor neuron signs and not progressive.'],
    ]],
  },
  model: {
    junior: {
      layers: [['gene', 'A change in the dystrophin gene on the X chromosome', 'Passed through mom’s side.'], ['protein', 'No dystrophin protein', 'It holds muscle cells together.'], ['damage', 'Muscle cells tear with use', 'And are slowly replaced by fat.'], ['weak', 'Muscles get weaker over time', 'Starting at the hips.']],
      clues: [['uncle', 'Uncle used a wheelchair', 'gene', 'X-linked through mom.'], ['ck', 'Very high CK', 'damage', 'Leaking from broken muscle.'], ['calves', 'Big calves', 'damage', 'Fat and scar, not real muscle.'], ['gowers', 'Climbs up his legs', 'weak', 'Hip weakness.'], ['falls', 'Falls more each year', 'weak', 'Progressive.']],
      wrap: 'Rhys’s dystrophin gene doesn’t work, so his muscle cells lack the protein that holds them together. They tear with use and are replaced by fat, so his muscles weaken over time.',
    },
    senior: {
      layers: [['dmd', 'DMD gene deletion (X-linked recessive)', 'Out-of-frame mutation.'], ['dys', 'Absent dystrophin', 'Membrane instability.'], ['necro', 'Repeated necrosis and regeneration', 'Eventually fibrofatty replacement.'], ['course', 'Progressive course', 'Loss of walking, cardiomyopathy, respiratory failure.']],
      clues: [['ck', 'CK 18,000', 'necro', 'Muscle breakdown.'], ['del', 'Exon deletion', 'dmd', 'Diagnosis.'], ['pseudo', 'Pseudohypertrophy', 'necro', 'Fibrofatty tissue.'], ['xlink', 'Maternal uncle affected', 'dmd', 'Inheritance.'], ['future', 'Cardiomyopathy risk', 'course', 'Needs heart surveillance.']],
      wrap: 'Your model predicts that steroids will prolong walking, and that some exon-skipping therapies may apply depending on the exact deletion.',
    },
  },
  ddx: {
    junior: { options: [
      ['dmd', 'Duchenne muscular dystrophy', 'leading', 'Weak hips, big calves, uncle affected.'],
      ['becker', 'Becker muscular dystrophy', 'possible', 'A milder relative.'],
      ['sma', 'Spinal muscular atrophy', 'possible', 'Weak, but calves aren’t big.'],
      ['clumsy', 'Just clumsy', 'unlikely', 'Gowers sign means real weakness.'],
    ] },
    senior: { options: [
      ['dmd', 'Duchenne muscular dystrophy', 'leading', 'Classic.'],
      ['bmd', 'Becker muscular dystrophy', 'possible', 'In-frame deletion, later onset.'],
      ['lgmd', 'Limb-girdle muscular dystrophy', 'possible', 'Autosomal; affects girls too.'],
      ['sma3', 'SMA type 3', 'possible', 'Fasciculations, normal-ish CK.'],
      ['myositis', 'Inflammatory myositis', 'possible', 'Rash (dermatomyositis), acute.'],
    ] },
  },
  labs: { r: [
    ['Creatine kinase (CK)', '18,000', 'U/L', 'under 200', 'high'],
    ['ALT and AST', 'High', '', 'normal', 'high', 'From muscle, not liver'],
    ['DMD gene testing', 'Deletion of exons 45 to 50', '', '—', 'abnormal'],
    ['Echocardiogram', 'Normal for now', '', '—', 'normal'],
  ] },
  decision: {
    junior: ['What helps Rhys?', [
      ['Medicines that slow muscle loss, physical therapy, regular heart and lung checks, and a team that supports his whole life', 'Exactly. Care has improved a lot.', true],
      ['Intense weightlifting', 'Too much strain can damage his muscles.'],
      ['Nothing', 'Treatment changes his future.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Corticosteroids, exon-skipping therapy if eligible, stretching and night splints, cardiology and pulmonology surveillance, genetic counseling for mother and relatives', 'Correct.', true],
      ['Wait until he loses walking to treat', 'Earlier treatment preserves function.'],
      ['Ignore the liver enzymes as liver disease', 'They come from muscle.'],
    ]],
    wrap: 'Rhys starts a daily steroid and an exon-skipping therapy. His mother is tested and is a carrier. He becomes the captain of his adaptive sports team.',
  },
  debrief: {
    science: 'Dystrophin links each muscle cell’s internal skeleton to its outer membrane, like a shock absorber. Without it, the membrane tears with every contraction. Muscle cells die and are slowly replaced by fat and scar.',
    pearl: 'A boy who walks late, falls often and uses his hands to stand up: check a CK. Elevated liver enzymes may actually be from muscle.',
    uncertainty: 'Gene therapies for Duchenne are new, and how much they help long term is still being studied.',
    human: 'Rhys’s mom grieved her brother all over again. Genetic counselors helped her through it.',
    closing: 'Science is racing to change what this diagnosis means.',
  },
  founder: 'Teaching point: X-linked inheritance pedigrees, muscle structure. Board review: Gowers sign, pseudohypertrophy, cardiomyopathy.',
});
