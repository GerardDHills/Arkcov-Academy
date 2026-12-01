// Arkcov Academy courses: the Junior and Senior Cadet Programs.
// Standard codes are kept here for school reports and the alignment PDF given
// to partner schools; they are not shown to cadets.
// Program -> Unit -> Session -> Activity. Every grade 6-8 and 9-12 science
// standard (Pennsylvania STEELS) is taught through a patient. Units without
// `sessions` are outlined but not yet written; they show as "in development".
// Progress keys are `${program}/${unit}/${session}/${activity}`.

import * as JA from './units/juniorA';
import * as JB from './units/juniorB';
import * as SA from './units/seniorA';
import * as SB from './units/seniorB';
import { unitCases } from './units/kit';

const img = (room) => `/classroom/rooms/${room}.jpg`;

// The nine-session rhythm every unit follows (3 weeks: two weekday sessions
// of about 60 minutes and one Saturday block of about 2 hours each week).
export const RHYTHM = [
  { week: 1, title: 'Meet the patient', parts: ['Anchor case and Lesson 1', 'Lesson 2 and homework', 'Lesson 3 and the Atlas (Saturday)'] },
  { week: 2, title: 'Learn and build', parts: ['Lab', 'Build and homework', 'Guest speaker and game (Saturday)'] },
  { week: 3, title: 'Solve and present', parts: ['Simulation encounter', 'Case conference prep', 'Case conference and unit check (Saturday)'] },
];

export const ACTIVITY = {
  video: { label: 'Patient video', icon: 'film' },
  explainer: { label: 'Video lesson', icon: 'film' },
  blackboard: { label: 'Blackboard lecture', icon: 'video' },
  lesson: { label: 'Lesson', icon: 'book' },
  atlas: { label: 'Atlas', icon: 'heart' },
  lab: { label: 'Lab', icon: 'flask' },
  build: { label: 'Build', icon: 'pen' },
  homework: { label: 'Homework', icon: 'journal' },
  game: { label: 'Game', icon: 'game' },
  speaker: { label: 'Guest speaker', icon: 'mic' },
  sim: { label: 'Simulation', icon: 'stethoscope' },
  conference: { label: 'Case conference', icon: 'users' },
  check: { label: 'Check', icon: 'quiz' },
  reflect: { label: 'Reflect', icon: 'chat' },
};

// ---------------------------------------------------------------------------
// Junior Unit 1, written in full: Cells, through Ama's story.
// ---------------------------------------------------------------------------
const AMA_CASE = 'CASE-062';

