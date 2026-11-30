import { makeCase } from './kit';

// Brain and nerves, part D: movement disorders and neurocutaneous syndromes. Values are illustrative.

const BN = 'Brain & Nerves';
const GM = 'Genetics & Metabolism';

export const TOURETTE = makeCase({
  code: 'CASE-138', slug: 'tourette', room: 'brain-nerve-center',
  title: 'Blinks, Sniffs and Throat Clears', summary: 'Matteo blinks hard, shrugs and clears his throat dozens of times a day. He can hold it in, briefly. Meet tics, and the brain circuits behind them.',
  specialty: 'Pediatric Neurology', system: BN, minutes: [15, 25],
  patient: { name: 'Matteo Bianchi', age: 10, concern: 'Repeated blinking, shrugging and throat clearing', interests: ['Baseball cards', 'Drawing comics'] },
  art: 'a 10-year-old Italian American boy sitting in a neurology clinic drawing a comic book, blinking hard with a slight shoulder shrug, his father beside him, a kind neurologist listening, warm clinic light',
  opening: {
    scene: 'For over a year, Matteo has blinked hard, shrugged his shoulder and cleared his throat many times a day. They come and go and change over time. Classmates have started to tease him.',
    dialogue: 'I feel an itch inside, like I have to do it. I can hold it in for a while, but then it bursts out.',
    narrator: 'Tics are sudden, repeated movements or sounds. They’re common in childhood, and many children improve as they grow.',
    narratorRole: 'Pediatric neurologist',
  },
  history: {
    min: 3,
    q: [
      ['Do you feel something before the tic?', 'Like an itch that has to be scratched.', 'A premonitory urge is typical of tics.'],
      ['Can you hold them in?', 'For a little while.', 'Tics can be briefly suppressed, unlike most other movements.'],
      ['When are they worse?', 'When I’m stressed or tired, or excited about baseball.', 'Stress, fatigue and excitement worsen tics.'],
      ['Do you have trouble focusing or worry a lot?', 'Focusing is hard, and I have to line things up just right.', 'ADHD and OCD often come with Tourette syndrome.'],
      ['How long have both movement and sound tics been there?', 'Over a year.', 'Both types for over a year starting before 18 defines Tourette syndrome.'],
    ],
  },
  exam: {
    text: 'The neurologist examines Matteo.',
    f: [['Tics seen', 'Eye blinking, shoulder shrug, throat clearing', 'abnormal'], ['Neurologic exam', 'Normal', 'normal'], ['Development', 'Normal', 'normal'], ['Suppressibility', 'Can stop tics briefly when asked', 'note']],
    junior: ['What makes tics different from a seizure?', [
      ['Tics come with an urge and can be held back briefly; seizures can’t', 'Right. Awareness and suppression are key differences.', true],
      ['Tics are always dangerous', 'Tics are usually not dangerous.'],
      ['There’s no difference', 'They’re very different.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Tourette syndrome: multiple motor tics and at least one vocal tic for over a year, onset before 18, with ADHD and OCD features', 'Correct. Normal exam, no testing needed.', true],
      ['Sydenham chorea', 'Chorea is random, flowing and not suppressible, after strep.'],
      ['Focal seizures', 'No urge, not suppressible, often with altered awareness.'],
    ]],
  },
  model: {
    junior: {
      layers: [['circuit', 'A brain loop for movement habits', 'Basal ganglia and cortex.'], ['urge', 'The loop creates an urge', 'Like an itch.'], ['tic', 'A tic relieves the urge', 'Briefly.'], ['change', 'Tics wax and wane', 'Often improve in the teen years.']],
      clues: [['itch', 'An itch before tics', 'urge', 'Premonitory urge.'], ['hold', 'Can hold them in briefly', 'urge', 'Partial control.'], ['stress', 'Worse with stress', 'circuit', 'The loop gets louder.'], ['types', 'Blinks, shrugs and throat clears', 'tic', 'Motor and vocal tics.'], ['focus', 'Trouble focusing, lining things up', 'circuit', 'The same circuits affect attention and habits.']],
      wrap: 'A brain loop that handles movement habits creates an urge, and Matteo’s tics relieve it briefly. The same circuits affect focus and habits, and tics often ease in the teen years.',
    },
    senior: {
      layers: [['gen', 'Polygenic neurodevelopmental disorder', 'Strong heritability.'], ['cstc', 'Cortico-striato-thalamo-cortical circuit dysregulation', 'Dopamine involvement.'], ['tics', 'Motor and phonic tics with premonitory urges', 'Waxing and waning.'], ['comorb', 'Comorbid ADHD and OCD', 'Often more impairing than tics.']],
      clues: [['urge', 'Premonitory urge', 'tics', 'Characteristic.'], ['wax', 'Changing tics over time', 'tics', 'Course.'], ['adhd', 'Attention difficulty', 'comorb', 'Common.'], ['ocd', 'Need for things “just right”', 'comorb', 'OCD features.'], ['peak', 'Age 10', 'cstc', 'Tics often peak at 10 to 12.']],
      wrap: 'Your model predicts improvement with behavioral therapy (CBIT), and that treating ADHD may help daily life more than treating tics.',
    },
  },
  ddx: {
    junior: { options: [
      ['ts', 'Tourette syndrome', 'leading', 'Movement and sound tics for over a year.'],
      ['allergy', 'Allergies', 'possible', 'Can cause sniffing and throat clearing, but not shoulder shrugs.'],
      ['seizure', 'Seizures', 'unlikely', 'No urge, can’t be held back.'],
      ['habit', 'A habit', 'possible', 'Tics can look like habits.'],
    ] },
    senior: { options: [
      ['ts', 'Tourette syndrome', 'leading', 'Criteria met.'],
      ['ptd', 'Provisional tic disorder', 'possible', 'Under 1 year.'],
      ['chorea', 'Sydenham chorea', 'possible', 'Flowing, random, not suppressible.'],
      ['fnd', 'Functional tic-like behaviors', 'possible', 'Sudden onset in teens, often with social media exposure.'],
      ['allergy', 'Allergic rhinitis', 'possible', 'Explains sniffing only.'],
    ] },
  },
  decision: {
    junior: ['What helps Matteo?', [
      ['Teaching his class about tics, behavioral therapy that helps him manage urges, and support for focus', 'Exactly. Understanding reduces teasing.', true],
      ['Telling him to stop', 'Telling kids to stop usually makes tics worse.'],
      ['Brain surgery', 'Almost never needed.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Education, CBIT, treat ADHD and OCD, medicine (e.g., guanfacine or clonidine) only if tics impair function', 'Correct.', true],
      ['Antipsychotics first-line for all', 'Reserved for severe tics.'],
      ['EEG and MRI', 'Not needed with a typical history and normal exam.'],
    ]],
    wrap: 'Matteo learns CBIT and presents a comic about tics to his class. The teasing stops. His tics ease by middle school.',
  },
  debrief: {
    science: 'Tics come from circuits connecting the cortex, basal ganglia and thalamus that help select and filter movements. In Tourette syndrome, the filter lets unwanted movements and sounds through. Behavioral therapy trains a competing response to the urge.',
    pearl: 'Tics are suppressible, preceded by an urge and change over time. Most children with tics have no other neurologic problem.',
    uncertainty: 'Why tics usually ease in the teen years isn’t fully understood.',
    human: 'Matteo was bullied before his diagnosis. Education changed his classmates.',
    closing: 'Knowledge turns teasing into understanding.',
  },
  founder: 'Teaching point: basal ganglia circuits; tics vs chorea vs seizures. Board review: tic medications and comorbid ADHD/OCD.',
});

