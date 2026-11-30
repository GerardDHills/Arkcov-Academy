import { video, lesson, board, atlas, reflect, build, lab, check, exit, homework, caseFile, speaker, game, sim, conference, s } from './kit';

// Junior Units 7 to 11.

const CLASS = 'junior-classrooms';
const LAB = 'discovery-lab';

// ---------------------------------------------------------------------------
// Junior Unit 7: Matter, Heat & the Body, through Tyrese (heat stroke).
// ---------------------------------------------------------------------------
export const JUNIOR_U7_SESSIONS = [
  s(1, 'emergency-department', 'Meet Tyrese: too hot to think', ['3.2.6-8.A', '3.2.6-8.M'],
    ['List what we need to learn to help Tyrese', 'Explain that the body makes heat and must lose it', 'Describe why heat stroke is an emergency'],
    'On the hottest day of August, Tyrese collapses at football practice and starts talking nonsense.',
    [
      video('meet', 'Too hot to think', 'Tyrese was running drills in full pads. Now he is confused and his skin is hot. Watch the sideline and write your questions.'),
      reflect('need', 'What do we need to know?', 10, 'Write three questions you would need answered to help Tyrese right now.'),
      lesson('heat', 'Lesson 1: Your body is a heat engine', 20, [
        'Every cell releases heat as it uses energy. Working muscles can make many times more heat than resting ones.',
        'Your body keeps its core near 37 °C. The brain’s thermostat (the hypothalamus) senses temperature and turns on cooling or warming.',
        'When core temperature climbs above about 40 °C, proteins in brain cells start to malfunction, causing confusion. That is heat stroke.',
        'The first treatment is cooling, fast: ice water immersion on the spot, before anything else.',
      ], 'Why does the order “cool first, transport second” save lives in heat stroke?'),
      board('degrees', 'Celsius and Fahrenheit', 8, 'At the blackboard: convert 37 °C, 40 °C and 42 °C to Fahrenheit (°F = °C × 9/5 + 32). Then: how much did Tyrese’s temperature rise if it went from 37 °C to 41.5 °C?'),
      exit(['Where does body heat come from?', 'What is the first treatment for heat stroke?']),
    ]),
  s(2, CLASS, 'Particles, heat and phase change', ['3.2.6-8.A', '3.2.6-8.B', '3.2.6-8.N'],
    ['Describe matter as moving particles', 'Explain temperature and heat transfer', 'Explain how sweat cools the body'],
    'Tyrese was sweating heavily before he collapsed. Why didn’t sweat keep him cool?',
    [
      lesson('particles', 'Lesson 2: Moving particles and sweat', 25, [
        'All matter is made of particles that are always moving. Temperature measures their average motion.',
        'Heat flows from hotter to cooler objects by conduction (touch), convection (moving fluid or air) and radiation.',
        'When a liquid evaporates, the fastest particles escape and carry energy away. That is why evaporating sweat cools the skin.',
        'On a humid day, the air is already full of water vapor, so sweat drips instead of evaporating, and cooling fails.',
        'Ice water cools faster than air because water conducts heat away from the skin much better than air does.',
      ], 'Why is a humid 32 °C day more dangerous for athletes than a dry 32 °C day?'),
      caseFile('heatwave', 'Case file: The Fourth Day of the Heat Wave', 15, 'CASE-082', 'Mrs. Price is older and alone in a hot apartment. Solve the case and compare why heat hits her and Tyrese differently.'),
      homework('hw-a', 'Homework Set A', 20, ['Draw particles in a solid, liquid and gas.', 'Explain conduction, convection and radiation with one body example each.', 'Explain why sweat cools you.']),
    ]),
  s(3, CLASS, 'Keeping newborns warm, and burns', ['3.2.6-8.C', '3.2.6-8.F'],
    ['Explain why newborns lose heat quickly', 'Describe how heat damages skin', 'Relate surface area to heat loss'],
    'At the other end of life, a newborn in the nursery can lose heat dangerously fast.',
    [
      lesson('newborns', 'Lesson 3: Too hot, too cold', 25, [
        'Newborns have a large skin surface compared with their small body, and little fat for insulation, so they lose heat fast.',
        'Nurses dry babies right away, put them skin-to-skin with a parent and cover their heads, because evaporation and a wet head steal heat.',
        'Too much heat on skin damages cells and blood vessels. Partial-thickness burns blister; deeper burns can feel numb because nerves are damaged.',
        'Burned skin leaks fluid and loses its barrier, so large burns need IV fluids.',
        'Cooling a burn with running water for 20 minutes limits the damage; ice can make it worse.',
      ], 'Why is surface area to volume important for both a newborn and a burn?'),
      atlas('atlas-skin', 'Atlas: Skin', 15, '/atlas', 'The Skin wing of the Atlas is being built. Use the skin-layers diagram in your ROUNDS Journal for now.'),
      caseFile('burn', 'Case file: The Pot Handle', 20, 'CASE-329', 'Amos pulled a pot of boiling water onto himself. Solve the case and explain what heat did to his skin.', 'lesson'),
      build('cubes', 'Surface area challenge', 40, 'Build cubes of 1, 2 and 3 units from blocks. Calculate surface area and volume for each and graph the ratio. Then explain why small babies cool faster than adults.'),
      exit(['Why do newborns lose heat so quickly?', 'What first aid should you use for a burn?']),
    ]),
  s(4, LAB, 'Lab: build an instant cold pack', ['3.2.6-8.D', '3.5.6-8.B', '3.5.6-8.D'],
    ['Measure temperature change in a reaction', 'Compare endothermic and exothermic changes'],
    'The athletic trainer wants a better cold pack for the sideline. You test the chemistry.',
    [
      lab('lab', 'Cold pack and hand warmer chemistry', 40, 'Dissolve measured amounts of a safe salt (such as ammonium nitrate from an instant cold pack, or baking soda with citric acid) in water and record the temperature every 30 seconds. Compare with a hand warmer (iron oxidizing). Graph both.'),
      reflect('cer', 'Claim, evidence, reasoning', 15, 'Claim: Some reactions absorb heat and some release it. Use your graphs as evidence. Which design would best help Tyrese, and where would you put it on his body?'),
    ],
    'Goggles on. Use teacher-provided cold pack contents only.'),
  s(5, LAB, 'Build: design an insulating newborn wrap', ['3.5.6-8.E', '3.5.6-8.O'],
    ['Design, test and improve an insulating wrap', 'Compare materials by data'],
    'A nursery far from a hospital needs a cheap way to keep babies warm.',
    [
      build('wrap', 'Insulate the “baby”', 30, 'Fill a water bottle with warm water (the “baby”). Wrap it in materials you choose. Measure temperature every 5 minutes for 20 minutes. Compare with an unwrapped bottle and one in a wet cloth. Improve your design once.'),
      homework('hw-b', 'Homework Set B', 25, ['Solve the Case Library case “Too Hot to Think” at Cadet level.', 'Explain which heat-transfer method your best wrap blocked.', 'Write a CER paragraph: “Evaporation cools the body.”']),
    ]),
  s(6, 'main-auditorium', 'Speaker and Body Thermostat', ['3.2.6-8.A', '3.2.6-8.M'],
    ['Hear how emergency teams treat heat illness and cold babies', 'Practice temperature control under game pressure'],
    'An emergency physician or athletic trainer explains how heat illness is prevented and treated.',
    [
      speaker('Too Hot, Too Cold', 'An emergency physician, athletic trainer or newborn nurse covers body temperature control, heat stroke and hypothermia, and keeping newborns warm. Then 5 minutes on “How did you get here?” and 15 minutes of Q&A.'),
      game('Body Thermostat', 'Teams keep a body in the safe zone while event cards (practice in the sun, humid day, cold delivery room, ice bath, skin-to-skin) push temperature up or down. Play the right cooling or warming cards in time.'),
    ]),
  s(7, 'simulation-center', 'Simulation: Too Hot to Think', ['3.2.6-8.A', '3.2.6-8.B'],
    ['Assess Tyrese on the field', 'Cool him and decide what tests he needs', 'Plan how to prevent it next time'],
    'Your turn to be the healer.',
    [
      sim('case', 'Solve “Too Hot to Think”', 40, 'CASE-067', 'Check his temperature, mental state and vital signs, start cooling, then read his labs and decide when it is safe to stop cooling and transport.'),
      reflect('debrief', 'Debrief', 15, 'Which Session 1 questions can you answer now?'),
    ]),
  s(8, 'study-tables', 'Case conference prep', ['3.5.6-8.O'],
    ['Build a 5-slide case presentation as a team'],
    'Your team presents Tyrese on Saturday.',
    [
      conference('slides', 'Build your five slides', 55, '1. Tyrese’s story. 2. Exam and labs. 3. The science: particles, heat transfer and why sweat failed. 4. Compare with Mrs. Price (heat wave) or Amos (burn). 5. Treatment and a heat-safety plan for his team.'),
    ]),
  s(9, 'cadet-showcase', 'Case conference and Thermostat Keeper badge', ['3.2.6-8.A', '3.2.6-8.B', '3.2.6-8.C', '3.2.6-8.F', '3.2.6-8.M', '3.2.6-8.N', '3.5.6-8.B', '3.5.6-8.D', '3.5.6-8.E', '3.5.6-8.O'],
    ['Present Tyrese’s case with evidence', 'Pass the unit check and earn the Thermostat Keeper badge'],
    'Tyrese recovers, and his school builds an ice-tub station.',
    [
      conference('present', 'Present to the faculty', 60, 'Each team presents for 8 minutes. Faculty ask each team one “why” question.'),
      caseFile('stretch', 'Stretch case: Found in the Pool', 20, 'CASE-328', 'Selena was found in a pool. Besides oxygen, why did the team warm her?', 'lesson'),
      check('check', 'Unit check', 20, [
        'What does temperature measure?',
        'Name the three ways heat moves and give a body example of each.',
        'Why does sweat cool you less on a humid day?',
        'Why do newborns lose heat quickly?',
        'Describe the temperature change in your cold-pack reaction.',
        'What is the first treatment for heat stroke?',
      ]),
    ]),
];