const JUNIOR_U1_SESSIONS = [
  {
    n: 1, slug: 's1', week: 1, minutes: 60, mode: 'Weekday', room: 'childrens-clinic',
    title: 'Meet Ama: what is a cell?',
    standards: ['3.1.6-8.A', '3.5.6-8.G', '3.5.6-8.BB'],
    objectives: ['List what we need to learn to help Ama', 'Explain that every living thing is made of cells', 'Tell how better lenses led to the discovery of cells'],
    patient: 'Ama, 12, and her mom visit the Children’s Clinic. Ama is tired all the time, and her eyes look yellow sometimes.',
    activities: [
      { slug: 'meet', kind: 'video', title: 'Why is Ama so tired?', minutes: 5,
        video: '/videos/courses/u1-why-is-ama-so-tired.mp4', poster: '/images/posters/courses/u1-why-is-ama-so-tired.jpg',
        body: 'Ama falls asleep in class and can’t keep up in gym. Her mom has noticed her eyes turn yellow, especially when she is sick. Watch for clues and write down every question you have.' },
      { slug: 'need', kind: 'reflect', title: 'What do we need to know?', minutes: 10,
        body: 'Before you learn anything new, write three questions you would need answered to help Ama. Keep them. You will answer them by the end of the unit.' },
      { slug: 'cells', kind: 'lesson', title: 'Lesson 1: What is a cell?', minutes: 20,
        points: [
          'A cell is the smallest unit of life. Some living things are a single cell; you are made of about 30 trillion.',
          'Your body has about 200 kinds of cells: skin, muscle, nerve, bone and blood cells, each shaped for its job.',
          'In 1665 Robert Hooke looked at cork through a lens and named the tiny boxes he saw “cells.” A few years later Antonie van Leeuwenhoek used better lenses and saw living blood cells.',
          'Cells were discovered because lens makers (optics) and naturalists (biology) worked on the same problem. New tools open new science.',
        ],
        question: 'What evidence would convince you that a leaf and your blood are both made of cells?' },
      { slug: 'zoom', kind: 'blackboard', title: 'How small is a cell?', minutes: 8, soon: true,
        body: 'Nazareth works through the math at the blackboard: a red blood cell is about 7 micrometers across, so how many would line up across the head of a pin (about 1,000 micrometers)? Then he converts micrometers to millimeters.' },
      { slug: 'exit', kind: 'check', title: 'Exit ticket', minutes: 5,
        questions: ['Name two kinds of cells in your body and the job of each.', 'Why did people need better lenses before they could discover cells?'] },
    ],
    homework: null,
    teacher: 'Keep the opening hopeful. Some cadets live with sickle cell disease or have family who do.',
  },
  {
    n: 2, slug: 's2', week: 1, minutes: 60, mode: 'Weekday', room: 'junior-classrooms',
    title: 'Inside the cell',
    standards: ['3.1.6-8.B'],
    objectives: ['Name the main parts of a cell and the job of each', 'Compare plant and animal cells', 'Explain why a red blood cell has no nucleus'],
    patient: 'Ama’s doctor orders a blood test. To read it, we need to know what is inside a cell, and what is missing from a red blood cell.',
    activities: [
      { slug: 'cell-city', kind: 'explainer', title: 'Inside the cell: Cell City', minutes: 2,
        video: '/videos/courses/u1-inside-the-cell.mp4', poster: '/images/posters/courses/u1-inside-the-cell.jpg',
        body: 'Nazareth takes you inside a red blood cell and through Cell City. Watch for what a red blood cell is missing, and why.' },
      { slug: 'parts', kind: 'lesson', title: 'Lesson 2: Cell City', minutes: 25,
        points: [
          'Cell membrane = the city wall and gates. It controls what enters and leaves.',
          'Nucleus = city hall. It holds DNA, the instructions for the whole cell.',
          'Mitochondria = power plants. They turn food and oxygen into energy the cell can use.',
          'Ribosomes = factories. They build proteins from the DNA instructions.',
          'Cytoplasm = the city streets, the jelly where all the work happens.',
          'Plant cells also have a cell wall and chloroplasts, which make food from sunlight.',
          'A mature red blood cell has no nucleus. That leaves more room for hemoglobin, the protein that carries oxygen. Its flexible disc shape lets it squeeze through the tiniest blood vessels.',
        ],
        question: 'Why might losing its nucleus help a red blood cell, but also limit it? (Hint: think about repairs.)' },
      { slug: 'atlas-rbc', kind: 'atlas', title: 'Atlas: Red blood cells', minutes: 10, href: '/atlas/blood/red-blood-cells' },
      { slug: 'hw-a', kind: 'homework', title: 'Homework Set A', minutes: 20,
        questions: ['Label the parts of an animal cell on the diagram.', 'Match each of 8 cell parts to its Cell City job.', 'In 3 sentences, compare a red blood cell with a cheek cell.'],
        tutor: 'Ask Nazareth for a hint. He will help you think it through, but he won’t give you the answer.' },
    ],
    teacher: 'Common mistake: “red blood cells make oxygen.” They carry it; the lungs load it.',
  },
  {
    n: 3, slug: 's3', week: 1, minutes: 120, mode: 'Saturday', room: 'junior-classrooms',
    title: 'From cells to systems',
    standards: ['3.1.6-8.C'],
    objectives: ['Put cell, tissue, organ and system in order', 'Trace oxygen from marrow-made red cells to a muscle', 'Predict how stiff, sickle-shaped cells would cause Ama’s symptoms'],
    patient: 'Ama’s tiredness, yellow eyes and aching legs all trace back to one kind of cell.',
    activities: [
      { slug: 'cells-to-systems', kind: 'explainer', title: 'From cells to systems', minutes: 2,
        video: '/videos/courses/u1-cells-to-systems.mp4', poster: '/images/posters/courses/u1-cells-to-systems.jpg',
        body: 'Follow a red blood cell from the bone marrow to Ama’s leg and back, and see where sickle cells cause trouble.' },
      { slug: 'systems', kind: 'lesson', title: 'Lesson 3: Cells build systems', minutes: 25,
        points: [
          'Cells of one kind form a tissue; tissues form organs; organs work together as systems.',
          'Bone marrow, the soft center of bones, makes about 2 million red blood cells every second.',
          'Blood carries oxygen from the lungs to every organ. The spleen filters out old red cells, which last about 120 days.',
          'When oxygen runs low, the kidneys send a signal (a hormone called EPO) telling the marrow to make more red cells.',
          'If red cells become stiff and sickle-shaped, they can block small vessels (pain), break apart early (fewer cells, so tiredness) and spill yellow pigment called bilirubin (yellow eyes).',
        ],
        question: 'Draw the path from Ama’s bone marrow to her leg muscle. Mark where sickled cells could cause trouble.' },
      { slug: 'count', kind: 'blackboard', title: 'Counting red cells', minutes: 12, soon: true,
        body: 'At the blackboard: a healthy blood sample has about 5 million red cells in one microliter. If Ama has 40% fewer, how many does she have? Then: how long does it take the marrow to replace a whole blood supply?' },
      { slug: 'atlas-marrow', kind: 'atlas', title: 'Atlas: Bone marrow', minutes: 15, href: '/atlas/blood/bone-marrow' },
      { slug: 'atlas-spleen', kind: 'atlas', title: 'Atlas: The spleen', minutes: 10, href: '/atlas/blood/spleen' },
      { slug: 'pathway', kind: 'build', title: 'Draw the oxygen pathway', minutes: 25,
        body: 'On paper or in your ROUNDS Journal, draw marrow → bloodstream → lungs → heart → leg muscle → back again. Label each organ and the system it belongs to. Add a red X wherever a sickled cell could get stuck.' },
      { slug: 'exit', kind: 'check', title: 'Exit ticket', minutes: 5,
        questions: ['Put in order, smallest to largest: organ, cell, system, tissue.', 'Name one symptom of Ama’s and the cell problem that explains it.'] },
    ],
    teacher: 'Let cadets predict before revealing the sickle connection; the reveal lands better.',
  },
  {
    n: 4, slug: 's4', week: 2, minutes: 60, mode: 'Weekday', room: 'discovery-lab',
    title: 'Microscope lab: is it all cells?',
    standards: ['3.1.6-8.A'],
    objectives: ['Observe and sketch four kinds of cells', 'Use evidence to support the claim that living things are made of cells', 'Spot the difference between normal and sickle red cells'],
    patient: 'Ama’s blood smear comes back. Today you look at it yourself.',
    activities: [
      { slug: 'lab', kind: 'lab', title: 'Compare four slides', minutes: 40,
        body: 'Look at onion skin, cheek cells, a normal blood smear and Ama’s sickle cell smear (real slides in class, or the Atlas virtual slides at home). Sketch each. Count how many kinds of cells you see. Record evidence in a Claim–Evidence–Reasoning chart.' },
      { slug: 'atlas-slides', kind: 'atlas', title: 'Atlas virtual slides', minutes: 10, href: '/atlas/blood/red-blood-cells' },
      { slug: 'cer', kind: 'reflect', title: 'Claim, evidence, reasoning', minutes: 10,
        body: 'Claim: All living things are made of cells. Write your best evidence from today’s slides and explain why it supports the claim.' },
    ],
    teacher: 'At home, cadets use the Atlas virtual slides. Have a printed smear photo ready for anyone who can’t see the screen well.',
  },
  {
    n: 5, slug: 's5', week: 2, minutes: 60, mode: 'Weekday', room: 'discovery-lab',
    title: 'Build a cell',
    standards: ['3.1.6-8.B'],
    objectives: ['Build a model of an animal cell and a red blood cell', 'Explain one cell part’s job in 60 seconds'],
    patient: 'To explain Ama’s illness to her, you need a model she can hold.',
    activities: [
      { slug: 'build', kind: 'build', title: 'Cell model build', minutes: 35,
        body: 'In teams, build an animal cell and a red blood cell from craft or food materials. Then present the job of one part in 60 seconds, as if you were explaining it to Ama.' },
      { slug: 'hw-b', kind: 'homework', title: 'Homework Set B', minutes: 25,
        questions: ['Write a Claim–Evidence–Reasoning paragraph: “All living things are made of cells.”', 'Take the Atlas quiz on red blood cells (Cadet level).'],
        tutor: 'Nazareth can check your reasoning and point to the part of the lesson you need.' },
    ],
  },
  {
    n: 6, slug: 's6', week: 2, minutes: 120, mode: 'Saturday', room: 'main-auditorium',
    title: 'Speaker and Cell City tournament',
    standards: ['3.1.6-8.B', '3.1.6-8.C'],
    objectives: ['Hear how a blood specialist uses cells every day', 'Practice cell parts and jobs under game pressure'],
    patient: 'A real hematologist explains what Ama’s blood smear shows.',
    activities: [
      { slug: 'talk', kind: 'speaker', title: 'Reading the Story in a Drop of Blood', minutes: 45,
        body: 'A hematologist or lab scientist covers what each blood cell does, what a smear shows and how a sickle cell differs. Then 5 minutes on “How did you get here?” and 15 minutes of Q&A. Bring one question.' },
      { slug: 'game', kind: 'game', title: 'Cell City tournament', minutes: 60, href: '/classroom/gaming-hall',
        body: 'Build a working cell by collecting organelle cards and defending against breakdown cards. In the Red Blood Cell round, trade your nucleus for hemoglobin, and watch out for “sickle” events unless you hold a hydration or care-team card.' },
    ],
  },
  {
    n: 7, slug: 's7', week: 3, minutes: 60, mode: 'Weekday', room: 'simulation-center',
    title: 'Simulation: Tired All the Time',
    standards: ['3.1.6-8.A', '3.1.6-8.B', '3.1.6-8.C'],
    objectives: ['Interview Ama and her mom', 'Read her exam and blood results', 'Explain the diagnosis kindly and simply'],
    patient: 'Your turn to be the healer.',
    activities: [
      { slug: 'case', kind: 'sim', title: 'Solve “Tired All the Time”', minutes: 40, caseCode: AMA_CASE,
        body: 'Ask about her tiredness, yellow eyes, pain episodes, family history, where she was born and newborn screening. Then examine her and read her blood test.' },
      { slug: 'debrief', kind: 'reflect', title: 'Debrief', minutes: 15,
        body: 'Go back to the three questions you wrote in Session 1. Which can you answer now? What surprised you?' },
    ],
  },
  {
    n: 8, slug: 's8', week: 3, minutes: 60, mode: 'Weekday', room: 'study-tables',
    title: 'Case conference prep',
    standards: ['3.1.6-8.C'],
    objectives: ['Build a 5-slide case presentation as a team'],
    patient: 'Your team presents Ama to the faculty on Saturday.',
    activities: [
      { slug: 'slides', kind: 'conference', title: 'Build your five slides', minutes: 55,
        body: '1. Ama’s story. 2. What the exam and labs showed, with a smear image. 3. The cell science: normal versus sickled red cells and why shape matters. 4. Differential and diagnosis. 5. The plan, and what Ama should know.' },
    ],
  },
  {
    n: 9, slug: 's9', week: 3, minutes: 120, mode: 'Saturday', room: 'cadet-showcase',
    title: 'Case conference and Cell Explorer badge',
    standards: ['3.1.6-8.A', '3.1.6-8.B', '3.1.6-8.C', '3.5.6-8.G'],
    objectives: ['Present Ama’s case with evidence', 'Pass the unit check and earn the Cell Explorer badge'],
    patient: 'Ama’s story ends with a plan and hope.',
    activities: [
      { slug: 'present', kind: 'conference', title: 'Present to the faculty', minutes: 60,
        body: 'Each team presents for 8 minutes. Faculty ask each team one “why” question.' },
      { slug: 'check', kind: 'check', title: 'Unit check', minutes: 20,
        questions: [
          'Which evidence best shows that blood is made of cells?',
          'Match each cell part to its job.',
          'Why does a mature red blood cell have no nucleus?',
          'Put in order: cell, organ, tissue, system.',
          'Ama’s red cells break early. Which two body systems feel it, and how?',
          'How did better lenses lead to the discovery of cells?',
        ] },
    ],
  },
];

