import { makeCase } from './kit';

// Brain and nerves, part F. Values are illustrative teaching values.

const BN = 'Brain & Nerves';
const GM = 'Genetics & Metabolism';

export const FRAGILE_X = makeCase({
  code: 'CASE-148', slug: 'global-delay', room: 'genetics-metabolism-clinic',
  title: 'Behind in Every Area', summary: 'Cole is 3 and behind in walking, talking and play. He avoids eye contact and flaps his hands. His grandfather has tremors. A repeating stretch of DNA connects them.',
  specialty: 'Medical Genetics', system: GM, minutes: [20, 30],
  patient: { name: 'Cole Hendricks', age: 3, concern: 'Delays in walking, talking and play', interests: ['Trucks', 'Water play'] },
  art: 'a 3-year-old white boy with a long face and large ears playing with water toys in a genetics clinic, avoiding eye contact, flapping his hands with excitement, his mother and grandfather watching, a geneticist with a family tree diagram',
  opening: {
    scene: 'Cole walked at 20 months and says about 10 words at age 3. He gets overwhelmed in crowds, avoids eye contact and flaps his hands. His mother’s father developed a tremor and balance problems in his 60s. His mom’s sister had early menopause.',
    dialogue: 'He’s behind in everything, and my dad’s tremor... could they be related?',
    narrator: 'Some genetic changes grow from one generation to the next. A family tree can reveal them.',
    narratorRole: 'Medical geneticist',
    speaker: 'Cole’s mother',
  },
  history: {
    min: 3, speaker: 'Cole’s mother',
    q: [
      ['When did he reach his milestones?', 'All of them late: sitting, walking, talking.', 'Delays across multiple areas define global developmental delay.'],
      ['How does he do with crowds and noise?', 'He covers his ears and melts down.', 'Sensory sensitivity and anxiety are common.'],
      ['Tell me about the family.', 'Dad has tremors, my sister had early menopause.', 'Premutation carriers can have tremor-ataxia or early ovarian insufficiency.'],
      ['Has he lost skills?', 'No.', 'No regression.'],
      ['Has his hearing been checked?', 'Normal last month.', 'Hearing loss excluded.'],
    ],
  },
  exam: {
    text: 'The geneticist examines Cole.',
    f: [['Face', 'Long face, prominent ears, large forehead', 'note'], ['Joints', 'Very flexible fingers', 'note'], ['Eye contact', 'Avoids, gaze aversion', 'note'], ['Hands', 'Flapping when excited', 'note'], ['Development', 'About 18-month level overall', 'low']],
    junior: ['What should be done for every child with global developmental delay?', [
      ['Genetic testing, including for fragile X', 'Right. It’s one of the most common inherited causes.', true],
      ['Nothing; he’ll catch up', 'Testing and support help.'],
      ['Brain surgery', 'Not indicated.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Fragile X syndrome likely: global delay, autistic features, characteristic features, maternal family with premutation phenotypes', 'Correct. FMR1 CGG repeat analysis.', true],
      ['Down syndrome', 'Different features; would likely be diagnosed at birth.'],
      ['Isolated autism', 'The family pattern points to fragile X.'],
    ]],
  },
  model: {
    junior: {
      layers: [['repeat', 'A stretch of DNA repeats too many times', 'CGG, CGG, CGG...'], ['grow', 'The repeat grew passing from grandpa to mom to Cole', 'It can expand when passed by a mother.'], ['off', 'The gene switches off', 'No FMRP protein.'], ['brain', 'Brain connections develop differently', 'Learning delays.']],
      clues: [['grandpa', 'Grandpa’s tremor', 'grow', 'A smaller repeat (premutation).'], ['aunt', 'Aunt with early menopause', 'grow', 'Also a premutation effect.'], ['delay', 'Delays in all areas', 'brain', 'Learning affected.'], ['flap', 'Hand flapping, gaze aversion', 'brain', 'Common features.'], ['test', '>200 CGG repeats', 'off', 'Full mutation.']],
      wrap: 'A stretch of DNA in the FMR1 gene repeats too many times. It grew from Cole’s grandpa to his mom to him, switching off the gene, so his brain connections develop differently.',
    },
    senior: {
      layers: [['fmr1', 'FMR1 CGG repeat expansion on the X chromosome', 'Over 200 = full mutation.'], ['meth', 'Hypermethylation and silencing', 'No FMRP.'], ['syn', 'Synaptic dysregulation', 'FMRP regulates synaptic protein synthesis.'], ['pre', 'Premutation disorders', 'FXTAS in older men, FXPOI in women.'], ['ant', 'Anticipation through maternal transmission', 'Premutation expands.']],
      clues: [['cgg', 'Full mutation in Cole', 'fmr1', 'Diagnosis.'], ['mom', 'Mother is a premutation carrier', 'ant', 'Expansion.'], ['fxtas', 'Grandfather with tremor-ataxia', 'pre', 'FXTAS.'], ['fxpoi', 'Aunt with early menopause', 'pre', 'FXPOI.'], ['gdd', 'Global delay', 'syn', 'Neurodevelopmental.']],
      wrap: 'Your model predicts a full mutation in Cole, a premutation in his mother, and cascade testing for relatives.',
    },
  },
  ddx: {
    junior: { options: [
      ['fx', 'Fragile X syndrome', 'leading', 'Delays plus family history of tremors and early menopause.'],
      ['autism', 'Autism alone', 'possible', 'He has autistic features, but the family pattern suggests a cause.'],
      ['down', 'Down syndrome', 'unlikely', 'Different features.'],
    ] },
    senior: { options: [
      ['fxs', 'Fragile X syndrome', 'leading', 'Classic.'],
      ['cnv', 'Other copy number variant', 'possible', 'Microarray.'],
      ['asd', 'Idiopathic autism with ID', 'possible', 'After genetic testing.'],
      ['sotos', 'Sotos syndrome', 'possible', 'Overgrowth with large head.'],
    ] },
  },
  labs: { both: true, r: [['FMR1 CGG repeat analysis', 'Over 200 repeats (full mutation)', '', 'under 45', 'abnormal'], ['Mother’s FMR1', '90 repeats (premutation)', '', 'under 45', 'abnormal']] },
  decision: {
    junior: ['What helps Cole and his family?', [
      ['Therapy for speech and development, support at school, and genetic counseling for relatives', 'Exactly. One diagnosis helps a whole family.', true],
      ['Nothing; it’s genetic', 'Therapies help a lot.'],
      ['Test only Cole', 'Relatives may want to know too.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Early intervention, speech and occupational therapy, behavioral support, treat anxiety and attention as needed, genetic counseling and cascade testing', 'Correct.', true],
      ['No further family discussion', 'Relatives benefit from counseling.'],
      ['Wait for school age to start therapy', 'Earlier is better.'],
    ]],
    wrap: 'Cole starts therapy and his mother meets with a genetic counselor. His grandfather finally understands his tremor. Cole’s new favorite word is “truck!”',
  },
  debrief: {
    science: 'In fragile X, a three-letter DNA sequence (CGG) repeats too many times. Above about 200 repeats, the gene is chemically silenced. Mid-sized repeats can expand when passed from mother to child, which is why the condition can appear suddenly in a family.',
    pearl: 'Every child with unexplained developmental delay or autism should be offered testing for fragile X and a chromosomal microarray.',
    uncertainty: 'Targeted treatments for fragile X have been tested; none has yet been approved.',
    human: 'Cole’s mother felt guilty about passing it on. Genetic counselors help families understand there’s no fault.',
    closing: 'A family tree is a diagnostic tool.',
  },
  founder: 'Teaching point: trinucleotide repeat expansion and anticipation; X-linked inheritance. Senior Unit 5 tie-in (heredity).',
});

