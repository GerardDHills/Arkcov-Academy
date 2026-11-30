import { makeCase } from './kit';

// Skin cases, part A. Values are illustrative teaching values.

const SK = 'Skin';

export const SEB_DERM = makeCase({
  code: 'CASE-294', slug: 'seb-derm', room: 'childrens-clinic',
  title: 'Crusty Scalp at Six Weeks', summary: 'Six-week-old Bastien has thick, greasy yellow scales on his scalp and red patches in his skin folds. He isn’t itchy and is feeding well.',
  specialty: 'General Pediatrics', system: SK, minutes: [10, 15],
  patient: { name: 'Baby Bastien Leclerc', age: '6 weeks', concern: 'Greasy scales on scalp and rash in folds', interests: [] },
  art: 'a happy 6-week-old French Canadian baby boy with yellowish greasy scales on his scalp lying on a changing table in a children’s clinic, a soft baby brush and mineral oil on the counter, a pediatrician smiling with his mother',
  opening: {
    scene: 'Bastien has thick, yellow, greasy scales on his scalp, mild redness behind his ears and in his neck and diaper folds. He’s happy, feeding and not scratching.',
    dialogue: 'Is this eczema? Is it from his shampoo?',
    narrator: 'Greasy scales in a happy infant who isn’t itchy usually mean seborrheic dermatitis, which fades on its own.',
    narratorRole: 'Pediatrician',
    speaker: 'Bastien’s mother',
  },
  history: {
    min: 3, speaker: 'Bastien’s mother',
    q: [
      ['Is he itchy?', 'No, he doesn’t scratch.', 'Eczema is very itchy.'],
      ['Where is the rash?', 'Scalp, behind ears, neck and diaper creases.', 'Oily areas and folds.'],
      ['When did it start?', 'About 3 weeks old.', 'Typical timing.'],
      ['Any family eczema or allergies?', 'No.', 'Less atopic.'],
      ['Is he feeding and growing?', 'Yes.', 'Reassuring.'],
    ],
  },
  exam: {
    text: 'The pediatrician examines Bastien.',
    f: [['Scalp', 'Thick yellow greasy scales', 'abnormal'], ['Folds', 'Pink, well-defined patches', 'abnormal'], ['Cheeks and outer arms', 'Clear', 'normal'], ['Growth', 'Normal', 'normal']],
    junior: ['How is this different from eczema?', [
      ['It’s greasy, in oily areas and folds, and not itchy; eczema is dry and very itchy', 'Right.', true],
      ['It’s the same thing', 'They differ.'],
      ['It’s an infection', 'Not usually.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Infantile seborrheic dermatitis (cradle cap) involving scalp and intertriginous areas', 'Correct.', true],
      ['Atopic dermatitis', 'Itchy, extensor, cheeks.'],
      ['Langerhans cell histiocytosis', 'Consider if persistent, with petechiae or crusted papules.'],
    ]],
  },
  model: {
    junior: {
      layers: [['oil', 'Baby oil glands are active from mom’s hormones', 'Oily areas.'], ['yeast', 'A skin yeast (Malassezia) grows in the oil', 'Normal yeast.'], ['scale', 'Skin reacts with greasy scales', 'Cradle cap.'], ['fade', 'It fades as hormones fade', 'Months.']],
      clues: [['greasy', 'Greasy scales', 'scale', 'Oily.'], ['scalp', 'Scalp and folds', 'oil', 'Oil-rich areas.'], ['noitch', 'Not itchy', 'scale', 'Not eczema.'], ['age', '6 weeks', 'oil', 'Hormone timing.'], ['happy', 'Happy and feeding', 'fade', 'Benign.']],
      wrap: 'Bastien’s oil glands are active from mom’s hormones, and a normal skin yeast grows in the oil. His skin reacts with greasy scales, which fade as the hormones fade.',
    },
    senior: {
      layers: [['sebum', 'Maternal androgen–driven sebum', 'Neonatal period.'], ['malassezia', 'Malassezia colonization', 'Inflammatory response.'], ['dist', 'Seborrheic distribution', 'Scalp, face, folds.'], ['self', 'Self-limited by 6 to 12 months', 'Course.']],
      clues: [['yellow', 'Yellow greasy scale', 'malassezia', 'Classic.'], ['folds', 'Intertriginous involvement', 'dist', 'Distribution.'], ['noitchl', 'Non-pruritic', 'self', 'Distinguishes.'], ['timing', 'Onset at 3 weeks', 'sebum', 'Timing.'], ['well', 'Well infant', 'self', 'Benign.']],
      wrap: 'Your model predicts improvement with gentle washing, oil to loosen scale, and ketoconazole cream or a mild steroid for persistent patches.',
    },
  },
  ddx: {
    junior: { options: [
      ['seb', 'Cradle cap (seborrheic dermatitis)', 'leading', 'Greasy scales, not itchy.'],
      ['eczema', 'Eczema', 'possible', 'Very itchy and dry.'],
      ['infection', 'Fungal or bacterial infection', 'possible', 'If folds become raw or spotty.'],
    ] },
    senior: { options: [
      ['sd', 'Infantile seborrheic dermatitis', 'leading', 'Classic.'],
      ['ad', 'Atopic dermatitis', 'possible', 'Pruritus.'],
      ['psoriasis', 'Infantile psoriasis', 'possible', 'Sharply demarcated diaper area.'],
      ['lch', 'LCH', 'possible', 'Petechiae, refractory.'],
    ] },
  },
  labs: { r: [
    ['Testing', 'Not needed', '', '—', 'note'],
  ] },
  decision: {
    junior: ['What helps Bastien?', [
      ['Gentle washing, a little oil to loosen scales and a soft brush', 'Exactly.', true],
      ['Pick off scales hard', 'Can irritate skin.'],
      ['Strong steroid cream everywhere', 'Not needed.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Reassurance, emollient or mineral oil to soften scale then gentle brushing and washing, ketoconazole 2% cream or short low-potency steroid for inflamed folds; reassess if persistent past 12 months or atypical', 'Correct.', true],
      ['Oral antifungal', 'Not indicated.'],
      ['Change formula', 'Unrelated.'],
    ]],
    wrap: 'Bastien’s scalp clears in three weeks with oil and gentle brushing.',
  },
  debrief: {
    science: 'Newborns have active oil glands from maternal hormones. A normal skin yeast feeds on the oil, and some babies react with greasy scaling in oily areas and folds.',
    pearl: 'Greasy scales on scalp and folds in a non-itchy infant: seborrheic dermatitis. If itchy, dry and on cheeks and outer limbs: eczema.',
    uncertainty: 'Why some infants develop it and others don’t is not clear.',
    human: 'Bastien’s mom worried she wasn’t washing enough. It wasn’t about hygiene.',
    closing: 'Not every rash needs strong treatment.',
  },
  founder: 'Teaching point: rash morphology. Pairs with Kiri (eczema, CASE-192).',
});

