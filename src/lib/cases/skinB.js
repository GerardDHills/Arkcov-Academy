import { makeCase } from './kit';

// Skin cases, part B. Values are illustrative teaching values.

const SK = 'Skin';

export const CELLULITIS = makeCase({
  code: 'CASE-299', slug: 'cellulitis', room: 'childrens-clinic',
  title: 'The Spreading Red Leg', summary: 'Eleven-year-old Zeke scraped his shin at the creek. Three days later the skin around it is red, warm, swollen and spreading. Is there pus under it?',
  specialty: 'General Pediatrics', system: SK, minutes: [10, 20],
  patient: { name: 'Zeke Holloway', age: 11, concern: 'Red, warm, spreading area on his shin', interests: ['Fishing', 'Skateboarding'] },
  art: 'an 11-year-old white boy sitting on a children’s clinic exam table with a red, swollen area on his lower leg outlined in pen, a bedside ultrasound probe on the skin, a pediatrician explaining to his father',
  opening: {
    scene: 'Zeke scraped his shin on rocks at a creek. Three days later, the area around it is red, warm, swollen and tender, spreading a few centimeters each day. He has a low fever.',
    dialogue: 'The red keeps getting bigger.',
    narrator: 'Skin infections come in two kinds: spreading infection under the skin (cellulitis) and a pocket of pus (abscess). They’re treated differently.',
    narratorRole: 'Pediatrician',
    speaker: 'Zeke’s father',
  },
  history: {
    min: 3, speaker: 'Zeke’s father',
    q: [
      ['How did it start?', 'A scrape at the creek.', 'Entry point.'],
      ['How fast is it spreading?', 'A few centimeters a day.', 'Progression.'],
      ['Any fever?', '38.1 °C.', 'Mild systemic response.'],
      ['Is there a soft, squishy spot?', 'Not that we can feel.', 'Fluctuance suggests abscess.'],
      ['Does the pain seem much worse than it looks?', 'No.', 'Necrotizing infection warning sign.'],
    ],
  },
  exam: {
    text: 'The pediatrician examines Zeke.',
    f: [['Shin', 'Red, warm, swollen 8 cm area with unclear edges', 'abnormal'], ['Fluctuance', 'None', 'normal'], ['Red streaks', 'None', 'normal'], ['Temperature', '38.1 °C', 'high'], ['Bedside ultrasound', 'Cobblestone swelling, no fluid pocket', 'note']],
    junior: ['Why does the doctor draw a line around the red area?', [
      ['To see if it’s spreading or shrinking after treatment starts', 'Right.', true],
      ['For fun', 'There’s a reason.'],
      ['To mark where to cut', 'No cutting needed here.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Nonpurulent cellulitis (likely group A strep) without abscess; oral beta-lactam', 'Correct.', true],
      ['Abscess', 'No fluctuance or fluid on ultrasound.'],
      ['Necrotizing fasciitis', 'No pain out of proportion, no crepitus.'],
    ]],
  },
  model: {
    junior: {
      layers: [['scrape', 'A scrape opened the skin', 'Entry.'], ['bacteria', 'Bacteria entered deeper skin layers', 'Strep or staph.'], ['spread', 'Infection spreads through tissue', 'Red, warm, swollen.'], ['body', 'Body fights with fever', 'Mild fever.']],
      clues: [['creek', 'Scrape at the creek', 'scrape', 'Entry.'], ['growing', 'Spreading redness', 'spread', 'Cellulitis.'], ['warm', 'Warm and swollen', 'spread', 'Inflammation.'], ['nopus', 'No pus pocket on ultrasound', 'spread', 'Not abscess.'], ['fever', 'Low fever', 'body', 'Response.']],
      wrap: 'A scrape let bacteria into deeper layers of Zeke’s skin. The infection spreads through the tissue, making it red, warm and swollen, and his body fights with a mild fever.',
    },
    senior: {
      layers: [['gas', 'Group A strep most common in nonpurulent cellulitis', 'Dermis and subcutis.'], ['purulent', 'Purulent infections more often S. aureus', 'Including MRSA.'], ['water', 'Freshwater exposure', 'Consider Aeromonas if severe.'], ['danger', 'Red flags', 'Rapid spread, pain out of proportion, systemic toxicity.']],
      clues: [['nonp', 'Nonpurulent', 'gas', 'Cephalexin.'], ['us', 'No abscess on ultrasound', 'purulent', 'Not purulent.'], ['margin', 'Marked margins', 'danger', 'Track.'], ['vitals', 'Stable vitals', 'danger', 'Outpatient.'], ['creekl', 'Freshwater', 'water', 'Watch.']],
      wrap: 'Your model predicts improvement within 48 to 72 hours on oral cephalexin; if not, reconsider MRSA, abscess or unusual organisms.',
    },
  },
  ddx: {
    junior: { options: [
      ['cell', 'Skin infection spreading under the skin (cellulitis)', 'leading', 'Red, warm, spreading after a scrape.'],
      ['abscess', 'Pocket of pus (abscess)', 'possible', 'Ultrasound shows none.'],
      ['bite', 'Bug bite reaction', 'possible', 'Usually itchy, no fever.'],
    ] },
    senior: { options: [
      ['cell', 'Nonpurulent cellulitis', 'leading', 'Classic.'],
      ['abs', 'Abscess', 'possible', 'Ultrasound.'],
      ['nf', 'Necrotizing fasciitis', 'cantmiss', 'Pain, toxicity.'],
      ['dvt', 'DVT', 'unlikely', 'Rare in children.'],
      ['om', 'Osteomyelitis', 'possible', 'Bone tenderness.'],
    ] },
  },
  labs: { r: [
    ['Bedside ultrasound', 'Swollen tissue, no abscess', '', '—', 'note'],
  ] },
  decision: {
    junior: ['What helps Zeke?', [
      ['Antibiotic pills, keeping the leg raised and checking that the red line shrinks', 'Exactly.', true],
      ['Cut it open', 'No pus to drain.'],
      ['Wait a week', 'Needs antibiotics.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Oral cephalexin 5 to 7 days, elevation, mark margins, recheck in 48 hours; add MRSA coverage if purulent or failing; return for rapid spread, severe pain or toxicity', 'Correct.', true],
      ['IV vancomycin for all', 'Not needed for mild nonpurulent cellulitis.'],
      ['Incision and drainage', 'No abscess.'],
    ]],
    wrap: 'Zeke’s redness shrinks within the marked line in two days. He finishes antibiotics and goes fishing with water shoes.',
  },
  debrief: {
    science: 'Cellulitis is infection of the deeper skin layers, often from strep entering a small wound. An abscess is a walled-off pocket of pus, more often from staph, and needs draining.',
    pearl: 'Spreading redness without pus: cellulitis (cover strep). Pus or fluctuance: abscess (drain; consider MRSA). Pain out of proportion: think necrotizing infection.',
    uncertainty: 'Ultrasound helps find hidden abscesses; how routinely to use it is debated.',
    human: 'Zeke loved the creek. Water shoes and wound care let him keep exploring.',
    closing: 'Draw the line and watch.',
  },
  founder: 'Teaching point: skin layers and infection depth. Pairs with Rocco (impetigo) and Benicio (varicella superinfection).',
});

