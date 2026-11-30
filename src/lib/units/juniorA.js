import { video, lesson, board, atlas, reflect, build, lab, check, exit, homework, caseFile, speaker, game, sim, conference, s } from './kit';

// Junior Units 2 to 6. Each unit is taught through an anchor patient, with
// related cases from the Case Library woven into homework, labs and the conference.

const CLASS = 'junior-classrooms';
const LAB = 'discovery-lab';

// ---------------------------------------------------------------------------
// Junior Unit 2: Food, Energy & Growth, through Darius (new type 1 diabetes).
// ---------------------------------------------------------------------------
export const JUNIOR_U2_SESSIONS = [
  s(1, 'childrens-clinic', 'Meet Darius: where does energy come from?', ['3.1.6-8.E', '3.2.6-8.D'],
    ['List what we need to learn to help Darius', 'Trace the energy in food back to the sun', 'Describe food as fuel and building material'],
    'Darius, 13, has lost weight even though he eats constantly. He is always thirsty and gets up at night to pee.',
    [
      video('meet', 'Why is Darius so thirsty?', 'Darius drinks bottle after bottle of water and still feels dry. His jeans are loose. Watch for clues and write every question you have.'),
      reflect('need', 'What do we need to know?', 10, 'Write three questions you would need answered to help Darius. Keep them; you will answer them by the end of the unit.'),
      lesson('energy', 'Lesson 1: Energy from the sun to your cells', 20, [
        'Plants capture light energy and store it in sugar through photosynthesis: carbon dioxide plus water, powered by light, makes glucose and oxygen.',
        'Animals, including you, get that stored energy by eating plants or animals that ate plants. Every bite traces back to the sun.',
        'Food gives you two things: fuel (energy) and building material (protein, fats and minerals for growing).',
        'Carbohydrates are broken down into glucose, the sugar your cells use most. Your blood carries glucose to every cell.',
        'Cells release the energy in glucose by combining it with oxygen. This is cellular respiration, and it makes carbon dioxide and water.',
      ], 'If Darius eats plenty of food, why might his body still be starving for energy?'),
      board('math', 'How much sugar is in your blood?', 8, 'At the blackboard: an adult has about 5 liters of blood with about 1 gram of glucose per liter. That is only about a teaspoon of sugar in your whole bloodstream. What happens if that number triples?'),
      exit(['Where did the energy in a slice of bread first come from?', 'Name the two jobs food does for your body.']),
    ],
    'Some cadets live with diabetes. Keep language neutral: diabetes is nobody’s fault.'),
  s(2, CLASS, 'Insulin: the key to the cell', ['3.1.6-8.G', '3.2.6-8.E'],
    ['Explain how insulin lets glucose into cells', 'Describe what happens when insulin is missing', 'Compare type 1 and type 2 diabetes'],
    'Darius’s finger-stick glucose is very high. His doctor says his cells are starving in a sea of sugar.',
    [
      lesson('insulin', 'Lesson 2: The key and the lock', 25, [
        'After you eat, blood glucose rises. Special cells in the pancreas sense it and release insulin.',
        'Insulin works like a key: it unlocks muscle and fat cells so glucose can move in.',
        'In type 1 diabetes, the immune system destroys the insulin-making cells. No insulin means glucose stays in the blood while cells starve.',
        'Starving cells burn fat and muscle instead, so Darius loses weight. Burning fat fast makes acids called ketones.',
        'The kidneys spill extra glucose into the urine, pulling water with it. That is why Darius pees so much and is always thirsty.',
        'In type 2 diabetes, the body makes insulin but cells stop responding well to it (insulin resistance).',
      ], 'Draw the key-and-lock model. Where does the system break in type 1? In type 2?'),
      caseFile('shaky', 'Case file: Shaky at Recess', 15, 'CASE-002', 'Maya has the opposite problem: too little sugar in her blood. Solve her case and compare her symptoms with Darius’s.'),
      homework('hw-a', 'Homework Set A', 20, ['Explain in your own words why Darius is thirsty.', 'Make a T-chart comparing type 1 and type 2 diabetes.', 'Write the word equation for cellular respiration.']),
    ],
    'Common mistake: “eating sugar causes type 1 diabetes.” It is an autoimmune disease.'),
  s(3, CLASS, 'Growing up: nutrients and growth', ['3.1.6-8.G', '3.5.6-8.K'],
    ['Name the main nutrient groups and their jobs', 'Explain how genes and environment both shape growth', 'Read a growth chart'],
    'Darius’s growth chart shows his weight dropping across lines. His doctor uses the chart like a story.',
    [
      lesson('nutrients', 'Lesson 3: Fuel and building blocks', 25, [
        'Carbohydrates give quick fuel. Fats store energy and build cell membranes. Proteins build muscle, enzymes and antibodies.',
        'Vitamins and minerals are tiny helpers: vitamin C builds collagen, vitamin D and calcium build bone, iron carries oxygen in red cells.',
        'Growth depends on genes (how tall your family is) and environment (food, sleep, illness, stress).',
        'A growth chart compares a child with many others the same age. Crossing lines downward is a clue that something is wrong.',
        'Children who don’t get enough protein can swell up with fluid even while starving, and children missing one vitamin can get very specific diseases.',
      ], 'Darius and a child with too little protein are both starving. How are their problems different?'),
      atlas('atlas-endo', 'Atlas: The pancreas and hormones', 15, '/atlas', 'The Hormones & Metabolism wing of the Atlas is being built. Until then, use the pancreas diagram in your ROUNDS Journal.'),
      build('plate', 'Build a growth plate', 40, 'In teams, use food cards to build three days of meals for a growing 13-year-old. Label each food by what it gives: fuel, building blocks or helpers. Then build a version that would cause one of these: scurvy, rickets or iron deficiency.'),
      caseFile('milk', 'Case file: The Milk Toddler', 20, 'CASE-160', 'Kaito drinks so much milk that he has no room for iron-rich food. Solve his case, then connect it to your growth plate.', 'lesson'),
      exit(['Name one vitamin or mineral and the job it does.', 'What does it mean when a child crosses growth-chart lines downward?']),
    ]),
  s(4, LAB, 'Lab: testing for sugar and conserving mass', ['3.2.6-8.D', '3.2.6-8.E', '3.5.6-8.EE'],
    ['Test simulated urine samples for glucose', 'Show that mass is conserved in a chemical reaction', 'Use data as evidence'],
    'Darius’s urine dipstick is bright with sugar. Today you run the test yourself.',
    [
      lab('lab', 'Sugar test and sealed-bag reaction', 40, 'Part 1: use glucose test strips on four mystery “urine” samples (water with food coloring, some with sugar). Record which are positive. Part 2: mix baking soda and vinegar in a sealed zip bag on a scale. Record mass before and after. Then open the bag and weigh again.'),
      reflect('cer', 'Claim, evidence, reasoning', 15, 'Claim: In a chemical reaction, atoms are rearranged, not created or destroyed. Use your sealed-bag data as evidence, and explain why the open bag seemed to lose mass.'),
    ],
    'Use only simulated urine. Have goggles on for the baking soda reaction.'),
  s(5, LAB, 'Build: a pancreas feedback model', ['3.1.6-8.G', '3.5.6-8.GG'],
    ['Model a feedback loop for blood sugar', 'Explain how insulin pumps and sensors copy the pancreas'],
    'Darius will start insulin. He asks how a little device can do the pancreas’s job.',
    [
      build('loop', 'Build a feedback loop', 30, 'In teams, act out blood sugar control: one cadet is the blood (holding sugar cubes), one the pancreas (with insulin keys), several are cells (locked doors). Run a meal, a soccer game and a skipped insulin dose. Then draw your loop as a diagram.'),
      homework('hw-b', 'Homework Set B', 25, ['Explain how a glucose sensor and insulin pump work together like a pancreas.', 'Solve the Case Library case “Thirsty All the Time” at Cadet level and write two clues you found.', 'Write a CER paragraph: “Food gives the body both energy and building blocks.”']),
    ]),
  s(6, 'main-auditorium', 'Speaker and the Fuel Up tournament', ['3.1.6-8.E', '3.5.6-8.HH'],
    ['Hear how a diabetes team helps kids manage daily life', 'Practice energy flow and blood sugar under game pressure'],
    'A diabetes educator explains what Darius’s first week at home will be like.',
    [
      speaker('When the Body Can’t Use Its Fuel', 'A pediatric endocrinologist or diabetes educator covers how glucose and insulin work, how to recognize new diabetes, and what daily life looks like with sensors and pumps. Then 5 minutes on “How did you get here?” and 15 minutes of Q&A. Bring one question.'),
      game('Fuel Up', 'Teams run a body for a day, playing meal, activity and sleep cards to keep blood sugar in range. Insulin cards unlock cells; skipped-dose and sick-day cards push sugar out of range. Bonus round: trace a meal’s energy back to the sun.'),
    ]),
  s(7, 'simulation-center', 'Simulation: Thirsty All the Time', ['3.1.6-8.G', '3.2.6-8.D', '3.2.6-8.E'],
    ['Interview Darius and his family', 'Read his exam, glucose and urine results', 'Explain the diagnosis kindly and simply'],
    'Your turn to be the healer.',
    [
      sim('case', 'Solve “Thirsty All the Time”', 40, 'CASE-063', 'Ask about thirst, urination, weight loss, energy and family history. Examine him, then read his glucose, ketones and urine results.'),
      reflect('debrief', 'Debrief', 15, 'Go back to the three questions you wrote in Session 1. Which can you answer now? What surprised you?'),
    ]),
  s(8, 'study-tables', 'Case conference prep', ['3.5.6-8.HH'],
    ['Build a 5-slide case presentation as a team', 'Compare Darius with a second patient'],
    'Your team presents Darius on Saturday, alongside one patient whose energy problem is different.',
    [
      conference('slides', 'Build your five slides', 55, '1. Darius’s story. 2. Exam and labs (glucose, ketones, urine sugar). 3. The science: energy from food to cells and the insulin key. 4. Compare with Maya (low sugar) or Devontae (insulin resistance): same fuel, different problem. 5. The plan, and what Darius should know.'),
    ]),
  s(9, 'cadet-showcase', 'Case conference and Fuel Scientist badge', ['3.1.6-8.E', '3.1.6-8.G', '3.2.6-8.D', '3.2.6-8.E'],
    ['Present Darius’s case with evidence', 'Pass the unit check and earn the Fuel Scientist badge'],
    'Darius goes home with a plan, a sensor and a team.',
    [
      conference('present', 'Present to the faculty', 60, 'Each team presents for 8 minutes. Faculty ask each team one “why” question.'),
      caseFile('stretch', 'Stretch case: Dark Skin on the Neck', 20, 'CASE-351', 'Devontae’s cells are starting to ignore insulin. What would you tell him and his grandmother?', 'lesson'),
      check('check', 'Unit check', 20, [
        'Trace the energy in a hamburger back to the sun.',
        'What does insulin do, and what happens without it?',
        'Why does Darius pee so much and stay thirsty?',
        'In a sealed bag, the mass before and after a reaction is the same. Why?',
        'Name one vitamin or mineral and the disease its lack causes.',
        'How is type 2 diabetes different from type 1?',
      ]),
    ]),
];

