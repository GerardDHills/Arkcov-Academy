import { makeCase } from './kit';

// Immunology cases, part B: phagocyte, complement and antibody disorders. Values are illustrative teaching values.

const II = 'Infection & Immunity';

export const CGD = makeCase({
  code: 'CASE-183', slug: 'cgd', room: 'infection-immunity-clinic',
  title: 'Abscesses That Keep Coming Back', summary: 'Eight-year-old Rashid has had a liver abscess, swollen neck nodes that drained pus, and now a lung infection with an unusual mold. His white cells can’t make their chemical weapons.',
  specialty: 'Pediatric Immunology', system: II, minutes: [20, 30],
  patient: { name: 'Rashid Al-Amin', age: 8, concern: 'Repeated abscesses and a lung infection', interests: ['Robotics', 'Falcons'] },
  art: 'an 8-year-old Arab boy sitting in an infection and immunity clinic with a small healed scar on his neck, a chest CT on the monitor showing a lung nodule, an immunologist and his father looking at a lab report',
  opening: {
    scene: 'Rashid had draining neck lymph nodes at age 3, a liver abscess at 6 and now a cough with a lung nodule growing Aspergillus. His family helps on a farm and he loves cleaning the barn.',
    dialogue: 'Every year it’s a different abscess in a different place.',
    narrator: 'Repeated deep abscesses with unusual organisms point to white cells that can’t kill what they swallow.',
    narratorRole: 'Pediatric immunologist',
    speaker: 'Rashid’s father',
  },
  history: {
    min: 3, speaker: 'Rashid’s father',
    q: [
      ['What germs have grown from his abscesses?', 'Staph, Serratia, and now a mold.', 'Catalase-positive organisms.'],
      ['Is he around hay or mulch?', 'He cleans the barn and hay.', 'Aspergillus exposure.'],
      ['Are the parents related?', 'We are cousins.', 'Autosomal recessive forms are more common with consanguinity.'],
      ['Any bowel problems?', 'Some diarrhea and belly pain.', 'Granulomatous colitis occurs.'],
      ['Any family members with similar problems?', 'No.', 'Can still be inherited.'],
    ],
  },
  exam: {
    text: 'The immunologist examines Rashid.',
    f: [['Neck', 'Scars from old drained nodes', 'note'], ['Liver', 'Slightly enlarged', 'abnormal'], ['Lungs', 'Crackles at left base', 'abnormal'], ['Growth', 'Below average', 'low'], ['Temperature', '38.1 °C', 'high']],
    junior: ['What do neutrophils usually do after swallowing bacteria?', [
      ['Make a chemical burst, like bleach, to kill them', 'Right. Rashid’s cells can swallow but can’t make that burst.', true],
      ['Let them go', 'No.'],
      ['Make antibodies', 'That’s B cells.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Chronic granulomatous disease: recurrent deep catalase-positive infections (S. aureus, Serratia, Aspergillus), granulomas, colitis', 'Correct. Do a DHR test.', true],
      ['Hyper-IgE syndrome', 'Cold abscesses, eczema, but different organisms and high IgE.'],
      ['XLA', 'Sinopulmonary encapsulated infections, not deep abscesses.'],
    ]],
  },
  model: {
    junior: {
      layers: [['nadph', 'NADPH oxidase, the “bleach maker,” is broken', 'In neutrophils.'], ['swallow', 'Neutrophils swallow germs but can’t kill some', 'Germs survive inside.'], ['wall', 'The body walls off surviving germs', 'Granulomas and abscesses.'], ['infect', 'Unusual germs cause deep infections', 'Mold, Serratia.']],
      clues: [['dhr', 'DHR test shows no burst', 'nadph', 'No bleach.'], ['abscess', 'Liver abscess', 'wall', 'Walled off.'], ['mold', 'Aspergillus in lungs', 'infect', 'Unusual germ.'], ['nodes', 'Draining neck nodes', 'swallow', 'Germs survived.'], ['barn', 'Hay and barn exposure', 'infect', 'Mold source.']],
      wrap: 'Rashid’s neutrophils can swallow germs but can’t make the bleach-like burst to kill certain ones. The germs survive, so his body walls them off into abscesses and granulomas.',
    },
    senior: {
      layers: [['nox', 'NADPH oxidase defect', 'X-linked CYBB or autosomal recessive.'], ['ros', 'Absent respiratory burst', 'No superoxide.'], ['catalase', 'Catalase-positive organisms survive', 'They destroy their own H2O2.'], ['gran', 'Granuloma formation', 'Colitis, obstruction.']],
      clues: [['dhrl', 'Absent DHR oxidation', 'ros', 'Diagnostic.'], ['org', 'S. aureus, Serratia, Burkholderia, Aspergillus', 'catalase', 'Catalase-positive.'], ['geno', 'Autosomal recessive NCF1 variant', 'nox', 'Consanguinity.'], ['col', 'Granulomatous colitis on biopsy', 'gran', 'Inflammation.'], ['ct', 'Lung nodule', 'catalase', 'Fungal.']],
      wrap: 'Your model predicts that prophylaxis with TMP-SMX and itraconazole, avoiding hay and mulch, treating infections aggressively and considering HSCT will reduce serious infections.',
    },
  },
  ddx: {
    junior: { options: [
      ['cgd', 'Neutrophils without their “bleach” (CGD)', 'leading', 'Deep abscesses, unusual germs.'],
      ['tb', 'Tuberculosis', 'possible', 'Lung nodules and nodes.'],
      ['job', 'Hyper-IgE syndrome', 'possible', 'Abscesses with eczema.'],
    ] },
    senior: { options: [
      ['cgd', 'Chronic granulomatous disease', 'leading', 'Classic.'],
      ['hies', 'STAT3 hyper-IgE syndrome', 'possible', 'IgE very high.'],
      ['lad', 'Leukocyte adhesion deficiency', 'possible', 'No pus, high WBC.'],
      ['tb', 'Tuberculosis', 'possible', 'IGRA.'],
      ['ibd', 'Crohn disease', 'possible', 'Colitis overlap.'],
    ] },
  },
  labs: { r: [
    ['DHR flow test (oxidative burst)', 'Absent', '', 'normal', 'abnormal'],
    ['White cells', '14', '× 10³/µL', '4.5–13.5', 'high'],
    ['Immunoglobulins', 'High-normal', '', 'normal', 'normal'],
    ['Lung biopsy culture', 'Aspergillus fumigatus', '', '—', 'abnormal'],
    ['Genetic test', 'NCF1 pathogenic variants', '', '—', 'abnormal'],
  ] },
  decision: {
    junior: ['What helps Rashid?', [
      ['Medicines to treat and prevent infections, staying away from hay and mulch, and possibly a stem cell transplant', 'Exactly. Prevention plus a possible cure.', true],
      ['Just antibiotics when sick', 'He needs prevention too.'],
      ['Keep working in the barn', 'Mold exposure is dangerous for him.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Voriconazole for invasive aspergillosis, then daily TMP-SMX and itraconazole prophylaxis, consider interferon-gamma, avoid hay/mulch/compost, evaluate for HSCT', 'Correct.', true],
      ['IVIG alone', 'Antibodies aren’t the problem.'],
      ['Steroids for everything', 'Increase infection risk; used carefully for colitis.'],
    ]],
    wrap: 'Rashid recovers from the fungal pneumonia and starts prophylaxis. A matched donor is found, and he plans a transplant next spring. He takes up robotics instead of barn chores.',
  },
  debrief: {
    science: 'Neutrophils kill some germs by making an “oxidative burst,” a blast of chemicals similar to bleach. In CGD, the enzyme that starts this burst is broken, so certain germs survive inside the cells and the body walls them off.',
    pearl: 'Deep abscesses (liver, lungs, nodes) with unusual organisms like Serratia, Burkholderia or Aspergillus: test oxidative burst with DHR.',
    uncertainty: 'Transplant can cure CGD, but deciding when the benefits outweigh the risks is still debated.',
    human: 'Giving up the barn meant giving up time with his grandfather. The family found new ways to spend time together.',
    closing: 'A cell that swallows but can’t digest still needs help.',
  },
  founder: 'Teaching point: phagocyte killing mechanisms, catalase-positive organisms. Atlas: phagocyte disorder comparison (CGD vs LAD vs Chediak-Higashi).',
});

