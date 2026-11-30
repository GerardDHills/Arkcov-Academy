import { makeCase } from './kit';

// Skin cases, part C. Values are illustrative teaching values.

const SK = 'Skin';

export const MOLLUSCUM = makeCase({
  code: 'CASE-304', slug: 'molluscum', room: 'childrens-clinic',
  title: 'Pearly Bumps With a Dimple', summary: 'Five-year-old Ezio has small, shiny, flesh-colored bumps with a tiny dimple in the center on his arms and belly. His sister has them too.',
  specialty: 'General Pediatrics', system: SK, minutes: [10, 15],
  patient: { name: 'Ezio Romano-Kim', age: 5, concern: 'Small shiny bumps that keep spreading', interests: ['Swim lessons', 'Dinosaurs'] },
  art: 'a 5-year-old boy of Italian and Korean heritage in a children’s clinic with small pearly dome-shaped bumps on his forearm, a pediatrician using a magnifying lens, his mother and younger sister beside him',
  opening: {
    scene: 'Ezio has had small, shiny, firm bumps on his arms and belly for two months. Each has a tiny dimple in the center. More keep appearing, and his sister now has a few. Some around them look a bit red and itchy.',
    dialogue: 'Are these warts? They keep multiplying.',
    narrator: 'Shiny dome bumps with a central dimple come from a pox virus that the immune system clears eventually.',
    narratorRole: 'Pediatrician',
    speaker: 'Ezio’s mother',
  },
  history: {
    min: 3, speaker: 'Ezio’s mother',
    q: [
      ['How long have they been there?', 'Two months.', 'Typical.'],
      ['Do they share baths or towels?', 'Yes, with his sister.', 'Spread.'],
      ['Does he have eczema?', 'A little.', 'Spreads more in eczema.'],
      ['Any swimming?', 'Weekly lessons.', 'Common setting.'],
      ['Are some red or inflamed?', 'A few.', 'Can mean the immune system is clearing them.'],
    ],
  },
  exam: {
    text: 'The pediatrician examines Ezio.',
    f: [['Arms and belly', 'About 20 small, shiny, dome-shaped papules with central dimple', 'abnormal'], ['Around some', 'Mild eczema-like redness', 'note'], ['Elsewhere', 'Normal', 'normal']],
    junior: ['What causes these bumps?', [
      ['A common skin virus called molluscum contagiosum', 'Right.', true],
      ['Bug bites', 'No.'],
      ['Acne', 'Not in a 5-year-old like this.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Molluscum contagiosum with surrounding dermatitis, likely beginning immune clearance (BOTE sign in some)', 'Correct.', true],
      ['Flat warts', 'Flat, no central dimple.'],
      ['Folliculitis', 'Pustules around hairs.'],
    ]],
  },
  model: {
    junior: {
      layers: [['virus', 'A pox virus infects the top skin layer', 'Molluscum.'], ['spread', 'Spreads by touch, towels and scratching', 'Siblings.'], ['bumps', 'Forms shiny bumps with dimples', 'Classic.'], ['clear', 'The immune system clears it in months', 'Inflamed bumps signal clearance.']],
      clues: [['dimple', 'Central dimple', 'bumps', 'Classic.'], ['sister', 'Sister has them', 'spread', 'Contagious.'], ['towels', 'Shared towels', 'spread', 'Spread.'], ['red', 'Some red bumps', 'clear', 'Immune response.'], ['eczema', 'Eczema', 'spread', 'Scratching spreads.']],
      wrap: 'A pox virus infects the top layer of Ezio’s skin, making shiny bumps with dimples. It spreads by touch and towels, and his immune system will clear it over months.',
    },
    senior: {
      layers: [['mcv', 'Molluscum contagiosum virus (poxvirus)', 'Epidermal infection.'], ['mb', 'Molluscum bodies', 'Intracytoplasmic inclusions.'], ['course', 'Self-limited, 6 to 18 months', 'Course.'], ['immuno', 'Extensive in immunodeficiency', 'Consider if severe.']],
      clues: [['umb', 'Umbilicated papules', 'mcv', 'Classic.'], ['derm', 'Molluscum dermatitis', 'course', 'Common.'], ['bote', 'Inflamed lesions', 'course', 'Immune clearance.'], ['sib', 'Sibling spread', 'mcv', 'Contagious.'], ['count', 'About 20 lesions', 'immuno', 'Not extensive.']],
      wrap: 'Your model predicts spontaneous resolution; treatment is optional (cantharidin, curettage or newer topicals) for many lesions, discomfort or social concerns.',
    },
  },
  ddx: {
    junior: { options: [
      ['mc', 'Molluscum contagiosum', 'leading', 'Shiny bumps with dimples.'],
      ['warts', 'Warts', 'possible', 'Rough surface, no dimple.'],
      ['chickenpox', 'Chickenpox', 'unlikely', 'Blisters, fever.'],
    ] },
    senior: { options: [
      ['mc', 'Molluscum contagiosum', 'leading', 'Classic.'],
      ['vv', 'Verruca plana', 'possible', 'Flat.'],
      ['jxg', 'Juvenile xanthogranuloma', 'possible', 'Yellowish, single.'],
      ['crypto', 'Disseminated fungal infection', 'unlikely', 'Immunocompromised.'],
    ] },
  },
  labs: { r: [
    ['Testing', 'Not needed', '', '—', 'note'],
  ] },
  decision: {
    junior: ['What helps Ezio?', [
      ['Waiting for his body to clear them, treating eczema, not sharing towels, or a quick in-office treatment if bothersome', 'Exactly.', true],
      ['Squeeze them', 'Spreads and can scar.'],
      ['Keep him out of swim lessons', 'Not necessary; cover lesions.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Shared decision: watchful waiting vs cantharidin or curettage or newer topical options, treat associated dermatitis, avoid sharing towels, no school or swim exclusion (cover lesions)', 'Correct.', true],
      ['Oral antivirals', 'Not effective.'],
      ['Aggressive freezing for all', 'Painful for young children.'],
    ]],
    wrap: 'Ezio’s family chooses waiting plus eczema care. Over 8 months the bumps clear.',
  },
  debrief: {
    science: 'Molluscum is a pox virus that infects only the top skin layer, forming dome-shaped bumps filled with virus. The immune system eventually recognizes and clears it.',
    pearl: 'Shiny, flesh-colored bumps with central dimples in a child: molluscum. Treatment is optional; it clears on its own.',
    uncertainty: 'Which treatments truly speed clearance compared with waiting is debated.',
    human: 'Ezio’s mom worried they were warts that would last forever. Knowing they’d go away helped.',
    closing: 'Sometimes the body just needs time.',
  },
  founder: 'Teaching point: viruses and skin immunity. Pairs with Kiri (eczema) and Florence (scabies).',
});