// ---------------------------------------------------------------------------
// Junior Unit 3: Senses, Brain & Signals, through Chris (concussion).
// ---------------------------------------------------------------------------
export const JUNIOR_U3_SESSIONS = [
  s(1, 'brain-nerve-center', 'Meet Chris: what just happened to his brain?', ['3.1.6-8.H'],
    ['List what we need to learn to help Chris', 'Name the main parts of the brain and their jobs', 'Explain that the brain is soft and floats inside the skull'],
    'Chris, 15, took a hard tackle. He got up, but he can’t remember walking off the field and keeps asking the same questions.',
    [
      video('meet', 'Back in the game?', 'Chris’s coach wants to know if he can go back in. Watch the sideline video and write down every clue and question.'),
      reflect('need', 'What do we need to know?', 10, 'Write three questions you would need answered before deciding if Chris can play.'),
      lesson('brain', 'Lesson 1: The brain, the body’s command center', 20, [
        'The cerebrum handles thinking, memory, movement and senses. The cerebellum coordinates balance. The brainstem runs breathing and heart rate.',
        'The brain is about as soft as firm tofu. It floats in fluid inside the skull, which cushions everyday bumps.',
        'A big hit makes the brain move and twist inside the skull. Cells are stretched, and their signaling goes haywire for a while.',
        'A concussion is a brain injury even when scans look normal. Symptoms include headache, confusion, memory gaps, dizziness and light sensitivity.',
      ], 'Why might a brain injury not show up on a CT scan?'),
      board('speed', 'How fast is a nerve signal?', 8, 'At the blackboard: a fast nerve signal travels about 100 meters per second. How long does it take a signal to travel from your toe to your brain (about 1.5 m)? Compare that with the speed of sound.'),
      exit(['Name two parts of the brain and their jobs.', 'Why can someone have a concussion with a normal scan?']),
    ],
    'Some cadets have had concussions. Invite stories only if they want to share.'),
  s(2, CLASS, 'Neurons: how signals travel', ['3.1.6-8.H', '3.2.6-8.I'],
    ['Describe the parts of a neuron', 'Explain how electrical and chemical signals pass a message', 'Connect neurotransmitters to medicines and poisons'],
    'Chris’s symptoms come from neurons that can’t signal normally for a while.',
    [
      lesson('neurons', 'Lesson 2: Neurons and synapses', 25, [
        'A neuron has dendrites (listeners), a cell body, an axon (a long wire) and axon terminals (senders).',
        'Signals travel down the axon as an electrical pulse made by charged particles (ions) moving in and out of the cell.',
        'At the gap between neurons, the synapse, the signal becomes chemical. Neurotransmitters cross the gap and start the next neuron firing.',
        'Some poisons and venoms act at synapses: certain pesticides keep a signal switched on, and black widow venom makes nerves dump their signal chemicals.',
        'After a concussion, neurons need extra energy to rebalance their ions, so the brain tires easily and needs rest.',
      ], 'If neurotransmitters got stuck “on,” what might happen to muscles?'),
      caseFile('spider', 'Case file: Belly Cramps After a Woodpile', 15, 'CASE-326', 'Cody’s cramps come from venom acting on synapses. Solve the case and explain it with your neuron diagram.'),
      homework('hw-a', 'Homework Set A', 20, ['Label a neuron and the path of a signal.', 'Explain the difference between an electrical and a chemical signal in the nervous system.', 'Name three concussion symptoms.']),
    ]),
  s(3, CLASS, 'Senses and memory', ['3.1.6-8.H', '3.5.6-8.L'],
    ['Explain how sense receptors turn stimuli into signals', 'Describe how memories form and why concussions disrupt them'],
    'Chris can’t remember the play that hurt him. His brain didn’t record it.',
    [
      lesson('senses', 'Lesson 3: From senses to memories', 25, [
        'Sense receptors in eyes, ears, skin, nose and tongue turn light, sound, touch and chemicals into nerve signals.',
        'The brain combines those signals, decides what matters and stores some as memories.',
        'Short-term memories become long-term ones when the brain replays and strengthens connections, often during sleep.',
        'A concussion can interrupt that recording, which is why Chris has a gap around the hit.',
        'Seizures are a different signal problem: a burst of too many neurons firing at once.',
      ], 'Why does sleep matter so much for learning and for recovering from a concussion?'),
      atlas('atlas-brain', 'Atlas: Brain and nerves', 15, '/atlas', 'The Brain & Nerves wing of the Atlas is being built. Use the brain map in your ROUNDS Journal for now.'),
      caseFile('daydream', 'Case file: The Daydreamer', 20, 'CASE-124', 'Clara keeps “zoning out” in class. Is it daydreaming or a signal problem? Solve the case.', 'lesson'),
      build('map', 'Draw a brain map', 40, 'Draw the brain and label five areas with their jobs. Add arrows showing the path from Chris’s eyes seeing a ball to his legs moving to catch it. Mark which steps a concussion slows down.'),
      exit(['How does a sound become a nerve signal?', 'Why does Chris have a memory gap?']),
    ]),
  s(4, LAB, 'Lab: reaction time, memory and fields', ['3.2.6-8.K', '3.2.6-8.S', '3.5.6-8.L'],
    ['Measure reaction time and memory', 'Explore magnetic fields', 'Use data to compare conditions'],
    'Doctors test reaction time and memory to track concussion recovery. Today you collect your own baseline.',
    [
      lab('lab', 'Ruler drop, memory list and magnet fields', 40, 'Part 1: ruler-drop reaction test, 5 trials each, with and without a distraction. Part 2: memorize a 15-word list and recall it after 1 minute and after 10 minutes. Part 3: map the magnetic field around a bar magnet with iron filings or a compass, and discuss how MRI uses strong magnets to image the brain.'),
      reflect('cer', 'Claim, evidence, reasoning', 15, 'Claim: Distractions slow reaction time. Use your class data as evidence. Then explain why a baseline test before the season helps doctors after a concussion.'),
    ]),
  s(5, LAB, 'Build: a helmet sensor plan', ['3.2.6-8.I', '3.5.6-8.L'],
    ['Design a sensor that could warn of a hard hit', 'Explain return-to-learn and return-to-play steps'],
    'Chris’s team wants a way to spot hard hits sooner.',
    [
      build('sensor', 'Design a hit sensor', 30, 'In teams, sketch a helmet or mouthguard sensor that could flag a hard hit. Decide what it measures, how it alerts the coach, and one way it could be wrong.'),
      homework('hw-b', 'Homework Set B', 25, ['Put the return-to-learn and return-to-play steps in order.', 'Solve the Case Library case “Back in the Game?” at Cadet level.', 'Write a CER paragraph: “Neurons communicate with both electrical and chemical signals.”']),
    ]),
  s(6, 'main-auditorium', 'Speaker and Signal Relay', ['3.1.6-8.H', '3.2.6-8.I'],
    ['Hear how a sports medicine doctor manages concussion', 'Practice the signal pathway under game pressure'],
    'A sports medicine doctor explains how Chris will get back to school and sports.',
    [
      speaker('Your Brain After a Hit', 'A sports medicine physician or athletic trainer covers how neurons signal, what a concussion does and how return-to-learn and return-to-play work. Then 5 minutes on “How did you get here?” and 15 minutes of Q&A.'),
      game('Signal Relay', 'Teams pass a signal from receptor to brain to muscle as fast as possible. Synapse cards speed or block the relay; concussion cards force rest stops. Win by delivering clean signals, not just fast ones.'),
    ]),
  s(7, 'simulation-center', 'Simulation: Back in the Game?', ['3.1.6-8.H', '3.2.6-8.I'],
    ['Assess Chris on the sideline and in clinic', 'Decide when he can return to learning and play'],
    'Your turn to be the healer.',
    [
      sim('case', 'Solve “Back in the Game?”', 40, 'CASE-026', 'Ask about the hit, memory, headache and vision. Examine his balance and thinking, then decide whether he needs a scan and when he can return.'),
      reflect('debrief', 'Debrief', 15, 'Return to your Session 1 questions. What changed in your thinking?'),
    ]),
  s(8, 'study-tables', 'Case conference prep', ['3.5.6-8.L'],
    ['Build a 5-slide case presentation as a team'],
    'Your team presents Chris on Saturday, compared with a second brain-signal patient.',
    [
      conference('slides', 'Build your five slides', 55, '1. Chris’s story. 2. What the exam showed and why scans can be normal. 3. The science: neurons, synapses and what a hit does. 4. Compare with Clara (absence seizures) or Luca (a seizure with fever): a different signal problem. 5. The return-to-learn and return-to-play plan.'),
    ]),
  s(9, 'cadet-showcase', 'Case conference and Signal Tracker badge', ['3.1.6-8.H', '3.2.6-8.I', '3.2.6-8.K', '3.2.6-8.S', '3.5.6-8.L'],
    ['Present Chris’s case with evidence', 'Pass the unit check and earn the Signal Tracker badge'],
    'Chris is back in class, and soon back on the field.',
    [
      conference('present', 'Present to the faculty', 60, 'Each team presents for 8 minutes. Faculty ask each team one “why” question.'),
      caseFile('stretch', 'Stretch case: Shaking With a Fever', 20, 'CASE-123', 'Luca has a seizure with a fever. Use your neuron knowledge to explain what happened.', 'lesson'),
      check('check', 'Unit check', 20, [
        'Name the parts of a neuron and what each does.',
        'What happens at a synapse?',
        'Why can a concussion happen without a skull fracture?',
        'Why do concussed students need a gradual return to school?',
        'How does a magnet help doctors see the brain?',
        'What did your reaction-time data show about distractions?',
      ]),
    ]),
];