export const DIAPER = makeCase({
  code: 'CASE-295', slug: 'diaper', room: 'childrens-clinic',
  title: 'The Rash With Satellite Spots', summary: 'Nine-month-old Ines has a beefy red diaper rash that goes into the skin creases, with small red dots around the edges. Zinc cream isn’t working.',
  specialty: 'General Pediatrics', system: SK, minutes: [10, 15],
  patient: { name: 'Baby Ines Carvalho', age: '9 months', concern: 'Diaper rash not improving', interests: ['Teething rings', 'Bath time'] },
  art: 'a 9-month-old Portuguese American baby girl on a changing table in a children’s clinic, a red diaper rash with small satellite dots visible, an antifungal cream and zinc paste on the counter, a pediatrician explaining',
  opening: {
    scene: 'Ines has had a diaper rash for a week. It started after a course of antibiotics for an ear infection. It’s bright red, goes deep into the skin folds and has small red dots around the edges. Zinc paste isn’t helping.',
    dialogue: 'I’ve been using the paste every change, and it’s worse.',
    narrator: 'Where a diaper rash sits, in the folds or on the surfaces, helps tell its cause.',
    narratorRole: 'Pediatrician',
    speaker: 'Ines’s father',
  },
  history: {
    min: 3, speaker: 'Ines’s father',
    q: [
      ['Any recent antibiotics?', 'Amoxicillin for an ear infection.', 'Yeast overgrowth.'],
      ['Does it go into the creases?', 'Yes, deep into them.', 'Candida involves folds.'],
      ['Any white patches in her mouth?', 'A few.', 'Thrush.'],
      ['How often are diapers changed?', 'Every 2 to 3 hours.', 'Hygiene adequate.'],
      ['Any fever?', 'No.', 'Not systemic.'],
    ],
  },
  exam: {
    text: 'The pediatrician examines Ines.',
    f: [['Diaper area', 'Beefy red plaques involving skin folds', 'abnormal'], ['Edges', 'Small red satellite papules', 'abnormal'], ['Mouth', 'White patches on inner cheeks that don’t wipe off', 'abnormal'], ['Elsewhere', 'Clear', 'normal']],
    junior: ['What clue points to yeast?', [
      ['Small red dots around the edges (satellite spots) and the rash going into the creases', 'Right.', true],
      ['It’s red', 'All diaper rashes are red.'],
      ['It’s in the diaper area', 'Not specific.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Candidal diaper dermatitis (with oral thrush) after antibiotics', 'Correct.', true],
      ['Irritant contact dermatitis', 'Spares the folds.'],
      ['Psoriasis', 'Sharp margins, other sites.'],
    ]],
  },
  model: {
    junior: {
      layers: [['abx', 'Antibiotics killed some good bacteria', 'Less competition.'], ['yeast', 'Candida yeast overgrew', 'Warm, moist diaper.'], ['folds', 'Yeast loves moist folds', 'Deep red creases.'], ['spots', 'Small spots spread at edges', 'Satellites.']],
      clues: [['amox', 'Recent antibiotics', 'abx', 'Trigger.'], ['crease', 'Rash in creases', 'folds', 'Yeast pattern.'], ['sat', 'Satellite spots', 'spots', 'Yeast sign.'], ['thrush', 'Mouth thrush', 'yeast', 'Same yeast.'], ['zinc', 'Zinc didn’t help', 'yeast', 'Needs antifungal.']],
      wrap: 'Antibiotics killed some of Ines’s good bacteria, letting Candida yeast overgrow in her warm diaper. Yeast loves the creases and spreads with little spots at the edges.',
    },
    senior: {
      layers: [['flora', 'Microbiome disruption', 'Antibiotics.'], ['candida', 'Candida albicans overgrowth', 'Occlusion and moisture.'], ['pattern', 'Intertriginous involvement with satellites', 'Distinguishes from irritant.'], ['tx', 'Topical azole', 'Plus barrier.']],
      clues: [['fold', 'Fold involvement', 'pattern', 'Key.'], ['satl', 'Satellite papules', 'pattern', 'Key.'], ['oral', 'Oral thrush', 'candida', 'Source.'], ['koh', 'KOH: budding yeast (optional)', 'candida', 'Confirms.'], ['abxl', 'Recent amoxicillin', 'flora', 'Trigger.']],
      wrap: 'Your model predicts clearing in 1 to 2 weeks with topical nystatin or an azole, oral nystatin for thrush, and a barrier cream.',
    },
  },
  ddx: {
    junior: { options: [
      ['candida', 'Yeast diaper rash', 'leading', 'In creases, satellite spots, after antibiotics.'],
      ['irritant', 'Irritation from pee and poop', 'possible', 'Usually spares creases.'],
      ['allergy', 'Allergy to wipes', 'possible', 'Where wipes touch.'],
    ] },
    senior: { options: [
      ['cand', 'Candidal diaper dermatitis', 'leading', 'Classic.'],
      ['icd', 'Irritant contact dermatitis', 'possible', 'Convex surfaces.'],
      ['psor', 'Psoriasis', 'possible', 'Sharp, other sites.'],
      ['ae', 'Acrodermatitis enteropathica', 'possible', 'Perioral, diarrhea, zinc.'],
      ['strep', 'Perianal strep', 'possible', 'Bright red perianal.'],
    ] },
  },
  labs: { r: [
    ['KOH prep (optional)', 'Budding yeast and pseudohyphae', '', '—', 'abnormal'],
  ] },
  decision: {
    junior: ['What helps Ines?', [
      ['An antifungal cream on the rash, medicine for the mouth thrush and a barrier cream on top', 'Exactly.', true],
      ['More zinc paste', 'Doesn’t treat yeast.'],
      ['Strong steroid cream', 'Can worsen yeast.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Topical nystatin or clotrimazole several times daily with barrier cream, oral nystatin for thrush, frequent changes and air time; avoid potent steroid-antifungal combinations', 'Correct.', true],
      ['Oral fluconazole first-line', 'Not needed for uncomplicated cases.'],
      ['Stop all diapers', 'Not practical.'],
    ]],
    wrap: 'Ines’s rash clears in 10 days with antifungal cream and her thrush resolves with oral nystatin.',
  },
  debrief: {
    science: 'Candida yeast thrives in warm, moist areas. Antibiotics reduce competing bacteria, letting yeast overgrow. It invades skin folds and spreads with satellite spots.',
    pearl: 'Diaper rash in the creases with satellite papules, especially after antibiotics: candida. Irritant rashes spare the creases.',
    uncertainty: 'Probiotics may reduce antibiotic-associated yeast infections; evidence is mixed.',
    human: 'Ines’s dad felt he was doing everything right. He was; it needed a different cream.',
    closing: 'Location tells the cause.',
  },
  founder: 'Teaching point: microbiome, rash distribution. Pairs with Bastien (seb derm) and acrodermatitis.',
});

