import { makeCase } from './kit';

// Brain and nerves, part A: seizures. Values are illustrative teaching values.

const BN = 'Brain & Nerves';

export const FEBRILE_SEIZURE = makeCase({
  code: 'CASE-123', slug: 'toddler-febrile-seizure', room: 'emergency-department', emergency: true,
  title: 'Shaking With a Fever', summary: 'Eighteen-month-old Luca shook all over for two minutes when his fever spiked. His parents thought he was dying. Learn why most febrile seizures are harmless.',
  specialty: 'Pediatric Emergency Medicine', system: BN, minutes: [15, 20],
  patient: { name: 'Luca Romano', age: '18 months', concern: 'Seizure with a high fever', interests: ['Balls', 'Peekaboo'] },
  art: 'an 18-month-old Italian American toddler boy sleepy but alert in his mother’s arms in an emergency room, flushed cheeks, a nurse checking his temperature, his father looking shaken, soft ER light',
  opening: {
    scene: 'Luca had a runny nose all day. In the evening his temperature hit 40 °C, his eyes rolled back and his arms and legs shook for about two minutes. He was sleepy afterward, then started crying for his mom.',
    dialogue: 'I thought he was dying. He’s never done anything like that.',
    narrator: 'A febrile seizure is terrifying to watch, and in most cases it is harmless.',
    narratorRole: 'Pediatric emergency physician',
    speaker: 'Luca’s father',
  },
  history: {
    min: 3, speaker: 'Luca’s parents',
    q: [
      ['How long did the shaking last?', 'About two minutes.', 'Under 15 minutes is one feature of a simple febrile seizure.'],
      ['Did both sides shake?', 'Yes, his whole body.', 'Generalized, not focal.'],
      ['Has he had more than one today?', 'Just one.', 'One seizure in 24 hours fits a simple febrile seizure.'],
      ['Is he back to normal now?', 'Yes, he’s playing with my keys.', 'Quick return to baseline is reassuring.'],
      ['Has anyone in the family had febrile seizures?', 'His dad did as a toddler.', 'Febrile seizures run in families.'],
      ['Is he vaccinated?', 'Yes, all up to date.', 'Lowers the chance of serious bacterial infection.'],
    ],
  },
  exam: {
    text: 'The doctor examines Luca.',
    f: [['Temperature', '39.6 °C', 'high'], ['Mental status', 'Alert, playing', 'normal'], ['Neck', 'Moves freely, no stiffness', 'normal'], ['Ears', 'Right eardrum red', 'note'], ['Neurologic exam', 'Normal, moves all limbs equally', 'normal'], ['Soft spot', 'Flat', 'normal']],
    junior: ['What tells you this is probably not dangerous?', [
      ['He shook for under 15 minutes, only once, and is now back to normal', 'Right. Those are the features of a simple febrile seizure.', true],
      ['He had a high fever', 'Fever is the trigger, not the reassurance.'],
      ['His dad had one too', 'Family history makes it more likely, but his exam is what reassures.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Simple febrile seizure with otitis media: generalized, under 15 minutes, single episode, normal exam, age 6 months to 5 years', 'Correct. No lumbar puncture, EEG or imaging needed.', true],
      ['Meningitis', 'Well-appearing, no meningeal signs, vaccinated; LP not routinely needed.'],
      ['Epilepsy', 'A febrile seizure isn’t epilepsy.'],
    ]],
  },
  model: {
    junior: {
      layers: [['young', 'A young brain is still developing', 'More easily triggered.'], ['fever', 'A fever rose quickly', 'From an ear infection.'], ['spark', 'Brain cells fired together', 'A seizure.'], ['stop', 'It stopped on its own', 'No lasting harm.']],
      clues: [['age', 'Age 18 months', 'young', 'Peak age for febrile seizures.'], ['temp', 'Fever of 40 °C', 'fever', 'The trigger.'], ['ear', 'Red eardrum', 'fever', 'The source of the fever.'], ['shake', 'Two minutes of shaking', 'spark', 'Neurons firing together.'], ['play', 'Playing now', 'stop', 'Back to normal.'], ['dad', 'Dad had them', 'young', 'Inherited tendency.']],
      wrap: 'Luca’s young brain is more easily triggered. A fast-rising fever from an ear infection made his brain cells fire together for two minutes, then it stopped with no lasting harm.',
    },
    senior: {
      layers: [['gen', 'Genetic susceptibility', 'Family history in many cases.'], ['dev', 'Developmental window', 'Immature inhibitory networks, age 6 months to 5 years.'], ['trigger', 'Febrile illness', 'Often viral; here otitis media.'], ['simple', 'Simple febrile seizure', 'Generalized, under 15 minutes, once in 24 hours.']],
      clues: [['fh', 'Father had febrile seizures', 'gen', 'Heritability.'], ['age', '18 months', 'dev', 'Peak incidence.'], ['aom', 'Acute otitis media', 'trigger', 'Febrile source.'], ['dur', '2 minutes, generalized', 'simple', 'Criteria.'], ['exam', 'Normal neuro exam', 'simple', 'No focal deficits.']],
      wrap: 'Your model predicts about a 30% chance of another febrile seizure with future fevers and only a slightly higher risk of later epilepsy.',
    },
  },
  ddx: {
    junior: { options: [
      ['fs', 'Seizure from a fever (febrile seizure)', 'leading', 'Age, fever, short seizure, back to normal.'],
      ['mening', 'Meningitis', 'cantmiss', 'Stiff neck, very sleepy, or not back to normal. Luca is fine.'],
      ['epi', 'Epilepsy', 'possible', 'Seizures without fever.'],
      ['shiver', 'Shivering with fever', 'possible', 'Shivering doesn’t cause eyes rolling back or unresponsiveness.'],
    ] },
    senior: { options: [
      ['sfs', 'Simple febrile seizure', 'leading', 'Meets criteria.'],
      ['cfs', 'Complex febrile seizure', 'possible', 'Focal, prolonged or recurrent within 24 hours.'],
      ['mening', 'Bacterial meningitis', 'cantmiss', 'LP if meningeal signs, ill-appearing, or unvaccinated.'],
      ['enceph', 'Encephalitis', 'cantmiss', 'Altered mental status persists.'],
      ['rigors', 'Febrile rigors', 'possible', 'No loss of consciousness.'],
    ] },
  },
  decision: {
    junior: ['What should Luca’s parents hear?', [
      ['This is common and usually harmless. Treat the ear infection, and learn what to do if it happens again', 'Exactly. Lay him on his side, time it, call 911 if it lasts over 5 minutes.', true],
      ['He has epilepsy and needs daily medicine', 'Febrile seizures don’t need daily medicine.'],
      ['Give fever medicine constantly to prevent seizures', 'Fever medicine helps comfort but doesn’t prevent febrile seizures.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Treat otitis media, reassure, seizure first-aid teaching; no LP, EEG, imaging or antiseizure medication', 'Correct.', true],
      ['EEG and MRI', 'Not indicated for simple febrile seizures.'],
      ['Scheduled antipyretics to prevent recurrence', 'Doesn’t reduce recurrence.'],
    ]],
    wrap: 'Luca goes home on amoxicillin. His parents leave with a printed seizure plan taped to the fridge. He has one more febrile seizure at age 2 and none after.',
  },
  debrief: {
    science: 'A seizure is a burst of electrical activity when many neurons fire together. Young brains have fewer “brake” circuits, so a quickly rising fever can trigger one. Most children outgrow this tendency by age 5.',
    pearl: 'Seizure first aid: stay calm, time it, place the child on their side, nothing in the mouth, call 911 if it lasts more than 5 minutes or breathing is a problem.',
    uncertainty: 'Why some children have febrile seizures and others don’t isn’t fully understood.',
    human: 'Luca’s parents were terrified. Calm, clear explanation is a powerful treatment for families.',
    closing: 'Sometimes the most important thing a healer does is explain.',
  },
  founder: 'Teaching point: simple vs complex febrile seizure; seizure first aid (everyone should learn). From the neurology board review: recurs in about 30%, no workup or treatment needed.',
});