// ---------------------------------------------------------------------------
// Unit outlines (from the STEELS curriculum map).
// ---------------------------------------------------------------------------
const U = (n, slug, title, standards, room, anchor, lab, game, talk, cover, extra = {}) => ({
  n, slug, title, standards, room, image: img(room), anchor, lab, game, speaker: { talk, cover }, ...extra,
  // Every case the unit links to (anchor, case files, simulation, stretch case).
  cases: [...new Set([extra.caseCode, ...unitCases(extra.sessions || [])].filter(Boolean))],
});

const JUNIOR_UNITS = [
  U(1, 'cells', 'Cells: The Body’s Building Blocks', ['3.1.6-8.A', '3.1.6-8.B', '3.1.6-8.C', '3.5.6-8.G', '3.5.6-8.BB'], 'childrens-clinic',
    'Ama, 12, is always tired, and her eyes look yellow sometimes. Her blood smear shows sickle-shaped cells.',
    'Microscope study of normal and sickle blood smears; build a cell model', 'Cell City',
    'Reading the Story in a Drop of Blood', 'What each blood cell does; what a smear shows; how a sickle cell differs',
    { badge: 'Cell Explorer', caseCode: AMA_CASE, sessions: JUNIOR_U1_SESSIONS }),
  U(2, 'food-energy', 'Food, Energy & Growth', ['3.1.6-8.E', '3.1.6-8.F', '3.1.6-8.G', '3.2.6-8.D', '3.2.6-8.E', '3.4.6-8.A', '3.5.6-8.K', '3.5.6-8.EE', '3.5.6-8.GG', '3.5.6-8.HH'], 'childrens-clinic',
    'Darius, 13, is losing weight and always thirsty: new type 1 diabetes.',
    'Test “urine” samples for sugar; show that mass is conserved in a reaction', 'Fuel Up',
    'When the Body Can’t Use Its Fuel', 'Glucose and insulin; recognizing new diabetes; daily life with diabetes', { caseCode: 'CASE-063', badge: 'Fuel Scientist', sessions: JA.JUNIOR_U2_SESSIONS }),
  U(3, 'brain-signals', 'Senses, Brain & Signals', ['3.1.6-8.H', '3.2.6-8.I', '3.2.6-8.K', '3.2.6-8.S', '3.5.6-8.L'], 'brain-pavilion',
    'Chris, 15, can’t remember walking off the field after a hard tackle: a concussion.',
    'Reaction-time and memory experiments; magnet and field investigation', 'Signal Relay',
    'Your Brain After a Hit', 'How neurons signal; what a concussion does; return to learn and play', { caseCode: 'CASE-026', badge: 'Signal Tracker', sessions: JA.JUNIOR_U3_SESSIONS }),
  U(4, 'genes', 'Genes, Traits & Inheritance', ['3.1.6-8.M', '3.1.6-8.N', '3.1.6-8.R'], 'newborn-nursery',
    'A newborn’s screening test flags sickle cell disease, and the parents ask why.',
    'Strawberry DNA extraction; model how one mutation changes a protein', 'Warriors Thrive and a Punnett-square card game',
    'One Letter, One Disease', 'Genes to proteins; newborn screening; gene therapy and cures', { caseCode: 'CASE-064', badge: 'Gene Detective', sessions: JA.JUNIOR_U4_SESSIONS }),
  U(5, 'superbugs', 'Survival, Selection & Superbugs', ['3.1.6-8.D', '3.1.6-8.O', '3.1.6-8.P', '3.1.6-8.Q', '3.1.6-8.S', '3.1.6-8.T', '3.5.6-8.I', '3.5.6-8.KK'], 'childrens-clinic',
    'An ear infection that won’t clear: antibiotic resistance.',
    'Bacteria-selection simulation with beads; compare skeletons across species', 'Superbug Showdown',
    'The Race Against Superbugs', 'How bacteria evolve resistance; using antibiotics wisely; One Health', { caseCode: 'CASE-065', badge: 'Superbug Fighter', sessions: JA.JUNIOR_U5_SESSIONS }),
  U(6, 'outbreaks', 'Ecosystems & Outbreaks', ['3.1.6-8.I', '3.1.6-8.J', '3.1.6-8.K', '3.1.6-8.L', '3.1.6-8.U', '3.4.6-8.D', '3.4.6-8.F', '3.4.6-8.H', '3.5.6-8.FF'], 'childrens-clinic',
    'A camper, 10, with a growing red ring on her leg after a week at summer camp: Lyme disease.',
    'Tick-habitat field study or data set; model disease spread through a food web', 'Outbreak Detectives',
    'Disease Detectives', 'How outbreaks spread through ecosystems; ticks and mosquitoes; contact tracing', { caseCode: 'CASE-066', badge: 'Outbreak Detective', sessions: JA.JUNIOR_U6_SESSIONS }),
  U(7, 'heat-matter', 'Matter, Heat & the Body', ['3.2.6-8.A', '3.2.6-8.B', '3.2.6-8.C', '3.2.6-8.F', '3.2.6-8.M', '3.2.6-8.N', '3.5.6-8.B', '3.5.6-8.D', '3.5.6-8.E', '3.5.6-8.O'], 'emergency-department',
    'A teen with heat stroke at football practice, and a cold newborn in the nursery.',
    'Build an instant cold pack; design an insulating newborn wrap', 'Body Thermostat',
    'Too Hot, Too Cold', 'Body temperature control; heat stroke and hypothermia; keeping newborns warm', { caseCode: 'CASE-067', badge: 'Thermostat Keeper', sessions: JB.JUNIOR_U7_SESSIONS }),
  U(8, 'forces', 'Forces, Motion & Injury', ['3.2.6-8.G', '3.2.6-8.H', '3.2.6-8.J', '3.2.6-8.L', '3.2.6-8.O', '3.2.6-8.P', '3.5.6-8.C', '3.5.6-8.M', '3.5.6-8.JJ'], 'emergency-department',
    'A bike crash: the helmet cracked, but the child is fine.',
    'Egg-drop helmet design; graph speed against impact energy', 'Crash Lab',
    'The Physics of Getting Hurt', 'Forces in crashes and sports; how helmets and car seats work; trauma care', { caseCode: 'CASE-068', badge: 'Crash Engineer', sessions: JB.JUNIOR_U8_SESSIONS }),
  U(9, 'waves', 'Waves & Medical Imaging', ['3.2.6-8.Q', '3.2.6-8.R', '3.2.6-8.S', '3.5.6-8.A', '3.5.6-8.F', '3.5.6-8.J', '3.5.6-8.Y', '3.5.6-8.DD', '3.5.6-8.LL'], 'newborn-nursery',
    'A newborn who fails her hearing screen, and a pregnant mom’s first ultrasound.',
    'Sound-wave and echo experiments; analog versus digital signal demo', 'Imaging Match',
    'Seeing Inside Without Cutting', 'Sound and light waves; ultrasound, X-ray and hearing tests', { caseCode: 'CASE-069', badge: 'Wave Reader', sessions: JB.JUNIOR_U9_SESSIONS }),
  U(10, 'earth-health', 'Earth, Sky & Health', ['3.3.6-8.A–O', '3.4.6-8.B', '3.4.6-8.C', '3.4.6-8.E', '3.4.6-8.G', '3.4.6-8.I', '3.5.6-8.Z', '3.5.6-8.AA'], 'emergency-department',
    'A family poisoned by carbon monoxide after an ice storm, and an asthma flare on a smoggy day.',
    'Track weather and air quality against asthma visits; test water samples; map hazards', 'Disaster Triage',
    'When Weather Makes Us Sick', 'Heat, air quality and asthma; disasters and triage; clean water', { caseCode: 'CASE-070', badge: 'Planet Healer', sessions: JB.JUNIOR_U10_SESSIONS }),
  U(11, 'design', 'Design a Health Solution (capstone)', ['3.5.6-8.H', '3.5.6-8.N', '3.5.6-8.P–X', '3.5.6-8.II'], 'cadet-showcase',
    'Each cadet chooses a patient need, such as a pill reminder or a better crutch.',
    'Full design cycle: define criteria, prototype, test, compare, improve', 'Shark-Tank-style pitch',
    'From Problem to Prototype', 'Finding a patient need; designing for real users; testing and improving', { badge: 'Junior Innovator', sessions: JB.JUNIOR_U11_SESSIONS }),
];