// ---------------------------------------------------------------------------
// Junior Unit 4: Genes, Traits & Inheritance, through Efua (newborn screen).
// ---------------------------------------------------------------------------
export const JUNIOR_U4_SESSIONS = [
  s(1, 'newborn-nursery', 'Meet Efua: a phone call about a newborn', ['3.1.6-8.M'],
    ['List what we need to learn to help Efua’s family', 'Explain what a gene is', 'Describe why every newborn is screened'],
    'Efua is two weeks old and healthy-looking. Her parents get a call: her newborn screen shows sickle cell disease.',
    [
      video('meet', 'A phone call about Efua', 'Efua’s parents both feel healthy. How could their baby have a genetic disease? Watch and write your questions.'),
      reflect('need', 'What do we need to know?', 10, 'Write three questions Efua’s parents would want answered.'),
      lesson('genes', 'Lesson 1: Genes are instructions', 20, [
        'DNA is a long molecule in the nucleus of your cells. It is written in four chemical letters: A, T, C and G.',
        'A gene is a section of DNA with instructions to build one protein, such as hemoglobin.',
        'You have two copies of most genes, one from each parent.',
        'Every newborn gets a heel-prick blood test that checks for dozens of conditions, so treatment can start before a baby gets sick.',
      ], 'Why is it better to find sickle cell disease at two weeks than at two years?'),
      board('letters', 'How much DNA?', 8, 'At the blackboard: each cell holds about 3 billion DNA letter pairs. If you typed one letter per second, how many years would it take to type one copy?'),
      exit(['What is a gene?', 'Why does every newborn get screened?']),
    ],
    'Some cadets carry sickle cell trait or have family with the disease. Keep the tone hopeful and factual.'),
  s(2, CLASS, 'From gene to protein to trait', ['3.1.6-8.N'],
    ['Explain how genes make proteins', 'Show how one changed letter can change a protein'],
    'Efua’s hemoglobin gene has one changed letter. That one letter changes how her red cells behave.',
    [
      lesson('protein', 'Lesson 2: One letter, one protein', 25, [
        'Cells read a gene’s DNA letters in groups of three. Each group stands for one amino acid, a building block of proteins.',
        'Amino acids chain together and fold into a protein with a specific shape. Shape decides the job.',
        'In sickle cell disease, one letter change swaps one amino acid in hemoglobin. When oxygen is low, the changed hemoglobin sticks together into long rods.',
        'The rods bend red cells into stiff sickle shapes that block vessels and break apart early.',
        'A mutation is a change in DNA. Some cause disease, many do nothing, and a few help.',
      ], 'How can a change in just one letter out of 3 billion matter so much?'),
      caseFile('ama', 'Case file: Tired All the Time', 15, 'CASE-062', 'Revisit Ama from Unit 1. Now explain her sickled cells starting from the DNA letter.'),
      homework('hw-a', 'Homework Set A', 20, ['Draw the path: DNA → protein → cell shape → symptom for sickle cell disease.', 'Define mutation in your own words.', 'Give one example of a trait controlled mostly by genes and one shaped by environment.']),
    ]),
  s(3, CLASS, 'Punnett squares and probability', ['3.1.6-8.M', '3.1.6-8.R'],
    ['Use a Punnett square to predict inheritance', 'Explain carriers and recessive conditions', 'Compare dominant, recessive and chromosome changes'],
    'Efua’s parents each carry one sickle gene. They want to know the chances for their next baby.',
    [
      lesson('punnett', 'Lesson 3: Predicting the odds', 25, [
        'A recessive condition shows up only when a child gets two changed copies, one from each parent.',
        'A carrier has one changed copy and one typical copy. Carriers are usually healthy, like Efua’s parents (sickle cell trait).',
        'When both parents are carriers, each pregnancy has a 1 in 4 chance of the disease, 2 in 4 of being a carrier and 1 in 4 of neither.',
        'Chance resets every pregnancy, like flipping a coin.',
        'Some conditions come from a whole extra chromosome rather than one gene, such as Down syndrome (an extra chromosome 21).',
      ], 'If a family has three children with sickle cell disease, are their chances different for the fourth? Why?'),
      atlas('atlas-rbc', 'Atlas: Red blood cells', 15, '/atlas/blood/red-blood-cells'),
      build('squares', 'Punnett square challenge', 40, 'Work through squares for sickle cell disease, cystic fibrosis (also recessive) and a dominant trait. Then flip coins to model 20 families and compare your results with the predicted 1-in-4.'),
      exit(['What is a carrier?', 'Two carriers have a baby. What is the chance the baby has the disease?']),
    ]),
  s(4, LAB, 'Lab: strawberry DNA and a mutation model', ['3.1.6-8.N'],
    ['Extract DNA from a strawberry', 'Model how one mutation changes a protein'],
    'DNA is real stuff you can hold. Today you pull it out of a strawberry.',
    [
      lab('lab', 'Strawberry DNA and bead proteins', 40, 'Part 1: mash a strawberry with soapy salt water, filter it, and layer cold rubbing alcohol on top. Spool the white strands of DNA. Part 2: use a codon chart and colored beads to build a short “hemoglobin” chain, then change one letter and rebuild it.'),
      reflect('cer', 'Claim, evidence, reasoning', 15, 'Claim: A single DNA letter change can change a protein. Use your bead model as evidence.'),
    ],
    'Use chilled isopropyl alcohol; keep it away from flames.'),
  s(5, LAB, 'Build: a family tree', ['3.1.6-8.M', '3.1.6-8.R'],
    ['Build and read a pedigree', 'Explain how genetic counselors help families'],
    'Efua’s genetic counselor draws a family tree to explain who else might be a carrier.',
    [
      build('pedigree', 'Draw a pedigree', 30, 'Using a made-up family, draw a three-generation pedigree for a recessive condition. Shade affected people and half-shade carriers. Find who else should be offered testing.'),
      homework('hw-b', 'Homework Set B', 25, ['Solve the Case Library case “A Phone Call About Efua” at Cadet level.', 'Solve “Salty Kisses” and explain why cystic fibrosis follows the same inheritance pattern.', 'Write a CER paragraph: “Genes are passed from parents to children in predictable patterns.”']),
    ]),
  s(6, 'main-auditorium', 'Speaker and Warriors Thrive', ['3.1.6-8.N', '3.1.6-8.R'],
    ['Hear how genes, screening and cures connect', 'Practice inheritance under game pressure'],
    'A blood specialist explains how Efua will be cared for, and what cures are coming.',
    [
      speaker('One Letter, One Disease', 'A hematologist or genetic counselor covers genes to proteins, newborn screening and new gene therapies and cures. Then 5 minutes on “How did you get here?” and 15 minutes of Q&A.'),
      game('Warriors Thrive and Punnett Pairs', 'Play a round of Warriors Thrive, the cooperative sickle cell game, then a Punnett-square card game where teams predict and test the traits of card families.'),
    ]),
  s(7, 'simulation-center', 'Simulation: A Phone Call About Efua', ['3.1.6-8.M', '3.1.6-8.N'],
    ['Talk with Efua’s parents', 'Read the newborn screen and confirmatory test', 'Explain inheritance with a Punnett square'],
    'Your turn to be the healer.',
    [
      sim('case', 'Solve “A Phone Call About Efua”', 40, 'CASE-064', 'Ask about the family, explain the screen result, review the confirmatory test and plan her first care steps, including penicillin and vaccines.'),
      reflect('debrief', 'Debrief', 15, 'Which of your Session 1 questions can you answer now? Which would you still ask a genetic counselor?'),
    ]),
  s(8, 'study-tables', 'Case conference prep', ['3.1.6-8.R'],
    ['Build a 5-slide case presentation as a team'],
    'Your team presents Efua on Saturday, alongside a second genetic patient.',
    [
      conference('slides', 'Build your five slides', 55, '1. Efua’s story and the phone call. 2. The screen and confirmatory test. 3. The science: DNA letter to hemoglobin to sickled cell. 4. The Punnett square for her parents, compared with Mateus (cystic fibrosis) or Baby Gianna (an extra chromosome). 5. The plan and hope: care, cures and support.'),
    ]),
  s(9, 'cadet-showcase', 'Case conference and Gene Detective badge', ['3.1.6-8.M', '3.1.6-8.N', '3.1.6-8.R'],
    ['Present Efua’s case with evidence', 'Pass the unit check and earn the Gene Detective badge'],
    'Efua’s family leaves with answers, a care team and hope.',
    [
      conference('present', 'Present to the faculty', 60, 'Each team presents for 8 minutes. Faculty ask each team one “why” question.'),
      caseFile('stretch', 'Stretch case: An Extra Chromosome, a Whole Child', 20, 'CASE-263', 'Baby Gianna has Down syndrome. How is a chromosome change different from a single-letter change?', 'lesson'),
      check('check', 'Unit check', 20, [
        'What is the relationship between DNA, genes and proteins?',
        'How does one letter change cause sickle cell disease?',
        'Complete a Punnett square for two carriers and give the odds.',
        'Why are carriers usually healthy?',
        'Why does every newborn get screened?',
        'Name one trait shaped by genes and one shaped by environment.',
      ]),
    ]),
];