export const DAYDREAM_ABSENCE = makeCase({
  code: 'CASE-124', slug: 'daydream-absence', room: 'brain-nerve-center',
  title: 'The Daydreamer', summary: 'Clara’s teacher says she “zones out” dozens of times a day. Breathing fast for three minutes may reveal the answer.',
  specialty: 'Pediatric Neurology', system: BN, minutes: [15, 25],
  patient: { name: 'Clara Nwosu', age: 7, concern: 'Staring spells many times a day', interests: ['Reading', 'Jump rope'] },
  art: 'a 7-year-old Nigerian American girl with puffs sitting at a desk in a neurology clinic with EEG wires on her head, blowing on a pinwheel while a neurologist watches the EEG screen, her mother nearby, bright clinic',
  opening: {
    scene: 'Clara’s teacher says she stares blankly for a few seconds many times a day, sometimes with fluttering eyelids, then picks up right where she left off. Her grades are slipping.',
    dialogue: 'I don’t know I’m doing it. Everyone says I’m daydreaming.',
    narrator: 'Not every seizure involves shaking. Some last only seconds and look like daydreaming.',
    narratorRole: 'Pediatric neurologist',
  },
  history: {
    min: 3, speaker: 'Clara and her mother',
    q: [
      ['How long do the spells last?', 'Just a few seconds.', 'Absence seizures usually last under 20 seconds.'],
      ['Can you get her attention by touching her?', 'No, she doesn’t respond.', 'Daydreaming can be interrupted; absence seizures can’t.'],
      ['How many times a day?', 'Her teacher counted over 30.', 'Many daily episodes are typical.'],
      ['Does she know afterward?', 'No, she just keeps going.', 'No confusion afterward.'],
      ['Any other kinds of seizures?', 'No.', 'Childhood absence epilepsy usually has only absences.'],
    ],
  },
  exam: {
    text: 'The neurologist examines Clara and asks her to breathe fast for three minutes while counting.',
    f: [['Neurologic exam', 'Normal', 'normal'], ['Development', 'Normal', 'normal'], ['During fast breathing', 'At 90 seconds she stops counting and stares for 10 seconds with eyelid flutter', 'abnormal'], ['After the spell', 'Resumes counting immediately, no memory of it', 'abnormal']],
    junior: ['Why ask Clara to breathe fast?', [
      ['Fast breathing can trigger absence seizures, so the doctor can see one in clinic', 'Right. A safe way to bring out the spells.', true],
      ['To tire her out', 'It’s a provocation test.'],
      ['To check her lungs', 'It’s about the brain here.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Childhood absence epilepsy: brief frequent staring spells with eyelid flutter, provoked by hyperventilation, normal exam', 'Correct. EEG shows 3 Hz spike-and-wave.', true],
      ['ADHD inattentive type', 'Inattention can be interrupted and doesn’t cause unresponsiveness.'],
      ['Focal impaired awareness seizures', 'Longer, with automatisms and postictal confusion.'],
    ]],
  },
  model: {
    junior: {
      layers: [['circuit', 'A brain circuit between thalamus and cortex', 'It sets a rhythm.'], ['rhythm', 'The circuit falls into a 3-per-second rhythm', 'For a few seconds.'], ['pause', 'Awareness pauses', 'She stares.'], ['resume', 'It stops and she resumes', 'No confusion afterward.']],
      clues: [['stare', 'Staring spells', 'pause', 'Awareness interrupted.'], ['touch', 'Can’t be interrupted by touch', 'pause', 'Not daydreaming.'], ['breath', 'Triggered by fast breathing', 'rhythm', 'Changes in carbon dioxide trigger the rhythm.'], ['eeg', '3 Hz spike-and-wave on EEG', 'rhythm', 'The signature.'], ['resume', 'Keeps counting afterward', 'resume', 'No postictal state.']],
      wrap: 'A circuit deep in Clara’s brain falls into a 3-per-second rhythm for a few seconds, pausing her awareness. Then it stops and she resumes without confusion.',
    },
    senior: {
      layers: [['tc', 'Thalamocortical circuit', 'T-type calcium channels.'], ['swd', 'Generalized 3 Hz spike-and-wave', 'Hypersynchronous oscillation.'], ['loss', 'Brief loss of awareness', 'No postictal phase.'], ['tx', 'Ethosuximide blocks T-type calcium channels', 'First-line.']],
      clues: [['hv', 'Provoked by hyperventilation', 'swd', 'Hypocapnia triggers.'], ['eeg', '3 Hz spike-and-wave', 'swd', 'Diagnostic.'], ['blink', 'Eyelid flutter', 'loss', 'Typical feature.'], ['age', 'Age 7', 'tc', 'Typical onset 4 to 10 years.'], ['exam', 'Normal development', 'tc', 'Idiopathic generalized epilepsy.']],
      wrap: 'Your model predicts a normal MRI (not needed), control with ethosuximide and a good chance of outgrowing it by adolescence.',
    },
  },
  ddx: {
    junior: { options: [
      ['abs', 'Absence seizures', 'leading', 'Brief stares, can’t be interrupted, triggered by fast breathing.'],
      ['day', 'Daydreaming', 'possible', 'Can be interrupted by touch.'],
      ['adhd', 'Attention problems (ADHD)', 'possible', 'Doesn’t cause unresponsive spells.'],
      ['hearing', 'Hearing problem', 'possible', 'Might look like not paying attention.'],
    ] },
    senior: { options: [
      ['cae', 'Childhood absence epilepsy', 'leading', 'Classic.'],
      ['focal', 'Focal impaired awareness seizures', 'possible', 'Longer, automatisms, confusion after.'],
      ['jae', 'Juvenile absence epilepsy', 'possible', 'Older onset, less frequent.'],
      ['adhd', 'ADHD inattentive type', 'possible', 'Interruptible.'],
      ['glut1', 'GLUT1 deficiency', 'possible', 'Consider if onset before age 4.'],
    ] },
  },
  labs: { title: 'EEG', both: true, r: [['EEG', 'Generalized 3 Hz spike-and-wave during the spell', '', '—', 'abnormal']] },
  decision: {
    junior: ['What will help Clara?', [
      ['A daily medicine that stops the spells, and telling her teacher so she isn’t blamed for daydreaming', 'Exactly. Many children outgrow it.', true],
      ['Tell her to pay attention', 'She can’t control these spells.'],
      ['Brain surgery', 'Not needed for absence epilepsy.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Ethosuximide first-line; school plan; swimming with supervision; reassess for remission', 'Correct. Valproate is an alternative.', true],
      ['Carbamazepine', 'Can worsen absence seizures.'],
      ['MRI before treating', 'Not required with a typical picture.'],
    ]],
    wrap: 'On ethosuximide, Clara’s spells stop within weeks. Her reading level jumps by a grade. Her teacher says she’s “a whole new student.”',
  },
  debrief: {
    science: 'Absence seizures come from a rhythm between the thalamus and the cortex. Breathing fast lowers carbon dioxide, which makes neurons more excitable and can trigger the rhythm.',
    pearl: 'A child who “zones out” many times a day and can’t be interrupted may be having absence seizures. Try hyperventilation in clinic.',
    uncertainty: 'Some children with absence epilepsy have learning or attention difficulties even after seizures stop.',
    human: 'Clara was punished for “not listening.” A diagnosis turned blame into understanding.',
    closing: 'Some seizures whisper. Healers learn to listen.',
  },
  founder: 'Teaching point: thalamocortical rhythms; provocation with hyperventilation. From the neurology board review: onset 5 to 7, 3 Hz, ethosuximide.',
});