export const PSORIASIS = makeCase({
  code: 'CASE-296', slug: 'psoriasis', room: 'childrens-clinic',
  title: 'Silver Scales After Strep', summary: 'Two weeks after strep throat, ten-year-old Tobin broke out in dozens of small, scaly, raindrop-shaped spots on his trunk. His dad has psoriasis.',
  specialty: 'Pediatric Dermatology', system: SK, minutes: [15, 20],
  patient: { name: 'Tobin Mercer', age: 10, concern: 'Many small scaly spots after strep throat', interests: ['Swimming', 'Lego Technic'] },
  art: 'a 10-year-old white boy in a children’s clinic with many small pink scaly drop-shaped spots on his chest and back, a dermatologist showing him a moisturizer, his father with a patch of psoriasis on his elbow',
  opening: {
    scene: 'Two weeks after strep throat, Tobin developed dozens of small, pink, scaly spots shaped like raindrops on his chest, back and thighs. They’re mildly itchy. His dad has psoriasis on his elbows and scalp.',
    dialogue: 'They popped up all at once.',
    narrator: 'A sudden shower of small scaly spots after strep in a child with a family history suggests guttate psoriasis.',
    narratorRole: 'Pediatric dermatologist',
    speaker: 'Tobin’s father',
  },
  history: {
    min: 3, speaker: 'Tobin’s father',
    q: [
      ['When did the spots appear?', 'Two weeks after strep throat.', 'Classic trigger.'],
      ['Do they itch?', 'A little.', 'Mild pruritus.'],
      ['Family history?', 'I have psoriasis.', 'Genetic predisposition.'],
      ['Any joint pain?', 'No.', 'Psoriatic arthritis screen.'],
      ['Any nail changes?', 'Tiny pits.', 'Nail involvement.'],
    ],
  },
  exam: {
    text: 'The dermatologist examines Tobin.',
    f: [['Trunk and thighs', 'Many small, drop-shaped, scaly pink plaques', 'abnormal'], ['Scalp', 'A few scaly patches', 'abnormal'], ['Nails', 'Small pits', 'abnormal'], ['Joints', 'Normal', 'normal'], ['Throat', 'Normal now', 'normal']],
    junior: ['What is psoriasis?', [
      ['An immune condition that makes skin cells grow too fast, forming thick scales', 'Right.', true],
      ['A contagious infection', 'Not contagious.'],
      ['Dirty skin', 'No.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Guttate psoriasis triggered by streptococcal pharyngitis, with nail pitting and family history', 'Correct.', true],
      ['Pityriasis rosea', 'Herald patch, Christmas-tree pattern.'],
      ['Tinea corporis', 'Ring-shaped with central clearing; KOH positive.'],
    ]],
  },
  model: {
    junior: {
      layers: [['genes', 'Inherited tendency from dad', 'Genetic.'], ['trigger', 'Strep stirred up his immune system', 'Trigger.'], ['fast', 'Skin cells grow too fast', 'Days instead of weeks.'], ['scales', 'Thick scaly spots form', 'Raindrop shapes.']],
      clues: [['dad', 'Dad has psoriasis', 'genes', 'Inherited.'], ['strep', 'Strep two weeks ago', 'trigger', 'Trigger.'], ['drops', 'Raindrop spots', 'scales', 'Guttate.'], ['pits', 'Nail pits', 'fast', 'Nail matrix.'], ['scalp', 'Scalp scales', 'scales', 'Typical site.']],
      wrap: 'Tobin inherited a tendency from his dad. Strep stirred up his immune system, making his skin cells grow too fast and form many small, scaly, raindrop-shaped spots.',
    },
    senior: {
      layers: [['il23', 'IL-23/Th17 axis', 'Keratinocyte hyperproliferation.'], ['strepl', 'Streptococcal superantigen trigger', 'Guttate form.'], ['course', 'Course', 'May clear or evolve to plaque psoriasis.'], ['comorb', 'Comorbidities', 'Arthritis, obesity, metabolic, mood.']],
      clues: [['guttate', 'Small drop-like plaques', 'strepl', 'Guttate.'], ['aso', 'Raised ASO', 'strepl', 'Recent strep.'], ['nail', 'Nail pitting', 'il23', 'Psoriasis feature.'], ['fhx', 'Father affected', 'il23', 'Genetic.'], ['nojoint', 'No arthritis', 'comorb', 'Screen.']],
      wrap: 'Your model predicts improvement with topical steroids, vitamin D analogs and possibly narrowband UVB; some children clear fully, others develop chronic plaques.',
    },
  },
  ddx: {
    junior: { options: [
      ['psoriasis', 'Psoriasis after strep', 'leading', 'Raindrop scales, dad has it.'],
      ['pr', 'Pityriasis rosea', 'possible', 'Starts with one big spot.'],
      ['ringworm', 'Ringworm', 'possible', 'Rings with clear centers.'],
    ] },
    senior: { options: [
      ['gp', 'Guttate psoriasis', 'leading', 'Classic.'],
      ['pr', 'Pityriasis rosea', 'possible', 'Herald patch.'],
      ['tinea', 'Tinea corporis', 'possible', 'KOH.'],
      ['syph', 'Secondary syphilis', 'unlikely', 'Palms, soles, age.'],
    ] },
  },
  labs: { r: [
    ['ASO titer', 'High', '', 'normal', 'high'],
    ['KOH of scale', 'Negative', '', 'negative', 'normal'],
  ] },
  decision: {
    junior: ['What helps Tobin’s skin?', [
      ['Moisturizers, medicated creams, maybe light therapy, and keeping him swimming', 'Exactly.', true],
      ['Scrub the scales off', 'Worsens it (new spots at scratches).'],
      ['Stay away from friends', 'Not contagious.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Emollients, mid-potency topical steroids, vitamin D analog, narrowband UVB if widespread, treat persistent strep carriage if relevant, screen for arthritis, address self-esteem; systemic therapy if severe', 'Correct.', true],
      ['Systemic steroids', 'Can cause flares when stopped.'],
      ['Ignore it', 'Treatment improves quality of life.'],
    ]],
    wrap: 'Tobin’s spots fade over two months with creams and light therapy. He keeps swimming and learns to moisturize after the pool.',
  },
  debrief: {
    science: 'In psoriasis, immune signals drive skin cells to multiply much faster than normal, building thick, scaly patches. Strep infections can trigger a sudden shower of small spots in children.',
    pearl: 'Many small scaly drop-shaped spots after strep, especially with family history: guttate psoriasis. Check nails and joints.',
    uncertainty: 'Whether antibiotics for strep prevent guttate flares is unclear.',
    human: 'Tobin worried kids would think he was contagious. A note for school helped.',
    closing: 'Skin shows what the immune system is doing.',
  },
  founder: 'Teaching point: cell turnover and immune signaling. Pairs with pityriasis and tinea cases for a scaly-rash conference.',
});