const SENIOR_UNITS = [
  U(1, 'dna-to-patient', 'DNA to Protein to Patient', ['3.1.9-12.A', '3.1.9-12.P', '3.1.9-12.Q', '3.5.9-12.EE'], 'senior-classrooms',
    'A teen with sickle cell disease asks how one letter in DNA causes pain crises.',
    'Transcribe and translate the HBB gene; model how meiosis and mutation create variation', 'Codon Quest',
    'The Molecular Story of Sickle Cell', 'HBB mutation to polymer to pain; inheritance; gene editing cures', { caseCode: 'CASE-018', badge: 'Molecular Healer', sessions: SA.SENIOR_U1_SESSIONS }),
  U(2, 'homeostasis', 'Body Systems & Homeostasis', ['3.1.9-12.B', '3.1.9-12.C', '3.5.9-12.LL'], 'emergency-department',
    'A teen in diabetic ketoacidosis (DKA) in the emergency department.',
    'Measure heart rate, temperature and glucose feedback before and after exercise', 'Homeostasis Balance',
    'Keeping the Body in Balance', 'Feedback loops; what DKA does to blood chemistry; ICU care', { caseCode: 'CASE-010', badge: 'Balance Keeper', sessions: SA.SENIOR_U2_SESSIONS }),
  U(3, 'cell-division', 'Cell Division, Stem Cells & Cancer', ['3.1.9-12.D', '3.5.9-12.E'], 'childrens-clinic',
    'A child with leukemia who needs a bone marrow transplant.',
    'Mitosis slide analysis; trace how stem cells differentiate', 'Clone Wars',
    'When Cells Won’t Stop Dividing', 'Mitosis and cancer; stem cells; bone marrow transplant', { caseCode: 'CASE-071', badge: 'Stem Cell Scholar', sessions: SA.SENIOR_U3_SESSIONS }),
  U(4, 'metabolism', 'Metabolism & Energy', ['3.1.9-12.E', '3.1.9-12.F', '3.1.9-12.G', '3.1.9-12.J', '3.2.9-12.D', '3.4.9-12.A'], 'sports-medicine-clinic',
    'A sprinter with cramps, and a patient in shock with high lactate.',
    'Yeast respiration lab (aerobic versus anaerobic); calorimetry', 'ATP Economy',
    'Energy in Motion', 'Cellular respiration; aerobic versus anaerobic; lactate in sport and shock', { caseCode: 'CASE-072', badge: 'Energy Analyst', sessions: SA.SENIOR_U4_SESSIONS }),
  U(5, 'heredity-evolution', 'Heredity, Probability & Evolution', ['3.1.9-12.R', '3.1.9-12.S', '3.1.9-12.T', '3.1.9-12.U', '3.1.9-12.W', '3.1.9-12.X', '3.5.9-12.J', '3.5.9-12.GG'], 'research-lab',
    'Why sickle cell trait is common where malaria is, and a hospital superbug outbreak.',
    'Hardy-Weinberg and selection modeling in a spreadsheet; antibiotic resistance data analysis', 'Selection Pressure',
    'Evolution in the Hospital', 'Sickle trait and malaria; antibiotic resistance data; probability in genetics', { caseCode: 'CASE-073', badge: 'Evolution Analyst', sessions: SA.SENIOR_U5_SESSIONS }),
  U(6, 'public-health', 'Ecosystems, Environment & Public Health', ['3.1.9-12.H', '3.1.9-12.I', '3.1.9-12.K–O', '3.1.9-12.V', '3.4.9-12.C', '3.4.9-12.E', '3.4.9-12.F', '3.4.9-12.H', '3.4.9-12.I', '3.5.9-12.G', '3.5.9-12.K', '3.5.9-12.HH', '3.5.9-12.MM'], 'town-hall',
    'An asthma cluster near a highway, and a measles outbreak in an under-vaccinated community.',
    'Air-quality and asthma map; herd-immunity simulation; watershed water testing', 'Outbreak Response',
    'Where You Live Shapes Your Health', 'Environmental justice and asthma; herd immunity; water and air quality', { caseCode: 'CASE-074', badge: 'Public Health Leader', sessions: SA.SENIOR_U6_SESSIONS }),
  U(7, 'chemistry-medicines', 'Chemistry of Life & Medicines', ['3.2.9-12.A', '3.2.9-12.B', '3.2.9-12.C', '3.2.9-12.E', '3.2.9-12.F', '3.2.9-12.G', '3.2.9-12.N', '3.5.9-12.FF', '3.5.9-12.JJ', '3.5.9-12.QQ'], 'emergency-department',
    'An acetaminophen overdose, and a patient with dangerously low sodium.',
    'Enzyme rate versus temperature lab; titration and buffers; why biomaterials work', 'Med Chem',
    'How a Drug Is Born', 'Chemistry of drugs and enzymes; electrolytes; quality and safety in manufacturing', { caseCode: 'CASE-075', badge: 'Pharmacology Scholar', sessions: SB.SENIOR_U7_SESSIONS }),
  U(8, 'trauma', 'Forces, Momentum & Trauma', ['3.2.9-12.I', '3.2.9-12.J', '3.2.9-12.K', '3.5.9-12.W', '3.5.9-12.AA'], 'emergency-department',
    'A teen driver in a car crash; the airbag deployed.',
    'Design and test a device that reduces collision force', 'Crash Reconstruction',
    'Momentum and the Crash', 'Collisions and injury patterns; airbags and design; the trauma bay', { caseCode: 'CASE-077', badge: 'Trauma Physicist', sessions: SB.SENIOR_U8_SESSIONS }),
  U(9, 'electric-body', 'Energy, Fields & the Electric Body', ['3.2.9-12.L', '3.2.9-12.M', '3.2.9-12.O–S', '3.5.9-12.A', '3.5.9-12.O', '3.5.9-12.KK'], 'heart-dome',
    'A teen athlete collapses in cardiac arrest, and an AED saves him.',
    'Build a simple circuit and ECG model; electromagnetic induction lab; heat-transfer lab', 'Code Blue',
    'The Heart’s Electrical System', 'Cardiac conduction and the ECG; AEDs and defibrillation; sudden cardiac arrest in athletes', { caseCode: 'CASE-078', badge: 'Rhythm Keeper', sessions: SB.SENIOR_U9_SESSIONS }),
  U(10, 'imaging-radiation', 'Waves, Radiation & Imaging', ['3.2.9-12.H', '3.2.9-12.T–X', '3.5.9-12.H', '3.5.9-12.BB', '3.5.9-12.II'], 'adult-clinic',
    'A broken arm on X-ray, and a tumor found on MRI and treated with radiation.',
    'Wave-speed and frequency lab; evaluate claims about phone and UV radiation; digital records', 'Imaging Detective',
    'Waves That Heal and Reveal', 'How X-ray, CT, MRI and ultrasound work; radiation therapy; radiation safety', { caseCode: 'CASE-079', badge: 'Imaging Scholar', sessions: SB.SENIOR_U10_SESSIONS }),
  U(11, 'planetary-health', 'Planetary Health & Space Medicine', ['3.3.9-12.A–S', '3.4.9-12.B', '3.4.9-12.D', '3.4.9-12.G', '3.5.9-12.D', '3.5.9-12.F', '3.5.9-12.T', '3.5.9-12.CC'], 'research-lab',
    'Astronaut bone loss, and a heat wave and hurricane surge in hospital visits.',
    'Model climate data against health outcomes; orbit and gravity model; sustainability simulation', 'Mission to Mars',
    'Medicine Beyond Earth', 'Space physiology; climate change and health; disaster medicine', { caseCode: 'CASE-081', badge: 'Planetary Healer', sessions: SB.SENIOR_U11_SESSIONS }),
  U(12, 'health-tech', 'Health Tech Design & Innovation (capstone)', ['3.5.9-12.B', '3.5.9-12.C', '3.5.9-12.I', '3.5.9-12.L', '3.5.9-12.M', '3.5.9-12.N', '3.5.9-12.P–V', '3.5.9-12.X–Z', '3.5.9-12.DD', '3.5.9-12.NN', '3.5.9-12.OO', '3.5.9-12.PP'], 'cadet-showcase',
    'Cadet teams pick a real patient problem: medication adherence, access to care, or a device for a disability.',
    'Full design-thinking cycle: research, simulation, prototype, FDA-style review, pitch', 'Demo Day',
    'Building Health Tech That Matters', 'Human-centered design; FDA and regulation; launching a device', { badge: 'Senior Innovator', sessions: SB.SENIOR_U12_SESSIONS }),
];