export const BABY_SPASMS = makeCase({
  code: 'CASE-125', slug: 'baby-spasms', room: 'brain-nerve-center', emergency: true,
  title: 'Clusters of Jerks', summary: 'Five-month-old Zola has clusters of sudden jerks when she wakes up, and she has stopped smiling. Time matters for this one.',
  specialty: 'Pediatric Neurology', system: BN, minutes: [20, 30],
  patient: { name: 'Zola Okafor-Lee', age: '5 months', concern: 'Clusters of jerking movements and lost skills', interests: [] },
  art: 'a 5-month-old baby girl lying on a neurology clinic exam table with EEG electrodes on her head, her mother holding a phone showing a video of the baby’s jerking clusters, a neurologist watching the video carefully, calm clinical light',
  opening: {
    scene: 'For two weeks, Zola has had clusters of sudden jerks: her head drops, arms fly up, then a pause, then again, maybe 20 times in a row, usually when she wakes. She used to smile and coo, but she has stopped.',
    dialogue: 'I thought it was colic, or a startle. But she doesn’t smile anymore.',
    narrator: 'Infantile spasms are a seizure emergency. Every week of delay can affect development.',
    narratorRole: 'Pediatric neurologist',
    speaker: 'Zola’s mother',
  },
  history: {
    min: 3, speaker: 'Zola’s mother',
    q: [
      ['When do the episodes happen?', 'Mostly right after she wakes up.', 'Spasms cluster on awakening.'],
      ['Did you record a video?', 'Yes, here.', 'Videos are hugely helpful for diagnosis.'],
      ['Has she lost any skills?', 'She stopped smiling and following my face.', 'Developmental regression is a key sign.'],
      ['Any birthmarks on her skin?', 'A few white patches on her back.', 'Ash-leaf spots suggest tuberous sclerosis.'],
      ['Were there problems at birth?', 'No.', 'Birth injury is another common cause.'],
    ],
  },
  exam: {
    text: 'The neurologist examines Zola, including with a special ultraviolet lamp.',
    f: [['Social smile', 'Absent', 'abnormal'], ['Visual tracking', 'Poor', 'abnormal'], ['Skin under UV (Wood) lamp', 'Three white, leaf-shaped patches', 'abnormal'], ['Head size', 'Normal', 'normal'], ['Tone', 'Mildly low', 'note']],
    junior: ['Why is the lost smile so important?', [
      ['It means the seizures are disturbing her brain’s development', 'Right. That’s why fast treatment matters.', true],
      ['She’s just tired', 'Losing skills is never just tiredness.'],
      ['Babies stop smiling sometimes', 'A baby who stops smiling for weeks needs evaluation.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Infantile spasms with developmental regression; ash-leaf macules suggest tuberous sclerosis complex', 'Correct. Urgent EEG for hypsarrhythmia.', true],
      ['Benign sleep myoclonus', 'Only during sleep, no regression.'],
      ['Infant reflux (Sandifer)', 'Posturing with feeds, no clusters or regression.'],
    ]],
  },
  model: {
    junior: {
      layers: [['cause', 'A brain condition from a genetic disorder', 'Tuberous sclerosis.'], ['chaos', 'The brain’s electrical activity is chaotic', 'Even between spasms.'], ['spasm', 'Clusters of jerks', 'The visible seizures.'], ['dev', 'Learning and skills stall', 'Lost smile.']],
      clues: [['patches', 'White leaf-shaped patches', 'cause', 'Clues to tuberous sclerosis.'], ['eeg', 'Chaotic EEG pattern', 'chaos', 'Hypsarrhythmia.'], ['clusters', 'Clusters on waking', 'spasm', 'Typical timing.'], ['smile', 'Stopped smiling', 'dev', 'Regression.']],
      wrap: 'Tuberous sclerosis caused growths in Zola’s brain. Her brain’s electrical activity became chaotic, causing clusters of spasms and stalling her development.',
    },
    senior: {
      layers: [['tsc', 'Tuberous sclerosis complex (TSC1/TSC2)', 'mTOR overactivity, cortical tubers.'], ['hyps', 'Hypsarrhythmia', 'Chaotic high-voltage EEG.'], ['is', 'Epileptic spasms in clusters', 'West syndrome triad.'], ['enc', 'Epileptic encephalopathy', 'Regression from ongoing activity.']],
      clues: [['ash', 'Ash-leaf macules', 'tsc', 'Major criterion.'], ['mri', 'Cortical tubers on MRI', 'tsc', 'Structural cause.'], ['eeg', 'Hypsarrhythmia', 'hyps', 'Diagnostic.'], ['wake', 'Clusters on awakening', 'is', 'Typical.'], ['regress', 'Lost social smile', 'enc', 'Encephalopathy.']],
      wrap: 'Your model predicts that vigabatrin (first-line in tuberous sclerosis) can stop spasms and improve outcomes the earlier it starts.',
    },
  },
  ddx: {
    junior: { options: [
      ['is', 'Infantile spasms', 'leading', 'Clusters of jerks on waking and lost skills.'],
      ['colic', 'Colic', 'unlikely', 'Crying, not clusters of jerks.'],
      ['startle', 'Normal startle reflex', 'possible', 'Happens with noises, without lost skills.'],
      ['reflux', 'Reflux', 'possible', 'Arching with feeds.'],
    ] },
    senior: { options: [
      ['ws', 'West syndrome (infantile spasms) from TSC', 'leading', 'Triad plus skin findings.'],
      ['bsm', 'Benign neonatal sleep myoclonus', 'possible', 'Only in sleep, normal development.'],
      ['sandifer', 'Sandifer syndrome', 'possible', 'Reflux-related posturing.'],
      ['iem', 'Metabolic cause', 'possible', 'Consider if no structural cause.'],
      ['hie', 'Prior brain injury', 'possible', 'Common cause, not in her history.'],
    ] },
  },
  labs: { title: 'Tests', both: true, r: [
    ['EEG', 'Hypsarrhythmia (chaotic high-voltage pattern)', '', '—', 'abnormal'],
    ['Brain MRI', 'Several cortical tubers', '', '—', 'abnormal'],
    ['Echocardiogram', 'Small heart tumor (rhabdomyoma)', '', '—', 'abnormal'],
    ['Genetic testing', 'TSC2 pathogenic variant', '', '—', 'abnormal'],
  ] },
  decision: {
    junior: ['What does Zola need, and how fast?', [
      ['A seizure medicine started right away, plus care for tuberous sclerosis in her heart, kidneys and eyes', 'Exactly. Every week counts.', true],
      ['Wait and see if she outgrows it', 'Waiting can harm her development.'],
      ['Treat only the skin spots', 'The brain is the urgent part.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Start vigabatrin promptly; TSC surveillance (kidneys, heart, eyes); early intervention therapy; genetic counseling', 'Correct. ACTH or steroids are first-line for most other causes.', true],
      ['Levetiracetam alone', 'Not first-line for infantile spasms.'],
      ['Repeat EEG in 3 months before treating', 'Delay worsens outcome.'],
    ]],
    wrap: 'On vigabatrin, Zola’s spasms stop within a week. A month later she smiles at her mom again, the best moment of her family’s year.',
  },
  debrief: {
    science: 'Infantile spasms are a severe seizure type in infancy, with a chaotic EEG called hypsarrhythmia. The ongoing abnormal activity interferes with learning. Causes include brain malformations, injuries, genetic syndromes like tuberous sclerosis, and metabolic disorders.',
    pearl: 'Clusters of brief jerks in an infant, especially on waking, with lost skills: same-week EEG. Ask families for videos.',
    uncertainty: 'Even with fast treatment, outcomes vary. Research continues on the best first medicine.',
    human: 'Zola’s mother had been told “it’s probably colic.” Her video changed everything.',
    closing: 'A parent’s phone video can be a powerful diagnostic tool.',
  },
  founder: 'Teaching point: epileptic encephalopathy and time-sensitive treatment; West syndrome triad. Atlas: vigabatrin for TSC, ACTH otherwise.',
});

