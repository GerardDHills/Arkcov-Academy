import { makeCase } from './kit';

// Kidney and rheumatology cases, part C. Values are illustrative teaching values.

const KU = 'Kidneys & Urinary Tract';
const BJ = 'Bones, Joints & Sports';

export const IGA_NEPH = makeCase({
  code: 'CASE-243', slug: 'iga-neph', room: 'childrens-clinic', seniorOnly: true,
  title: 'Red Urine With Every Cold', summary: 'Every time sixteen-year-old Arlo gets a sore throat, his urine turns red within a day or two. Between colds it looks normal, but the lab still finds blood and some protein.',
  specialty: 'Pediatric Nephrology', system: KU, minutes: [15, 25],
  patient: { name: 'Arlo Bennett', age: 16, concern: 'Red urine with colds', interests: ['Rowing', 'Photography'] },
  art: 'a 16-year-old white teen boy in a rowing club hoodie in a children’s clinic, two urine cups side by side, one red and one yellow, a nephrologist reviewing a kidney biopsy image with IgA staining',
  opening: {
    scene: 'Arlo has had three episodes of red urine, each starting a day or two after a sore throat and clearing within a week. Between episodes, his urine dipstick still shows blood and a little protein. His blood pressure is borderline.',
    dialogue: 'It happens almost at the same time as my cold. Then it goes away.',
    narrator: 'Visible blood in the urine at the same time as an infection, not weeks later, suggests IgA deposits in the kidney.',
    narratorRole: 'Pediatric nephrologist',
  },
  history: {
    min: 3,
    q: [
      ['When does the red urine start compared to the sore throat?', 'Within a day or two.', 'Synpharyngitic hematuria.'],
      ['Any swelling?', 'No.', 'Not nephrotic.'],
      ['Any rash or joint pain?', 'No.', 'Not IgA vasculitis.'],
      ['Any family kidney disease?', 'No.', 'Less likely Alport.'],
      ['Any hearing problems?', 'No.', 'Helps exclude Alport.'],
    ],
  },
  exam: {
    text: 'The nephrologist examines Arlo.',
    f: [['Blood pressure', '134/84', 'high'], ['Swelling', 'None', 'normal'], ['Skin', 'No rash', 'normal'], ['Hearing', 'Normal', 'normal']],
    junior: ['How is the timing different from Dominic’s post-strep kidney disease?', [
      ['Arlo’s urine turns red during the cold, while post-strep disease starts 1 to 3 weeks after', 'Right. Timing is a clue.', true],
      ['They’re the same timing', 'They differ.'],
      ['Timing doesn’t matter', 'It does.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['IgA nephropathy with synpharyngitic gross hematuria, persistent microscopic hematuria, proteinuria and borderline hypertension', 'Correct. Confirm with biopsy.', true],
      ['PSGN', 'Latent period and low C3 expected.'],
      ['Alport syndrome', 'No hearing loss or family history.'],
    ]],
  },
  model: {
    junior: {
      layers: [['iga', 'His body makes a slightly different IgA', 'Antibody.'], ['clump', 'IgA clumps get stuck in kidney filters', 'Mesangium.'], ['cold', 'Colds make more IgA', 'Flare.'], ['leak', 'Filters leak blood and protein', 'Red urine.']],
      clues: [['timing', 'Red urine during colds', 'cold', 'More IgA.'], ['between', 'Blood even between colds', 'clump', 'Ongoing.'], ['protein', 'Some protein', 'leak', 'Filter damage.'], ['biopsy', 'IgA in filters on biopsy', 'clump', 'Confirms.'], ['c3', 'Normal C3', 'iga', 'Not complement-consuming.']],
      wrap: 'Arlo’s body makes a slightly different IgA that clumps in his kidney filters. Colds trigger more IgA, so his urine turns red during infections, and the filters leak blood and protein.',
    },
    senior: {
      layers: [['gd', 'Galactose-deficient IgA1', 'Autoantibodies form complexes.'], ['mesangial', 'Mesangial deposition', 'Proliferation.'], ['risk', 'Progression risk factors', 'Proteinuria, hypertension, reduced GFR.'], ['tx', 'Supportive and immunosuppressive options', 'RAAS blockade first.']],
      clues: [['bx', 'Mesangial IgA on immunofluorescence', 'mesangial', 'Diagnostic.'], ['upcr', 'UPCR 0.8 g/g', 'risk', 'Significant.'], ['bp', 'BP 134/84', 'risk', 'Elevated.'], ['c3n', 'Normal C3', 'gd', 'Pattern.'], ['egfr', 'Normal eGFR', 'risk', 'Preserved.']],
      wrap: 'Your model predicts that RAAS blockade and BP control will lower proteinuria; persistent proteinuria may need immunosuppression or newer targeted agents.',
    },
  },
  ddx: {
    junior: { options: [
      ['igan', 'IgA kidney disease', 'leading', 'Red urine at the same time as colds.'],
      ['psgn', 'Post-strep kidney disease', 'possible', 'Usually weeks after.'],
      ['alport', 'Alport syndrome', 'possible', 'Hearing and family history.'],
    ] },
    senior: { options: [
      ['igan', 'IgA nephropathy', 'leading', 'Classic.'],
      ['psgn', 'PSGN', 'unlikely', 'Timing, normal C3.'],
      ['alport', 'Alport syndrome', 'possible', 'Genetic testing if biopsy unclear.'],
      ['igav', 'IgA vasculitis nephritis', 'unlikely', 'No rash.'],
      ['lupus', 'Lupus nephritis', 'possible', 'ANA, complement.'],
    ] },
  },
  labs: { r: [
    ['Urinalysis (between flares)', 'Microscopic blood, 2+ protein', '', 'negative', 'abnormal'],
    ['Urine protein/creatinine', '0.8', 'g/g', '<0.2', 'high'],
    ['C3 and C4', 'Normal', '', 'normal', 'normal'],
    ['Creatinine', '0.9', 'mg/dL', '0.6–1.1', 'normal'],
    ['Kidney biopsy', 'Mesangial IgA deposits', '', '—', 'abnormal'],
  ] },
  decision: {
    junior: ['What helps protect Arlo’s kidneys?', [
      ['A blood pressure medicine that lowers protein in the urine, less salt and regular checks', 'Exactly.', true],
      ['Tonsil removal for everyone', 'Not standard everywhere.'],
      ['Nothing; it goes away', 'Protein means ongoing risk.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['ACE inhibitor or ARB titrated to proteinuria and BP, low-sodium diet, monitor UPCR and eGFR every 3 months, consider steroids or newer agents if proteinuria stays above about 1 g/day despite supportive care', 'Correct.', true],
      ['High-dose steroids immediately', 'Supportive care first.'],
      ['Discharge from follow-up', 'Long-term risk.'],
    ]],
    wrap: 'Arlo starts an ACE inhibitor and cuts salt. Six months later, his protein has halved and his blood pressure is normal.',
  },
  debrief: {
    science: 'In IgA nephropathy, some IgA molecules lack sugar groups and become targets for other antibodies. The resulting clumps lodge in the kidney filter’s central support (mesangium), causing bleeding and protein leakage.',
    pearl: 'Red urine during an upper respiratory infection, with normal complement: IgA nephropathy. Proteinuria and hypertension predict progression.',
    uncertainty: 'New treatments targeting complement and other pathways are being tested.',
    human: 'Arlo worried he’d have to quit rowing. Exercise is part of his health plan.',
    closing: 'Timing tells the story.',
  },
  founder: 'Teaching point: antibodies and complement. Pairs with Dominic (PSGN) and Caspian (Alport) for a hematuria conference.',
});

export const RTA1 = makeCase({
  code: 'CASE-244', slug: 'rta1', room: 'childrens-clinic',
  title: 'Not Growing, Acidic Blood', summary: 'Two-year-old Hamza is small, vomits often and his blood is acidic even though he isn’t sick. His urine is surprisingly alkaline. His kidneys can’t get rid of acid.',
  specialty: 'Pediatric Nephrology', system: KU, minutes: [20, 30],
  patient: { name: 'Hamza Qureshi', age: 2, concern: 'Poor growth, vomiting and acidic blood', interests: ['Toy cars', 'Water play'] },
  art: 'a small 2-year-old Pakistani American boy sitting on his mother’s lap in a children’s clinic, a growth chart showing his weight dropping below the curve, a kidney ultrasound image with bright calcium spots on the screen, a nephrologist explaining',
  opening: {
    scene: 'Hamza has fallen from the 25th to below the 3rd percentile for weight. He vomits a few times a week and is often constipated. Blood tests for a stomach bug showed low bicarbonate and low potassium, but he wasn’t sick.',
    dialogue: 'He eats, but he just doesn’t grow.',
    narrator: 'Chronic acidosis steals growth. When the urine stays alkaline despite acidic blood, the kidney’s acid pump is broken.',
    narratorRole: 'Pediatric nephrologist',
    speaker: 'Hamza’s mother',
  },
  history: {
    min: 3, speaker: 'Hamza’s mother',
    q: [
      ['When did growth slow?', 'Around 9 months.', 'Failure to thrive.'],
      ['Any diarrhea?', 'No, more constipation.', 'Not gut bicarbonate loss.'],
      ['Is he very thirsty or peeing a lot?', 'He drinks a lot.', 'Hypokalemia and nephrocalcinosis cause polyuria.'],
      ['Are you and his father related?', 'Yes, cousins.', 'Recessive forms.'],
      ['Any hearing problems?', 'He doesn’t respond to soft sounds.', 'Some distal RTA forms cause deafness.'],
    ],
  },
  exam: {
    text: 'The nephrologist examines Hamza.',
    f: [['Weight', 'Below 3rd percentile', 'low'], ['Height', '10th percentile', 'note'], ['Muscle tone', 'Mildly weak', 'abnormal'], ['Hydration', 'Mildly dry', 'note'], ['Legs', 'Slight bowing', 'note']],
    junior: ['Why would acidic blood slow growth?', [
      ['The body uses bone and energy to buffer acid instead of growing', 'Right.', true],
      ['Acid makes him eat less only', 'More than appetite.'],
      ['It doesn’t affect growth', 'It does.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Distal (type 1) renal tubular acidosis: normal anion gap acidosis, hypokalemia, urine pH over 5.5, positive urine anion gap, nephrocalcinosis', 'Correct.', true],
      ['Proximal (type 2) RTA', 'Urine can acidify when bicarbonate is low.'],
      ['Diarrhea-related acidosis', 'No diarrhea; negative urine anion gap would be expected.'],
    ]],
  },
  model: {
    junior: {
      layers: [['pump', 'Kidney cells have an acid pump', 'To put acid into urine.'], ['broken', 'Hamza’s pump is broken', 'Inherited.'], ['acid', 'Acid stays in his blood', 'Low bicarbonate.'], ['effects', 'Poor growth, low potassium, calcium in kidneys', 'Many effects.']],
      clues: [['hco3', 'Low bicarbonate', 'acid', 'Acidic blood.'], ['urineph', 'Urine pH 7', 'broken', 'Can’t make urine acidic.'], ['k', 'Low potassium', 'effects', 'Lost in urine.'], ['us', 'Calcium in kidneys', 'effects', 'Nephrocalcinosis.'], ['growth', 'Not growing', 'effects', 'Acid steals growth.']],
      wrap: 'Hamza’s kidney acid pump is broken, so acid stays in his blood instead of going into his urine. That causes low potassium, calcium deposits in his kidneys and poor growth.',
    },
    senior: {
      layers: [['ai', 'Alpha-intercalated cell H+-ATPase defect', 'ATP6V1B1/ATP6V0A4.'], ['nagma', 'Normal anion gap metabolic acidosis', 'Hyperchloremic.'], ['hypok', 'Hypokalemia', 'Renal K wasting.'], ['ca', 'Hypercalciuria, hypocitraturia', 'Nephrocalcinosis, stones, rickets.'], ['deaf', 'Sensorineural deafness in some genotypes', 'Shared pump.']],
      clues: [['ag', 'Anion gap normal', 'nagma', 'Type.'], ['uag', 'Positive urine anion gap', 'ai', 'Low ammonium.'], ['uph', 'Urine pH 7.0 with serum HCO3 14', 'ai', 'Distal defect.'], ['nc', 'Medullary nephrocalcinosis', 'ca', 'Imaging.'], ['hearing', 'Hearing loss', 'deaf', 'Genotype.']],
      wrap: 'Your model predicts catch-up growth and stable kidneys with alkali therapy (potassium citrate), with hearing evaluation and genetic confirmation.',
    },
  },
  ddx: {
    junior: { options: [
      ['rta', 'Kidneys can’t remove acid (distal RTA)', 'leading', 'Acidic blood, alkaline urine, poor growth.'],
      ['diarrhea', 'Losing base from diarrhea', 'unlikely', 'He’s constipated.'],
      ['food', 'Not enough food', 'possible', 'But acid problem points elsewhere.'],
    ] },
    senior: { options: [
      ['drta', 'Distal RTA', 'leading', 'Classic.'],
      ['prta', 'Proximal RTA / Fanconi', 'possible', 'Glycosuria, phosphaturia.'],
      ['gi', 'GI bicarbonate loss', 'unlikely', 'No diarrhea.'],
      ['type4', 'Type 4 RTA', 'unlikely', 'High potassium.'],
      ['cf', 'Cystic fibrosis', 'possible', 'Growth; sweat test.'],
    ] },
  },
  labs: { r: [
    ['Serum bicarbonate', '14', 'mmol/L', '20–28', 'low'],
    ['Serum chloride', '114', 'mmol/L', '98–107', 'high'],
    ['Anion gap', '11', '', '8–16', 'normal'],
    ['Potassium', '2.9', 'mmol/L', '3.5–5.0', 'low'],
    ['Urine pH', '7.0', '', '<5.5 when acidotic', 'abnormal'],
    ['Urine anion gap', 'Positive', '', 'negative in acidosis', 'abnormal'],
    ['Kidney ultrasound', 'Medullary nephrocalcinosis', '', '—', 'abnormal'],
  ] },
  decision: {
    junior: ['What helps Hamza grow?', [
      ['A daily medicine that replaces base (citrate) and potassium, a hearing test and growth checks', 'Exactly. Many kids catch up.', true],
      ['More calories only', 'Doesn’t fix the acid.'],
      ['Acid-reducing stomach medicine', 'Wrong kind of acid.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Potassium citrate (or bicarbonate plus potassium) titrated to normal bicarbonate and urine calcium, monitor growth and nephrocalcinosis, audiology, genetic testing, dietitian', 'Correct.', true],
      ['Sodium bicarbonate alone without potassium', 'May worsen hypokalemia.'],
      ['Thiazide', 'Not primary therapy.'],
    ]],
    wrap: 'Hamza starts potassium citrate. Within six months he climbs back to the 15th percentile. He gets hearing aids for mild loss.',
  },
  debrief: {
    science: 'Kidney cells in the collecting duct pump acid into urine. When this pump fails, acid stays in the blood. The body buffers it with bone and loses calcium and potassium in urine, causing poor growth, weak muscles and kidney calcium deposits.',
    pearl: 'Normal anion gap acidosis with urine pH above 5.5: think distal RTA. Look for low potassium, nephrocalcinosis and hearing loss.',
    uncertainty: 'Long-term kidney function in distal RTA varies; adherence to alkali matters.',
    human: 'Hamza’s mother worried she wasn’t feeding him well enough. The cause was inside his kidneys.',
    closing: 'Acid-base balance is quietly vital.',
  },
  founder: 'Teaching point: acid-base physiology, anion gap (Senior Units 2 and 7). Future SVG: kidney acid handling (original).',
});

export const ORTHO_PROTEINURIA = makeCase({
  code: 'CASE-245', slug: 'ortho-proteinuria', room: 'childrens-clinic',
  title: 'Protein Only When Standing', summary: 'Fifteen-year-old Gwendolyn’s sports physical urine test showed protein. She feels great. A morning sample tells a different story.',
  specialty: 'General Pediatrics', system: KU, minutes: [10, 15],
  patient: { name: 'Gwendolyn Price', age: 15, concern: 'Protein found on sports physical urine test', interests: ['Basketball', 'Poetry club'] },
  art: 'a tall 15-year-old white teen girl in a basketball jersey in a children’s clinic holding two labeled urine cups, one first-morning, one afternoon, a pediatrician explaining with a simple drawing of a person lying and standing',
  opening: {
    scene: 'Gwendolyn’s afternoon urine dipstick at her sports physical showed 2+ protein. She has no swelling, normal blood pressure and no blood in her urine. She’s tall and thin and plays basketball daily.',
    dialogue: 'Do I have kidney disease? Can I still play?',
    narrator: 'In tall, healthy teens, protein that appears only after standing is common and harmless. A first-morning sample answers the question.',
    narratorRole: 'Pediatrician',
  },
  history: {
    min: 3,
    q: [
      ['Any swelling of face or legs?', 'No.', 'Not nephrotic.'],
      ['Any blood in your urine?', 'No.', 'Isolated proteinuria.'],
      ['Any recent illness, fever or hard exercise before the test?', 'Practice that morning.', 'Exercise causes transient proteinuria.'],
      ['Any family kidney disease?', 'No.', 'Reassuring.'],
      ['Any headaches or vision changes?', 'No.', 'No hypertension symptoms.'],
    ],
  },
  exam: {
    text: 'The pediatrician examines Gwendolyn.',
    f: [['Blood pressure', '108/68', 'normal'], ['Swelling', 'None', 'normal'], ['Height', '95th percentile', 'note'], ['General', 'Healthy', 'normal']],
    junior: ['What test can show if this protein is harmless?', [
      ['A urine sample taken first thing in the morning, before standing up for long', 'Right. If it’s normal, it’s likely harmless.', true],
      ['A kidney biopsy', 'Too invasive for now.'],
      ['A CT scan', 'Not needed.'],
    ]],
    senior: ['How do you interpret this?', [
      ['Likely orthostatic proteinuria; confirm with normal first-morning UPCR and elevated afternoon UPCR, normal BP, no hematuria', 'Correct.', true],
      ['Nephrotic syndrome', 'No edema, normal albumin.'],
      ['Early glomerulonephritis', 'No hematuria, normal BP.'],
    ]],
  },
  model: {
    junior: {
      layers: [['stand', 'Standing changes blood flow to the kidneys', 'Especially in tall teens.'], ['leak', 'A little protein leaks during the day', 'Harmless.'], ['lie', 'Lying down at night stops the leak', 'Morning urine normal.'], ['healthy', 'Kidneys are healthy', 'No disease.']],
      clues: [['tall', 'Tall and thin', 'stand', 'Common in this body type.'], ['afternoon', 'Protein in afternoon sample', 'leak', 'After standing.'], ['morning', 'Normal morning sample', 'lie', 'Key test.'], ['bp', 'Normal blood pressure', 'healthy', 'Reassuring.'], ['noblood', 'No blood in urine', 'healthy', 'Reassuring.']],
      wrap: 'When Gwendolyn stands, blood flow to her kidneys changes and a little protein leaks. Lying down at night stops it, so her morning urine is normal. Her kidneys are healthy.',
    },
    senior: {
      layers: [['ortho', 'Orthostatic proteinuria', 'Postural hemodynamics, possibly left renal vein compression.'], ['benign', 'Benign long-term', 'Normal renal function.'], ['confirm', 'Split collection or first-morning sample', 'Diagnostic.'], ['rf', 'Red flags absent', 'Hematuria, HTN, edema, low GFR.']],
      clues: [['fmv', 'First-morning UPCR 0.1', 'confirm', 'Normal.'], ['pm', 'Afternoon UPCR 0.6', 'ortho', 'Elevated.'], ['cr', 'Normal creatinine and albumin', 'benign', 'Normal kidneys.'], ['bpn', 'Normal BP', 'rf', 'Absent.'], ['hem', 'No hematuria', 'rf', 'Absent.']],
      wrap: 'Your model predicts no treatment, no activity restriction and an occasional recheck.',
    },
  },
  ddx: {
    junior: { options: [
      ['ortho', 'Harmless protein from standing', 'leading', 'Tall teen, healthy, normal blood pressure.'],
      ['exercise', 'Protein from hard exercise', 'possible', 'Also harmless and temporary.'],
      ['disease', 'Kidney disease', 'possible', 'Morning sample checks.'],
    ] },
    senior: { options: [
      ['op', 'Orthostatic proteinuria', 'leading', 'Classic.'],
      ['transient', 'Transient (exercise/fever) proteinuria', 'possible', 'Repeat test.'],
      ['fsgs', 'FSGS', 'possible', 'Persistent fixed proteinuria.'],
      ['igan', 'IgA nephropathy', 'unlikely', 'No hematuria.'],
    ] },
  },
  labs: { r: [
    ['First-morning urine protein/creatinine', '0.1', 'mg/mg', '<0.2', 'normal'],
    ['Afternoon urine protein/creatinine', '0.6', 'mg/mg', '<0.2', 'high'],
    ['Urinalysis', 'No blood', '', 'negative', 'normal'],
    ['Creatinine and albumin', 'Normal', '', 'normal', 'normal'],
  ] },
  decision: {
    junior: ['What does Gwendolyn need?', [
      ['Nothing special; she can keep playing basketball, with an occasional recheck', 'Exactly.', true],
      ['Stop sports', 'Not needed.'],
      ['Kidney medicine', 'Not needed.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Reassurance, no restriction, repeat first-morning UPCR in a year or if symptoms; refer if hematuria, HTN or persistent fixed proteinuria', 'Correct.', true],
      ['Renal biopsy', 'Not indicated.'],
      ['ACE inhibitor', 'Not indicated.'],
    ]],
    wrap: 'Gwendolyn’s morning sample is normal. She heads to practice that afternoon.',
  },
  debrief: {
    science: 'When some people stand, blood flow patterns to the kidney change, letting a little protein through the filters. Lying down reverses this. The kidneys themselves are healthy.',
    pearl: 'Isolated proteinuria in a healthy teen: check a first-morning sample before further workup. Red flags are blood in urine, high blood pressure, swelling or abnormal kidney function.',
    uncertainty: 'Long-term studies suggest it’s harmless, though some follow-up is reasonable.',
    human: 'Gwendolyn feared losing her season. Simple testing kept her on court.',
    closing: 'Not every abnormal test means disease.',
  },
  founder: 'Teaching point: test interpretation, false alarms, screening. Pairs with Farid (Gilbert) on “benign findings.”',
});

export const PJIA = makeCase({
  code: 'CASE-246', slug: 'pjia', room: 'childrens-clinic',
  title: 'Stiff Fingers at Twelve', summary: 'Twelve-year-old Rosalie can’t open jars in the morning. Her fingers, wrists and knees on both sides are swollen. Her blood test for rheumatoid factor is positive.',
  specialty: 'Pediatric Rheumatology', system: BJ, minutes: [20, 25],
  patient: { name: 'Rosalie Kim-Hughes', age: 12, concern: 'Stiff, swollen fingers, wrists and knees', interests: ['Violin', 'Baking'] },
  art: 'a 12-year-old Korean American girl in a children’s clinic showing swollen finger knuckles on both hands, a violin case nearby, a rheumatologist gently examining her wrist, her mother beside her',
  opening: {
    scene: 'For three months, Rosalie has had swollen finger knuckles, wrists and knees on both sides. Mornings are worst; it takes an hour to loosen up. She’s stopped practicing violin. She’s tired and lost a bit of weight.',
    dialogue: 'My fingers feel like they’re in tight gloves every morning.',
    narrator: 'Many swollen joints on both sides, including the small joints of the hands, point to polyarticular arthritis.',
    narratorRole: 'Pediatric rheumatologist',
  },
  history: {
    min: 3,
    q: [
      ['Which joints?', 'Finger knuckles, wrists, knees, both sides.', 'Symmetric polyarthritis.'],
      ['How long is morning stiffness?', 'About an hour.', 'Inflammatory.'],
      ['Any fever or rash?', 'No.', 'Not systemic JIA.'],
      ['Any family autoimmune disease?', 'My aunt has rheumatoid arthritis.', 'Shared genetics.'],
      ['Any eye problems?', 'No.', 'Uveitis less common in RF+ disease.'],
    ],
  },
  exam: {
    text: 'The rheumatologist examines Rosalie.',
    f: [['Hands', 'Swollen knuckles (MCP and PIP), both sides', 'abnormal'], ['Wrists', 'Swollen, limited bending', 'abnormal'], ['Knees', 'Swollen', 'abnormal'], ['Elbows', 'Small firm bumps (nodules)', 'abnormal'], ['Eyes', 'Normal', 'normal']],
    junior: ['How is Rosalie’s arthritis different from Clementine’s?', [
      ['Rosalie has many joints on both sides, including small hand joints', 'Right. That’s polyarticular.', true],
      ['They’re the same', 'They differ.'],
      ['Rosalie has an infection', 'No.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['RF-positive polyarticular JIA (similar to adult RA): symmetric small-joint arthritis, nodules, positive RF and anti-CCP', 'Correct.', true],
      ['Lupus arthritis', 'Usually non-erosive; check other features.'],
      ['Reactive arthritis', 'Recent infection, asymmetric.'],
    ]],
  },
  model: {
    junior: {
      layers: [['immune', 'The immune system attacks many joint linings', 'Both sides.'], ['ab', 'Antibodies (RF, anti-CCP) show it', 'Markers.'], ['erode', 'Inflammation can wear away bone and cartilage', 'If untreated.'], ['life', 'Stiffness affects daily life', 'No violin.']],
      clues: [['both', 'Both hands', 'immune', 'Symmetric.'], ['rf', 'Positive RF and anti-CCP', 'ab', 'Markers.'], ['xray', 'Early erosions on X-ray', 'erode', 'Damage.'], ['nodules', 'Elbow bumps', 'immune', 'Nodules.'], ['violin', 'Stopped violin', 'life', 'Impact.']],
      wrap: 'Rosalie’s immune system attacks many joint linings on both sides. Antibodies show it in her blood, and without treatment the inflammation can wear away bone.',
    },
    senior: {
      layers: [['acpa', 'ACPA-driven autoimmunity', 'Citrullinated proteins.'], ['pannus', 'Synovial pannus', 'Erosions.'], ['poly', '5 or more joints', 'Polyarticular.'], ['window', 'Window of opportunity', 'Early treatment prevents damage.']],
      clues: [['ccp', 'Anti-CCP high', 'acpa', 'Specific.'], ['rfl', 'RF positive twice', 'acpa', 'Subtype.'], ['ero', 'Erosions on hand X-ray', 'pannus', 'Damage.'], ['count', '14 active joints', 'poly', 'Count.'], ['esr', 'ESR 54', 'pannus', 'Inflammation.']],
      wrap: 'Your model predicts better long-term function with early methotrexate plus a biologic (treat-to-target).',
    },
  },
  ddx: {
    junior: { options: [
      ['pjia', 'Arthritis in many joints (polyarticular JIA)', 'leading', 'Both hands, wrists, knees.'],
      ['lupus', 'Lupus', 'possible', 'Can cause joint pain with other signs.'],
      ['injury', 'Overuse from violin', 'unlikely', 'Doesn’t affect knees.'],
    ] },
    senior: { options: [
      ['rfp', 'RF-positive polyarticular JIA', 'leading', 'Classic.'],
      ['sle', 'SLE', 'possible', 'ANA, dsDNA, complement.'],
      ['psa', 'Psoriatic JIA', 'possible', 'Dactylitis, nail pitting.'],
      ['ssjia', 'Systemic JIA', 'unlikely', 'No fever or rash.'],
    ] },
  },
  labs: { r: [
    ['Rheumatoid factor', 'Positive (two tests)', '', 'negative', 'abnormal'],
    ['Anti-CCP', 'High', '', 'negative', 'high'],
    ['ESR', '54', 'mm/h', '0–20', 'high'],
    ['Hemoglobin', '10.8', 'g/dL', '12–15', 'low'],
    ['Hand X-rays', 'Early erosions', '', '—', 'abnormal'],
  ] },
  decision: {
    junior: ['What helps Rosalie get back to violin?', [
      ['Medicines that calm the immune system early, plus hand therapy', 'Exactly. Early treatment protects joints.', true],
      ['Pain pills only', 'Doesn’t stop damage.'],
      ['Wait to see if it passes', 'Delays risk damage.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Methotrexate plus early TNF inhibitor (treat-to-target), short bridging steroid or joint injections, OT and PT, folic acid, TB screening, monitor liver tests and counts', 'Correct.', true],
      ['NSAIDs alone for 6 months', 'Inadequate for RF+ disease.'],
      ['Long-term high-dose steroids', 'Harmful.'],
    ]],
    wrap: 'Rosalie starts methotrexate and a biologic. Three months later, her morning stiffness lasts minutes, and she plays at the spring recital.',
  },
  debrief: {
    science: 'In RF-positive arthritis, the immune system makes antibodies against modified proteins in joints. Inflamed joint lining forms tissue that erodes bone and cartilage if not controlled.',
    pearl: 'Symmetric small-joint arthritis in a teen girl with positive RF and anti-CCP: treat early and aggressively to prevent damage.',
    uncertainty: 'Which biologic works best for each child is still being studied.',
    human: 'Rosalie feared she’d never play violin again. Hand therapy and medicine got her back.',
    closing: 'Early treatment protects the future.',
  },
  founder: 'Teaching point: autoimmunity, treat-to-target. Pairs with Clementine (oligo JIA) and the sJIA case.',
});

export const SJIA = makeCase({
  code: 'CASE-247', slug: 'sjia', room: 'childrens-clinic',
  title: 'Daily Fever Spikes and a Salmon Rash', summary: 'Five-year-old Arturo has had a fever every evening for three weeks that spikes high, then drops to normal. A pink rash appears with each spike. Now his knees hurt.',
  specialty: 'Pediatric Rheumatology', system: BJ, minutes: [20, 30],
  patient: { name: 'Arturo Delgado', age: 5, concern: 'Daily high fevers, rash and joint pain', interests: ['Dinosaurs', 'Coloring'] },
  art: 'a 5-year-old Mexican American boy on a hospital bed coloring a dinosaur, a faint salmon-pink rash on his chest, a fever chart on the wall showing daily spikes, a rheumatologist and his mother',
  opening: {
    scene: 'For three weeks, Arturo’s fever spikes to 40 °C every evening, then returns to normal by morning. A faint pink rash comes and goes with the fever. He’s tired and now limps from sore knees. Antibiotics didn’t help.',
    dialogue: 'Every night at 7, the fever comes back like clockwork.',
    narrator: 'Daily fever spikes with an evanescent rash and arthritis point to systemic inflammation, but infection and cancer must be ruled out first.',
    narratorRole: 'Pediatric rheumatologist',
    speaker: 'Arturo’s mother',
  },
  history: {
    min: 3, speaker: 'Arturo’s mother',
    q: [
      ['What is the fever pattern?', 'Spikes once a day, then normal.', 'Quotidian fever.'],
      ['When does the rash appear?', 'With the fever, then fades.', 'Evanescent salmon rash.'],
      ['Any bone pain at night?', 'Not really.', 'Leukemia less likely.'],
      ['Any red eyes, cracked lips or swollen hands?', 'No.', 'Helps exclude Kawasaki.'],
      ['Any travel or animal exposure?', 'No.', 'Infection workup.'],
    ],
  },
  exam: {
    text: 'The rheumatologist examines Arturo.',
    f: [['Temperature (evening)', '40.1 °C', 'high'], ['Skin', 'Faint salmon-pink rash on trunk that fades', 'abnormal'], ['Knees', 'Swollen', 'abnormal'], ['Liver and spleen', 'Both enlarged', 'abnormal'], ['Lymph nodes', 'Enlarged', 'abnormal']],
    junior: ['Why must doctors check for infection and leukemia first?', [
      ['They can look similar, and treating with steroids could hide or worsen them', 'Right.', true],
      ['It’s a rule with no reason', 'There’s a good reason.'],
      ['They’re more common in this age', 'Mostly about safety.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Systemic JIA: quotidian fever over 2 weeks, evanescent rash, arthritis, hepatosplenomegaly; screen for macrophage activation syndrome', 'Correct.', true],
      ['Kawasaki disease', 'Lacks mucosal changes, extremity changes.'],
      ['Leukemia', 'Smear and marrow help exclude.'],
    ]],
  },
  model: {
    junior: {
      layers: [['innate', 'The body’s first-response immune system is overactive', 'Innate immunity.'], ['signals', 'It releases fever signals (IL-1, IL-6)', 'Every day.'], ['body', 'Fever, rash, big liver and spleen', 'Body-wide.'], ['joints', 'Joints become inflamed', 'Arthritis.']],
      clues: [['spikes', 'Daily fever spikes', 'signals', 'Cytokines.'], ['rash', 'Salmon rash with fever', 'body', 'Comes and goes.'], ['ferritin', 'Very high ferritin', 'innate', 'Overactive.'], ['knees', 'Swollen knees', 'joints', 'Arthritis.'], ['abx', 'Antibiotics didn’t help', 'innate', 'Not infection.']],
      wrap: 'Arturo’s first-response immune system is overactive and releases fever signals every day. That causes daily fevers, a passing rash, a big liver and spleen and inflamed knees.',
    },
    senior: {
      layers: [['autoinflam', 'Autoinflammatory disease', 'IL-1 and IL-6 driven.'], ['labsl', 'Marked acute phase response', 'High ferritin, platelets, CRP.'], ['mas', 'Macrophage activation syndrome risk', 'Falling counts, rising ferritin.'], ['tx', 'Targeted cytokine blockade', 'Anakinra, tocilizumab.']],
      clues: [['ferr', 'Ferritin 3,200', 'labsl', 'High.'], ['plt', 'Platelets 620', 'labsl', 'Reactive.'], ['marrow', 'Normal bone marrow', 'autoinflam', 'Not leukemia.'], ['cultures', 'Negative cultures', 'autoinflam', 'Not infection.'], ['mas_screen', 'Stable fibrinogen, no cytopenias', 'mas', 'No MAS yet.']],
      wrap: 'Your model predicts rapid fever resolution with IL-1 blockade (anakinra), with close monitoring for MAS.',
    },
  },
  ddx: {
    junior: { options: [
      ['sjia', 'Body-wide arthritis (systemic JIA)', 'leading', 'Daily fever spikes, rash, swollen knees.'],
      ['infection', 'Hidden infection', 'cantmiss', 'Must be ruled out.'],
      ['leuk', 'Leukemia', 'cantmiss', 'Can cause fever and joint pain.'],
    ] },
    senior: { options: [
      ['sjia', 'Systemic JIA', 'leading', 'Classic.'],
      ['all', 'ALL', 'cantmiss', 'Marrow.'],
      ['kd', 'Kawasaki disease', 'possible', 'Criteria.'],
      ['infect', 'Occult infection (endocarditis, osteomyelitis)', 'cantmiss', 'Cultures, imaging.'],
      ['hlh', 'Primary HLH', 'possible', 'Genetic, cytopenias.'],
    ] },
  },
  labs: { r: [
    ['White cells', '24', '× 10³/µL', '5–15', 'high'],
    ['Platelets', '620', '× 10³/µL', '150–450', 'high'],
    ['Ferritin', '3200', 'ng/mL', '<150', 'high'],
    ['CRP', '18', 'mg/dL', '<1', 'high'],
    ['Blood cultures', 'Negative', '', 'no growth', 'normal'],
    ['Bone marrow', 'No leukemia', '', '—', 'normal'],
  ] },
  decision: {
    junior: ['What helps Arturo?', [
      ['A medicine that blocks the overactive fever signals, with close watching for complications', 'Exactly.', true],
      ['More antibiotics', 'Not infection.'],
      ['Fever medicine only', 'Doesn’t treat the cause.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['After excluding infection and malignancy, start anakinra (IL-1 blockade) or tocilizumab, minimize steroids, monitor ferritin, counts, fibrinogen and liver enzymes for MAS', 'Correct.', true],
      ['Methotrexate alone first', 'Less effective for systemic features.'],
      ['Steroids before ruling out leukemia', 'Can mask leukemia.'],
    ]],
    wrap: 'Arturo’s fevers stop within two days of anakinra. His knees settle over weeks, and he’s back to coloring dinosaurs at home.',
  },
  debrief: {
    science: 'In systemic JIA, the innate immune system releases large amounts of IL-1 and IL-6, causing daily fevers, rash and arthritis. A dangerous complication, macrophage activation syndrome, happens when immune cells become overactivated.',
    pearl: 'Daily fever spikes for over 2 weeks with salmon rash and arthritis: systemic JIA, after excluding infection and leukemia. Watch for falling counts and rising ferritin (MAS).',
    uncertainty: 'Some children develop lung disease with biologic therapy; reasons are being studied.',
    human: 'Arturo’s mom was exhausted from weeks of night fevers. A diagnosis brought rest.',
    closing: 'Fever patterns carry information.',
  },
  founder: 'Teaching point: innate vs adaptive immunity, cytokines. Pairs with Rosalie (poly JIA) and Clementine (oligo JIA).',
});