export const LAD = makeCase({
  code: 'CASE-184', slug: 'lad', room: 'newborn-nursery', emergency: true,
  title: 'The Cord That Wouldn’t Fall Off', summary: 'Baby Ifeoma is 5 weeks old and her umbilical cord is still attached. Her belly button is red, but there’s no pus. Her white count is sky-high.',
  specialty: 'Neonatology and Immunology', system: II, minutes: [15, 25],
  patient: { name: 'Baby Ifeoma Nnamdi', age: '5 weeks', concern: 'Umbilical cord still attached with redness', interests: [] },
  art: 'a 5-week-old Nigerian baby girl lying in a newborn nursery bassinet, the umbilical cord stump still attached with red skin around it, a neonatologist looking at a very high white blood cell count on a monitor, her mother watching',
  opening: {
    scene: 'Ifeoma’s umbilical cord is still attached at 5 weeks; most fall off by 2 weeks. The skin around it is red and swollen, but there’s no pus. She had a skin infection on her thigh that also didn’t form pus.',
    dialogue: 'Her cord hasn’t fallen off and now the skin is red.',
    narrator: 'The cord falls off partly because neutrophils arrive and break it down. If they can’t leave the blood, the cord stays.',
    narratorRole: 'Neonatologist',
    speaker: 'Ifeoma’s mother',
  },
  history: {
    min: 3, speaker: 'Ifeoma’s mother',
    q: [
      ['When should the cord fall off?', 'The nurse said by two weeks.', 'Delayed separation is a clue.'],
      ['Has she had other infections?', 'A red patch on her thigh, no pus.', 'Infections without pus.'],
      ['Are you and her father related?', 'Distant cousins.', 'Autosomal recessive.'],
      ['Any babies in the family who died young?', 'A cousin, from infection.', 'Family history.'],
      ['Is she feeding?', 'Yes.', 'Currently stable.'],
    ],
  },
  exam: {
    text: 'The neonatologist examines Ifeoma.',
    f: [['Umbilicus', 'Cord attached; red, swollen skin; no pus', 'abnormal'], ['Thigh', 'Healing red patch, no pus', 'note'], ['Temperature', '37.9 °C', 'note'], ['Gums', 'Normal for age', 'normal']],
    junior: ['Why is there no pus even though there’s infection?', [
      ['Pus is made of neutrophils, and hers can’t leave the blood to reach the infection', 'Right. They’re stuck in traffic.', true],
      ['The infection is mild', 'It’s not mild.'],
      ['Babies never make pus', 'They usually do.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Leukocyte adhesion deficiency type 1: delayed cord separation, omphalitis without pus, marked neutrophilia', 'Correct. Check CD18 by flow.', true],
      ['Normal variation', 'Cord at 5 weeks with omphalitis isn’t normal.'],
      ['CGD', 'Would form pus and abscesses.'],
    ]],
  },
  model: {
    junior: {
      layers: [['glue', 'Neutrophils need “sticky hands” to leave blood vessels', 'CD18 integrins.'], ['missing', 'Ifeoma’s neutrophils lack them', 'Genetic.'], ['stuck', 'Neutrophils pile up in the blood', 'Very high white count.'], ['noinf', 'They can’t reach infections', 'No pus, slow healing.']],
      clues: [['cord', 'Cord still attached', 'noinf', 'Neutrophils didn’t arrive.'], ['nopus', 'Red skin, no pus', 'noinf', 'No neutrophils at the site.'], ['wbc', 'White count 55', 'stuck', 'Stuck in blood.'], ['cd18', 'CD18 missing on flow', 'missing', 'No sticky hands.'], ['cousin', 'Related parents', 'missing', 'Recessive gene.']],
      wrap: 'Ifeoma’s neutrophils are missing the sticky hands they need to leave blood vessels. They pile up in her blood but can’t reach infections, so there’s no pus and her cord never separated.',
    },
    senior: {
      layers: [['itgb2', 'ITGB2 mutation (CD18)', 'β2 integrin.'], ['adhesion', 'Failed firm adhesion to endothelium', 'Can’t bind ICAM-1.'], ['neutrophilia', 'Persistent neutrophilia', 'Even without infection.'], ['periodont', 'Later severe periodontitis', 'Poor wound healing.']],
      clues: [['flowl', 'CD18 under 2% on neutrophils', 'itgb2', 'Severe LAD-1.'], ['anc', 'ANC 40,000', 'neutrophilia', 'Marked.'], ['biopsy', 'No neutrophils in tissue', 'adhesion', 'Can’t migrate.'], ['cord', 'Delayed cord separation', 'adhesion', 'Classic.'], ['fam', 'Consanguinity', 'itgb2', 'Recessive.']],
      wrap: 'Your model predicts that severe LAD-1 needs stem cell transplant; antibiotics and wound care bridge to it.',
    },
  },
  ddx: {
    junior: { options: [
      ['lad', 'White cells that can’t leave the blood (LAD)', 'leading', 'Late cord, no pus, high count.'],
      ['infect', 'Simple belly button infection', 'possible', 'Usually has pus.'],
      ['normal', 'Normal delay', 'unlikely', 'Doesn’t explain no pus and high count.'],
    ] },
    senior: { options: [
      ['lad1', 'LAD type 1', 'leading', 'Classic.'],
      ['lad2', 'LAD type 2', 'possible', 'Bombay blood type, developmental delay.'],
      ['cgd', 'CGD', 'possible', 'Pus present.'],
      ['urachal', 'Urachal remnant', 'possible', 'Drainage; ultrasound.'],
    ] },
  },
  labs: { r: [
    ['White cells', '55', '× 10³/µL', '5–19', 'high'],
    ['Neutrophils', '40', '× 10³/µL', '1–9', 'high'],
    ['CD18 on neutrophils (flow)', '<2', '% of normal', '>90', 'low'],
    ['Umbilical swab', 'Staphylococcus aureus and E. coli', '', '—', 'abnormal'],
    ['ITGB2 gene', 'Pathogenic variants', '', '—', 'abnormal'],
  ] },
  decision: {
    junior: ['What could cure Ifeoma?', [
      ['A stem cell transplant to give her neutrophils with sticky hands, with antibiotics until then', 'Exactly.', true],
      ['Remove the cord and go home', 'Doesn’t fix the cause.'],
      ['Antibody infusions', 'Antibodies aren’t the problem.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['IV antibiotics for omphalitis, antibiotic prophylaxis, meticulous wound care, HLA typing and early HSCT for severe LAD-1', 'Correct.', true],
      ['G-CSF', 'Neutrophils are already high; the problem is migration.'],
      ['Observation', 'Severe LAD-1 is often fatal without transplant.'],
    ]],
    wrap: 'Ifeoma’s cord infection clears with IV antibiotics. Her brother is an HLA match, and she has a transplant at 5 months. Her new neutrophils make pus normally.',
  },
  debrief: {
    science: 'To fight infection, neutrophils roll along vessel walls, grab on firmly and squeeze through into the tissue. CD18 integrins are their grip. Without grip, neutrophils stay in the blood and can’t reach infections.',
    pearl: 'Cord still attached after 3 weeks, infections without pus, very high white count: think leukocyte adhesion deficiency.',
    uncertainty: 'Milder forms with some CD18 can be managed without transplant; long-term periodontal outcomes vary.',
    human: 'Ifeoma’s mother felt she’d cared for the cord wrong. The team explained it was her cells, not her care.',
    closing: 'Sometimes the problem isn’t the army, but whether it can reach the battle.',
  },
  founder: 'Teaching point: leukocyte extravasation (rolling, adhesion, transmigration). Future SVG: neutrophil extravasation steps (original drawing). Pairs with Rashid (CGD).',
});

export const HAE = makeCase({
  code: 'CASE-185', slug: 'hae', room: 'emergency-department', emergency: true,
  title: 'Swelling Without Hives', summary: 'Fifteen-year-old Margaux’s lip and tongue are swelling fast. No hives, no itch, and epinephrine didn’t help. Her mother has the same attacks.',
  specialty: 'Pediatric Emergency Medicine and Allergy', system: II, minutes: [15, 25],
  patient: { name: 'Margaux Dupont', age: 15, concern: 'Swollen lip and tongue, trouble swallowing', interests: ['Cello', 'Ballet'] },
  art: 'a 15-year-old white teen girl with a swollen upper lip and cheek sitting upright on an emergency department stretcher, no hives on her skin, a doctor preparing an IV medication, her mother calmly holding her hand',
  opening: {
    scene: 'Margaux had her wisdom teeth assessed at the dentist this morning. By afternoon, her lip, tongue and cheek are swelling and her voice sounds muffled. She has no hives or itch. Paramedics gave epinephrine with no improvement. She’s had belly pain attacks before.',
    dialogue: 'This happens to my mom too. Antihistamines never help.',
    narrator: 'Swelling without hives that doesn’t respond to epinephrine suggests a bradykinin problem, not a histamine problem.',
    narratorRole: 'Allergist',
  },
  history: {
    min: 3,
    q: [
      ['Any hives or itching?', 'No, it just swells.', 'Not histamine-driven.'],
      ['Did epinephrine or antihistamines help?', 'No.', 'Bradykinin-mediated.'],
      ['What triggered it?', 'Dental work today.', 'Procedures and trauma trigger attacks.'],
      ['Any belly pain attacks before?', 'Yes, days of severe cramping.', 'Bowel wall swelling.'],
      ['Are you on estrogen birth control?', 'I just started it.', 'Estrogen worsens HAE.'],
      ['Does anyone else have this?', 'My mom and grandma.', 'Autosomal dominant.'],
    ],
  },
  exam: {
    text: 'The emergency physician examines Margaux.',
    f: [['Lips, tongue and cheek', 'Swollen, not red', 'abnormal'], ['Skin', 'No hives', 'normal'], ['Voice', 'Muffled', 'abnormal'], ['Breathing', 'No stridor yet', 'note'], ['Oxygen', '99%', 'normal']],
    junior: ['Why didn’t the allergy medicines help?', [
      ['Her swelling comes from a different chemical (bradykinin), not histamine', 'Right. Different cause, different medicine.', true],
      ['She needed more', 'More won’t help this type.'],
      ['She’s allergic to the medicine', 'No.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Hereditary angioedema attack (C1 inhibitor deficiency) involving the upper airway; secure airway readiness and give HAE-specific therapy', 'Correct.', true],
      ['Anaphylaxis', 'No hives, no response to epinephrine.'],
      ['ACE-inhibitor angioedema', 'She isn’t on one.'],
    ]],
  },
  model: {
    junior: {
      layers: [['c1', 'Her body is low on a brake protein called C1 inhibitor', 'Inherited from mom.'], ['brady', 'Without the brake, bradykinin builds up', 'Triggered by dental work.'], ['leak', 'Bradykinin makes vessels leak', 'Fluid into tissues.'], ['swell', 'Deep swelling of lips, tongue or gut', 'No hives.']],
      clues: [['mom', 'Mom and grandma have it', 'c1', 'Inherited.'], ['dental', 'Dental work trigger', 'brady', 'Trigger.'], ['nohives', 'No hives or itch', 'leak', 'Not histamine.'], ['belly', 'Past belly pain attacks', 'swell', 'Gut swelling.'], ['c4', 'Low C4', 'c1', 'Screening test.']],
      wrap: 'Margaux is low on C1 inhibitor, a brake protein. Dental work set off a buildup of bradykinin, which makes vessels leak fluid into deep tissue, causing swelling without hives.',
    },
    senior: {
      layers: [['serping', 'SERPING1 variant', 'Autosomal dominant.'], ['c1inh', 'Low C1-INH level or function', 'Type I or II.'], ['kallikrein', 'Unchecked kallikrein-kinin system', 'Bradykinin excess.'], ['b2', 'Bradykinin B2 receptor activation', 'Vascular permeability.']],
      clues: [['c4l', 'Low C4 (even between attacks)', 'c1inh', 'Screening.'], ['c1l', 'Low C1-INH level and function', 'c1inh', 'Type I.'], ['est', 'New estrogen pill', 'kallikrein', 'Worsens attacks.'], ['tr', 'Dental trigger', 'kallikrein', 'Contact activation.'], ['epi', 'No response to epinephrine', 'b2', 'Not mast cell.']],
      wrap: 'Your model predicts response to C1-INH concentrate, icatibant or a kallikrein inhibitor within an hour; long-term prophylaxis and stopping estrogen will reduce attacks.',
    },
  },
  ddx: {
    junior: { options: [
      ['hae', 'Inherited swelling disorder (HAE)', 'leading', 'Family history, no hives, no response to allergy meds.'],
      ['anaph', 'Severe allergic reaction', 'cantmiss', 'Usually hives and responds to epinephrine.'],
      ['infect', 'Dental infection', 'possible', 'Would be red, painful, feverish.'],
    ] },
    senior: { options: [
      ['hae', 'Hereditary angioedema type I', 'leading', 'Classic.'],
      ['anaph', 'Anaphylaxis', 'cantmiss', 'Always considered first.'],
      ['acei', 'ACE inhibitor angioedema', 'unlikely', 'No ACE inhibitor.'],
      ['aae', 'Acquired C1-INH deficiency', 'unlikely', 'Older adults, lymphoma.'],
      ['ludwig', 'Ludwig angina', 'possible', 'Fever, floor of mouth.'],
    ] },
  },
  labs: { r: [
    ['C4', 'Low', '', 'normal', 'low'],
    ['C1 inhibitor level', '18', '% of normal', '>70', 'low'],
    ['C1 inhibitor function', 'Low', '', 'normal', 'low'],
    ['Tryptase', 'Normal', '', 'normal', 'normal'],
  ] },
  decision: {
    junior: ['What helps Margaux right now?', [
      ['A special medicine that replaces the brake protein or blocks bradykinin, with a team ready to protect her airway', 'Exactly. Then a plan to prevent attacks.', true],
      ['More epinephrine', 'Won’t help.'],
      ['Antihistamines and go home', 'Dangerous with throat swelling.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['IV C1-INH concentrate (or icatibant or ecallantide), airway team on standby, admit for observation; long-term prophylaxis (e.g., lanadelumab or berotralstat), stop estrogen, pre-procedure prophylaxis, home on-demand therapy', 'Correct.', true],
      ['Steroids and antihistamines', 'Ineffective for HAE.'],
      ['Fresh frozen plasma as first choice', 'Only if specific therapy unavailable.'],
    ]],
    wrap: 'Margaux’s swelling peaks within an hour of C1-INH and fades by the next day. She switches to a non-estrogen birth control and gets home medicine for future attacks.',
  },
  debrief: {
    science: 'C1 inhibitor is a brake on several blood systems, including the one that makes bradykinin. Without enough, minor triggers like dental work release bradykinin, which makes vessels leaky. Because histamine isn’t involved, there are no hives and allergy medicines don’t work.',
    pearl: 'Recurrent swelling without hives, belly pain attacks and a family history: check C4. Epinephrine and antihistamines don’t help HAE.',
    uncertainty: 'Newer prophylaxis medicines have transformed life with HAE; access and cost remain barriers.',
    human: 'Margaux’s grandmother nearly died from an attack before HAE was understood. Three generations now share one plan.',
    closing: 'Same swelling, different chemical, different treatment.',
  },
  founder: 'Teaching point: complement and kinin systems, histamine vs bradykinin. Pairs with peanut anaphylaxis case for a swelling conference.',
});

export const CVID = makeCase({
  code: 'CASE-186', slug: 'cvid', room: 'infection-immunity-clinic', seniorOnly: true,
  title: 'Sinus Infections Since Middle School', summary: 'Seventeen-year-old Jonas has had sinus infections, two pneumonias and giardia twice. He has B cells, but they don’t make enough antibodies.',
  specialty: 'Pediatric Immunology', system: II, minutes: [20, 30],
  patient: { name: 'Jonas Weber', age: 17, concern: 'Recurrent sinus and lung infections, chronic diarrhea', interests: ['Cross-country running', 'Coding'] },
  art: 'a 17-year-old white German American teen boy in running clothes sitting in an infection and immunity clinic, thin, holding a water bottle, a chest CT showing widened airways on the screen, an immunologist explaining lab results',
  opening: {
    scene: 'Jonas was healthy until about age 12. Since then he’s had sinus infections every few months, two pneumonias and giardia twice. He’s lost weight and has frequent loose stools. His running times are slipping.',
    dialogue: 'I thought I just got sick more than other people.',
    narrator: 'Antibody deficiency that appears later in childhood, with B cells present but not working, has its own name.',
    narratorRole: 'Pediatric immunologist',
  },
  history: {
    min: 3,
    q: [
      ['When did the infections start?', 'Around 12.', 'Later onset than XLA.'],
      ['Any gut infections?', 'Giardia twice.', 'Low IgA in the gut.'],
      ['Any autoimmune problems?', 'My platelets were low once.', 'Autoimmunity is common in CVID.'],
      ['Any swollen nodes or big spleen?', 'My doctor felt my spleen once.', 'Lymphoproliferation.'],
      ['Family history?', 'My aunt has IgA deficiency.', 'Related conditions in families.'],
    ],
  },
  exam: {
    text: 'The immunologist examines Jonas.',
    f: [['Weight', 'Down 4 kg', 'low'], ['Sinuses', 'Tender', 'abnormal'], ['Lungs', 'Crackles at bases', 'abnormal'], ['Spleen', 'Tip felt', 'note'], ['Nodes', 'Small nodes in neck and armpits', 'note']],
    junior: ['How is Jonas’s problem different from Kieran’s (XLA)?', [
      ['Jonas has B cells, but they don’t mature into antibody factories well', 'Right. Present but not working.', true],
      ['Jonas has no B cells', 'He has them.'],
      ['Jonas has a T-cell problem only', 'Mainly antibodies.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Common variable immunodeficiency: low IgG plus low IgA or IgM, poor vaccine responses, onset after age 4, with autoimmune and lymphoproliferative features', 'Correct.', true],
      ['Selective IgA deficiency', 'IgG would be normal.'],
      ['Secondary loss from the gut', 'Check albumin; protein-losing enteropathy lowers IgG.'],
    ]],
  },
  model: {
    junior: {
      layers: [['b', 'B cells are present', 'Not missing.'], ['mature', 'They don’t mature into plasma cells well', 'Antibody factories.'], ['low', 'Antibody levels drop', 'IgG, IgA.'], ['effects', 'Infections and immune confusion', 'Plus autoimmunity.']],
      clues: [['bcells', 'B cells present', 'b', 'Not XLA.'], ['igg', 'Low IgG and IgA', 'low', 'Antibodies low.'], ['vax', 'Poor vaccine responses', 'mature', 'Can’t respond.'], ['giardia', 'Giardia twice', 'low', 'Gut defense weak.'], ['plt', 'Low platelets once', 'effects', 'Autoimmunity.']],
      wrap: 'Jonas’s B cells exist but don’t mature into antibody factories, so his antibody levels fell and infections followed. His immune system also sometimes attacks his own platelets.',
    },
    senior: {
      layers: [['diff', 'Failed terminal B-cell differentiation', 'Low switched memory B cells.'], ['hypo', 'Hypogammaglobulinemia', 'IgG plus IgA and/or IgM.'], ['dysreg', 'Immune dysregulation', 'Autoimmune cytopenias, GLILD, enteropathy.'], ['bronch', 'Bronchiectasis', 'Recurrent pneumonia.']],
      clues: [['iggl', 'IgG 210', 'hypo', 'Very low.'], ['smb', 'Low switched memory B cells', 'diff', 'Marker.'], ['vaxl', 'No response to pneumococcal vaccine', 'diff', 'Functional defect.'], ['ct', 'Bronchiectasis and nodules', 'bronch', 'Lung damage.'], ['itp', 'Past ITP', 'dysreg', 'Autoimmunity.']],
      wrap: 'Your model predicts fewer infections with immunoglobulin replacement; autoimmune and lung complications need separate monitoring and sometimes immunosuppression.',
    },
  },
  ddx: {
    junior: { options: [
      ['cvid', 'B cells that don’t make enough antibodies (CVID)', 'leading', 'Started at 12, low antibodies.'],
      ['iga', 'Only IgA low', 'possible', 'Usually milder.'],
      ['cf', 'Cystic fibrosis', 'possible', 'Lungs and gut, but sweat test normal.'],
    ] },
    senior: { options: [
      ['cvid', 'CVID', 'leading', 'Meets criteria.'],
      ['xla', 'Late-presenting XLA', 'unlikely', 'B cells present.'],
      ['ple', 'Protein-losing enteropathy', 'possible', 'Low albumin, lymphopenia.'],
      ['lymph', 'Lymphoma', 'cantmiss', 'Lymphadenopathy and spleen; monitor.'],
      ['cf', 'Cystic fibrosis', 'possible', 'Sweat chloride.'],
    ] },
  },
  labs: { r: [
    ['IgG', '210', 'mg/dL', '700–1600', 'low'],
    ['IgA', '<7', 'mg/dL', '70–400', 'low'],
    ['IgM', '25', 'mg/dL', '40–230', 'low'],
    ['B cells (CD19)', 'Normal number', '', 'normal', 'normal'],
    ['Switched memory B cells', 'Low', '', 'normal', 'low'],
    ['Pneumococcal titers after vaccine', 'Unprotective', '', 'protective', 'abnormal'],
    ['Albumin', 'Normal', '', 'normal', 'normal'],
    ['Chest CT', 'Mild bronchiectasis, small nodules', '', '—', 'abnormal'],
  ] },
  decision: {
    junior: ['What helps Jonas?', [
      ['Regular antibody infusions, lung care and watching for other immune problems', 'Exactly.', true],
      ['More antibiotics only', 'Doesn’t fix the cause.'],
      ['Stop running', 'Exercise helps lung health.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['IVIG or SCIG replacement, airway clearance, monitor for GLILD, autoimmunity and lymphoma, treat giardia, pulmonology follow-up; avoid live vaccines', 'Correct.', true],
      ['Splenectomy for ITP', 'Raises infection risk in CVID.'],
      ['IVIG only when infected', 'Replacement needs to be regular.'],
    ]],
    wrap: 'Jonas starts SCIG at home. Infections drop to one cold in six months. He runs a personal best by spring.',
  },
  debrief: {
    science: 'In CVID, B cells exist but fail the final step of becoming antibody-making plasma cells. Antibody levels fall, infections rise and the immune system can misfire against the body’s own cells.',
    pearl: 'Recurrent sinus and lung infections starting after early childhood, with low IgG and poor vaccine responses: think CVID. Check albumin to rule out protein loss.',
    uncertainty: 'CVID is a group of conditions; genetic causes are found in only a minority.',
    human: 'Jonas felt weak for always being sick. Learning it was a real condition changed how he saw himself.',
    closing: 'Having the cells isn’t the same as having them work.',
  },
  founder: 'Teaching point: B cell maturation, immune dysregulation. Pairs with Kieran (XLA) and the IgA deficiency case.',
});

export const IGA_DEF = makeCase({
  code: 'CASE-187', slug: 'iga-def', room: 'infection-immunity-clinic', seniorOnly: true, emergency: true,
  title: 'A Reaction to Blood', summary: 'During a transfusion after a car crash, sixteen-year-old Tomasz develops hives, low blood pressure and wheezing within minutes. His immune system made antibodies against IgA.',
  specialty: 'Pediatric Immunology and Transfusion Medicine', system: II, minutes: [15, 25],
  patient: { name: 'Tomasz Nowak', age: 16, concern: 'Severe reaction during a blood transfusion', interests: ['Motocross', 'Fishing'] },
  art: 'a 16-year-old Polish American teen boy in a hospital bed after an injury with a bandaged leg, the transfusion bag paused and clamped, a nurse placing an oxygen mask, a transfusion medicine doctor reviewing his chart',
  opening: {
    scene: 'Tomasz broke his femur in a motocross crash and needed blood. Within 5 minutes of starting the transfusion, he developed hives, wheezing and his blood pressure dropped. His mother says he has always had “lots of sinus infections and celiac disease.”',
    dialogue: 'I felt my throat tighten right after the blood started.',
    narrator: 'A reaction to blood within minutes, in someone who lacks IgA, can be anaphylaxis to the IgA in donor plasma.',
    narratorRole: 'Transfusion medicine physician',
  },
  history: {
    min: 3,
    q: [
      ['When did symptoms start?', 'Five minutes into the transfusion.', 'Immediate reaction.'],
      ['Any prior transfusions?', 'Once after surgery as a kid.', 'Sensitization possible.'],
      ['Any chronic conditions?', 'Celiac disease and lots of sinus infections.', 'Associated with IgA deficiency.'],
      ['Any allergies?', 'Not that I know of.', 'No prior drug allergy.'],
      ['Has anyone checked his antibodies?', 'Never.', 'Undiagnosed.'],
    ],
  },
  exam: {
    text: 'The team examines Tomasz.',
    f: [['Skin', 'Widespread hives', 'abnormal'], ['Lungs', 'Wheezing', 'abnormal'], ['Blood pressure', '78/40', 'low'], ['Temperature', 'Normal', 'normal'], ['Urine', 'Not dark', 'normal']],
    junior: ['What should the team do first?', [
      ['Stop the transfusion and give epinephrine', 'Right. Stop the trigger, treat anaphylaxis.', true],
      ['Slow the transfusion down', 'Stop it completely.'],
      ['Give more blood faster', 'That would make it worse.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Anaphylactic transfusion reaction, possibly from anti-IgA antibodies in a patient with selective IgA deficiency', 'Correct.', true],
      ['Acute hemolytic transfusion reaction', 'Fever, dark urine, back pain; hives and wheeze favor anaphylaxis.'],
      ['TRALI', 'Hypoxia and pulmonary edema without hives.'],
    ]],
  },
  model: {
    junior: {
      layers: [['noiga', 'Tomasz makes almost no IgA', 'The most common antibody deficiency.'], ['anti', 'His body made antibodies against IgA', 'From a past transfusion.'], ['donor', 'Donor blood contains IgA', 'In the plasma.'], ['reaction', 'The antibodies attack it, causing anaphylaxis', 'Hives, wheeze, low pressure.']],
      clues: [['sinus', 'Many sinus infections', 'noiga', 'Weak mucosal defense.'], ['celiac', 'Celiac disease', 'noiga', 'Associated.'], ['past', 'Past transfusion', 'anti', 'Sensitized.'], ['iga', 'IgA undetectable', 'noiga', 'Confirmed.'], ['fast', 'Reaction within minutes', 'reaction', 'Anaphylaxis.']],
      wrap: 'Tomasz has no IgA. After a past transfusion, he made antibodies against IgA. When new donor blood with IgA arrived, those antibodies triggered anaphylaxis.',
    },
    senior: {
      layers: [['sigad', 'Selective IgA deficiency', 'IgA under 7 mg/dL with normal IgG and IgM.'], ['antiiga', 'Anti-IgA antibodies (some patients)', 'IgG or IgE class.'], ['plasma', 'Donor plasma IgA', 'Triggers mast cell or complement activation.'], ['assoc', 'Associations', 'Celiac, autoimmunity, atopy.']],
      clues: [['igal', 'IgA undetectable, IgG and IgM normal', 'sigad', 'Diagnosis.'], ['ab', 'Anti-IgA antibodies positive', 'antiiga', 'Mechanism.'], ['tryp', 'Raised tryptase', 'plasma', 'Mast cell activation.'], ['celiacl', 'Celiac disease (note: IgA-based celiac tests are falsely negative)', 'assoc', 'Use IgG-based tests.'], ['dat', 'Negative DAT, no hemolysis', 'plasma', 'Not hemolytic.']],
      wrap: 'Your model predicts that future transfusions with washed red cells or IgA-deficient donor products will prevent recurrence.',
    },
  },
  ddx: {
    junior: { options: [
      ['anaph', 'Severe allergic reaction to the blood (IgA-related)', 'leading', 'Hives, wheeze, low pressure in minutes.'],
      ['wrongblood', 'Wrong blood type given', 'cantmiss', 'Always check the bag and ID.'],
      ['overload', 'Too much fluid', 'unlikely', 'Too early and no hives in that.'],
    ] },
    senior: { options: [
      ['iga', 'Anaphylaxis from anti-IgA', 'leading', 'Fits.'],
      ['ahtr', 'Acute hemolytic reaction (ABO)', 'cantmiss', 'Clerical check, DAT, hemolysis labs.'],
      ['allergic', 'Allergic reaction to other plasma proteins', 'possible', 'More common overall.'],
      ['trali', 'TRALI', 'possible', 'Hypoxemia.'],
      ['sepsis', 'Bacterial contamination', 'possible', 'Fever, rigors.'],
    ] },
  },
  labs: { r: [
    ['IgA', '<7', 'mg/dL', '70–400', 'low'],
    ['IgG and IgM', 'Normal', '', 'normal', 'normal'],
    ['Anti-IgA antibodies', 'Positive', '', 'negative', 'abnormal'],
    ['Tryptase (1 hour)', 'Elevated', '', 'normal', 'high'],
    ['Direct Coombs (DAT)', 'Negative', '', 'negative', 'normal'],
    ['Clerical check', 'Correct unit and patient', '', '—', 'normal'],
  ] },
  decision: {
    junior: ['How do we keep future transfusions safe for Tomasz?', [
      ['Use specially washed or IgA-free blood and add the condition to his medical record and ID', 'Exactly.', true],
      ['Never give him blood again', 'He may need it; safer products exist.'],
      ['Give IgA shots to fix it', 'That could cause reactions.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Stop transfusion, IM epinephrine, fluids, report to blood bank; future washed RBCs or IgA-deficient donor products; medical alert; IgG-based celiac monitoring; caution with IVIG (choose IgA-depleted if needed)', 'Correct.', true],
      ['Premedicate with antihistamines and use standard blood', 'May not prevent anaphylaxis.'],
      ['Give IgA replacement', 'Not available or appropriate.'],
    ]],
    wrap: 'Tomasz recovers quickly after epinephrine. His surgery proceeds with washed red cells, and he now carries a medical alert card.',
  },
  debrief: {
    science: 'IgA protects mucous membranes. Many people with IgA deficiency have few symptoms, but some get sinus or gut infections, celiac disease or autoimmunity. A few make antibodies against IgA, so donor plasma containing IgA can cause anaphylaxis.',
    pearl: 'Anaphylaxis during transfusion: stop, epinephrine, and check IgA. In IgA deficiency, standard celiac tests (IgA-based) can be falsely negative.',
    uncertainty: 'Anti-IgA antibodies are found in many IgA-deficient people who never react; who is truly at risk is uncertain.',
    human: 'Tomasz had never heard of IgA. A medical alert card now speaks for him if he can’t.',
    closing: 'A common, quiet deficiency can become loud in the wrong moment.',
  },
  founder: 'Teaching point: transfusion reactions table, mucosal immunity, test interpretation pitfalls. Pairs with Jonas (CVID).',
});
