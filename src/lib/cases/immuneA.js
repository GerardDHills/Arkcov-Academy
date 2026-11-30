import { makeCase } from './kit';

// Immunology cases, part A: primary immunodeficiencies. Values are illustrative teaching values.

const II = 'Infection & Immunity';

export const SCID = makeCase({
  code: 'CASE-178', slug: 'scid', room: 'infection-immunity-clinic', emergency: true,
  title: 'The Newborn Screen That Called Back', summary: 'Baby Rafferty’s newborn screen flagged almost no T cells. He looks perfectly healthy. Acting before the first infection is the whole point.',
  specialty: 'Pediatric Immunology', system: II, minutes: [20, 30],
  patient: { name: 'Baby Rafferty Quinn', age: '10 days', concern: 'Abnormal newborn screen for immune deficiency', interests: [] },
  art: 'a healthy-looking 10-day-old white baby boy swaddled in his mother’s arms in an infection and immunity clinic, the parents wearing masks, an immunologist explaining a simple drawing of T cells and a thymus, calm and hopeful',
  opening: {
    scene: 'Rafferty was born at term and is feeding well. His newborn screen showed almost no TRECs, small DNA circles made when new T cells form. The family has a 2-year-old at daycare. An older brother of his mother died as a baby from “infections.”',
    dialogue: 'He looks so healthy. How can his immune system be missing?',
    narrator: 'Babies with severe combined immunodeficiency look normal at birth because they borrow antibodies from mom. Finding them before infections start saves lives.',
    narratorRole: 'Pediatric immunologist',
    speaker: 'Rafferty’s mother',
  },
  history: {
    min: 3, speaker: 'Rafferty’s mother',
    q: [
      ['Has he had any infections, rash or diarrhea?', 'No, nothing.', 'Diagnosed before infection, the ideal time.'],
      ['Did anyone in the family die young from infection?', 'My brother, as a baby.', 'X-linked SCID passes through mothers to sons.'],
      ['Has he had any vaccines?', 'Just hepatitis B.', 'Live vaccines like rotavirus must be avoided.'],
      ['Are you breastfeeding?', 'Yes.', 'CMV in breast milk can be a risk; check mom’s CMV status.'],
      ['Who else is in the home?', 'Our toddler goes to daycare.', 'Infection exposure needs planning.'],
    ],
  },
  exam: {
    text: 'The immunologist examines Rafferty.',
    f: [['Growth', 'Normal', 'normal'], ['Skin', 'No rash', 'normal'], ['Tonsils and lymph nodes', 'Not felt', 'note'], ['Thymus on chest X-ray', 'Not seen', 'abnormal'], ['General', 'Healthy-appearing', 'normal']],
    junior: ['Why does Rafferty look healthy if his immune system isn’t working?', [
      ['He still has antibodies from his mom that protect him for a few months', 'Right. That borrowed protection fades over time.', true],
      ['The test was wrong', 'It needs confirming, but it fits his family history.'],
      ['Babies don’t need immune systems', 'They very much do.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Probable SCID: absent TRECs, absent thymic shadow, maternal uncle with fatal infections (X-linked IL2RG likely)', 'Correct. Confirm with flow cytometry.', true],
      ['Prematurity-related low TRECs', 'He was term.'],
      ['Transient lymphopenia', 'Doesn’t explain absent thymus and family history.'],
    ]],
  },
  model: {
    junior: {
      layers: [['gene', 'A gene needed to build T cells is broken', 'On his X chromosome.'], ['thymus', 'The thymus can’t train T cells', 'No T cells.'], ['b', 'B cells can’t work without T-cell help', 'Combined deficiency.'], ['risk', 'Any germ could be dangerous', 'Even live vaccines.']],
      clues: [['trec', 'Almost no TRECs', 'thymus', 'No new T cells.'], ['uncle', 'Uncle died of infections', 'gene', 'Inherited.'], ['xray', 'No thymus on X-ray', 'thymus', 'Missing.'], ['flow', 'T cells nearly zero on flow', 'thymus', 'Confirmed.'], ['healthy', 'Healthy for now', 'risk', 'Mom’s antibodies protect for now.']],
      wrap: 'A gene Rafferty needs to build T cells is broken, so his thymus can’t make them, and his B cells can’t work without T-cell help. Mom’s antibodies protect him for now, but any germ could become dangerous.',
    },
    senior: {
      layers: [['il2rg', 'IL2RG (common gamma chain) defect', 'X-linked; T−B+NK−.'], ['signal', 'Failed cytokine signaling (IL-2, 4, 7, 9, 15, 21)', 'No T or NK development.'], ['bfunc', 'Nonfunctional B cells', 'No T-cell help.'], ['oi', 'Opportunistic infections', 'PJP, CMV, live vaccines.']],
      clues: [['flowp', 'T 30/µL, B normal, NK absent', 'il2rg', 'T−B+NK− phenotype.'], ['prolif', 'Absent proliferation to mitogens', 'signal', 'Nonfunctional.'], ['gen', 'IL2RG variant on gene panel', 'il2rg', 'Diagnostic.'], ['mat', 'Maternal T cells checked', 'bfunc', 'Engraftment.'], ['cmv', 'Mom CMV positive', 'oi', 'Hold breastfeeding.']],
      wrap: 'Your model predicts that protective isolation, PJP prophylaxis, IVIG and an early stem cell transplant (ideally before 3.5 months and before infection) give the best survival.',
    },
  },
  ddx: {
    junior: { options: [
      ['scid', 'Severe combined immune deficiency (SCID)', 'leading', 'No T cells, family history.'],
      ['digeorge', 'DiGeorge syndrome', 'possible', 'Can also lower T cells.'],
      ['error', 'Lab error', 'possible', 'Repeat and confirm.'],
    ] },
    senior: { options: [
      ['scid', 'X-linked SCID', 'leading', 'Classic.'],
      ['ada', 'ADA deficiency SCID', 'possible', 'T−B−NK−; metabolic.'],
      ['dg', 'Complete DiGeorge', 'possible', 'Hypocalcemia, heart defect.'],
      ['leaky', 'Leaky SCID or Omenn syndrome', 'possible', 'Rash, oligoclonal T cells.'],
      ['secondary', 'Secondary lymphopenia', 'possible', 'Chylothorax, gut losses.'],
    ] },
  },
  labs: { r: [
    ['TRECs (newborn screen)', 'Undetectable', '', 'present', 'low'],
    ['Absolute lymphocyte count', '0.9', '× 10³/µL', '2.5–8.5', 'low'],
    ['CD3 T cells', '30', '/µL', '>1500', 'low'],
    ['CD19 B cells', '650', '/µL', '300–2000', 'normal'],
    ['NK cells', '<10', '/µL', '>100', 'low'],
    ['Gene panel', 'IL2RG pathogenic variant', '', '—', 'abnormal'],
  ] },
  decision: {
    junior: ['What does Rafferty need?', [
      ['Protection from germs, no live vaccines, antibody infusions, and a stem cell transplant soon', 'Exactly. Transplant gives him a working immune system.', true],
      ['Normal baby care and daycare', 'Too risky.'],
      ['All vaccines right away', 'Live vaccines could make him very sick.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Protective isolation, no live vaccines (and none for household rotavirus without precautions), irradiated CMV-negative blood products, TMP-SMX prophylaxis, IVIG, hold breastfeeding if mom CMV positive, urgent HSCT referral', 'Correct.', true],
      ['Wait for first infection to confirm', 'Infection worsens transplant outcomes.'],
      ['Non-irradiated transfusions if needed', 'Risk of transfusion-associated GVHD.'],
    ]],
    wrap: 'Rafferty receives his sister’s matched stem cells at 9 weeks, before any infection. By his first birthday, his new T cells are working, and he gets his vaccines.',
  },
  debrief: {
    science: 'T cells develop in the thymus. In SCID, a gene needed for this is broken, so T cells don’t form. B cells can’t make good antibodies without T-cell help, so both arms of adaptive immunity fail.',
    pearl: 'Newborn screening for SCID uses TRECs. Babies look healthy at first because of maternal antibodies. Never give live vaccines or non-irradiated blood until SCID is excluded.',
    uncertainty: 'Gene therapy offers an option for some SCID types; long-term results are still being followed.',
    human: 'Rafferty’s mother grew up knowing her brother died young. A screening test gave her son a different story.',
    closing: 'The best time to treat SCID is before anyone knows he’s sick.',
  },
  founder: 'Teaching point: T and B cell development, newborn screening, public health. Future SVG: lymphocyte development map (thymus and marrow), original drawing.',
});

