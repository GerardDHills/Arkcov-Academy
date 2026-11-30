import { makeCase } from './kit';

// Cancer cases, part C: lymphomas and solid tumors of young children. Values are illustrative teaching values.

const BC = 'Blood & Cancer';

export const HODGKIN = makeCase({
  code: 'CASE-163', slug: 'hodgkin', room: 'blood-cancer-center',
  title: 'The Lump That Didn’t Go Away', summary: 'Sixteen-year-old Ximena found a painless lump above her collarbone. She’s been itchy and sweating at night. A chest X-ray shows something behind her breastbone.',
  specialty: 'Pediatric Oncology', system: BC, minutes: [20, 30],
  patient: { name: 'Ximena Duarte', age: 16, concern: 'A painless neck lump, night sweats and itching', interests: ['Debate team', 'Photography'] },
  art: 'a 16-year-old Latina teen sitting in a blood and cancer center exam room touching a lump above her collarbone, a chest X-ray on a lightbox behind her doctor, her older brother beside her, calm, respectful lighting',
  opening: {
    scene: 'Ximena noticed a firm, painless lump above her left collarbone two months ago. It hasn’t shrunk with antibiotics. She wakes up with soaked sheets, has lost 5 kg without trying and itches all over.',
    dialogue: 'I thought it was a swollen gland from a cold. It just kept growing.',
    narrator: 'A lump that is painless, firm, growing and in the lower neck deserves a closer look.',
    narratorRole: 'Pediatric oncologist',
  },
  history: {
    min: 3,
    q: [
      ['How long has the lump been there?', 'About two months.', 'Over 4 to 6 weeks without shrinking is concerning.'],
      ['Is it painful?', 'No.', 'Infected nodes usually hurt.'],
      ['Have you had fevers, night sweats or weight loss?', 'Night sweats and I lost 5 kg.', 'These are “B symptoms.”'],
      ['Any trouble breathing lying flat?', 'A little cough at night.', 'A chest mass can press on airways.'],
      ['Did you have mono recently?', 'Yes, last year.', 'Epstein-Barr virus is linked to some Hodgkin lymphoma.'],
    ],
  },
  exam: {
    text: 'The oncologist examines Ximena.',
    f: [['Left lower neck node', '3 cm, firm, rubbery, painless, not movable', 'abnormal'], ['Other nodes', 'Small nodes in armpit', 'note'], ['Breathing', 'Comfortable sitting up', 'normal'], ['Spleen', 'Not enlarged', 'normal'], ['Skin', 'Scratch marks', 'note']],
    junior: ['Which lump features worry doctors most?', [
      ['Painless, firm, growing for weeks and located low in the neck', 'Right. Those features need a biopsy.', true],
      ['Tender and soft with a sore throat', 'Usually infection.'],
      ['Small and movable', 'Usually reactive.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Supraclavicular lymphadenopathy with B symptoms and a mediastinal mass: likely Hodgkin lymphoma; assess airway before sedation', 'Correct. Never sedate a big mediastinal mass without airway assessment.', true],
      ['Reactive lymphadenitis', 'Doesn’t explain the mass and B symptoms.'],
      ['Tuberculosis', 'Possible, but night sweats with a mediastinal mass and pruritus fit lymphoma better.'],
    ]],
  },
  model: {
    junior: {
      layers: [['cell', 'A lymph node cell grows out of control', 'Lymphoma.'], ['nodes', 'It spreads from node to neighboring node', 'Neck, chest.'], ['chem', 'Cancer cells release signals', 'Causing fevers, sweats and itching.'], ['mass', 'A big mass in the chest', 'Can press on airways.']],
      clues: [['lump', 'Painless growing neck lump', 'cell', 'Abnormal node.'], ['xray', 'Chest mass', 'mass', 'Mediastinal nodes.'], ['sweats', 'Night sweats', 'chem', 'Body-wide signals.'], ['weight', 'Weight loss', 'chem', 'B symptoms.'], ['biopsy', 'Big “owl eye” cells on biopsy', 'cell', 'Reed-Sternberg cells.']],
      wrap: 'A cell in Ximena’s lymph node began growing out of control and spread to neighboring nodes in her neck and chest. The cancer cells release signals that cause sweats, weight loss and itching.',
    },
    senior: {
      layers: [['hrs', 'Hodgkin Reed-Sternberg cells', 'B-cell origin; CD15 and CD30 positive.'], ['micro', 'Inflammatory microenvironment', 'Most of the tumor is reactive cells.'], ['contig', 'Contiguous nodal spread', 'Predictable staging.'], ['cyto', 'Cytokine release', 'B symptoms, pruritus.']],
      clues: [['rs', 'Reed-Sternberg cells, CD15+/CD30+', 'hrs', 'Diagnostic.'], ['ns', 'Nodular sclerosis pattern', 'micro', 'Most common in teens.'], ['pet', 'PET: neck and mediastinum only', 'contig', 'Stage II.'], ['b', 'Fevers, sweats, weight loss over 10%', 'cyto', 'B symptoms.'], ['esr', 'High ESR', 'cyto', 'Risk factor.']],
      wrap: 'Your model predicts a high cure rate with response-adapted chemotherapy, using PET to decide who can skip radiation.',
    },
  },
  ddx: {
    junior: { options: [
      ['hl', 'Hodgkin lymphoma', 'leading', 'Painless node, chest mass, sweats.'],
      ['nhl', 'Another lymphoma', 'possible', 'Biopsy tells which.'],
      ['infect', 'Infection like TB or mono', 'possible', 'Can cause big nodes.'],
    ] },
    senior: { options: [
      ['chl', 'Classic Hodgkin lymphoma', 'leading', 'Classic.'],
      ['pmbcl', 'Primary mediastinal B-cell lymphoma', 'possible', 'Also teens with mediastinal mass.'],
      ['lbl', 'T-lymphoblastic lymphoma', 'cantmiss', 'Rapidly growing mass; airway risk.'],
      ['tb', 'Tuberculosis', 'possible', 'Exposure, granulomas.'],
      ['gct', 'Mediastinal germ cell tumor', 'possible', 'Anterior mass; AFP and hCG.'],
    ] },
  },
  labs: { r: [
    ['CBC', 'Mild anemia, normal white cells', '', '—', 'note'],
    ['ESR', '68', 'mm/h', '0–20', 'high'],
    ['Chest X-ray', 'Widened mediastinum', '', '—', 'abnormal'],
    ['Excisional node biopsy', 'Reed-Sternberg cells, CD30+ and CD15+, nodular sclerosis', '', '—', 'abnormal'],
    ['PET-CT', 'Neck and mediastinal nodes only', '', '—', 'abnormal'],
  ] },
  decision: {
    junior: ['What comes next for Ximena?', [
      ['Chemotherapy, with scans to check how fast it works; fertility preservation before starting', 'Exactly. Most teens with Hodgkin lymphoma are cured.', true],
      ['More antibiotics', 'Not an infection.'],
      ['Wait and watch', 'This needs treatment.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Risk-adapted chemotherapy (current regimens may include brentuximab), interim PET to guide radiation, fertility preservation counseling, late-effects survivorship plan', 'Correct.', true],
      ['Surgery to remove all nodes', 'Hodgkin lymphoma is treated with chemotherapy.'],
      ['Radiation alone', 'Not standard for stage II with B symptoms.'],
    ]],
    wrap: 'Ximena freezes eggs before treatment. Her interim PET is clear, so she skips radiation. She graduates on time and photographs her own commencement.',
  },
  debrief: {
    science: 'In Hodgkin lymphoma, a few large cancer cells (Reed-Sternberg cells) send signals that gather many normal immune cells around them. That crowd makes up most of the mass and releases chemicals that cause fevers, sweats and itching.',
    pearl: 'Supraclavicular nodes, painless and firm, lasting over a few weeks: biopsy. Before any sedation, check for a mediastinal mass with a chest X-ray.',
    uncertainty: 'Newer regimens aim to keep cure rates high while lowering late effects like heart disease and second cancers.',
    human: 'Ximena wanted to keep her debate spot. Her oncologist worked her chemo schedule around tournaments.',
    closing: 'Curing the cancer is half the goal; protecting the life after it is the other half.',
  },
  founder: 'Teaching point: lymph node evaluation, B symptoms, mediastinal mass and anesthesia risk, survivorship. Atlas: lymphadenopathy red flags.',
});