export const SSSS = makeCase({
  code: 'CASE-297', slug: 'ssss', room: 'emergency-department', emergency: true,
  title: 'Skin That Peels Like a Burn', summary: 'Three-year-old Marigold has fever, tender red skin and large areas peeling around her mouth, neck and armpits. A gentle rub makes the top layer slide off.',
  specialty: 'Pediatric Emergency Medicine and Dermatology', system: SK, minutes: [15, 20],
  patient: { name: 'Marigold Collins', age: 3, concern: 'Fever, painful red skin that peels', interests: ['Dolls', 'Sidewalk chalk'] },
  art: 'a 3-year-old white girl lying on an emergency department bed looking uncomfortable, red skin with wrinkled peeling areas around her neck and armpits, crusting around her mouth, a nurse applying soft dressings, her grandmother beside her',
  opening: {
    scene: 'Marigold had a crusty sore near her nose for a few days. Yesterday she got a fever and her skin turned red and very painful to touch. Today large areas around her neck, armpits and groin are blistering and peeling. Her mouth inside looks normal.',
    dialogue: 'She screams when anyone touches her skin.',
    narrator: 'A staph toxin can split the top layer of skin, causing peeling that looks like a burn. The inside of the mouth is spared.',
    narratorRole: 'Pediatric dermatologist',
    speaker: 'Marigold’s grandmother',
  },
  history: {
    min: 3, speaker: 'Marigold’s grandmother',
    q: [
      ['Any skin infection before this?', 'A crusty sore by her nose.', 'Staph source.'],
      ['Any new medicines?', 'No.', 'SJS/TEN usually follows drugs.'],
      ['Any mouth or eye sores?', 'No.', 'Mucosa spared in SSSS.'],
      ['Is she drinking?', 'Not much; it hurts.', 'Dehydration.'],
      ['Any burns or hot water exposure?', 'No.', 'Exclude scald.'],
    ],
  },
  exam: {
    text: 'The emergency physician examines Marigold.',
    f: [['Temperature', '38.8 °C', 'high'], ['Skin', 'Tender redness with wrinkled peeling in folds; gentle rubbing separates top layer', 'abnormal'], ['Around mouth', 'Radial crusting', 'abnormal'], ['Inside mouth and eyes', 'Normal', 'normal'], ['Hydration', 'Mildly dry', 'note']],
    junior: ['Why is the inside of her mouth normal?', [
      ['The toxin splits a skin protein that isn’t found in the mouth lining', 'Right. That’s a key clue.', true],
      ['She’s been rinsing', 'No.'],
      ['It’s too early', 'It stays spared.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Staphylococcal scalded skin syndrome: exfoliative toxin cleaving desmoglein-1, positive Nikolsky sign, mucosa spared', 'Correct.', true],
      ['Toxic epidermal necrolysis', 'Drug-related, mucosal involvement, full-thickness necrosis.'],
      ['Scald burn', 'History and pattern differ.'],
    ]],
  },
  model: {
    junior: {
      layers: [['staph', 'Staph bacteria infected a small sore', 'Near her nose.'], ['toxin', 'They release a toxin into the blood', 'Exfoliative toxin.'], ['split', 'The toxin cuts a glue in the top skin layer', 'Desmoglein-1.'], ['peel', 'The top layer peels off', 'Like a burn, but shallow.']],
      clues: [['sore', 'Crusty sore by nose', 'staph', 'Source.'], ['red', 'Painful red skin', 'toxin', 'Body-wide.'], ['rub', 'Skin slides with rubbing', 'split', 'Nikolsky sign.'], ['mouth', 'Mouth spared', 'split', 'Different protein.'], ['folds', 'Peeling in folds', 'peel', 'Pattern.']],
      wrap: 'Staph in a sore near Marigold’s nose released a toxin into her blood. The toxin cuts the glue in the top skin layer, so it peels off like a burn, but the mouth lining is spared.',
    },
    senior: {
      layers: [['et', 'Exfoliative toxins A and B', 'Serine proteases.'], ['dsg1', 'Desmoglein-1 cleavage', 'Granular layer split.'], ['kids', 'Young children', 'Immature toxin clearance.'], ['heal', 'Heals without scarring', 'Superficial split.']],
      clues: [['nik', 'Positive Nikolsky', 'dsg1', 'Split.'], ['muc', 'No mucosal involvement', 'dsg1', 'Dsg-3 in mucosa.'], ['age3', 'Age 3', 'kids', 'Renal clearance.'], ['cult', 'Nasal culture S. aureus', 'et', 'Source.'], ['bc', 'Blood culture often negative', 'et', 'Toxin-mediated.']],
      wrap: 'Your model predicts healing without scars in 1 to 2 weeks with IV anti-staph antibiotics, pain control, fluids and gentle skin care.',
    },
  },
  ddx: {
    junior: { options: [
      ['ssss', 'Staph toxin peeling (scalded skin syndrome)', 'leading', 'Painful red peeling, mouth spared.'],
      ['sjs', 'Severe drug reaction (SJS/TEN)', 'cantmiss', 'Mouth and eyes involved.'],
      ['burn', 'Burn', 'possible', 'Would have a burn history.'],
    ] },
    senior: { options: [
      ['ssss', 'SSSS', 'leading', 'Classic.'],
      ['ten', 'TEN', 'cantmiss', 'Drug, mucosa.'],
      ['tss', 'Toxic shock syndrome', 'possible', 'Hypotension, multisystem.'],
      ['kd', 'Kawasaki disease', 'possible', 'Peeling later, other criteria.'],
      ['scald', 'Scald (consider NAT)', 'possible', 'Pattern.'],
    ] },
  },
  labs: { r: [
    ['Nasal swab culture', 'Staphylococcus aureus (MSSA)', '', '—', 'abnormal'],
    ['Blood culture', 'No growth', '', 'no growth', 'normal'],
    ['White cells', '15', '× 10³/µL', '5–15', 'note'],
  ] },
  decision: {
    junior: ['What helps Marigold?', [
      ['Antibiotics through an IV, pain medicine, fluids and gentle skin care', 'Exactly. It heals without scars.', true],
      ['Steroid cream', 'Not the treatment.'],
      ['Scrub the peeling skin', 'Very painful and harmful.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Admit, IV anti-staph beta-lactam (or vancomycin if MRSA risk) plus clindamycin to reduce toxin, analgesia, IV fluids, petrolatum and non-adherent dressings, avoid adhesive tape, transition to oral when improving', 'Correct.', true],
      ['Systemic steroids', 'May worsen infection.'],
      ['Debride skin surgically', 'Not necessary.'],
    ]],
    wrap: 'Marigold improves within 48 hours of antibiotics. Her skin heals in 10 days without scars.',
  },
  debrief: {
    science: 'Staph bacteria release toxins that cut desmoglein-1, a protein that glues together the top layers of skin. The skin peels at a shallow level, so it heals without scarring. Mucous membranes use a different protein and are spared.',
    pearl: 'Fever, tender red skin and superficial peeling with sparing of the mouth and eyes in a young child: SSSS. Mucosal involvement suggests SJS/TEN instead.',
    uncertainty: 'Rising MRSA rates change empiric antibiotic choices in some regions.',
    human: 'Marigold’s grandmother was afraid it was a burn and she’d be blamed. A clear diagnosis brought relief.',
    closing: 'The level of a split decides the disease.',
  },
  founder: 'Teaching point: skin layers and adhesion proteins. Future SVG: skin layers with split levels (original). Pairs with SJS and impetigo.',
});

