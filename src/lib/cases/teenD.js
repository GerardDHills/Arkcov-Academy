import { makeCase } from './kit';

// Mind and behavior cases. Values are illustrative teaching values.

const MB = 'Mind & Behavior';

export const ANOREXIA = makeCase({
  code: 'CASE-333', slug: 'anorexia', room: 'behavioral-health-center', seniorOnly: true,
  title: 'A Slow Heartbeat', summary: 'Sixteen-year-old Greta fainted at cross-country practice. Her heart rate is very slow and drops further when she stands. Her parents have noticed big changes in how she eats.',
  specialty: 'Adolescent Medicine and Eating Disorders', system: MB, minutes: [20, 25],
  patient: { name: 'Greta Lindqvist', age: 16, concern: 'Fainting and a very slow heart rate', interests: ['Cross-country', 'Piano'] },
  art: 'a 16-year-old white teenage girl in a hospital gown wrapped in a blanket, sitting on an exam table, a heart monitor showing a slow rate, her mother beside her, an adolescent medicine doctor speaking kindly',
  opening: {
    scene: 'Greta fainted at the end of a cross-country practice. Her coach noticed she had been tired and cold all season. Her parents say she has been skipping family meals and her periods stopped months ago.',
    dialogue: 'I’m fine. I just didn’t sleep well.',
    narrator: 'Eating disorders are serious medical illnesses, and the heart often shows it first.',
    narratorRole: 'Adolescent medicine physician',
    speaker: 'Greta',
  },
  history: {
    min: 3, speaker: 'Greta and her mother (each also seen privately)',
    q: [
      ['When were her last periods?', 'About six months ago.', 'Hormone suppression from low energy.'],
      ['Any dizziness on standing?', 'Yes, often.', 'Orthostatic instability.'],
      ['How does she feel about her body and eating? (asked privately)', 'She worries a lot about food and feels she must run every day.', 'Core features, asked with care.'],
      ['Any vomiting or laxative use? (asked privately)', 'She says no.', 'Electrolyte risk.'],
      ['How is her mood?', 'More withdrawn and anxious.', 'Common co-occurring conditions.'],
    ],
  },
  exam: {
    text: 'The adolescent medicine physician examines Greta.',
    f: [['Heart rate lying', '42', 'low'], ['Heart rate standing', '78', 'abnormal'], ['Blood pressure', '86/50', 'low'], ['Temperature', '35.6 °C', 'low'], ['Skin', 'Dry, fine body hair, cold hands', 'abnormal'], ['Growth chart', 'Weight has fallen well off her usual curve', 'abnormal']],
    junior: ['Why is Greta’s heartbeat so slow?', [
      ['Her body is low on energy and slows the heart to save fuel', 'Right.', true],
      ['She’s just very fit', 'Too slow with fainting; it’s a warning sign.'],
      ['She has a cold', 'No.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Restrictive eating disorder (likely anorexia nervosa) with medical instability: bradycardia, orthostatic changes, hypotension, hypothermia; meets criteria for hospital admission', 'Correct.', true],
      ['Athletic bradycardia', 'Doesn’t explain fainting, hypothermia, amenorrhea and orthostasis.'],
      ['Hypothyroidism', 'Labs help, but pattern fits energy deficiency.'],
    ]],
  },
  model: {
    junior: {
      layers: [['energy', 'Not enough energy coming in', 'Starvation response.'], ['save', 'The body slows down to save energy', 'Heart, temperature, hormones.'], ['heart', 'The heart muscle weakens and slows', 'Fainting risk.'], ['mind', 'An illness of the brain drives the eating changes', 'Not a choice.']],
      clues: [['slow', 'Very slow heart', 'heart', 'Energy saving.'], ['faint', 'Fainting', 'heart', 'Low blood flow.'], ['cold', 'Cold and low temperature', 'save', 'Saving energy.'], ['period', 'Periods stopped', 'save', 'Hormones shut down.'], ['worry', 'Worry about food', 'mind', 'Illness.']],
      wrap: 'Greta’s illness drives her to eat too little. Her body saves energy by slowing her heart, lowering her temperature and stopping her periods. The heart is weak enough that she fainted.',
    },
    senior: {
      layers: [['deficit', 'Energy deficiency', 'Hypothalamic suppression.'], ['cardiac', 'Cardiac adaptation and risk', 'Bradycardia, reduced mass, arrhythmia.'], ['refeed', 'Refeeding syndrome risk', 'Phosphate, potassium, magnesium shifts.'], ['team', 'Treatment team', 'Medical, nutrition, therapy, family-based treatment.']],
      clues: [['brady', 'HR 42', 'cardiac', 'Admission criterion.'], ['ortho', 'Orthostatic rise', 'cardiac', 'Instability.'], ['amen', 'Amenorrhea', 'deficit', 'Low estrogen; bone risk.'], ['phos', 'Low-normal phosphate', 'refeed', 'Monitor daily.'], ['family', 'Family engaged', 'team', 'Family-based treatment.']],
      wrap: 'Your model predicts medical stabilization with monitored nutrition restoration (watching phosphate and heart rhythm closely), then family-based treatment with a specialized team.',
    },
  },
  ddx: {
    junior: { options: [
      ['ed', 'Eating disorder affecting her heart', 'leading', 'Slow heart, fainting, stopped periods, worry about food.'],
      ['fit', 'Athlete’s heart', 'possible', 'But fainting is not normal.'],
      ['thyroid', 'Slow thyroid', 'possible', 'Check blood test.'],
    ] },
    senior: { options: [
      ['an', 'Anorexia nervosa with medical instability', 'leading', 'Classic.'],
      ['arfid', 'Avoidant/restrictive food intake disorder', 'possible', 'Different drivers.'],
      ['thy', 'Hypothyroidism', 'possible', 'TSH.'],
      ['ibd', 'Inflammatory bowel disease or celiac', 'cantmiss', 'Weight loss mimic.'],
      ['red', 'Relative energy deficiency in sport', 'possible', 'Overlaps.'],
    ] },
  },
  labs: { r: [
    ['ECG', 'Sinus bradycardia 42, normal QTc', '', '—', 'abnormal'],
    ['Phosphate', 'Low-normal', '', 'normal', 'note'],
    ['Potassium', 'Normal', '', 'normal', 'normal'],
    ['TSH', 'Normal (free T4 low-normal)', '', 'normal', 'normal'],
    ['Glucose', 'Low-normal', '', 'normal', 'note'],
    ['Celiac screen', 'Negative', '', 'negative', 'normal'],
  ] },
  decision: {
    junior: ['What helps Greta get well?', [
      ['A hospital stay to keep her heart safe while she slowly gets nourishment back, then a team including her family to help her recover', 'Exactly.', true],
      ['Just tell her to eat more', 'It’s an illness; she needs a team.'],
      ['Keep running to stay healthy', 'Her heart needs rest.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Admit for cardiac monitoring and medically supervised nutrition restoration by an eating disorder team, daily electrolytes including phosphate for refeeding syndrome, pause sports, family-based treatment and therapy, screen for depression and anxiety, bone health follow-up', 'Correct.', true],
      ['Outpatient follow-up in a month', 'Unstable vitals require admission.'],
      ['Hormone pills to restore periods', 'Doesn’t address cause or protect bone.'],
    ]],
    wrap: 'Greta’s heart rate improves over a week in the hospital. She starts family-based treatment with her parents and a therapist. Her team plans her gradual return to running.',
  },
  debrief: {
    science: 'When the body doesn’t get enough energy, it slows down: heart rate falls, temperature drops and reproductive hormones switch off. Restoring nutrition too fast can shift minerals dangerously, so it’s done with monitoring.',
    pearl: 'A slow heart rate with fainting in a teen athlete isn’t automatically “fitness.” Ask privately and kindly about eating. Watch phosphate when nutrition restarts.',
    uncertainty: 'The best pace of nutrition restoration in the hospital is still being studied.',
    human: 'Greta was scared of losing running. Her team framed recovery as what would let her run again.',
    closing: 'Eating disorders are medical and mental illnesses; recovery is possible.',
  },
  founder: 'Teaching point: homeostasis and energy balance (Senior Unit 2). Sensitive: kept at pattern level, no numeric diet or weight targets. Classroom use should include a support-resource note (National Alliance for Eating Disorders helpline).',
});