export const SYDENHAM = makeCase({
  code: 'CASE-139', slug: 'sydenham', room: 'brain-nerve-center',
  title: 'Dancing Hands', summary: 'Two months after a sore throat, Naledi’s hands won’t stay still, her handwriting is messy and she cries easily. Strep is back in the story.',
  specialty: 'Pediatric Neurology', system: BN, minutes: [15, 25],
  patient: { name: 'Naledi Dlamini', age: 9, concern: 'Jerky movements she can’t control and mood changes', interests: ['Choir', 'Painting'] },
  art: 'a 9-year-old South African girl in a neurology clinic trying to hold her hands still while they make small random movements, a paint brush on the table, her mother comforting her, a neurologist observing',
  opening: {
    scene: 'Naledi had a sore throat in the spring that wasn’t treated. Two months later, her hands and face started making quick, random, flowing movements. Her handwriting fell apart and she cries over small things.',
    dialogue: 'My hands dance by themselves. And I keep crying and I don’t know why.',
    narrator: 'Strep can affect the brain as well as the heart and joints.',
    narratorRole: 'Pediatric neurologist',
  },
  history: {
    min: 3,
    q: [
      ['Did you have a sore throat recently?', 'Two months ago, and it got better by itself.', 'Chorea can appear months after strep.'],
      ['Can you hold the movements still?', 'Not really. They’re random.', 'Chorea isn’t suppressible like tics.'],
      ['Has your mood changed?', 'I cry a lot and feel worried.', 'Emotional changes are common in Sydenham chorea.'],
      ['Any joint pain or chest pain?', 'My knees hurt last month.', 'Other rheumatic fever features may be present.'],
      ['Any medicines?', 'No.', 'Some medicines cause chorea.'],
    ],
  },
  exam: {
    text: 'The neurologist examines Naledi.',
    f: [['Movements', 'Brief, random, flowing in hands and face', 'abnormal'], ['Grip', 'Squeezes and releases (milkmaid grip)', 'abnormal'], ['Tongue', 'Darts in and out when held out', 'abnormal'], ['Heart', 'Soft murmur at the apex', 'abnormal'], ['Strength', 'Normal', 'normal']],
    junior: ['How is chorea different from tics?', [
      ['Chorea is random and flowing and can’t be held back; tics repeat and can be briefly held back', 'Right.', true],
      ['They’re the same', 'They look and work differently.'],
      ['Chorea is always on one side', 'It can be on one or both sides.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Sydenham chorea (a major criterion of acute rheumatic fever) with possible carditis', 'Correct. Get an echocardiogram.', true],
      ['Tourette syndrome', 'Chorea isn’t preceded by urges.'],
      ['Wilson disease', 'Consider in teens with liver disease and psychiatric symptoms.'],
    ]],
  },
  model: {
    junior: {
      layers: [['strep', 'An untreated strep throat', 'Two months ago.'], ['ab', 'Antibodies against strep mistake brain cells for strep', 'Molecular mimicry.'], ['bg', 'A movement-control area is affected', 'Basal ganglia.'], ['signs', 'Random movements and mood changes', 'What we see.']],
      clues: [['throat', 'Sore throat 2 months ago', 'strep', 'The trigger.'], ['dance', 'Dancing hands', 'bg', 'Chorea.'], ['cry', 'Crying easily', 'bg', 'The same area affects emotions.'], ['murmur', 'New heart murmur', 'ab', 'The same antibodies affect the heart.'], ['aso', 'High strep antibody', 'ab', 'Evidence of strep.']],
      wrap: 'An untreated strep throat taught Naledi’s immune system to make antibodies that mistake brain cells for strep. They affect a movement-control area, causing dancing hands and mood changes, and they can affect the heart too.',
    },
    senior: {
      layers: [['gas', 'Group A strep infection', 'Weeks to months earlier.'], ['mim', 'Cross-reactive antibodies to basal ganglia', 'Molecular mimicry.'], ['chorea', 'Chorea and neuropsychiatric symptoms', 'Emotional lability, OCD.'], ['arf', 'Acute rheumatic fever', 'Check for carditis.']],
      clues: [['latency', 'Two-month latency', 'gas', 'Chorea can be delayed.'], ['milk', 'Milkmaid grip, darting tongue', 'chorea', 'Classic signs.'], ['emo', 'Emotional lability', 'chorea', 'Neuropsychiatric.'], ['mr', 'Mitral regurgitation on echo', 'arf', 'Carditis.'], ['aso', 'Elevated anti-DNase B', 'mim', 'Prior strep.']],
      wrap: 'Your model predicts that penicillin prophylaxis for years will prevent recurrences, and that chorea usually resolves in months.',
    },
  },
  ddx: {
    junior: { options: [
      ['syd', 'Chorea after strep (Sydenham)', 'leading', 'Sore throat, random movements, mood changes.'],
      ['tics', 'Tics', 'possible', 'Tics repeat and can be held back.'],
      ['lupus', 'Lupus', 'possible', 'Can cause chorea too.'],
      ['meds', 'Medicine side effect', 'unlikely', 'She takes no medicines.'],
    ] },
    senior: { options: [
      ['sc', 'Sydenham chorea', 'leading', 'Classic.'],
      ['sle', 'SLE or antiphospholipid syndrome', 'possible', 'Check ANA.'],
      ['wilson', 'Wilson disease', 'possible', 'Older, liver involvement.'],
      ['drug', 'Drug-induced chorea', 'unlikely', 'No exposure.'],
      ['hd', 'Juvenile Huntington disease', 'unlikely', 'Family history, rigidity.'],
    ] },
  },
  labs: { r: [['Anti-DNase B', 'High', '', 'normal', 'high'], ['Echocardiogram', 'Mild mitral regurgitation', '', '—', 'abnormal'], ['ANA', 'Negative', '', 'negative', 'normal']] },
  decision: {
    junior: ['What helps Naledi?', [
      ['Penicillin now and for years after, heart checkups, and support for her mood while the movements fade', 'Exactly.', true],
      ['Ignore it', 'Her heart needs protecting.'],
      ['Seizure medicine only', 'This isn’t epilepsy.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Eradicate strep, long-term secondary prophylaxis, echo follow-up, symptomatic treatment for disabling chorea, school support', 'Correct.', true],
      ['Short antibiotic course alone', 'Needs secondary prophylaxis.'],
      ['Antipsychotics as first-line for mild chorea', 'Reserved for severe cases.'],
    ]],
    wrap: 'Naledi’s movements fade over four months. She returns to choir and paints a mural about strep prevention for her school nurse’s office.',
  },
  debrief: {
    science: 'Rheumatic fever happens when antibodies made against strep cross-react with the body. In Sydenham chorea, they target the basal ganglia, which filter movements and help regulate emotions.',
    pearl: 'New chorea or emotional changes in a school-age child: ask about sore throats and listen to the heart.',
    uncertainty: 'Some children have lingering emotional symptoms after the chorea fades.',
    human: 'Naledi was afraid people thought she was faking. Explaining the cause helped her teachers support her.',
    closing: 'A sore throat can echo in the brain months later.',
  },
  founder: 'Teaching point: chorea vs tics; ARF beyond the heart. Pairs with Tunde (ARF carditis, CASE-106).',
});

