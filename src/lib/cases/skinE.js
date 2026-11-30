import { makeCase } from './kit';

// Eye, ear, nose and throat cases, part E. Values are illustrative teaching values.

const EENT = 'Eyes, Ears, Nose & Throat';

export const CONJUNCTIVITIS = makeCase({
  code: 'CASE-314', slug: 'conjunctivitis', room: 'newborn-nursery', emergency: true,
  title: 'Pus Pouring From a Newborn’s Eyes', summary: 'Four-day-old Nkechi has swollen eyelids and thick yellow pus pouring from both eyes. Her mother had no prenatal care. Some eye infections in newborns can blind within days.',
  specialty: 'Neonatology and Ophthalmology', system: 'Newborn', minutes: [15, 20],
  patient: { name: 'Baby Nkechi Obi', age: '4 days', concern: 'Swollen eyelids and heavy pus from both eyes', interests: [] },
  art: 'a 4-day-old Nigerian American baby girl in a newborn nursery with very swollen eyelids and yellow discharge, a nurse gently irrigating her eyes with saline, an ophthalmologist examining, IV antibiotics being prepared',
  opening: {
    scene: 'Nkechi was born at home without prenatal care and did not receive eye ointment at birth. On day 3, her eyelids swelled. Now thick yellow pus pours from both eyes and returns minutes after wiping.',
    dialogue: 'As soon as I wipe it, it fills up again.',
    narrator: 'Heavy pus from both eyes in the first days of life is gonorrhea until proven otherwise, and it can damage the cornea quickly.',
    narratorRole: 'Pediatric ophthalmologist',
    speaker: 'Nkechi’s mother',
  },
  history: {
    min: 3, speaker: 'Nkechi’s mother',
    q: [
      ['When did it start?', 'Day 3.', 'Gonococcal timing 2 to 5 days.'],
      ['Did she get eye ointment at birth?', 'No, home birth.', 'Missed prophylaxis.'],
      ['Did you have prenatal STI testing?', 'No prenatal care.', 'Untested.'],
      ['Any fever or poor feeding?', 'She’s feeding okay.', 'Watch for disseminated infection.'],
      ['Any discharge or burning for you?', 'Some discharge.', 'Maternal infection.'],
    ],
  },
  exam: {
    text: 'The ophthalmologist examines Nkechi.',
    f: [['Eyelids', 'Tense swelling both eyes', 'abnormal'], ['Discharge', 'Copious thick pus, reaccumulates quickly', 'abnormal'], ['Cornea', 'Hazy area on right', 'abnormal'], ['Temperature', '37.4 °C', 'normal'], ['Joints and scalp', 'Normal', 'normal']],
    junior: ['Why is this an emergency?', [
      ['Some bacteria can eat through the clear front of the eye in days and cause blindness', 'Right.', true],
      ['All newborn eye goo is an emergency', 'Most is a blocked tear duct.'],
      ['It’s contagious only', 'More than that.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Gonococcal ophthalmia neonatorum with early corneal involvement; IV/IM ceftriaxone, eye irrigation, test for chlamydia and disseminated infection, treat mother and partner', 'Correct.', true],
      ['Chlamydial conjunctivitis', 'Later (5 to 14 days), less purulent.'],
      ['Chemical conjunctivitis', 'First 24 hours after ointment.'],
    ]],
  },
  model: {
    junior: {
      layers: [['birth', 'Bacteria in the birth canal reached her eyes', 'At delivery.'], ['nopro', 'No eye ointment to prevent infection', 'Home birth.'], ['pus', 'Bacteria cause massive pus', 'Gonorrhea.'], ['cornea', 'They can damage the cornea fast', 'Vision risk.']],
      clues: [['day3', 'Started on day 3', 'pus', 'Timing.'], ['nooint', 'No eye ointment', 'nopro', 'Missed.'], ['refill', 'Pus refills quickly', 'pus', 'Hyperpurulent.'], ['haze', 'Cloudy cornea', 'cornea', 'Damage.'], ['gram', 'Gram-negative diplococci', 'birth', 'Gonorrhea.']],
      wrap: 'Bacteria from the birth canal reached Nkechi’s eyes at delivery, and she didn’t get preventive eye ointment. Gonorrhea causes massive pus and can damage her cornea fast.',
    },
    senior: {
      layers: [['ng', 'Neisseria gonorrhoeae', 'Penetrates intact epithelium.'], ['timing', 'Timing by organism', 'Chemical day 1, gonococcal 2 to 5, chlamydial 5 to 14.'], ['cornea', 'Corneal ulceration and perforation', 'Rapid.'], ['dissem', 'Disseminated infection risk', 'Sepsis, arthritis, meningitis.']],
      clues: [['gs', 'Gram stain: gram-negative intracellular diplococci', 'ng', 'Diagnosis.'], ['naat', 'NAAT positive for gonorrhea', 'ng', 'Confirms.'], ['ct', 'Chlamydia negative', 'timing', 'Coinfection excluded.'], ['cl', 'Corneal haze', 'cornea', 'Urgent.'], ['bc', 'Blood culture negative', 'dissem', 'No spread.']],
      wrap: 'Your model predicts recovery with a single dose of ceftriaxone (or cefotaxime if hyperbilirubinemic), frequent saline irrigation and close corneal monitoring.',
    },
  },
  ddx: {
    junior: { options: [
      ['gc', 'Gonorrhea eye infection', 'leading', 'Day 3, heavy pus, no ointment.'],
      ['ct', 'Chlamydia eye infection', 'possible', 'Usually a bit later and milder.'],
      ['nld', 'Blocked tear duct', 'unlikely', 'Not this much pus or swelling.'],
    ] },
    senior: { options: [
      ['gon', 'Gonococcal ophthalmia neonatorum', 'leading', 'Classic.'],
      ['chl', 'Chlamydial conjunctivitis', 'possible', 'Coinfection possible.'],
      ['hsv', 'HSV keratoconjunctivitis', 'cantmiss', 'Vesicles, dendrites.'],
      ['bact', 'Other bacterial conjunctivitis', 'possible', 'Culture.'],
    ] },
  },
  labs: { r: [
    ['Eye discharge Gram stain', 'Gram-negative intracellular diplococci', '', '—', 'abnormal'],
    ['Gonorrhea NAAT (eye)', 'Positive', '', 'negative', 'abnormal'],
    ['Chlamydia NAAT (eye)', 'Negative', '', 'negative', 'normal'],
    ['Blood culture', 'No growth', '', 'no growth', 'normal'],
  ] },
  decision: {
    junior: ['What does Nkechi need?', [
      ['An antibiotic shot, frequent eye washing, eye checks, and treatment for her mother', 'Exactly.', true],
      ['Antibiotic drops only', 'Not enough.'],
      ['Wait and wipe', 'Vision at risk.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Admit, ceftriaxone single dose (cefotaxime if hyperbilirubinemic or on calcium), hourly saline irrigation, ophthalmology daily, evaluate for disseminated disease, test and treat mother and partner, test for chlamydia, HIV and syphilis', 'Correct.', true],
      ['Topical erythromycin alone', 'Inadequate for gonococcal disease.'],
      ['Treat baby only', 'Family needs treatment.'],
    ]],
    wrap: 'Nkechi’s eyes clear within days. Her cornea heals without scarring. Her mother is treated and connected with care.',
  },
  debrief: {
    science: 'Bacteria in the birth canal can infect a newborn’s eyes during delivery. Gonorrhea can penetrate the surface and rapidly damage the cornea. Eye ointment at birth prevents most cases.',
    pearl: 'Hyperpurulent conjunctivitis in days 2 to 5 of life: gonococcal until proven otherwise. Systemic ceftriaxone and treat the parents.',
    uncertainty: 'Some regions debate universal eye prophylaxis versus targeted screening in pregnancy.',
    human: 'Nkechi’s mother hadn’t been able to access care. The team supported her without judgment.',
    closing: 'Prevention at birth protects sight.',
  },
  founder: 'Teaching point: vertical transmission, prevention. Pairs with Elio (congenital syphilis) and Oona (NLD) for a newborn eye conference.',
});