export const NIGHT_TERRORS = makeCase({
  code: 'CASE-149', slug: 'night-terrors', room: 'childrens-clinic',
  title: 'Screaming but Asleep', summary: 'An hour after bedtime, 5-year-old Mila screams and thrashes but doesn’t recognize her parents. In the morning she remembers nothing.',
  specialty: 'General Pediatrics', system: BN, minutes: [10, 20],
  patient: { name: 'Mila Kovac', age: 5, concern: 'Screaming episodes at night', interests: ['Unicorns', 'Gymnastics'] },
  art: 'a 5-year-old Croatian American girl sitting up in bed at night with wide frightened eyes, her parents sitting calmly beside the bed in soft lamplight, a stuffed unicorn on the pillow, cozy bedroom',
  opening: {
    scene: 'About an hour after falling asleep, Mila sits up screaming, sweating, heart pounding. She doesn’t seem to see her parents and pushes them away. After ten minutes she lies back down. In the morning she remembers nothing.',
    dialogue: 'She looks terrified, but it’s like she can’t see us.',
    narrator: 'Not every nighttime episode is a nightmare or a seizure. Timing in the night is the key clue.',
    narratorRole: 'Pediatrician',
    speaker: 'Mila’s father',
  },
  history: {
    min: 3, speaker: 'Mila’s parents',
    q: [
      ['When in the night does it happen?', 'About an hour after she falls asleep.', 'Early-night events come from deep non-REM sleep.'],
      ['Does she remember it?', 'Not at all.', 'Night terrors have no memory; nightmares are remembered.'],
      ['Has her sleep changed?', 'She’s been staying up later since gymnastics started.', 'Being overtired is a common trigger.'],
      ['Any jerking, wetting or tongue biting?', 'No.', 'Would suggest seizures.'],
      ['Does anyone in the family sleepwalk?', 'Her dad did as a kid.', 'Parasomnias run in families.'],
    ],
  },
  exam: {
    text: 'The pediatrician examines Mila.',
    f: [['Exam', 'Normal', 'normal'], ['Development', 'Normal', 'normal'], ['Snoring', 'None', 'normal']],
    junior: ['How is a night terror different from a nightmare?', [
      ['Night terrors happen early in the night and kids don’t remember them; nightmares happen later and kids remember', 'Right.', true],
      ['They’re the same', 'They’re different sleep events.'],
      ['Night terrors mean something is seriously wrong', 'Usually not; they’re common and outgrown.'],
    ]],
    senior: ['How do you interpret the history?', [
      ['Sleep terrors: NREM parasomnia in the first third of the night with amnesia and autonomic arousal', 'Correct.', true],
      ['Nocturnal seizures', 'Stereotyped, often brief, may recur in clusters; consider if atypical.'],
      ['Nightmare disorder', 'REM-related, later in the night, recalled.'],
    ]],
  },
  model: {
    junior: {
      layers: [['deep', 'Deep sleep early in the night', 'Non-REM stage 3.'], ['partial', 'Part of the brain wakes, part stays asleep', 'A mixed state.'], ['fear', 'The fear system fires', 'Screaming, sweating, racing heart.'], ['forget', 'No memory', 'The thinking brain was asleep.']],
      clues: [['hour', 'An hour after bedtime', 'deep', 'Deep sleep time.'], ['blank', 'Doesn’t recognize parents', 'partial', 'Not fully awake.'], ['sweat', 'Sweating, pounding heart', 'fear', 'Body’s alarm system.'], ['morning', 'Remembers nothing', 'forget', 'Thinking brain asleep.'], ['late', 'Later bedtimes', 'deep', 'Overtired kids get deeper sleep.']],
      wrap: 'Early in the night, during deep sleep, part of Mila’s brain wakes up while the rest stays asleep. Her fear system fires, but her thinking brain is asleep, so she doesn’t remember.',
    },
    senior: {
      layers: [['n3', 'Slow-wave sleep (N3)', 'Predominant early in the night.'], ['arousal', 'Incomplete arousal', 'Disorder of arousal.'], ['auto', 'Autonomic surge', 'Tachycardia, diaphoresis.'], ['tx', 'Reduce triggers', 'Sleep deprivation, fever, stress.']],
      clues: [['timing', 'First third of the night', 'n3', 'Typical.'], ['amnesia', 'No recall', 'arousal', 'Hallmark.'], ['hr', 'Racing heart', 'auto', 'Autonomic.'], ['fh', 'Father sleepwalked', 'arousal', 'Familial.'], ['sleep', 'Later bedtimes', 'tx', 'Trigger.']],
      wrap: 'Your model predicts fewer episodes with an earlier, consistent bedtime and outgrowing them with age.',
    },
  },
  ddx: {
    junior: { options: [
      ['nt', 'Night terrors', 'leading', 'Early in the night, no memory.'],
      ['nightmare', 'Nightmares', 'possible', 'Happen later and are remembered.'],
      ['seizure', 'Seizures', 'possible', 'Usually brief and repeated the same way.'],
    ] },
    senior: { options: [
      ['st', 'Sleep terrors', 'leading', 'Classic.'],
      ['nfle', 'Nocturnal frontal lobe epilepsy', 'possible', 'Stereotyped, multiple per night, brief.'],
      ['nm', 'Nightmares', 'possible', 'REM, later night, recalled.'],
      ['osa', 'Sleep apnea triggering arousals', 'possible', 'Snoring.'],
    ] },
  },
  decision: {
    junior: ['What should Mila’s parents do during an episode?', [
      ['Keep her safe, stay calm and don’t try to wake her; it will pass', 'Exactly. Waking her can make it longer.', true],
      ['Shake her awake', 'This can prolong it.'],
      ['Take her to the ER every time', 'Not needed.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Reassurance, safety measures, regular earlier bedtime, scheduled awakenings if episodes are predictable; evaluate if atypical', 'Correct.', true],
      ['Benzodiazepines', 'Rarely needed.'],
      ['EEG for everyone', 'Not needed with typical features.'],
    ]],
    wrap: 'Mila’s bedtime moves 45 minutes earlier. The episodes drop from weekly to rare. Her parents sleep better too.',
  },
  debrief: {
    science: 'Sleep cycles through stages. Deep non-REM sleep is heaviest early in the night. In a night terror, the brain partly wakes: the fear system fires, but the thinking and memory parts stay asleep.',
    pearl: 'Don’t wake a child during a night terror; keep them safe. Being overtired is the most common trigger.',
    uncertainty: 'Why some children have many and others none isn’t fully known; genetics play a role.',
    human: 'Mila’s parents were scared something was wrong with her brain. Understanding the science calmed them.',
    closing: 'Sleep has its own biology, and healers learn its rhythms.',
  },
  founder: 'Teaching point: sleep stages and parasomnias. Good Junior Unit 3 (brain and signals) extension.',
});