// ---------------------------------------------------------------------------
// Junior Unit 5: Survival, Selection & Superbugs, through Jalen (resistant ear infection).
// ---------------------------------------------------------------------------
export const JUNIOR_U5_SESSIONS = [
  s(1, 'childrens-clinic', 'Meet Jalen: the medicine that didn’t work', ['3.1.6-8.D', '3.5.6-8.I'],
    ['List what we need to learn to help Jalen', 'Compare bacteria and viruses', 'Explain what antibiotics do'],
    'Jalen’s ear still hurts after a full course of antibiotics. His mom wonders why the medicine didn’t work.',
    [
      video('meet', 'The ear infection that came back', 'Jalen finished his antibiotic and his ear still hurts. Listen to his mom’s story and write down every clue.'),
      reflect('need', 'What do we need to know?', 10, 'Write three questions you would ask to figure out why Jalen’s medicine didn’t work.'),
      lesson('germs', 'Lesson 1: Bacteria, viruses and antibiotics', 20, [
        'Bacteria are single living cells. Most are harmless or helpful, like those in your gut; a few cause disease.',
        'Viruses are much smaller and can only copy themselves inside your cells.',
        'Antibiotics kill bacteria or stop them from growing. They do nothing against viruses like colds and flu.',
        'Many ear infections are viral or clear on their own, so doctors often watch and wait before prescribing antibiotics.',
      ], 'Why would taking antibiotics for a cold be a bad idea?'),
      board('double', 'How fast do bacteria multiply?', 8, 'At the blackboard: some bacteria divide every 20 minutes. Starting with one, how many are there after 2 hours? After 6 hours? Graph it.'),
      exit(['Name one difference between bacteria and viruses.', 'What do antibiotics treat, and what don’t they treat?']),
    ]),
  s(2, CLASS, 'Variation and natural selection', ['3.1.6-8.O', '3.1.6-8.P'],
    ['Explain variation within a population', 'Describe natural selection step by step', 'Apply selection to antibiotic resistance'],
    'Among the billions of bacteria in Jalen’s ear, a few happened to resist the antibiotic.',
    [
      lesson('selection', 'Lesson 2: Survival of the fittest bacteria', 25, [
        'Individuals in a population vary. Some variation comes from random changes in DNA.',
        'When the environment changes, individuals with helpful traits survive and reproduce more. This is natural selection.',
        'An antibiotic is an environmental change for bacteria. The few with resistance survive and multiply.',
        'Stopping antibiotics early or using them when not needed gives resistant bacteria more chances to win.',
        'Bacteria can also share resistance genes with each other, spreading resistance even faster.',
      ], 'Is resistance something a bacterium “decides” to do? Explain using variation and selection.'),
      caseFile('abscess', 'Case file: Abscesses That Keep Coming Back', 15, 'CASE-183', 'Rashid’s white cells can’t kill certain germs, so infections keep coming back. Solve the case and compare what his immune system can’t do with what antibiotics can.'),
      homework('hw-a', 'Homework Set A', 20, ['List the steps of natural selection in order.', 'Explain how antibiotic resistance is an example of natural selection.', 'Give two ways people can slow resistance.']),
    ]),
  s(3, CLASS, 'Fossils, skeletons and shared ancestry', ['3.1.6-8.Q', '3.1.6-8.S', '3.1.6-8.T'],
    ['Use fossils and skeletons as evidence of change over time', 'Compare structures across species'],
    'Selection doesn’t just shape bacteria. It has shaped every living thing, including the bones in Jalen’s arm.',
    [
      lesson('evidence', 'Lesson 3: Evidence of change over time', 25, [
        'Fossils show that life on Earth has changed over millions of years. Rock layers put them in order.',
        'Many animals share the same bone plan in their limbs: one upper bone, two lower bones, wrist and fingers. A human arm, a bat wing and a whale flipper all follow it.',
        'Shared structures suggest shared ancestors.',
        'Embryos of different animals look similar early on, another clue to common ancestry.',
        'Bacteria evolve fast enough that we can watch selection happen in a lab in days.',
      ], 'Why can we see bacteria evolve in days but need fossils to see animals evolve?'),
      atlas('atlas-immune', 'Atlas: The immune system', 15, '/atlas/blood/white-blood-cells'),
      build('limbs', 'Compare limb skeletons', 40, 'Compare diagrams of a human arm, cat leg, bat wing and whale flipper. Color the matching bones the same color in each. Write how each limb is adapted for its use.'),
      exit(['What is one piece of evidence for common ancestry?', 'Why do matching limb bones suggest shared ancestors?']),
    ]),
  s(4, LAB, 'Lab: bead selection simulation', ['3.1.6-8.O', '3.1.6-8.P', '3.5.6-8.KK'],
    ['Model natural selection with a bead population', 'Graph how a population changes over generations'],
    'You model what happened inside Jalen’s ear, one generation at a time.',
    [
      lab('lab', 'The bead superbug simulation', 40, 'Start with a cup of 50 beads: 45 white (killed by the antibiotic) and 5 red (resistant). Each round, the “antibiotic” removes most white beads; survivors “reproduce” by doubling. Run 5 generations with a full course and 5 with a course stopped early. Graph the percentage of red beads each round.'),
      reflect('cer', 'Claim, evidence, reasoning', 15, 'Claim: Using antibiotics selects for resistant bacteria. Use your graph as evidence and explain what stopping early did.'),
    ]),
  s(5, LAB, 'Build: a superbug awareness campaign', ['3.5.6-8.I', '3.5.6-8.KK'],
    ['Design a message that helps families use antibiotics wisely', 'Explain One Health: people, animals and the environment are connected'],
    'Jalen’s doctor wants to help families understand when antibiotics help and when they don’t.',
    [
      build('poster', 'Design a campaign', 30, 'In teams, design a poster, short video script or social post that explains one antibiotic rule clearly for families. Include one fact about animals or the environment (One Health).'),
      homework('hw-b', 'Homework Set B', 25, ['Solve the Case Library case “The Ear Infection That Came Back” at Cadet level.', 'Solve “Honey-Colored Crusts” and decide whether it needs an antibiotic cream or pills.', 'Write a CER paragraph: “Natural selection explains antibiotic resistance.”']),
    ]),
  s(6, 'main-auditorium', 'Speaker and Superbug Showdown', ['3.1.6-8.P', '3.5.6-8.I'],
    ['Hear how infectious disease doctors fight resistance', 'Practice selection under game pressure'],
    'An infectious diseases doctor explains how hospitals fight superbugs.',
    [
      speaker('The Race Against Superbugs', 'An infectious diseases physician, microbiologist or pharmacist covers how bacteria evolve resistance, using antibiotics wisely and One Health. Then 5 minutes on “How did you get here?” and 15 minutes of Q&A.'),
      game('Superbug Showdown', 'Teams play as bacteria populations against a doctor team. Mutation cards add variation, antibiotic cards apply selection, and stewardship cards (finishing the course, handwashing, vaccines) help the doctors win.'),
    ]),
  s(7, 'simulation-center', 'Simulation: The Ear Infection That Came Back', ['3.1.6-8.D', '3.1.6-8.P'],
    ['Interview Jalen and his mom', 'Look in his ear and read the culture', 'Choose a treatment and explain it'],
    'Your turn to be the healer.',
    [
      sim('case', 'Solve “The Ear Infection That Came Back”', 40, 'CASE-065', 'Ask about the first infection, the antibiotic and how it was taken. Examine his ear, read the culture and sensitivity results, and choose a plan.'),
      reflect('debrief', 'Debrief', 15, 'Which Session 1 questions can you answer now?'),
    ]),
  s(8, 'study-tables', 'Case conference prep', ['3.5.6-8.I'],
    ['Build a 5-slide case presentation as a team'],
    'Your team presents Jalen on Saturday.',
    [
      conference('slides', 'Build your five slides', 55, '1. Jalen’s story. 2. Exam and culture results. 3. The science: variation, selection and resistance, with your bead graph. 4. Compare with Rocco (impetigo) or Rashid (white cells that can’t kill germs). 5. The plan and your family message.'),
    ]),
  s(9, 'cadet-showcase', 'Case conference and Superbug Fighter badge', ['3.1.6-8.D', '3.1.6-8.O', '3.1.6-8.P', '3.1.6-8.Q', '3.1.6-8.S', '3.1.6-8.T'],
    ['Present Jalen’s case with evidence', 'Pass the unit check and earn the Superbug Fighter badge'],
    'Jalen’s ear heals, and his family knows how to use antibiotics wisely.',
    [
      conference('present', 'Present to the faculty', 60, 'Each team presents for 8 minutes. Faculty ask each team one “why” question.'),
      caseFile('stretch', 'Stretch case: The Spreading Red Leg', 20, 'CASE-299', 'Zeke’s leg infection is spreading. What would you want to know about resistance before choosing a medicine?', 'lesson'),
      check('check', 'Unit check', 20, [
        'Explain natural selection in four steps.',
        'Why does stopping antibiotics early help resistant bacteria?',
        'Why don’t antibiotics treat colds?',
        'Give one piece of evidence for common ancestry.',
        'What did your bead simulation show?',
        'What is One Health?',
      ]),
    ]),
];