// ---------------------------------------------------------------------------
// Junior Unit 8: Forces, Motion & Injury, through Diego (bike crash).
// ---------------------------------------------------------------------------
export const JUNIOR_U8_SESSIONS = [
  s(1, 'emergency-department', 'Meet Diego: the cracked helmet', ['3.2.6-8.G'],
    ['List what we need to learn to help Diego', 'Describe force as a push or pull', 'Explain why the helmet cracked'],
    'Diego flew over his handlebars. His helmet cracked, his wrist is bent, and his head is fine.',
    [
      video('meet', 'The cracked helmet', 'Diego’s mom brings in his cracked helmet. Watch and list every clue about forces in the crash.'),
      reflect('need', 'What do we need to know?', 10, 'Write three questions about what happened to Diego’s body in the crash.'),
      lesson('force', 'Lesson 1: Forces and motion', 20, [
        'A force is a push or a pull. Forces can start, stop or change the direction of motion.',
        'Objects in motion keep moving unless a force stops them (inertia). When Diego’s bike stopped, his body kept going.',
        'Stopping quickly takes a large force. Stopping slowly over a longer distance or time takes a smaller force.',
        'A helmet’s foam crushes, stretching the stopping time for his head. The cracked helmet absorbed energy his skull didn’t have to.',
      ], 'Why should you replace a helmet after a crash even if it looks okay?'),
      board('speed', 'Speed and distance', 8, 'At the blackboard: Diego was riding at 5 meters per second. How far does he travel in 0.2 seconds? Convert 5 m/s to kilometers per hour.'),
      exit(['What is inertia?', 'How does a helmet reduce the force on a head?']),
    ]),
  s(2, CLASS, 'Mass, speed and energy', ['3.2.6-8.H', '3.2.6-8.J'],
    ['Explain how mass and speed change motion energy', 'Relate energy to injury'],
    'A faster crash would have hurt Diego much more. How much more?',
    [
      lesson('energy', 'Lesson 2: Motion energy and injury', 25, [
        'Kinetic energy is the energy of motion. It increases with mass and increases much faster with speed (doubling speed makes four times the energy).',
        'In a crash, that energy goes into bending metal, cracking foam and, if nothing else absorbs it, into the body.',
        'Bones break when the force is larger than they can handle. Children’s bones are bendier, so they sometimes buckle instead of snapping.',
        'Seat belts, car seats, airbags and helmets all spread force over more area or more time.',
      ], 'Why does going twice as fast make a crash much more than twice as dangerous?'),
      caseFile('xray', 'Case file: What the X-Ray Shows', 15, 'CASE-079', 'Mei fell off a skateboard. Solve the case and find the break that’s easy to miss.'),
      homework('hw-a', 'Homework Set A', 20, ['Explain kinetic energy in your own words.', 'Make a table comparing kinetic energy at 2, 4 and 8 m/s for the same rider.', 'Name three safety devices and how each reduces force.']),
    ]),
  s(3, CLASS, 'Bones, joints and pulling forces', ['3.2.6-8.L', '3.5.6-8.C'],
    ['Describe how bones, ligaments and muscles handle forces', 'Explain common childhood injuries'],
    'Diego’s wrist took the force when he put his hand out to land.',
    [
      lesson('bones', 'Lesson 3: Built to bend, until they break', 25, [
        'Bones are living tissue made of a mineral (calcium phosphate) for strength and protein (collagen) for bendiness.',
        'Ligaments connect bone to bone; tendons connect muscle to bone.',
        'In young children, ligaments can be stronger than the growth plates near joints, so injuries happen at the growth plates.',
        'A small pull on a toddler’s arm can slip a ligament at the elbow, a “nursemaid’s elbow,” fixed with a gentle twist.',
        'A pivot with a planted foot can tear a knee ligament (the ACL) in teens.',
      ], 'Why does putting your hand out to catch a fall injure the wrist so often?'),
      atlas('atlas-bone', 'Atlas: Bones, joints and muscles', 15, '/atlas', 'The Bones, Joints & Muscles wing of the Atlas is being built. Use the skeleton diagram in your ROUNDS Journal.'),
      caseFile('elbow', 'Case file: The Arm That Won’t Move After a Swing', 20, 'CASE-254', 'Leni won’t use her arm after a swing at the park. Solve the case and explain the force that caused it.', 'lesson'),
      build('graph', 'Graph speed and damage', 40, 'Roll a toy car from different ramp heights into a stack of cups. Measure speed (distance over time) and how many cups fall. Graph speed against damage.'),
      exit(['What do ligaments and tendons connect?', 'Why are growth plates injured in kids?']),
    ]),
  s(4, LAB, 'Lab: egg-drop helmet', ['3.2.6-8.G', '3.2.6-8.O', '3.5.6-8.M'],
    ['Design, test and improve a helmet for an egg', 'Use criteria and constraints'],
    'Diego’s helmet worked. Can you design one that works as well?',
    [
      lab('lab', 'Egg-drop helmet challenge', 40, 'With limited materials (foam, paper, tape, straws), design a helmet for a raw egg. Criteria: survives a drop from 2 meters. Constraints: under 30 grams of material, egg must be visible. Test, record, improve once and test again.'),
      reflect('cer', 'Claim, evidence, reasoning', 15, 'Claim: Increasing stopping time reduces impact force. Use your best and worst designs as evidence.'),
    ]),
  s(5, LAB, 'Build: injury prevention design', ['3.2.6-8.P', '3.5.6-8.JJ'],
    ['Compare designs by data', 'Communicate a safety message'],
    'Diego’s school wants more kids to wear helmets.',
    [
      build('pitch', 'Make the helmet case', 30, 'Use class egg-drop data to make a one-page chart for families showing why helmets work. Add one fact about car seats or seat belts.'),
      homework('hw-b', 'Homework Set B', 25, ['Solve the Case Library case “The Cracked Helmet” at Cadet level.', 'Solve “The Pop on the Pivot” and explain the force on Siobhan’s knee.', 'Write a CER paragraph: “Helmets protect the brain by changing the forces in a crash.”']),
    ]),
  s(6, 'main-auditorium', 'Speaker and Crash Lab', ['3.2.6-8.G', '3.2.6-8.H'],
    ['Hear how trauma teams and engineers prevent injury', 'Practice forces and safety design under game pressure'],
    'A trauma surgeon or injury-prevention engineer explains the physics of getting hurt.',
    [
      speaker('The Physics of Getting Hurt', 'A trauma surgeon, orthopedic surgeon or safety engineer covers forces in crashes and sports, how helmets and car seats work, and trauma care. Then 5 minutes on “How did you get here?” and 15 minutes of Q&A.'),
      game('Crash Lab', 'Teams build virtual vehicles and riders with limited safety budgets, then roll crash cards. Spend wisely on helmets, crumple zones and car seats to protect your riders.'),
    ]),
  s(7, 'simulation-center', 'Simulation: The Cracked Helmet', ['3.2.6-8.G', '3.2.6-8.L'],
    ['Assess Diego after the crash', 'Decide what imaging he needs', 'Plan his treatment'],
    'Your turn to be the healer.',
    [
      sim('case', 'Solve “The Cracked Helmet”', 40, 'CASE-068', 'Ask about the crash, check his head and neck, examine his wrist, decide which X-rays he needs and plan treatment.'),
      reflect('debrief', 'Debrief', 15, 'Which Session 1 questions can you answer now?'),
    ]),
  s(8, 'study-tables', 'Case conference prep', ['3.5.6-8.M'],
    ['Build a 5-slide case presentation as a team'],
    'Your team presents Diego on Saturday.',
    [
      conference('slides', 'Build your five slides', 55, '1. Diego’s story. 2. Exam and X-ray. 3. The science: inertia, energy and stopping time, with your egg-drop data. 4. Compare with Leni (nursemaid’s elbow) or Mei (an easy-to-miss break). 5. Treatment and a helmet message.'),
    ]),
  s(9, 'cadet-showcase', 'Case conference and Crash Engineer badge', ['3.2.6-8.G', '3.2.6-8.H', '3.2.6-8.J', '3.2.6-8.L', '3.2.6-8.O', '3.2.6-8.P', '3.5.6-8.C', '3.5.6-8.M', '3.5.6-8.JJ'],
    ['Present Diego’s case with evidence', 'Pass the unit check and earn the Crash Engineer badge'],
    'Diego’s wrist heals in a cast, and he buys a new helmet.',
    [
      conference('present', 'Present to the faculty', 60, 'Each team presents for 8 minutes. Faculty ask each team one “why” question.'),
      caseFile('stretch', 'Stretch case: Rolled Ankle on the Court', 20, 'CASE-258', 'Dashiell rolled his ankle. Does he need an X-ray? Use rules doctors follow to decide.', 'lesson'),
      check('check', 'Unit check', 20, [
        'Explain inertia using Diego’s crash.',
        'How does speed affect kinetic energy?',
        'How does a helmet reduce the force on the head?',
        'Why do children injure growth plates?',
        'What did your egg-drop data show?',
        'Name two safety devices and how they work.',
      ]),
    ]),
];