export const PERITONSILLAR = makeCase({
  code: 'CASE-315', slug: 'peritonsillar', room: 'emergency-department', emergency: true,
  title: 'The Hot Potato Voice', summary: 'Sixteen-year-old Ingrid has severe sore throat on one side, can barely open her mouth, drools and talks like she has a hot potato in her mouth. Her uvula is pushed to the other side.',
  specialty: 'Pediatric Emergency Medicine and ENT', system: EENT, minutes: [15, 20],
  patient: { name: 'Ingrid Solberg', age: 16, concern: 'Severe one-sided sore throat, can’t open mouth', interests: ['Cross-country skiing', 'Choir'] },
  art: 'a 16-year-old Norwegian American teen girl in an emergency department holding a cup to catch drool, her jaw only slightly open, an ENT surgeon with a headlight examining her throat showing a swollen left tonsil area pushing the uvula aside',
  opening: {
    scene: 'Ingrid has had a sore throat for 5 days that got worse on the left side. Now she can barely open her mouth, can’t swallow her spit and her voice sounds muffled. She has a fever.',
    dialogue: 'I can’t swallow anything. Even water hurts.',
    narrator: 'A sore throat that becomes one-sided with trismus and a muffled voice suggests a pus pocket beside the tonsil.',
    narratorRole: 'ENT surgeon',
  },
  history: {
    min: 3,
    q: [
      ['How long have you had a sore throat?', 'Five days, worse now on one side.', 'Progression.'],
      ['Can you open your mouth fully?', 'Only a little.', 'Trismus.'],
      ['Can you swallow your saliva?', 'No, I’m drooling.', 'Severe odynophagia.'],
      ['Any trouble breathing?', 'No.', 'Airway okay.'],
      ['Did you get antibiotics?', 'Not yet.', 'Untreated tonsillitis.'],
    ],
  },
  exam: {
    text: 'The ENT surgeon examines Ingrid.',
    f: [['Mouth opening', 'Two fingers only', 'abnormal'], ['Left tonsil area', 'Bulging, red, soft', 'abnormal'], ['Uvula', 'Pushed to the right', 'abnormal'], ['Voice', 'Muffled', 'abnormal'], ['Breathing', 'Comfortable', 'normal']],
    junior: ['Why is her uvula pushed to the side?', [
      ['A pocket of pus beside the tonsil is pushing it over', 'Right.', true],
      ['She was born that way', 'No.'],
      ['From yelling', 'No.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Peritonsillar abscess: unilateral swelling, uvular deviation, trismus, hot potato voice; needle aspiration or incision and drainage plus antibiotics', 'Correct.', true],
      ['Peritonsillar cellulitis', 'No fluctuant collection; can coexist.'],
      ['Retropharyngeal abscess', 'Younger, neck stiffness, posterior swelling.'],
    ]],
  },
  model: {
    junior: {
      layers: [['tonsil', 'Tonsil infection', 'Bacteria.'], ['spread', 'Infection spread beside the tonsil', 'Peritonsillar space.'], ['pus', 'A pus pocket formed', 'Abscess.'], ['push', 'It pushes the uvula and tightens jaw muscles', 'Trismus.']],
      clues: [['sore', 'Sore throat worse on one side', 'spread', 'Progression.'], ['uvula', 'Uvula pushed over', 'push', 'Mass effect.'], ['jaw', 'Can’t open mouth', 'push', 'Trismus.'], ['voice', 'Hot potato voice', 'pus', 'Swelling.'], ['drool', 'Drooling', 'pus', 'Painful swallowing.']],
      wrap: 'Ingrid’s tonsil infection spread to the space beside it and formed a pus pocket. It pushes her uvula aside and irritates her jaw muscles, so she can barely open her mouth.',
    },
    senior: {
      layers: [['flora', 'Polymicrobial (GAS, anaerobes, Fusobacterium)', 'Mixed.'], ['space', 'Peritonsillar space', 'Between capsule and constrictor.'], ['drain', 'Drainage is key', 'Aspiration or I&D.'], ['comp', 'Complications', 'Airway, spread to neck, Lemierre.']],
      clues: [['us', 'Intraoral ultrasound: fluid collection', 'space', 'Confirms.'], ['asp', 'Aspiration yields pus', 'drain', 'Treatment.'], ['cult', 'Mixed flora', 'flora', 'Organisms.'], ['trismus', 'Trismus', 'space', 'Pterygoid irritation.'], ['air', 'No stridor', 'comp', 'Airway safe.']],
      wrap: 'Your model predicts rapid relief with drainage, antibiotics covering strep and anaerobes (ampicillin-sulbactam or clindamycin) and a short steroid course for swelling.',
    },
  },
  ddx: {
    junior: { options: [
      ['pta', 'Pus pocket beside the tonsil', 'leading', 'One side, can’t open mouth, uvula pushed.'],
      ['strep', 'Strep throat', 'possible', 'Both sides usually, no uvula shift.'],
      ['mono', 'Mono', 'possible', 'Both tonsils, fatigue.'],
    ] },
    senior: { options: [
      ['pta', 'Peritonsillar abscess', 'leading', 'Classic.'],
      ['ptc', 'Peritonsillar cellulitis', 'possible', 'No pus.'],
      ['rpa', 'Retropharyngeal abscess', 'cantmiss', 'Neck stiffness.'],
      ['epig', 'Epiglottitis', 'cantmiss', 'Stridor, tripod.'],
      ['lemierre', 'Lemierre syndrome', 'possible', 'Septic emboli, jugular thrombosis.'],
    ] },
  },
  labs: { r: [
    ['Intraoral ultrasound', 'Fluid collection beside left tonsil', '', '—', 'abnormal'],
    ['Aspirate culture', 'Group A strep and anaerobes', '', '—', 'abnormal'],
    ['Monospot', 'Negative', '', 'negative', 'normal'],
  ] },
  decision: {
    junior: ['What helps Ingrid?', [
      ['Draining the pus with a needle or small cut, antibiotics and pain medicine', 'Exactly. Relief is quick.', true],
      ['Antibiotics alone and wait', 'Abscess usually needs drainage.'],
      ['Gargle salt water only', 'Not enough.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Needle aspiration or incision and drainage, IV then oral ampicillin-sulbactam or clindamycin, single dose dexamethasone, analgesia and fluids; consider tonsillectomy for recurrent abscess', 'Correct.', true],
      ['Immediate tonsillectomy for all first episodes', 'Not routinely.'],
      ['Oral penicillin only', 'Misses anaerobes and drainage.'],
    ]],
    wrap: 'After needle drainage, Ingrid can open her mouth and swallow within hours. She’s singing in choir two weeks later.',
  },
  debrief: {
    science: 'Bacteria from tonsillitis can spread into the space beside the tonsil and form a pus pocket. Swelling pushes the uvula away and irritates jaw muscles, causing trismus.',
    pearl: 'One-sided severe sore throat with trismus, uvula deviation and hot potato voice: peritonsillar abscess. Drain it.',
    uncertainty: 'Needle aspiration versus incision and drainage are both effective; preferences vary.',
    human: 'Ingrid was scared of the needle. Numbing spray and a clear explanation helped.',
    closing: 'Pus needs a way out.',
  },
  founder: 'Teaching point: neck spaces anatomy. Pairs with Pita (epiglottitis) and Callahan (mono).',
});

