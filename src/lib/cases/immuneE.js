import { makeCase } from './kit';

// Infection cases, part E: rashes, ticks, cats and toxins. Values are illustrative teaching values.

const II = 'Infection & Immunity';

export const FIFTH = makeCase({
  code: 'CASE-198', slug: 'fifth', room: 'childrens-clinic',
  title: 'Slapped Cheeks', summary: 'Six-year-old Esme’s cheeks are bright red, like she was slapped, and a lacy rash covers her arms. Her pregnant teacher is worried.',
  specialty: 'General Pediatrics', system: II, minutes: [10, 20],
  patient: { name: 'Esme Kowalczyk', age: 6, concern: 'Bright red cheeks and a lacy rash', interests: ['Ballet', 'Unicorns'] },
  art: 'a cheerful 6-year-old Polish American girl with bright red cheeks and a faint lacy pink rash on her arms sitting in a children’s clinic in a tutu, a pediatrician kneeling to examine her arm',
  opening: {
    scene: 'Esme had a mild cold last week. Yesterday her cheeks turned bright red, and today a lacy pink rash spread on her arms and thighs. She feels fine. Her teacher, who is 16 weeks pregnant, asked if Esme is contagious.',
    dialogue: 'She looks like she ran a marathon, but she feels great.',
    narrator: 'By the time the slapped-cheek rash appears, the child is usually no longer contagious.',
    narratorRole: 'Pediatrician',
    speaker: 'Esme’s mother',
  },
  history: {
    min: 3, speaker: 'Esme’s mother',
    q: [
      ['Was she sick before the rash?', 'A mild cold last week.', 'The contagious phase.'],
      ['Does she feel sick now?', 'No.', 'Typical.'],
      ['Does the rash come back with heat?', 'It gets brighter after her bath.', 'Classic.'],
      ['Any joint pain?', 'No.', 'More common in adults.'],
      ['Does she have any blood disorders?', 'No.', 'Parvovirus can cause aplastic crisis in hemolytic anemias.'],
    ],
  },
  exam: {
    text: 'The pediatrician examines Esme.',
    f: [['Cheeks', 'Bright red, nose and mouth area spared', 'abnormal'], ['Arms and thighs', 'Lacy, net-like pink rash', 'abnormal'], ['Temperature', 'Normal', 'normal'], ['General', 'Well and playful', 'normal']],
    junior: ['Is Esme still contagious?', [
      ['Probably not; she was contagious during her cold last week', 'Right. That’s why fifth disease spreads before anyone knows.', true],
      ['Very contagious now', 'Not once the rash appears.'],
      ['Never contagious', 'It was, earlier.'],
    ]],
    senior: ['What advice is most important for her teacher?', [
      ['Contact her obstetrician to check parvovirus immunity, since fetal infection can cause severe anemia and hydrops', 'Correct.', true],
      ['Nothing; it’s harmless', 'Harmless for Esme, not always for a fetus.'],
      ['Stay home for the rest of the pregnancy', 'Not recommended; exposure has already happened.'],
    ]],
  },
  model: {
    junior: {
      layers: [['virus', 'Parvovirus B19', 'Spread by coughs and sneezes.'], ['cold', 'Cold-like illness first', 'Contagious then.'], ['immune', 'The body makes antibodies', 'Virus cleared.'], ['rash', 'Antibody reaction shows in skin', 'Slapped cheeks, lacy rash.']],
      clues: [['coldlast', 'Cold last week', 'cold', 'Contagious phase.'], ['cheeks', 'Slapped cheeks', 'rash', 'Classic.'], ['lacy', 'Lacy rash', 'rash', 'Classic.'], ['well', 'Feels fine', 'immune', 'Virus cleared.'], ['bath', 'Brighter after a warm bath', 'rash', 'Heat makes it show.']],
      wrap: 'Esme caught parvovirus B19 and was contagious during her cold. Her body then made antibodies, and the immune reaction shows up as slapped cheeks and a lacy rash.',
    },
    senior: {
      layers: [['b19', 'Parvovirus B19', 'Targets erythroid progenitors (P antigen).'], ['viremia', 'Viremic phase with URI symptoms', 'Contagious.'], ['ic', 'Immune complex rash', 'After antibody response.'], ['risk', 'Risk groups', 'Hemolytic anemia, immunocompromised, pregnancy.']],
      clues: [['uri', 'Prodrome', 'viremia', 'Contagious.'], ['sc', 'Slapped cheek', 'ic', 'Immune-mediated.'], ['reticular', 'Reticular rash', 'ic', 'Classic.'], ['preg', 'Pregnant contact', 'risk', 'Fetal hydrops risk.'], ['nohem', 'No hemolytic disease', 'risk', 'Not at risk of aplastic crisis.']],
      wrap: 'Your model predicts no need for isolation now; the teacher’s obstetrician may check IgG and IgM and monitor fetal ultrasound if she is non-immune.',
    },
  },
  ddx: {
    junior: { options: [
      ['fifth', 'Fifth disease', 'leading', 'Slapped cheeks and lacy rash.'],
      ['sunburn', 'Sunburn', 'unlikely', 'Doesn’t make a lacy rash.'],
      ['scarlet', 'Scarlet fever', 'possible', 'Sandpaper rash, sore throat.'],
    ] },
    senior: { options: [
      ['ei', 'Erythema infectiosum', 'leading', 'Classic.'],
      ['scarlet', 'Scarlet fever', 'possible', 'Circumoral pallor, sandpaper rash.'],
      ['lupus', 'Lupus malar rash', 'unlikely', 'Fixed, systemic features.'],
      ['rubella', 'Rubella', 'possible', 'Unvaccinated, nodes behind ears.'],
    ] },
  },
  labs: { r: [
    ['Testing', 'Not needed for Esme', '', '—', 'note'],
  ] },
  decision: {
    junior: ['Can Esme go to school?', [
      ['Yes, she’s no longer contagious; the teacher should call her own doctor', 'Exactly.', true],
      ['No, two weeks at home', 'Not needed.'],
      ['Only with a mask', 'Not needed now.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Return to school, reassurance; advise pregnant contacts and children with hemolytic anemia or immunodeficiency to contact their clinicians', 'Correct.', true],
      ['Exclude from school until rash fades', 'No longer contagious.'],
      ['IVIG for Esme', 'Not needed.'],
    ]],
    wrap: 'Esme returns to school. Her teacher’s blood test shows she is already immune.',
  },
  debrief: {
    science: 'Parvovirus B19 spreads during a mild cold-like phase. Once antibodies form, the virus is cleared and an immune reaction causes the rash. It attacks young red cells, which matters for fetuses and people with short red cell lifespans.',
    pearl: 'Slapped cheeks plus a lacy rash: fifth disease. The child isn’t contagious once the rash appears. Pregnant contacts should check with their clinicians.',
    uncertainty: 'Most adults are immune; the risk to a fetus after exposure is low but not zero.',
    human: 'Esme’s teacher was frightened. A clear, kind explanation and a plan helped.',
    closing: 'A mild illness for one person can matter more for another.',
  },
  founder: 'Teaching point: parvovirus and red cells. Pairs with Kendrick (aplastic crisis, CASE-153).',
});

