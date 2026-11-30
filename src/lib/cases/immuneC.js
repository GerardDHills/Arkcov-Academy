import { makeCase } from './kit';

// Immunology cases, part C: hyper-IgE and allergy. Values are illustrative teaching values.

const II = 'Infection & Immunity';

export const HYPER_IGE = makeCase({
  code: 'CASE-188', slug: 'hyper-ige', room: 'infection-immunity-clinic',
  title: 'Cold Abscesses and Baby Teeth That Stay', summary: 'Ten-year-old Magnus has had skin abscesses that aren’t hot or painful, lung infections that left cysts, and his baby teeth won’t fall out.',
  specialty: 'Pediatric Immunology', system: II, minutes: [20, 30],
  patient: { name: 'Magnus Eriksen', age: 10, concern: 'Recurrent skin abscesses and pneumonia', interests: ['Legos', 'Norse myths'] },
  art: 'a 10-year-old white Norwegian American boy with eczema on his face and a broad nose, smiling to show a double row of teeth where baby teeth haven’t fallen out, sitting in an infection and immunity clinic with a dentist and immunologist',
  opening: {
    scene: 'Magnus has had eczema since birth, several boil-like skin abscesses that were surprisingly painless, and two pneumonias that left air-filled cysts in his lungs. His dentist noticed that his baby teeth haven’t fallen out though adult teeth are coming in.',
    dialogue: 'His abscesses never even seem to hurt him.',
    narrator: 'Infections without the usual heat and redness point to a signaling problem in the immune response.',
    narratorRole: 'Pediatric immunologist',
    speaker: 'Magnus’s mother',
  },
  history: {
    min: 3, speaker: 'Magnus’s mother',
    q: [
      ['Are the abscesses hot and painful?', 'No, they’re just swollen.', '“Cold” abscesses.'],
      ['What grew from them?', 'Staph aureus.', 'Typical organism.'],
      ['Any broken bones?', 'Two, from small falls.', 'Bone fragility.'],
      ['Has he had eczema since birth?', 'Yes, even as a newborn.', 'Early-onset eczema.'],
      ['Any family members with similar problems?', 'No.', 'Often new mutations.'],
    ],
  },
  exam: {
    text: 'The immunologist examines Magnus.',
    f: [['Face', 'Broad nose, prominent forehead, rough skin', 'note'], ['Skin', 'Eczema; a non-tender swelling on the back', 'abnormal'], ['Teeth', 'Retained baby teeth', 'abnormal'], ['Lungs', 'Reduced sounds at right base', 'abnormal'], ['Spine', 'Mild scoliosis', 'note']],
    junior: ['Why might an abscess not feel hot or painful?', [
      ['His body’s alarm signals for inflammation don’t work normally', 'Right. Infection without the usual warnings.', true],
      ['The abscess isn’t infected', 'Staph grew from it.'],
      ['He has a high pain tolerance', 'It’s a biology problem.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Autosomal dominant hyper-IgE syndrome (STAT3): cold staph abscesses, pneumatoceles, eczema, retained primary teeth, fractures, facial features', 'Correct.', true],
      ['Atopic dermatitis alone', 'Doesn’t explain lung cysts and teeth.'],
      ['CGD', 'Different organisms; abscesses are inflamed.'],
    ]],
  },
  model: {
    junior: {
      layers: [['stat3', 'The STAT3 signal switch is faulty', 'Inherited or new change.'], ['th17', 'Special T cells (Th17) don’t form', 'They call neutrophils to skin and lungs.'], ['cold', 'Infections lack heat and redness', 'Cold abscesses.'], ['body', 'Bones, teeth and face are affected too', 'STAT3 works in many tissues.']],
      clues: [['ige', 'Very high IgE', 'stat3', 'Signature finding.'], ['abscess', 'Painless abscesses', 'cold', 'No alarm.'], ['cysts', 'Lung cysts after pneumonia', 'th17', 'Poor lung defense.'], ['teeth', 'Baby teeth stuck', 'body', 'Connective tissue.'], ['bones', 'Broken bones from small falls', 'body', 'Bone strength.']],
      wrap: 'Magnus’s STAT3 switch is faulty, so special T cells that call neutrophils to his skin and lungs don’t form. Infections happen without heat or pain, and STAT3’s role in bones and teeth explains his fractures and stuck baby teeth.',
    },
    senior: {
      layers: [['stat3d', 'Dominant-negative STAT3 variant', 'Autosomal dominant.'], ['th17d', 'Absent Th17 cells', 'Low IL-17 and IL-22.'], ['epi', 'Impaired epithelial antimicrobial peptides', 'Skin and lung staph and candida.'], ['conn', 'Connective tissue and skeletal features', 'Teeth, fractures, scoliosis, vessels.']],
      clues: [['igel', 'IgE 4,800', 'stat3d', 'Very high.'], ['eos', 'Eosinophilia', 'stat3d', 'Common.'], ['th17l', 'Low Th17 on flow', 'th17d', 'Mechanism.'], ['pneumat', 'Pneumatoceles', 'epi', 'Lung damage.'], ['nih', 'High NIH HIES score', 'conn', 'Clinical score.']],
      wrap: 'Your model predicts fewer infections with anti-staph prophylaxis, skin care and IVIG; lung cysts may need surgery if infected.',
    },
  },
  ddx: {
    junior: { options: [
      ['hies', 'Hyper-IgE syndrome', 'leading', 'Painless abscesses, eczema, lung cysts, teeth.'],
      ['eczema', 'Bad eczema only', 'unlikely', 'Doesn’t explain lungs and teeth.'],
      ['cgd', 'CGD', 'possible', 'Abscesses, but painful and different germs.'],
    ] },
    senior: { options: [
      ['ad', 'STAT3 hyper-IgE syndrome', 'leading', 'Classic.'],
      ['dock8', 'DOCK8 deficiency', 'possible', 'Viral skin infections, food allergy, recessive.'],
      ['was', 'Wiskott-Aldrich', 'possible', 'Low platelets.'],
      ['atopy', 'Severe atopic dermatitis', 'possible', 'High IgE but no pneumatoceles.'],
    ] },
  },
  labs: { r: [
    ['IgE', '4800', 'IU/mL', '<200', 'high'],
    ['Eosinophils', '1200', '/µL', '<500', 'high'],
    ['IgG, IgA, IgM', 'Normal', '', 'normal', 'normal'],
    ['Th17 cells', 'Low', '', 'normal', 'low'],
    ['Chest CT', 'Right lower lobe pneumatocele', '', '—', 'abnormal'],
    ['STAT3 gene', 'Dominant-negative variant', '', '—', 'abnormal'],
  ] },
  decision: {
    junior: ['What helps Magnus?', [
      ['Daily antibiotics to prevent staph, good skin care, a dentist to remove stuck teeth and lung checkups', 'Exactly. Many small things add up.', true],
      ['Allergy shots for high IgE', 'IgE isn’t the cause of infections.'],
      ['Wait for abscesses to hurt before treating', 'They may never hurt.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['TMP-SMX prophylaxis, antifungal if needed, dilute bleach baths and emollients, IVIG for poor specific antibody responses, dental extraction of retained teeth, pulmonary and orthopedic monitoring', 'Correct.', true],
      ['Systemic steroids for eczema', 'Raises infection risk.'],
      ['Treat only when febrile', 'Fevers may be absent.'],
    ]],
    wrap: 'Magnus starts daily prophylaxis and bleach baths. His dentist removes four baby teeth. His last year had no abscesses and no pneumonia.',
  },
  debrief: {
    science: 'STAT3 carries signals inside cells for many tissues. In the immune system, it’s needed to make Th17 cells, which call neutrophils to skin and lungs. STAT3 also helps shape bones, teeth and blood vessels.',
    pearl: 'Cold abscesses, eczema from birth, pneumonias with lung cysts and retained baby teeth: check IgE and think hyper-IgE syndrome.',
    uncertainty: 'Very high IgE can be seen in severe eczema too, so IgE alone doesn’t make the diagnosis.',
    human: 'Magnus was teased for his double row of teeth. The dentist visit was a turning point.',
    closing: 'When an infection doesn’t hurt, look harder, not less.',
  },
  founder: 'Teaching point: Th17 immunity, signaling proteins across tissues. Pairs with Rashid (CGD) for an abscess conference.',
});

export const PEANUT = makeCase({
  code: 'CASE-189', slug: 'peanut', room: 'infection-immunity-clinic',
  title: 'The Peanut Butter Spoon', summary: 'Eleven-month-old Wynn had hives and vomiting after her first taste of peanut butter. The allergist plans a careful, supervised food challenge and a prevention plan.',
  specialty: 'Pediatric Allergy', system: II, minutes: [15, 25],
  patient: { name: 'Wynn Halvorsen', age: '11 months', concern: 'Hives and vomiting after peanut butter', interests: ['Banana slices', 'Peekaboo'] },
  art: 'an 11-month-old white baby girl in a high chair in an infection and immunity clinic with a small cup of thinned peanut butter, an allergist and nurse watching carefully with an epinephrine auto-injector on the counter, her mother beside her',
  opening: {
    scene: 'Wynn has moderate eczema. Her parents gave her a small spoon of peanut butter mixed with puree. Within 10 minutes she had hives around her mouth and on her chest and vomited twice. She recovered after antihistamine at urgent care.',
    dialogue: 'We tried to introduce it early, like the doctor said.',
    narrator: 'Early introduction lowers peanut allergy risk, but some babies are already allergic by the time they try it.',
    narratorRole: 'Pediatric allergist',
    speaker: 'Wynn’s father',
  },
  history: {
    min: 3, speaker: 'Wynn’s father',
    q: [
      ['How quickly did symptoms start?', 'About 10 minutes.', 'IgE-mediated reactions are quick.'],
      ['Any trouble breathing, wheeze or floppiness?', 'No.', 'No respiratory or circulatory involvement.'],
      ['Does she have eczema?', 'Yes, since 3 months.', 'Eczema raises food allergy risk.'],
      ['Has she eaten egg, milk, wheat?', 'Yes, all fine.', 'Other allergens tolerated.'],
      ['Is there an epinephrine auto-injector at home?', 'No.', 'Needs one.'],
    ],
  },
  exam: {
    text: 'The allergist examines Wynn.',
    f: [['Skin', 'Eczema patches on cheeks and elbows; no hives now', 'note'], ['Breathing', 'Clear', 'normal'], ['Growth', 'Normal', 'normal']],
    junior: ['What should every family of a child with food allergy have?', [
      ['An emergency plan and epinephrine auto-injectors', 'Right. Epinephrine is the first medicine for severe reactions.', true],
      ['Only antihistamine', 'Antihistamines don’t stop anaphylaxis.'],
      ['Nothing; avoid the food', 'Accidental exposures happen.'],
    ]],
    senior: ['What does the history suggest?', [
      ['IgE-mediated peanut allergy with skin and gut involvement, now best confirmed with testing and discussion of management options', 'Correct.', true],
      ['FPIES', 'Delayed vomiting hours later, without hives.'],
      ['Contact irritation', 'Vomiting and widespread hives suggest systemic.'],
    ]],
  },
  model: {
    junior: {
      layers: [['sensitize', 'Her immune system learned peanut as a threat', 'Possibly through broken eczema skin.'], ['ige', 'She makes IgE antibodies against peanut', 'Tags on mast cells.'], ['release', 'Eating peanut triggers mast cells to release histamine', 'Fast.'], ['symptoms', 'Hives and vomiting', 'Allergic reaction.']],
      clues: [['ecz', 'Eczema since 3 months', 'sensitize', 'Leaky skin barrier.'], ['fast', 'Reaction in 10 minutes', 'release', 'Fast release.'], ['hives', 'Hives', 'symptoms', 'Skin.'], ['vomit', 'Vomiting', 'symptoms', 'Gut.'], ['spt', 'Big skin-prick wheal', 'ige', 'IgE present.']],
      wrap: 'Wynn’s immune system learned to see peanut as a threat, possibly through her eczema skin. She makes IgE that sits on mast cells, so eating peanut made them release histamine, causing hives and vomiting.',
    },
    senior: {
      layers: [['dual', 'Dual-allergen exposure hypothesis', 'Skin sensitization vs oral tolerance.'], ['ige', 'Peanut-specific IgE', 'Ara h 2 most predictive.'], ['mast', 'Mast cell and basophil degranulation', 'Histamine, tryptase.'], ['tolerance', 'Oral tolerance can be induced', 'Early-life immunotherapy.']],
      clues: [['spt', 'Skin prick wheal 9 mm', 'ige', 'Highly predictive.'], ['arah2', 'Ara h 2 IgE elevated', 'ige', 'Component.'], ['ecz', 'Moderate eczema', 'dual', 'Skin route.'], ['age', 'Under 1 year', 'tolerance', 'Better response to OIT.'], ['rx', 'Reaction history', 'mast', 'IgE-mediated.']],
      wrap: 'Your model predicts that, with family agreement, early oral immunotherapy at this age has a good chance of inducing desensitization, while strict emergency planning remains essential.',
    },
  },
  ddx: {
    junior: { options: [
      ['peanut', 'Peanut allergy', 'leading', 'Hives and vomiting soon after peanut.'],
      ['virus', 'Stomach virus coincidence', 'unlikely', 'Too quick, with hives.'],
      ['fpies', 'FPIES', 'possible', 'Delayed vomiting without hives.'],
    ] },
    senior: { options: [
      ['ige', 'IgE-mediated peanut allergy', 'leading', 'Classic.'],
      ['other', 'Reaction to another food in the puree', 'possible', 'Check ingredients.'],
      ['fpies', 'FPIES', 'unlikely', 'Timing doesn’t fit.'],
      ['virus', 'Viral gastroenteritis with coincidental hives', 'unlikely', 'Too quick and food-linked.'],
    ] },
  },
  labs: { r: [
    ['Peanut skin prick test', '9', 'mm wheal', '<3', 'high'],
    ['Peanut component IgE (Ara h 2)', 'Elevated', '', 'low', 'high'],
    ['Tree nut and sesame screening', 'Negative', '', '—', 'normal'],
  ] },
  decision: {
    junior: ['What plan helps Wynn and her family?', [
      ['Epinephrine at home, an emergency plan, careful label reading, and possibly a supervised treatment to build up tolerance', 'Exactly. Safety first, with hope for tolerance.', true],
      ['Keep trying peanut at home', 'Not safe without supervision.'],
      ['Avoid all foods with nuts forever, no follow-up', 'Follow-up opens options.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Prescribe epinephrine auto-injector with weight-appropriate dose, written action plan, avoidance education, shared decision-making about early peanut oral immunotherapy, optimize eczema care', 'Correct.', true],
      ['Daily antihistamine prophylaxis', 'Doesn’t prevent anaphylaxis.'],
      ['Repeat testing monthly', 'Not useful.'],
    ]],
    wrap: 'Wynn’s family chooses supervised oral immunotherapy. Over months, she builds up to a daily peanut dose under allergist care. They keep epinephrine on hand always.',
  },
  debrief: {
    science: 'In food allergy, the immune system makes IgE against a food protein. IgE sits on mast cells. When the food is eaten, it cross-links IgE and mast cells release histamine and other chemicals within minutes.',
    pearl: 'Hives, vomiting, wheeze or floppiness within minutes to 2 hours of a food: IgE-mediated allergy. Epinephrine is first-line for anaphylaxis.',
    uncertainty: 'Oral immunotherapy can desensitize many children, but long-term tolerance after stopping is less certain.',
    human: 'Wynn’s parents worried they had caused the allergy. The team explained they followed good advice and caught it early.',
    closing: 'Prevention and preparation go together.',
  },
  founder: 'Teaching point: IgE-mediated allergy, LEAP-style early introduction (cite concept generally, no deck text). Pairs with Margaux (HAE) for histamine vs bradykinin.',
});

export const FPIES = makeCase({
  code: 'CASE-190', slug: 'fpies', room: 'emergency-department', emergency: true,
  title: 'Vomiting Two Hours After Rice Cereal', summary: 'Five-month-old Bodhi vomited over and over about two hours after his first rice cereal, then turned pale and floppy. No hives, no wheeze. Twice now.',
  specialty: 'Pediatric Emergency Medicine and Allergy', system: II, minutes: [15, 20],
  patient: { name: 'Bodhi Sharma', age: '5 months', concern: 'Repeated vomiting, pale and floppy after rice cereal', interests: [] },
  art: 'a 5-month-old South Asian baby boy lying pale and sleepy in his mother’s arms in an emergency department, an IV in his foot, a bowl of rice cereal on the side table, a nurse checking his blood pressure',
  opening: {
    scene: 'Two hours after his first rice cereal, Bodhi vomited eight times, became pale, limp and sweaty. The same thing happened a week ago after rice cereal, when doctors thought it was a stomach bug. He had no fever, rash or diarrhea before.',
    dialogue: 'He’s so floppy. It happened last week too.',
    narrator: 'Delayed, repeated vomiting after a food, without hives, is a different kind of food allergy.',
    narratorRole: 'Pediatric allergist',
    speaker: 'Bodhi’s mother',
  },
  history: {
    min: 3, speaker: 'Bodhi’s mother',
    q: [
      ['How long after eating did vomiting start?', 'About two hours.', 'Delayed onset, typical of FPIES.'],
      ['Any hives, swelling or wheeze?', 'No.', 'Not IgE-mediated.'],
      ['Has this happened before?', 'Last week, also after rice cereal.', 'Repeat episode with the same food.'],
      ['Has anyone else at home been sick?', 'No.', 'Less likely a virus.'],
      ['What else does he eat?', 'Breast milk only until now.', 'First solid.'],
    ],
  },
  exam: {
    text: 'The emergency physician examines Bodhi.',
    f: [['Color', 'Pale', 'abnormal'], ['Tone', 'Floppy', 'abnormal'], ['Heart rate', '178', 'high'], ['Blood pressure', '70/40', 'low'], ['Skin', 'No hives', 'normal'], ['Temperature', '36.4 °C', 'normal']],
    junior: ['How is this different from Wynn’s peanut allergy?', [
      ['It starts hours later, causes lots of vomiting and no hives', 'Right. A different type of food reaction.', true],
      ['It’s exactly the same', 'Different timing and symptoms.'],
      ['It’s a stomach bug', 'Happened twice with the same food.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Acute food protein–induced enterocolitis syndrome (FPIES) to rice with hypovolemia', 'Correct.', true],
      ['Sepsis', 'Must consider; history of repeat food trigger supports FPIES.'],
      ['Intussusception', 'Consider; no currant-jelly stools or mass.'],
    ]],
  },
  model: {
    junior: {
      layers: [['gut', 'His gut immune system reacts to rice protein', 'Not IgE.'], ['inflame', 'The gut lining gets inflamed', 'Hours later.'], ['vomit', 'Repeated vomiting', 'Fluid loss.'], ['shock', 'He becomes pale and floppy', 'Dehydration and shock.']],
      clues: [['twohrs', 'Vomiting two hours after', 'inflame', 'Delayed.'], ['twice', 'Same food twice', 'gut', 'Trigger.'], ['nohives', 'No hives', 'gut', 'Not IgE.'], ['pale', 'Pale and floppy', 'shock', 'Fluid loss.'], ['wbc', 'High neutrophils', 'inflame', 'Inflammation.']],
      wrap: 'Bodhi’s gut immune system reacts to rice protein without IgE. Hours later his gut gets inflamed, causing repeated vomiting that dehydrated him until he was pale and floppy.',
    },
    senior: {
      layers: [['nonige', 'Non-IgE, cell-mediated gut reaction', 'T cells and innate immunity.'], ['cyto', 'Cytokine release', 'IL-6 and others.'], ['vom', 'Profuse emesis 1 to 4 hours after ingestion', 'Hallmark.'], ['hypo', 'Hypovolemia and lethargy', 'Can mimic sepsis.']],
      clues: [['timing', '2 hours after rice', 'vom', 'Classic timing.'], ['repeat', 'Reproducible', 'nonige', 'Same trigger.'], ['spt', 'Negative skin prick test', 'nonige', 'Not IgE.'], ['anc', 'Neutrophilia at 6 h', 'cyto', 'Supportive lab.'], ['bp', 'Hypotension', 'hypo', 'Shock.']],
      wrap: 'Your model predicts rapid recovery with IV fluids and ondansetron, and that most children outgrow FPIES by school age.',
    },
  },
  ddx: {
    junior: { options: [
      ['fpies', 'Delayed food reaction in the gut (FPIES)', 'leading', 'Same food twice, hours later.'],
      ['virus', 'Stomach virus', 'possible', 'But same food twice.'],
      ['sepsis', 'Serious infection', 'cantmiss', 'Can look similar.'],
    ] },
    senior: { options: [
      ['fpies', 'Acute FPIES', 'leading', 'Classic.'],
      ['sepsis', 'Sepsis', 'cantmiss', 'Work up if any doubt.'],
      ['intuss', 'Intussusception', 'cantmiss', 'Episodic, currant jelly stool.'],
      ['iem', 'Inborn error of metabolism', 'possible', 'Acidosis, hypoglycemia, ammonia.'],
      ['ige', 'IgE-mediated anaphylaxis', 'unlikely', 'No hives, delayed.'],
    ] },
  },
  labs: { r: [
    ['Glucose', '82', 'mg/dL', '70–110', 'normal'],
    ['Bicarbonate', '18', 'mmol/L', '20–28', 'low'],
    ['White cells (6 hours later)', '19', '× 10³/µL', '6–17', 'high'],
    ['Rice skin prick test (later)', 'Negative', '', 'negative', 'normal'],
  ] },
  decision: {
    junior: ['What helps Bodhi now and later?', [
      ['IV fluids and anti-vomiting medicine now, then avoid rice and add new foods carefully', 'Exactly. He’ll likely outgrow it.', true],
      ['Epinephrine', 'Not effective for FPIES.'],
      ['Avoid all solid foods', 'Not necessary.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['IV fluid bolus, IV ondansetron, observe; avoid rice, give written FPIES emergency letter, introduce other foods one at a time, supervised challenge in 12 to 18 months', 'Correct.', true],
      ['Epinephrine auto-injector as the main plan', 'Not useful for FPIES.'],
      ['Skin prick test to guide all foods', 'IgE tests don’t predict FPIES.'],
    ]],
    wrap: 'Bodhi perks up within hours of fluids. His family gets an FPIES letter for the emergency department, and he tries oats successfully a month later.',
  },
  debrief: {
    science: 'FPIES is a food allergy driven by gut immune cells rather than IgE. Hours after the food, the gut becomes inflamed and fluid shifts out, causing repeated vomiting and sometimes shock.',
    pearl: 'Repeated vomiting 1 to 4 hours after a food, pale and floppy, no hives: think FPIES. Rice, oats, milk and soy are common triggers.',
    uncertainty: 'Why some babies develop FPIES is unknown; there’s no reliable lab test for it.',
    human: 'Bodhi’s mom was told twice it was a virus. The pattern was the clue she had noticed.',
    closing: 'Not every food allergy looks like hives.',
  },
  founder: 'Teaching point: IgE vs non-IgE food reactions. Pairs with Wynn (peanut). Atlas: food reaction types table.',
});

export const ALLERGIC_RHINITIS = makeCase({
  code: 'CASE-191', slug: 'allergic-rhinitis', room: 'infection-immunity-clinic',
  title: 'The Spring Sniffles', summary: 'Every spring, twelve-year-old Mateja sneezes, rubs her nose and her eyes itch. Her grades drop in May. It’s not a cold that won’t quit.',
  specialty: 'Pediatric Allergy', system: II, minutes: [10, 20],
  patient: { name: 'Mateja Horvat', age: 12, concern: 'Sneezing, itchy eyes and stuffy nose every spring', interests: ['Volleyball', 'Graphic novels'] },
  art: 'a 12-year-old Croatian American girl with watery eyes and a pink nose holding tissues in an infection and immunity clinic, pollen visible on a window behind her, an allergist showing her a nasal spray technique',
  opening: {
    scene: 'Each April and May, Mateja sneezes in bursts, has a runny, itchy nose and itchy, watery eyes. She sleeps poorly, snores and is falling asleep in class. Her dad has asthma.',
    dialogue: 'I feel like I have a cold for two months every year.',
    narrator: 'A seasonal pattern, itch and sneezing fits point to allergy rather than infection.',
    narratorRole: 'Pediatric allergist',
  },
  history: {
    min: 3,
    q: [
      ['Is it the same time every year?', 'Spring, especially when it’s windy.', 'Tree pollen season.'],
      ['Is your nose and eyes itchy?', 'Very.', 'Itch suggests allergy.'],
      ['Any fever?', 'No.', 'Not infection.'],
      ['Any wheeze or cough with exercise?', 'Sometimes at volleyball.', 'Asthma often coexists.'],
      ['How is it affecting school?', 'I’m tired and my grades dropped.', 'Quality of life.'],
    ],
  },
  exam: {
    text: 'The allergist examines Mateja.',
    f: [['Under eyes', 'Dark circles (allergic shiners)', 'abnormal'], ['Nose', 'Pale, swollen lining; crease across the nose', 'abnormal'], ['Eyes', 'Red, watery', 'abnormal'], ['Throat', 'Cobblestoning at back', 'note'], ['Lungs', 'Clear', 'normal']],
    junior: ['What causes the crease across her nose?', [
      ['Rubbing her itchy nose upward over and over (“allergic salute”)', 'Right.', true],
      ['A birthmark', 'No.'],
      ['Sunburn', 'No.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Seasonal allergic rhinoconjunctivitis (likely tree pollen), affecting sleep and school, with possible exercise-induced asthma', 'Correct.', true],
      ['Recurrent sinusitis', 'No fever or purulence; seasonal pattern.'],
      ['Nasal foreign body', 'Unilateral, foul discharge.'],
    ]],
  },
  model: {
    junior: {
      layers: [['pollen', 'Tree pollen floats in the spring air', 'Lands in nose and eyes.'], ['ige', 'Her IgE recognizes pollen', 'Mast cells primed.'], ['hist', 'Histamine release', 'Itch, sneezing, runny nose.'], ['life', 'Poor sleep and focus', 'Grades drop.']],
      clues: [['spring', 'Every spring', 'pollen', 'Seasonal.'], ['itch', 'Itchy eyes and nose', 'hist', 'Histamine.'], ['spt', 'Positive tree pollen skin test', 'ige', 'Sensitized.'], ['shiners', 'Dark circles under eyes', 'life', 'Congestion.'], ['tired', 'Falling asleep in class', 'life', 'Effect.']],
      wrap: 'Mateja’s immune system makes IgE that recognizes tree pollen. Each spring, pollen triggers histamine release in her nose and eyes, causing itch and sneezing, poor sleep and trouble focusing.',
    },
    senior: {
      layers: [['th2', 'Th2-skewed sensitization', 'Atopic predisposition.'], ['early', 'Early-phase mast cell response', 'Sneezing, itch, rhinorrhea.'], ['late', 'Late-phase eosinophilic inflammation', 'Congestion.'], ['unified', 'Unified airway', 'Rhinitis and asthma linked.']],
      clues: [['dad', 'Father with asthma', 'th2', 'Atopy.'], ['spt', 'Birch and oak positive', 'th2', 'Sensitization.'], ['pale', 'Pale boggy mucosa', 'late', 'Edema.'], ['exercise', 'Cough with volleyball', 'unified', 'Possible asthma.'], ['sleep', 'Snoring', 'late', 'Obstruction.']],
      wrap: 'Your model predicts good control with daily intranasal steroid started before the season, plus antihistamine eye drops, and possible immunotherapy if symptoms persist.',
    },
  },
  ddx: {
    junior: { options: [
      ['ar', 'Pollen allergy (hay fever)', 'leading', 'Every spring, itchy.'],
      ['cold', 'Repeated colds', 'possible', 'Usually short, with fever.'],
      ['sinus', 'Sinus infection', 'possible', 'Thick discharge, face pain.'],
    ] },
    senior: { options: [
      ['sar', 'Seasonal allergic rhinitis', 'leading', 'Classic.'],
      ['nar', 'Non-allergic rhinitis', 'possible', 'Negative testing.'],
      ['sinus', 'Bacterial sinusitis', 'possible', 'Over 10 days, fever.'],
      ['adenoid', 'Adenoid hypertrophy', 'possible', 'Mouth breathing, snoring year-round.'],
    ] },
  },
  labs: { r: [
    ['Skin prick tests', 'Positive to birch and oak pollen; negative to dust mite, cat, dog', '', '—', 'abnormal'],
    ['Spirometry with exercise', 'Mild drop after exercise', '', '—', 'note'],
  ] },
  decision: {
    junior: ['What helps Mateja most?', [
      ['A daily nose spray started before pollen season, eye drops, and an asthma check', 'Exactly. Prevention works best.', true],
      ['Antibiotics', 'Not an infection.'],
      ['Stay inside all spring', 'Not realistic or needed.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Daily intranasal corticosteroid starting 1 to 2 weeks before season with correct technique, non-sedating antihistamine or eye drops as needed, assess exercise-induced bronchoconstriction, consider allergen immunotherapy', 'Correct.', true],
      ['First-generation sedating antihistamines', 'Worsen school performance.'],
      ['Oral steroids each spring', 'Side effects; not first-line.'],
    ]],
    wrap: 'Mateja starts her nasal spray in March. This spring she sleeps well, her volleyball cough is managed with an inhaler and her grades stay up.',
  },
  debrief: {
    science: 'In allergic rhinitis, IgE on mast cells in the nose recognizes pollen. Histamine causes itch, sneezing and drip right away; later, other immune cells cause swelling and congestion.',
    pearl: 'Seasonal itchy nose and eyes, sneezing, allergic shiners and a nasal crease: allergic rhinitis. Check for asthma too.',
    uncertainty: 'Pollen seasons are getting longer in many regions; how this changes allergy rates is studied.',
    human: 'Mateja thought she was just bad at school in spring. Sleep made the difference.',
    closing: 'Small symptoms can have big effects on learning.',
  },
  founder: 'Teaching point: atopic march, unified airway, nasal spray technique. Pairs with eczema and asthma cases.',
});

export const ECZEMA = makeCase({
  code: 'CASE-192', slug: 'eczema', room: 'childrens-clinic',
  title: 'The Itch That Rashes', summary: 'Eight-month-old Kiri scratches all night. Her cheeks and the creases of her arms are red and weepy. Her skin barrier is leaky.',
  specialty: 'General Pediatrics and Dermatology', system: 'Skin', minutes: [15, 20],
  patient: { name: 'Kiri Ngata', age: '8 months', concern: 'Itchy red rash and poor sleep', interests: ['Bath time', 'Soft blankets'] },
  art: 'an 8-month-old Māori baby girl with red, dry patches on her cheeks and arm creases sitting on her father’s lap in a children’s clinic, a pediatrician demonstrating how to apply a thick moisturizer, mittens nearby',
  opening: {
    scene: 'Kiri has had dry, red, itchy patches since 3 months. They’re worse on her cheeks, outer arms and legs. She scratches until she bleeds and wakes up every hour at night. Her parents have tried changing soaps and stopping dairy.',
    dialogue: 'None of us has slept properly in months.',
    narrator: 'Eczema is a leaky skin barrier plus an overreactive immune response. Moisture and calm are the cure, not avoidance of everything.',
    narratorRole: 'Pediatric dermatologist',
    speaker: 'Kiri’s father',
  },
  history: {
    min: 3, speaker: 'Kiri’s father',
    q: [
      ['When did it start?', 'Around 3 months.', 'Typical.'],
      ['Where is it worst?', 'Cheeks and outside of her arms and legs.', 'Infant pattern.'],
      ['What have you tried?', 'Changing soaps, stopping dairy, lotions.', 'Food elimination rarely helps.'],
      ['Any family history of eczema, asthma or allergies?', 'My partner has asthma and hay fever.', 'Atopy.'],
      ['Any yellow crusts or sudden painful blisters?', 'Some yellow crust last week.', 'Possible staph infection; watch for herpes.'],
    ],
  },
  exam: {
    text: 'The pediatrician examines Kiri.',
    f: [['Cheeks', 'Red, rough, weepy patches', 'abnormal'], ['Arms and legs', 'Dry, red patches on outer surfaces', 'abnormal'], ['Diaper area', 'Spared', 'note'], ['Some patches', 'Honey-colored crusts', 'abnormal'], ['Growth', 'Normal', 'normal']],
    junior: ['Why does moisturizing help eczema?', [
      ['It seals the leaky skin barrier so water stays in and irritants stay out', 'Right. Think of it as patching a leaky wall.', true],
      ['It kills germs', 'Not mainly.'],
      ['It cools the skin', 'Not the main reason.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Moderate to severe infantile atopic dermatitis with secondary impetiginization', 'Correct.', true],
      ['Seborrheic dermatitis', 'Greasy scale, scalp and diaper area, not itchy.'],
      ['Scabies', 'Burrows, family itching, hands and feet.'],
    ]],
  },
  model: {
    junior: {
      layers: [['barrier', 'Her skin barrier is leaky', 'Missing filaggrin, for some.'], ['dry', 'Water escapes and irritants get in', 'Dry, itchy skin.'], ['immune', 'Immune cells overreact', 'Inflammation.'], ['cycle', 'Itch leads to scratching, which worsens the rash', 'Itch-scratch cycle.']],
      clues: [['dry', 'Very dry skin', 'dry', 'Water loss.'], ['itch', 'Scratches all night', 'cycle', 'Itch-scratch.'], ['red', 'Red patches', 'immune', 'Inflammation.'], ['family', 'Parent with asthma', 'immune', 'Atopy.'], ['crust', 'Yellow crusts', 'barrier', 'Staph gets in.']],
      wrap: 'Kiri’s skin barrier is leaky, so water escapes and irritants get in. Immune cells overreact, making her itch, and scratching damages the skin further, even letting staph in.',
    },
    senior: {
      layers: [['flg', 'Barrier dysfunction (filaggrin variants in some)', 'Transepidermal water loss.'], ['th2', 'Type 2 inflammation', 'IL-4, IL-13, IL-31 (itch).'], ['microbiome', 'Staph aureus colonization', 'Worsens flares.'], ['march', 'Atopic march', 'Food allergy, asthma, rhinitis.']],
      clues: [['dist', 'Cheeks and extensor surfaces', 'flg', 'Infant pattern.'], ['itchl', 'Severe itch', 'th2', 'IL-31.'], ['impetigo', 'Honey crusts', 'microbiome', 'Secondary infection.'], ['atopy', 'Family atopy', 'march', 'Risk.'], ['diaper', 'Diaper spared', 'flg', 'Occluded skin stays moist.']],
      wrap: 'Your model predicts improvement with generous emollients, topical steroids for flares, infection control and sleep support; early peanut introduction should be discussed given eczema severity.',
    },
  },
  ddx: {
    junior: { options: [
      ['ad', 'Eczema (atopic dermatitis)', 'leading', 'Itchy, dry, red patches in typical places.'],
      ['seb', 'Cradle cap–type rash', 'possible', 'Greasy, not very itchy.'],
      ['scabies', 'Scabies', 'possible', 'Family itching, burrows.'],
    ] },
    senior: { options: [
      ['ad', 'Atopic dermatitis with impetiginization', 'leading', 'Classic.'],
      ['sd', 'Seborrheic dermatitis', 'possible', 'Scalp, diaper, greasy.'],
      ['scab', 'Scabies', 'possible', 'Burrows.'],
      ['eh', 'Eczema herpeticum', 'cantmiss', 'Punched-out painful erosions, fever.'],
      ['pid', 'Immunodeficiency with eczema', 'possible', 'If infections, low platelets.'],
    ] },
  },
  labs: { r: [
    ['Skin swab culture', 'Staphylococcus aureus', '', '—', 'abnormal'],
    ['Routine allergy testing', 'Not needed for eczema alone', '', '—', 'note'],
  ] },
  decision: {
    junior: ['What helps Kiri’s skin heal?', [
      ['Thick moisturizer several times a day, a mild steroid cream on red patches, and treating the infected spots', 'Exactly. Soak and seal, calm the redness.', true],
      ['Stop dairy and other foods', 'Rarely helps and can hurt nutrition.'],
      ['Bathe less and skip moisturizer', 'Moisture is key.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Daily lukewarm bath then thick emollient (“soak and seal”), low- to mid-potency topical steroid for flares (proactive maintenance as needed), topical or oral antibiotic for impetigo, dilute bleach baths, discuss early allergen introduction', 'Correct.', true],
      ['Strict multi-food elimination', 'Not recommended without evidence of food allergy.'],
      ['Avoid all topical steroids', 'Steroid fear leads to undertreatment.'],
    ]],
    wrap: 'Kiri’s skin improves within two weeks of soak-and-seal and steroid cream. The family sleeps through the night again.',
  },
  debrief: {
    science: 'Eczema starts with a leaky skin barrier and an immune system tilted toward allergy. Water escapes, irritants and allergens get in, and immune chemicals cause intense itch. Scratching breaks the skin further.',
    pearl: 'Itch comes first; the rash follows scratching. Generous moisturizer plus appropriate topical steroid is the core of treatment. Eczema that suddenly gets painful with punched-out sores may be herpes infection: urgent.',
    uncertainty: 'Whether daily moisturizing from birth prevents eczema in high-risk babies has mixed evidence.',
    human: 'Kiri’s family had been told to avoid steroids by friends. Clear explanation of safe use helped.',
    closing: 'Healthy skin is a wall worth repairing.',
  },
  founder: 'Teaching point: skin barrier, type 2 immunity, steroid phobia communication. Pairs with Wynn (peanut) and Mateja (rhinitis) for the atopic march.',
});