export const SJS = makeCase({
  code: 'CASE-300', slug: 'sjs', room: 'emergency-department', seniorOnly: true, emergency: true,
  title: 'Sores in the Mouth and Eyes After a New Medicine', summary: 'Two weeks after starting lamotrigine for epilepsy, fifteen-year-old Priyamvada has fever, painful mouth sores, red eyes and dusky skin spots that are starting to blister.',
  specialty: 'Pediatric Emergency Medicine and Dermatology', system: SK, minutes: [20, 30],
  patient: { name: 'Priyamvada Sharma', age: 15, concern: 'Fever, mouth sores, red eyes and blistering rash', interests: ['Classical singing', 'Chess'] },
  art: 'a 15-year-old Indian American teen girl lying in an emergency department bed looking very unwell with crusted lips and red eyes, dusky spots on her chest, a dermatologist and ophthalmologist examining, her mother holding her hand',
  opening: {
    scene: 'Priyamvada started lamotrigine for epilepsy two weeks ago, and the dose was increased last week. Three days ago she had fever and sore throat. Now her lips are crusted and bleeding, her eyes are red and painful, and dusky purple spots on her chest are blistering.',
    dialogue: 'It hurts to swallow, and my eyes burn.',
    narrator: 'Mucous membrane sores with blistering skin after a new medicine is a dermatologic emergency.',
    narratorRole: 'Pediatric dermatologist',
  },
  history: {
    min: 3,
    q: [
      ['What new medicines did you start?', 'Lamotrigine, 2 weeks ago.', 'High-risk drug.'],
      ['Was the dose increased quickly?', 'Last week.', 'Rapid titration raises risk.'],
      ['Are you on valproate too?', 'Yes.', 'Valproate raises lamotrigine levels.'],
      ['Any burning when you pee?', 'Yes.', 'Genital mucosa.'],
      ['Any eye pain or sensitivity to light?', 'Both.', 'Ocular involvement.'],
    ],
  },
  exam: {
    text: 'The team examines Priyamvada.',
    f: [['Lips and mouth', 'Crusted, bleeding erosions', 'abnormal'], ['Eyes', 'Red with discharge', 'abnormal'], ['Skin', 'Dusky macules and flat atypical targets with blisters on 8% of body surface', 'abnormal'], ['Nikolsky sign', 'Positive in affected areas', 'abnormal'], ['Temperature', '38.9 °C', 'high']],
    junior: ['What should happen to the new medicine?', [
      ['Stop it immediately', 'Right. Stopping the cause quickly improves outcomes.', true],
      ['Lower the dose', 'Not enough.'],
      ['Keep it for seizures', 'Another seizure medicine will be used.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Stevens-Johnson syndrome (under 10% BSA detachment) from lamotrigine (with valproate); stop drug, multidisciplinary care', 'Correct.', true],
      ['Erythema multiforme major', 'Usually HSV-related, typical targets on extremities.'],
      ['SSSS', 'No mucosal involvement.'],
    ]],
  },
  model: {
    junior: {
      layers: [['drug', 'A new medicine triggered her immune system', 'Lamotrigine.'], ['tcells', 'Killer T cells attack skin and mucous membranes', 'Cell death.'], ['blister', 'Skin and mouth lining detach', 'Blisters, sores.'], ['danger', 'Like a severe burn, with infection and eye risks', 'Emergency.']],
      clues: [['lamo', 'New lamotrigine', 'drug', 'Trigger.'], ['mouth', 'Mouth sores', 'blister', 'Mucosa.'], ['eyes', 'Red eyes', 'danger', 'Eye risk.'], ['nik', 'Skin slides off', 'blister', 'Detachment.'], ['valp', 'Also on valproate', 'drug', 'Raises levels.']],
      wrap: 'Lamotrigine triggered Priyamvada’s immune system. Killer T cells attack her skin and the linings of her mouth and eyes, causing them to detach like a severe burn.',
    },
    senior: {
      layers: [['ctl', 'Drug-specific cytotoxic T-cell response', 'Granulysin, Fas-FasL.'], ['necrosis', 'Full-thickness epidermal necrosis', 'Dermal-epidermal separation.'], ['spectrum', 'SJS/TEN spectrum by BSA', 'SJS under 10%.'], ['eyes', 'Ocular sequelae', 'Scarring, blindness.']],
      clues: [['bsa', '8% BSA detachment', 'spectrum', 'SJS.'], ['muc', 'Two or more mucosal sites', 'necrosis', 'Typical.'], ['latency', 'Onset 4 days to 8 weeks after drug', 'ctl', 'Timing.'], ['bx', 'Skin biopsy: full-thickness necrosis', 'necrosis', 'Confirms.'], ['ocular', 'Conjunctival involvement', 'eyes', 'Urgent ophthalmology.']],
      wrap: 'Your model predicts recovery with stopping the drug, burn-unit-style supportive care, urgent eye care and possibly cyclosporine or IVIG; avoid lamotrigine and related triggers forever.',
    },
  },
  ddx: {
    junior: { options: [
      ['sjs', 'Severe drug reaction (Stevens-Johnson syndrome)', 'leading', 'New medicine, mouth and eye sores, blisters.'],
      ['ssss', 'Staph scalded skin', 'possible', 'Mouth usually spared.'],
      ['virus', 'Viral illness', 'possible', 'Doesn’t explain skin detachment.'],
    ] },
    senior: { options: [
      ['sjs', 'SJS', 'leading', 'Classic.'],
      ['ten', 'TEN', 'possible', 'Over 30% BSA.'],
      ['emm', 'EM major', 'possible', 'HSV, typical targets.'],
      ['mirm', 'Mycoplasma-induced rash and mucositis', 'possible', 'Mucosa-predominant.'],
      ['dress', 'DRESS', 'possible', 'Eosinophilia, organ involvement.'],
    ] },
  },
  labs: { r: [
    ['Skin biopsy', 'Full-thickness epidermal necrosis', '', '—', 'abnormal'],
    ['Mycoplasma PCR', 'Negative', '', 'negative', 'normal'],
    ['CBC, kidney and liver tests', 'Mild abnormalities', '', '—', 'note'],
  ] },
  decision: {
    junior: ['What helps Priyamvada?', [
      ['Stop the medicine, care like a burn unit, eye doctors right away, pain control and nutrition', 'Exactly.', true],
      ['Steroid cream only', 'Not enough.'],
      ['Go home and rest', 'Needs hospital care.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Stop lamotrigine, switch to a structurally unrelated antiseizure medicine, admit to burn or ICU-level unit, wound care, fluids, pain control, urgent ophthalmology with daily care, nutrition, consider cyclosporine or IVIG, document allergy and avoid re-exposure', 'Correct.', true],
      ['Continue lamotrigine at lower dose', 'Dangerous.'],
      ['Prophylactic systemic antibiotics', 'Only for infection.'],
    ]],
    wrap: 'Priyamvada spends 10 days in the burn unit. Her skin heals, and early eye care protects her vision. She switches to levetiracetam and carries a medical alert card.',
  },
  debrief: {
    science: 'In SJS, a drug triggers immune T cells to kill skin and mucous membrane cells. The whole top layer of skin dies and separates, leaving raw areas like a burn.',
    pearl: 'Fever, mucositis at two or more sites and blistering skin after a new drug: SJS/TEN. Stop the drug immediately and involve eye specialists.',
    uncertainty: 'The best immunomodulating treatment for SJS/TEN is still debated.',
    human: 'Priyamvada feared losing her singing voice. Careful mouth care helped her heal.',
    closing: 'Know which medicines can cause this, and stop them fast.',
  },
  founder: 'Teaching point: drug safety and immune reactions (Senior Unit 7). Pairs with Penelope (serum sickness) and Marigold (SSSS).',
});