// ---------------------------------------------------------------------------
// Junior Unit 6: Ecosystems & Outbreaks, through Sophie (Lyme disease).
// ---------------------------------------------------------------------------
export const JUNIOR_U6_SESSIONS = [
  s(1, 'infection-immunity-clinic', 'Meet Sophie: a rash after camp', ['3.1.6-8.I', '3.1.6-8.U'],
    ['List what we need to learn to help Sophie', 'Describe how ticks, mice and deer share an ecosystem', 'Explain what a vector is'],
    'Sophie, 10, has a growing red ring on her leg after a week at summer camp. She feels feverish and achy.',
    [
      video('meet', 'The bull’s-eye', 'Sophie spent a week at a camp in the woods. Watch for clues about where she was and what she was exposed to.'),
      reflect('need', 'What do we need to know?', 10, 'Write three questions you would ask Sophie’s family.'),
      lesson('vector', 'Lesson 1: Germs that travel by animal', 20, [
        'An ecosystem is all the living things in an area plus their environment.',
        'A vector is a living thing, often an insect or tick, that carries a germ from one host to another.',
        'Lyme disease bacteria live in mice and other small animals. Ticks pick them up while feeding and pass them on at their next meal.',
        'Deer carry adult ticks and help them reproduce, so changes in deer and mouse numbers change Lyme risk for people.',
      ], 'If a forest lost its foxes and owls, what might happen to the number of mice and Lyme cases?'),
      board('rate', 'Counting cases', 8, 'At the blackboard: if a town of 20,000 had 30 Lyme cases, what is the rate per 100,000 people? Compare it with a town of 5,000 with 12 cases.'),
      exit(['What is a vector?', 'Name two animals in the Lyme disease cycle and their roles.']),
    ]),
  s(2, CLASS, 'Food webs and energy flow', ['3.1.6-8.J', '3.1.6-8.K'],
    ['Build a food web', 'Trace energy and matter through an ecosystem', 'Predict how changing one population affects others'],
    'Sophie’s tick was part of a food web in the woods around her camp.',
    [
      lesson('web', 'Lesson 2: Who eats whom', 25, [
        'Producers (plants) capture energy from the sun. Consumers eat producers or other consumers. Decomposers recycle matter.',
        'Only about 10% of energy passes from one level of a food chain to the next; most is used or lost as heat.',
        'Matter cycles: the carbon in a leaf can end up in a mouse, a tick, a fox and the soil.',
        'Removing or adding one species ripples through the web.',
        'Parasites and germs are part of food webs too.',
      ], 'Why are there always fewer top predators than plants in an ecosystem?'),
      caseFile('camping', 'Case file: Fever After the Camping Trip', 15, 'CASE-200', 'Wyatt got sick after a different trip outdoors. Solve the case and identify the vector.'),
      homework('hw-a', 'Homework Set A', 20, ['Draw a forest food web that includes the Lyme disease cycle.', 'Explain the 10% energy rule with an example.', 'Predict what happens to ticks if deer are removed.']),
    ]),
  s(3, CLASS, 'How outbreaks spread', ['3.1.6-8.L', '3.4.6-8.D'],
    ['Describe how infections spread person to person and from animals', 'Explain contact tracing and herd immunity', 'Connect weather and climate to disease ranges'],
    'Health officials notice more Lyme cases each summer in Sophie’s county.',
    [
      lesson('spread', 'Lesson 3: Disease detectives', 25, [
        'Germs spread through the air, droplets, touch, food and water, or vectors.',
        'Epidemiologists track who gets sick, where and when, to find the source.',
        'Contact tracing finds people exposed to a contagious person so they can get care early.',
        'When enough people are vaccinated, germs can’t find new hosts, protecting babies and people who can’t be vaccinated. This is herd immunity.',
        'Warmer winters let ticks and mosquitoes survive farther north, spreading some diseases to new places.',
      ], 'Why does Lyme disease spread differently from measles?'),
      atlas('atlas-immune', 'Atlas: White blood cells', 15, '/atlas/blood/white-blood-cells'),
      build('map', 'Map an outbreak', 40, 'Use a data set of made-up cases on a town map. Mark each case with its date. Find the likely source and draw how the outbreak spread. Decide where you would send prevention messages.'),
      exit(['Name three ways germs spread.', 'What is herd immunity?']),
    ]),
  s(4, LAB, 'Lab: tick habitat and disease spread', ['3.1.6-8.I', '3.1.6-8.U', '3.4.6-8.F'],
    ['Collect or analyze habitat data', 'Model disease spread through a population'],
    'Where is Sophie most likely to have picked up her tick?',
    [
      lab('lab', 'Tick habitat survey and the handshake model', 40, 'Part 1: analyze a tick-drag data set (or survey your schoolyard safely with a white cloth) comparing mowed lawn, leaf litter and tall grass. Part 2: “handshake” model: one cadet is secretly “infected,” and the class tracks how a contact-based infection spreads over three rounds, with and without “vaccinated” cadets.'),
      reflect('cer', 'Claim, evidence, reasoning', 15, 'Claim: Habitat affects disease risk. Use the tick data as evidence. Then explain what vaccinated cadets did to the handshake outbreak.'),
    ],
    'If surveying outdoors, use gloves, long pants and tick checks afterward.'),
  s(5, LAB, 'Build: a prevention plan', ['3.4.6-8.H', '3.5.6-8.FF'],
    ['Design a community plan to prevent a vector-borne disease'],
    'Sophie’s camp wants to lower Lyme risk without harming the ecosystem.',
    [
      build('plan', 'Design a prevention plan', 30, 'In teams, design a plan for the camp: trail design, signs, tick checks, clothing advice, and one ecosystem change. Explain one tradeoff of each choice.'),
      homework('hw-b', 'Homework Set B', 25, ['Solve the Case Library case “The Bull’s-Eye” at Cadet level.', 'Solve “The New Kitten” and identify how the germ reached Juniper.', 'Write a CER paragraph: “Changes in an ecosystem can change disease risk for people.”']),
    ]),
  s(6, 'main-auditorium', 'Speaker and Outbreak Detectives', ['3.1.6-8.L', '3.4.6-8.D'],
    ['Hear how disease detectives work', 'Practice outbreak investigation under game pressure'],
    'A public health detective explains how outbreaks are solved.',
    [
      speaker('Disease Detectives', 'An epidemiologist or infectious diseases physician covers how outbreaks spread through ecosystems, ticks and mosquitoes, and contact tracing. Then 5 minutes on “How did you get here?” and 15 minutes of Q&A.'),
      game('Outbreak Detectives', 'Teams receive clue cards (symptoms, places, dates, animal sightings) and race to name the germ, its route and its source before the outbreak card deck runs out.'),
    ]),
  s(7, 'simulation-center', 'Simulation: The Bull’s-Eye', ['3.1.6-8.I', '3.1.6-8.L'],
    ['Interview Sophie and her family', 'Examine the rash and decide on testing', 'Treat and give prevention advice'],
    'Your turn to be the healer.',
    [
      sim('case', 'Solve “The Bull’s-Eye”', 40, 'CASE-066', 'Ask about camp, ticks and her symptoms. Examine the rash and joints, decide whether testing is needed, and choose treatment and prevention advice.'),
      reflect('debrief', 'Debrief', 15, 'Which Session 1 questions can you answer now?'),
    ]),
  s(8, 'study-tables', 'Case conference prep', ['3.4.6-8.H'],
    ['Build a 5-slide case presentation as a team'],
    'Your team presents Sophie on Saturday.',
    [
      conference('slides', 'Build your five slides', 55, '1. Sophie’s story. 2. The rash and what testing showed. 3. The science: the Lyme food web and vector cycle. 4. Compare with Wyatt (a different tick-borne illness) or Ruthie (measles, a person-to-person outbreak). 5. Treatment and your camp prevention plan.'),
    ]),
  s(9, 'cadet-showcase', 'Case conference and Outbreak Detective badge', ['3.1.6-8.I', '3.1.6-8.J', '3.1.6-8.K', '3.1.6-8.L', '3.1.6-8.U', '3.4.6-8.D', '3.4.6-8.F', '3.4.6-8.H', '3.5.6-8.FF'],
    ['Present Sophie’s case with evidence', 'Pass the unit check and earn the Outbreak Detective badge'],
    'Sophie recovers, and her camp adds tick-check stations.',
    [
      conference('present', 'Present to the faculty', 60, 'Each team presents for 8 minutes. Faculty ask each team one “why” question.'),
      caseFile('stretch', 'Stretch case: After the County Fair', 20, 'CASE-012', 'Lily got sick after a county fair. Trace the germ from farm animals to her gut, blood and kidneys.', 'lesson'),
      check('check', 'Unit check', 20, [
        'Draw the Lyme disease cycle with mice, ticks, deer and people.',
        'Why does only about 10% of energy pass up each food-chain level?',
        'How does herd immunity protect people who can’t be vaccinated?',
        'Name one way climate change affects disease ranges.',
        'What did your tick habitat data show?',
        'Give one prevention step for tick-borne disease.',
      ]),
    ]),
];