export const NOAH_ROLANDIC = makeCase({
  code: 'CASE-126', slug: 'noah-rolandic', room: 'brain-nerve-center',
  title: 'Gurgling in the Night', summary: 'Kwabena’s parents find him at night drooling, unable to talk and with one side of his face twitching. By breakfast he’s fine. Meet the most common childhood epilepsy.',
  specialty: 'Pediatric Neurology', system: BN, minutes: [15, 20],
  patient: { name: 'Kwabena Asare', age: 8, concern: 'Nighttime episodes of face twitching and drooling', interests: ['Soccer', 'Math puzzles'] },
  art: 'an 8-year-old Ghanaian American boy in pajamas sitting on his bed in the morning looking fine and cheerful, his parents looking relieved, a neurologist showing them an EEG with spikes in a clinic setting overlay, warm morning light',
  opening: {
    scene: 'Twice this month, Kwabena’s parents heard gurgling sounds at night. They found him awake, drooling, with the right side of his face twitching and unable to speak, though he seemed to understand them. It lasted a minute.',
    dialogue: 'I could hear Mom, but my mouth wouldn’t work.',
    narrator: 'Some epilepsies are scary at night and gone by morning, and children grow out of them.',
    narratorRole: 'Pediatric neurologist',
  },
  history: {
    min: 3, speaker: 'Kwabena and his parents',
    q: [
      ['When do the episodes happen?', 'Shortly after falling asleep or before waking.', 'Sleep-related timing is typical.'],
      ['Were you aware during it?', 'Yes, I could hear but not talk.', 'Awareness can be preserved.'],
      ['Has it ever spread to the whole body?', 'Once, his whole body shook.', 'Secondary generalization can occur.'],
      ['How is he doing in school?', 'Great, especially math.', 'Development is typically normal.'],
      ['Any head injuries or illnesses?', 'No.', 'Points to a self-limited epilepsy.'],
    ],
  },
  exam: {
    text: 'The neurologist examines Kwabena.',
    f: [['Neurologic exam', 'Normal', 'normal'], ['Development', 'Normal', 'normal'], ['EEG', 'Spikes over the central and temporal areas, much more during sleep', 'abnormal']],
    junior: ['What makes this epilepsy less worrying than some others?', [
      ['He’s developing normally, the seizures happen mostly at night, and most kids outgrow it by their teens', 'Right. It’s called “self-limited.”', true],
      ['It doesn’t affect him at all', 'It’s scary for families and needs a plan.'],
      ['It always needs surgery', 'Almost never.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Self-limited epilepsy with centrotemporal spikes (benign rolandic epilepsy)', 'Correct. Normal development, nocturnal focal facial seizures, characteristic EEG.', true],
      ['Absence epilepsy', 'Different EEG and semiology.'],
      ['Brain tumor', 'Normal exam and typical EEG make imaging optional.'],
    ]],
  },
  model: {
    junior: {
      layers: [['area', 'An area near the face-control strip is easily excited', 'Genetic tendency.'], ['sleep', 'Sleep makes it more active', 'Spikes increase in sleep.'], ['face', 'The face side twitches, speech stops', 'That area controls the mouth and face.'], ['outgrow', 'The brain matures and it fades', 'By the teen years.']],
      clues: [['face', 'Face twitching', 'face', 'Face motor area.'], ['drool', 'Drooling, can’t talk', 'face', 'Mouth muscles affected.'], ['night', 'At night', 'sleep', 'Sleep triggers it.'], ['eeg', 'Centrotemporal spikes', 'area', 'Where it starts.'], ['school', 'Normal school', 'outgrow', 'A good outlook.']],
      wrap: 'A small brain area that controls Kwabena’s face is easily excited, especially in sleep. It makes his face twitch and stops his speech, and it usually fades as his brain matures.',
    },
    senior: {
      layers: [['gen', 'Age-related genetic susceptibility', 'Self-limited focal epilepsy.'], ['rol', 'Rolandic (perisylvian) cortex', 'Face and oropharynx representation.'], ['nrem', 'NREM sleep activation', 'Spikes increase markedly.'], ['rem', 'Remission by mid-adolescence', 'Excellent prognosis.']],
      clues: [['spike', 'Centrotemporal spikes', 'rol', 'Signature EEG.'], ['onset', 'Age 8', 'gen', 'Typical 3 to 13 years.'], ['noct', 'Nocturnal events', 'nrem', 'Sleep activation.'], ['hemi', 'Hemifacial twitching, speech arrest, drooling', 'rol', 'Semiology.'], ['devel', 'Normal development', 'rem', 'Prognostic.']],
      wrap: 'Your model predicts remission by about age 16; many children don’t need medicine if seizures are infrequent.',
    },
  },
  ddx: {
    junior: { options: [
      ['bects', 'Self-limited epilepsy that kids outgrow (rolandic)', 'leading', 'Night face seizures, normal development.'],
      ['night', 'Night terrors', 'possible', 'Screaming and confused, but no face twitching.'],
      ['tumor', 'Brain tumor', 'cantmiss', 'Would usually cause other signs.'],
    ] },
    senior: { options: [
      ['selects', 'Self-limited epilepsy with centrotemporal spikes', 'leading', 'Classic.'],
      ['focal', 'Structural focal epilepsy', 'possible', 'Abnormal exam or atypical features would prompt MRI.'],
      ['cswss', 'Epileptic encephalopathy with spike-wave activation in sleep', 'cantmiss', 'Watch for cognitive regression.'],
      ['parasomnia', 'Parasomnia', 'possible', 'No focal motor features.'],
    ] },
  },
  decision: {
    junior: ['What should Kwabena’s family do?', [
      ['Learn seizure first aid, decide with the doctor whether medicine is needed, and expect him to outgrow it', 'Exactly. Many kids need no daily medicine.', true],
      ['Stop soccer', 'He can play.'],
      ['Wake him every hour at night', 'Not needed.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Shared decision: observation if seizures are infrequent, or a medicine like levetiracetam if frequent or distressing; seizure action plan', 'Correct.', true],
      ['Epilepsy surgery evaluation', 'Not appropriate.'],
      ['Ketogenic diet', 'Not needed.'],
    ]],
    wrap: 'Kwabena’s family chooses to watch and wait. He has two more nighttime seizures that year, then none. He wins his school’s math olympiad.',
  },
  debrief: {
    science: 'The motor strip runs along the side of the brain. Near its bottom sits the area that controls the face and mouth. In this epilepsy, that area is easily excited in sleep, especially during childhood.',
    pearl: 'Nighttime seizures with one-sided face twitching, drooling and speech arrest in a school-age child with normal development: think self-limited rolandic epilepsy.',
    uncertainty: 'Some children have subtle language or attention differences during the active years. Researchers study whether treatment helps.',
    human: 'Kwabena felt scared of going to sleep. His parents put a baby monitor in his room so he felt safer.',
    closing: 'Not every epilepsy is lifelong. Knowing the type changes the story.',
  },
  founder: 'Teaching point: motor homunculus and focal seizures; self-limited epilepsy. Board review: onset about 7, resolves by 16, nocturnal.',
});