export const EM = makeCase({
  code: 'CASE-301', slug: 'em', room: 'childrens-clinic',
  title: 'Targets on the Hands', summary: 'A week after a cold sore, nine-year-old Ophelia has round red spots on her hands and feet with dark centers, like little targets. They stay in the same place for days.',
  specialty: 'Pediatric Dermatology', system: SK, minutes: [10, 15],
  patient: { name: 'Ophelia Grant', age: 9, concern: 'Target-shaped spots on hands and feet', interests: ['Horses', 'Art'] },
  art: 'a 9-year-old white girl in a children’s clinic holding out her hands showing round red spots with darker centers like targets, a healing cold sore on her lip, a dermatologist examining, her mother nearby',
  opening: {
    scene: 'Ophelia had a cold sore on her lip last week. Now she has round red spots with three rings, a dark center and a pale ring, on her palms, backs of her hands and feet. They don’t move and have lasted four days. She feels well.',
    dialogue: 'They look like little bullseyes.',
    narrator: 'Fixed target-shaped spots after a cold sore point to an immune reaction to herpes.',
    narratorRole: 'Pediatric dermatologist',
    speaker: 'Ophelia’s mother',
  },
  history: {
    min: 3, speaker: 'Ophelia’s mother',
    q: [
      ['Any recent cold sores?', 'Last week.', 'HSV trigger.'],
      ['Do the spots move around?', 'No, they stay.', 'Fixed, unlike hives.'],
      ['Any mouth or eye sores?', 'No.', 'Minor form.'],
      ['Any new medicines?', 'No.', 'Less concern for SJS.'],
      ['Has this happened before?', 'Once last year after a cold sore.', 'Recurrent HSV-associated EM.'],
    ],
  },
  exam: {
    text: 'The dermatologist examines Ophelia.',
    f: [['Hands and feet', 'Typical target lesions with three zones', 'abnormal'], ['Lip', 'Healing cold sore', 'note'], ['Mouth and eyes', 'Normal', 'normal'], ['Trunk', 'Clear', 'normal']],
    junior: ['How is this different from hives?', [
      ['These spots stay in the same place for days; hives move within hours', 'Right.', true],
      ['They’re the same', 'They differ.'],
      ['Hives have dark centers', 'Usually not.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Erythema multiforme minor associated with HSV: typical targets on acral sites without significant mucosal involvement', 'Correct.', true],
      ['SJS', 'No mucosal involvement, typical targets, acral.'],
      ['Urticaria multiforme', 'Transient lesions under 24 hours.'],
    ]],
  },
  model: {
    junior: {
      layers: [['hsv', 'Cold sore virus (HSV)', 'Trigger.'], ['immune', 'Her immune system reacts to virus pieces in the skin', 'T cells.'], ['target', 'Spots form target rings', 'Fixed lesions.'], ['fade', 'They fade over 2 weeks', 'Self-limited.']],
      clues: [['sore', 'Cold sore last week', 'hsv', 'Trigger.'], ['rings', 'Three-ring targets', 'target', 'Classic.'], ['fixed', 'Stay put for days', 'target', 'Not hives.'], ['hands', 'Hands and feet', 'immune', 'Acral.'], ['before', 'Happened before with cold sore', 'hsv', 'Recurrent.']],
      wrap: 'After Ophelia’s cold sore, her immune system reacted to virus pieces in her skin, forming target-shaped spots on her hands and feet. They fade over about two weeks.',
    },
    senior: {
      layers: [['hsvdna', 'HSV DNA fragments in skin', 'T-cell mediated response.'], ['minor', 'EM minor vs major', 'Mucosal involvement.'], ['recur', 'Recurrent HSV-associated EM', 'Prophylaxis option.'], ['distinguish', 'Distinguish from SJS', 'Atypical targets, trunk, drugs.']],
      clues: [['typ', 'Typical raised targets', 'minor', 'EM.'], ['acral', 'Acral distribution', 'minor', 'EM.'], ['nomuc', 'No mucosal sites', 'minor', 'Minor.'], ['hsvl', 'Preceding herpes labialis', 'hsvdna', 'Trigger.'], ['nodrug', 'No new drugs', 'distinguish', 'Not SJS.']],
      wrap: 'Your model predicts resolution in 1 to 2 weeks with symptomatic care; daily acyclovir can prevent recurrences if frequent.',
    },
  },
  ddx: {
    junior: { options: [
      ['em', 'Target rash after a cold sore (erythema multiforme)', 'leading', 'Fixed target spots, cold sore.'],
      ['hives', 'Hives', 'possible', 'Would move within hours.'],
      ['sjs', 'Severe drug reaction', 'cantmiss', 'Would have mouth sores and a drug trigger.'],
    ] },
    senior: { options: [
      ['em', 'EM minor (HSV)', 'leading', 'Classic.'],
      ['urt', 'Urticaria multiforme', 'possible', 'Transient.'],
      ['sjs', 'SJS', 'cantmiss', 'Mucosa, drugs.'],
      ['ssl', 'Serum sickness–like reaction', 'possible', 'Joints.'],
      ['fde', 'Fixed drug eruption', 'possible', 'Drug, recurrence in same spot.'],
    ] },
  },
  labs: { r: [
    ['Testing', 'Usually not needed', '', '—', 'note'],
  ] },
  decision: {
    junior: ['What helps Ophelia?', [
      ['Comfort care; the spots fade. If cold sores keep triggering it, a daily antiviral can help', 'Exactly.', true],
      ['Stop all medicines', 'She isn’t taking any.'],
      ['Strong steroids', 'Not needed for minor EM.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Supportive care (antihistamine, topical steroid for itch), counsel on recurrence, suppressive acyclovir if recurrent episodes, return for mucosal involvement', 'Correct.', true],
      ['Admit for IVIG', 'Not needed.'],
      ['Systemic steroids routinely', 'Not recommended for minor EM.'],
    ]],
    wrap: 'Ophelia’s spots fade over 12 days. Since this is her second episode, she starts daily acyclovir for six months.',
  },
  debrief: {
    science: 'In EM, the immune system reacts to herpes virus fragments carried to the skin, especially on the hands and feet. Target-shaped spots form and fade on their own.',
    pearl: 'Fixed target lesions on hands and feet after a cold sore: EM. If mucous membranes are affected and a drug is involved, think SJS.',
    uncertainty: 'Why only some people with cold sores get EM is unknown.',
    human: 'Ophelia worried the spots meant something serious. Learning it would fade helped.',
    closing: 'Targets that stay put tell a different story than hives.',
  },
  founder: 'Teaching point: rash morphology comparison (urticaria, EM, SJS). Pairs with Lior (urticaria) and Priyamvada (SJS).',
});