export const BURKITT = makeCase({
  code: 'CASE-164', slug: 'burkitt', room: 'blood-cancer-center', emergency: true,
  title: 'The Belly That Grew in Days', summary: 'Ten-year-old Finnegan’s belly swelled in a week. His tumor doubles in size every day, and starting treatment could release dangerous salts.',
  specialty: 'Pediatric Oncology', system: BC, minutes: [20, 30],
  patient: { name: 'Finnegan Doyle', age: 10, concern: 'Swollen belly, vomiting and pain', interests: ['Hurling', 'Comic books'] },
  art: 'a 10-year-old white boy with a visibly swollen belly lying on a hospital bed in a blood and cancer center, an IV with fluids running, a urine collection jug, a doctor reviewing lab trends on a screen, his father reading a comic book to him',
  opening: {
    scene: 'A week ago Finnegan’s belly started to hurt. Now it’s visibly swollen, he’s vomiting, and he’s peeing less. A CT shows a large mass in his lower right belly with fluid around it.',
    dialogue: 'It feels like a basketball in there.',
    narrator: 'Some cancers grow so fast that the danger is not only the tumor but what spills out when it breaks down.',
    narratorRole: 'Pediatric oncologist',
  },
  history: {
    min: 3,
    q: [
      ['How fast did your belly grow?', 'Over about a week.', 'Very rapid growth.'],
      ['Are you peeing less?', 'Yes, and it’s dark.', 'Kidneys may be struggling.'],
      ['Any fevers or night sweats?', 'Some sweats.', 'B symptoms.'],
      ['Have you had a belly injury?', 'No.', 'No trauma.'],
      ['Any problems with your immune system?', 'No.', 'Immune deficiency raises lymphoma risk.'],
    ],
  },
  exam: {
    text: 'The oncologist examines Finnegan.',
    f: [['Belly', 'Distended, firm mass in right lower belly, fluid wave', 'abnormal'], ['Heart rate', '118', 'high'], ['Blood pressure', '128/82', 'high'], ['Urine output', 'Low', 'abnormal'], ['Lymph nodes', 'Small nodes in groin', 'note']],
    junior: ['Why might Finnegan’s kidneys be in danger?', [
      ['Fast-growing cancer cells break down and release salts and uric acid that can clog the kidneys', 'Right. This is called tumor lysis.', true],
      ['He drank too much water', 'He’s peeing less.'],
      ['Kidneys are always the first to fail', 'Not a general rule.'],
    ]],
    senior: ['What is the most urgent concern?', [
      ['Tumor lysis syndrome from a rapidly proliferating mass, likely Burkitt lymphoma, needing hyperhydration and urate control before and during therapy', 'Correct.', true],
      ['Appendicitis', 'Doesn’t explain a large mass with ascites.'],
      ['Intussusception alone', 'Lymphoma can be a lead point, but the metabolic risk is urgent.'],
    ]],
  },
  model: {
    junior: {
      layers: [['myc', 'A gene switch gets stuck “on”', 'MYC tells cells to divide.'], ['grow', 'Cells divide extremely fast', 'Tumor doubles in about a day.'], ['spill', 'Dying cells spill potassium, phosphate and uric acid', 'Tumor lysis.'], ['kidney', 'Kidneys get clogged', 'Less pee.']],
      clues: [['week', 'Belly grew in a week', 'grow', 'Fast growth.'], ['ua', 'High uric acid', 'spill', 'From broken DNA.'], ['k', 'High potassium and phosphate', 'spill', 'From inside cells.'], ['cr', 'Creatinine rising', 'kidney', 'Kidney strain.'], ['biopsy', '“Starry sky” biopsy', 'myc', 'Burkitt pattern.']],
      wrap: 'A stuck MYC switch made Finnegan’s lymphoma cells divide incredibly fast. As cells die, they spill potassium, phosphate and uric acid that can clog his kidneys.',
    },
    senior: {
      layers: [['t814', 't(8;14) MYC translocation', 'MYC driven by immunoglobulin heavy chain enhancer.'], ['ki67', 'Near 100% proliferation fraction', 'Doubling time about 24 hours.'], ['tls', 'Tumor lysis syndrome', 'Hyperuricemia, hyperkalemia, hyperphosphatemia, hypocalcemia.'], ['aki', 'Acute kidney injury', 'Urate and calcium phosphate crystals.']],
      clues: [['ki', 'Ki-67 near 100%', 'ki67', 'Proliferation.'], ['fish', 'MYC rearrangement on FISH', 't814', 'Diagnostic.'], ['ldh', 'LDH 2400', 'tls', 'Tumor burden.'], ['labs', 'K 5.8, phosphate 8.2, Ca 7.1', 'tls', 'Lab TLS.'], ['ua', 'Uric acid 12', 'aki', 'Crystal risk.']],
      wrap: 'Your model predicts that rasburicase (after G6PD check) and hyperhydration will protect the kidneys while intensive chemotherapy begins, with excellent cure rates for localized disease.',
    },
  },
  ddx: {
    junior: { options: [
      ['bl', 'Very fast-growing lymphoma (Burkitt)', 'leading', 'Belly mass grew in a week.'],
      ['app', 'Burst appendix', 'possible', 'Can cause a mass, but not this fast growth and lab pattern.'],
      ['other', 'Another tumor', 'possible', 'Biopsy tells.'],
    ] },
    senior: { options: [
      ['bl', 'Burkitt lymphoma', 'leading', 'Classic.'],
      ['dlbcl', 'Diffuse large B-cell lymphoma', 'possible', 'Biopsy distinguishes.'],
      ['abscess', 'Appendiceal abscess', 'possible', 'Fever, CRP.'],
      ['rms', 'Rhabdomyosarcoma', 'possible', 'Solid tumor.'],
    ] },
  },
  labs: { r: [
    ['LDH', '2400', 'U/L', '<300', 'high'],
    ['Uric acid', '12', 'mg/dL', '2–5.5', 'high'],
    ['Potassium', '5.8', 'mmol/L', '3.5–5.0', 'high'],
    ['Phosphate', '8.2', 'mg/dL', '3.5–5.5', 'high'],
    ['Calcium', '7.1', 'mg/dL', '8.8–10.8', 'low'],
    ['Creatinine', '1.3', 'mg/dL', '0.3–0.7', 'high'],
    ['G6PD screen', 'Normal', '', 'normal', 'normal'],
    ['Ascites fluid flow cytometry', 'Mature B cells, MYC rearranged', '', '—', 'abnormal'],
  ] },
  decision: {
    junior: ['What protects Finnegan’s kidneys while treating the cancer?', [
      ['Lots of IV fluids, medicine to break down uric acid, and careful lab checks every few hours', 'Exactly. Then strong chemo can start safely.', true],
      ['Surgery to remove the tumor first', 'Chemotherapy works fast for this cancer.'],
      ['Wait a week', 'This tumor grows too fast.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Hyperhydration without potassium, rasburicase (G6PD normal), labs every 4 to 6 hours, nephrology on standby for dialysis, diagnosis from ascitic fluid to avoid major surgery, then intensive chemoimmunotherapy', 'Correct.', true],
      ['Allopurinol alone with existing hyperuricemia', 'Doesn’t remove uric acid already present.'],
      ['Calcium for every low calcium', 'Risks calcium phosphate precipitation; treat only if symptomatic.'],
    ]],
    wrap: 'Finnegan’s labs are watched closely; he never needs dialysis. After intensive chemo, his scans are clear and he’s back on the hurling pitch.',
  },
  debrief: {
    science: 'Burkitt lymphoma is driven by MYC, a master switch for growth. Nearly every tumor cell is dividing. When cells die, their contents flood the blood: potassium can disturb heart rhythm, and uric acid and phosphate can crystallize in the kidneys.',
    pearl: 'Fast-growing tumor plus high LDH and uric acid: prevent tumor lysis before starting therapy. Check G6PD before rasburicase.',
    uncertainty: 'Adding rituximab improved outcomes for advanced disease; reducing late effects remains a goal.',
    human: 'Finnegan’s dad was overwhelmed by how fast everything moved. A nurse walked him through each lab result.',
    closing: 'The faster a cancer grows, the faster it can respond.',
  },
  founder: 'Teaching point: tumor lysis syndrome chemistry, oncologic emergencies. Atlas: TLS lab table. Pairs with Yusuf (G6PD) on rasburicase safety.',
});