export const SINUSITIS = makeCase({
  code: 'CASE-316', slug: 'sinusitis', room: 'childrens-clinic',
  title: 'A Cold That Won’t Quit', summary: 'Seven-year-old Fabian has had a runny nose and daytime cough for 12 days without getting better. When is a cold actually a sinus infection?',
  specialty: 'General Pediatrics', system: EENT, minutes: [10, 15],
  patient: { name: 'Fabian Weiss', age: 7, concern: 'Runny nose and cough for 12 days', interests: ['Legos', 'Ninja class'] },
  art: 'a 7-year-old white boy with a stuffy nose holding a tissue box in a children’s clinic, a pediatrician looking in his nose with an otoscope, a calendar showing day 12 circled',
  opening: {
    scene: 'Fabian has had a runny, thick nose and a daytime cough for 12 days. He isn’t getting better. He’s otherwise playing. No fever now. His mom asks whether he needs antibiotics.',
    dialogue: 'It just won’t go away. Doesn’t he need antibiotics?',
    narrator: 'Most colds last 7 to 10 days. Persistence, worsening or severe symptoms suggest a bacterial sinus infection.',
    narratorRole: 'Pediatrician',
    speaker: 'Fabian’s mother',
  },
  history: {
    min: 3, speaker: 'Fabian’s mother',
    q: [
      ['How many days?', '12, without improving.', 'Persistent pattern (over 10 days).'],
      ['Did it get better then worse?', 'No, steady.', 'Not double-worsening.'],
      ['Any high fever with thick discharge?', 'Not high.', 'Not severe onset.'],
      ['Any eye swelling or severe headache?', 'No.', 'No complications.'],
      ['Any allergies or asthma?', 'Mild allergies.', 'Contributing factor.'],
    ],
  },
  exam: {
    text: 'The pediatrician examines Fabian.',
    f: [['Nose', 'Thick discharge, swollen lining', 'abnormal'], ['Throat', 'Postnasal drip', 'note'], ['Face', 'No swelling', 'normal'], ['Eyes', 'Normal', 'normal'], ['Temperature', '37.2 °C', 'normal']],
    junior: ['Which pattern suggests a bacterial sinus infection?', [
      ['Symptoms lasting over 10 days without improving, getting worse after improving, or severe high fever with thick discharge', 'Right.', true],
      ['Green snot alone', 'Color isn’t enough.'],
      ['Any runny nose', 'Most are viral.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Acute bacterial sinusitis (persistent pattern over 10 days); imaging not needed; antibiotic or observation is acceptable', 'Correct.', true],
      ['Viral URI', 'Duration over 10 days without improvement.'],
      ['Foreign body', 'Usually unilateral foul discharge.'],
    ]],
  },
  model: {
    junior: {
      layers: [['cold', 'A cold virus swelled the nose lining', 'Viral.'], ['blocked', 'Sinus openings got blocked', 'Mucus trapped.'], ['bacteria', 'Bacteria grew in trapped mucus', 'Infection.'], ['persist', 'Symptoms last beyond 10 days', 'Pattern.']],
      clues: [['twelve', '12 days', 'persist', 'Too long for a cold.'], ['thick', 'Thick discharge', 'bacteria', 'Trapped mucus.'], ['cough', 'Daytime cough', 'blocked', 'Drip.'], ['allergy', 'Allergies', 'blocked', 'Adds swelling.'], ['noeye', 'No eye swelling', 'bacteria', 'No complications.']],
      wrap: 'A cold swelled Fabian’s nose lining and blocked his sinus openings. Bacteria grew in the trapped mucus, so his symptoms lasted more than 10 days.',
    },
    senior: {
      layers: [['ostia', 'Ostial obstruction', 'Mucociliary dysfunction.'], ['organisms', 'S. pneumoniae, H. influenzae, M. catarrhalis', 'Bacteria.'], ['criteria', 'Clinical diagnosis', 'Persistent, worsening, severe.'], ['comp', 'Complications', 'Orbital, intracranial.']],
      clues: [['dur', 'Over 10 days', 'criteria', 'Persistent.'], ['noimg', 'No imaging needed', 'criteria', 'Clinical.'], ['noorb', 'No orbital signs', 'comp', 'Uncomplicated.'], ['allergic', 'Allergic rhinitis', 'ostia', 'Risk.'], ['age', 'Age 7', 'organisms', 'Typical.']],
      wrap: 'Your model predicts improvement within 72 hours of amoxicillin (or with observation for some families), with saline rinses for comfort.',
    },
  },
  ddx: {
    junior: { options: [
      ['sinus', 'Bacterial sinus infection', 'leading', 'Over 10 days without improvement.'],
      ['cold', 'Long cold', 'possible', 'Usually better by day 10.'],
      ['allergy', 'Allergies', 'possible', 'Itchy, sneezing.'],
    ] },
    senior: { options: [
      ['abrs', 'Acute bacterial rhinosinusitis', 'leading', 'Classic.'],
      ['uri', 'Prolonged viral URI', 'possible', 'Improving.'],
      ['ar', 'Allergic rhinitis', 'possible', 'Itch, seasonal.'],
      ['fb', 'Nasal foreign body', 'possible', 'Unilateral.'],
      ['adenoid', 'Adenoiditis', 'possible', 'Overlaps.'],
    ] },
  },
  labs: { r: [
    ['Imaging', 'Not needed', '', '—', 'note'],
  ] },
  decision: {
    junior: ['What helps Fabian?', [
      ['Either an antibiotic or a few more days of watching, plus saltwater nose rinses', 'Exactly. Both are reasonable.', true],
      ['A CT scan', 'Not needed.'],
      ['Cough syrup', 'Not helpful for kids.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Amoxicillin (high-dose if risk of resistance) or additional observation for 3 days for persistent symptoms; saline irrigation; reassess if worsening; avoid decongestants and antihistamines', 'Correct.', true],
      ['CT sinuses', 'Not for uncomplicated sinusitis.'],
      ['Broad-spectrum first-line', 'Amoxicillin is first-line.'],
    ]],
    wrap: 'Fabian starts amoxicillin and improves within two days.',
  },
  debrief: {
    science: 'Colds swell the lining of the nose and block sinus openings. Trapped mucus can become infected by bacteria. Most colds improve by 10 days; bacterial sinusitis doesn’t.',
    pearl: 'Bacterial sinusitis: over 10 days without improvement, worsening after improvement, or severe onset (high fever and purulent discharge for 3 days). Don’t image uncomplicated cases.',
    uncertainty: 'Many children improve without antibiotics; shared decisions are reasonable.',
    human: 'Fabian’s mom wanted to do the right thing. Explaining the pattern helped her understand when antibiotics help.',
    closing: 'Time is a diagnostic tool.',
  },
  founder: 'Teaching point: antibiotic stewardship (Junior Unit 5 superbugs). Pairs with Jalen (otitis, CASE-065) and Jamison (orbital cellulitis).',
});