export const VARICELLA = makeCase({
  code: 'CASE-199', slug: 'varicella', room: 'childrens-clinic',
  title: 'Spots in Every Stage', summary: 'Five-year-old Benicio, recently arrived and unvaccinated, has itchy spots that are red bumps, blisters and scabs all at once. One spot on his thigh is now red, hot and spreading.',
  specialty: 'General Pediatrics', system: II, minutes: [15, 20],
  patient: { name: 'Benicio Paredes', age: 5, concern: 'Itchy blister rash with one painful red area', interests: ['Toy cars', 'Fútbol'] },
  art: 'a 5-year-old Guatemalan boy with itchy red spots, small blisters and scabs scattered on his face and trunk sitting in a children’s clinic, one area on his thigh red and swollen, a pediatrician examining it, his grandmother beside him',
  opening: {
    scene: 'Benicio arrived from Guatemala three months ago and hasn’t received chickenpox vaccine. Four days ago itchy spots appeared on his trunk and face. Some are red bumps, some blisters and some scabs. Today a spot on his thigh is red, hot and spreading, and his fever returned.',
    dialogue: 'The spots were getting better, but now his leg hurts and he’s hot again.',
    narrator: 'Chickenpox is usually mild, but a new fever and spreading redness can mean bacteria got into a scratched blister.',
    narratorRole: 'Pediatrician',
    speaker: 'Benicio’s grandmother',
  },
  history: {
    min: 3, speaker: 'Benicio’s grandmother',
    q: [
      ['Has he had the chickenpox vaccine?', 'No.', 'Unvaccinated.'],
      ['Did the fever go away and come back?', 'Yes, it came back today.', 'Second fever suggests bacterial infection.'],
      ['Is he scratching a lot?', 'All the time.', 'Scratching opens skin.'],
      ['Has he taken any medicines?', 'Ibuprofen for fever.', 'NSAIDs may raise risk of severe skin infection in varicella; avoid aspirin entirely.'],
      ['Is anyone at home pregnant or with weak immunity?', 'His aunt is pregnant.', 'Exposure counseling.'],
    ],
  },
  exam: {
    text: 'The pediatrician examines Benicio.',
    f: [['Skin', 'Spots in all stages: red bumps, clear blisters, crusts', 'abnormal'], ['Left thigh', 'Red, hot, swollen, tender area 6 cm wide', 'abnormal'], ['Temperature', '39.0 °C', 'high'], ['Mouth', 'A few shallow sores', 'note'], ['Behavior', 'Tired but alert', 'note']],
    junior: ['What’s special about chickenpox spots?', [
      ['New crops appear for days, so you see bumps, blisters and scabs all at the same time', 'Right. “Dewdrops on a rose petal” in all stages.', true],
      ['They all look the same', 'That’s more like smallpox.'],
      ['They only appear on the hands', 'They start on the trunk and face.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Varicella with secondary bacterial cellulitis (likely group A strep or S. aureus); watch for necrotizing fasciitis', 'Correct.', true],
      ['Simple varicella', 'Returning fever and spreading redness suggest superinfection.'],
      ['Smallpox', 'Lesions would be in the same stage.'],
    ]],
  },
  model: {
    junior: {
      layers: [['vzv', 'Varicella zoster virus', 'Very contagious.'], ['crops', 'New spots appear in waves', 'All stages at once.'], ['scratch', 'Scratching opens blisters', 'Bacteria get in.'], ['cellulitis', 'A skin infection spreads', 'Red, hot, fever.']],
      clues: [['novax', 'No vaccine', 'vzv', 'Unprotected.'], ['stages', 'Spots in all stages', 'crops', 'Classic.'], ['itch', 'Scratching', 'scratch', 'Opens skin.'], ['refever', 'Fever came back', 'cellulitis', 'New infection.'], ['thigh', 'Red, hot thigh', 'cellulitis', 'Bacteria.']],
      wrap: 'Benicio caught chickenpox because he wasn’t vaccinated. Scratching opened his blisters, and bacteria got in, causing a skin infection with a new fever.',
    },
    senior: {
      layers: [['vzvp', 'Primary VZV infection', 'Respiratory spread; contagious 1 to 2 days before rash until crusted.'], ['skin', 'Breached skin barrier', 'Portal for GAS and S. aureus.'], ['gas', 'Invasive GAS risk', 'Necrotizing fasciitis, TSS.'], ['latent', 'Latency in sensory ganglia', 'Later shingles.']],
      clues: [['dew', 'Lesions in multiple stages', 'vzvp', 'Varicella.'], ['bi', 'Biphasic fever', 'gas', 'Superinfection.'], ['pain', 'Pain out of proportion?', 'gas', 'Check for necrotizing infection.'], ['crp', 'CRP high', 'skin', 'Bacterial.'], ['culture', 'Wound culture GAS', 'gas', 'Organism.']],
      wrap: 'Your model predicts response to IV antibiotics covering GAS and staph; pain out of proportion or rapid spread would require surgical evaluation.',
    },
  },
  ddx: {
    junior: { options: [
      ['cpx', 'Chickenpox with a skin infection', 'leading', 'Spots in all stages and a hot red area.'],
      ['impetigo', 'Impetigo alone', 'possible', 'Honey crusts without blisters everywhere.'],
      ['bites', 'Bug bites', 'unlikely', 'Not with fever and blisters.'],
    ] },
    senior: { options: [
      ['var', 'Varicella with bacterial cellulitis', 'leading', 'Classic.'],
      ['nf', 'Necrotizing fasciitis', 'cantmiss', 'Severe pain, rapid spread, toxicity.'],
      ['hfmd', 'Atypical hand, foot and mouth (coxsackie A6)', 'possible', 'Vesicles, but distribution differs.'],
      ['dvar', 'Disseminated varicella', 'possible', 'Immunocompromised.'],
    ] },
  },
  labs: { r: [
    ['Varicella PCR (blister)', 'Positive', '', 'negative', 'abnormal'],
    ['CRP', '9.5', 'mg/dL', '<1', 'high'],
    ['White cells', '17', '× 10³/µL', '5–15', 'high'],
    ['Wound culture', 'Group A Streptococcus', '', '—', 'abnormal'],
  ] },
  decision: {
    junior: ['What does Benicio need?', [
      ['Antibiotics for the skin infection, acetaminophen instead of ibuprofen or aspirin, nail trimming and staying away from his pregnant aunt', 'Exactly. And vaccines once he recovers.', true],
      ['Aspirin for fever', 'Aspirin with chickenpox can cause Reye syndrome.'],
      ['Nothing; chickenpox is mild', 'The skin infection needs treatment.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Admit for IV antibiotics (e.g., cefazolin or clindamycin per local resistance), monitor for necrotizing infection, avoid aspirin and NSAIDs, airborne and contact precautions, pregnant aunt to check immunity (VariZIG if non-immune), catch-up vaccines', 'Correct.', true],
      ['Oral acyclovir alone', 'Doesn’t treat the bacterial infection.'],
      ['Discharge with no follow-up', 'Unsafe.'],
    ]],
    wrap: 'Benicio improves on IV antibiotics. His aunt turns out to be immune. After recovery, he gets all his catch-up vaccines.',
  },
  debrief: {
    science: 'Varicella spreads through the air. It causes waves of itchy blisters. Scratching lets skin bacteria like group A strep in, sometimes causing serious infection. Afterward, the virus hides in nerves and can return as shingles.',
    pearl: 'A child with chickenpox whose fever returns or whose spot becomes red, hot and painful likely has a bacterial infection. Never give aspirin.',
    uncertainty: 'Whether ibuprofen raises risk of severe strep infections in varicella is debated; many clinicians prefer acetaminophen.',
    human: 'Benicio’s grandmother had seen chickenpox many times. The vaccine was new to her family, and she asked to learn more.',
    closing: 'A vaccine prevents more than the spots.',
  },
  founder: 'Teaching point: varicella, superinfection, vaccine catch-up for immigrant children, Reye syndrome. Pairs with Rumi (roseola) and Esme (fifth) for a rash conference.',
});