export const DYSTONIC = makeCase({
  code: 'CASE-140', slug: 'dystonic', room: 'emergency-department', emergency: true, seniorOnly: true,
  title: 'Stuck Looking Up', summary: 'Hours after a nausea medicine, Kasia’s neck twists and her eyes lock upward. Learn how one dose can upset the brain’s dopamine balance.',
  specialty: 'Emergency Medicine', system: BN, minutes: [15, 20],
  patient: { name: 'Kasia Kowalczyk', age: 17, concern: 'Neck twisting and eyes stuck looking up', interests: ['Volleyball', 'Nursing club'] },
  art: 'a 17-year-old white teenage girl on an emergency room stretcher with her head turned sharply to one side and her eyes rolled upward, a nurse drawing up a medication, her mother holding her hand, calm ER light',
  opening: {
    scene: 'Kasia had a stomach bug and was given a nausea medicine (metoclopramide) at urgent care. Six hours later her neck twisted to the right, her jaw tightened and her eyes locked upward. She’s scared but fully awake.',
    dialogue: 'I can’t move my eyes down. My neck keeps pulling.',
    narrator: 'Some medicines block dopamine. In some people, one dose tips the brain’s movement balance and causes sudden muscle spasms.',
    narratorRole: 'Emergency physician',
  },
  history: {
    min: 3,
    q: [
      ['What medicines did you get today?', 'A nausea medicine at urgent care.', 'Metoclopramide blocks dopamine.'],
      ['Are you awake and aware during this?', 'Yes, totally.', 'Awareness is preserved, unlike seizures.'],
      ['Any fever or stiffness all over?', 'No fever.', 'Fever and rigidity would suggest neuroleptic malignant syndrome.'],
      ['Has this happened before?', 'No.', 'First reaction.'],
      ['Any trouble breathing or swallowing?', 'No.', 'Laryngeal dystonia would be an emergency.'],
    ],
  },
  exam: {
    text: 'The doctor examines Kasia.',
    f: [['Eyes', 'Locked upward (oculogyric crisis)', 'abnormal'], ['Neck', 'Twisted to the right (torticollis)', 'abnormal'], ['Jaw', 'Clenched', 'abnormal'], ['Temperature', '37.0 °C', 'normal'], ['Mental status', 'Alert', 'normal'], ['Breathing', 'Normal', 'normal']],
    junior: ['What’s the likely cause?', [
      ['The nausea medicine blocked dopamine and caused muscle spasms', 'Right. It’s a known reaction.', true],
      ['A seizure', 'She’s fully aware.'],
      ['She’s faking', 'This is a real, treatable reaction.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Acute dystonic reaction to a dopamine D2 antagonist', 'Correct. Rapidly reversible.', true],
      ['Neuroleptic malignant syndrome', 'No fever, rigidity or autonomic instability.'],
      ['Tetanus', 'No wound; trismus is part of a broader picture.'],
    ]],
  },
  model: {
    junior: {
      layers: [['drug', 'The nausea medicine blocks dopamine', 'Dopamine helps control movement.'], ['balance', 'Dopamine and acetylcholine fall out of balance', 'In the movement-control center.'], ['spasm', 'Muscles spasm', 'Neck, jaw, eyes.'], ['fix', 'A medicine restores balance', 'Within minutes.']],
      clues: [['meto', 'Metoclopramide', 'drug', 'Dopamine blocker.'], ['eyes', 'Eyes locked up', 'spasm', 'Oculogyric crisis.'], ['neck', 'Twisted neck', 'spasm', 'Torticollis.'], ['aware', 'Fully aware', 'balance', 'Not a seizure.'], ['dph', 'Better after diphenhydramine', 'fix', 'Balance restored.']],
      wrap: 'The nausea medicine blocked dopamine in Kasia’s movement-control center, tipping the balance with acetylcholine and causing muscle spasms. A medicine that blocks acetylcholine restores the balance.',
    },
    senior: {
      layers: [['d2', 'D2 receptor blockade in the striatum', 'Metoclopramide, antipsychotics, prochlorperazine.'], ['ach', 'Relative cholinergic excess', 'Imbalance.'], ['dyst', 'Acute dystonia', 'Within hours to days.'], ['tx', 'Anticholinergic reversal', 'Diphenhydramine or benztropine.']],
      clues: [['drug', 'Recent D2 antagonist', 'd2', 'Cause.'], ['ogc', 'Oculogyric crisis', 'dyst', 'Classic.'], ['tort', 'Torticollis', 'dyst', 'Classic.'], ['afebrile', 'No fever', 'dyst', 'Not NMS.'], ['resp', 'Rapid response to diphenhydramine', 'tx', 'Confirms.']],
      wrap: 'Your model predicts resolution within minutes of IV diphenhydramine and a need for a few days of oral therapy to prevent recurrence.',
    },
  },
  ddx: {
    junior: { options: [
      ['dyst', 'Muscle spasm reaction to medicine', 'leading', 'Started after the nausea medicine.'],
      ['seizure', 'Seizure', 'possible', 'She’s aware.'],
      ['nms', 'A serious reaction with fever and stiffness', 'cantmiss', 'She has no fever.'],
      ['stroke', 'Stroke', 'unlikely', 'Doesn’t cause these spasms.'],
    ] },
    senior: { options: [
      ['adr', 'Acute dystonic reaction', 'leading', 'Classic.'],
      ['nms', 'Neuroleptic malignant syndrome', 'cantmiss', 'Fever, rigidity, high CK.'],
      ['sz', 'Focal seizure', 'possible', 'Altered awareness, EEG.'],
      ['tetanus', 'Tetanus', 'possible', 'Wound, generalized spasms.'],
      ['conv', 'Functional movement disorder', 'possible', 'Diagnosis of exclusion.'],
    ] },
  },
  decision: {
    junior: ['What helps Kasia?', [
      ['A medicine like diphenhydramine to undo the reaction, and a note to avoid that nausea medicine', 'Exactly. She’ll feel better within minutes.', true],
      ['More of the nausea medicine', 'That would worsen it.'],
      ['Seizure medicine', 'This isn’t a seizure.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['IV diphenhydramine or benztropine, then oral therapy for 2 to 3 days; document the reaction', 'Correct.', true],
      ['Haloperidol for agitation', 'Another D2 blocker would worsen it.'],
      ['Dantrolene', 'For malignant hyperthermia or severe NMS.'],
    ]],
    wrap: 'Ten minutes after IV diphenhydramine, Kasia’s neck relaxes and she can look down again. Her chart now lists metoclopramide as a medicine to avoid.',
  },
  debrief: {
    science: 'In the basal ganglia, dopamine and acetylcholine balance each other to keep movements smooth. Blocking dopamine leaves acetylcholine unopposed, and muscles can spasm. Blocking acetylcholine restores the balance.',
    pearl: 'Sudden twisting of the neck, jaw or eyes after a nausea or antipsychotic medicine: think acute dystonia. Give diphenhydramine.',
    uncertainty: 'Why only some people react to a single dose isn’t well understood; young people seem more at risk.',
    human: 'Kasia, who wants to be a nurse, now explains this reaction to her nursing club.',
    closing: 'Every medicine changes brain chemistry somewhere.',
  },
  founder: 'Senior track. Teaching point: neurotransmitter balance (dopamine and acetylcholine). Contrast with NMS. Ties to Senior Unit 7 (pharmacology).',
});

export const NF1_CASE = makeCase({
  code: 'CASE-141', slug: 'nf1', room: 'genetics-metabolism-clinic',
  title: 'Café-au-Lait Spots', summary: 'Gabe has many light brown birthmarks and freckles in his armpits. Count them and connect them to a gene that controls cell growth.',
  specialty: 'Medical Genetics', system: GM, minutes: [15, 25],
  patient: { name: 'Gabe Sullivan', age: 7, concern: 'Many light brown birthmarks', interests: ['Pokémon', 'Swimming'] },
  art: 'a 7-year-old white boy in swim shorts in a genetics clinic showing several light brown oval birthmarks on his back and freckles in his armpit, a geneticist measuring one spot with a small ruler, his mother watching',
  opening: {
    scene: 'Gabe’s mom noticed more and more light brown spots on his skin since he was a baby. Now he has freckles in his armpits too. His dad has a few soft bumps on his skin he never had checked.',
    dialogue: 'His pediatrician said to count the spots. We counted nine.',
    narrator: 'Some birthmarks are a window into genetics. Size and number matter.',
    narratorRole: 'Medical geneticist',
    speaker: 'Gabe’s mother',
  },
  history: {
    min: 3, speaker: 'Gabe’s mother',
    q: [
      ['How many spots and how big?', 'Nine, most bigger than a pencil eraser.', 'Six or more over 5 mm before puberty is a major criterion.'],
      ['Does his dad have similar spots or bumps?', 'He has spots and soft bumps on his back.', 'Autosomal dominant inheritance.'],
      ['How is his vision?', 'Fine, I think.', 'Optic pathway gliomas can affect vision.'],
      ['How is he doing in school?', 'He has trouble with attention and reading.', 'Learning differences are common in NF1.'],
      ['Any bone problems or bowing of his legs?', 'No.', 'Tibial bowing is another criterion.'],
    ],
  },
  exam: {
    text: 'The geneticist examines Gabe.',
    f: [['Café-au-lait spots', 'Nine, over 5 mm', 'abnormal'], ['Armpits and groin', 'Freckling', 'abnormal'], ['Eyes (slit lamp)', 'Two tiny tan spots on the iris (Lisch nodules)', 'abnormal'], ['Blood pressure', 'Normal', 'normal'], ['Spine', 'Straight', 'normal']],
    junior: ['How many features does Gabe need for a diagnosis?', [
      ['At least two features, and he has more than two', 'Right. Spots, freckles, iris spots and a parent with NF1.', true],
      ['Just one spot', 'Many people have a café-au-lait spot.'],
      ['Ten spots', 'It’s about the pattern, not a single number.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Neurofibromatosis type 1: six or more café-au-lait macules, axillary freckling, Lisch nodules, affected parent', 'Correct.', true],
      ['McCune-Albright syndrome', 'Large irregular coast-of-Maine spots with bone and endocrine findings.'],
      ['Normal birthmarks', 'The number and associated findings meet NF1 criteria.'],
    ]],
  },
  model: {
    junior: {
      layers: [['gene', 'A change in the NF1 gene', 'Inherited from his dad.'], ['brake', 'The gene is a brake on cell growth', 'Neurofibromin.'], ['grow', 'Some cells grow more than they should', 'Pigment cells and nerve sheath cells.'], ['signs', 'Spots, freckles and bumps', 'And tumors to watch for.']],
      clues: [['dad', 'Dad has bumps and spots', 'gene', 'Inheritance.'], ['spots', 'Nine café-au-lait spots', 'grow', 'Extra pigment cells.'], ['freckles', 'Armpit freckles', 'signs', 'Classic sign.'], ['iris', 'Spots on the iris', 'signs', 'Lisch nodules.'], ['school', 'Learning differences', 'brake', 'The gene also affects brain cells.']],
      wrap: 'Gabe inherited an NF1 gene change from his dad. The gene is normally a brake on cell growth, so some cells grow more, making spots, freckles and bumps.',
    },
    senior: {
      layers: [['nf1', 'NF1 gene (chromosome 17), autosomal dominant', 'Half are new mutations.'], ['ras', 'Loss of neurofibromin', 'Increased RAS signaling.'], ['tumor', 'Tumor predisposition', 'Neurofibromas, optic gliomas, MPNST.'], ['other', 'Other features', 'Learning disability, bone dysplasia, hypertension.']],
      clues: [['ad', 'Affected father', 'nf1', 'Inheritance.'], ['cal', 'Café-au-lait macules', 'ras', 'Melanocyte effect.'], ['lisch', 'Lisch nodules', 'ras', 'Iris hamartomas.'], ['adhd', 'Attention and reading difficulty', 'other', 'Common.'], ['eye', 'Needs yearly eye exams', 'tumor', 'Optic glioma surveillance.']],
      wrap: 'Your model predicts more neurofibromas in adolescence and the need for yearly eye exams and blood pressure checks.',
    },
  },
  ddx: {
    junior: { options: [
      ['nf1', 'Neurofibromatosis type 1', 'leading', 'Many spots, freckles, iris spots, dad affected.'],
      ['birth', 'Ordinary birthmarks', 'possible', 'One or two are common.'],
      ['mas', 'McCune-Albright syndrome', 'possible', 'Large irregular spots and bone problems.'],
    ] },
    senior: { options: [
      ['nf1', 'NF1', 'leading', 'Meets NIH criteria.'],
      ['legius', 'Legius syndrome', 'possible', 'Café-au-lait spots and freckles without tumors (SPRED1).'],
      ['mas', 'McCune-Albright', 'possible', 'Irregular macules, fibrous dysplasia, precocity.'],
      ['nf2', 'NF2', 'unlikely', 'Vestibular schwannomas; few skin spots.'],
    ] },
  },
  decision: {
    junior: ['What does Gabe need?', [
      ['Yearly checkups with eye exams and blood pressure, learning support, and watching for new bumps', 'Exactly. Most people with NF1 live full lives.', true],
      ['Remove all the spots', 'The spots are harmless.'],
      ['Nothing at all', 'Regular checks catch problems early.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Annual exam with ophthalmology, BP, growth and development; MRI only for symptoms; learning evaluation; MEK inhibitors for symptomatic plexiform neurofibromas', 'Correct.', true],
      ['Routine MRI every year', 'Not recommended without symptoms.'],
      ['Genetic testing of every family member regardless', 'Offer testing; counseling first.'],
    ]],
    wrap: 'Gabe gets reading support at school and yearly eye exams. His dad finally gets his own checkup. They swim together every Saturday.',
  },
  debrief: {
    science: 'Neurofibromin acts like a brake on the RAS growth pathway. When one copy is lost, cells derived from the neural crest, including pigment cells and nerve sheath cells, are more likely to overgrow.',
    pearl: 'Six or more café-au-lait spots larger than 5 mm in a child: think NF1 and look for freckles in the armpits and groin.',
    uncertainty: 'NF1 varies hugely, even within the same family. Predicting severity is still difficult.',
    human: 'Gabe’s dad had lived with unexplained bumps for decades. His son’s diagnosis gave him answers.',
    closing: 'Skin can show what’s happening in genes.',
  },
  founder: 'Teaching point: tumor suppressor genes, autosomal dominant with variable expression. Atlas comparison: NF1 vs NF2 vs tuberous sclerosis vs Sturge-Weber.',
});

export const TUBEROUS = makeCase({
  code: 'CASE-142', slug: 'tuberous', room: 'genetics-metabolism-clinic',
  title: 'Bumps on the Nose', summary: 'Tobias has seizures, small red bumps across his nose and cheeks, and pale patches on his skin. One genetic condition makes growths in many organs.',
  specialty: 'Medical Genetics', system: GM, minutes: [20, 30],
  patient: { name: 'Tobias Achterberg', age: 11, concern: 'Bumps on the face and seizures', interests: ['Minecraft', 'Trains'] },
  art: 'an 11-year-old white boy with small red bumps across his nose and cheeks in a butterfly pattern sitting in a genetics clinic, a doctor examining pale patches on his back with an ultraviolet lamp, his father beside him',
  opening: {
    scene: 'Tobias has had seizures since age 3. Over the past few years, small red bumps have spread across his nose and cheeks. Acne creams don’t help. He also has pale, leaf-shaped patches on his back.',
    dialogue: 'Kids think it’s acne. It’s not.',
    narrator: 'When skin, brain, heart and kidneys all show growths, think of tuberous sclerosis.',
    narratorRole: 'Medical geneticist',
  },
  history: {
    min: 3,
    q: [
      ['When did the seizures start?', 'At age 3.', 'Seizures are the most common presenting feature.'],
      ['When did the facial bumps appear?', 'Around 6, slowly spreading.', 'Angiofibromas appear in childhood.'],
      ['Any learning or behavior differences?', 'He has autism and some learning difficulties.', 'Neurodevelopmental differences are common.'],
      ['Any blood in your urine or belly pain?', 'No.', 'Kidney growths can bleed.'],
      ['Has anyone in the family had similar findings?', 'No.', 'Many cases are new mutations.'],
    ],
  },
  exam: {
    text: 'The geneticist examines Tobias.',
    f: [['Face', 'Red papules over the nose and cheeks (facial angiofibromas)', 'abnormal'], ['Back', 'Four pale leaf-shaped patches', 'abnormal'], ['Lower back', 'Thick, orange-peel textured patch (shagreen patch)', 'abnormal'], ['Nails', 'Small growth beside a toenail', 'abnormal'], ['Blood pressure', 'Normal', 'normal']],
    junior: ['Why don’t acne creams help?', [
      ['These bumps are small benign growths from a genetic condition, not acne', 'Right. They’re called angiofibromas.', true],
      ['He isn’t using them right', 'Even perfect acne care won’t work on these.'],
      ['They’re allergic bumps', 'They’re growths.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Tuberous sclerosis complex: facial angiofibromas, hypomelanotic macules, shagreen patch, ungual fibroma, epilepsy', 'Correct. Multiple major criteria.', true],
      ['Acne vulgaris', 'Wrong age and pattern.'],
      ['NF1', 'Café-au-lait spots, not ash-leaf macules.'],
    ]],
  },
  model: {
    junior: {
      layers: [['gene', 'A change in a TSC gene', 'TSC1 or TSC2.'], ['switch', 'A growth switch (mTOR) stays on', 'Cells grow in clumps.'], ['growths', 'Benign growths in many organs', 'Skin, brain, heart, kidneys, eyes.'], ['seizures', 'Brain growths cause seizures', 'And learning differences.']],
      clues: [['bumps', 'Red bumps on the nose', 'growths', 'Skin growths.'], ['pale', 'Pale leaf-shaped patches', 'growths', 'Less pigment.'], ['seizures', 'Seizures since 3', 'seizures', 'Brain tubers.'], ['mri', 'Tubers on brain MRI', 'growths', 'Brain growths.'], ['kidney', 'Kidney growths on ultrasound', 'switch', 'Overgrowth.']],
      wrap: 'Tobias has a TSC gene change that leaves a cell-growth switch turned on. Benign growths form in his skin, brain and kidneys, and the brain growths cause his seizures.',
    },
    senior: {
      layers: [['tsc', 'TSC1 or TSC2 loss', 'Hamartin or tuberin.'], ['mtor', 'Constitutive mTOR activation', 'Cell growth and proliferation.'], ['ham', 'Hamartomas in multiple organs', 'Tubers, SEGA, rhabdomyomas, angiomyolipomas.'], ['tand', 'TSC-associated neuropsychiatric disorders', 'Autism, ADHD, intellectual disability.']],
      clues: [['tsc2', 'TSC2 variant', 'tsc', 'Diagnosis.'], ['aml', 'Renal angiomyolipomas', 'ham', 'Kidney hamartomas.'], ['sega', 'Subependymal nodules', 'ham', 'Can grow into SEGA.'], ['autism', 'Autism', 'tand', 'Neuropsychiatric.'], ['face', 'Angiofibromas', 'mtor', 'Respond to topical mTOR inhibitors.']],
      wrap: 'Your model predicts response of facial lesions to topical sirolimus and the need for lifelong surveillance of brain, kidneys and lungs.',
    },
  },
  ddx: {
    junior: { options: [
      ['tsc', 'Tuberous sclerosis', 'leading', 'Facial bumps, pale patches and seizures.'],
      ['acne', 'Acne', 'unlikely', 'Doesn’t cause pale patches or seizures.'],
      ['nf1', 'NF1', 'possible', 'Brown spots, not pale ones.'],
    ] },
    senior: { options: [
      ['tsc', 'Tuberous sclerosis complex', 'leading', 'Multiple major criteria.'],
      ['acne', 'Acne vulgaris', 'unlikely', 'Comedones, puberty.'],
      ['bhd', 'Birt-Hogg-Dubé syndrome', 'possible', 'Fibrofolliculomas in adults.'],
      ['men1', 'MEN1', 'possible', 'Angiofibromas with endocrine tumors.'],
    ] },
  },
  labs: { r: [['Brain MRI', 'Cortical tubers and subependymal nodules', '', '—', 'abnormal'], ['Kidney ultrasound', 'Small angiomyolipomas both sides', '', '—', 'abnormal'], ['Genetic testing', 'TSC2 pathogenic variant', '', '—', 'abnormal']] },
  decision: {
    junior: ['What helps Tobias?', [
      ['Seizure medicine, a cream that shrinks the facial bumps, regular scans of his brain and kidneys, and school support', 'Exactly.', true],
      ['Stronger acne medicine', 'These aren’t acne.'],
      ['Surgery on every growth', 'Most are watched or treated with medicine.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Antiseizure therapy, topical sirolimus, MRI surveillance for SEGA, kidney imaging, everolimus for growing tumors, neuropsychology support', 'Correct.', true],
      ['Isotretinoin', 'Not for angiofibromas.'],
      ['No imaging', 'Surveillance is essential.'],
    ]],
    wrap: 'Topical sirolimus fades Tobias’s facial bumps over six months. He explains mTOR to his class using a Minecraft model with an “on switch stuck on.”',
  },
  debrief: {
    science: 'Tuberin and hamartin form a complex that switches off mTOR, a master controller of cell growth. Losing one lets mTOR run, so cells grow into benign clumps called hamartomas in many organs.',
    pearl: 'Ash-leaf spots, facial angiofibromas, seizures and growths in the heart or kidneys: think tuberous sclerosis.',
    uncertainty: 'mTOR inhibitors help several features, and researchers are studying whether early use can prevent epilepsy.',
    human: 'Tobias was teased about his “acne.” Learning the real cause helped him explain it to others.',
    closing: 'Understanding a pathway can turn a gene into a treatment.',
  },
  founder: 'Teaching point: mTOR pathway and targeted therapy. Pairs with Zola (infantile spasms from TSC, CASE-125).',
});