export const MASTOIDITIS = makeCase({
  code: 'CASE-317', slug: 'mastoiditis', room: 'emergency-department', emergency: true,
  title: 'The Ear Sticking Out', summary: 'Two-year-old Henrik had an ear infection last week. Now the bone behind his right ear is red, swollen and tender, and his ear sticks out.',
  specialty: 'Pediatric Emergency Medicine and ENT', system: EENT, minutes: [15, 20],
  patient: { name: 'Henrik Dahl', age: 2, concern: 'Swelling behind the ear, ear sticking out', interests: ['Tractors', 'Bubbles'] },
  art: 'a 2-year-old Danish American toddler on his mother’s lap in an emergency department with red swelling behind his right ear pushing it forward and out, an ENT surgeon examining, a CT image on screen',
  opening: {
    scene: 'Henrik had a right ear infection a week ago and took two days of antibiotics before the family stopped. Now he has a fever, and the area behind his right ear is red, swollen and tender, pushing his ear forward.',
    dialogue: 'His ear sticks out like a handle.',
    narrator: 'Infection from the middle ear can spread into the bone behind it.',
    narratorRole: 'ENT surgeon',
    speaker: 'Henrik’s mother',
  },
  history: {
    min: 3, speaker: 'Henrik’s mother',
    q: [
      ['Did he have an ear infection?', 'Last week.', 'Source.'],
      ['Did he finish antibiotics?', 'Only two days.', 'Incomplete treatment.'],
      ['Any headache, vomiting or stiff neck?', 'Some vomiting.', 'Watch for intracranial spread.'],
      ['Any drooping face?', 'No.', 'Facial nerve.'],
      ['Any balance problems?', 'He’s unsteady.', 'Inner ear or intracranial.'],
    ],
  },
  exam: {
    text: 'The ENT surgeon examines Henrik.',
    f: [['Behind right ear', 'Red, swollen, tender, fluctuant', 'abnormal'], ['Right ear position', 'Pushed forward and out', 'abnormal'], ['Eardrum', 'Bulging, red', 'abnormal'], ['Face', 'Symmetric', 'normal'], ['Temperature', '39.2 °C', 'high']],
    junior: ['Why is the ear pushed out?', [
      ['Swelling and pus in the bone behind it push it forward', 'Right.', true],
      ['He pulled on it', 'No.'],
      ['Normal shape', 'It changed.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Acute mastoiditis with subperiosteal abscess complicating otitis media; CT and evaluate for intracranial complications', 'Correct.', true],
      ['Otitis externa', 'Canal involvement, no mastoid swelling.'],
      ['Postauricular lymphadenitis', 'Ear not displaced; normal eardrum.'],
    ]],
  },
  model: {
    junior: {
      layers: [['middle', 'Middle ear infection', 'Behind eardrum.'], ['connect', 'Middle ear connects to air cells in the mastoid bone', 'Behind the ear.'], ['spread', 'Infection spread into the bone', 'Mastoiditis.'], ['abscess', 'Pus pushes the ear out', 'Abscess.']],
      clues: [['otitis', 'Ear infection last week', 'middle', 'Source.'], ['stopped', 'Stopped antibiotics early', 'spread', 'Incomplete.'], ['swelling', 'Swelling behind ear', 'spread', 'Mastoid.'], ['out', 'Ear sticks out', 'abscess', 'Mass effect.'], ['ct', 'CT shows bone breakdown', 'spread', 'Confirms.']],
      wrap: 'Henrik’s middle ear infection spread into the air cells of the bone behind his ear. Pus collected and pushes his ear forward.',
    },
    senior: {
      layers: [['aom', 'Acute otitis media', 'S. pneumoniae common.'], ['coalescent', 'Coalescent mastoiditis', 'Bony septa erode.'], ['spa', 'Subperiosteal abscess', 'Postauricular.'], ['ic', 'Intracranial complications', 'Sigmoid sinus thrombosis, epidural abscess, meningitis.']],
      clues: [['ctl', 'Coalescent mastoiditis with subperiosteal abscess', 'spa', 'Imaging.'], ['venous', 'No sigmoid sinus thrombosis', 'ic', 'Checked.'], ['wbc', 'WBC 21', 'aom', 'Inflammation.'], ['cult', 'S. pneumoniae', 'aom', 'Organism.'], ['ataxia', 'Unsteadiness', 'ic', 'Monitor.']],
      wrap: 'Your model predicts recovery with IV antibiotics, ear tube placement and abscess drainage; mastoidectomy if not improving or complications.',
    },
  },
  ddx: {
    junior: { options: [
      ['mast', 'Infection in the bone behind the ear', 'leading', 'Recent ear infection, ear pushed out.'],
      ['node', 'Swollen lymph node', 'possible', 'Ear not pushed out.'],
      ['bite', 'Bug bite', 'unlikely', 'Fever and ear infection.'],
    ] },
    senior: { options: [
      ['am', 'Acute mastoiditis with SPA', 'leading', 'Classic.'],
      ['ln', 'Postauricular lymphadenitis', 'possible', 'Normal TM.'],
      ['oe', 'Otitis externa', 'possible', 'Canal.'],
      ['lch', 'LCH of temporal bone', 'possible', 'Chronic, lytic.'],
      ['sst', 'Sigmoid sinus thrombosis', 'cantmiss', 'Headache, papilledema.'],
    ] },
  },
  labs: { r: [
    ['CT temporal bone with contrast', 'Coalescent mastoiditis with abscess behind the ear; no venous thrombosis', '', '—', 'abnormal'],
    ['White cells', '21', '× 10³/µL', '6–17', 'high'],
    ['CRP', '11', 'mg/dL', '<1', 'high'],
    ['Abscess culture', 'Streptococcus pneumoniae', '', '—', 'abnormal'],
  ] },
  decision: {
    junior: ['What does Henrik need?', [
      ['IV antibiotics, ear tubes and draining the pus', 'Exactly.', true],
      ['Ear drops', 'Not enough.'],
      ['Oral antibiotics at home', 'Needs IV and drainage.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Admit, IV ceftriaxone (± vancomycin), myringotomy with tube, drainage of subperiosteal abscess, culture-directed therapy, monitor for intracranial complications; mastoidectomy if failing', 'Correct.', true],
      ['Observation', 'Dangerous.'],
      ['Steroids alone', 'Not appropriate.'],
    ]],
    wrap: 'Henrik has an ear tube and abscess drainage. He improves on IV antibiotics and goes home on oral amoxicillin after 4 days.',
  },
  debrief: {
    science: 'The middle ear connects to honeycomb-like air cells in the mastoid bone. Infection can spread into these cells, break down bone and form pus that pushes the ear outward.',
    pearl: 'Swelling and redness behind the ear with the ear pushed forward after otitis media: mastoiditis. Image and treat urgently; watch for intracranial spread.',
    uncertainty: 'Whether surgery can be avoided in some cases is debated.',
    human: 'Henrik’s family stopped antibiotics because he seemed better. The team explained why finishing matters.',
    closing: 'Infections follow connections.',
  },
  founder: 'Teaching point: ear anatomy, antibiotic adherence. Pairs with Jalen (otitis) and Fabian (sinusitis).',
});