export const OCD = makeCase({
  code: 'CASE-334', slug: 'ocd', room: 'behavioral-health-center',
  title: 'Hands That Won’t Stop Washing', summary: 'Eleven-year-old Tobenna’s hands are red and cracked. He washes them dozens of times a day and can’t stop worrying that he’ll make his family sick.',
  specialty: 'Child Psychiatry and Psychology', system: MB, minutes: [15, 20],
  patient: { name: 'Tobenna Okafor', age: 11, concern: 'Constant handwashing and worries about germs', interests: ['Chess', 'Comic books'] },
  art: 'an 11-year-old Nigerian American boy sitting on a couch in a calm therapy office, his hands red and chapped, a psychologist with a whiteboard showing a ladder of steps, his father sitting nearby',
  opening: {
    scene: 'Tobenna washes his hands over and over, sometimes for 10 minutes at a time. He avoids doorknobs and asks his parents again and again if things are clean. It takes him an hour to get ready for school.',
    dialogue: 'If I don’t wash, something bad will happen to my sister.',
    narrator: 'In OCD, unwanted scary thoughts drive rituals that bring brief relief, which makes the cycle stronger.',
    narratorRole: 'Child psychologist',
    speaker: 'Tobenna',
  },
  history: {
    min: 3, speaker: 'Tobenna and his father',
    q: [
      ['What thoughts bother you?', 'That I’ll spread germs and someone will get sick.', 'Obsession.'],
      ['What do you do to feel better?', 'Wash and ask if things are clean.', 'Compulsions and reassurance seeking.'],
      ['Do you know the worries are too much?', 'Kind of, but I can’t stop.', 'Insight.'],
      ['How much time does it take?', 'Hours a day.', 'Impairment.'],
      ['Any tics or recent strep infection?', 'No tics; no sudden onset.', 'Screen for PANS/PANDAS and Tourette.'],
    ],
  },
  exam: {
    text: 'The psychologist and pediatrician assess Tobenna.',
    f: [['Hands', 'Red, cracked, raw skin', 'abnormal'], ['Mood', 'Anxious, not depressed', 'note'], ['Thought content', 'Intrusive contamination worries, recognized as excessive', 'abnormal'], ['Neurologic exam', 'Normal; no tics', 'normal'], ['Rating scale', 'Moderate-severe OCD symptoms', 'abnormal']],
    junior: ['Why does washing make the worry stronger over time?', [
      ['Each wash gives quick relief, teaching the brain that the worry was real and needs washing', 'Right.', true],
      ['Washing makes germs stronger', 'No.'],
      ['It doesn’t; washing cures it', 'The cycle grows.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Obsessive-compulsive disorder, contamination subtype, with good-to-fair insight and significant impairment; irritant hand dermatitis', 'Correct.', true],
      ['Generalized anxiety disorder', 'Worries aren’t ritual-linked.'],
      ['Psychosis', 'He recognizes thoughts as excessive.'],
    ]],
  },
  model: {
    junior: {
      layers: [['thought', 'A scary thought pops in', 'Obsession.'], ['anxiety', 'Anxiety rises', 'Uncomfortable.'], ['ritual', 'Washing lowers anxiety quickly', 'Compulsion.'], ['loop', 'The brain learns to need the ritual', 'Cycle grows.']],
      clues: [['germs', 'Germ worries', 'thought', 'Obsession.'], ['wash', 'Washing many times', 'ritual', 'Compulsion.'], ['ask', 'Asking if clean', 'ritual', 'Reassurance.'], ['time', 'Hours a day', 'loop', 'Growing.'], ['hands', 'Cracked hands', 'ritual', 'Consequence.']],
      wrap: 'A scary germ thought pops into Tobenna’s head and his anxiety rises. Washing makes it drop quickly, so his brain learns to need washing. The cycle grows until it takes hours.',
    },
    senior: {
      layers: [['circuit', 'Cortico-striato-thalamo-cortical circuit', 'Error signals.'], ['neg', 'Negative reinforcement', 'Ritual relief maintains it.'], ['erp', 'Exposure and response prevention', 'Breaks the loop.'], ['ssri', 'SSRI', 'Added for moderate-severe.']],
      clues: [['intrusive', 'Intrusive thoughts', 'circuit', 'Biology.'], ['relief', 'Relief after washing', 'neg', 'Reinforcement.'], ['ladder', 'Fear ladder', 'erp', 'Graded exposure.'], ['severe', 'Moderate-severe', 'ssri', 'Combine.'], ['family', 'Family reassurance', 'neg', 'Accommodation.']],
      wrap: 'Your model predicts improvement over 12 to 16 weeks with CBT using exposure and response prevention, reduced family accommodation and an SSRI for moderate-severe symptoms.',
    },
  },
  ddx: {
    junior: { options: [
      ['ocd', 'OCD', 'leading', 'Scary thoughts and rituals he can’t stop.'],
      ['anx', 'General worrying', 'possible', 'But rituals are the core.'],
      ['clean', 'Just being careful', 'unlikely', 'Takes hours and hurts his hands.'],
    ] },
    senior: { options: [
      ['ocd', 'OCD', 'leading', 'Classic.'],
      ['gad', 'GAD', 'possible', 'Comorbid often.'],
      ['pans', 'PANS/PANDAS', 'possible', 'Sudden onset absent.'],
      ['arfid', 'ARFID or eating disorder', 'unlikely', 'Not food-focused.'],
      ['asd', 'Autism restricted behaviors', 'possible', 'Different function.'],
    ] },
  },
  labs: { r: [
    ['CY-BOCS (children’s OCD scale)', '26', '', '<8 subclinical', 'abnormal'],
  ] },
  decision: {
    junior: ['What helps Tobenna?', [
      ['Practicing small brave steps to face the worry without washing, with family support, and sometimes medicine', 'Exactly.', true],
      ['Help him wash more carefully', 'Feeds the cycle.'],
      ['Tell him to just stop', 'It’s not that simple.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['CBT with exposure and response prevention using a fear hierarchy, parent coaching to reduce reassurance and accommodation, SSRI (sertraline or fluoxetine) for moderate-severe symptoms with monitoring, emollients for hands', 'Correct.', true],
      ['Benzodiazepines', 'Not effective for OCD.'],
      ['Antibiotics for possible PANDAS without evidence', 'No sudden onset or strep.'],
    ]],
    wrap: 'Tobenna climbs his fear ladder, starting with touching a doorknob and waiting before washing. Within months, his washing drops to a few times a day. His hands heal.',
  },
  debrief: {
    science: 'In OCD, brain circuits that flag “something’s wrong” fire too easily. Rituals bring relief, which teaches the brain to repeat them. Exposure therapy lets the brain learn that the feared outcome doesn’t happen.',
    pearl: 'OCD rituals bring short-term relief and long-term growth. Treatment is exposure and response prevention, often with an SSRI.',
    uncertainty: 'Sudden-onset OCD after infection (PANS/PANDAS) is still debated.',
    human: 'Tobenna was ashamed. Learning OCD is common and treatable helped.',
    closing: 'Facing fear in small steps rewires the loop.',
  },
  founder: 'Teaching point: learning and reinforcement (Junior Unit 3 brain signals).',
});

export const GAD = makeCase({
  code: 'CASE-335', slug: 'gad', room: 'behavioral-health-center',
  title: 'Stomachaches Every Monday', summary: 'Thirteen-year-old Anjali has stomachaches and headaches most school mornings. Her tests are normal. She worries about grades, friends, her parents’ health and the news.',
  specialty: 'Child Psychiatry and Pediatrics', system: MB, minutes: [15, 20],
  patient: { name: 'Anjali Raman', age: 13, concern: 'Stomachaches, headaches and constant worrying', interests: ['Science Olympiad', 'Baking'] },
  art: 'a 13-year-old Indian American girl in a pediatric office holding her stomach, a worry jar and a breathing exercise card on the table, her mother beside her, a pediatrician with a calm expression',
  opening: {
    scene: 'Anjali has had stomachaches most school mornings for months. Her pediatrician found nothing wrong. She lies awake worrying about tests, whether her friends are mad at her, and whether her parents will get sick.',
    dialogue: 'My brain just won’t turn off.',
    narrator: 'Anxiety lives in the body as much as the mind. Stomachaches can be real symptoms of worry.',
    narratorRole: 'Pediatrician',
    speaker: 'Anjali',
  },
  history: {
    min: 3, speaker: 'Anjali and her mother',
    q: [
      ['What do you worry about?', 'Everything: grades, friends, my family, the news.', 'Multiple domains.'],
      ['How long?', 'Over a year, getting worse.', 'Duration over 6 months.'],
      ['How do you sleep?', 'I can’t fall asleep.', 'Physical symptom.'],
      ['Any sadness or thoughts of hurting yourself?', 'Sometimes sad, no hurting myself.', 'Screen.'],
      ['Any weight loss or blood in stool?', 'No.', 'Red flags absent.'],
    ],
  },
  exam: {
    text: 'The pediatrician examines Anjali.',
    f: [['Abdomen', 'Soft, mildly tender everywhere, no masses', 'normal'], ['Growth', 'Normal', 'normal'], ['Heart rate', '96', 'note'], ['Anxiety scale (GAD-7)', '14 (moderate)', 'abnormal'], ['Depression screen', 'Mild symptoms', 'note']],
    junior: ['How can worry cause a stomachache?', [
      ['Worry turns on the stress system, which affects the gut', 'Right.', true],
      ['She’s pretending', 'The pain is real.'],
      ['Worry makes germs grow', 'No.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Generalized anxiety disorder with somatic symptoms; no red flags for organic GI disease', 'Correct.', true],
      ['Inflammatory bowel disease', 'No red flags, normal growth.'],
      ['Separation anxiety disorder', 'Worries are broader.'],
    ]],
  },
  model: {
    junior: {
      layers: [['alarm', 'The brain’s alarm is too sensitive', 'Amygdala.'], ['stress', 'Stress hormones turn on', 'Fight or flight.'], ['body', 'The gut and muscles react', 'Stomachaches, headaches.'], ['avoid', 'Avoiding things makes worry grow', 'Cycle.']],
      clues: [['many', 'Worries about many things', 'alarm', 'Sensitive alarm.'], ['tummy', 'Morning stomachaches', 'body', 'Gut reaction.'], ['sleep', 'Can’t sleep', 'stress', 'Stress hormones.'], ['normal', 'Normal tests', 'body', 'Real but not dangerous.'], ['monday', 'Worse on school days', 'avoid', 'Trigger.']],
      wrap: 'Anjali’s brain alarm is extra sensitive. It switches on stress hormones that affect her gut and muscles, causing real stomachaches and headaches, especially before school.',
    },
    senior: {
      layers: [['amyg', 'Amygdala-prefrontal regulation', 'Threat bias.'], ['hpa', 'HPA axis and autonomic activation', 'Somatic symptoms.'], ['gutbrain', 'Gut-brain axis', 'Visceral hypersensitivity.'], ['cbt', 'CBT and SSRI', 'First line.']],
      clues: [['domains', 'Multiple domains', 'amyg', 'Generalized.'], ['hr', 'HR 96', 'hpa', 'Arousal.'], ['abd', 'Nonspecific abdominal pain', 'gutbrain', 'Functional.'], ['gad7', 'GAD-7 14', 'cbt', 'Treat.'], ['dur', 'Over a year', 'amyg', 'Chronic.']],
      wrap: 'Your model predicts improvement with CBT (with or without an SSRI for moderate symptoms), sleep routines, school collaboration and less avoidance.',
    },
  },
  ddx: {
    junior: { options: [
      ['gad', 'Anxiety', 'leading', 'Lots of worries, body symptoms, normal tests.'],
      ['gut', 'Stomach illness', 'possible', 'Tests normal, no warning signs.'],
      ['sad', 'Depression', 'possible', 'Check mood.'],
    ] },
    senior: { options: [
      ['gad', 'Generalized anxiety disorder', 'leading', 'Classic.'],
      ['dep', 'Major depression', 'possible', 'Comorbid often.'],
      ['ibs', 'Functional abdominal pain', 'possible', 'Overlaps.'],
      ['ibd', 'IBD or celiac', 'cantmiss', 'Red flags absent.'],
      ['thyroid', 'Hyperthyroidism', 'possible', 'TSH.'],
    ] },
  },
  labs: { r: [
    ['TSH', 'Normal', '', 'normal', 'normal'],
    ['Celiac screen', 'Negative', '', 'negative', 'normal'],
    ['Blood count', 'Normal', '', 'normal', 'normal'],
  ] },
  decision: {
    junior: ['What helps Anjali?', [
      ['Learning skills to calm her body and challenge worry thoughts, going to school anyway, and sometimes medicine', 'Exactly.', true],
      ['Staying home when worried', 'Avoidance grows worry.'],
      ['More stomach tests', 'Not needed.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Explain mind-body link, CBT (cognitive restructuring, relaxation, graded exposure), consider SSRI for moderate-severe with suicidality monitoring, sleep hygiene, school plan to reduce avoidance, follow-up and depression rescreening', 'Correct.', true],
      ['Benzodiazepines daily', 'Not first line in youth.'],
      ['Endoscopy', 'No red flags.'],
    ]],
    wrap: 'Anjali learns belly breathing and how to talk back to her worry thoughts. Her stomachaches become rare, and she stops missing school.',
  },
  debrief: {
    science: 'The brain’s threat center (amygdala) can become overactive. It triggers stress hormones and nerves that affect the gut, heart and muscles. CBT strengthens the thinking brain’s control over the alarm.',
    pearl: 'Recurrent somatic complaints with normal workups and multiple worries: think anxiety. CBT is first line; SSRIs help moderate-severe cases.',
    uncertainty: 'Which children need medication versus therapy alone isn’t always clear.',
    human: 'Anjali was relieved to learn her pain was real and had a name.',
    closing: 'The gut listens to the brain.',
  },
  founder: 'Teaching point: stress response and homeostasis (Senior Unit 2), gut-brain axis (Junior Unit 3).',
});

export const CONVERSION = makeCase({
  code: 'CASE-336', slug: 'conversion', room: 'behavioral-health-center', seniorOnly: true,
  title: 'Legs That Won’t Work', summary: 'Fourteen-year-old Calla suddenly can’t walk after a stressful week. Her reflexes, scans and nerve tests are normal. Her weakness is real, and so is the explanation.',
  specialty: 'Child Neurology and Psychiatry', system: MB, minutes: [20, 25],
  patient: { name: 'Calla Whitfield', age: 14, concern: 'Sudden leg weakness', interests: ['Theater', 'Writing poetry'] },
  art: 'a 14-year-old white teenage girl sitting in a hospital wheelchair, a neurologist showing her a drawing of brain networks on a tablet, a physical therapist with parallel bars in the background, her mother listening',
  opening: {
    scene: 'Calla woke up unable to stand. Her legs feel heavy and won’t follow commands. She had a hard week: a fight with her best friend and a big performance. Her MRI is normal.',
    dialogue: 'I’m not faking. I really can’t move them.',
    narrator: 'Functional neurological disorder is a real problem with how the brain sends signals, not with its structure. It’s diagnosed by positive signs, not just normal tests.',
    narratorRole: 'Child neurologist',
    speaker: 'Calla',
  },
  history: {
    min: 3, speaker: 'Calla and her mother',
    q: [
      ['How did it start?', 'Suddenly, when I woke up.', 'Abrupt onset.'],
      ['Any back injury or fever?', 'No.', 'Red flags absent.'],
      ['Any bladder or bowel trouble?', 'No.', 'Spinal cord red flags absent.'],
      ['What’s been happening lately?', 'A lot of stress at school and with friends.', 'Not required for diagnosis, but common.'],
      ['Any similar episodes?', 'Once, my arm went numb for a day last year.', 'Prior functional symptoms.'],
    ],
  },
  exam: {
    text: 'The neurologist examines Calla.',
    f: [['Reflexes', 'Normal and symmetric', 'normal'], ['Hoover sign', 'Positive (hip extension returns when the other leg lifts)', 'abnormal'], ['Tone', 'Normal', 'normal'], ['Sensation', 'Patchy, not following nerve patterns', 'note'], ['Bladder', 'Normal', 'normal'], ['MRI brain and spine', 'Normal', 'normal']],
    junior: ['What does the Hoover sign show?', [
      ['Her leg can move automatically, so the wiring works but voluntary signals aren’t getting through', 'Right.', true],
      ['She’s faking', 'No; it’s a real disorder.'],
      ['Her spine is damaged', 'MRI is normal.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Functional neurological disorder (functional weakness), diagnosed by positive signs (Hoover sign, inconsistency) with normal structure', 'Correct.', true],
      ['Transverse myelitis', 'Normal MRI, reflexes and bladder.'],
      ['Guillain-Barré syndrome', 'Reflexes are normal.'],
    ]],
  },
  model: {
    junior: {
      layers: [['hardware', 'The brain’s hardware is fine', 'Normal scans.'], ['software', 'The software that sends move signals gets stuck', 'Network problem.'], ['auto', 'Automatic movements still work', 'Hoover sign.'], ['retrain', 'Practice can retrain the software', 'Physical therapy.']],
      clues: [['mri', 'Normal MRI', 'hardware', 'Structure fine.'], ['hoover', 'Hoover sign', 'auto', 'Positive sign.'], ['reflex', 'Normal reflexes', 'hardware', 'Wiring intact.'], ['stress', 'Stressful week', 'software', 'Common trigger.'], ['before', 'Arm numbness before', 'software', 'Pattern.']],
      wrap: 'Calla’s brain hardware is fine, but the software that sends movement commands is stuck. Automatic movements still work. Practice with therapists can retrain the software.',
    },
    senior: {
      layers: [['agency', 'Altered sense of agency and attention', 'Predictive processing.'], ['signs', 'Positive clinical signs', 'Hoover, inconsistency.'], ['explain', 'Explaining the diagnosis', 'Validating, not dismissive.'], ['rehab', 'Physiotherapy and psychological therapy', 'Treatment.']],
      clues: [['hoov', 'Hoover sign', 'signs', 'Positive sign.'], ['norm', 'Normal tests', 'signs', 'Supports, not diagnoses.'], ['attn', 'Worse when focused on', 'agency', 'Attention effect.'], ['stress', 'Stressors', 'rehab', 'Address in therapy.'], ['prior', 'Prior episode', 'agency', 'Vulnerability.']],
      wrap: 'Your model predicts good recovery for many children with a clear explanation, specialized physical therapy, CBT and school support.',
    },
  },
  ddx: {
    junior: { options: [
      ['fnd', 'A brain signal problem (functional disorder)', 'leading', 'Positive signs, normal tests.'],
      ['spine', 'Spinal cord problem', 'cantmiss', 'Normal MRI and reflexes.'],
      ['nerve', 'Nerve illness', 'possible', 'Normal reflexes.'],
    ] },
    senior: { options: [
      ['fnd', 'Functional neurological disorder', 'leading', 'Classic positive signs.'],
      ['tm', 'Transverse myelitis', 'cantmiss', 'Excluded by MRI.'],
      ['gbs', 'Guillain-Barré', 'cantmiss', 'Reflexes normal.'],
      ['ms', 'Multiple sclerosis', 'possible', 'MRI normal.'],
      ['malinger', 'Feigning', 'unlikely', 'Rare; no external gain.'],
    ] },
  },
  labs: { r: [
    ['MRI brain and spine', 'Normal', '', '—', 'normal'],
    ['CK', 'Normal', '', 'normal', 'normal'],
  ] },
  decision: {
    junior: ['What helps Calla walk again?', [
      ['A clear explanation that it’s real, physical therapy to retrain movement, and help with stress', 'Exactly.', true],
      ['Tell her it’s all in her head', 'Unhelpful and inaccurate.'],
      ['More and more scans', 'Not needed.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Confident, validating explanation of FND as a real brain-network disorder, avoid unnecessary tests, specialized physiotherapy with distraction-based retraining, CBT addressing stressors, school accommodations, follow-up', 'Correct.', true],
      ['Steroids for possible inflammation', 'No evidence.'],
      ['Psychiatry only, no physical therapy', 'Multidisciplinary is best.'],
    ]],
    wrap: 'Calla walks with support after a week of physical therapy and fully by a month. She keeps seeing a therapist for stress.',
  },
  debrief: {
    science: 'In FND, the brain’s networks for controlling movement and attention don’t coordinate normally, even though the structure is intact. Automatic movements can still work.',
    pearl: 'FND is diagnosed by positive signs (like Hoover sign), not just by normal tests. Explain it as real and treatable.',
    uncertainty: 'Exactly why some people develop FND is still being researched.',
    human: 'Calla feared people thought she was faking. Hearing it was real and treatable was the turning point.',
    closing: 'Real symptoms deserve real explanations.',
  },
  founder: 'Teaching point: brain networks and signals (Senior Unit 9). Pairs with Tobenna (OCD) and Anjali (GAD) for a mind-body conference.',
});

export const SUBSTANCE = makeCase({
  code: 'CASE-337', slug: 'substance', room: 'behavioral-health-center', seniorOnly: true,
  title: 'Hot Showers and Vomiting', summary: 'Eighteen-year-old Dmitri has had cycles of severe vomiting for months. He says only very hot showers help. His scans and stomach tests are normal.',
  specialty: 'Adolescent Medicine and Gastroenterology', system: MB, minutes: [15, 20],
  patient: { name: 'Dmitri Kowalski', age: 18, concern: 'Repeated bouts of severe vomiting', interests: ['Skateboarding', 'Guitar'] },
  art: 'an 18-year-old white young man lying on an emergency department stretcher holding an emesis bag, tired, his hair still damp from a hot shower, an adolescent medicine doctor sitting at eye level talking privately with him',
  opening: {
    scene: 'Dmitri has had his fourth emergency visit in six months for vomiting that lasts days. He spends hours in hot showers because it’s the only thing that helps. His endoscopy and scans were normal.',
    dialogue: 'Nothing helps except a scalding shower.',
    narrator: 'A detailed, private history can solve a mystery that tests can’t.',
    narratorRole: 'Adolescent medicine physician',
    speaker: 'Dmitri',
  },
  history: {
    min: 3, speaker: 'Dmitri (privately)',
    q: [
      ['How long have the episodes happened?', 'Six months, every few weeks.', 'Cyclic pattern.'],
      ['What helps?', 'Hot showers, a lot.', 'Classic clue.'],
      ['Do you use cannabis? (asked privately)', 'Every day for two years, more lately.', 'Heavy long-term use.'],
      ['Any other substances?', 'Some alcohol on weekends.', 'Full screen.'],
      ['How is your mood and sleep?', 'I use it to sleep and calm down.', 'Underlying needs.'],
    ],
  },
  exam: {
    text: 'The adolescent medicine physician examines Dmitri.',
    f: [['Abdomen', 'Diffusely mildly tender, soft', 'note'], ['Hydration', 'Dry mouth, fast heart', 'abnormal'], ['Heart rate', '112', 'high'], ['Weight', 'Down from last visit', 'note'], ['Skin', 'Faint redness from hot water', 'note']],
    junior: ['What clue points to the cause?', [
      ['Hot showers helping, plus daily cannabis for years', 'Right.', true],
      ['Normal scans', 'Rule out other things.'],
      ['Vomiting', 'Many causes.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Cannabinoid hyperemesis syndrome: cyclic vomiting with long-term heavy cannabis use and relief with hot bathing; dehydration', 'Correct.', true],
      ['Cyclic vomiting syndrome', 'Similar, but cannabis use and hot-shower relief point to CHS.'],
      ['Gastroparesis', 'Normal testing.'],
    ]],
  },
  model: {
    junior: {
      layers: [['use', 'Daily cannabis over years', 'Long-term exposure.'], ['flip', 'The body’s cannabinoid system gets overwhelmed and flips', 'Nausea instead of calm.'], ['vomit', 'Cycles of severe vomiting', 'Hyperemesis.'], ['heat', 'Hot water calms nerve signals in the skin', 'Temporary relief.']],
      clues: [['daily', 'Daily use', 'use', 'Exposure.'], ['cycles', 'Repeating cycles', 'vomit', 'Pattern.'], ['shower', 'Hot showers help', 'heat', 'Classic clue.'], ['normal', 'Normal tests', 'flip', 'Function, not structure.'], ['dry', 'Dehydration', 'vomit', 'Consequence.']],
      wrap: 'After years of daily cannabis, Dmitri’s body’s cannabinoid system flipped from calming to causing cycles of vomiting. Hot showers calm skin nerve signals for a while.',
    },
    senior: {
      layers: [['cb1', 'CB1 receptor dysregulation', 'Downregulation with chronic use.'], ['trpv1', 'TRPV1 activation by heat', 'Explains hot-water and capsaicin relief.'], ['acute', 'Acute treatment', 'Fluids, haloperidol, topical capsaicin.'], ['cessation', 'Cessation is the cure', 'Motivational interviewing.']],
      clues: [['years', 'Years of daily use', 'cb1', 'Chronic.'], ['hot', 'Hot bathing', 'trpv1', 'Mechanism.'], ['tachy', 'Tachycardia and dryness', 'acute', 'Rehydrate.'], ['sleep', 'Uses for sleep and anxiety', 'cessation', 'Address needs.'], ['er', 'Repeat ER visits', 'cessation', 'Burden.']],
      wrap: 'Your model predicts resolution within weeks to months of stopping cannabis, with acute relief from fluids, haloperidol or capsaicin cream, and support for sleep and anxiety.',
    },
  },
  ddx: {
    junior: { options: [
      ['chs', 'Vomiting from long-term cannabis use', 'leading', 'Hot showers help, daily use.'],
      ['bug', 'Stomach bug', 'unlikely', 'Keeps coming back.'],
      ['block', 'Blocked intestine', 'cantmiss', 'Scans normal.'],
    ] },
    senior: { options: [
      ['chs', 'Cannabinoid hyperemesis syndrome', 'leading', 'Classic.'],
      ['cvs', 'Cyclic vomiting syndrome', 'possible', 'Overlap.'],
      ['dka', 'DKA', 'cantmiss', 'Check glucose.'],
      ['preg', 'Pregnancy', 'unlikely', 'Not applicable; check in others.'],
      ['eating', 'Eating disorder with purging', 'possible', 'Ask privately.'],
    ] },
  },
  labs: { r: [
    ['Basic metabolic panel', 'Low potassium, mild contraction alkalosis', '', 'normal', 'abnormal'],
    ['Glucose', 'Normal', '', 'normal', 'normal'],
    ['Lipase', 'Normal', '', 'normal', 'normal'],
    ['Urine drug screen', 'Positive for cannabinoids', '', '—', 'abnormal'],
  ] },
  decision: {
    junior: ['What helps Dmitri?', [
      ['Fluids now, and support to stop cannabis, which is the cure', 'Exactly.', true],
      ['More scans', 'Not needed.'],
      ['Use more cannabis for nausea', 'Makes it worse.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['IV fluids and potassium, haloperidol or topical capsaicin for acute symptoms, explain the diagnosis without judgment, motivational interviewing toward cessation, address sleep and anxiety, substance use treatment referral, follow-up', 'Correct.', true],
      ['Opioids for pain', 'Worsen nausea; avoid.'],
      ['Repeat endoscopy', 'Already normal.'],
    ]],
    wrap: 'Dmitri is surprised that cannabis could cause this. With support, he cuts back and then stops. His episodes end within two months.',
  },
  debrief: {
    science: 'The body has its own cannabinoid system that regulates nausea and calm. Years of heavy cannabis can disrupt it, causing cycles of vomiting. Heat activates skin receptors (TRPV1) that temporarily calm the nausea signals.',
    pearl: 'Cyclic vomiting plus hot-shower relief plus long-term heavy cannabis: cannabinoid hyperemesis. Stopping cannabis is the cure.',
    uncertainty: 'Why only some heavy users develop CHS is unknown.',
    human: 'Dmitri used cannabis to manage anxiety. His team helped find other ways.',
    closing: 'Ask privately, listen without judgment.',
  },
  founder: 'Teaching point: receptors and tolerance (Senior Unit 7). Pairs with Kellan (opioid) for a receptor-tolerance conference.',
});