export const SCABIES = makeCase({
  code: 'CASE-305', slug: 'scabies', room: 'childrens-clinic',
  title: 'Itching That’s Worst at Night', summary: 'Eight-year-old Florence and her whole family itch intensely, especially at night. She has tiny bumps between her fingers and on her wrists.',
  specialty: 'General Pediatrics', system: SK, minutes: [10, 15],
  patient: { name: 'Florence Adair', age: 8, concern: 'Severe itching at night, bumps between fingers', interests: ['Gymnastics', 'Puzzles'] },
  art: 'an 8-year-old white girl scratching her wrist in a children’s clinic, tiny red bumps and thin wavy lines between her fingers, a pediatrician with a magnifier, a permethrin cream tube on the counter, her father also scratching his arm',
  opening: {
    scene: 'Florence has been itching for three weeks, worst at night. She has small red bumps between her fingers, on her wrists, armpits and waist. Her dad and little brother are itching too. They had cousins stay over a month ago.',
    dialogue: 'We’re all itching. Is it bed bugs?',
    narrator: 'Night itching that spreads through a household, with bumps in the finger webs, points to a tiny mite.',
    narratorRole: 'Pediatrician',
    speaker: 'Florence’s father',
  },
  history: {
    min: 3, speaker: 'Florence’s father',
    q: [
      ['When is the itching worst?', 'At night.', 'Classic.'],
      ['Who else itches?', 'The whole family.', 'Household spread.'],
      ['When did it start?', 'A few weeks after cousins visited.', 'Delayed sensitization.'],
      ['Where are the bumps?', 'Between fingers, wrists, waist.', 'Typical sites.'],
      ['Any bites seen in a line?', 'Not lines of bites.', 'Bed bugs bite exposed skin.'],
    ],
  },
  exam: {
    text: 'The pediatrician examines Florence.',
    f: [['Finger webs', 'Small papules and thin, wavy, gray lines (burrows)', 'abnormal'], ['Wrists and waist', 'Red bumps with scratch marks', 'abnormal'], ['Face and scalp', 'Clear', 'normal'], ['Signs of infection', 'Some honey crusts', 'note']],
    junior: ['Why must the whole family be treated at the same time?', [
      ['Mites spread by close contact, so untreated family members would reinfect each other', 'Right.', true],
      ['Only she needs treatment', 'Others will pass it back.'],
      ['To be fair', 'It’s about spread.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Classic scabies (Sarcoptes scabiei) with burrows and secondary impetiginization; household treatment', 'Correct.', true],
      ['Atopic dermatitis', 'Doesn’t spread through the household.'],
      ['Bed bug bites', 'Exposed skin, no burrows.'],
    ]],
  },
  model: {
    junior: {
      layers: [['mite', 'Tiny mites burrow into the top skin layer', 'Sarcoptes.'], ['eggs', 'They lay eggs in tunnels', 'Burrows.'], ['allergy', 'The body becomes allergic to them', 'Weeks later.'], ['itch', 'Intense itching, worse at night', 'Scratching.']],
      clues: [['night', 'Itch worst at night', 'itch', 'Classic.'], ['family', 'Whole family itching', 'mite', 'Spread.'], ['webs', 'Bumps between fingers', 'mite', 'Favorite spot.'], ['burrow', 'Wavy lines', 'eggs', 'Tunnels.'], ['delay', 'Started weeks after visit', 'allergy', 'Sensitization.']],
      wrap: 'Tiny mites burrow into Florence’s skin and lay eggs in tunnels. Weeks later, her body became allergic to them, causing intense itching that’s worst at night.',
    },
    senior: {
      layers: [['sarcoptes', 'Sarcoptes scabiei var. hominis', 'Burrows in stratum corneum.'], ['hyper', 'Type IV hypersensitivity', '3 to 6 weeks after first infestation.'], ['spread', 'Prolonged skin contact', 'Households.'], ['crusted', 'Crusted scabies in immunocompromised', 'Highly contagious.']],
      clues: [['burrowsl', 'Burrows', 'sarcoptes', 'Pathognomonic.'], ['scrape', 'Mites on skin scraping', 'sarcoptes', 'Confirms.'], ['dist', 'Webs, wrists, waist', 'sarcoptes', 'Distribution.'], ['hh', 'Household cases', 'spread', 'Contacts.'], ['imp', 'Secondary impetigo', 'hyper', 'Scratching.']],
      wrap: 'Your model predicts cure with permethrin 5% applied neck down (repeat in 1 week) for all household contacts, plus washing bedding; itch may last 2 to 4 weeks after treatment.',
    },
  },
  ddx: {
    junior: { options: [
      ['scabies', 'Scabies mites', 'leading', 'Night itch, family itching, finger webs.'],
      ['bedbugs', 'Bed bugs', 'possible', 'Bites on exposed skin.'],
      ['eczema', 'Eczema', 'possible', 'Not usually the whole family.'],
    ] },
    senior: { options: [
      ['scab', 'Scabies', 'leading', 'Classic.'],
      ['ad', 'Atopic dermatitis', 'possible', 'Flexures, personal history.'],
      ['bb', 'Bed bug bites', 'possible', 'Exposed skin.'],
      ['pap', 'Papular urticaria', 'possible', 'Insect bites.'],
    ] },
  },
  labs: { r: [
    ['Skin scraping', 'Mite and eggs seen', '', '—', 'abnormal'],
  ] },
  decision: {
    junior: ['What helps Florence’s family?', [
      ['Everyone uses the mite cream on the same night, repeat in a week, and wash bedding and clothes in hot water', 'Exactly.', true],
      ['Only treat Florence', 'Family would reinfect her.'],
      ['Throw away the furniture', 'Not necessary.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Permethrin 5% for patient and all close contacts simultaneously, repeat in 7 to 14 days, wash bedding and clothes or bag for 72 hours, antihistamines for itch, treat impetigo; oral ivermectin if over 15 kg and permethrin fails', 'Correct.', true],
      ['Topical steroid alone', 'Doesn’t kill mites.'],
      ['Exclude from school for 2 weeks', 'Return after first treatment.'],
    ]],
    wrap: 'The whole family treats together. Florence’s itching fades over three weeks, and no new bumps appear.',
  },
  debrief: {
    science: 'Scabies mites burrow into the outer skin layer and lay eggs. After a few weeks, the immune system becomes sensitized to the mites and their waste, causing intense itching.',
    pearl: 'Night itching, bumps in finger webs and wrists, and itchy household members: scabies. Treat everyone at once.',
    uncertainty: 'Resistance to permethrin may be increasing in some regions.',
    human: 'Florence’s dad felt embarrassed. The pediatrician explained scabies has nothing to do with cleanliness.',
    closing: 'Treat the household, not just the patient.',
  },
  founder: 'Teaching point: parasites and hypersensitivity (Junior Unit 6 ecosystems). Pairs with Rocco (impetigo) and Ezio (molluscum).',
});