export const TRANSVERSE_MYELITIS = makeCase({
  code: 'CASE-150', slug: 'transverse-myelitis', room: 'emergency-department', emergency: true, seniorOnly: true,
  title: 'Numb Below the Belly Button', summary: 'Over a day, Felix’s legs become weak and numb from his belly button down, and he can’t pee. Find the level and protect the cord.',
  specialty: 'Pediatric Neurology', system: BN, minutes: [20, 30],
  patient: { name: 'Felix Andersson', age: 14, concern: 'Leg weakness, numbness and can’t urinate', interests: ['Skiing', 'Robotics'] },
  art: 'a 14-year-old Swedish American teenage boy lying in an emergency room bed while a neurologist tests sensation on his abdomen with a cold tuning fork, a bladder scanner nearby, his mother anxious at his side',
  opening: {
    scene: 'Felix had a cold last week. Yesterday he felt a band of tightness around his belly and his legs tingled. This morning his legs are weak and numb, and he hasn’t been able to pee since last night.',
    dialogue: 'I can’t feel anything below my belly button. And I can’t pee.',
    narrator: 'When there’s a sharp line of numbness across the body, the problem is in the spinal cord at that level.',
    narratorRole: 'Pediatric neurologist',
  },
  history: {
    min: 3,
    q: [
      ['When did symptoms start?', 'Yesterday, getting worse fast.', 'Hours to days fits transverse myelitis.'],
      ['Any back injury?', 'No.', 'Trauma is another cause.'],
      ['Can you pee?', 'Not since last night.', 'Bladder dysfunction points to the spinal cord.'],
      ['Any vision loss or eye pain?', 'No.', 'Would suggest neuromyelitis optica or MS.'],
      ['Recent illness or vaccines?', 'A cold last week.', 'Post-infectious immune attack.'],
    ],
  },
  exam: {
    text: 'The neurologist examines Felix.',
    f: [['Sensory level', 'Reduced feeling below T10 (belly button)', 'abnormal'], ['Leg strength', 'Weak', 'abnormal'], ['Leg reflexes', 'Reduced now', 'note'], ['Bladder scan', '800 mL retained', 'abnormal'], ['Arms', 'Normal', 'normal']],
    junior: ['Why does the line of numbness at the belly button matter?', [
      ['It points to the exact level of the spinal cord that’s injured', 'Right. Everything below that level is affected.', true],
      ['It’s where his shirt sits', 'It’s a neurologic level.'],
      ['It means a skin problem', 'It’s a nerve signal problem.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Acute transverse myelitis at about T10 with bladder retention; urgent MRI of the spine to exclude compression', 'Correct. Compression must be ruled out first.', true],
      ['Guillain-Barré syndrome', 'No sensory level and usually no early bladder retention.'],
      ['Functional weakness', 'Objective bladder retention and level argue against.'],
    ]],
  },
  model: {
    junior: {
      layers: [['virus', 'A cold triggered the immune system', 'Last week.'], ['attack', 'The immune system attacked a section of spinal cord', 'Inflammation across the cord.'], ['block', 'Signals can’t pass that section', 'Up or down.'], ['below', 'Everything below is affected', 'Legs, feeling, bladder.']],
      clues: [['cold', 'Cold last week', 'virus', 'Trigger.'], ['band', 'Band around his belly', 'attack', 'Inflamed level.'], ['level', 'Numb below belly button', 'block', 'Level of injury.'], ['pee', 'Can’t pee', 'below', 'Bladder nerves.'], ['mri', 'MRI shows a swollen section', 'attack', 'Inflammation.']],
      wrap: 'After a cold, Felix’s immune system attacked a section of his spinal cord. Signals can’t pass that section, so his legs, feeling and bladder below it are affected.',
    },
    senior: {
      layers: [['imm', 'Post-infectious immune-mediated inflammation', 'Or part of MS, NMOSD, MOGAD.'], ['cord', 'Inflammatory lesion across the cord', 'Thoracic level.'], ['tracts', 'Motor, sensory and autonomic tracts', 'Bilateral deficits.'], ['shock', 'Spinal shock', 'Early hyporeflexia, later spasticity.']],
      clues: [['uri', 'Recent URI', 'imm', 'Trigger.'], ['lev', 'T10 sensory level', 'cord', 'Lesion level.'], ['ret', 'Urinary retention', 'tracts', 'Autonomic.'], ['refl', 'Reduced reflexes now', 'shock', 'Early phase.'], ['mri', 'T2 lesion with enhancement', 'cord', 'Confirms.']],
      wrap: 'Your model predicts no compression on MRI, CSF pleocytosis, and improvement with high-dose steroids; test for AQP4 and MOG antibodies.',
    },
  },
  ddx: {
    junior: { options: [
      ['tm', 'Spinal cord inflammation (transverse myelitis)', 'leading', 'Numb level, weak legs, can’t pee.'],
      ['compress', 'Something pressing on the spinal cord', 'cantmiss', 'A tumor, abscess or bleed must be ruled out with MRI.'],
      ['gbs', 'Guillain-Barré syndrome', 'possible', 'No numb level usually.'],
    ] },
    senior: { options: [
      ['tm', 'Idiopathic transverse myelitis', 'leading', 'After excluding others.'],
      ['comp', 'Compressive myelopathy', 'cantmiss', 'Epidural abscess, tumor, hematoma.'],
      ['nmo', 'NMOSD or MOGAD', 'possible', 'Longitudinally extensive lesion; antibodies.'],
      ['ms', 'Multiple sclerosis', 'possible', 'Brain lesions, oligoclonal bands.'],
      ['vasc', 'Spinal cord infarct', 'possible', 'Sudden onset.'],
    ] },
  },
  labs: { r: [['MRI spine', 'Swollen, inflamed cord at T8 to T10, no compression', '', '—', 'abnormal'], ['MRI brain', 'Normal', '', '—', 'normal'], ['CSF white cells', '42', '/µL', 'under 5', 'high'], ['AQP4 and MOG antibodies', 'Negative', '', 'negative', 'normal']] },
  decision: {
    junior: ['What helps Felix?', [
      ['A catheter to empty his bladder, strong anti-inflammatory medicine, and rehab', 'Exactly. Many teens recover a lot of function.', true],
      ['Wait and see', 'Early treatment matters.'],
      ['Antibiotics', 'This is inflammation, not infection.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['High-dose IV methylprednisolone, plasma exchange if not improving, bladder catheterization, DVT prevention, rehabilitation', 'Correct.', true],
      ['Discharge after catheter', 'Needs inpatient treatment.'],
      ['Skip MRI and give steroids', 'Must exclude compression first.'],
    ]],
    wrap: 'After steroids and plasma exchange, Felix slowly regains leg strength. After two months of rehab he walks with a cane, and by next winter he’s back on the ski slopes.',
  },
  debrief: {
    science: 'The spinal cord carries motor signals down and sensory signals up. Inflammation across one section blocks both, so everything below that level is affected, including bladder control.',
    pearl: 'A sensory level plus weakness and bladder problems means spinal cord: get an urgent MRI to exclude compression.',
    uncertainty: 'Some children with transverse myelitis later develop MS or NMOSD; antibody testing helps predict.',
    human: 'Felix feared he’d never ski again. Rehab therapists set goals he could see himself reaching.',
    closing: 'One level of the cord can change the whole body below it.',
  },
  founder: 'Senior track. Teaching point: spinal cord anatomy and dermatomes. Contrast with GBS (CASE-129).',
});

export const RETT = makeCase({
  code: 'CASE-151', slug: 'rett', room: 'genetics-metabolism-clinic',
  title: 'Hands That Wring', summary: 'Hazel developed normally until 18 months, then lost her words and hand skills. Now she wrings her hands constantly. One gene on the X chromosome explains it.',
  specialty: 'Medical Genetics', system: GM, minutes: [20, 30],
  patient: { name: 'Hazel Whitfield', age: '2 and a half', concern: 'Lost words and hand skills, constant hand-wringing', interests: ['Music', 'Being held'] },
  art: 'a 2-and-a-half-year-old girl with bright eyes sitting in her mother’s lap in a genetics clinic, her hands clasped in a hand-wringing motion at her mouth, smiling at music from a small speaker, a geneticist gently observing',
  opening: {
    scene: 'Hazel said “mama,” “dog” and “up” and used a spoon at 15 months. Around 18 months she stopped talking, lost the use of her hands for picking up toys and began wringing them at her mouth. She loves music and looking at faces.',
    dialogue: 'It’s like she went backward. She used to feed herself.',
    narrator: 'Losing skills a child once had is always a red flag. In girls, one gene leads the list.',
    narratorRole: 'Medical geneticist',
    speaker: 'Hazel’s mother',
  },
  history: {
    min: 3, speaker: 'Hazel’s mother',
    q: [
      ['When did she start losing skills?', 'Around 18 months.', 'Rett regression typically starts between 6 and 18 months.'],
      ['Is her head growing normally?', 'Her doctor said it’s slowing.', 'Acquired microcephaly is common.'],
      ['Any breathing problems while awake?', 'She holds her breath and then breathes fast.', 'Breathing irregularities are typical.'],
      ['Any seizures?', 'Not yet.', 'Seizures often develop later.'],
      ['How is her eye contact?', 'Wonderful, she gazes at people.', 'Intense eye gaze is characteristic.'],
    ],
  },
  exam: {
    text: 'The geneticist examines Hazel.',
    f: [['Hands', 'Constant hand-wringing at midline', 'abnormal'], ['Purposeful hand use', 'Lost', 'abnormal'], ['Head circumference', 'Fell from 50th to 15th percentile', 'low'], ['Gait', 'Wide-based, unsteady', 'abnormal'], ['Eye contact', 'Strong, engaging', 'normal']],
    junior: ['Why is losing skills more worrying than being slow to learn them?', [
      ['It means something is changing in the brain, so doctors search for a cause', 'Right.', true],
      ['It isn’t', 'Regression always needs evaluation.'],
      ['Kids forget things', 'Losing walking or talking isn’t normal forgetting.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Classic Rett syndrome: early normal development, regression of language and hand use, stereotypic hand-wringing, gait abnormality, deceleration of head growth', 'Correct. MECP2 testing.', true],
      ['Autism with regression', 'Hand-wringing and head growth deceleration point to Rett.'],
      ['Angelman syndrome', 'Happy demeanor, seizures, ataxia, but no regression.'],
    ]],
  },
  model: {
    junior: {
      layers: [['gene', 'A new change in the MECP2 gene', 'On the X chromosome.'], ['protein', 'The MECP2 protein helps brain cells mature', 'It controls other genes.'], ['mature', 'Brain connections don’t mature properly', 'After early development.'], ['loss', 'Skills fade', 'Talking and hand use.']],
      clues: [['normal', 'Normal until 18 months', 'mature', 'The brain needs MECP2 most as it matures.'], ['wring', 'Hand-wringing', 'loss', 'Classic sign.'], ['words', 'Lost words', 'loss', 'Regression.'], ['head', 'Head growth slowing', 'mature', 'Brain growth slowing.'], ['test', 'MECP2 variant', 'gene', 'The cause.']],
      wrap: 'Hazel has a new change in her MECP2 gene. The protein helps brain cells mature, so after normal early development, her brain connections didn’t mature, and she lost talking and hand skills.',
    },
    senior: {
      layers: [['mecp2', 'De novo MECP2 loss-of-function (X-linked dominant)', 'Mostly girls.'], ['epi', 'Disrupted epigenetic regulation', 'MeCP2 binds methylated DNA.'], ['syn', 'Synaptic maturation failure', 'Not neurodegeneration.'], ['stages', 'Staged course', 'Regression, then plateau.']],
      clues: [['denovo', 'Neither parent carries it', 'mecp2', 'New mutation.'], ['hands', 'Hand stereotypies', 'syn', 'Core criterion.'], ['breath', 'Breath-holding and hyperventilation', 'syn', 'Brainstem involvement.'], ['ofc', 'Head growth deceleration', 'stages', 'Supportive.'], ['gaze', 'Intense eye gaze', 'stages', 'Preserved social interest.']],
      wrap: 'Your model predicts an MECP2 variant, a stabilization phase and benefit from therapy and the first approved Rett medicine.',
    },
  },
  ddx: {
    junior: { options: [
      ['rett', 'Rett syndrome', 'leading', 'Normal start, lost skills, hand-wringing.'],
      ['autism', 'Autism', 'possible', 'Some children lose words, but hand-wringing and slowed head growth fit Rett.'],
      ['hearing', 'Hearing loss', 'possible', 'Wouldn’t take away hand skills.'],
    ] },
    senior: { options: [
      ['rett', 'Rett syndrome', 'leading', 'Classic.'],
      ['asd', 'Autism with regression', 'possible', 'No hand stereotypy or head deceleration.'],
      ['angel', 'Angelman syndrome', 'possible', 'No regression.'],
      ['metab', 'Neurodegenerative metabolic disease', 'cantmiss', 'Progressive decline; metabolic workup if atypical.'],
      ['cdkl5', 'CDKL5 deficiency', 'possible', 'Early-onset seizures.'],
    ] },
  },
  labs: { r: [['MECP2 sequencing', 'Pathogenic variant (new, not in parents)', '', '—', 'abnormal']] },
  decision: {
    junior: ['What helps Hazel?', [
      ['Physical, occupational and speech therapy, communication devices using her eyes, and a team for breathing and seizures', 'Exactly. Many girls communicate with eye-gaze devices.', true],
      ['Nothing can help', 'Many supports help.'],
      ['Wait for her to catch up', 'Active support matters.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Multidisciplinary care: therapies, eye-gaze communication, scoliosis and ECG (QTc) monitoring, seizure management, nutrition; trofinetide is FDA-approved', 'Correct.', true],
      ['Prenatal counseling about high recurrence', 'Most cases are de novo with low recurrence.'],
      ['QT-prolonging medicines freely', 'Rett is associated with prolonged QT.'],
    ]],
    wrap: 'Hazel learns to answer questions by looking at pictures on an eye-gaze tablet. Her first message: “music.”',
  },
  debrief: {
    science: 'MeCP2 reads chemical tags on DNA and helps turn genes up or down as neurons mature. Without it, brain cells survive but their connections don’t mature properly. In mice, restoring MeCP2 later reversed symptoms, giving researchers hope.',
    pearl: 'Any regression in development deserves a prompt evaluation. In girls with lost hand use and hand-wringing, think Rett syndrome.',
    uncertainty: 'Gene therapies for Rett are in trials. Too much MeCP2 is also harmful, making dosing tricky.',
    human: 'Hazel’s family grieved the skills she lost and celebrated every new way she found to communicate.',
    closing: 'Communication is more than words.',
  },
  founder: 'Teaching point: epigenetics; X-linked dominant and de novo mutations; regression as a red flag.',
});

export const HSV_ENCEPHALITIS = makeCase({
  code: 'CASE-152', slug: 'hsv-encephalitis', room: 'emergency-department', emergency: true, seniorOnly: true,
  title: 'Strange Behavior and Fever', summary: 'Simone has a fever, is confused and says the room smells like burning rubber. Then she has a seizure. A familiar virus has reached her brain.',
  specialty: 'Pediatric Infectious Diseases', system: BN, minutes: [20, 30],
  patient: { name: 'Simone Avery', age: 15, concern: 'Fever, confusion and a seizure', interests: ['Cheerleading', 'Social media videos'] },
  art: 'a 15-year-old Black teenage girl lying confused in an emergency room bed with an IV running, a doctor preparing for a lumbar puncture, a nurse hanging an antiviral medication bag, her father looking worried',
  opening: {
    scene: 'Simone had a fever and headache for two days. Today she’s acting strangely, saying odd things, and says she smells burning rubber that no one else smells. In the ED she has a seizure.',
    dialogue: 'Why does it smell like burning? Where am I?',
    narrator: 'Fever plus changes in behavior or consciousness means think encephalitis. Treat first, confirm later.',
    narratorRole: 'Infectious disease specialist',
  },
  history: {
    min: 3, speaker: 'Simone’s father',
    q: [
      ['When did the behavior change?', 'This morning.', 'Acute change in mental status with fever.'],
      ['Did she complain of odd smells?', 'Burning rubber, all morning.', 'Olfactory hallucinations suggest temporal lobe involvement.'],
      ['Does she get cold sores?', 'Yes, sometimes.', 'Most HSV encephalitis is HSV-1.'],
      ['Any drug use or new medicines?', 'Not that I know of.', 'Toxins can mimic encephalitis.'],
      ['Any tick bites or travel?', 'No.', 'Helps narrow causes.'],
    ],
  },
  exam: {
    text: 'The team examines Simone.',
    f: [['Temperature', '39.2 °C', 'high'], ['Mental status', 'Confused, disoriented', 'abnormal'], ['Neck', 'Mild stiffness', 'abnormal'], ['Speech', 'Word-finding problems', 'abnormal'], ['Focal signs', 'Mild right-sided weakness', 'abnormal']],
    junior: ['What should the team give right away, even before tests come back?', [
      ['An antiviral medicine (acyclovir) and antibiotics', 'Right. Waiting can cause permanent brain damage.', true],
      ['Nothing until the results return', 'Time is brain.'],
      ['Only fever medicine', 'Not enough.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Suspected HSV encephalitis: fever, altered mental status, olfactory hallucinations, seizure and focal signs (temporal lobe)', 'Correct. Start IV acyclovir immediately.', true],
      ['Bacterial meningitis only', 'Cover it too, but behavioral change and focal temporal signs suggest HSV.'],
      ['Psychiatric illness', 'Fever and seizure point to organic disease.'],
    ]],
  },
  model: {
    junior: {
      layers: [['virus', 'A cold sore virus (HSV-1)', 'Lives quietly in nerves.'], ['reach', 'It reached the brain', 'The temporal lobes.'], ['inflame', 'The brain becomes inflamed', 'Swelling and damage.'], ['signs', 'Confusion, smells, seizure', 'What we see.']],
      clues: [['sores', 'Cold sores in the past', 'virus', 'HSV-1 carrier.'], ['smell', 'Smells burning rubber', 'reach', 'The temporal lobe processes smell.'], ['confused', 'Confused', 'inflame', 'Brain inflammation.'], ['seizure', 'Seizure', 'signs', 'Irritated brain.'], ['pcr', 'Positive HSV PCR in spinal fluid', 'virus', 'Confirms.']],
      wrap: 'The cold sore virus that lives quietly in Simone’s nerves reached the temporal lobes of her brain. The inflammation caused odd smells, confusion and a seizure.',
    },
    senior: {
      layers: [['hsv', 'HSV-1 reactivation or primary infection', 'Most common cause of sporadic fatal encephalitis.'], ['temp', 'Temporal lobe tropism', 'Hemorrhagic necrosis.'], ['sx', 'Focal neurologic and behavioral signs', 'Aphasia, olfactory hallucinations, seizures.'], ['dx', 'CSF PCR and MRI', 'May be negative early.']],
      clues: [['olf', 'Olfactory hallucinations', 'temp', 'Uncus/medial temporal.'], ['aph', 'Word-finding difficulty', 'sx', 'Dominant temporal.'], ['csf', 'CSF with lymphocytes and red cells', 'temp', 'Hemorrhagic.'], ['mri', 'Left temporal swelling on MRI', 'dx', 'Supports.'], ['pcr', 'HSV PCR positive', 'hsv', 'Diagnosis.']],
      wrap: 'Your model predicts HSV PCR positivity in CSF, temporal lobe changes on MRI and EEG, and the need for 21 days of IV acyclovir.',
    },
  },
  ddx: {
    junior: { options: [
      ['hsv', 'Brain infection from a herpes virus', 'leading', 'Fever, confusion, odd smells, seizure.'],
      ['mening', 'Bacterial meningitis', 'cantmiss', 'Also dangerous; treated at the same time.'],
      ['drugs', 'Drugs or toxins', 'possible', 'Can cause confusion.'],
      ['psych', 'Mental illness', 'unlikely', 'Fever and seizure point to the brain.'],
    ] },
    senior: { options: [
      ['hsve', 'HSV encephalitis', 'leading', 'Classic.'],
      ['bact', 'Bacterial meningitis', 'cantmiss', 'Empiric antibiotics until excluded.'],
      ['nmdar', 'Anti-NMDA receptor encephalitis', 'possible', 'Psychiatric symptoms, movement disorder; can follow HSV.'],
      ['adem', 'ADEM', 'possible', 'Multifocal white matter lesions.'],
      ['tox', 'Toxic ingestion', 'possible', 'Toxicology screen.'],
    ] },
  },
  labs: { r: [['CSF white cells', '120 (mostly lymphocytes)', '/µL', 'under 5', 'high'], ['CSF red cells', '300', '/µL', '0', 'high'], ['CSF HSV PCR', 'Positive (HSV-1)', '', 'negative', 'abnormal'], ['MRI brain', 'Left temporal lobe swelling', '', '—', 'abnormal'], ['EEG', 'Left temporal slowing and discharges', '', '—', 'abnormal']] },
  decision: {
    junior: ['What saved Simone’s brain?', [
      ['Starting acyclovir right away, before the test confirmed it', 'Exactly. Every hour matters.', true],
      ['Waiting for the MRI', 'Treatment shouldn’t wait.'],
      ['Antibiotics alone', 'They don’t kill viruses.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['IV acyclovir for 21 days (adjust for kidneys), seizure control, ICU monitoring, rehab, watch for post-HSV autoimmune encephalitis', 'Correct.', true],
      ['Stop acyclovir if the first PCR is negative early', 'Repeat LP if suspicion remains.'],
      ['Oral valacyclovir only', 'IV therapy is required.'],
    ]],
    wrap: 'Simone receives three weeks of IV acyclovir. Her speech slowly returns. Months later, with rehab, she’s back on the cheer team and makes videos about recognizing encephalitis.',
  },
  debrief: {
    science: 'HSV-1, the cold sore virus, lives silently in nerve cells. Rarely, it reaches the brain and inflames the temporal lobes, which handle memory, language and smell.',
    pearl: 'Fever with new confusion, strange behavior or seizures: start acyclovir immediately while testing.',
    uncertainty: 'Why HSV rarely invades the brain is still being researched; some cases involve gene differences in immune signaling.',
    human: 'Simone’s father thought she was “acting out.” Fever plus behavior change is always medical until proven otherwise.',
    closing: 'Treat early. Explain later.',
  },
  founder: 'Senior track. Teaching point: viral latency, temporal lobe functions. From the ID board review: acyclovir empirically; early PCR can be negative.',
});