export const PROGRAMS = [
  {
    slug: 'junior', division: 'junior', name: 'Junior Cadet Program', grades: 'Grades 6–8',
    image: img('junior-classrooms'), certificate: 'Junior Cadet Certificate in Health Science',
    blurb: 'Eleven units that teach middle school science through real patients: cells, energy, the brain, genes, germs, forces, waves and the planet, ending with your own health invention.',
    order: 'Units 1–4 in grade 6, Units 5–8 in grade 7, Units 9–11 in grade 8.',
    units: JUNIOR_UNITS,
  },
  {
    slug: 'senior', division: 'senior', name: 'Senior Cadet Program', grades: 'Grades 9–12',
    image: img('senior-classrooms'), certificate: 'Senior Cadet Certificate in Health Science',
    blurb: 'Twelve units that teach high school biology, chemistry, physics and earth science through clinical cases, from DNA to the trauma bay to space medicine, ending with a health-tech capstone.',
    order: 'Units 1–3 in grade 9, Units 4–6 in grade 10, Units 7–9 in grade 11, Units 10–12 in grade 12.',
    units: SENIOR_UNITS,
  },
];

export const programBySlug = (slug) => PROGRAMS.find((p) => p.slug === slug) || null;
export const unitBySlug = (program, slug) => program?.units.find((u) => u.slug === slug) || null;
export const sessionBySlug = (unit, slug) => unit?.sessions?.find((s) => s.slug === slug) || null;

export const activityKey = (p, u, s, a) => `${p.slug}/${u.slug}/${s.slug}/${a.slug}`;
export const unitPrefix = (p, u) => `${p.slug}/${u.slug}/`;

// Activities a cadet can actually finish (pieces still in production don't count).
export const doable = (s) => s.activities.filter((a) => !a.soon);
export const unitTotal = (u) => (u.sessions || []).reduce((n, s) => n + doable(s).length, 0);
export const programTotal = (p) => p.units.reduce((n, u) => n + unitTotal(u), 0);