export const HEMANGIOMA = makeCase({
  code: 'CASE-306', slug: 'hemangioma', room: 'childrens-clinic',
  title: 'The Strawberry Near Her Eye', summary: 'Two-month-old Juliette has a bright red, raised “strawberry” spot on her upper eyelid that is growing quickly. It’s starting to droop her lid.',
  specialty: 'Pediatric Dermatology', system: SK, minutes: [15, 20],
  patient: { name: 'Baby Juliette Marchand', age: '2 months', concern: 'Fast-growing red bump on eyelid', interests: [] },
  art: 'a 2-month-old French American baby girl in a children’s clinic with a bright red raised strawberry-like birthmark on her upper eyelid partially drooping the lid, a dermatologist and ophthalmologist examining, her mother holding her',
  opening: {
    scene: 'Juliette was born with a faint pink spot on her upper eyelid. Over two months it became bright red, raised and is growing fast. Her eyelid now droops partly over her eye.',
    dialogue: 'It was tiny at birth. Now it’s covering her eye.',
    narrator: 'Infantile hemangiomas grow fast in early months, then shrink. But location can make waiting unsafe.',
    narratorRole: 'Pediatric dermatologist',
    speaker: 'Juliette’s mother',
  },
  history: {
    min: 3, speaker: 'Juliette’s mother',
    q: [
      ['When did it appear?', 'A faint spot at birth.', 'Typical.'],
      ['How fast is it growing?', 'Bigger every week.', 'Proliferative phase.'],
      ['Does she still open her eye?', 'Partly.', 'Vision risk.'],
      ['Was she born early or a twin?', 'Born a bit early.', 'Risk factors.'],
      ['Any other spots?', 'No.', 'Multiple suggest liver hemangiomas.'],
    ],
  },
  exam: {
    text: 'The dermatologist examines Juliette.',
    f: [['Upper eyelid', '2 cm bright red, raised, soft lesion', 'abnormal'], ['Eyelid', 'Droops over part of the pupil', 'abnormal'], ['Eye exam', 'Early astigmatism in that eye', 'abnormal'], ['Elsewhere', 'No other lesions', 'normal']],
    junior: ['Why can’t doctors just wait for it to shrink?', [
      ['If it blocks the eye during infancy, the brain can lose vision in that eye permanently', 'Right.', true],
      ['They can always wait', 'Not near the eye.'],
      ['It will never shrink', 'It usually does, but slowly.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Periocular infantile hemangioma in proliferative phase with ptosis and astigmatism: risk of amblyopia; treat with propranolol', 'Correct.', true],
      ['Port-wine stain', 'Flat, present at birth, doesn’t grow fast.'],
      ['Congenital hemangioma', 'Fully formed at birth.'],
    ]],
  },
  model: {
    junior: {
      layers: [['vessels', 'Extra blood vessel cells grow quickly', 'Hemangioma.'], ['grow', 'Fast growth in first months', 'Proliferation.'], ['block', 'Near the eye, it blocks vision', 'Eye at risk.'], ['shrink', 'Medicine slows it; later it shrinks', 'Involution.']],
      clues: [['birth', 'Faint at birth, grew fast', 'grow', 'Classic.'], ['red', 'Bright red, raised', 'vessels', 'Vascular.'], ['droop', 'Eyelid droops', 'block', 'Vision.'], ['astig', 'Astigmatism', 'block', 'Pressure on eye.'], ['propran', 'Responds to propranolol', 'shrink', 'Treatment.']],
      wrap: 'Extra blood vessel cells are growing quickly on Juliette’s eyelid. It’s blocking her vision, so medicine is needed to slow and shrink it before her eye is harmed.',
    },
    senior: {
      layers: [['glut1', 'GLUT1-positive endothelial proliferation', 'Infantile hemangioma.'], ['phase', 'Proliferation to 5 months, then involution', 'Timing.'], ['highrisk', 'High-risk locations', 'Periocular, airway, lumbosacral, segmental face.'], ['beta', 'Propranolol', 'Vasoconstriction, VEGF effects.']],
      clues: [['loc', 'Periocular', 'highrisk', 'Amblyopia risk.'], ['ptosis', 'Ptosis over pupil', 'highrisk', 'Urgent.'], ['age', '2 months', 'phase', 'Window to treat.'], ['single', 'Single lesion', 'glut1', 'No liver screen.'], ['echo', 'Not segmental, no PHACE features', 'highrisk', 'No further workup.']],
      wrap: 'Your model predicts rapid softening and shrinkage on oral propranolol, with ophthalmology monitoring for amblyopia.',
    },
  },
  ddx: {
    junior: { options: [
      ['ih', 'Infantile hemangioma', 'leading', 'Faint at birth, grew fast, red and raised.'],
      ['pws', 'Port-wine stain', 'possible', 'Flat and doesn’t grow fast.'],
      ['infection', 'Eyelid infection', 'unlikely', 'Not red and growing like this.'],
    ] },
    senior: { options: [
      ['ih', 'Infantile hemangioma', 'leading', 'Classic.'],
      ['ch', 'Congenital hemangioma', 'possible', 'Full size at birth.'],
      ['pg', 'Pyogenic granuloma', 'possible', 'Older infants, bleeds.'],
      ['rms', 'Rhabdomyosarcoma', 'cantmiss', 'Firm, not vascular.'],
    ] },
  },
  labs: { r: [
    ['Eye exam', 'Astigmatism in affected eye', '', '—', 'abnormal'],
    ['Baseline heart rate and blood pressure', 'Normal', '', 'normal', 'normal'],
  ] },
  decision: {
    junior: ['What helps Juliette?', [
      ['A heart-rate medicine (propranolol) that shrinks hemangiomas, and eye checks', 'Exactly.', true],
      ['Wait until she’s 5', 'Vision could be lost.'],
      ['Surgery first', 'Medicine first.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Oral propranolol with feeds (hold if not eating to avoid hypoglycemia), ophthalmology for amblyopia and patching if needed, continue to about 12 months, taper', 'Correct.', true],
      ['Observation only', 'High-risk location.'],
      ['Steroids first-line', 'Propranolol preferred.'],
    ]],
    wrap: 'Juliette starts propranolol. Within two weeks, her hemangioma softens and her eyelid lifts. Her vision develops normally.',
  },
  debrief: {
    science: 'Infantile hemangiomas are growths of blood vessel cells that multiply rapidly in the first months, then slowly shrink. Propranolol tightens vessels and slows growth signals.',
    pearl: 'Fast-growing red raised birthmark in the first months: infantile hemangioma. Treat high-risk locations (eye, airway, lumbar, large facial) early.',
    uncertainty: 'How propranolol works on hemangiomas is not fully understood.',
    human: 'Juliette’s mom worried about the “heart medicine.” Learning why it works eased her fear.',
    closing: 'Location matters more than size.',
  },
  founder: 'Teaching point: angiogenesis (pairs with ROP), amblyopia. Pairs with Ivy (Sturge-Weber port-wine stain).',
});