export const EPISTAXIS = makeCase({
  code: 'CASE-318', slug: 'epistaxis', room: 'childrens-clinic',
  title: 'Nosebleeds Every Week', summary: 'Nine-year-old Corwin gets nosebleeds every week, especially in winter. They stop in 5 minutes with pressure. He picks his nose and his room is dry.',
  specialty: 'General Pediatrics', system: EENT, minutes: [10, 15],
  patient: { name: 'Corwin Ashby', age: 9, concern: 'Frequent nosebleeds', interests: ['Video games', 'Hockey'] },
  art: 'a 9-year-old white boy in a children’s clinic pinching the soft part of his nose and leaning forward, a humidifier and petroleum jelly on the table, a pediatrician demonstrating the correct technique',
  opening: {
    scene: 'Corwin has nosebleeds once or twice a week this winter, usually at night or after picking his nose. They stop in about 5 minutes with pressure. He has no other bleeding. His bedroom has forced-air heating.',
    dialogue: 'His pillow is bloody some mornings.',
    narrator: 'Most children’s nosebleeds come from fragile vessels in the front of the nose, worsened by dry air and picking.',
    narratorRole: 'Pediatrician',
    speaker: 'Corwin’s mother',
  },
  history: {
    min: 3, speaker: 'Corwin’s mother',
    q: [
      ['How long do they last?', 'About 5 minutes with pressure.', 'Short.'],
      ['Any bleeding from gums, easy bruising or heavy bleeding after cuts?', 'No.', 'Screen for bleeding disorder.'],
      ['Family history of bleeding?', 'No.', 'Reassuring.'],
      ['Does he pick his nose?', 'Yes.', 'Trauma.'],
      ['Is it always the same side?', 'Mostly the right.', 'Local source.'],
    ],
  },
  exam: {
    text: 'The pediatrician examines Corwin.',
    f: [['Front of right septum', 'Dry, crusted, visible vessels', 'abnormal'], ['Back of nose', 'No mass', 'normal'], ['Skin', 'No bruises or petechiae', 'normal'], ['Blood pressure', 'Normal', 'normal']],
    junior: ['What’s the right way to stop a nosebleed?', [
      ['Lean forward and pinch the soft part of the nose for 10 minutes without letting go', 'Right.', true],
      ['Tilt head back', 'Blood goes down the throat.'],
      ['Stuff tissue high in the nose', 'Not effective.'],
    ]],
    senior: ['How do you interpret this?', [
      ['Recurrent anterior epistaxis from Kiesselbach plexus, aggravated by dry air and digital trauma; no red flags for bleeding disorder', 'Correct.', true],
      ['Von Willebrand disease', 'Consider if prolonged bleeding or other symptoms.'],
      ['Juvenile nasopharyngeal angiofibroma', 'Adolescent boys with posterior bleeds and obstruction.'],
    ]],
  },
  model: {
    junior: {
      layers: [['vessels', 'Tiny vessels sit at the front of the nose', 'Kiesselbach area.'], ['dry', 'Dry winter air cracks the lining', 'Fragile.'], ['pick', 'Picking breaks the vessels', 'Trauma.'], ['bleed', 'They bleed easily', 'Nosebleeds.']],
      clues: [['winter', 'Worse in winter', 'dry', 'Dry air.'], ['picking', 'Nose picking', 'pick', 'Trauma.'], ['crust', 'Crusted front septum', 'vessels', 'Source.'], ['short', 'Stops in 5 minutes', 'bleed', 'Not severe.'], ['nobruise', 'No bruising', 'bleed', 'Not a clotting problem.']],
      wrap: 'Tiny vessels sit at the front of Corwin’s nose. Dry winter air cracks the lining and picking breaks the vessels, so they bleed easily.',
    },
    senior: {
      layers: [['kp', 'Kiesselbach plexus', 'Anterior septum.'], ['mucosa', 'Mucosal drying and trauma', 'Common triggers.'], ['redflags', 'Red flags', 'Prolonged bleeding, other bleeding sites, family history, unilateral obstruction.'], ['tx', 'Local care', 'Humidity, emollient, cautery if needed.']],
      clues: [['ant', 'Anterior source', 'kp', 'Typical.'], ['dryl', 'Dry heated room', 'mucosa', 'Trigger.'], ['dig', 'Digital trauma', 'mucosa', 'Trigger.'], ['noflags', 'No red flags', 'redflags', 'No labs needed.'], ['crusts', 'Crusts', 'tx', 'Emollient.']],
      wrap: 'Your model predicts fewer nosebleeds with humidification, petroleum jelly, nail trimming and correct first aid; silver nitrate cautery if persistent.',
    },
  },
  ddx: {
    junior: { options: [
      ['anterior', 'Front-of-nose nosebleeds from dry air and picking', 'leading', 'Winter, picking, short bleeds.'],
      ['bleeding', 'Bleeding disorder', 'possible', 'Would have other bleeding.'],
      ['growth', 'A growth in the nose', 'unlikely', 'Exam is normal.'],
    ] },
    senior: { options: [
      ['ae', 'Anterior epistaxis', 'leading', 'Classic.'],
      ['vwd', 'Von Willebrand disease', 'possible', 'Prolonged, family history.'],
      ['jna', 'Juvenile angiofibroma', 'unlikely', 'Posterior, obstruction.'],
      ['hht', 'Hereditary hemorrhagic telangiectasia', 'possible', 'Telangiectasias, family history.'],
    ] },
  },
  labs: { r: [
    ['Testing', 'Not needed without red flags', '', '—', 'note'],
  ] },
  decision: {
    junior: ['What helps Corwin?', [
      ['A humidifier, petroleum jelly in the nose, trimmed nails, and the lean-forward pinch', 'Exactly.', true],
      ['Head back', 'Not correct.'],
      ['Ignore it', 'Simple steps help.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Education on first aid, bedroom humidifier, nasal saline and petroleum jelly or antibiotic ointment twice daily, discourage picking; ENT cautery if persistent; labs if red flags develop', 'Correct.', true],
      ['Coagulation workup for all', 'Not needed without red flags.'],
      ['Nasal packing routinely', 'Not for minor bleeds.'],
    ]],
    wrap: 'With a humidifier and nightly petroleum jelly, Corwin’s nosebleeds drop to once a month.',
  },
  debrief: {
    science: 'A cluster of tiny vessels at the front of the nose (Kiesselbach plexus) is easily injured. Dry air and picking crack the lining, causing bleeding.',
    pearl: 'Most childhood nosebleeds are anterior. Lean forward and pinch for 10 minutes. Look for red flags of bleeding disorders before ordering tests.',
    uncertainty: 'Whether cautery or ointment is better for recurrent bleeds is debated.',
    human: 'Corwin was embarrassed by bloody pillows. Simple tips gave him control.',
    closing: 'Simple causes often have simple fixes.',
  },
  founder: 'Teaching point: first aid, bleeding disorder red flags. Pairs with Tamsin (VWD).',
});