export const DIGEORGE = makeCase({
  code: 'CASE-179', slug: 'digeorge', room: 'newborn-nursery', emergency: true,
  title: 'Twitching, a Murmur and a Missing Shadow', summary: 'Newborn Lorenzo has a heart defect, low calcium and a small jaw. One tiny missing piece of chromosome 22 links them all.',
  specialty: 'Neonatology and Immunology', system: II, minutes: [20, 30],
  patient: { name: 'Baby Lorenzo Russo', age: '3 days', concern: 'Twitching, a heart murmur and low calcium', interests: [] },
  art: 'a 3-day-old Italian American newborn boy in a newborn nursery bassinet with a small jaw and low-set ears, a pulse oximeter on his foot, a cardiologist and geneticist talking with his parents',
  opening: {
    scene: 'Lorenzo was diagnosed before birth with a heart defect. On day 3 he has jittery movements and a brief seizure-like twitch. His calcium is low. The nurse notices his small jaw, hooded eyelids and ears set low.',
    dialogue: 'First his heart, now his calcium. Are these connected?',
    narrator: 'Heart, calcium and immune problems together point to structures that develop from the same embryonic region.',
    narratorRole: 'Neonatologist',
    speaker: 'Lorenzo’s father',
  },
  history: {
    min: 3, speaker: 'Lorenzo’s parents',
    q: [
      ['What heart defect was found before birth?', 'Truncus arteriosus.', 'Conotruncal defects are typical.'],
      ['Is he feeding well?', 'Milk comes out his nose sometimes.', 'Palate problems are common.'],
      ['Anyone in the family with heart defects, learning problems or cleft palate?', 'I had speech therapy and a heart murmur as a kid.', 'Can be inherited from a mildly affected parent.'],
      ['Has he had a seizure?', 'Twitching earlier today.', 'Hypocalcemia.'],
      ['Has he had blood transfusions?', 'Not yet, but surgery is planned.', 'Irradiated products needed until T cells checked.'],
    ],
  },
  exam: {
    text: 'The neonatologist examines Lorenzo.',
    f: [['Heart', 'Loud murmur', 'abnormal'], ['Face', 'Small jaw, hooded eyelids, low-set small ears', 'abnormal'], ['Palate', 'Submucous cleft suspected', 'abnormal'], ['Tone', 'Jittery, brisk reflexes', 'abnormal'], ['Chest X-ray', 'No thymus shadow', 'abnormal']],
    junior: ['Why might Lorenzo’s calcium be low?', [
      ['The small glands that control calcium (parathyroids) didn’t form fully', 'Right. They develop near the heart and thymus.', true],
      ['He drinks too much milk', 'Not the cause.'],
      ['Newborns always have low calcium', 'Not this low.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['22q11.2 deletion syndrome: conotruncal defect, hypoparathyroidism, thymic hypoplasia, palatal anomaly and facial features', 'Correct.', true],
      ['CHARGE syndrome', 'Overlaps, but coloboma and choanal atresia are key there.'],
      ['Isolated neonatal hypocalcemia', 'Doesn’t explain everything.'],
    ]],
  },
  model: {
    junior: {
      layers: [['deletion', 'A tiny piece of chromosome 22 is missing', '22q11.2.'], ['pouches', 'Pouches in the embryo build several organs', 'Third and fourth pharyngeal pouches.'], ['organs', 'Heart, thymus and calcium glands formed incompletely', 'Several problems at once.'], ['effects', 'Heart defect, low calcium, weak T cells', 'And palate.']],
      clues: [['fish', 'Missing piece on genetic test', 'deletion', '22q11.2 deletion.'], ['heart', 'Truncus arteriosus', 'organs', 'Heart outflow.'], ['ca', 'Low calcium', 'organs', 'Parathyroids.'], ['thymus', 'No thymus shadow', 'organs', 'Thymus.'], ['dad', 'Dad had speech therapy and murmur', 'deletion', 'Inherited.']],
      wrap: 'A tiny piece of chromosome 22 is missing. The embryo pouches that build the heart outflow, thymus and calcium glands formed incompletely, so Lorenzo has a heart defect, low calcium and fewer T cells.',
    },
    senior: {
      layers: [['tbx1', '22q11.2 deletion including TBX1', 'Autosomal dominant; often de novo.'], ['pharyng', '3rd and 4th pharyngeal pouch maldevelopment', 'Neural crest migration.'], ['pth', 'Hypoparathyroidism', 'Hypocalcemia, high phosphate.'], ['tcell', 'Thymic hypoplasia', 'Usually partial; rarely complete.']],
      clues: [['mlpa', 'Deletion on microarray', 'tbx1', 'Diagnostic.'], ['pthl', 'Low PTH with low calcium', 'pth', 'Hypoparathyroid.'], ['cd3', 'CD3 T cells 900', 'tcell', 'Partial.'], ['trec', 'Low TRECs', 'tcell', 'Screen.'], ['truncus', 'Truncus arteriosus', 'pharyng', 'Conotruncal.']],
      wrap: 'Your model predicts partial T-cell deficiency that improves with age; complete DiGeorge (no T cells) would need thymus transplantation.',
    },
  },
  ddx: {
    junior: { options: [
      ['dg', 'Missing piece of chromosome 22 (DiGeorge)', 'leading', 'Heart, calcium, thymus together.'],
      ['charge', 'CHARGE syndrome', 'possible', 'Another syndrome with heart defects.'],
      ['scid', 'SCID', 'possible', 'Low T cells, but no heart or calcium issues.'],
    ] },
    senior: { options: [
      ['22q', '22q11.2 deletion syndrome', 'leading', 'Classic.'],
      ['charge', 'CHARGE (CHD7)', 'possible', 'Coloboma, choanal atresia.'],
      ['dm', 'Maternal diabetes embryopathy', 'possible', 'Can cause similar heart defects.'],
      ['scid', 'SCID', 'possible', 'T−; no syndromic features.'],
    ] },
  },
  labs: { r: [
    ['Ionized calcium', '0.82', 'mmol/L', '1.1–1.4', 'low'],
    ['Phosphate', '9.4', 'mg/dL', '4.5–9.0', 'high'],
    ['PTH', 'Low', '', 'normal', 'low'],
    ['CD3 T cells', '900', '/µL', '>2500', 'low'],
    ['Chromosomal microarray', '22q11.2 deletion', '', '—', 'abnormal'],
    ['Echocardiogram', 'Truncus arteriosus', '', '—', 'abnormal'],
  ] },
  decision: {
    junior: ['What does Lorenzo need?', [
      ['Calcium medicine, heart surgery, special blood products and a team for his whole development', 'Exactly. Many specialists work together.', true],
      ['Only heart surgery', 'He has more needs than that.'],
      ['All live vaccines now', 'Wait until T cells are checked.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['IV calcium then calcitriol, irradiated CMV-safe blood for surgery, hold live vaccines pending T-cell function, cardiac repair, ENT/cleft, feeding, developmental and later psychiatric follow-up; test parents', 'Correct.', true],
      ['Thymus transplant now', 'Only for complete DiGeorge.'],
      ['Ignore T cells because count is partial', 'Assess before surgery and vaccines.'],
    ]],
    wrap: 'Lorenzo’s calcium normalizes and he has heart surgery with irradiated blood. His T cells rise by his first birthday. His dad is also found to have the deletion.',
  },
  debrief: {
    science: 'Several neck and chest structures form from embryonic pouches: the thymus, parathyroid glands and parts of the heart outflow. A missing piece of chromosome 22 disturbs that region, so problems appear together.',
    pearl: 'Conotruncal heart defect plus low calcium: check for 22q11.2 deletion. Remember irradiated blood until T cells are known.',
    uncertainty: 'People with 22q11.2 deletion have a higher risk of anxiety and psychosis later; how best to screen is evolving.',
    human: 'Lorenzo’s dad finally learned why he struggled with speech. One diagnosis explained two lives.',
    closing: 'When several organs share an origin, one cause can explain them all.',
  },
  founder: 'Teaching point: pharyngeal pouch embryology, calcium regulation. Atlas: CATCH-22 features (rewrite in own words). Pairs with heart batch truncus/TOF cases.',
});

export const WISKOTT = makeCase({
  code: 'CASE-180', slug: 'wiskott', room: 'infection-immunity-clinic',
  title: 'Eczema, Ear Infections and Tiny Platelets', summary: 'Toddler Hugo has bad eczema, keeps getting ear infections and bruises easily. His platelets are small and few.',
  specialty: 'Pediatric Immunology', system: II, minutes: [20, 30],
  patient: { name: 'Hugo Lefèvre', age: '18 months', concern: 'Eczema, frequent ear infections and bruising', interests: ['Stacking cups', 'Music'] },
  art: 'an 18-month-old white French boy with patches of eczema on his cheeks and arms and a few bruises on his legs sitting with his mother in an infection and immunity clinic, an immunologist holding a blood smear slide',
  opening: {
    scene: 'Hugo has had eczema since 3 months that won’t clear, six ear infections and two pneumonias. He bruises with small bumps and once had bloody diarrhea. His platelet count has been low on every test.',
    dialogue: 'Every time one thing gets better, something else starts.',
    narrator: 'Eczema, infections and low platelets in a boy form a classic trio.',
    narratorRole: 'Pediatric immunologist',
    speaker: 'Hugo’s mother',
  },
  history: {
    min: 3, speaker: 'Hugo’s mother',
    q: [
      ['How many infections has he had?', 'Six ear infections and two pneumonias.', 'Encapsulated bacteria.'],
      ['Any bleeding?', 'Bloody stools once, bruises everywhere.', 'Thrombocytopenia.'],
      ['Was he told he has ITP?', 'Yes, but steroids didn’t help.', 'Misdiagnosis is common.'],
      ['Any boys on your side with similar problems?', 'My cousin died young.', 'X-linked.'],
      ['When did eczema start?', 'Around 3 months.', 'Early, severe eczema.'],
    ],
  },
  exam: {
    text: 'The immunologist examines Hugo.',
    f: [['Skin', 'Widespread eczema, some infected patches', 'abnormal'], ['Petechiae and bruises', 'Present on legs', 'abnormal'], ['Ears', 'Right eardrum bulging', 'abnormal'], ['Growth', 'Low', 'low']],
    junior: ['Which three problems together point to one diagnosis?', [
      ['Eczema, many infections and low, small platelets', 'Right. That’s the classic trio.', true],
      ['Eczema, asthma and hay fever', 'That’s the atopic triad.'],
      ['Fever, rash and joint pain', 'Not this pattern.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Wiskott-Aldrich syndrome: eczema, recurrent infections, microthrombocytopenia (low MPV), X-linked', 'Correct.', true],
      ['ITP', 'ITP has normal or large platelets and no immune deficiency.'],
      ['Hyper-IgE syndrome', 'Eczema and infections, but normal platelets.'],
    ]],
  },
  model: {
    junior: {
      layers: [['gene', 'The WAS gene on the X chromosome is broken', 'Boys affected.'], ['skeleton', 'Blood cells can’t build their inner skeleton', 'Actin cytoskeleton.'], ['plt', 'Platelets are small and few', 'Bleeding.'], ['immune', 'Immune cells can’t move and work well', 'Infections and eczema.']],
      clues: [['cousin', 'Cousin died young', 'gene', 'X-linked.'], ['mpv', 'Tiny platelets', 'plt', 'Small and few.'], ['steroids', 'Didn’t respond to ITP treatment', 'plt', 'Not ITP.'], ['ears', 'Many ear infections', 'immune', 'Weak defenses.'], ['ecz', 'Severe eczema', 'immune', 'Immune imbalance.']],
      wrap: 'Hugo’s WAS gene is broken, so his blood cells can’t build their inner skeleton. His platelets come out small and few, and his immune cells can’t work well, causing infections and eczema.',
    },
    senior: {
      layers: [['wasp', 'WASP deficiency', 'Actin polymerization in hematopoietic cells.'], ['micro', 'Microthrombocytopenia', 'Low MPV; splenic destruction.'], ['humoral', 'Poor polysaccharide antibody responses', 'Low IgM, high IgA and IgE.'], ['later', 'Autoimmunity and lymphoma risk', 'Rises with age.']],
      clues: [['mpvlab', 'MPV 5', 'micro', 'Small platelets.'], ['igs', 'Low IgM, high IgA and IgE', 'humoral', 'Classic pattern.'], ['pneumo', 'Poor pneumococcal polysaccharide response', 'humoral', 'Functional.'], ['flow', 'Absent WASP on flow', 'wasp', 'Diagnostic.'], ['blood', 'Bloody diarrhea', 'micro', 'Bleeding.']],
      wrap: 'Your model predicts that stem cell transplant (or gene therapy) can cure the immune and platelet problems, with IVIG and antibiotics bridging until then.',
    },
  },
  ddx: {
    junior: { options: [
      ['was', 'Wiskott-Aldrich syndrome', 'leading', 'Eczema, infections, tiny platelets.'],
      ['itp', 'ITP', 'possible', 'Low platelets, but normal size and no infections.'],
      ['eczema', 'Just bad eczema', 'unlikely', 'Doesn’t explain platelets.'],
    ] },
    senior: { options: [
      ['was', 'Wiskott-Aldrich syndrome', 'leading', 'Classic.'],
      ['xlt', 'X-linked thrombocytopenia', 'possible', 'Milder WAS variant.'],
      ['hies', 'Hyper-IgE syndrome', 'possible', 'Normal platelets.'],
      ['itp', 'ITP', 'possible', 'Large platelets.'],
      ['dock8', 'DOCK8 deficiency', 'possible', 'Viral skin infections.'],
    ] },
  },
  labs: { r: [
    ['Platelets', '28', '× 10³/µL', '150–450', 'low'],
    ['Mean platelet volume', '5.0', 'fL', '7–11', 'low'],
    ['IgM', 'Low', '', 'normal', 'low'],
    ['IgA and IgE', 'High', '', 'normal', 'high'],
    ['WASP protein (flow)', 'Absent', '', 'present', 'abnormal'],
    ['WAS gene', 'Pathogenic variant', '', '—', 'abnormal'],
  ] },
  decision: {
    junior: ['What could cure Hugo?', [
      ['A stem cell transplant (or gene therapy), with antibody infusions and antibiotics until then', 'Exactly. New blood cells fix both platelets and immunity.', true],
      ['More steroids', 'They didn’t help.'],
      ['Only skin cream', 'Treats just one part.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['IVIG, antibiotic prophylaxis, eczema care, platelet transfusions for bleeding, HSCT from matched donor (gene therapy where available); avoid splenectomy if transplant planned', 'Correct.', true],
      ['Splenectomy first', 'Raises infection risk; generally avoided before HSCT.'],
      ['Observation', 'Risks bleeding, infection and lymphoma.'],
    ]],
    wrap: 'Hugo receives a matched unrelated stem cell transplant. A year later, his platelets are normal, his eczema is gone and he’s infection-free.',
  },
  debrief: {
    science: 'WASP helps blood cells reshape their inner skeleton so they can move, signal and form normally. Without it, platelets are small and few, and immune cells struggle to fight infection.',
    pearl: 'Boy with eczema, recurrent infections and low platelets that are small: Wiskott-Aldrich. Always look at platelet size.',
    uncertainty: 'Gene therapy for WAS shows promise; platelet recovery is sometimes incomplete.',
    human: 'Hugo’s mom had been told it was “just bad luck.” Putting the pieces together changed his future.',
    closing: 'Patterns beat isolated findings.',
  },
  founder: 'Teaching point: cytoskeleton in immune cells, X-linked disorders, platelet size as a clue. Pairs with Cruz (hemophilia) on platelet vs factor bleeding.',
});

export const ATAXIA_TEL = makeCase({
  code: 'CASE-181', slug: 'ataxia-tel', room: 'infection-immunity-clinic',
  title: 'Wobbly Walking and Red Eyes', summary: 'Seven-year-old Saoirse wobbles more each year, has red threadlike vessels in her eyes and keeps getting sinus infections.',
  specialty: 'Pediatric Immunology and Neurology', system: II, minutes: [20, 30],
  patient: { name: 'Saoirse Byrne', age: 7, concern: 'Worsening clumsiness, frequent sinus infections and red eyes', interests: ['Irish dance (before)', 'Audiobooks'] },
  art: 'a 7-year-old white Irish girl with fine red threadlike blood vessels in the whites of her eyes sitting in a wheelchair-accessible infection and immunity clinic, holding headphones, her mother beside her, a neurologist and immunologist together',
  opening: {
    scene: 'Saoirse walked a bit late and was always unsteady. Now she falls often and had to stop Irish dancing. Her speech is slurred, she has many sinus infections and her eyes have red streaks that don’t go away.',
    dialogue: 'She used to dance. Now she can barely walk across the room.',
    narrator: 'A progressive movement disorder plus immune deficiency and visible eye vessels points to a DNA repair problem.',
    narratorRole: 'Pediatric neurologist',
    speaker: 'Saoirse’s mother',
  },
  history: {
    min: 3, speaker: 'Saoirse’s mother',
    q: [
      ['When did the wobbling start?', 'When she started walking.', 'Early-onset ataxia.'],
      ['Is it getting worse?', 'Yes, every year.', 'Progressive.'],
      ['How often does she get sick?', 'Sinus and lung infections every few months.', 'Immunodeficiency.'],
      ['When did the eye streaks appear?', 'Around age 5.', 'Telangiectasias appear after ataxia.'],
      ['Any family cancers?', 'My aunt had breast cancer young.', 'ATM carriers have higher breast cancer risk.'],
    ],
  },
  exam: {
    text: 'The team examines Saoirse.',
    f: [['Eyes', 'Thin red vessels on the whites', 'abnormal'], ['Walking', 'Wide-based, unsteady', 'abnormal'], ['Eye movements', 'Hard to start moving eyes to a target', 'abnormal'], ['Speech', 'Slurred', 'abnormal'], ['Sinuses', 'Tender, thick drainage', 'abnormal']],
    junior: ['Why is this called a DNA repair disease?', [
      ['Her cells can’t fix broken DNA well, which affects nerve cells, immune cells and raises cancer risk', 'Right. One repair tool, many effects.', true],
      ['It’s caused by an infection', 'It’s genetic.'],
      ['It only affects muscles', 'It affects many systems.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Ataxia-telangiectasia: progressive cerebellar ataxia, oculomotor apraxia, ocular telangiectasias, sinopulmonary infections', 'Correct. Check AFP.', true],
      ['Friedreich ataxia', 'Later onset, no immune deficiency.'],
      ['Cerebral palsy', 'Not progressive.'],
    ]],
  },
  model: {
    junior: {
      layers: [['atm', 'The ATM gene is broken', 'It detects DNA damage.'], ['repair', 'Cells can’t fix broken DNA', 'Damage piles up.'], ['brain', 'Balance cells in the cerebellum slowly fail', 'Wobbling.'], ['immune', 'Immune cells and antibodies are weaker', 'Infections.']],
      clues: [['wobble', 'Worsening wobbling', 'brain', 'Cerebellum.'], ['eyes', 'Red eye streaks', 'atm', 'Telangiectasias.'], ['sinus', 'Many sinus infections', 'immune', 'Weak defenses.'], ['afp', 'High AFP', 'atm', 'A known marker.'], ['aunt', 'Aunt with early breast cancer', 'repair', 'Carrier cancer risk.']],
      wrap: 'Saoirse’s ATM gene, which senses broken DNA, doesn’t work. Damage builds up in balance cells of her cerebellum and in immune cells, causing wobbling and infections, and raising cancer risk.',
    },
    senior: {
      layers: [['atmk', 'ATM kinase deficiency', 'Autosomal recessive.'], ['dsb', 'Defective double-strand break response', 'Radiosensitivity.'], ['purk', 'Purkinje cell degeneration', 'Cerebellar atrophy.'], ['imm', 'Humoral and cellular deficiency', 'Low IgA, IgG2; lymphopenia.'], ['ca', 'Lymphoma and leukemia risk', 'Avoid radiation.']],
      clues: [['afpl', 'AFP elevated', 'atmk', 'Biomarker.'], ['iga', 'Low IgA and IgG2', 'imm', 'Humoral.'], ['mri', 'Cerebellar atrophy', 'purk', 'Neurodegeneration.'], ['ksens', 'Increased radiosensitivity', 'dsb', 'Cells.'], ['gene', 'Biallelic ATM variants', 'atmk', 'Diagnostic.']],
      wrap: 'Your model predicts progressive neurologic decline, need for infection prevention (IVIG if needed), cancer surveillance avoiding ionizing radiation, and pulmonary care.',
    },
  },
  ddx: {
    junior: { options: [
      ['at', 'Ataxia-telangiectasia', 'leading', 'Wobbling, red eye streaks, infections.'],
      ['cp', 'Cerebral palsy', 'unlikely', 'Doesn’t get worse over time.'],
      ['tumor', 'Brain tumor', 'possible', 'Can cause wobbling; MRI checks.'],
    ] },
    senior: { options: [
      ['at', 'Ataxia-telangiectasia', 'leading', 'Classic.'],
      ['fa', 'Friedreich ataxia', 'possible', 'Later onset, cardiomyopathy.'],
      ['aoa', 'Ataxia with oculomotor apraxia', 'possible', 'No telangiectasias, low albumin.'],
      ['tumor', 'Posterior fossa tumor', 'possible', 'Headache, vomiting.'],
    ] },
  },
  labs: { r: [
    ['Alpha-fetoprotein', '180', 'ng/mL', '<10', 'high'],
    ['IgA', 'Low', '', 'normal', 'low'],
    ['IgG2', 'Low', '', 'normal', 'low'],
    ['Lymphocytes', 'Low', '', 'normal', 'low'],
    ['Brain MRI', 'Cerebellar atrophy', '', '—', 'abnormal'],
    ['ATM gene', 'Two pathogenic variants', '', '—', 'abnormal'],
  ] },
  decision: {
    junior: ['What helps Saoirse live well?', [
      ['Therapy for movement and speech, infection prevention, avoiding unneeded X-rays, and cancer checks', 'Exactly. A team focused on her quality of life.', true],
      ['A cure with surgery', 'There’s no surgical cure.'],
      ['Lots of CT scans to monitor', 'Radiation is especially harmful for her.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['PT/OT/speech, IVIG if antibody deficiency and infections, pulmonary hygiene, minimize ionizing radiation (prefer MRI/ultrasound), cancer surveillance, carrier counseling for parents (breast cancer risk)', 'Correct.', true],
      ['Standard-dose radiation therapy for any cancer', 'Dangerous radiosensitivity.'],
      ['No infection prevention', 'Infections drive lung damage.'],
    ]],
    wrap: 'Saoirse starts IVIG and her infections drop. She learns to use a power chair and joins an adaptive dance class. Her mother begins breast cancer screening.',
  },
  debrief: {
    science: 'ATM is a sensor that detects broken DNA and calls in repair. Without it, damage builds up. Nerve cells in the cerebellum slowly die, immune cell development falters, and cells are prone to becoming cancerous.',
    pearl: 'Progressive ataxia starting in toddlerhood plus eye telangiectasias and sinopulmonary infections: check AFP and immunoglobulins.',
    uncertainty: 'No treatment yet slows the neurologic decline; several approaches are in research.',
    human: 'Saoirse misses dancing deeply. Her team helped her find a new way to move to music.',
    closing: 'One broken repair tool can touch every part of a life.',
  },
  founder: 'Teaching point: DNA repair, radiosensitivity, cancer predisposition. Pairs with Benny (acute cerebellar ataxia) to contrast acute vs progressive ataxia.',
});

export const BRUTON = makeCase({
  code: 'CASE-182', slug: 'bruton', room: 'infection-immunity-clinic',
  title: 'No Tonsils, Many Pneumonias', summary: 'Four-year-old Kieran has had three pneumonias and several ear infections since his first birthday. He has no tonsils to see. His B cells never showed up.',
  specialty: 'Pediatric Immunology', system: II, minutes: [15, 25],
  patient: { name: 'Kieran Murphy', age: 4, concern: 'Repeated pneumonia and ear infections', interests: ['Fire trucks', 'Jumping on trampolines'] },
  art: 'a 4-year-old white boy wearing a fire-helmet hat sitting on an exam table in an infection and immunity clinic, a doctor with a tongue depressor looking at his throat, his father holding his hand, an IVIG infusion pole in the corner',
  opening: {
    scene: 'Kieran was healthy until about 9 months old. Since then, he has had three pneumonias and many ear infections, each needing antibiotics. His doctor noticed he has almost no tonsils and no lymph nodes in his neck.',
    dialogue: 'He was fine as a baby. Then it started and never stopped.',
    narrator: 'Infections that begin as mom’s antibodies fade, with missing tonsils, point to a lack of B cells.',
    narratorRole: 'Pediatric immunologist',
    speaker: 'Kieran’s father',
  },
  history: {
    min: 3, speaker: 'Kieran’s father',
    q: [
      ['When did the infections start?', 'Around 9 months.', 'Maternal IgG has waned.'],
      ['What kinds of germs?', 'Pneumococcus in his blood once.', 'Encapsulated bacteria.'],
      ['Any problems with viruses like chickenpox?', 'He had chickenpox normally.', 'T cells handle most viruses.'],
      ['Any boys in the family with similar problems?', 'My wife’s brother gets monthly infusions.', 'X-linked.'],
      ['Did he get oral polio vaccine abroad?', 'No.', 'Live vaccines can be dangerous.'],
    ],
  },
  exam: {
    text: 'The immunologist examines Kieran.',
    f: [['Tonsils', 'Barely visible', 'abnormal'], ['Lymph nodes', 'Not felt', 'abnormal'], ['Lungs', 'Some crackles at the right base', 'abnormal'], ['Growth', 'Low-normal', 'note']],
    junior: ['Why might Kieran have tiny tonsils?', [
      ['Tonsils are full of B cells, and he doesn’t have many', 'Right. No B cells, tiny tonsils.', true],
      ['They were removed', 'He hasn’t had surgery.'],
      ['Kids don’t have tonsils', 'They do.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['X-linked agammaglobulinemia: infections with encapsulated bacteria after 6 months, absent tonsils and nodes, maternal uncle on IVIG', 'Correct.', true],
      ['Transient hypogammaglobulinemia of infancy', 'B cells would be present.'],
      ['CVID', 'Usually later onset with B cells present.'],
    ]],
  },
  model: {
    junior: {
      layers: [['btk', 'The BTK gene on the X is broken', 'B cells can’t grow up.'], ['nob', 'Almost no B cells', 'In blood, tonsils, nodes.'], ['noab', 'Almost no antibodies', 'Can’t tag bacteria.'], ['infect', 'Bacterial infections keep coming', 'Ears, lungs, blood.']],
      clues: [['uncle', 'Uncle gets monthly infusions', 'btk', 'X-linked.'], ['nine', 'Started at 9 months', 'noab', 'Mom’s antibodies faded.'], ['tonsil', 'Tiny tonsils', 'nob', 'No B cells.'], ['flow', 'B cells nearly zero', 'nob', 'Confirmed.'], ['pneumo', 'Pneumococcus in blood', 'infect', 'Bacteria.']],
      wrap: 'Kieran’s BTK gene is broken, so his B cells never mature. Without B cells, he makes almost no antibodies to tag bacteria, so infections started once his mom’s antibodies faded.',
    },
    senior: {
      layers: [['btkk', 'Bruton tyrosine kinase deficiency', 'Pre-B cell arrest in marrow.'], ['agamma', 'Panhypogammaglobulinemia', 'All isotypes low.'], ['encap', 'Encapsulated bacterial infections', 'Opsonization fails.'], ['entero', 'Enteroviral meningoencephalitis risk', 'Live polio vaccine danger.']],
      clues: [['cd19', 'CD19 B cells under 1%', 'btkk', 'Absent B cells.'], ['igg', 'IgG 80, IgA and IgM undetectable', 'agamma', 'All low.'], ['vax', 'No response to vaccines', 'agamma', 'Functional.'], ['strep', 'Pneumococcal bacteremia', 'encap', 'Typical organism.'], ['ct', 'Early bronchiectasis on CT', 'encap', 'Lung damage.']],
      wrap: 'Your model predicts that lifelong immunoglobulin replacement will sharply cut infections and protect his lungs.',
    },
  },
  ddx: {
    junior: { options: [
      ['xla', 'Missing B cells (X-linked agammaglobulinemia)', 'leading', 'Uncle on infusions, tiny tonsils.'],
      ['normal', 'Normal daycare illnesses', 'unlikely', 'Pneumonias and blood infection aren’t normal.'],
      ['cf', 'Cystic fibrosis', 'possible', 'Can cause lung infections.'],
    ] },
    senior: { options: [
      ['xla', 'X-linked agammaglobulinemia', 'leading', 'Classic.'],
      ['thi', 'Transient hypogammaglobulinemia', 'possible', 'B cells present, recovers.'],
      ['cvid', 'CVID', 'possible', 'Older, B cells present.'],
      ['hyperigm', 'Hyper-IgM syndrome', 'possible', 'High IgM, PJP.'],
      ['cf', 'Cystic fibrosis', 'possible', 'Sweat test.'],
    ] },
  },
  labs: { r: [
    ['IgG', '80', 'mg/dL', '460–1240', 'low'],
    ['IgA', '<7', 'mg/dL', '20–160', 'low'],
    ['IgM', '<5', 'mg/dL', '40–180', 'low'],
    ['CD19 B cells', '<1', '%', '10–30', 'low'],
    ['T cells', 'Normal', '', 'normal', 'normal'],
    ['BTK gene', 'Pathogenic variant', '', '—', 'abnormal'],
  ] },
  decision: {
    junior: ['What helps Kieran?', [
      ['Regular antibody infusions (IVIG or under the skin) for life, and no live vaccines', 'Exactly. Borrowed antibodies do the job his body can’t.', true],
      ['Antibiotics forever instead', 'Less effective than replacing antibodies.'],
      ['More vaccines', 'He can’t respond to them.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['IVIG or SCIG replacement aiming for trough IgG to prevent infections, avoid live vaccines, treat infections promptly, monitor lungs; carrier testing for mother and sisters', 'Correct.', true],
      ['Stem cell transplant first-line', 'Not standard for XLA.'],
      ['Live oral polio vaccine', 'Can cause paralytic disease.'],
    ]],
    wrap: 'Kieran starts weekly subcutaneous immunoglobulin at home. A year later, he’s had only one cold and is jumping on trampolines.',
  },
  debrief: {
    science: 'B cells grow up in the bone marrow and become antibody factories. BTK is a signaling enzyme needed for that growth. Without it, B cells stall early and antibodies are nearly absent.',
    pearl: 'Bacterial infections starting after 6 months, absent tonsils and nodes, and a boy: check immunoglobulins and B cells.',
    uncertainty: 'Even with replacement, some people with XLA develop chronic lung disease; best monitoring is debated.',
    human: 'Kieran’s uncle visited to show him how infusions work. Seeing someone thrive helped.',
    closing: 'Sometimes we lend the body what it can’t make.',
  },
  founder: 'Teaching point: B cell development, maternal IgG half-life, immunoglobulin replacement. Atlas: “warning signs of primary immunodeficiency” rewritten in own words.',
});