export const ACNE = makeCase({
  code: 'CASE-307', slug: 'acne', room: 'childrens-clinic',
  title: 'Acne That Hurts and Scars', summary: 'Sixteen-year-old Dante has deep, painful bumps on his face, chest and back that leave scars. Over-the-counter washes haven’t helped. He’s skipping school photos.',
  specialty: 'Adolescent Medicine and Dermatology', system: SK, minutes: [15, 20],
  patient: { name: 'Dante Williams', age: 16, concern: 'Painful acne with scarring', interests: ['Basketball', 'Music production'] },
  art: 'a 16-year-old Black teen boy in a children’s clinic with deep inflamed acne bumps and darker marks on his cheeks and jawline, a dermatologist explaining a treatment plan, a basketball resting on the floor',
  opening: {
    scene: 'Dante has had acne for three years. Now he has deep, painful nodules on his face, chest and back that leave dark marks and pitted scars. Store-bought washes and a cream didn’t help. He avoids photos and feels low.',
    dialogue: 'I don’t even want to take my shirt off at practice.',
    narrator: 'Acne is common, but scarring, pain and its effect on mood are reasons for effective treatment.',
    narratorRole: 'Adolescent medicine physician',
  },
  history: {
    min: 3,
    q: [
      ['What have you tried?', 'Benzoyl peroxide wash, an over-the-counter cream.', 'Failed first-line.'],
      ['Do the bumps leave scars?', 'Yes, and dark marks.', 'Scarring and hyperpigmentation.'],
      ['How is it affecting you?', 'I feel down and avoid people.', 'Screen mood.'],
      ['Any supplements or muscle-building products?', 'Whey protein sometimes.', 'Can worsen acne in some.'],
      ['Any family history of severe acne?', 'My dad had scars.', 'Genetic.'],
    ],
  },
  exam: {
    text: 'The physician examines Dante.',
    f: [['Face', 'Inflamed papules, deep nodules, open and closed comedones', 'abnormal'], ['Chest and back', 'Nodules and scars', 'abnormal'], ['Skin marks', 'Dark spots and pitted scars', 'abnormal'], ['Mood screen', 'Mild depressive symptoms', 'note']],
    junior: ['What four things cause acne?', [
      ['Oil, clogged pores, bacteria and inflammation', 'Right. Treatment targets each.', true],
      ['Chocolate and dirt', 'Not the main causes.'],
      ['Washing too little only', 'Not the main cause.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Severe nodular acne with scarring and post-inflammatory hyperpigmentation, failing topical therapy; consider isotretinoin', 'Correct.', true],
      ['Folliculitis', 'Pustules around hairs, not comedones.'],
      ['Hidradenitis suppurativa', 'Armpits and groin.'],
    ]],
  },
  model: {
    junior: {
      layers: [['hormones', 'Teen hormones increase oil', 'Sebum.'], ['plug', 'Skin cells clog pores', 'Comedones.'], ['bacteria', 'Skin bacteria grow in plugged pores', 'Cutibacterium.'], ['inflame', 'Inflammation makes deep painful bumps that scar', 'Nodules.']],
      clues: [['teen', 'Teen age', 'hormones', 'Oil.'], ['comed', 'Blackheads and whiteheads', 'plug', 'Clogged.'], ['nodules', 'Deep bumps', 'inflame', 'Inflammation.'], ['scars', 'Scars', 'inflame', 'Damage.'], ['dark', 'Dark marks', 'inflame', 'Pigment response.']],
      wrap: 'Teen hormones increase Dante’s skin oil, skin cells clog pores, bacteria grow inside and inflammation creates deep, painful bumps that scar.',
    },
    senior: {
      layers: [['sebum', 'Androgen-driven sebum', 'Pilosebaceous unit.'], ['ker', 'Follicular hyperkeratinization', 'Microcomedone.'], ['cacnes', 'C. acnes and innate immunity', 'Inflammation.'], ['iso', 'Isotretinoin', 'Targets all four pathways.']],
      clues: [['nod', 'Nodulocystic lesions', 'cacnes', 'Severe.'], ['scarsl', 'Scarring', 'iso', 'Indication.'], ['fail', 'Failed topical therapy', 'iso', 'Indication.'], ['pih', 'Post-inflammatory hyperpigmentation', 'cacnes', 'Common in darker skin.'], ['mood', 'Mood symptoms', 'iso', 'Monitor carefully.']],
      wrap: 'Your model predicts long-term clearance with isotretinoin (with mood monitoring and lab checks), or combination therapy with oral doxycycline plus topical retinoid and benzoyl peroxide as a bridge.',
    },
  },
  ddx: {
    junior: { options: [
      ['acne', 'Severe acne', 'leading', 'Deep bumps, scars, blackheads.'],
      ['folliculitis', 'Infected hair follicles', 'possible', 'No blackheads.'],
      ['steroid', 'Acne from steroids or supplements', 'possible', 'Check products.'],
    ] },
    senior: { options: [
      ['nodular', 'Severe nodular acne vulgaris', 'leading', 'Classic.'],
      ['steroid', 'Anabolic steroid acne', 'cantmiss', 'Ask about muscle products.'],
      ['hs', 'Hidradenitis suppurativa', 'possible', 'Folds.'],
      ['pcos', 'Hyperandrogenism (in females)', 'unlikely', 'Male patient.'],
    ] },
  },
  labs: { r: [
    ['Baseline lipids and liver tests (before isotretinoin)', 'Normal', '', 'normal', 'normal'],
    ['PHQ-A depression screen', 'Mild symptoms', '', 'none', 'note'],
  ] },
  decision: {
    junior: ['What helps Dante?', [
      ['A strong treatment plan from a dermatologist, gentle skin care and support for how he’s feeling', 'Exactly.', true],
      ['Scrub harder', 'Irritates skin.'],
      ['Pop the bumps', 'Worsens scarring.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Start isotretinoin with iPLEDGE requirements, monthly labs as indicated, mood screening at each visit, sunscreen for hyperpigmentation, moisturizer and lip balm; counseling and follow-up for mood', 'Correct.', true],
      ['More over-the-counter products', 'Already failed.'],
      ['Long-term antibiotics alone', 'Resistance; combine with topicals and limit duration.'],
    ]],
    wrap: 'Dante completes five months of isotretinoin with regular mood check-ins. His acne clears, and he takes his team photo with his shirt on and a big smile.',
  },
  debrief: {
    science: 'Acne comes from four factors: more oil from hormones, clogged pores, bacteria, and inflammation. Deep inflammation damages the skin, causing scars and dark marks, especially in darker skin.',
    pearl: 'Nodular or scarring acne, or acne affecting mood, deserves strong treatment, often isotretinoin. Screen mood throughout.',
    uncertainty: 'Whether isotretinoin affects mood is still debated; monitoring is standard.',
    human: 'Dante felt acne was just something to tough out. Treatment changed how he saw himself.',
    closing: 'Skin conditions can weigh heavily on the mind.',
  },
  founder: 'Teaching point: hormones and skin, mental health. Pairs with puberty cases in batch 10.',
});