export const JME_TEEN = makeCase({
  code: 'CASE-127', slug: 'jme-teen', room: 'brain-nerve-center', seniorOnly: true,
  title: 'Spilled Cereal', summary: 'Every morning, Hailey’s arms jerk and she spills her cereal. After an all-night study session, she has a big seizure. Sleep is the clue.',
  specialty: 'Pediatric Neurology', system: BN, minutes: [20, 30],
  patient: { name: 'Hailey Brennan', age: 16, concern: 'Morning jerks and a first convulsion', interests: ['Theater', 'Biology club'] },
  art: 'a 16-year-old white teenage girl with a ponytail sitting in a neurology clinic holding a cereal bowl prop, explaining with her hands, a neurologist taking notes, an EEG printout on the desk with fast spike waves, morning light',
  opening: {
    scene: 'For a year, Hailey’s arms have jerked in the mornings. She drops her toothbrush and spills cereal and blamed being clumsy. After staying up all night for finals, she had a generalized convulsion at breakfast.',
    dialogue: 'I thought I was just clumsy in the morning.',
    narrator: 'Some seizures hide in plain sight for years until a trigger, like no sleep, reveals the full picture.',
    narratorRole: 'Pediatric neurologist',
  },
  history: {
    min: 3,
    q: [
      ['When do the jerks happen?', 'Within an hour of waking.', 'Morning myoclonus is the hallmark.'],
      ['What happened the night before the big seizure?', 'I pulled an all-nighter studying.', 'Sleep deprivation is the classic trigger.'],
      ['Do flashing lights bother you?', 'Strobe lights at a concert made me feel weird.', 'Photosensitivity is common.'],
      ['Do you drink alcohol?', 'Once at a party, and I had jerks the next morning.', 'Alcohol lowers the threshold.'],
      ['Any staring spells?', 'My mom says I zone out sometimes.', 'Absence seizures can also occur.'],
    ],
  },
  exam: {
    text: 'The neurologist examines Hailey.',
    f: [['Neurologic exam', 'Normal', 'normal'], ['Development and school', 'Normal, honors student', 'normal'], ['EEG', 'Generalized fast (4 to 6 Hz) polyspike-and-wave; spikes with flashing lights', 'abnormal']],
    junior: ['What triggered the big seizure?', [
      ['Staying up all night', 'Right. Sleep loss is a powerful seizure trigger.', true],
      ['The cereal', 'The cereal is just where the jerks showed up.'],
      ['Studying too hard', 'It was the missing sleep.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Juvenile myoclonic epilepsy: morning myoclonus, GTC after sleep deprivation, photosensitivity, generalized polyspike-wave', 'Correct.', true],
      ['Provoked seizure from sleep loss only', 'The year of morning jerks indicates an epilepsy syndrome.'],
      ['Psychogenic nonepileptic events', 'EEG findings confirm epilepsy.'],
    ]],
  },
  model: {
    junior: {
      layers: [['gene', 'A genetic tendency toward generalized seizures', 'Starts in the teen years.'], ['trigger', 'Triggers lower the threshold', 'No sleep, alcohol, flashing lights.'], ['jerks', 'Morning muscle jerks', 'Myoclonic seizures.'], ['big', 'A generalized convulsion', 'When the threshold drops far enough.']],
      clues: [['cereal', 'Spilled cereal every morning', 'jerks', 'Morning myoclonus.'], ['allnight', 'All-nighter', 'trigger', 'Sleep loss.'], ['strobe', 'Strobe lights bother her', 'trigger', 'Photosensitivity.'], ['eeg', 'Fast spike-waves', 'gene', 'Generalized epilepsy.'], ['seizure', 'Convulsion at breakfast', 'big', 'The threshold crossed.']],
      wrap: 'Hailey has a genetic tendency toward seizures. Each morning it causes muscle jerks, and when she skipped a night of sleep, the threshold dropped enough for a full convulsion.',
    },
    senior: {
      layers: [['ige', 'Idiopathic generalized epilepsy', 'Polygenic.'], ['thal', 'Thalamocortical hyperexcitability', 'Fast polyspike-wave.'], ['triggers', 'State-dependent triggers', 'Awakening, sleep deprivation, alcohol, photic stimulation.'], ['course', 'Usually lifelong', 'Well controlled with medicine.']],
      clues: [['myo', 'Morning myoclonus', 'thal', 'Signature seizure type.'], ['sd', 'Sleep deprivation', 'triggers', 'Classic trigger.'], ['ppr', 'Photoparoxysmal response', 'triggers', 'Photosensitivity.'], ['eeg', '4 to 6 Hz polyspike-wave', 'thal', 'Faster than CAE.'], ['age', 'Onset in adolescence', 'ige', 'Typical.']],
      wrap: 'Your model predicts good control with valproate or levetiracetam (lamotrigine can worsen myoclonus), with likely lifelong treatment.',
    },
  },
  ddx: {
    junior: { options: [
      ['jme', 'A teen epilepsy with morning jerks (JME)', 'leading', 'Morning jerks, no-sleep trigger, light sensitivity.'],
      ['clumsy', 'Just clumsy', 'unlikely', 'Clumsiness doesn’t cause jerks only in the morning.'],
      ['provoked', 'A one-time seizure from no sleep', 'possible', 'The year of jerks says otherwise.'],
    ] },
    senior: { options: [
      ['jme', 'Juvenile myoclonic epilepsy', 'leading', 'Classic triad.'],
      ['gtca', 'Epilepsy with generalized tonic-clonic seizures alone', 'possible', 'No myoclonus.'],
      ['pme', 'Progressive myoclonic epilepsy', 'cantmiss', 'Cognitive decline and ataxia.'],
      ['pnes', 'Psychogenic nonepileptic seizures', 'possible', 'Normal EEG during events.'],
    ] },
  },
  labs: { title: 'EEG', both: true, r: [['EEG', '4 to 6 Hz generalized polyspike-and-wave; photoparoxysmal response', '', '—', 'abnormal']] },
  decision: {
    junior: ['What helps Hailey most?', [
      ['A daily seizure medicine, protecting her sleep, avoiding alcohol and learning her triggers', 'Exactly. With treatment, most people with JME do very well.', true],
      ['Nothing; it was one seizure', 'She has an epilepsy syndrome.'],
      ['Stop theater because of stage lights', 'Most stage lighting is fine; strobe effects can be avoided.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Levetiracetam (or valproate, with counseling about pregnancy risks), sleep hygiene, alcohol avoidance, driving rules per state law', 'Correct. Valproate carries high teratogenic risk for people who may become pregnant.', true],
      ['Carbamazepine', 'Can worsen myoclonic and absence seizures.'],
      ['Treat for one year and stop', 'JME usually needs long-term treatment.'],
    ]],
    wrap: 'Hailey starts levetiracetam and sets a firm bedtime during finals. She hasn’t had a seizure in a year and plays the lead in the spring musical.',
  },
  debrief: {
    science: 'Sleep stabilizes the brain’s networks. Missing sleep, alcohol and flashing lights all lower the seizure threshold. In JME, the brain is especially sensitive right after waking.',
    pearl: 'Ask every teen with a first convulsion: “Do you ever jerk or drop things in the morning?” The answer may reveal JME.',
    uncertainty: 'Choosing medicines for young women with JME involves balancing seizure control and pregnancy safety.',
    human: 'Hailey didn’t want her friends to know. Her team helped her decide who to tell and how.',
    closing: 'Sleep isn’t a luxury. It’s brain maintenance.',
  },
  founder: 'Senior track. Teaching point: seizure threshold and triggers. Cadet memory aid: the four JME triggers are the hour after waking, lost sleep, alcohol and flashing lights.',
});