// ---------------------------------------------------------------------------
// Junior Unit 9: Waves & Medical Imaging, through Zuri (failed hearing screen).
// ---------------------------------------------------------------------------
export const JUNIOR_U9_SESSIONS = [
  s(1, 'newborn-nursery', 'Meet Zuri: did she hear that?', ['3.2.6-8.Q', '3.5.6-8.A'],
    ['List what we need to learn to help Zuri', 'Describe sound as a wave', 'Explain why newborns get a hearing screen'],
    'Baby Zuri passes every newborn check but one: her hearing screen.',
    [
      video('meet', 'Did she hear that?', 'Zuri’s parents are surprised; she startles at loud noises. Watch and write your questions.'),
      reflect('need', 'What do we need to know?', 10, 'Write three questions Zuri’s parents would want answered.'),
      lesson('sound', 'Lesson 1: Sound is a wave', 20, [
        'Sound is a vibration that travels through air, water or solids as a wave of pressure.',
        'Frequency (how many vibrations per second, in hertz) sets the pitch. Amplitude (how big the vibrations are) sets the loudness.',
        'The ear turns sound into nerve signals: the eardrum vibrates, tiny bones pass it on, and hair cells in the cochlea turn it into signals.',
        'Babies learn language from hearing. Finding hearing loss early lets babies get hearing aids or implants before language develops.',
      ], 'If Zuri startles at loud sounds, could she still have hearing loss? Explain.'),
      board('hz', 'Frequency and wavelength', 8, 'At the blackboard: sound travels about 340 meters per second in air. What is the wavelength of a 340 Hz sound? Of a 3,400 Hz sound?'),
      exit(['What sets the pitch of a sound?', 'Why screen newborns for hearing?']),
    ]),
  s(2, CLASS, 'Light waves and seeing', ['3.2.6-8.R', '3.2.6-8.S'],
    ['Describe how light reflects, refracts and is absorbed', 'Explain how the eye forms an image'],
    'Hearing isn’t the only sense checked at birth. Doctors shine a light into every newborn’s eyes.',
    [
      lesson('light', 'Lesson 2: Light and the eye', 25, [
        'Light travels as a wave and can be reflected (bounced), refracted (bent) or absorbed.',
        'The lens of the eye refracts light to focus it on the retina, which turns it into nerve signals.',
        'When a doctor shines a light in a baby’s eye, a red reflection comes back from the retina. A white or missing reflex can mean a cloudy lens or an eye tumor.',
        'The brain learns to see in early childhood. A blocked or crossed eye must be treated early or the brain may ignore it.',
      ], 'Why does a cloudy lens block the red reflex?'),
      caseFile('redreflex', 'Case file: No Red Reflex in One Eye', 15, 'CASE-309', 'Baby Magnolia’s eye has no red reflex. Solve the case and explain what is blocking the light.'),
      homework('hw-a', 'Homework Set A', 20, ['Draw how the eye’s lens focuses light on the retina.', 'Explain reflection, refraction and absorption with one example each.', 'Why must some eye problems be treated in early childhood?']),
    ]),
  s(3, CLASS, 'Seeing inside: ultrasound and X-ray', ['3.2.6-8.Q', '3.5.6-8.F', '3.5.6-8.J'],
    ['Explain how ultrasound uses echoes', 'Explain how X-rays make a shadow picture', 'Compare imaging tools'],
    'Before Zuri was born, her mom had an ultrasound. Today we learn how it worked.',
    [
      lesson('imaging', 'Lesson 3: Echoes and shadows', 25, [
        'Ultrasound sends high-pitched sound waves (too high for us to hear) into the body. Echoes bounce back from tissues and a computer turns the timing into a picture.',
        'Ultrasound is safe in pregnancy because it uses sound, not radiation.',
        'X-rays are a high-energy kind of light. They pass through soft tissue but are absorbed by bone, so bones look white.',
        'Prenatal ultrasound can find problems before birth, such as swollen kidneys or a slow heartbeat.',
        'Hearing tests for newborns use sound too: a tiny probe plays sounds and listens for an echo from a healthy cochlea.',
      ], 'Why does bone look white on an X-ray but dark on ultrasound?'),
      atlas('atlas-ear', 'Atlas: Eyes, ears and senses', 15, '/atlas', 'The senses wing of the Atlas is being built. Use the ear diagram in your ROUNDS Journal.'),
      caseFile('hip', 'Case file: The Clunk in the Hip', 20, 'CASE-251', 'Baby Isla’s hip clunks. Solve the case and find out why doctors use ultrasound, not X-ray, for a newborn hip.', 'lesson'),
      build('echo', 'Echo timing', 40, 'Clap near a wall at a measured distance and time the echo with a phone, or use an online echo simulator. Calculate the speed of sound. Then explain how ultrasound uses the same idea.'),
      exit(['How does ultrasound make a picture?', 'Why do bones look white on X-rays?']),
    ]),
  s(4, LAB, 'Lab: sound waves and signals', ['3.2.6-8.Q', '3.5.6-8.Y', '3.5.6-8.DD'],
    ['Visualize sound waves', 'Compare analog and digital signals'],
    'Hearing aids turn sound into a digital signal and back again. You will see how.',
    [
      lab('lab', 'Slinky waves, tuning forks and digital sound', 40, 'Part 1: make longitudinal waves with a slinky and measure wavelength. Part 2: strike tuning forks and touch them to water. Part 3: record a voice on a phone, view the waveform, then lower the sampling quality and listen to how the digital copy changes.'),
      reflect('cer', 'Claim, evidence, reasoning', 15, 'Claim: Digital signals are more reliable to store and send than analog signals. Use today’s recordings as evidence.'),
    ]),
  s(5, LAB, 'Build: a hearing-friendly classroom', ['3.5.6-8.LL'],
    ['Design changes that help a student with hearing loss'],
    'Zuri will start school in a few years. What will help her learn?',
    [
      build('room', 'Redesign a classroom', 30, 'Map your classroom’s noise sources and echo surfaces. Design three changes (soft surfaces, seating, a microphone system, captions) that would help a student with hearing loss.'),
      homework('hw-b', 'Homework Set B', 25, ['Solve the Case Library case “Did She Hear That?” at Cadet level.', 'Solve “Only a Few Words” and explain how ear fluid affects speech.', 'Write a CER paragraph: “Sound and light waves let doctors see inside the body without cutting.”']),
    ]),
  s(6, 'main-auditorium', 'Speaker and Imaging Match', ['3.2.6-8.Q', '3.2.6-8.R'],
    ['Hear how audiologists and radiologists use waves', 'Match images to the tools that made them'],
    'An audiologist or radiologist shows how waves help doctors see and hear.',
    [
      speaker('Seeing Inside Without Cutting', 'An audiologist, sonographer or pediatric radiologist covers sound and light waves, ultrasound, X-ray and hearing tests. Then 5 minutes on “How did you get here?” and 15 minutes of Q&A.'),
      game('Imaging Match', 'Teams flip image cards (ultrasound, X-ray, hearing test graph, eye photo) and race to name the tool, the wave it used and what it shows.'),
    ]),
  s(7, 'simulation-center', 'Simulation: Did She Hear That?', ['3.2.6-8.Q', '3.5.6-8.A'],
    ['Talk with Zuri’s parents', 'Read her hearing tests', 'Find the hidden cause and plan care'],
    'Your turn to be the healer.',
    [
      sim('case', 'Solve “Did She Hear That?”', 40, 'CASE-069', 'Review the failed screen, order the right follow-up test, look for a hidden infection and plan early hearing support.'),
      reflect('debrief', 'Debrief', 15, 'Which Session 1 questions can you answer now?'),
    ]),
  s(8, 'study-tables', 'Case conference prep', ['3.5.6-8.LL'],
    ['Build a 5-slide case presentation as a team'],
    'Your team presents Zuri on Saturday.',
    [
      conference('slides', 'Build your five slides', 55, '1. Zuri’s story. 2. Her screen and follow-up tests. 3. The science: sound waves and the ear. 4. Compare with Magnolia (light and the eye) or Isla (ultrasound of the hip). 5. The plan and how her family can support language.'),
    ]),
  s(9, 'cadet-showcase', 'Case conference and Wave Reader badge', ['3.2.6-8.Q', '3.2.6-8.R', '3.2.6-8.S', '3.5.6-8.A', '3.5.6-8.F', '3.5.6-8.J', '3.5.6-8.Y', '3.5.6-8.DD', '3.5.6-8.LL'],
    ['Present Zuri’s case with evidence', 'Pass the unit check and earn the Wave Reader badge'],
    'Zuri gets hearing support early, and she babbles on time.',
    [
      conference('present', 'Present to the faculty', 60, 'Each team presents for 8 minutes. Faculty ask each team one “why” question.'),
      caseFile('stretch', 'Stretch case: The White Glow in the Photo', 20, 'CASE-170', 'A family photo showed a white glow in baby Indira’s eye. Explain what the light revealed.', 'lesson'),
      check('check', 'Unit check', 20, [
        'What are frequency and amplitude?',
        'How does the ear turn sound into a nerve signal?',
        'How does ultrasound make a picture?',
        'Why do bones show up on X-rays?',
        'Why is a white pupil in a photo important?',
        'Why are digital signals useful in hearing aids?',
      ]),
    ]),
];