export const TINEA_CAPITIS = makeCase({
  code: 'CASE-302', slug: 'tinea-capitis', room: 'childrens-clinic',
  title: 'The Scaly Bald Patch', summary: 'Six-year-old Kayode has a round, scaly patch of hair loss with black dots on his scalp and a swollen lymph node behind his ear. Shampoo hasn’t helped.',
  specialty: 'General Pediatrics', system: SK, minutes: [10, 15],
  patient: { name: 'Kayode Adebayo', age: 6, concern: 'Scaly bald patch on scalp', interests: ['Drawing', 'Soccer'] },
  art: 'a 6-year-old Nigerian American boy in a children’s clinic with a round scaly patch of hair loss on his scalp, a pediatrician gently scraping scale onto a slide, an antifungal shampoo and liquid medicine on the counter, his mother beside him',
  opening: {
    scene: 'Kayode has a round patch of hair loss with scaling and tiny black dots where hairs broke off. A lymph node behind his ear is swollen. His cousin had something similar. Dandruff shampoo didn’t help.',
    dialogue: 'His hair is just breaking off in that spot.',
    narrator: 'Scaly hair loss in a school-age child is often a fungal infection of the hair shaft, which needs medicine by mouth.',
    narratorRole: 'Pediatrician',
    speaker: 'Kayode’s mother',
  },
  history: {
    min: 3, speaker: 'Kayode’s mother',
    q: [
      ['How long has the patch been there?', 'About a month.', 'Chronic.'],
      ['Does anyone else have it?', 'His cousin did.', 'Contagious.'],
      ['Shared combs or hats?', 'They share hats.', 'Spread.'],
      ['Any pets?', 'No.', 'Some species come from animals.'],
      ['Is it itchy?', 'A little.', 'Mild.'],
    ],
  },
  exam: {
    text: 'The pediatrician examines Kayode.',
    f: [['Scalp', 'Round scaly patch of hair loss with black dots', 'abnormal'], ['Behind ear', 'Swollen lymph node', 'abnormal'], ['Elsewhere', 'Clear', 'normal']],
    junior: ['Why doesn’t cream or shampoo alone cure this?', [
      ['The fungus lives inside the hair shaft and root, where creams can’t reach', 'Right. Medicine by mouth is needed.', true],
      ['The cream is too weak', 'It’s about location.'],
      ['It’s not an infection', 'It is.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Tinea capitis (likely Trichophyton tonsurans, black dot pattern) with occipital lymphadenopathy', 'Correct.', true],
      ['Alopecia areata', 'Smooth patch without scale.'],
      ['Seborrheic dermatitis', 'Diffuse, no broken hairs.'],
    ]],
  },
  model: {
    junior: {
      layers: [['fungus', 'A fungus spreads through shared hats and combs', 'Contagious.'], ['hair', 'It invades the hair shaft', 'Inside.'], ['break', 'Weak hairs break off at the scalp', 'Black dots.'], ['node', 'The nearby node swells fighting it', 'Behind ear.']],
      clues: [['hats', 'Shared hats', 'fungus', 'Spread.'], ['dots', 'Black dots', 'break', 'Broken hairs.'], ['scale', 'Scaly patch', 'hair', 'Infection.'], ['nodel', 'Swollen node', 'node', 'Immune response.'], ['culture', 'Fungal culture positive', 'fungus', 'Confirms.']],
      wrap: 'A fungus spread to Kayode through shared hats and invaded his hair shafts. Weak hairs break off at the scalp, leaving black dots, and the nearby lymph node swelled while fighting it.',
    },
    senior: {
      layers: [['trich', 'Trichophyton tonsurans', 'Endothrix infection.'], ['endo', 'Endothrix pattern', 'Black dots.'], ['systemic', 'Systemic therapy required', 'Griseofulvin or terbinafine.'], ['kerion', 'Kerion risk', 'Inflammatory boggy mass.']],
      clues: [['blackdot', 'Black dot alopecia', 'endo', 'Pattern.'], ['culturel', 'T. tonsurans on culture', 'trich', 'Organism.'], ['wood', 'Wood lamp negative', 'trich', 'Endothrix doesn’t fluoresce.'], ['lad', 'Occipital lymphadenopathy', 'systemic', 'Supports.'], ['contacts', 'Cousin affected', 'trich', 'Spread.']],
      wrap: 'Your model predicts cure with 6 to 8 weeks of oral griseofulvin (or 4 to 6 weeks of terbinafine) plus selenium sulfide shampoo for the patient and household contacts.',
    },
  },
  ddx: {
    junior: { options: [
      ['tinea', 'Scalp ringworm (tinea capitis)', 'leading', 'Scaly bald patch, black dots, node.'],
      ['aa', 'Alopecia areata', 'possible', 'Smooth, no scale.'],
      ['dandruff', 'Dandruff', 'unlikely', 'No hair loss.'],
    ] },
    senior: { options: [
      ['tc', 'Tinea capitis', 'leading', 'Classic.'],
      ['aa', 'Alopecia areata', 'possible', 'Exclamation-point hairs.'],
      ['ttm', 'Trichotillomania', 'possible', 'Irregular, broken hairs of different lengths.'],
      ['psor', 'Scalp psoriasis', 'possible', 'Thick scale without alopecia.'],
    ] },
  },
  labs: { r: [
    ['KOH of hair', 'Spores within hair shafts', '', '—', 'abnormal'],
    ['Fungal culture', 'Trichophyton tonsurans', '', '—', 'abnormal'],
  ] },
  decision: {
    junior: ['What helps Kayode?', [
      ['Medicine by mouth for several weeks, a special shampoo, and not sharing hats or combs', 'Exactly. He can stay in school.', true],
      ['Cream only', 'Won’t reach inside the hair.'],
      ['Shave his head', 'Not needed.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Oral griseofulvin with fatty food for 6 to 8 weeks (or terbinafine), selenium sulfide or ketoconazole shampoo for patient and contacts, disinfect combs and hats, no school exclusion once treatment starts', 'Correct.', true],
      ['Topical antifungal alone', 'Ineffective.'],
      ['Exclude from school until cured', 'Not necessary.'],
    ]],
    wrap: 'Kayode takes griseofulvin for 8 weeks. His hair grows back, and his family stops sharing hats.',
  },
  debrief: {
    science: 'Dermatophyte fungi can invade the hair shaft. The hair weakens and breaks at the scalp, leaving scaly patches. Because the fungus is inside the hair, oral medicine is needed.',
    pearl: 'Scaly patch of hair loss in a school-age child, especially with black dots or a lymph node: tinea capitis. Treat with oral antifungal.',
    uncertainty: 'Terbinafine works faster for some species; the best choice depends on the organism.',
    human: 'Kayode was teased about his bald spot. A clear plan and a hat (his own) helped.',
    closing: 'Location decides the medicine.',
  },
  founder: 'Teaching point: fungi and drug delivery. Pairs with Ines (candida) and pityriasis/psoriasis scaly rashes.',
});