export const NEUROBLASTOMA = makeCase({
  code: 'CASE-165', slug: 'neuroblastoma', room: 'blood-cancer-center',
  title: 'Raccoon Eyes Without a Fall', summary: 'Two-year-old Chiamaka has bruising around both eyes, a big belly and fevers. Nobody hit her. The answer comes from the nerves near her kidney.',
  specialty: 'Pediatric Oncology', system: BC, minutes: [20, 30],
  patient: { name: 'Chiamaka Nwosu', age: 2, concern: 'Bruised eyes, big belly and limping', interests: ['Stuffed animals', 'Singing'] },
  art: 'a 2-year-old Black girl with purple bruising around both eyes and a swollen belly sitting with her mother in a blood and cancer center, holding a stuffed elephant, an oncologist kneeling gently beside her',
  opening: {
    scene: 'Over a month Chiamaka has become irritable, limps and has low fevers. This week purple bruising appeared around both eyes. Her belly is firm and swollen. Her parents are scared someone will think they hurt her.',
    dialogue: 'She didn’t fall. The bruises just showed up.',
    narrator: 'Bruising around the eyes without trauma can come from cancer spreading to the bones of the eye sockets.',
    narratorRole: 'Pediatric oncologist',
    speaker: 'Chiamaka’s mother',
  },
  history: {
    min: 3, speaker: 'Chiamaka’s mother',
    q: [
      ['Did she hit her head or face?', 'No.', 'No trauma.'],
      ['Does she have bone pain?', 'She cries when we pick her up and limps.', 'Bone metastases.'],
      ['Is she sweaty or flushed?', 'Sometimes very sweaty.', 'Catecholamine release.'],
      ['Has her belly grown?', 'It’s been getting bigger.', 'Abdominal mass.'],
      ['Any jerky eye movements?', 'No.', 'Opsoclonus-myoclonus can occur with neuroblastoma.'],
    ],
  },
  exam: {
    text: 'The oncologist examines Chiamaka.',
    f: [['Eyes', 'Purple bruising around both eyes; mild bulging', 'abnormal'], ['Belly', 'Firm, irregular mass crossing the midline', 'abnormal'], ['Blood pressure', '118/72', 'high'], ['Legs', 'Tender over shins', 'abnormal'], ['Color', 'Pale', 'note']],
    junior: ['Why is a belly mass that crosses the middle important?', [
      ['It helps doctors tell which tumor it might be', 'Right. Neuroblastoma often crosses the midline; Wilms usually doesn’t.', true],
      ['It means it’s harmless', 'Not true.'],
      ['It means it’s the liver', 'Not necessarily.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Metastatic neuroblastoma: adrenal mass crossing midline, periorbital ecchymoses from orbital metastases, bone pain, hypertension', 'Correct.', true],
      ['Non-accidental trauma', 'Always consider, but the mass and bone pain point elsewhere.'],
      ['Wilms tumor', 'Usually a well child with a smooth flank mass.'],
    ]],
  },
  model: {
    junior: {
      layers: [['nerves', 'Young nerve cells near the kidney', 'Adrenal gland.'], ['grow', 'They grow into a tumor', 'Neuroblastoma.'], ['spread', 'It spreads to bones and bone marrow', 'Including eye socket bones.'], ['chem', 'Tumor makes adrenaline-like chemicals', 'Sweating, high blood pressure.']],
      clues: [['mass', 'Belly mass crossing the middle', 'grow', 'Adrenal tumor.'], ['eyes', 'Bruised eyes', 'spread', 'Eye socket bones.'], ['legs', 'Sore legs', 'spread', 'Bone spread.'], ['urine', 'High VMA and HVA in urine', 'chem', 'Adrenaline breakdown.'], ['bp', 'High blood pressure', 'chem', 'Chemicals.']],
      wrap: 'Young nerve cells in Chiamaka’s adrenal gland grew into a tumor that spread to her bones, including around her eyes. The tumor makes adrenaline-like chemicals we can measure in her urine.',
    },
    senior: {
      layers: [['ncc', 'Neural crest–derived tumor', 'Sympathetic nervous system.'], ['mycn', 'MYCN amplification', 'High-risk marker.'], ['mets', 'Hematogenous spread to bone, marrow, orbit', 'Stage M.'], ['cat', 'Catecholamine metabolites', 'HVA and VMA.']],
      clues: [['ct', 'Calcified adrenal mass encasing vessels', 'ncc', 'Neuroblastoma features.'], ['mibg', 'MIBG uptake in skull and long bones', 'mets', 'Metastases.'], ['bm', 'Marrow tumor clusters (rosettes)', 'mets', 'Marrow involvement.'], ['amp', 'MYCN amplified', 'mycn', 'High risk.'], ['hva', 'High urine HVA and VMA', 'cat', 'Markers.']],
      wrap: 'Your model predicts high-risk disease requiring intensive multimodal therapy, including chemotherapy, surgery, stem cell transplant, radiation and anti-GD2 immunotherapy.',
    },
  },
  ddx: {
    junior: { options: [
      ['nb', 'Neuroblastoma', 'leading', 'Belly mass, bruised eyes, bone pain.'],
      ['wilms', 'Wilms tumor', 'possible', 'Kidney tumor; usually a well child.'],
      ['abuse', 'Injury from someone hurting her', 'cantmiss', 'Always considered with unexplained bruises.'],
      ['leuk', 'Leukemia', 'possible', 'Bone pain and pallor.'],
    ] },
    senior: { options: [
      ['nb', 'High-risk neuroblastoma', 'leading', 'Classic.'],
      ['wt', 'Wilms tumor', 'possible', 'Intrarenal, doesn’t usually encase vessels.'],
      ['all', 'Acute leukemia', 'possible', 'Marrow distinguishes.'],
      ['nat', 'Non-accidental trauma', 'cantmiss', 'Skeletal survey if no mass.'],
      ['hb', 'Hepatoblastoma', 'possible', 'Liver mass, high AFP.'],
    ] },
  },
  labs: { r: [
    ['Urine HVA and VMA', 'Very high', '', 'normal for age', 'high'],
    ['Hemoglobin', '8.6', 'g/dL', '10.5–13.5', 'low'],
    ['LDH and ferritin', 'High', '', 'normal', 'high'],
    ['CT abdomen', 'Left adrenal mass with calcifications, encasing aorta, crossing midline', '', '—', 'abnormal'],
    ['MIBG scan', 'Uptake in skull, orbits and long bones', '', '—', 'abnormal'],
    ['Tumor biopsy', 'Small round blue cells, MYCN amplified', '', '—', 'abnormal'],
  ] },
  decision: {
    junior: ['What happens next for Chiamaka?', [
      ['A big team plan: chemotherapy, surgery, a stem cell transplant, radiation and immune therapy over many months', 'Exactly. It’s a long road, and the team walks it with her family.', true],
      ['Surgery alone', 'Spread disease needs more.'],
      ['Report the family for abuse', 'The cause has been found; her parents need support.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['High-risk protocol: induction chemotherapy, resection, consolidation with autologous transplant, radiation, then anti-GD2 immunotherapy; psychosocial and palliative care support from the start', 'Correct.', true],
      ['Observation', 'Only for some low-risk infant cases.'],
      ['Radiation alone', 'Insufficient for high-risk disease.'],
    ]],
    wrap: 'Chiamaka begins treatment. Her bruises fade within weeks of chemo. Her family meets a palliative care team who help with pain and sleep, alongside cure-directed care.',
  },
  debrief: {
    science: 'Neuroblastoma grows from immature nerve cells of the sympathetic nervous system, most often in the adrenal gland. It can spread to bones, including the thin bones of the eye sockets, causing bruising around the eyes.',
    pearl: '“Raccoon eyes” without trauma in a toddler: think neuroblastoma (and also skull fracture). Urine HVA and VMA support the diagnosis.',
    uncertainty: 'Some infant neuroblastomas regress on their own, while others are among the hardest childhood cancers to cure. Researchers are still learning why.',
    human: 'Chiamaka’s parents feared they’d be blamed. The team explained the cause clearly and stayed with them.',
    closing: 'Ruling out harm and finding disease can happen side by side, with care for the family.',
  },
  founder: 'Teaching point: neural crest tumors, risk stratification, palliative care alongside curative care. Atlas: Wilms vs neuroblastoma comparison table (future SVG).',
});

export const WILMS = makeCase({
  code: 'CASE-166', slug: 'wilms', room: 'blood-cancer-center',
  title: 'Found in the Bath', summary: 'Mom felt a smooth lump in three-year-old Delphine’s side during bath time. Delphine feels fine. The kidney holds the answer.',
  specialty: 'Pediatric Oncology', system: BC, minutes: [15, 25],
  patient: { name: 'Delphine Moreau', age: 3, concern: 'A lump in her side found in the bath', interests: ['Rubber ducks', 'Puzzles'] },
  art: 'a happy 3-year-old girl of mixed French and West African heritage sitting on an exam table in a blood and cancer center holding a rubber duck, a doctor gently examining her side, her mother watching closely',
  opening: {
    scene: 'While bathing Delphine, her mom felt a smooth, firm lump on the left side of her belly. Delphine is eating, playing and growing well. She once had pink urine a week ago.',
    dialogue: 'She’s her normal silly self. I almost didn’t say anything.',
    narrator: 'The most common kidney cancer in children is often found by a parent in a happy, healthy-looking child.',
    narratorRole: 'Pediatric oncologist',
    speaker: 'Delphine’s mother',
  },
  history: {
    min: 3, speaker: 'Delphine’s mother',
    q: [
      ['Is she in any pain?', 'No.', 'Usually painless.'],
      ['Any pink or red urine?', 'Once, last week.', 'Hematuria from the kidney tumor.'],
      ['Any fevers or weight loss?', 'No.', 'She’s well.'],
      ['Was she born with any differences, like one side of the body bigger or no iris color?', 'Her right leg is a little bigger.', 'Hemihypertrophy is linked to Wilms tumor syndromes.'],
      ['Does she have bone pain or bruising?', 'No.', 'Less like neuroblastoma.'],
    ],
  },
  exam: {
    text: 'The oncologist examines Delphine gently.',
    f: [['Belly', 'Smooth, firm left flank mass, does not cross midline', 'abnormal'], ['Blood pressure', '122/78', 'high'], ['Legs', 'Right leg slightly larger than left', 'note'], ['Eyes', 'Normal irises', 'normal'], ['General', 'Playful and well', 'normal']],
    junior: ['Why should doctors press on the lump only gently?', [
      ['Pushing hard could break the tumor and spread cells', 'Right. Gentle exams protect her.', true],
      ['It will tickle', 'Not the reason.'],
      ['It doesn’t matter', 'Rupture changes treatment.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Likely Wilms tumor: well child, smooth flank mass not crossing midline, hematuria, hypertension, hemihypertrophy', 'Correct. Avoid repeated palpation.', true],
      ['Neuroblastoma', 'Child usually ill, mass crosses midline, calcifications.'],
      ['Hydronephrosis', 'Ultrasound distinguishes.'],
    ]],
  },
  model: {
    junior: {
      layers: [['early', 'Leftover baby kidney cells', 'Should have matured.'], ['grow', 'They keep growing into a tumor', 'Inside the kidney.'], ['signs', 'Lump, blood in urine, high blood pressure', 'Kidney signals.'], ['syndrome', 'Some kids have a body-size difference that raises risk', 'Hemihypertrophy.']],
      clues: [['lump', 'Smooth side lump', 'grow', 'Kidney tumor.'], ['pink', 'Pink urine', 'signs', 'Bleeding in kidney.'], ['bp', 'High blood pressure', 'signs', 'Renin from kidney.'], ['leg', 'One bigger leg', 'syndrome', 'Risk marker.'], ['us', 'Ultrasound: mass inside kidney', 'early', 'From the kidney itself.']],
      wrap: 'Leftover immature kidney cells in Delphine’s kidney kept growing into a tumor. It caused a lump, blood in her urine and high blood pressure. Her bigger leg is a clue to a higher-risk pattern.',
    },
    senior: {
      layers: [['nephro', 'Nephrogenic rests', 'Persistent embryonal tissue.'], ['wt1', 'WT1 and 11p15 changes', 'Beckwith-Wiedemann spectrum.'], ['triphasic', 'Triphasic histology', 'Blastemal, stromal, epithelial.'], ['stage', 'Staging by surgery', 'Lung is common metastatic site.']],
      clues: [['us', 'Intrarenal mass, claw sign', 'nephro', 'Renal origin.'], ['ivc', 'Check renal vein and IVC for tumor thrombus', 'stage', 'Surgery planning.'], ['hemi', 'Hemihypertrophy', 'wt1', '11p15 spectrum.'], ['path', 'Triphasic, favorable histology', 'triphasic', 'Good prognosis.'], ['ct', 'Chest CT clear', 'stage', 'No lung metastases.']],
      wrap: 'Your model predicts excellent cure with nephrectomy and chemotherapy for favorable histology, and kidney ultrasound screening for the other kidney given her syndrome.',
    },
  },
  ddx: {
    junior: { options: [
      ['wilms', 'Wilms tumor (kidney cancer)', 'leading', 'Well child, smooth lump, pink urine.'],
      ['nb', 'Neuroblastoma', 'possible', 'Usually sick child, crosses the middle.'],
      ['cyst', 'Kidney swelling from a blockage', 'possible', 'Ultrasound tells.'],
    ] },
    senior: { options: [
      ['wt', 'Wilms tumor', 'leading', 'Classic.'],
      ['nb', 'Neuroblastoma', 'possible', 'Adrenal, calcified.'],
      ['mcdk', 'Multicystic dysplastic kidney', 'possible', 'Cysts.'],
      ['mesoblastic', 'Congenital mesoblastic nephroma', 'unlikely', 'Infants under 6 months.'],
      ['rcc', 'Renal cell carcinoma', 'unlikely', 'Older children.'],
    ] },
  },
  labs: { r: [
    ['Urinalysis', 'Microscopic blood', '', 'negative', 'abnormal'],
    ['Creatinine', '0.3', 'mg/dL', '0.2–0.4', 'normal'],
    ['Abdominal ultrasound', 'Solid mass arising within left kidney; IVC clear', '', '—', 'abnormal'],
    ['Chest CT', 'No lung nodules', '', '—', 'normal'],
    ['Pathology after nephrectomy', 'Favorable histology Wilms tumor, stage I', '', '—', 'abnormal'],
  ] },
  decision: {
    junior: ['What happens next for Delphine?', [
      ['Surgery to remove the kidney with the tumor, then a short course of chemo, with check-ups on her other kidney', 'Exactly. One healthy kidney is enough.', true],
      ['Nothing; she feels fine', 'It will keep growing.'],
      ['Chemo for years', 'Most need only a short course.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Radical nephrectomy with lymph node sampling (COG approach), stage-based chemotherapy, BP control, genetic evaluation for overgrowth syndrome, surveillance ultrasounds of the remaining kidney', 'Correct.', true],
      ['Percutaneous biopsy first in every case', 'Avoided when resectable in COG approach because it upstages.'],
      ['Radiation to the abdomen for stage I', 'Not needed for favorable histology stage I.'],
    ]],
    wrap: 'Delphine has her left kidney removed and a short chemo course. Her blood pressure normalizes. She goes home with her rubber duck and a surveillance schedule.',
  },
  debrief: {
    science: 'Wilms tumor comes from leftover embryonic kidney tissue that never fully matured. Some children have genetic syndromes, like overgrowth on one side, that raise the risk and call for regular ultrasound screening.',
    pearl: 'Well child with a smooth flank mass that stays on one side: Wilms. Sick child with a midline-crossing calcified mass and bone pain: neuroblastoma.',
    uncertainty: 'Approaches differ worldwide: some groups give chemotherapy before surgery. Both lead to high cure rates.',
    human: 'Delphine’s mom almost dismissed the lump. The team thanked her for trusting her instincts.',
    closing: 'Parents’ hands find many tumors first.',
  },
  founder: 'Teaching point: embryonic tumors, cancer predisposition syndromes, surveillance. Pairs with Chiamaka (neuroblastoma).',
});

export const OSTEOSARCOMA = makeCase({
  code: 'CASE-167', slug: 'osteosarcoma', room: 'blood-cancer-center',
  title: 'Knee Pain at Night', summary: 'Fourteen-year-old Brennan has knee pain that wakes him at night and a firm swelling above his knee. It isn’t a sports injury.',
  specialty: 'Pediatric Oncology', system: BC, minutes: [20, 30],
  patient: { name: 'Brennan Walsh', age: 14, concern: 'Knee pain that wakes him at night and swelling', interests: ['Basketball', 'Video editing'] },
  art: 'a tall 14-year-old white boy in basketball shorts sitting on an exam table in a blood and cancer center with a firm swelling above his left knee, an X-ray of the femur on a monitor, his mother and an orthopedic oncologist talking',
  opening: {
    scene: 'Brennan grew 4 inches this year. For two months his left knee has ached, first after basketball, now at night too. Ibuprofen barely helps. His coach thought it was a growth plate strain.',
    dialogue: 'It hurts more at night than after practice now.',
    narrator: 'Bone pain that wakes a child from sleep, with a firm lump, needs an X-ray.',
    narratorRole: 'Orthopedic oncologist',
  },
  history: {
    min: 3,
    q: [
      ['Does the pain wake you up?', 'Yes, most nights.', 'Night pain is a red flag.'],
      ['Did you injure it?', 'I can’t remember one.', 'Trauma may draw attention but isn’t the cause.'],
      ['Is it getting worse?', 'Yes, every week.', 'Progressive.'],
      ['Any fever, cough or weight loss?', 'No.', 'Systemic symptoms are less common.'],
      ['Have you ever had cancer or radiation, or does it run in the family?', 'My aunt had breast cancer at 30.', 'Li-Fraumeni syndrome raises sarcoma risk.'],
    ],
  },
  exam: {
    text: 'The oncologist examines Brennan.',
    f: [['Left lower thigh', 'Firm, tender, warm swelling above the knee', 'abnormal'], ['Knee motion', 'Slightly limited', 'abnormal'], ['Lymph nodes', 'Normal', 'normal'], ['Lungs', 'Clear', 'normal'], ['Temperature', 'Normal', 'normal']],
    junior: ['Which part of bone is often involved in teen bone cancer?', [
      ['The fast-growing ends of long bones near the knee', 'Right. Where bones grow fastest during growth spurts.', true],
      ['The skull', 'Less common.'],
      ['The fingers', 'Rare.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Probable osteosarcoma of the distal femoral metaphysis during the adolescent growth spurt', 'Correct.', true],
      ['Osgood-Schlatter disease', 'Pain at the tibial tubercle with activity; no night pain or mass.'],
      ['Osteomyelitis', 'Fever, CRP; imaging can overlap.'],
    ]],
  },
  model: {
    junior: {
      layers: [['growth', 'Bones grow fast in teens', 'Lots of cell division.'], ['error', 'A bone-making cell grows out of control', 'Osteosarcoma.'], ['tumor', 'The tumor makes messy bone', 'Lump and pain.'], ['spread', 'It can spread to lungs', 'So doctors check the chest.']],
      clues: [['spurt', 'Grew 4 inches this year', 'growth', 'Fast growth.'], ['night', 'Pain at night', 'tumor', 'Tumor pain.'], ['lump', 'Firm lump above knee', 'tumor', 'Mass.'], ['xray', '“Sunburst” on X-ray', 'error', 'Messy new bone.'], ['ct', 'Chest CT checks lungs', 'spread', 'Most common spread site.']],
      wrap: 'During Brennan’s growth spurt, a bone-making cell near his knee started growing out of control and making messy bone. That causes pain at night and a lump, and doctors check his lungs because that’s where it can spread.',
    },
    senior: {
      layers: [['osteoid', 'Malignant osteoid-producing cells', 'Metaphysis of long bones.'], ['tp53', 'TP53 and RB1 pathway alterations', 'Li-Fraumeni, hereditary retinoblastoma.'], ['local', 'Cortical destruction, periosteal reaction', 'Codman triangle, sunburst.'], ['mets', 'Hematogenous spread to lung', 'Most important prognostic factor.']],
      clues: [['xray', 'Sunburst and Codman triangle', 'local', 'Aggressive periosteal reaction.'], ['alp', 'High alkaline phosphatase', 'osteoid', 'Bone turnover.'], ['biopsy', 'Malignant osteoid on biopsy', 'osteoid', 'Diagnostic.'], ['fh', 'Aunt with early breast cancer', 'tp53', 'Consider Li-Fraumeni.'], ['ctchest', 'Chest CT negative', 'mets', 'Localized.']],
      wrap: 'Your model predicts good outcomes for localized disease with chemotherapy before and after limb-sparing surgery, with response (tumor necrosis) predicting prognosis.',
    },
  },
  ddx: {
    junior: { options: [
      ['os', 'Bone cancer (osteosarcoma)', 'leading', 'Night pain, lump near knee, growth spurt.'],
      ['ewing', 'Ewing sarcoma', 'possible', 'Another teen bone cancer.'],
      ['sports', 'Sports injury', 'possible', 'Usually improves with rest.'],
    ] },
    senior: { options: [
      ['os', 'Osteosarcoma', 'leading', 'Classic.'],
      ['es', 'Ewing sarcoma', 'possible', 'Diaphysis, onion skin, systemic symptoms.'],
      ['om', 'Osteomyelitis', 'possible', 'Fever.'],
      ['oo', 'Osteoid osteoma', 'possible', 'Night pain relieved by NSAIDs; small lesion.'],
      ['abc', 'Aneurysmal bone cyst', 'possible', 'Fluid levels on MRI.'],
    ] },
  },
  labs: { r: [
    ['Alkaline phosphatase', '560', 'U/L', '130–520 (teen boys)', 'high'],
    ['LDH', '420', 'U/L', '<300', 'high'],
    ['Knee X-ray', 'Destructive lesion in distal femur with sunburst pattern and Codman triangle', '', '—', 'abnormal'],
    ['MRI femur', 'Tumor in metaphysis with soft-tissue extension', '', '—', 'abnormal'],
    ['Chest CT', 'No nodules', '', '—', 'normal'],
    ['Biopsy (at sarcoma center)', 'High-grade osteosarcoma', '', '—', 'abnormal'],
  ] },
  decision: {
    junior: ['What happens next for Brennan?', [
      ['Chemo first to shrink it, surgery to remove the tumor and save his leg, then more chemo', 'Exactly. Many teens keep their leg.', true],
      ['Rest it for a month', 'This won’t heal with rest.'],
      ['Radiation only', 'Osteosarcoma doesn’t respond well to radiation.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Biopsy performed by the treating sarcoma surgeon, neoadjuvant MAP chemotherapy, limb-sparing resection, adjuvant chemo based on necrosis, genetic counseling for TP53, fertility and hearing monitoring', 'Correct.', true],
      ['Biopsy at a local hospital before referral', 'Poorly placed biopsy can compromise limb-sparing surgery.'],
      ['Amputation in every case', 'Limb salvage is usually possible.'],
    ]],
    wrap: 'Brennan’s tumor shows excellent response to chemo, and he keeps his leg with a metal implant. He edits a video diary of his treatment that his team shares with other patients.',
  },
  debrief: {
    science: 'Osteosarcoma starts in bone-forming cells and makes abnormal bone. It peaks during the teen growth spurt in the fastest-growing bones near the knee and shoulder. It most often spreads to the lungs.',
    pearl: 'Bone pain that wakes a child at night, gets steadily worse or comes with a lump: X-ray it. Refer to a sarcoma center before biopsy.',
    uncertainty: 'Outcomes for localized osteosarcoma haven’t improved much in decades; new targeted and immune treatments are being studied.',
    human: 'Brennan worried he’d never play again. A former patient who plays wheelchair basketball visited him.',
    closing: 'Growing pains don’t wake you up every night.',
  },
  founder: 'Teaching point: bone growth, periosteal reactions, cancer predisposition (Li-Fraumeni). Atlas: bone tumor comparison (osteosarcoma vs Ewing vs osteoid osteoma).',
});