// ---------------------------------------------------------------------------
// Junior Unit 10: Earth, Sky & Health, through Brynn (carbon monoxide).
// ---------------------------------------------------------------------------
export const JUNIOR_U10_SESSIONS = [
  s(1, 'emergency-department', 'Meet Brynn: the generator in the garage', ['3.3.6-8.A', '3.4.6-8.B'],
    ['List what we need to learn to help Brynn’s family', 'Describe what air is made of', 'Explain why carbon monoxide is dangerous'],
    'After an ice storm knocks out the power, a whole family has headaches. The danger is invisible and has no smell.',
    [
      video('meet', 'The generator in the garage', 'Brynn’s family ran a generator in the garage during the storm. Watch and list every clue.'),
      reflect('need', 'What do we need to know?', 10, 'Write three questions you would ask Brynn’s family.'),
      lesson('air', 'Lesson 1: The air we breathe', 20, [
        'Air is mostly nitrogen (about 78%) and oxygen (about 21%), with small amounts of other gases.',
        'Burning fuel without enough oxygen makes carbon monoxide (CO), a gas with no color or smell.',
        'CO sticks to hemoglobin about 200 times more tightly than oxygen, so blood carries less oxygen.',
        'Whole families getting headaches at the same time indoors is a CO clue. Detectors save lives.',
      ], 'Why do pets and babies in the house sometimes get sick first?'),
      board('ppm', 'Parts per million', 8, 'At the blackboard: a CO alarm sounds at about 70 parts per million over an hour. What fraction is that? Write it as a percentage.'),
      exit(['What makes carbon monoxide?', 'Why is CO so dangerous?']),
    ]),
  s(2, CLASS, 'Weather, climate and the atmosphere', ['3.3.6-8.F', '3.3.6-8.G', '3.3.6-8.H'],
    ['Describe how weather differs from climate', 'Explain how air pollution forms and moves'],
    'Brynn’s brother has asthma, and it flares on smoggy days.',
    [
      lesson('climate', 'Lesson 2: Weather, climate and dirty air', 25, [
        'Weather is the day-to-day state of the atmosphere; climate is the long-term pattern.',
        'Sunlight reacts with car and factory exhaust to make ground-level ozone, or smog, especially on hot, still days.',
        'Tiny particles from smoke and exhaust can travel deep into the lungs.',
        'In asthma, airways are already inflamed. Smog, smoke and pollen make them tighten and swell.',
        'Climate change brings more heat waves, longer pollen seasons and bigger wildfires, all of which affect breathing.',
      ], 'Why might asthma visits rise on the hottest days of summer?'),
      caseFile('asthma', 'Case file: Every Breath Is Work', 15, 'CASE-017', 'Zoe’s asthma is flaring. Solve the case and find what triggered it.'),
      homework('hw-a', 'Homework Set A', 20, ['Explain the difference between weather and climate.', 'Explain how smog forms.', 'List three asthma triggers in the environment.']),
    ]),
  s(3, CLASS, 'Earth’s resources: water, soil and lead', ['3.3.6-8.D', '3.4.6-8.C', '3.4.6-8.E'],
    ['Explain how water is cleaned and how it can be contaminated', 'Describe how lead gets into homes and bodies'],
    'Storms, old pipes and old paint can all put families at risk.',
    [
      lesson('water', 'Lesson 3: Clean water and hidden lead', 25, [
        'The water cycle moves water through evaporation, condensation, precipitation and runoff.',
        'Treatment plants filter and disinfect water. Floods can overwhelm them and spread germs.',
        'Lead from old paint and old pipes can get into dust and water. Children absorb more lead than adults, and it harms the developing brain.',
        'There is no safe level of lead for children, so screening and removing the source matter.',
        'Natural resources are unevenly spread, so some communities face more hazards than others.',
      ], 'Why are young children more affected by lead than adults?'),
      atlas('atlas-lungs', 'Atlas: Lungs and breathing', 15, '/atlas', 'The Lungs & Breathing wing of the Atlas is being built. Use the airway diagram in your ROUNDS Journal.'),
      caseFile('lead', 'Case file: The Old House', 20, 'CASE-058', 'Josiah’s screening shows high lead. Solve the case and find the source.', 'lesson'),
      build('cycle', 'Draw the water cycle and a hazard', 40, 'Draw the water cycle for your town. Add one way a storm, a farm or an old pipe could contaminate it, and one way people protect it.'),
      exit(['Name the stages of the water cycle.', 'Where does lead in homes usually come from?']),
    ]),
  s(4, LAB, 'Lab: air quality and water testing', ['3.3.6-8.I', '3.4.6-8.G', '3.5.6-8.Z'],
    ['Collect and analyze environmental data', 'Connect data to health outcomes'],
    'Doctors and scientists track air and water to predict who will get sick.',
    [
      lab('lab', 'Air-quality data and water test strips', 40, 'Part 1: graph a month of local air-quality index values against a made-up data set of asthma visits. Part 2: test three water samples (tap, bottled, a teacher-prepared “flood” sample) with strips for pH, nitrates and chlorine.'),
      reflect('cer', 'Claim, evidence, reasoning', 15, 'Claim: Bad air days increase asthma visits. Use the graph as evidence and name one other factor that could explain it.'),
    ]),
  s(5, LAB, 'Build: a family storm safety plan', ['3.3.6-8.J', '3.4.6-8.I', '3.5.6-8.AA'],
    ['Map local hazards', 'Design a family plan for storms and power outages'],
    'Brynn’s family wants to be ready for the next storm.',
    [
      build('plan', 'Storm safety plan', 30, 'Map hazards in your area (floods, ice storms, heat waves). Design a one-page family plan: where the generator goes (outside, far from windows), CO and smoke alarms, water, medicines and a meeting place.'),
      homework('hw-b', 'Homework Set B', 25, ['Solve the Case Library case “The Generator in the Garage” at Cadet level.', 'Solve “The Spring Sniffles” and connect pollen seasons to climate.', 'Write a CER paragraph: “The environment shapes our health.”']),
    ]),
  s(6, 'main-auditorium', 'Speaker and Disaster Triage', ['3.3.6-8.J', '3.4.6-8.I'],
    ['Hear how doctors respond when weather makes people sick', 'Practice triage under game pressure'],
    'An emergency physician explains disasters and triage.',
    [
      speaker('When Weather Makes Us Sick', 'An emergency physician, public health officer or environmental scientist covers heat, air quality and asthma, disasters and triage, and clean water. Then 5 minutes on “How did you get here?” and 15 minutes of Q&A.'),
      game('Disaster Triage', 'A storm hits. Teams sort patient cards into triage colors, assign limited resources and spot hidden hazards like CO and floodwater.'),
    ]),
  s(7, 'simulation-center', 'Simulation: The Generator in the Garage', ['3.3.6-8.A', '3.4.6-8.B'],
    ['Assess the family', 'Choose the right test and treatment', 'Prevent the next poisoning'],
    'Your turn to be the healer.',
    [
      sim('case', 'Solve “The Generator in the Garage”', 40, 'CASE-070', 'Ask about the storm, the generator and who is sick. Know why a regular oxygen reading can be falsely normal, order the right test and treat.'),
      reflect('debrief', 'Debrief', 15, 'Which Session 1 questions can you answer now?'),
    ]),
  s(8, 'study-tables', 'Case conference prep', ['3.5.6-8.Z'],
    ['Build a 5-slide case presentation as a team'],
    'Your team presents Brynn’s family on Saturday.',
    [
      conference('slides', 'Build your five slides', 55, '1. The family’s story. 2. Tests and why the pulse oximeter misled. 3. The science: air, combustion and hemoglobin. 4. Compare with Zoe (asthma and air quality) or Josiah (lead). 5. Treatment and your storm safety plan.'),
    ]),
  s(9, 'cadet-showcase', 'Case conference and Planet Healer badge', ['3.3.6-8.A', '3.3.6-8.D', '3.3.6-8.F', '3.3.6-8.G', '3.3.6-8.H', '3.3.6-8.I', '3.3.6-8.J', '3.4.6-8.B', '3.4.6-8.C', '3.4.6-8.E', '3.4.6-8.G', '3.4.6-8.I', '3.5.6-8.Z', '3.5.6-8.AA'],
    ['Present the case with evidence', 'Pass the unit check and earn the Planet Healer badge'],
    'Brynn’s family installs CO alarms and moves the generator outside.',
    [
      conference('present', 'Present to the faculty', 60, 'Each team presents for 8 minutes. Faculty ask each team one “why” question.'),
      caseFile('stretch', 'Stretch case: The Fourth Day of the Heat Wave', 20, 'CASE-082', 'How does a heat wave connect weather, climate and health for Mrs. Price?', 'lesson'),
      check('check', 'Unit check', 20, [
        'Why is carbon monoxide dangerous, and how can families prevent it?',
        'What is the difference between weather and climate?',
        'How does smog form, and how does it affect asthma?',
        'How does lead harm children, and where does it come from?',
        'What did your air-quality graph show?',
        'Name one way climate change affects health.',
      ]),
    ]),
];

