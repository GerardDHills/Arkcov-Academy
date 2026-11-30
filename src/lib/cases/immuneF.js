import { makeCase } from './kit';

// Infection cases, part F: congenital and newborn infections, bone infection and HFMD. Values are illustrative teaching values.

const II = 'Infection & Immunity';

export const NEONATAL_HSV = makeCase({
  code: 'CASE-203', slug: 'neonatal-hsv', room: 'newborn-nursery', emergency: true,
  title: 'A Blister and a Seizure at Two Weeks', summary: 'Twelve-day-old Theodora has a few small blisters on her scalp, is feeding poorly and just had a seizure. Her mother never had a cold sore or genital sores.',
  specialty: 'Neonatology and Infectious Disease', system: 'Newborn', minutes: [20, 30],
  patient: { name: 'Baby Theodora Papas', age: '12 days', concern: 'Poor feeding, blisters and a seizure', interests: [] },
  art: 'a 12-day-old Greek American newborn girl in an isolette in a newborn care unit with a small cluster of blisters on her scalp, an IV in her hand, a neonatologist and nurse at her side, her parents watching anxiously',
  opening: {
    scene: 'Theodora was born vaginally at term after an uncomplicated pregnancy. Today she fed poorly, felt warm and had rhythmic jerking of her right arm. Her mother noticed a few tiny blisters on her scalp where the fetal monitor clip was placed.',
    dialogue: 'I’ve never had herpes. How could she have it?',
    narrator: 'Most babies with neonatal herpes are born to mothers who never knew they had it.',
    narratorRole: 'Neonatologist',
    speaker: 'Theodora’s mother',
  },
  history: {
    min: 3, speaker: 'Theodora’s mother',
    q: [
      ['Did you have any sores during pregnancy?', 'None that I noticed.', 'Most maternal infections are silent.'],
      ['Was a scalp monitor used during labor?', 'Yes.', 'Breaks in skin increase risk.'],
      ['Did anyone with cold sores kiss her?', 'Her grandfather had one last week.', 'Postnatal transmission possible.'],
      ['How long has she been unwell?', 'Since this morning.', 'Days 7 to 21 typical for CNS disease.'],
      ['Any fever?', '38.2 at home.', 'Fever can be absent.'],
    ],
  },
  exam: {
    text: 'The neonatologist examines Theodora.',
    f: [['Scalp', 'Cluster of small blisters on a red base', 'abnormal'], ['Temperature', '38.3 °C', 'high'], ['Alertness', 'Lethargic', 'abnormal'], ['Fontanelle', 'Full', 'abnormal'], ['Movements', 'Brief right arm jerking', 'abnormal']],
    junior: ['Why start antiviral medicine before tests come back?', [
      ['Herpes in newborns can damage the brain quickly; early treatment saves lives and brain function', 'Right. Treat on suspicion.', true],
      ['Tests are never accurate', 'They’re helpful but take time.'],
      ['Antivirals cure all infections', 'They work on herpes.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Neonatal HSV with skin and CNS involvement (possible disseminated); start IV acyclovir immediately alongside sepsis coverage', 'Correct.', true],
      ['Bacterial meningitis alone', 'Cover it too, but blisters point to HSV.'],
      ['Erythema toxicum', 'Benign newborn rash without systemic signs.'],
    ]],
  },
  model: {
    junior: {
      layers: [['exposure', 'Herpes virus reached her during birth or after', 'Often unknown.'], ['skin', 'Blisters at the scalp clip site', 'Entry point.'], ['spread', 'The virus spread to her brain', 'Encephalitis.'], ['danger', 'Seizures and lethargy', 'Brain affected.']],
      clues: [['clip', 'Blisters where clip was placed', 'skin', 'Entry point.'], ['gramps', 'Grandpa’s cold sore', 'exposure', 'Possible source.'], ['seizure', 'Arm jerking', 'danger', 'Brain.'], ['csf', 'Spinal fluid positive for HSV', 'spread', 'Brain infection.'], ['age', '12 days old', 'spread', 'Typical timing.']],
      wrap: 'Herpes virus reached Theodora during birth or soon after, entered at the scalp clip site and spread to her brain, causing seizures and sleepiness.',
    },
    senior: {
      layers: [['hsv', 'HSV-1 or HSV-2 acquisition', 'Mostly peripartum from asymptomatic shedding.'], ['sem', 'Skin, eye, mouth disease', 'Can progress.'], ['cns', 'CNS disease', 'Days 10 to 28.'], ['dissem', 'Disseminated disease', 'Liver, lungs, DIC; highest mortality.']],
      clues: [['pcr', 'CSF HSV PCR positive', 'cns', 'Diagnostic.'], ['blood', 'Blood HSV PCR positive', 'dissem', 'Possible dissemination.'], ['alt', 'ALT 210', 'dissem', 'Liver.'], ['eeg', 'Temporal seizure focus', 'cns', 'Encephalitis.'], ['ves', 'Vesicle swab positive', 'sem', 'Skin.']],
      wrap: 'Your model predicts 21 days of high-dose IV acyclovir for CNS or disseminated disease, a repeat LP to confirm clearance, and 6 months of oral suppressive acyclovir to improve neurodevelopment.',
    },
  },
  ddx: {
    junior: { options: [
      ['hsv', 'Newborn herpes infection', 'leading', 'Blisters, seizure, 12 days old.'],
      ['bact', 'Bacterial infection', 'cantmiss', 'Also treated right away.'],
      ['rash', 'Normal newborn rash', 'unlikely', 'Baby is sick.'],
    ] },
    senior: { options: [
      ['nhsv', 'Neonatal HSV (CNS ± disseminated)', 'leading', 'Classic.'],
      ['gbs', 'Late-onset GBS meningitis', 'cantmiss', 'Cover with antibiotics.'],
      ['entero', 'Enteroviral sepsis', 'possible', 'Season, myocarditis.'],
      ['iem', 'Metabolic crisis', 'possible', 'Ammonia, glucose.'],
    ] },
  },
  labs: { r: [
    ['CSF white cells', '85', '/µL', '<20 (newborn)', 'high'],
    ['CSF red cells', '400', '/µL', '—', 'note'],
    ['CSF HSV PCR', 'Positive (HSV-1)', '', 'negative', 'abnormal'],
    ['Blood HSV PCR', 'Positive', '', 'negative', 'abnormal'],
    ['ALT', '210', 'U/L', '<50', 'high'],
    ['Vesicle swab PCR', 'Positive', '', 'negative', 'abnormal'],
  ] },
  decision: {
    junior: ['What does Theodora need?', [
      ['IV acyclovir for three weeks, seizure medicine, antibiotics until bacteria are ruled out, then months of antiviral medicine by mouth', 'Exactly. Long treatment protects her brain.', true],
      ['Cream on the blisters', 'The infection is in her brain and blood.'],
      ['Wait for test results', 'Every hour counts.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['IV acyclovir 60 mg/kg/day for 21 days, repeat LP before stopping, ampicillin plus cefotaxime/gentamicin until cultures negative, anti-seizure medicine, ophthalmology exam, then 6 months oral suppression; monitor neutrophils and kidneys', 'Correct.', true],
      ['14 days of acyclovir', 'Only for skin-eye-mouth disease.'],
      ['Oral acyclovir from the start', 'Inadequate absorption for invasive disease.'],
    ]],
    wrap: 'Theodora completes 21 days of acyclovir and her repeat spinal fluid is clear. On oral suppression, she reaches her early milestones. Her family learns to keep anyone with a cold sore from kissing babies.',
  },
  debrief: {
    science: 'Newborns have immature immune defenses. Herpes simplex can enter through skin breaks or mucous membranes and spread to the brain or throughout the body. Most mothers shed the virus without ever knowing they have it.',
    pearl: 'Any newborn with seizures, lethargy, blisters, or sepsis-like illness in the first month: start IV acyclovir with antibiotics. Absence of maternal history does not rule it out.',
    uncertainty: 'Long-term outcomes after CNS HSV vary; suppressive therapy improves development but doesn’t eliminate risk.',
    human: 'Theodora’s mother felt shame and confusion. The team emphasized that this virus is extremely common and silent.',
    closing: 'In newborns, suspicion must lead.',
  },
  founder: 'Teaching point: newborn immunity, empiric treatment, stigma-free counseling. Pairs with Simone (HSV encephalitis, CASE-152).',
});

export const TOXO = makeCase({
  code: 'CASE-204', slug: 'toxo', room: 'newborn-nursery',
  title: 'Calcium in the Brain', summary: 'Newborn Florian has a large head, yellow skin and scattered calcium spots in his brain on ultrasound. His mother had a flu-like illness while gardening in pregnancy.',
  specialty: 'Neonatology and Infectious Disease', system: 'Newborn', minutes: [20, 30],
  patient: { name: 'Baby Florian Weiss', age: '2 days', concern: 'Large head, jaundice and abnormal head ultrasound', interests: [] },
  art: 'a 2-day-old white baby boy with a slightly large head in a newborn nursery bassinet, an ophthalmologist examining his eyes with a lens, a head ultrasound image on a screen, his mother in a robe with gardening magazines',
  opening: {
    scene: 'Florian was born at 37 weeks. His head circumference is above the 97th percentile, he’s jaundiced and his liver and spleen are enlarged. A head ultrasound shows enlarged ventricles and scattered bright calcium spots. His mother had swollen neck glands and fatigue mid-pregnancy while gardening without gloves.',
    dialogue: 'I thought it was just a summer cold.',
    narrator: 'Several infections can cross the placenta. Patterns in the brain, eyes and organs help tell them apart.',
    narratorRole: 'Pediatric infectious disease physician',
    speaker: 'Florian’s mother',
  },
  history: {
    min: 3, speaker: 'Florian’s mother',
    q: [
      ['Did you garden or clean a cat litter box during pregnancy?', 'Gardening without gloves, and we have outdoor cats.', 'Toxoplasma exposure.'],
      ['Did you eat undercooked meat?', 'Some rare steak.', 'Another exposure route.'],
      ['Did you have any illness in pregnancy?', 'Swollen neck glands and tiredness around 20 weeks.', 'Mild maternal infection.'],
      ['Any rash during pregnancy?', 'No.', 'Rubella less likely.'],
      ['Any prenatal screening abnormalities?', 'Ultrasound at 32 weeks showed big brain ventricles.', 'Hydrocephalus.'],
    ],
  },
  exam: {
    text: 'The team examines Florian.',
    f: [['Head', 'Large, full fontanelle', 'abnormal'], ['Skin', 'Jaundiced', 'abnormal'], ['Liver and spleen', 'Enlarged', 'abnormal'], ['Eyes', 'Inflamed scars on the retina (chorioretinitis)', 'abnormal'], ['Hearing screen', 'Pending', 'note']],
    junior: ['Why does the pattern of calcium spots in the brain matter?', [
      ['Different infections leave calcium in different places, which helps identify the cause', 'Right. Scattered spots fit toxoplasmosis.', true],
      ['All calcium spots are the same', 'Patterns differ.'],
      ['Calcium means a broken bone', 'Not here.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Congenital toxoplasmosis: hydrocephalus, diffuse intracranial calcifications, chorioretinitis, hepatosplenomegaly', 'Correct.', true],
      ['Congenital CMV', 'Microcephaly with periventricular calcifications is more typical.'],
      ['Congenital rubella', 'Cataracts, heart defects, deafness.'],
    ]],
  },
  model: {
    junior: {
      layers: [['parasite', 'Toxoplasma is a parasite from cats and undercooked meat', 'Mom caught it in pregnancy.'], ['cross', 'It crossed the placenta', 'To Florian.'], ['brain', 'It damaged parts of the brain', 'Calcium spots, fluid buildup.'], ['eyes', 'It scarred the retina', 'Vision risk.']],
      clues: [['garden', 'Gardening without gloves', 'parasite', 'Exposure.'], ['glands', 'Mom’s swollen glands', 'parasite', 'Mom’s infection.'], ['calc', 'Scattered calcium spots', 'brain', 'Damage.'], ['head', 'Big head', 'brain', 'Fluid buildup.'], ['retina', 'Retina scars', 'eyes', 'Eye damage.']],
      wrap: 'Florian’s mother caught Toxoplasma, likely from soil or meat. The parasite crossed the placenta and damaged parts of his brain and retina, leaving calcium spots and fluid buildup.',
    },
    senior: {
      layers: [['tg', 'Toxoplasma gondii', 'Oocysts in cat feces, tissue cysts in meat.'], ['vert', 'Vertical transmission', 'Higher with later infection, more severe with earlier.'], ['necrosis', 'Necrotizing encephalitis', 'Aqueductal obstruction, diffuse calcifications.'], ['retinitis', 'Chorioretinitis', 'Can reactivate later.']],
      clues: [['igm', 'Infant Toxoplasma IgM and IgA positive', 'vert', 'Congenital.'], ['ct', 'Diffuse calcifications and hydrocephalus', 'necrosis', 'Pattern.'], ['eye', 'Chorioretinitis', 'retinitis', 'Classic.'], ['pcr', 'CSF Toxoplasma PCR positive', 'tg', 'CNS infection.'], ['hsm', 'Hepatosplenomegaly', 'vert', 'Systemic.']],
      wrap: 'Your model predicts benefit from 12 months of pyrimethamine, sulfadiazine and folinic acid, neurosurgery for hydrocephalus and lifelong eye follow-up.',
    },
  },
  ddx: {
    junior: { options: [
      ['toxo', 'Toxoplasmosis from mom', 'leading', 'Gardening, cats, brain and eye pattern.'],
      ['cmv', 'CMV infection', 'possible', 'Also causes brain calcium spots.'],
      ['rubella', 'Rubella', 'possible', 'Usually cataracts and heart defects.'],
    ] },
    senior: { options: [
      ['ct', 'Congenital toxoplasmosis', 'leading', 'Classic.'],
      ['cmv', 'Congenital CMV', 'possible', 'Periventricular calcifications, microcephaly.'],
      ['zika', 'Congenital Zika', 'possible', 'Severe microcephaly; travel.'],
      ['lcmv', 'LCMV', 'possible', 'Rodent exposure.'],
      ['syph', 'Congenital syphilis', 'possible', 'Bone changes, rash.'],
    ] },
  },
  labs: { r: [
    ['Infant Toxoplasma IgM', 'Positive', '', 'negative', 'abnormal'],
    ['Infant Toxoplasma IgA', 'Positive', '', 'negative', 'abnormal'],
    ['CSF Toxoplasma PCR', 'Positive', '', 'negative', 'abnormal'],
    ['Head CT', 'Diffuse scattered calcifications, enlarged ventricles', '', '—', 'abnormal'],
    ['Urine CMV PCR', 'Negative', '', 'negative', 'normal'],
  ] },
  decision: {
    junior: ['What helps Florian?', [
      ['A year of anti-parasite medicine, a shunt for the fluid if needed, and regular eye and development checks', 'Exactly.', true],
      ['Antibiotics for a week', 'Not enough.'],
      ['Nothing; damage is done', 'Treatment improves outcomes.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Pyrimethamine, sulfadiazine and folinic acid for 12 months, steroids if active severe chorioretinitis, neurosurgery for hydrocephalus, CBC monitoring for marrow suppression, hearing, eye and developmental follow-up', 'Correct.', true],
      ['TMP-SMX alone', 'Not standard for congenital toxo.'],
      ['Treat only if symptoms worsen', 'Treatment of all congenital cases is recommended.'],
    ]],
    wrap: 'Florian gets a shunt and starts a year of treatment. He needs glasses and therapy, and his family stays closely connected with his team.',
  },
  debrief: {
    science: 'Toxoplasma lives in cats and in undercooked meat. A pregnant person infected for the first time can pass it to the fetus. It damages the developing brain and retina, leaving calcifications, hydrocephalus and eye scars.',
    pearl: 'Hydrocephalus, scattered brain calcifications and chorioretinitis: think congenital toxoplasmosis. CMV usually causes a small head with calcifications around the ventricles.',
    uncertainty: 'Prenatal screening for toxoplasmosis differs by country; the US doesn’t screen routinely.',
    human: 'Florian’s mother blamed herself for gardening. Prevention education is now part of the family’s mission.',
    closing: 'Prevention starts before birth.',
  },
  founder: 'Teaching point: TORCH infections comparison. Atlas: TORCH table (rewrite in own words; future SVG of calcification patterns, original drawing).',
});

export const CONG_SYPHILIS = makeCase({
  code: 'CASE-205', slug: 'cong-syphilis', room: 'newborn-nursery',
  title: 'The Snuffles and Peeling Feet', summary: 'Six-week-old Elio has a constantly runny nose, peeling skin on his palms and soles, and won’t move his left arm. His mother had little prenatal care.',
  specialty: 'Neonatology and Infectious Disease', system: 'Newborn', minutes: [20, 30],
  patient: { name: 'Elio Batista', age: '6 weeks', concern: 'Runny nose, peeling skin and not moving his arm', interests: [] },
  art: 'a 6-week-old Brazilian American baby boy in a newborn care unit with a runny nose and peeling, coppery-red skin on his palms and soles, his left arm resting still, a nurse and doctor gently examining him, his young mother beside him',
  opening: {
    scene: 'Elio has had a constant, sometimes bloody runny nose for weeks. Now his palms and soles have a copper-red rash that’s peeling. He cries when his left arm is moved and keeps it still. His mother had one prenatal visit in her first trimester.',
    dialogue: 'He won’t move that arm, and his nose never stops running.',
    narrator: 'Congenital syphilis is rising. Many cases happen because prenatal testing or treatment was missed.',
    narratorRole: 'Pediatric infectious disease physician',
    speaker: 'Elio’s mother',
  },
  history: {
    min: 3, speaker: 'Elio’s mother',
    q: [
      ['Did you have prenatal care and blood tests?', 'One visit early on. I moved and lost insurance.', 'Missed third-trimester screening.'],
      ['Did you have any sores or rashes in pregnancy?', 'A rash on my hands that went away.', 'Secondary syphilis.'],
      ['When did his nose start running?', 'Since about 2 weeks old.', '“Snuffles.”'],
      ['Did he fall or get hurt?', 'No.', 'Pseudoparalysis from bone inflammation.'],
      ['Has he been growing?', 'Not much.', 'Poor weight gain.'],
    ],
  },
  exam: {
    text: 'The team examines Elio.',
    f: [['Nose', 'Thick, blood-tinged discharge', 'abnormal'], ['Palms and soles', 'Copper-red, peeling rash', 'abnormal'], ['Left arm', 'Held still; cries with movement', 'abnormal'], ['Liver and spleen', 'Enlarged', 'abnormal'], ['Weight', 'Below 3rd percentile', 'low']],
    junior: ['Why won’t Elio move his arm?', [
      ['The infection inflamed the bone, so moving it hurts', 'Right. It looks like paralysis but it’s pain.', true],
      ['He broke it', 'Possible, but the infection explains it.'],
      ['He’s too tired', 'Not the reason.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Early congenital syphilis: rhinitis, palmar-plantar desquamating rash, hepatosplenomegaly, osteochondritis with pseudoparalysis of Parrot', 'Correct.', true],
      ['Non-accidental trauma', 'Must consider; the systemic picture points to syphilis.'],
      ['Eczema', 'Doesn’t explain systemic findings.'],
    ]],
  },
  model: {
    junior: {
      layers: [['mom', 'Mom had syphilis without knowing', 'Rash in pregnancy.'], ['cross', 'The bacteria crossed the placenta', 'To Elio.'], ['spread', 'It spread to nose, skin, liver and bones', 'Many organs.'], ['signs', 'Snuffles, peeling rash, painful arm', 'What we see.']],
      clues: [['care', 'Missed prenatal tests', 'mom', 'Untreated.'], ['rash', 'Mom’s hand rash', 'mom', 'Infection.'], ['nose', 'Snuffles', 'signs', 'Nose.'], ['palms', 'Peeling palms and soles', 'signs', 'Skin.'], ['xray', 'Bone changes on X-ray', 'spread', 'Bones.']],
      wrap: 'Elio’s mom had syphilis without knowing. The bacteria crossed the placenta and spread to his nose, skin, liver and bones, causing a runny nose, peeling rash and a painful arm.',
    },
    senior: {
      layers: [['tp', 'Treponema pallidum', 'Transplacental at any stage.'], ['early', 'Early congenital syphilis (under 2 years)', 'Rhinitis, rash, bones, liver.'], ['bone', 'Osteochondritis and periostitis', 'Wimberger sign.'], ['late', 'Late findings if untreated', 'Teeth, saddle nose, deafness, saber shins.']],
      clues: [['rpr', 'Infant RPR fourfold higher than mother', 'tp', 'Strongly supports.'], ['dark', 'Spirochetes in nasal discharge', 'early', 'Very infectious.'], ['xr', 'Metaphyseal lucencies, periostitis', 'bone', 'Bone involvement.'], ['csf', 'CSF VDRL positive', 'tp', 'Neurosyphilis.'], ['lft', 'High liver enzymes', 'early', 'Hepatitis.']],
      wrap: 'Your model predicts cure with 10 days of IV penicillin G and follow-up titers to confirm response; hearing and eye follow-up is needed.',
    },
  },
  ddx: {
    junior: { options: [
      ['syph', 'Syphilis passed from mom', 'leading', 'Snuffles, peeling palms, painful arm.'],
      ['injury', 'Injury from someone hurting him', 'cantmiss', 'Always consider with a painful limb.'],
      ['eczema', 'Eczema', 'unlikely', 'Doesn’t affect bones.'],
    ] },
    senior: { options: [
      ['cs', 'Early congenital syphilis', 'leading', 'Classic.'],
      ['nat', 'Non-accidental trauma', 'cantmiss', 'Skeletal survey interpretation.'],
      ['om', 'Osteomyelitis', 'possible', 'Single site, fever.'],
      ['cmv', 'Congenital CMV', 'possible', 'Hepatosplenomegaly.'],
    ] },
  },
  labs: { r: [
    ['Infant RPR', '1:256', '', 'nonreactive', 'abnormal'],
    ['Mother’s RPR', '1:32', '', 'nonreactive', 'abnormal'],
    ['Treponemal test (mother)', 'Reactive', '', 'nonreactive', 'abnormal'],
    ['CSF VDRL', 'Reactive', '', 'nonreactive', 'abnormal'],
    ['Long bone X-rays', 'Metaphyseal destruction and periostitis', '', '—', 'abnormal'],
    ['HIV test (mother and baby)', 'Negative', '', 'negative', 'normal'],
  ] },
  decision: {
    junior: ['What helps Elio and his family?', [
      ['IV penicillin for 10 days, treatment for mom and her partner, and follow-up tests', 'Exactly. Penicillin still works.', true],
      ['A cast on the arm', 'The cause is infection.'],
      ['Treat only the baby', 'Mom needs treatment too.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Aqueous penicillin G IV for 10 days, contact precautions until 24 h of therapy, treat mother and partners, test for HIV and other STIs, follow RPR titers to nonreactive, hearing and eye exams; report to public health', 'Correct.', true],
      ['Single IM benzathine penicillin', 'Inadequate for symptomatic congenital or neurosyphilis.'],
      ['Ceftriaxone first-line', 'Penicillin is preferred.'],
    ]],
    wrap: 'Elio’s arm moves again within a week of penicillin. His mother is treated and connected with a clinic and insurance navigator.',
  },
  debrief: {
    science: 'Syphilis bacteria can cross the placenta at any stage of pregnancy. In the baby they infect the nose, skin, liver and bones. Penicillin cures it, but only if the infection is found.',
    pearl: 'Snuffles, peeling palms and soles, and a limb the baby won’t move: think congenital syphilis. Screening in pregnancy, including late pregnancy, prevents it.',
    uncertainty: 'Congenital syphilis cases have risen sharply in the US; barriers to prenatal care are a major driver.',
    human: 'Elio’s mother lost access to care when she moved. The team focused on support, not judgment.',
    closing: 'A missed test is often a missed opportunity in the system, not a personal failure.',
  },
  founder: 'Teaching point: TORCH and syphilis, public health, social determinants of health. Pairs with Florian (toxo).',
});

export const OSTEOMYELITIS = makeCase({
  code: 'CASE-206', slug: 'osteomyelitis', room: 'childrens-clinic',
  title: 'The Limp With a Fever', summary: 'Six-year-old Ignacio has a limp, fever and a very tender spot just below his knee. He scraped that leg a week ago.',
  specialty: 'Pediatric Infectious Disease and Orthopedics', system: 'Bones, Joints & Sports', minutes: [15, 25],
  patient: { name: 'Ignacio Fuentes', age: 6, concern: 'Limping with fever and leg pain', interests: ['Bike tricks', 'Superheroes'] },
  art: 'a 6-year-old Chilean American boy sitting in a children’s clinic with a bandaged scraped knee, pointing to a tender spot below his knee, a doctor pressing gently, an MRI image of the tibia on a screen',
  opening: {
    scene: 'Ignacio scraped his right shin falling off his bike a week ago. For three days he’s had a fever up to 39 °C and won’t put weight on his right leg. The pain is just below the knee and keeps him up at night.',
    dialogue: 'It hurts right here, really bad.',
    narrator: 'In children, bacteria in the blood often settle in the fast-growing ends of long bones.',
    narratorRole: 'Pediatric orthopedic surgeon',
  },
  history: {
    min: 3,
    q: [
      ['How long has the fever lasted?', 'Three days.', 'Persistent fever.'],
      ['Can you point to the pain?', 'Right below my knee.', 'Focal bone tenderness.'],
      ['Does it hurt to bend the knee?', 'Not as much.', 'Less like septic arthritis.'],
      ['Any recent skin scrapes or boils?', 'A scrape last week.', 'Possible source.'],
      ['Has anyone in the family had MRSA?', 'My brother had a boil last month.', 'MRSA risk.'],
    ],
  },
  exam: {
    text: 'The doctor examines Ignacio.',
    f: [['Temperature', '38.9 °C', 'high'], ['Upper right shin', 'Very tender in one spot, warm, mild swelling', 'abnormal'], ['Knee motion', 'Mostly full', 'note'], ['Walking', 'Refuses to bear weight', 'abnormal'], ['Scrape', 'Healing well', 'note']],
    junior: ['Why might an X-ray look normal even if the bone is infected?', [
      ['X-ray changes take 10 to 14 days to show; MRI sees it sooner', 'Right. Early MRI is better.', true],
      ['X-rays can’t see bones', 'They can.'],
      ['It means he’s fine', 'Not early on.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Acute hematogenous osteomyelitis of the proximal tibial metaphysis, likely S. aureus (consider MRSA)', 'Correct.', true],
      ['Septic arthritis', 'Knee motion mostly preserved.'],
      ['Transient synovitis', 'No fever, hip.'],
    ]],
  },
  model: {
    junior: {
      layers: [['blood', 'Bacteria got into the blood', 'Maybe from skin.'], ['metaphysis', 'They settled near the growth plate', 'Slow, curvy blood vessels.'], ['infect', 'Infection grows inside bone', 'Pressure and pain.'], ['body', 'Fever and limp', 'Body fighting.']],
      clues: [['scrape', 'Scraped leg', 'blood', 'Possible entry.'], ['spot', 'Pain in one spot near knee', 'metaphysis', 'Location.'], ['fever', 'Fever 3 days', 'body', 'Fighting infection.'], ['mri', 'MRI shows bone swelling', 'infect', 'Bone infection.'], ['culture', 'Staph in blood culture', 'blood', 'Germ.']],
      wrap: 'Bacteria entered Ignacio’s blood, likely from skin, and settled near the growth plate below his knee where blood flows slowly. The infection grew inside the bone, causing pain, fever and a limp.',
    },
    senior: {
      layers: [['hemat', 'Hematogenous seeding', 'Transient bacteremia.'], ['vasc', 'Metaphyseal sinusoidal vessels', 'Sluggish flow.'], ['sa', 'S. aureus most common', 'MRSA by local rates; Kingella in under 4.'], ['comp', 'Complications', 'Subperiosteal abscess, DVT, chronic osteomyelitis.']],
      clues: [['crp', 'CRP 12', 'sa', 'Inflammation.'], ['bcx', 'Blood culture MRSA', 'sa', 'Organism.'], ['mrif', 'MRI: metaphyseal edema, small subperiosteal collection', 'comp', 'Abscess.'], ['loc', 'Proximal tibia', 'vasc', 'Classic site.'], ['fam', 'Brother with boil', 'sa', 'MRSA in household.']],
      wrap: 'Your model predicts improvement with IV anti-MRSA therapy, possible drainage of the abscess and early switch to oral antibiotics once CRP falls and he improves.',
    },
  },
  ddx: {
    junior: { options: [
      ['om', 'Bone infection', 'leading', 'Fever, pain in one spot, limp.'],
      ['joint', 'Knee joint infection', 'possible', 'Knee would be hard to move.'],
      ['fracture', 'Broken bone', 'possible', 'Doesn’t explain fever.'],
    ] },
    senior: { options: [
      ['aho', 'Acute hematogenous osteomyelitis', 'leading', 'Classic.'],
      ['sa', 'Septic arthritis', 'cantmiss', 'Can coexist.'],
      ['ewing', 'Ewing sarcoma', 'possible', 'Fever and bone pain; imaging differs.'],
      ['all', 'Leukemia', 'possible', 'Bone pain; check CBC.'],
      ['cell', 'Cellulitis', 'possible', 'Superficial.'],
    ] },
  },
  labs: { r: [
    ['White cells', '15', '× 10³/µL', '5–14', 'high'],
    ['CRP', '12', 'mg/dL', '<1', 'high'],
    ['ESR', '68', 'mm/h', '0–20', 'high'],
    ['Blood culture', 'MRSA', '', 'no growth', 'abnormal'],
    ['X-ray', 'Normal', '', '—', 'normal'],
    ['MRI', 'Bone marrow swelling in proximal tibia, small subperiosteal abscess', '', '—', 'abnormal'],
  ] },
  decision: {
    junior: ['What helps Ignacio?', [
      ['IV antibiotics that kill MRSA, a small surgery to drain the pus, then antibiotics by mouth for several weeks', 'Exactly. He’ll be back on his bike.', true],
      ['Rest and ibuprofen', 'Not enough.'],
      ['A cast', 'Doesn’t treat infection.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Blood culture first, empiric IV vancomycin or clindamycin (local resistance), drain subperiosteal abscess, switch to oral (e.g., clindamycin or linezolid by sensitivity) once improving and CRP falling, total about 3 to 4 weeks, check household decolonization', 'Correct.', true],
      ['6 weeks of IV antibiotics by PICC for all', 'Early oral switch is effective.'],
      ['Wait for X-ray changes', 'Delays treatment.'],
    ]],
    wrap: 'Ignacio’s abscess is drained and he switches to oral clindamycin after five days. He’s back doing bike tricks a month later.',
  },
  debrief: {
    science: 'In growing children, blood vessels at the ends of long bones loop and slow down, giving bacteria in the blood a place to settle. The infection builds pressure inside bone and can break out under the periosteum.',
    pearl: 'Fever plus focal bone pain and refusal to bear weight: think osteomyelitis. Get blood cultures and an MRI; X-rays are often normal early.',
    uncertainty: 'Optimal antibiotic duration keeps shortening in studies; individual factors matter.',
    human: 'Ignacio worried he’d never ride again. Showing him his MRI turned fear into curiosity.',
    closing: 'Where bones grow, infections can settle.',
  },
  founder: 'Teaching point: metaphyseal blood supply, imaging choice, IV-to-oral switch. Pairs with Desmond (Salmonella osteomyelitis in SCD) and Lachlan (Ewing mimic).',
});

export const HAND_FOOT_MOUTH = makeCase({
  code: 'CASE-207', slug: 'hand-foot-mouth', room: 'childrens-clinic',
  title: 'Won’t Drink, Spots on Hands', summary: 'Two-year-old Nayeli has a fever, refuses to drink and has small spots on her hands, feet and diaper area. Several kids at daycare have it.',
  specialty: 'General Pediatrics', system: II, minutes: [10, 20],
  patient: { name: 'Nayeli Ortiz', age: 2, concern: 'Fever, refusing to drink and spots on hands and feet', interests: ['Bubbles', 'Toy kitchen'] },
  art: 'a 2-year-old Mexican American toddler girl sitting on her mother’s lap in a children’s clinic, small red spots and tiny blisters on her palms and soles, a sippy cup and popsicle on the table, a pediatrician kneeling',
  opening: {
    scene: 'Nayeli has had a fever for two days and now refuses to drink, crying when anything touches her mouth. Small red spots and blisters appeared on her palms, soles and buttocks. Three children in her daycare class have similar spots.',
    dialogue: 'She’s barely had anything to drink today.',
    narrator: 'Most hand, foot and mouth disease is mild. The main risk is dehydration from painful mouth sores.',
    narratorRole: 'Pediatrician',
    speaker: 'Nayeli’s mother',
  },
  history: {
    min: 3, speaker: 'Nayeli’s mother',
    q: [
      ['When did she last pee?', 'This morning, about 8 hours ago.', 'Hydration status.'],
      ['Is she drinking anything?', 'A few sips.', 'Painful mouth sores.'],
      ['Any trouble breathing, jerky movements or unusual sleepiness?', 'No.', 'Rare neurologic or heart complications.'],
      ['Have other kids at daycare had spots?', 'Three in her class.', 'Outbreak.'],
      ['Is she drooling?', 'Yes, a lot.', 'Mouth pain.'],
    ],
  },
  exam: {
    text: 'The pediatrician examines Nayeli.',
    f: [['Mouth', 'Small ulcers on tongue and inside cheeks', 'abnormal'], ['Palms and soles', 'Small red spots and oval blisters', 'abnormal'], ['Buttocks', 'Red spots', 'abnormal'], ['Mucous membranes', 'Slightly dry', 'note'], ['Behavior', 'Tired but consolable', 'note']],
    junior: ['What’s the biggest risk for Nayeli right now?', [
      ['Getting dehydrated because drinking hurts', 'Right. Keep fluids going.', true],
      ['The spots scarring', 'They heal without scars.'],
      ['Spreading to her eyes', 'Not typical.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Hand, foot and mouth disease (enterovirus, often coxsackievirus) with mild dehydration from painful oral lesions', 'Correct.', true],
      ['Herpetic gingivostomatitis', 'Gum swelling and lip vesicles; no hand and foot lesions.'],
      ['Varicella', 'Widespread lesions in crops.'],
    ]],
  },
  model: {
    junior: {
      layers: [['virus', 'An enterovirus spreads at daycare', 'Hands, saliva and stool.'], ['mouth', 'It causes painful mouth sores', 'Hard to drink.'], ['skin', 'Spots on hands, feet and bottom', 'The virus shows in skin.'], ['dry', 'Less drinking means dehydration', 'The real risk.']],
      clues: [['daycare', 'Daycare outbreak', 'virus', 'Spread.'], ['ulcers', 'Mouth ulcers', 'mouth', 'Pain.'], ['palms', 'Spots on palms and soles', 'skin', 'Classic.'], ['drool', 'Drooling', 'mouth', 'Won’t swallow.'], ['pee', 'Peed 8 hours ago', 'dry', 'Dehydration.']],
      wrap: 'Nayeli caught an enterovirus at daycare. It caused painful mouth sores and spots on her hands, feet and bottom. Because drinking hurts, she’s getting dehydrated.',
    },
    senior: {
      layers: [['ev', 'Enterovirus (coxsackie A16, A6, EV-A71)', 'Fecal-oral and respiratory.'], ['entry', 'Oropharyngeal and gut replication', 'Viremia.'], ['exanthem', 'Oral enanthem and acral exanthem', 'Vesicles.'], ['rare', 'Rare complications', 'EV-A71: brainstem encephalitis, myocarditis; nail shedding later.']],
      clues: [['dist', 'Palms, soles, buttocks', 'exanthem', 'Classic.'], ['oral', 'Tongue and buccal ulcers', 'exanthem', 'Enanthem.'], ['neuro', 'No myoclonus or lethargy', 'rare', 'Reassuring.'], ['out', 'Daycare outbreak', 'ev', 'Spread.'], ['dehy', 'Dry membranes', 'entry', 'Fluid loss.']],
      wrap: 'Your model predicts recovery in 7 to 10 days with pain control and fluids; nails may shed weeks later, which is harmless.',
    },
  },
  ddx: {
    junior: { options: [
      ['hfmd', 'Hand, foot and mouth disease', 'leading', 'Spots on hands, feet and mouth, daycare outbreak.'],
      ['herpes', 'Herpes mouth infection', 'possible', 'Swollen gums, lip blisters.'],
      ['cpx', 'Chickenpox', 'possible', 'Spots all over, in crops.'],
    ] },
    senior: { options: [
      ['hfmd', 'Hand, foot and mouth disease', 'leading', 'Classic.'],
      ['hsv', 'Primary herpetic gingivostomatitis', 'possible', 'Gingivitis.'],
      ['herp', 'Herpangina', 'possible', 'Posterior pharynx only.'],
      ['kd', 'Kawasaki disease', 'possible', 'Red lips, extremity swelling.'],
      ['ev71', 'EV-A71 neurologic disease', 'cantmiss', 'Myoclonus, lethargy.'],
    ] },
  },
  labs: { r: [
    ['Testing', 'Usually not needed', '', '—', 'note'],
  ] },
  decision: {
    junior: ['What helps Nayeli feel better and stay safe?', [
      ['Pain medicine before drinking, cold drinks and popsicles, and watching how often she pees', 'Exactly. Comfort helps her drink.', true],
      ['Antibiotics', 'It’s a virus.'],
      ['Spicy or acidic drinks', 'They sting.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Scheduled acetaminophen or ibuprofen, cold fluids and soft foods, oral rehydration trial in clinic, return if no urine 8 to 12 hours or neurologic signs; hand hygiene; daycare return when fever-free and drooling controlled', 'Correct.', true],
      ['Viscous lidocaine for toddlers', 'Risk of toxicity; avoid.'],
      ['Acyclovir', 'Not effective for enterovirus.'],
    ]],
    wrap: 'After ibuprofen and a popsicle, Nayeli drinks in the clinic and pees within an hour. She recovers within a week.',
  },
  debrief: {
    science: 'Enteroviruses spread easily among young children. They multiply in the throat and gut, then cause sores in the mouth and spots on the hands and feet. Some strains rarely affect the brain or heart.',
    pearl: 'Mouth sores plus spots on palms, soles and buttocks in a young child: hand, foot and mouth disease. Focus on pain control and hydration.',
    uncertainty: 'A vaccine against EV-A71 exists in some countries; its role elsewhere is still being considered.',
    human: 'Nayeli’s mother worried about missing work. The team gave her a note explaining when Nayeli can return to daycare.',
    closing: 'Sometimes the treatment is a popsicle and a plan.',
  },
  founder: 'Teaching point: enteroviruses, dehydration assessment. Pairs with Rumi, Esme and Benicio for the childhood rash conference.',
});