export const RMSF = makeCase({
  code: 'CASE-200', slug: 'rmsf', room: 'emergency-department', emergency: true,
  title: 'Fever After the Camping Trip', summary: 'Nine-year-old Wyatt came back from camping in North Carolina with fever, headache and now spots on his wrists and ankles. Waiting for a tick bite story could be deadly.',
  specialty: 'Pediatric Emergency Medicine', system: II, minutes: [20, 30],
  patient: { name: 'Wyatt Colson', age: 9, concern: 'Fever, headache and a spreading rash after camping', interests: ['Fishing', 'Scouts'] },
  art: 'a 9-year-old white boy in a scouts t-shirt lying on an emergency department stretcher, small red spots on his wrists and ankles, a camping photo on his mother’s phone, a doctor hanging an IV antibiotic bag',
  opening: {
    scene: 'Wyatt went camping in western North Carolina 8 days ago. Three days ago he developed a high fever, severe headache and muscle aches. Today small red spots appeared on his wrists and ankles and are spreading inward. His mother doesn’t remember any tick bite.',
    dialogue: 'We checked for ticks every night. We never found one.',
    narrator: 'Most children with this tick-borne illness have no remembered tick bite. Treat on suspicion; don’t wait for the rash or the test.',
    narratorRole: 'Pediatric emergency physician',
    speaker: 'Wyatt’s mother',
  },
  history: {
    min: 3, speaker: 'Wyatt’s mother',
    q: [
      ['Where did you camp, and when?', 'North Carolina woods, 8 days ago.', 'Endemic area; incubation fits.'],
      ['Any tick bites?', 'Not that we saw.', 'Often missed.'],
      ['Where did the rash start?', 'Wrists and ankles.', 'Classic spread from extremities inward.'],
      ['Any vomiting or belly pain?', 'Some vomiting.', 'GI symptoms common.'],
      ['Any confusion?', 'He seems a little foggy.', 'CNS involvement is concerning.'],
    ],
  },
  exam: {
    text: 'The emergency physician examines Wyatt.',
    f: [['Temperature', '39.6 °C', 'high'], ['Wrists, ankles, palms and soles', 'Small red spots, some not fading with pressure', 'abnormal'], ['Eyes', 'Red, swollen eyelids', 'note'], ['Alertness', 'Slow to answer', 'abnormal'], ['Hands and feet', 'Mild swelling', 'note']],
    junior: ['Why shouldn’t doctors wait for a blood test to treat?', [
      ['This infection can get very serious fast, and early antibiotics save lives', 'Right. Treat first when you suspect it.', true],
      ['The test is always wrong', 'It’s often negative early.'],
      ['Antibiotics don’t work', 'They do, especially early.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Rocky Mountain spotted fever (Rickettsia rickettsii) with petechial rash spreading centripetally and early CNS involvement; start doxycycline now', 'Correct.', true],
      ['Meningococcemia', 'Must also be covered if uncertain; rash pattern and exposure favor RMSF.'],
      ['Viral exanthem', 'Doesn’t explain severity and exposure.'],
    ]],
  },
  model: {
    junior: {
      layers: [['tick', 'A tick passed bacteria while feeding', 'Often unnoticed.'], ['vessels', 'Bacteria infect blood vessel linings', 'Throughout the body.'], ['leak', 'Vessels become leaky', 'Spots and swelling.'], ['organs', 'Brain, kidneys and lungs can be affected', 'Why it’s dangerous.']],
      clues: [['camp', 'Camping in the woods', 'tick', 'Exposure.'], ['wrists', 'Spots starting on wrists and ankles', 'leak', 'Leaky vessels.'], ['palms', 'Spots on palms and soles', 'leak', 'Classic spread.'], ['foggy', 'Foggy thinking', 'organs', 'Brain.'], ['plt', 'Low platelets and sodium', 'vessels', 'Vessel damage.']],
      wrap: 'A tick Wyatt never noticed passed bacteria into his blood. They infected the lining of his blood vessels, making them leak and causing spots, swelling and foggy thinking.',
    },
    senior: {
      layers: [['rick', 'Rickettsia rickettsii', 'Dermacentor ticks.'], ['endo', 'Endothelial infection', 'Small-vessel vasculitis.'], ['perm', 'Increased vascular permeability', 'Edema, hypovolemia, hyponatremia.'], ['mof', 'Multi-organ involvement', 'Encephalitis, ARDS, AKI.']],
      clues: [['rash', 'Petechiae starting distally', 'endo', 'Classic.'], ['plt', 'Thrombocytopenia', 'endo', 'Consumption.'], ['na', 'Sodium 128', 'perm', 'Hyponatremia.'], ['ast', 'High AST', 'mof', 'Liver.'], ['ment', 'Altered mental status', 'mof', 'CNS.']],
      wrap: 'Your model predicts that doxycycline within the first 5 days of illness sharply lowers mortality; delay is the main risk factor for death.',
    },
  },
  ddx: {
    junior: { options: [
      ['rmsf', 'Rocky Mountain spotted fever (from a tick)', 'leading', 'Camping, fever, spots on wrists and ankles.'],
      ['mening', 'Meningococcal infection', 'cantmiss', 'Also causes fever and spots.'],
      ['virus', 'Viral rash', 'possible', 'Usually milder.'],
    ] },
    senior: { options: [
      ['rmsf', 'RMSF', 'leading', 'Classic.'],
      ['mcc', 'Meningococcemia', 'cantmiss', 'Cover if uncertain.'],
      ['ehr', 'Ehrlichiosis', 'possible', 'Also treated with doxycycline.'],
      ['kd', 'Kawasaki disease', 'possible', 'Rash, red eyes.'],
      ['measles', 'Measles', 'possible', 'Rash starts on face.'],
    ] },
  },
  labs: { r: [
    ['Platelets', '88', '× 10³/µL', '150–450', 'low'],
    ['Sodium', '128', 'mmol/L', '135–145', 'low'],
    ['AST', '140', 'U/L', '<40', 'high'],
    ['White cells', '6.2', '× 10³/µL', '4.5–13.5', 'normal'],
    ['Rickettsia serology (acute)', 'Negative (early)', '', '—', 'note'],
    ['Rickettsia serology (2 weeks later)', 'Fourfold rise', '', '—', 'abnormal'],
  ] },
  decision: {
    junior: ['What does Wyatt need right now?', [
      ['Doxycycline antibiotic right away, even before tests confirm it, plus close watching in the hospital', 'Exactly. Doxycycline is the right drug for all ages here.', true],
      ['Wait for a positive test', 'Waiting can be deadly.'],
      ['Amoxicillin', 'Doesn’t work for Rickettsia.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['IV or oral doxycycline immediately (any age; short courses don’t stain teeth), add ceftriaxone if meningococcemia not excluded, admit, monitor sodium and perfusion', 'Correct.', true],
      ['Avoid doxycycline under age 8', 'Outdated; benefits outweigh risks.'],
      ['Wait for convalescent serology', 'Confirms later; never delay treatment.'],
    ]],
    wrap: 'Wyatt’s fever breaks within 48 hours of doxycycline. His later blood test confirms RMSF. He goes back to scouts with a new tick-check routine.',
  },
  debrief: {
    science: 'Rickettsia bacteria infect the cells lining small blood vessels, causing them to leak. That creates the spotted rash, swelling and low sodium, and can damage the brain, lungs and kidneys.',
    pearl: 'Fever, headache and possible tick exposure in summer: start doxycycline. Don’t wait for a tick bite story, a rash, or a positive test. Doxycycline is safe for young children in short courses.',
    uncertainty: 'Tick ranges are expanding; doctors outside typical regions may not suspect tick-borne illness.',
    human: 'Wyatt’s mom felt she failed at tick checks. The team explained that these ticks are often missed.',
    closing: 'In tick season, suspicion is the test.',
  },
  founder: 'Teaching point: vasculitis from infection, doxycycline in children myth-busting. Atlas: tick-borne illness table (Lyme vs RMSF vs ehrlichiosis). Pairs with Sophie (Lyme, CASE-066).',
});

export const CAT_SCRATCH = makeCase({
  code: 'CASE-201', slug: 'cat-scratch', room: 'infection-immunity-clinic',
  title: 'The New Kitten', summary: 'Eight-year-old Juniper has a large, tender lump in her armpit that’s been there for three weeks. She got a kitten last month. Antibiotics for “a staph infection” haven’t helped.',
  specialty: 'Pediatric Infectious Disease', system: II, minutes: [15, 20],
  patient: { name: 'Juniper Hale', age: 8, concern: 'Swollen, tender lump in the armpit', interests: ['Her kitten Mochi', 'Horse books'] },
  art: 'an 8-year-old white girl in an infection and immunity clinic holding a photo of her gray kitten, a small healed scratch on her hand, a doctor gently examining a swollen lymph node in her armpit, her mother beside her',
  opening: {
    scene: 'Juniper adopted a kitten five weeks ago. A small bump appeared on her hand where the kitten scratched her, then went away. Three weeks ago a lump appeared in her right armpit. It’s tender and 4 cm. She has low fevers and feels tired.',
    dialogue: 'Mochi plays rough sometimes.',
    narrator: 'A lymph node near a recent scratch, in a child with a new kitten, has a classic cause.',
    narratorRole: 'Pediatric infectious disease physician',
  },
  history: {
    min: 3,
    q: [
      ['How old is your cat?', 'A baby kitten.', 'Kittens carry Bartonella more often.'],
      ['Where did the kitten scratch you?', 'My right hand.', 'Same side as the node.'],
      ['Did a bump form at the scratch?', 'A little red bump that went away.', 'Inoculation papule.'],
      ['Any fevers or night sweats?', 'Low fevers.', 'Common.'],
      ['Does the kitten have fleas?', 'We found some.', 'Fleas spread Bartonella between cats.'],
    ],
  },
  exam: {
    text: 'The physician examines Juniper.',
    f: [['Right armpit', '4 cm tender lymph node, slightly warm, not draining', 'abnormal'], ['Right hand', 'Healed scratch with a faint mark', 'note'], ['Other nodes', 'Normal', 'normal'], ['Liver and spleen', 'Normal', 'normal'], ['Eyes', 'Normal', 'normal']],
    junior: ['Why is the lump in her armpit and not her neck?', [
      ['Lymph nodes swell where they drain the scratched area, and her hand drains to her armpit', 'Right. Follow the lymph.', true],
      ['Random', 'Not random.'],
      ['Because she sleeps on that side', 'No.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Cat scratch disease (Bartonella henselae) with regional lymphadenitis draining the inoculation site', 'Correct.', true],
      ['Staphylococcal lymphadenitis', 'Would usually respond to antibiotics and be more fluctuant.'],
      ['Lymphoma', 'Single tender node with clear exposure favors CSD; follow up.'],
    ]],
  },
  model: {
    junior: {
      layers: [['kitten', 'Kittens can carry Bartonella bacteria', 'Spread by fleas.'], ['scratch', 'A scratch puts bacteria into skin', 'Small bump.'], ['drain', 'Bacteria travel to the nearest lymph node', 'Armpit.'], ['node', 'The node swells while fighting', 'Lump.']],
      clues: [['newkit', 'New kitten', 'kitten', 'Source.'], ['fleas', 'Fleas on kitten', 'kitten', 'Spread.'], ['bump', 'Bump at scratch', 'scratch', 'Entry.'], ['armpit', 'Armpit node, same side', 'drain', 'Drainage path.'], ['bart', 'Positive Bartonella test', 'node', 'Confirms.']],
      wrap: 'Juniper’s kitten carried Bartonella. A scratch put the bacteria into her hand, they traveled to the nearest lymph node in her armpit, and the node swelled while fighting them.',
    },
    senior: {
      layers: [['bart', 'Bartonella henselae', 'Gram-negative; cat fleas.'], ['inoc', 'Inoculation papule', 'Appears 3 to 10 days.'], ['lad', 'Regional granulomatous lymphadenitis', '1 to 3 weeks later.'], ['atyp', 'Atypical forms', 'Parinaud oculoglandular, neuroretinitis, hepatosplenic.']],
      clues: [['ser', 'Bartonella IgG high', 'bart', 'Serology.'], ['pap', 'Papule at scratch', 'inoc', 'Classic.'], ['axil', 'Axillary node', 'lad', 'Regional.'], ['eye', 'Normal eye exam', 'atyp', 'No ocular disease.'], ['abx', 'No response to cephalexin', 'bart', 'Not staph.']],
      wrap: 'Your model predicts slow resolution over weeks to months; azithromycin may shorten node size, and drainage only if fluctuant and painful.',
    },
  },
  ddx: {
    junior: { options: [
      ['csd', 'Cat scratch disease', 'leading', 'New kitten, scratch on the same side.'],
      ['staph', 'Staph infection', 'possible', 'Usually improves with antibiotics.'],
      ['lymphoma', 'Lymphoma', 'possible', 'Painless, keeps growing.'],
    ] },
    senior: { options: [
      ['csd', 'Cat scratch disease', 'leading', 'Classic.'],
      ['ntm', 'Nontuberculous mycobacteria', 'possible', 'Neck in toddlers, violet skin.'],
      ['tb', 'Tuberculosis', 'possible', 'Exposure history.'],
      ['lymph', 'Lymphoma', 'cantmiss', 'Persistent, painless, systemic signs.'],
      ['tul', 'Tularemia', 'possible', 'Rabbits, ticks.'],
    ] },
  },
  labs: { r: [
    ['Bartonella henselae IgG', '1:1024', '', '<1:64', 'high'],
    ['CBC', 'Normal', '', 'normal', 'normal'],
    ['Ultrasound of node', 'Enlarged node, no abscess', '', '—', 'note'],
  ] },
  decision: {
    junior: ['What helps Juniper (and can she keep her kitten)?', [
      ['A short course of a specific antibiotic, warm compresses, treat the kitten’s fleas, and yes, she can keep Mochi', 'Exactly. Gentle play and flea control.', true],
      ['Give away the kitten', 'Not needed.'],
      ['Surgery to remove the node', 'Usually not needed.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Azithromycin 5-day course (optional for mild disease), analgesia, needle aspiration only if fluctuant and painful, flea control for the cat, follow up to confirm resolution', 'Correct.', true],
      ['Incision and drainage', 'Risks chronic sinus tract.'],
      ['Long IV antibiotics', 'Not needed for typical disease.'],
    ]],
    wrap: 'Juniper’s node shrinks over six weeks. Mochi gets flea treatment and still sleeps at the foot of her bed.',
  },
  debrief: {
    science: 'Bartonella is carried by cats, especially kittens, and spread among cats by fleas. A scratch puts the bacteria into skin, and they travel to the nearest lymph node, which swells as the immune system walls them off.',
    pearl: 'A tender node near a recent cat scratch, often after a small papule: cat scratch disease. Check the eyes for rare complications.',
    uncertainty: 'Antibiotics help only modestly for typical disease; many cases resolve on their own.',
    human: 'Juniper feared she’d lose her kitten. Learning she could keep Mochi was the best news.',
    closing: 'Follow the lymph from the wound to the node.',
  },
  founder: 'Teaching point: lymphatic drainage maps, zoonoses. Atlas: lymphadenopathy differential by location. Pairs with Ximena (Hodgkin) for a lump conference.',
});

export const TSS = makeCase({
  code: 'CASE-202', slug: 'tss', room: 'emergency-department', seniorOnly: true, emergency: true,
  title: 'Sunburn Rash and Falling Blood Pressure', summary: 'Fifteen-year-old Sloane has a high fever, vomiting, a sunburn-like rash and very low blood pressure. She’s on day 3 of her period and has been using tampons.',
  specialty: 'Pediatric Emergency and Critical Care', system: II, minutes: [20, 30],
  patient: { name: 'Sloane Mercer', age: 15, concern: 'Fever, vomiting, rash and dizziness', interests: ['Swim team', 'Baking'] },
  art: 'a 15-year-old white teen girl looking flushed and very unwell on an emergency department stretcher, a diffuse red sunburn-like rash on her arms and trunk, two IV lines running fluids, a nurse checking blood pressure, her father nearby',
  opening: {
    scene: 'Sloane was well until this morning. Now she has a fever of 40 °C, vomiting, watery diarrhea and muscle aches. A red rash like a sunburn covers her body. She feels faint standing. She is on day 3 of her period and used a super-absorbent tampon overnight.',
    dialogue: 'I feel like I’m going to pass out.',
    narrator: 'A sunburn-like rash with shock in a previously healthy teen suggests a bacterial toxin acting as a superantigen.',
    narratorRole: 'Pediatric critical care physician',
  },
  history: {
    min: 3,
    q: [
      ['When did symptoms start?', 'This morning, very suddenly.', 'Rapid onset.'],
      ['Are you using tampons?', 'Yes, one has been in since last night.', 'Menstrual TSS risk.'],
      ['Any skin wounds or recent surgery?', 'No.', 'Non-menstrual sources.'],
      ['Any confusion or headache?', 'I feel foggy.', 'CNS involvement.'],
      ['Any recent sore throat or chickenpox?', 'No.', 'Streptococcal TSS sources.'],
    ],
  },
  exam: {
    text: 'The emergency physician examines Sloane.',
    f: [['Temperature', '40.1 °C', 'high'], ['Blood pressure', '78/40', 'low'], ['Heart rate', '146', 'high'], ['Skin', 'Diffuse, blanching red rash', 'abnormal'], ['Eyes and mouth', 'Red eyes, strawberry tongue', 'abnormal'], ['Pelvic exam', 'Tampon present, removed', 'abnormal']],
    junior: ['What should happen first?', [
      ['Remove the tampon, give lots of IV fluids and start antibiotics right away', 'Right. Remove the source and treat shock.', true],
      ['Wait to see if she gets better', 'She’s in shock.'],
      ['Give allergy medicine for the rash', 'The rash is from a toxin.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Menstrual staphylococcal toxic shock syndrome: fever, diffuse erythroderma, hypotension, multisystem involvement', 'Correct.', true],
      ['Kawasaki shock syndrome', 'Possible, but age and tampon favor TSS.'],
      ['Scarlet fever', 'Doesn’t cause shock.'],
    ]],
  },
  model: {
    junior: {
      layers: [['staph', 'Staph bacteria grew around the tampon', 'In the vagina.'], ['toxin', 'They released a toxin (TSST-1)', 'A superantigen.'], ['storm', 'The toxin switches on huge numbers of T cells', 'Cytokine storm.'], ['shock', 'Vessels leak and blood pressure falls', 'Shock and rash.']],
      clues: [['tampon', 'Tampon left overnight', 'staph', 'Growth site.'], ['rash', 'Sunburn rash', 'storm', 'Body-wide reaction.'], ['bp', 'Low blood pressure', 'shock', 'Leaky vessels.'], ['multi', 'Vomiting, diarrhea, confusion', 'storm', 'Many organs.'], ['culture', 'Staph grows from vagina', 'staph', 'Confirms.']],
      wrap: 'Staph bacteria grew around Sloane’s tampon and released a toxin that switches on huge numbers of T cells at once. The resulting storm makes vessels leak, causing a sunburn-like rash and shock.',
    },
    senior: {
      layers: [['tsst', 'TSST-1 superantigen', 'From S. aureus.'], ['mhc', 'Bridges MHC II and T-cell receptor nonspecifically', 'Up to 20% of T cells activated.'], ['cyt', 'Massive cytokine release', 'IL-1, IL-2, TNF.'], ['mods', 'Distributive shock and multiorgan dysfunction', 'Desquamation 1 to 2 weeks later.']],
      clues: [['ery', 'Diffuse erythroderma', 'cyt', 'Criteria.'], ['hyp', 'Hypotension', 'mods', 'Shock.'], ['cr', 'Creatinine 1.8', 'mods', 'Kidney.'], ['plt', 'Platelets 80', 'mods', 'Hematologic.'], ['cpk', 'CK high', 'mods', 'Muscle.']],
      wrap: 'Your model predicts improvement with source removal, aggressive fluids, vasopressors if needed, anti-staph therapy plus clindamycin to stop toxin production, and possibly IVIG; skin will peel on palms and soles later.',
    },
  },
  ddx: {
    junior: { options: [
      ['tss', 'Toxic shock syndrome', 'leading', 'Tampon, rash, shock.'],
      ['sepsis', 'Other blood infection', 'cantmiss', 'Also possible; cultures help.'],
      ['virus', 'Stomach virus', 'unlikely', 'Doesn’t cause shock with rash.'],
    ] },
    senior: { options: [
      ['stss', 'Staphylococcal TSS', 'leading', 'Classic.'],
      ['strtss', 'Streptococcal TSS', 'cantmiss', 'Soft tissue focus, bacteremia.'],
      ['meningo', 'Meningococcemia', 'cantmiss', 'Purpura.'],
      ['rmsf', 'RMSF', 'possible', 'Tick exposure.'],
      ['misc', 'MIS-C', 'possible', 'Recent COVID, cardiac involvement.'],
    ] },
  },
  labs: { r: [
    ['White cells', '18', '× 10³/µL', '4.5–13', 'high'],
    ['Platelets', '80', '× 10³/µL', '150–450', 'low'],
    ['Creatinine', '1.8', 'mg/dL', '0.5–1.0', 'high'],
    ['CK', '2200', 'U/L', '<200', 'high'],
    ['Lactate', '4.6', 'mmol/L', '<2', 'high'],
    ['Vaginal culture', 'Staphylococcus aureus (TSST-1 producing)', '', '—', 'abnormal'],
    ['Blood culture', 'No growth', '', 'no growth', 'normal'],
  ] },
  decision: {
    junior: ['What helps Sloane recover?', [
      ['Removing the tampon, IV fluids, antibiotics that also stop toxin production, and ICU care', 'Exactly.', true],
      ['Fluids only', 'Needs antibiotics too.'],
      ['Steroids only', 'Not the main treatment.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Remove tampon, 20 mL/kg crystalloid boluses, vasopressors if fluid-refractory, vancomycin (or anti-staph beta-lactam) plus clindamycin for toxin suppression, consider IVIG, ICU admission, counsel on tampon use', 'Correct.', true],
      ['Vancomycin alone', 'Add clindamycin to suppress toxin.'],
      ['Discharge after one bolus', 'Unsafe.'],
    ]],
    wrap: 'Sloane recovers in the ICU over four days. A week later the skin on her palms peels. She learns safer period product habits and returns to swim team.',
  },
  debrief: {
    science: 'Superantigens are toxins that link immune cells together in the wrong way, switching on far more T cells than a normal infection. The resulting flood of immune chemicals causes fever, rash, leaky vessels and shock.',
    pearl: 'Fever, sunburn-like rash and low blood pressure: think toxic shock. Find and remove the source. Add clindamycin to turn off toxin production.',
    uncertainty: 'TSS is now rare thanks to tampon changes; some people lack antibodies to TSST-1 and remain at higher risk.',
    human: 'Sloane felt embarrassed. The team spoke matter-of-factly about menstrual health and gave practical tips.',
    closing: 'The toxin, not the bacteria, makes the storm.',
  },
  founder: 'Teaching point: superantigens vs normal antigen presentation (future SVG: original drawing). Menstrual health education. Pairs with Benicio (varicella GAS risk).',
});