// ---------------------------------------------------------------------------
// Junior Unit 11: Design a Health Solution (capstone). Cadets choose a patient need
// from the cases they have solved.
// ---------------------------------------------------------------------------
export const JUNIOR_U11_SESSIONS = [
  s(1, 'cadet-showcase', 'Find a patient need', ['3.5.6-8.H', '3.5.6-8.P'],
    ['Review patients from earlier units', 'Write a clear problem statement'],
    'Every patient you met this year had a need that a better tool could help with.',
    [
      reflect('look', 'Look back at your patients', 15, 'Page through your ROUNDS Journal. List three patients and one daily-life problem each faced (remembering insulin, finding triggers, staying cool, wearing a helmet).'),
      lesson('design', 'Lesson 1: The design cycle', 20, [
        'Engineers follow a cycle: define the problem, brainstorm, plan, build a prototype, test, and improve.',
        'A good problem statement names the user, their need and why it matters: “Darius needs a way to remember insulin before lunch because missed doses make him sick.”',
        'Criteria are what success looks like; constraints are limits like cost, size and time.',
        'Talking to real users is the most important step.',
      ], 'Write one problem statement for a patient you met this year.'),
      caseFile('darius', 'Revisit: Thirsty All the Time', 15, 'CASE-063', 'Revisit Darius. What daily problem would a device or app solve for him?', 'lesson'),
      exit(['What is the difference between a criterion and a constraint?', 'Write your problem statement.']),
    ]),
  s(2, CLASS, 'Know your user', ['3.5.6-8.Q'],
    ['Interview a user or proxy', 'Turn interview notes into design criteria'],
    'Before you build, you learn from the people who will use it.',
    [
      lesson('users', 'Lesson 2: Designing for real people', 20, [
        'Ask open questions: “Tell me about the last time…” instead of “Would you like…”.',
        'Notice what people do, not just what they say.',
        'Design for a range of users, including people with disabilities and limited money.',
        'Health tools must also be safe, private and easy to clean.',
      ], 'What would you ask Zoe about using her inhaler at school?'),
      caseFile('zoe', 'Revisit: Every Breath Is Work', 15, 'CASE-017', 'Zoe uses an inhaler. Read her case and list the moments when a tool could help.'),
      homework('interview', 'Interview homework', 25, ['Interview a family member, classmate or teacher about a daily health task (taking medicine, carrying a water bottle, remembering a helmet).', 'Write three design criteria from your interview.']),
    ]),
  s(3, CLASS, 'Brainstorm and choose', ['3.5.6-8.R', '3.5.6-8.S'],
    ['Generate many ideas', 'Use a decision matrix to choose one'],
    'Lots of ideas lead to good ideas.',
    [
      lesson('ideas', 'Lesson 3: Brainstorm, then decide', 20, [
        'In brainstorming, aim for many ideas and build on others’ ideas. Judge later.',
        'A decision matrix scores each idea against your criteria so the choice is based on evidence.',
        'Sketch ideas quickly; words alone hide problems.',
      ], 'Why should you judge ideas only after brainstorming?'),
      build('matrix', 'Brainstorm and decision matrix', 60, 'Each team brainstorms at least 10 ideas, sketches the top 3 and scores them in a decision matrix against criteria and constraints. Choose one to prototype.'),
      atlas('atlas', 'Atlas research', 15, '/atlas/blood/red-blood-cells', 'Use the Atlas and Case Library to check the science behind your design.'),
      exit(['Which idea did your team choose, and what was its top score?']),
    ]),
  s(4, LAB, 'Prototype', ['3.5.6-8.T', '3.5.6-8.U'],
    ['Build a first prototype', 'Plan a fair test'],
    'Build it rough, build it fast, then test it.',
    [
      lab('build', 'Prototype build', 45, 'Build a first prototype from cardboard, craft supplies, a simple circuit or a paper app mockup. Write a fair-test plan: what you will measure, how many trials and what counts as success.'),
      reflect('plan', 'Test plan check', 10, 'Swap test plans with another team. Is their test fair? Suggest one improvement.'),
    ]),
  s(5, LAB, 'Test and improve', ['3.5.6-8.V', '3.5.6-8.W'],
    ['Run tests and record data', 'Improve the design based on results'],
    'Data, not opinions, decide what to change.',
    [
      lab('test', 'Test, record, improve', 40, 'Run your tests with at least three users or trials. Record results in a table. Pick the biggest problem and change one thing. Test again.'),
      homework('hw', 'Homework: design log', 20, ['Update your design log with test data, changes and reasons.', 'Write one sentence about how your design affects the user’s safety or privacy.']),
    ]),
  s(6, 'main-auditorium', 'Speaker and feedback fair', ['3.5.6-8.N', '3.5.6-8.II'],
    ['Hear how a health inventor works', 'Give and get feedback'],
    'A health inventor or engineer shares how real devices are made.',
    [
      speaker('From Problem to Prototype', 'A biomedical engineer, nurse inventor or startup founder covers finding a patient need, designing for real users and testing and improving. Then 5 minutes on “How did you get here?” and 15 minutes of Q&A.'),
      game('Feedback fair', 'Teams set up stations. Visitors leave “I like, I wish, what if” cards. Each team picks one card to act on.'),
    ]),
  s(7, 'simulation-center', 'User test in the simulation center', ['3.5.6-8.V', '3.5.6-8.X'],
    ['Test the design in a realistic setting', 'Compare with another solution'],
    'Put your design in the hands of a “patient.”',
    [
      lab('usertest', 'Simulation user test', 40, 'Role-play the patient’s day in the simulation center with your prototype. Then compare your design with another team’s solution to a similar need: which meets the criteria better, and why?'),
      reflect('debrief', 'Debrief', 15, 'What surprised you when a “patient” used your design?'),
    ]),
  s(8, 'study-tables', 'Pitch prep', ['3.5.6-8.X'],
    ['Build a 3-minute pitch'],
    'Next session you pitch to a panel.',
    [
      conference('pitch', 'Build your pitch', 55, '1. The patient and the problem. 2. Your design and how it works. 3. Test data and what you changed. 4. Cost, safety and who it helps. 5. What you would do next.'),
    ]),
  s(9, 'cadet-showcase', 'Shark-Tank pitch and Junior Innovator badge', ['3.5.6-8.H', '3.5.6-8.N', '3.5.6-8.P', '3.5.6-8.Q', '3.5.6-8.R', '3.5.6-8.S', '3.5.6-8.T', '3.5.6-8.U', '3.5.6-8.V', '3.5.6-8.W', '3.5.6-8.X', '3.5.6-8.II'],
    ['Pitch your design', 'Earn the Junior Innovator badge and the Junior Cadet Certificate'],
    'Your patient’s problem, your solution.',
    [
      conference('present', 'Shark-Tank-style pitch', 75, 'Each team pitches for 3 minutes, then takes 3 minutes of panel questions.'),
      check('check', 'Capstone reflection', 20, [
        'What was your problem statement?',
        'What criteria and constraints did you use?',
        'What did your test data show, and what did you change?',
        'How did talking to users change your design?',
        'What would you do next?',
      ]),
    ]),
];