export const OSA = makeCase({
  code: 'CASE-319', slug: 'osa', room: 'childrens-clinic',
  title: 'Snoring and Trouble in School', summary: 'Five-year-old Teddy snores loudly every night with pauses and gasps. He’s hyperactive and struggling in kindergarten. His tonsils nearly touch.',
  specialty: 'General Pediatrics and ENT', system: 'Lungs & Breathing', minutes: [15, 20],
  patient: { name: 'Teddy Lindholm', age: 5, concern: 'Loud snoring with pauses and behavior problems', interests: ['Trucks', 'Building forts'] },
  art: 'a 5-year-old white boy in a children’s clinic with his mouth open showing very large tonsils, a phone video of him snoring on his mother’s phone, a sleep study report on the desk, a pediatrician pointing to a drawing of a narrowed airway',
  opening: {
    scene: 'Teddy snores loudly every night, with pauses followed by gasps. He sleeps restlessly, sweats and sometimes wets the bed. His teacher reports he’s hyperactive and can’t focus. His tonsils look enormous.',
    dialogue: 'He sounds like he stops breathing, then gasps.',
    narrator: 'Large tonsils and adenoids can block breathing during sleep, and poor sleep can look like attention problems by day.',
    narratorRole: 'Pediatrician',
    speaker: 'Teddy’s mother',
  },
  history: {
    min: 3, speaker: 'Teddy’s mother',
    q: [
      ['How often does he snore?', 'Every night.', 'Habitual.'],
      ['Any pauses or gasps?', 'Yes, I’ve recorded them.', 'Witnessed apneas.'],
      ['How is daytime behavior?', 'Hyperactive, can’t focus.', 'Neurobehavioral effects.'],
      ['Does he breathe through his mouth?', 'Always.', 'Adenoid hypertrophy.'],
      ['Any bedwetting?', 'Sometimes, after being dry.', 'Secondary enuresis.'],
    ],
  },
  exam: {
    text: 'The pediatrician examines Teddy.',
    f: [['Tonsils', 'Very large, nearly touching', 'abnormal'], ['Breathing', 'Mouth-breathing', 'abnormal'], ['Voice', 'Nasal', 'note'], ['Growth', 'Normal', 'normal'], ['Heart', 'Normal', 'normal']],
    junior: ['How can poor sleep cause behavior problems?', [
      ['Tired brains have trouble focusing and controlling behavior; in kids, that can look like hyperactivity', 'Right.', true],
      ['It can’t', 'It can.'],
      ['He’s just naughty', 'No.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Pediatric obstructive sleep apnea from adenotonsillar hypertrophy with neurobehavioral symptoms; polysomnography confirms severity', 'Correct.', true],
      ['ADHD alone', 'Treat sleep first; symptoms may resolve.'],
      ['Primary snoring', 'Apneas and daytime symptoms point to OSA.'],
    ]],
  },
  model: {
    junior: {
      layers: [['tonsils', 'Big tonsils and adenoids narrow his airway', 'Throat.'], ['sleep', 'During sleep, muscles relax', 'Airway closes more.'], ['pause', 'Breathing pauses, then he gasps', 'Apnea.'], ['day', 'Poor sleep leads to hyperactivity', 'Daytime effects.']],
      clues: [['snore', 'Loud snoring', 'tonsils', 'Narrow airway.'], ['gasps', 'Pauses and gasps', 'pause', 'Apnea.'], ['mouth', 'Mouth breathing', 'tonsils', 'Adenoids.'], ['focus', 'Can’t focus', 'day', 'Sleep loss.'], ['psg', 'Sleep study shows many events', 'pause', 'Confirms.']],
      wrap: 'Teddy’s big tonsils and adenoids narrow his airway. When his muscles relax in sleep, it closes more and he stops breathing, then gasps. Poor sleep makes him hyperactive by day.',
    },
    senior: {
      layers: [['ath', 'Adenotonsillar hypertrophy', 'Peak age 2 to 6.'], ['collapse', 'Upper airway collapse in sleep', 'Reduced tone.'], ['frag', 'Sleep fragmentation and intermittent hypoxia', 'Arousals.'], ['effects', 'Consequences', 'Behavior, enuresis, growth, rarely pulmonary hypertension.']],
      clues: [['ahi', 'AHI 14', 'frag', 'Severe for children.'], ['nadir', 'O2 nadir 84%', 'frag', 'Hypoxia.'], ['tonsil', 'Grade 4 tonsils', 'ath', 'Large.'], ['behav', 'Hyperactivity', 'effects', 'Neurobehavioral.'], ['enur', 'Secondary enuresis', 'effects', 'Classic.']],
      wrap: 'Your model predicts marked improvement in sleep and behavior after adenotonsillectomy, with overnight monitoring post-op given severity.',
    },
  },
  ddx: {
    junior: { options: [
      ['osa', 'Blocked breathing during sleep (sleep apnea)', 'leading', 'Snoring with pauses, big tonsils.'],
      ['adhd', 'ADHD', 'possible', 'Fix sleep first.'],
      ['allergy', 'Allergies', 'possible', 'Can add nasal blockage.'],
    ] },
    senior: { options: [
      ['osa', 'Pediatric OSA', 'leading', 'Classic.'],
      ['adhd', 'ADHD', 'possible', 'Reassess after treatment.'],
      ['ps', 'Primary snoring', 'possible', 'Normal PSG.'],
      ['ar', 'Allergic rhinitis', 'possible', 'Adjunct treatment.'],
    ] },
  },
  labs: { r: [
    ['Polysomnography', 'AHI 14 events per hour, oxygen nadir 84%', '', 'AHI <1', 'abnormal'],
  ] },
  decision: {
    junior: ['What helps Teddy sleep and learn better?', [
      ['Surgery to remove his tonsils and adenoids', 'Exactly. Many kids sleep and focus better after.', true],
      ['ADHD medicine first', 'Fix sleep first.'],
      ['More sleep time only', 'The airway is blocked.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Adenotonsillectomy (first-line for OSA with hypertrophy), overnight observation given severity, follow-up sleep study if risk factors persist, reassess behavior after recovery; nasal steroids for mild cases', 'Correct.', true],
      ['CPAP first-line', 'Used if surgery not possible or persistent OSA.'],
      ['Stimulant medication', 'Doesn’t treat cause.'],
    ]],
    wrap: 'Teddy has his tonsils and adenoids removed. Two months later, he sleeps quietly, stopped wetting the bed and his teacher says he’s a different kid.',
  },
  debrief: {
    science: 'During sleep, throat muscles relax. Large tonsils and adenoids narrow the airway so it collapses, causing pauses and drops in oxygen. Broken sleep affects attention, behavior and growth.',
    pearl: 'Habitual snoring with pauses, gasps or daytime behavior problems: think OSA. Adenotonsillectomy is first-line in children.',
    uncertainty: 'Which mild cases benefit from surgery versus watchful waiting is debated.',
    human: 'Teddy’s mom recorded videos that helped the diagnosis. Parents’ observations matter.',
    closing: 'Some daytime problems start at night.',
  },
  founder: 'Teaching point: airway anatomy, sleep and behavior. Pairs with Lorcan (PWS) and Fitzgerald (enuresis).',
});