export const PITYRIASIS = makeCase({
  code: 'CASE-303', slug: 'pityriasis', room: 'childrens-clinic',
  title: 'One Big Spot, Then Many', summary: 'Fourteen-year-old Folake had one large scaly oval patch on her chest. A week later, dozens of smaller oval spots appeared along her back like a Christmas tree.',
  specialty: 'General Pediatrics', system: SK, minutes: [10, 15],
  patient: { name: 'Folake Oduya', age: 14, concern: 'One large patch, then many small spots', interests: ['Track', 'Photography'] },
  art: 'a 14-year-old Nigerian American teen girl in a children’s clinic showing her back with many small oval patches arranged in a Christmas-tree pattern, a larger oval patch on her chest, a pediatrician pointing gently',
  opening: {
    scene: 'Folake noticed one oval, scaly patch on her chest. A week later, many smaller oval spots appeared on her back, angled along the skin lines. They’re mildly itchy. She had a cold a few weeks ago.',
    dialogue: 'It looks like a pine tree on my back.',
    narrator: 'A single “herald” patch followed by a shower of smaller oval spots is a recognizable, harmless rash.',
    narratorRole: 'Pediatrician',
  },
  history: {
    min: 3,
    q: [
      ['Did one spot come first?', 'Yes, a bigger one on my chest.', 'Herald patch.'],
      ['Are you itchy?', 'A little.', 'Mild.'],
      ['Any new medicines?', 'No.', 'Drug-induced PR-like eruptions exist.'],
      ['Any sores on your private areas or rashes on palms and soles?', 'No.', 'Secondary syphilis can mimic.'],
      ['Are you sexually active?', 'No.', 'Helps assess syphilis risk.'],
    ],
  },
  exam: {
    text: 'The pediatrician examines Folake.',
    f: [['Chest', 'One 4 cm oval patch with collarette of scale', 'abnormal'], ['Back', 'Many small ovals along skin lines (Christmas-tree)', 'abnormal'], ['Palms and soles', 'Clear', 'normal'], ['Mouth', 'Normal', 'normal']],
    junior: ['What is the “herald patch”?', [
      ['The first, bigger spot that comes before the smaller ones', 'Right.', true],
      ['A birthmark', 'No.'],
      ['A bug bite', 'No.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Pityriasis rosea (possibly HHV-6/7 reactivation): herald patch then Christmas-tree distribution; consider syphilis testing if at risk', 'Correct.', true],
      ['Guttate psoriasis', 'Drop-like, no herald patch.'],
      ['Tinea corporis', 'KOH positive.'],
    ]],
  },
  model: {
    junior: {
      layers: [['virus', 'A virus may reawaken', 'Possibly HHV-6 or 7.'], ['herald', 'First a big herald patch', 'One spot.'], ['shower', 'Then many small ovals along skin lines', 'Christmas tree.'], ['fade', 'It fades on its own in 6 to 8 weeks', 'Harmless.']],
      clues: [['first', 'One big spot first', 'herald', 'Herald patch.'], ['tree', 'Christmas-tree pattern', 'shower', 'Skin lines.'], ['cold', 'Cold weeks ago', 'virus', 'Trigger.'], ['scale', 'Collarette of scale', 'shower', 'Typical.'], ['palms', 'Palms clear', 'fade', 'Not syphilis.']],
      wrap: 'A virus may have reawakened in Folake. First came one large herald patch, then many small ovals along her skin lines. It fades on its own in 6 to 8 weeks.',
    },
    senior: {
      layers: [['hhv', 'Possible HHV-6/7 reactivation', 'Not contagious.'], ['pattern', 'Herald patch and cleavage-line distribution', 'Diagnostic.'], ['mimic', 'Mimics', 'Secondary syphilis, tinea, drug eruptions.'], ['course', 'Self-limited 6 to 8 weeks', 'Post-inflammatory pigment change in darker skin.']],
      clues: [['hp', 'Herald patch', 'pattern', 'Classic.'], ['ct', 'Christmas-tree pattern', 'pattern', 'Classic.'], ['koh', 'KOH negative', 'mimic', 'Not tinea.'], ['rpr', 'RPR negative', 'mimic', 'Not syphilis.'], ['dark', 'Darker skin', 'course', 'Pigment changes may linger.']],
      wrap: 'Your model predicts resolution in about 6 to 8 weeks with moisturizers and antihistamines for itch; pigment changes may take longer to fade.',
    },
  },
  ddx: {
    junior: { options: [
      ['pr', 'Pityriasis rosea', 'leading', 'Herald patch, Christmas-tree pattern.'],
      ['ringworm', 'Ringworm', 'possible', 'Scraping test checks.'],
      ['psoriasis', 'Psoriasis', 'possible', 'Thicker scale, no herald patch.'],
    ] },
    senior: { options: [
      ['pr', 'Pityriasis rosea', 'leading', 'Classic.'],
      ['syph', 'Secondary syphilis', 'cantmiss', 'Palms, soles; test if at risk.'],
      ['tinea', 'Tinea corporis', 'possible', 'KOH.'],
      ['gp', 'Guttate psoriasis', 'possible', 'Strep trigger.'],
    ] },
  },
  labs: { r: [
    ['KOH of scale', 'Negative', '', 'negative', 'normal'],
    ['RPR (if risk factors)', 'Negative', '', 'negative', 'normal'],
  ] },
  decision: {
    junior: ['What helps Folake?', [
      ['Moisturizer, anti-itch medicine if needed, and reassurance that it fades', 'Exactly.', true],
      ['Antibiotics', 'Not bacterial.'],
      ['Stay home from school', 'Not contagious.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Reassurance, emollients, oral antihistamine or mild topical steroid for itch, sun exposure may speed resolution; test for syphilis if risk factors; follow-up if lasting over 12 weeks', 'Correct.', true],
      ['Systemic antifungal', 'Not indicated.'],
      ['Biopsy', 'Not needed if typical.'],
    ]],
    wrap: 'Folake’s rash fades over 7 weeks. She documents it in a photo journal for a science project.',
  },
  debrief: {
    science: 'Pityriasis rosea likely reflects a reawakening of a common herpesvirus. It starts with one herald patch, then many smaller patches follow the skin’s natural lines.',
    pearl: 'Herald patch followed by Christmas-tree oval spots: pityriasis rosea. Consider syphilis testing in sexually active teens.',
    uncertainty: 'Acyclovir may shorten the course in some studies; evidence is limited.',
    human: 'Folake worried classmates would think it was contagious. A note from the doctor helped.',
    closing: 'Patterns can be reassuring.',
  },
  founder: 'Teaching point: rash patterns. Pairs with Tobin (guttate psoriasis) and Kayode (tinea).',
});