export const ACRODERMATITIS = makeCase({
  code: 'CASE-308', slug: 'acrodermatitis', room: 'childrens-clinic',
  title: 'Rash Around the Mouth, Diaper and Fingers', summary: 'Seven-month-old Lucien was weaned from breast milk a month ago. Now he has red, crusted rashes around his mouth, diaper area and fingertips, diarrhea and thin hair.',
  specialty: 'Pediatric Dermatology and Nutrition', system: SK, minutes: [15, 20],
  patient: { name: 'Baby Lucien Dubois', age: '7 months', concern: 'Rash around mouth, diaper and fingers with diarrhea', interests: [] },
  art: 'a 7-month-old French baby boy fussy on his father’s lap in a children’s clinic with red crusted rash around his mouth and on his fingertips, thin hair, a dermatologist and dietitian discussing zinc supplements',
  opening: {
    scene: 'Lucien was breastfed until 6 months, then switched to formula. Within weeks, red, scaly, crusted patches appeared around his mouth, eyes, diaper area and fingertips. He has diarrhea, is irritable and his hair is thinning.',
    dialogue: 'Every cream makes it worse. And he’s so cranky.',
    narrator: 'A rash around the openings of the body and the fingertips, with diarrhea, points to missing zinc.',
    narratorRole: 'Pediatric dermatologist',
    speaker: 'Lucien’s father',
  },
  history: {
    min: 3, speaker: 'Lucien’s father',
    q: [
      ['When did it start?', 'A few weeks after we stopped breastfeeding.', 'Breast milk has a zinc-binding factor.'],
      ['Any diarrhea?', 'Yes, loose stools.', 'Triad.'],
      ['Is his hair thinning?', 'Yes.', 'Alopecia.'],
      ['Any family history?', 'Parents are cousins.', 'Autosomal recessive form.'],
      ['Has he had infections?', 'Some skin yeast.', 'Secondary infection.'],
    ],
  },
  exam: {
    text: 'The dermatologist examines Lucien.',
    f: [['Around mouth and eyes', 'Red, scaly, crusted plaques', 'abnormal'], ['Diaper area', 'Sharply edged red plaques', 'abnormal'], ['Fingertips', 'Red and peeling around nails', 'abnormal'], ['Hair', 'Sparse', 'abnormal'], ['Mood', 'Irritable', 'note']],
    junior: ['Why might stopping breast milk matter?', [
      ['Breast milk helps babies absorb zinc; without it, babies who absorb poorly run low', 'Right.', true],
      ['Formula causes rashes', 'Not directly.'],
      ['Coincidence', 'Timing is a clue.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Acrodermatitis enteropathica (SLC39A4 zinc transporter defect) unmasked at weaning: periorificial and acral dermatitis, diarrhea, alopecia, low zinc and alkaline phosphatase', 'Correct.', true],
      ['Candidal diaper dermatitis', 'Doesn’t explain periorificial, acral and diarrhea.'],
      ['Seborrheic dermatitis', 'Scalp and folds, not acral.'],
    ]],
  },
  model: {
    junior: {
      layers: [['zinc', 'Zinc is needed for skin healing and gut lining', 'Mineral.'], ['absorb', 'Lucien can’t absorb zinc well', 'Inherited.'], ['breast', 'Breast milk helped; formula didn’t', 'Weaning.'], ['signs', 'Rash at openings and fingers, diarrhea, thin hair', 'Zinc deficiency.']],
      clues: [['wean', 'Started after weaning', 'breast', 'Timing.'], ['mouth', 'Rash around mouth', 'signs', 'Periorificial.'], ['fingers', 'Fingertip rash', 'signs', 'Acral.'], ['diarrhea', 'Diarrhea', 'signs', 'Gut.'], ['lowzn', 'Low zinc level', 'absorb', 'Confirms.']],
      wrap: 'Lucien can’t absorb zinc well, and breast milk had been helping. After weaning, his zinc fell, causing rashes around his mouth, diaper and fingers, diarrhea and thin hair.',
    },
    senior: {
      layers: [['slc', 'SLC39A4 (ZIP4) defect', 'Intestinal zinc uptake.'], ['enzymes', 'Zinc-dependent enzymes', 'Low ALP, impaired healing.'], ['triad', 'Classic triad', 'Dermatitis, diarrhea, alopecia.'], ['acquired', 'Acquired forms', 'Low-zinc breast milk in preterm, malabsorption.']],
      clues: [['zn', 'Serum zinc 25 µg/dL', 'slc', 'Low.'], ['alp', 'Low alkaline phosphatase', 'enzymes', 'Zinc-dependent.'], ['dist', 'Periorificial and acral', 'triad', 'Distribution.'], ['cons', 'Consanguinity', 'slc', 'Recessive.'], ['rapid', 'Improves in days with zinc', 'slc', 'Diagnostic response.']],
      wrap: 'Your model predicts dramatic improvement within days of oral zinc, with lifelong supplementation for the inherited form.',
    },
  },
  ddx: {
    junior: { options: [
      ['ae', 'Zinc deficiency rash (acrodermatitis enteropathica)', 'leading', 'Mouth, diaper, fingers, diarrhea after weaning.'],
      ['yeast', 'Yeast diaper rash', 'possible', 'Only diaper area.'],
      ['eczema', 'Eczema', 'possible', 'Different pattern.'],
    ] },
    senior: { options: [
      ['ae', 'Acrodermatitis enteropathica', 'leading', 'Classic.'],
      ['cf', 'Cystic fibrosis with nutritional dermatitis', 'possible', 'Sweat test.'],
      ['biotin', 'Biotinidase deficiency', 'possible', 'Similar rash, seizures.'],
      ['lch', 'LCH', 'possible', 'Petechiae, scalp.'],
    ] },
  },
  labs: { r: [
    ['Serum zinc', '25', 'µg/dL', '65–120', 'low'],
    ['Alkaline phosphatase', 'Low', '', 'normal', 'low'],
    ['SLC39A4 gene', 'Pathogenic variants', '', '—', 'abnormal'],
  ] },
  decision: {
    junior: ['What helps Lucien?', [
      ['Zinc medicine every day for life', 'Exactly. The rash clears in days.', true],
      ['More creams', 'Don’t fix the cause.'],
      ['Stop all formula', 'He needs nutrition.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Oral zinc supplementation lifelong (elemental zinc dosing per weight), monitor zinc and copper, treat secondary candida or bacterial infection, genetic counseling', 'Correct.', true],
      ['Topical zinc oxide alone', 'Doesn’t correct deficiency.'],
      ['Short course of zinc then stop', 'Lifelong for inherited form.'],
    ]],
    wrap: 'Within a week of zinc, Lucien is happier, his diarrhea stops and his skin heals. His hair grows back over the next months.',
  },
  debrief: {
    science: 'Zinc is needed by many enzymes for skin repair, gut lining and immunity. In acrodermatitis enteropathica, the gut can’t absorb zinc well. Breast milk helps; formula often doesn’t, so symptoms start at weaning.',
    pearl: 'Rash around mouth, eyes, diaper area and fingers with diarrhea and hair loss: check zinc. Low alkaline phosphatase is a clue.',
    uncertainty: 'Acquired zinc deficiency is becoming recognized more in preterm infants.',
    human: 'Lucien’s parents had tried many creams. A single mineral made the difference.',
    closing: 'A rash can be a nutrition problem.',
  },
  founder: 'Teaching point: micronutrients (with Teodor scurvy, Amani rickets, Paloma B12). Pairs with Ines (candida diaper).',
});