export const IMPETIGO = makeCase({
  code: 'CASE-298', slug: 'impetigo', room: 'childrens-clinic',
  title: 'Honey-Colored Crusts', summary: 'Five-year-old Rocco has spreading sores with honey-colored crusts around his nose and mouth. Three kids in his class have them too.',
  specialty: 'General Pediatrics', system: SK, minutes: [10, 15],
  patient: { name: 'Rocco Esposito', age: 5, concern: 'Crusty sores around his nose and mouth', interests: ['Soccer', 'Comic books'] },
  art: 'a 5-year-old Italian American boy in a children’s clinic with honey-colored crusted sores around his nostrils and mouth, a pediatrician wearing gloves, an antibiotic ointment tube and a handwashing poster',
  opening: {
    scene: 'Rocco had a runny nose last week. Now he has red sores around his nose and mouth covered with golden, honey-colored crusts. They’re spreading. Three classmates have similar sores.',
    dialogue: 'They keep spreading when he touches them.',
    narrator: 'Golden crusts are the hallmark of a very common, very contagious skin infection.',
    narratorRole: 'Pediatrician',
    speaker: 'Rocco’s mother',
  },
  history: {
    min: 3, speaker: 'Rocco’s mother',
    q: [
      ['When did the sores start?', 'Four days ago.', 'Acute.'],
      ['Has he been sick?', 'A runny nose before.', 'Broken skin from wiping.'],
      ['Are others affected?', 'Three kids in his class.', 'Spread by contact.'],
      ['Any fever?', 'No.', 'Localized.'],
      ['Any dark urine later?', 'No.', 'PSGN can follow strep impetigo.'],
    ],
  },
  exam: {
    text: 'The pediatrician examines Rocco.',
    f: [['Around nose and mouth', 'Red erosions with honey-colored crusts', 'abnormal'], ['Lymph nodes', 'Small neck nodes', 'note'], ['Temperature', 'Normal', 'normal'], ['Elsewhere', 'One spot on forearm', 'abnormal']],
    junior: ['Why did the sores spread to his arm?', [
      ['He touched or scratched the sores and spread the bacteria', 'Right.', true],
      ['It traveled through his blood', 'Not usually.'],
      ['Coincidence', 'Spread by touch.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Nonbullous impetigo (S. aureus and/or group A strep) after nasal irritation, localized', 'Correct.', true],
      ['Herpes simplex', 'Grouped vesicles, painful.'],
      ['Eczema herpeticum', 'Punched-out erosions in eczema.'],
    ]],
  },
  model: {
    junior: {
      layers: [['break', 'Wiping a runny nose broke the skin', 'Entry point.'], ['bacteria', 'Staph or strep got in', 'Skin bacteria.'], ['crust', 'Fluid dried into golden crusts', 'Honey color.'], ['spread', 'Touching spread it to new spots and friends', 'Contagious.']],
      clues: [['runny', 'Runny nose', 'break', 'Entry.'], ['honey', 'Honey crusts', 'crust', 'Classic.'], ['class', 'Classmates have it', 'spread', 'Contagious.'], ['arm', 'Spot on arm', 'spread', 'Self-spread.'], ['noFever', 'No fever', 'bacteria', 'Localized.']],
      wrap: 'Wiping his runny nose broke Rocco’s skin, letting staph or strep bacteria in. Fluid from the sores dried into golden crusts, and touching spread it to new spots and friends.',
    },
    senior: {
      layers: [['sa', 'S. aureus most common; GAS in some', 'Superficial.'], ['nonbullous', 'Nonbullous form', 'Honey crusts.'], ['contag', 'Autoinoculation and contact spread', 'Schools.'], ['psgn', 'Post-strep GN risk', 'Not prevented by antibiotics.']],
      clues: [['crustl', 'Honey crusts', 'nonbullous', 'Classic.'], ['loc', 'Localized, few lesions', 'sa', 'Topical OK.'], ['contacts', 'School cluster', 'contag', 'Spread.'], ['culture', 'Not routinely needed', 'sa', 'Clinical.'], ['arml', 'Satellite lesion', 'contag', 'Autoinoculation.']],
      wrap: 'Your model predicts clearing within a week with topical mupirocin and hygiene; oral antibiotics for widespread lesions.',
    },
  },
  ddx: {
    junior: { options: [
      ['impetigo', 'Impetigo', 'leading', 'Honey crusts, spreading, classmates.'],
      ['cold', 'Cold sores', 'possible', 'Small blisters, painful.'],
      ['eczema', 'Eczema', 'possible', 'Dry, itchy.'],
    ] },
    senior: { options: [
      ['imp', 'Nonbullous impetigo', 'leading', 'Classic.'],
      ['hsv', 'HSV', 'possible', 'Vesicles.'],
      ['contact', 'Contact dermatitis', 'possible', 'Itchy.'],
      ['ecthyma', 'Ecthyma', 'possible', 'Deeper ulcers.'],
    ] },
  },
  labs: { r: [
    ['Testing', 'Not needed for typical impetigo', '', '—', 'note'],
  ] },
  decision: {
    junior: ['What helps Rocco and his class?', [
      ['Antibiotic ointment, washing hands, trimming nails, separate towels and staying home until 24 hours of treatment', 'Exactly.', true],
      ['Pick off the crusts', 'Spreads it.'],
      ['Nothing; it’s mild', 'Treatment stops spread.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Topical mupirocin or retapamulin for limited disease, gentle crust removal with soap and water, hand hygiene, return to school after 24 hours of treatment; oral cephalexin (or clindamycin if MRSA) for extensive disease', 'Correct.', true],
      ['Oral antibiotics for every case', 'Topical is enough for limited disease.'],
      ['Topical steroids', 'Worsen infection.'],
    ]],
    wrap: 'Rocco’s sores heal in five days with ointment. The class does a handwashing challenge.',
  },
  debrief: {
    science: 'Impetigo is a superficial skin infection, usually from staph or strep entering small breaks in the skin. Fluid from the sores dries into golden crusts and spreads easily by touch.',
    pearl: 'Honey-colored crusts around the nose and mouth: impetigo. Topical antibiotics work for limited disease.',
    uncertainty: 'Resistance to topical antibiotics is rising.',
    human: 'Rocco felt embarrassed. His teacher reminded the class that germs don’t mean anyone is dirty.',
    closing: 'Small cracks let germs in.',
  },
  founder: 'Teaching point: skin barrier and contagion (Junior Unit 5/6). Pairs with Dominic (PSGN after strep) and SSSS.',
});
