import { makeCase } from './kit';

// Hormones cases, part B. Values are illustrative teaching values.

const H = 'Hormones & Metabolism';

export const MALIK_TGDC = makeCase({
  code: 'CASE-088', slug: 'malik-thyroglossal', room: 'childrens-clinic',
  title: 'The Lump That Moves', summary: 'Malik has a lump in the middle of his neck that moves when he sticks out his tongue. Trace it back to before he was born.',
  specialty: 'Pediatric Otolaryngology', system: H, minutes: [15, 20],
  patient: { name: 'Malik Saleh', age: 7, concern: 'A lump in the front of the neck', interests: ['Superheroes', 'Drawing'] },
  art: 'a 7-year-old Somali American boy sitting on a clinic exam table sticking out his tongue while a doctor gently touches a small round lump in the middle of his neck, his mother in a hijab watching, a superhero backpack on the chair, bright clinic',
  opening: {
    scene: 'After a bad cold, Malik’s mom noticed a round lump in the middle of his neck, just above his Adam’s apple area. It got red and sore during the cold and then calmed down.',
    dialogue: 'It goes up and down when he swallows.',
    narrator: 'Where a lump sits in the neck is the first clue to what it is.',
    narratorRole: 'Pediatric ENT surgeon',
    speaker: 'Malik’s mother',
  },
  history: {
    min: 3, speaker: 'Malik and his mother',
    q: [
      ['How long has it been there?', 'We first saw it a month ago, during his cold.', 'Infections can make a hidden cyst swell and become noticeable.'],
      ['Has it ever drained or been red?', 'It got red and sore during the cold.', 'These cysts can get infected.'],
      ['Is it in the middle or off to one side?', 'Right in the middle.', 'Midline lumps and side lumps have different causes.'],
      ['Has he had fevers, night sweats or weight loss?', 'No.', 'Those would raise concern for a more serious cause.'],
      ['Any trouble swallowing or breathing?', 'No.', 'Good. Large masses can press on the airway.'],
    ],
  },
  exam: {
    text: 'The ENT surgeon examines Malik’s neck.',
    f: [['Lump', '2 cm, smooth, round, in the midline', 'abnormal'], ['When he sticks out his tongue', 'The lump moves up', 'abnormal'], ['Tenderness', 'None now', 'normal'], ['Thyroid', 'Not felt in its usual spot', 'note'], ['Lymph nodes', 'Small, normal', 'normal']],
    junior: ['Why does the lump move when Malik sticks out his tongue?', [
      ['It’s connected to the path the thyroid took from the tongue to the neck before he was born', 'Right. A leftover tube can form a cyst.', true],
      ['It’s a swollen gland', 'Glands usually sit on the sides and don’t move with the tongue.'],
      ['It’s part of his windpipe', 'The windpipe doesn’t form round lumps.'],
    ]],
    senior: ['How do you interpret the exam?', [
      ['Thyroglossal duct cyst: midline mass that elevates with tongue protrusion', 'Correct. Confirm normal thyroid tissue in the neck before surgery.', true],
      ['Branchial cleft cyst', 'Lateral, along the sternocleidomastoid.'],
      ['Reactive lymph node', 'Usually lateral and doesn’t move with the tongue.'],
    ]],
  },
  model: {
    junior: {
      layers: [['start', 'The thyroid starts at the back of the tongue', 'Early in the womb.'], ['travel', 'It travels down to the neck', 'Leaving a tube behind.'], ['left', 'Part of the tube stayed open', 'It filled with fluid.'], ['cyst', 'A cyst in the middle of the neck', 'Still attached to the tongue path.']],
      clues: [['mid', 'Lump in the middle of the neck', 'cyst', 'Along the thyroid’s path.'], ['tongue', 'Moves up with the tongue', 'left', 'Still connected.'], ['cold', 'Swelled during a cold', 'cyst', 'Fluid-filled cysts can get infected.'], ['thyroid', 'Normal thyroid on ultrasound', 'travel', 'The gland made it to the neck.']],
      wrap: 'Malik’s thyroid traveled from his tongue to his neck before birth. Part of its path stayed open and filled with fluid, making a cyst that still moves with his tongue.',
    },
    senior: {
      layers: [['origin', 'Thyroid primordium at the foramen cecum', 'Week 3 to 4.'], ['descent', 'Descent anterior to the hyoid', 'Leaves the thyroglossal duct.'], ['persist', 'Failure of duct involution', 'Epithelial remnant.'], ['cyst', 'Cystic dilation, risk of infection', 'Swells with URIs.']],
      clues: [['midline', 'Midline at the hyoid level', 'descent', 'Along the descent path.'], ['tongue', 'Elevates with tongue protrusion', 'persist', 'Attached to the hyoid and base of tongue.'], ['infect', 'Swelling during URI', 'cyst', 'Infected cyst.'], ['us', 'Normal thyroid on ultrasound', 'origin', 'Rules out an ectopic thyroid as the only thyroid.']],
      wrap: 'Your model predicts a cystic mass on ultrasound with a normal thyroid gland, cured by the Sistrunk procedure.',
    },
  },
  ddx: {
    junior: { options: [
      ['tgdc', 'A cyst left over from the thyroid’s path', 'leading', 'Midline and moves with the tongue.'],
      ['node', 'A swollen gland', 'possible', 'Common after colds, but usually on the side.'],
      ['dermoid', 'A different kind of cyst (dermoid)', 'possible', 'Midline but doesn’t move with the tongue.'],
      ['thyroid', 'The only thyroid tissue he has', 'cantmiss', 'Must be checked before removing anything.'],
    ] },
    senior: { options: [
      ['tgdc', 'Thyroglossal duct cyst', 'leading', 'Classic findings.'],
      ['dermoid', 'Dermoid cyst', 'possible', 'Midline, doesn’t elevate.'],
      ['ectopic', 'Ectopic thyroid', 'cantmiss', 'Removing it would cause hypothyroidism.'],
      ['branchial', 'Branchial cleft cyst', 'unlikely', 'Lateral.'],
      ['lymphoma', 'Lymphoma', 'unlikely', 'Firm nodes, systemic symptoms.'],
    ] },
  },
  labs: { title: 'Imaging and labs', both: true, r: [
    ['Neck ultrasound', '2 cm cyst at the hyoid; normal thyroid in the lower neck', '', '—', 'abnormal'],
    ['TSH', '2.4', 'mIU/L', '0.5–4.5', 'normal'],
  ] },
  decision: {
    junior: ['What is the best plan?', [
      ['Remove the cyst and its tube in a planned surgery, after checking that his thyroid is normal', 'Exactly. That prevents more infections.', true],
      ['Leave it forever', 'It can keep getting infected.'],
      ['Drain it with a needle', 'It would fill back up.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Elective Sistrunk procedure (cyst, tract and central hyoid) once infection-free', 'Correct. Removing the hyoid center lowers recurrence.', true],
      ['Simple cyst excision', 'High recurrence.'],
      ['Thyroidectomy', 'The thyroid is normal.'],
    ]],
    wrap: 'After the surgery, Malik shows off his tiny scar and draws himself as a superhero with a neck shield.',
  },
  debrief: {
    science: 'During development, the thyroid begins at the back of the tongue and slides down the neck. The tube it leaves behind normally disappears. When part stays open, it can fill with fluid.',
    pearl: 'A midline neck lump that moves when the tongue sticks out is a thyroglossal duct cyst until proven otherwise.',
    uncertainty: 'Very rarely, thyroid cancer can arise in an adult’s cyst. That’s one reason surgeons remove them.',
    human: 'Malik was scared of “neck surgery.” A drawing of the thyroid’s journey helped him understand.',
    closing: 'Embryology explains a surprising amount of what we see in clinic.',
  },
  founder: 'Teaching point: thyroid embryology and neck mass location. Pairs with congenital hypothyroidism (ectopic thyroid).',
});

export const RUBY_CUSHING = makeCase({
  code: 'CASE-089', slug: 'ruby-cushing', room: 'childrens-clinic',
  title: 'Rounder Face, Slower Growth', summary: 'Ruby has been taking steroid pills for months. Her face is round, she’s gaining weight and she has stopped growing. Find the medicine behind the changes.',
  specialty: 'Pediatric Endocrinology', system: H, minutes: [15, 25],
  patient: { name: 'Ruby Thompson', age: 11, concern: 'Weight gain, round face and stretch marks', interests: ['Art', 'Hip-hop dance'] },
  art: 'an 11-year-old white girl with a round full face and rosy cheeks sitting in a pediatric clinic looking at a growth chart with a doctor, a pill organizer on the counter, her grandmother beside her, warm daylight',
  opening: {
    scene: 'Ruby was started on prednisone eight months ago for a kidney condition. She has gained 9 kg, her face is round and she has purple stretch marks on her belly. She hasn’t grown at all this year.',
    dialogue: 'My face looks like a moon in pictures. I don’t even look like me.',
    narrator: 'The most common cause of too much cortisol in children comes from a prescription bottle.',
    narratorRole: 'Pediatric endocrinologist',
  },
  history: {
    min: 3,
    q: [
      ['What medicines do you take?', 'Prednisone every day for my kidneys.', 'Steroid medicines act like the body’s cortisol.'],
      ['When did the changes start?', 'A couple months after starting the pills.', 'The timeline matches the medicine.'],
      ['How is your mood and sleep?', 'I’m grumpy and can’t sleep.', 'Steroids often affect mood and sleep.'],
      ['Have you grown taller this year?', 'My mom says no.', 'Excess cortisol stops growth.'],
      ['Have you ever stopped the pills suddenly?', 'Once I forgot for 2 days and felt awful.', 'Stopping steroids abruptly can cause adrenal crisis.'],
    ],
  },
  exam: {
    text: 'The endocrinologist examines Ruby.',
    f: [['Face', 'Round with red cheeks', 'abnormal'], ['Belly', 'Wide purple stretch marks', 'abnormal'], ['Upper back', 'Fat pad between the shoulders', 'abnormal'], ['Blood pressure', '128/82 (high for age)', 'high'], ['Height velocity', '1 cm in the last year', 'low']],
    junior: ['Why is Ruby gaining weight but not growing taller?', [
      ['Too much cortisol-like medicine adds fat but blocks growth', 'Right. Weight goes up while height stalls.', true],
      ['She’s eating too much', 'Simple overeating usually makes kids taller too.'],
      ['She’s done growing', 'At 11 she should still be growing.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Iatrogenic Cushing syndrome from chronic glucocorticoids', 'Correct. Weight up, height down is the classic pattern.', true],
      ['Exogenous obesity', 'Obese children are usually tall for age.'],
      ['Cushing disease (pituitary)', 'Rare; the medicine explains it.'],
    ]],
  },
  model: {
    junior: {
      layers: [['pill', 'Daily steroid pills', 'Act like the stress hormone cortisol.'], ['extra', 'Too much cortisol effect', 'Higher than the body would make.'], ['fat', 'Fat moves to the face, belly and back', 'Round face, fat pad.'], ['growth', 'Growth stops', 'Cortisol blocks growth plates.']],
      clues: [['pred', 'Prednisone for 8 months', 'pill', 'The source.'], ['moon', 'Round face', 'fat', 'Classic sign.'], ['stretch', 'Purple stretch marks', 'extra', 'Thin skin stretched.'], ['bp', 'High blood pressure', 'extra', 'Cortisol raises it.'], ['height', 'Grew only 1 cm', 'growth', 'Growth blocked.']],
      wrap: 'Ruby’s steroid pills act like extra cortisol. Her body stores fat in her face, belly and back, her blood pressure rises and her growth stops.',
    },
    senior: {
      layers: [['exo', 'Exogenous glucocorticoid', 'Supraphysiologic dose.'], ['meta', 'Metabolic effects', 'Lipogenesis, insulin resistance, protein catabolism.'], ['gp', 'Growth plate suppression', 'Inhibits GH action and chondrocytes.'], ['supp', 'HPA axis suppression', 'Adrenals shrink; risk of crisis if stopped suddenly.']],
      clues: [['dose', 'Daily prednisone', 'exo', 'Source.'], ['striae', 'Violaceous striae', 'meta', 'Collagen breakdown.'], ['vel', 'Height velocity 1 cm a year', 'gp', 'Growth failure.'], ['missed', 'Felt awful after missing doses', 'supp', 'Adrenal insufficiency on withdrawal.'], ['glu', 'Glucose 128 fasting', 'meta', 'Insulin resistance.']],
      wrap: 'Your model predicts a suppressed morning cortisol and ACTH, and improvement in growth after a slow taper or steroid-sparing therapy.',
    },
  },
  ddx: {
    junior: { options: [
      ['steroid', 'Effects of steroid medicine', 'leading', 'Started after the pills.'],
      ['obesity', 'Weight gain from diet', 'possible', 'Doesn’t usually stop growth.'],
      ['thyroid', 'Low thyroid', 'possible', 'Can slow growth and add weight.'],
      ['tumor', 'A tumor making cortisol', 'unlikely', 'Rare; the pills explain it.'],
    ] },
    senior: { options: [
      ['iatro', 'Iatrogenic Cushing syndrome', 'leading', 'Most common cause of cortisol excess in children.'],
      ['adrenal', 'Adrenal tumor', 'possible', 'Endogenous; virilization possible.'],
      ['pituit', 'Cushing disease', 'possible', 'ACTH-secreting adenoma.'],
      ['hypo', 'Hypothyroidism', 'possible', 'Weight gain and slow growth without striae.'],
      ['obes', 'Exogenous obesity', 'unlikely', 'Height usually normal or tall.'],
    ] },
  },
  labs: { r: [
    ['Morning cortisol', '1.2', 'mcg/dL', '5–23', 'low', 'Suppressed by prednisone'],
    ['ACTH', 'Low', '', 'normal', 'low'],
    ['Fasting glucose', '128', 'mg/dL', '70–99', 'high'],
    ['Bone age', '10 years', '', 'matches age 11', 'note'],
  ] },
  decision: {
    junior: ['What is causing Ruby’s changes?', [
      ['Her steroid medicine; her doctors can lower it slowly and try other medicines', 'Exactly. Never stop steroids suddenly.', true],
      ['She needs to stop the pills today', 'Stopping suddenly is dangerous.'],
      ['She has a tumor', 'The medicine explains everything.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Iatrogenic Cushing syndrome: work with nephrology on a slow taper and steroid-sparing therapy; stress-dose plan for illness; treat BP and glucose', 'Correct.', true],
      ['Abrupt discontinuation', 'Risk of adrenal crisis.'],
      ['Adrenal imaging', 'Not needed.'],
    ]],
    wrap: 'Ruby’s nephrologist switches her to a steroid-sparing medicine and tapers prednisone over months. Her face slims, and she grows 6 cm the next year.',
  },
  debrief: {
    science: 'Cortisol is the body’s main stress hormone. Steroid medicines copy it and calm inflammation, but at high doses they also store fat, break down muscle and skin, raise sugar and blood pressure, and block growth. They also tell the body’s own adrenal glands to rest, which is why stopping suddenly is dangerous.',
    pearl: 'In a child taking long-term steroids, never stop them suddenly, and plan extra doses during serious illness.',
    uncertainty: 'Doctors balance treating the disease against steroid side effects for every patient.',
    human: 'Ruby avoided photos because of her face. Her doctors talked about body image as part of her care.',
    closing: 'Every medicine has a cost and a benefit. Healers weigh both.',
  },
  founder: 'Teaching point: glucocorticoid physiology and HPA suppression. Pairs with the Addison disease case.',
});

export const SAM_ADDISON = makeCase({
  code: 'CASE-090', slug: 'sam-addison', room: 'emergency-department', emergency: true,
  title: 'Salty and Shocked', summary: 'Sam has been craving salt and getting darker skin for months. Today a stomach bug sent him into shock. Find the glands that ran out.',
  specialty: 'Pediatric Endocrinology', system: H, minutes: [20, 30],
  patient: { name: 'Sam Patterson', age: 14, concern: 'Vomiting, dizziness and fainting', interests: ['Skateboarding', 'Cooking'] },
  art: 'a 14-year-old white teenage boy with noticeably tanned-looking skin lying pale and sweaty on an emergency room stretcher with an IV, a nurse holding a syringe, his mother next to him with a bag of potato chips in her purse, bright ER light',
  opening: {
    scene: 'Sam has been tired for months, lost weight and eats salt straight from the shaker. His mom thought his skin was tan from skating, even in winter. Today he caught a stomach bug, vomited all morning and fainted standing up.',
    dialogue: 'I can’t stand up. Everything goes black.',
    narrator: 'Adrenal crisis looks like dehydration that won’t respond. A single injection can be lifesaving.',
    narratorRole: 'Emergency physician',
  },
  history: {
    min: 3,
    q: [
      ['Do you crave salty food?', 'All the time. I lick salt off chips.', 'Salt craving suggests losing sodium because aldosterone is low.'],
      ['Has your skin gotten darker?', 'Yeah, even in winter. My gums too.', 'High ACTH darkens skin, including the gums and creases.'],
      ['Have you lost weight?', 'About 5 kilograms.', 'Chronic cortisol deficiency causes weight loss.'],
      ['Do you get dizzy standing up?', 'For months.', 'Low blood pressure on standing from volume loss.'],
      ['Does anyone in the family have autoimmune disease?', 'Mom has thyroid disease and my aunt has type 1 diabetes.', 'Autoimmune diseases cluster.'],
      ['Have you taken steroids?', 'Never.', 'Rules out stopping steroids as the cause.'],
    ],
  },
  exam: {
    text: 'The team examines Sam.',
    f: [['Blood pressure', '78/42', 'low'], ['Heart rate', '134', 'high'], ['Skin', 'Darkened in palm creases, knuckles and gums', 'abnormal'], ['Mucous membranes', 'Dry', 'abnormal'], ['Mental status', 'Drowsy but answers', 'abnormal'], ['Fingerstick glucose', '52 mg/dL', 'low']],
    junior: ['Why is Sam’s skin darker in his palm creases and gums?', [
      ['His brain is sending extra signals to his adrenal glands, and those signals also darken skin', 'Right. The pituitary signal (ACTH) is made from the same starting protein as the skin-darkening hormone.', true],
      ['He’s been in the sun', 'Gums and palm creases don’t tan.'],
      ['Dirt', 'It doesn’t wash off.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Adrenal crisis from primary adrenal insufficiency (Addison disease) triggered by gastroenteritis', 'Correct. Hyperpigmentation implies high ACTH, so the problem is in the adrenal.', true],
      ['Hypovolemic shock from gastroenteritis alone', 'Doesn’t explain months of salt craving and pigmentation.'],
      ['Secondary adrenal insufficiency', 'No hyperpigmentation and usually no salt wasting.'],
    ]],
  },
  act: {
    title: 'Treat the crisis',
    junior: {
      prompt: 'Put the steps in order.',
      steps: [['Check airway and breathing', 'Always first.'], ['Start IV fluids with salt water', 'Bring the blood pressure up.'], ['Give sugar for the low glucose', 'His brain needs fuel.'], ['Give the missing stress hormone (hydrocortisone)', 'The key treatment.'], ['Find out why his glands stopped working', 'After he is safe.']],
      distractors: [['Wait for test results before giving the hormone', 'Treat first; draw blood quickly before the dose if possible.'], ['Give only water by mouth', 'He is in shock.']],
    },
    senior: {
      prompt: 'Order the adrenal crisis management.',
      steps: [['ABCs and IV access', 'Shock.'], ['Draw cortisol and ACTH if it won’t delay treatment', 'Critical sample.'], ['Normal saline bolus and dextrose for hypoglycemia', 'Volume and glucose.'], ['IV hydrocortisone stress dose', 'Do not wait for results.'], ['Monitor potassium and sodium; plan maintenance therapy', 'Hydrocortisone plus fludrocortisone.']],
      distractors: [['Dexamethasone for the crisis', 'No mineralocorticoid effect; hydrocortisone at stress doses covers both.'], ['Delay steroids for an ACTH stimulation test', 'Never delay in crisis.']],
    },
  },
  model: {
    junior: {
      layers: [['attack', 'His immune system attacked his adrenal glands', 'The glands on top of the kidneys.'], ['cort', 'Too little cortisol', 'The stress hormone that keeps sugar and blood pressure up.'], ['aldo', 'Too little aldosterone', 'The salt-saving hormone.'], ['crisis', 'The stomach bug pushed him into crisis', 'His body couldn’t handle the stress.']],
      clues: [['family', 'Family with autoimmune disease', 'attack', 'Runs in families.'], ['salt', 'Craves salt', 'aldo', 'He’s losing salt.'], ['dark', 'Darker skin and gums', 'cort', 'The brain is shouting for more cortisol.'], ['sugar', 'Low blood sugar', 'cort', 'Cortisol helps keep sugar up.'], ['bp', 'Very low blood pressure after vomiting', 'crisis', 'No reserves.']],
      wrap: 'Sam’s immune system destroyed his adrenal glands. Without cortisol and aldosterone, he lost salt, his sugar ran low, and a stomach bug tipped him into crisis.',
    },
    senior: {
      layers: [['auto', 'Autoimmune adrenalitis', 'Most common cause in developed countries.'], ['gluco', 'Glucocorticoid deficiency', 'Hypoglycemia, hypotension, fatigue.'], ['mineral', 'Mineralocorticoid deficiency', 'Hyponatremia, hyperkalemia, volume loss.'], ['acth', 'High ACTH', 'POMC-derived MSH causes hyperpigmentation.'], ['stress', 'Inability to mount a stress response', 'Crisis with illness.']],
      clues: [['ab', '21-hydroxylase antibodies positive', 'auto', 'Autoimmune.'], ['na', 'Sodium 126, potassium 6.2', 'mineral', 'Aldosterone deficiency.'], ['glu', 'Glucose 52', 'gluco', 'Cortisol deficiency.'], ['pig', 'Hyperpigmentation', 'acth', 'Primary disease.'], ['ge', 'Gastroenteritis trigger', 'stress', 'Precipitant.']],
      wrap: 'Your model predicts low cortisol with very high ACTH, high renin, and recovery on hydrocortisone and fludrocortisone.',
    },
  },
  ddx: {
    junior: { options: [
      ['addison', 'Adrenal glands not working (Addison disease)', 'leading', 'Salt craving, dark skin, low sugar and shock.'],
      ['dehyd', 'Dehydration from a stomach bug', 'possible', 'Part of today, but doesn’t explain months of symptoms.'],
      ['dka', 'Diabetes emergency', 'possible', 'His sugar is low, not high.'],
      ['sepsis', 'A serious infection', 'cantmiss', 'Shock can come from infection; check cultures.'],
    ] },
    senior: { options: [
      ['primary', 'Primary adrenal insufficiency in crisis', 'leading', 'All findings fit.'],
      ['sepsis', 'Septic shock', 'cantmiss', 'Can coexist; cultures and antibiotics if febrile.'],
      ['ald', 'Adrenoleukodystrophy', 'possible', 'In boys with Addison disease, check very-long-chain fatty acids.'],
      ['cah', 'Late-presenting CAH', 'unlikely', 'Usually detected earlier.'],
      ['gastro', 'Simple gastroenteritis', 'unlikely', 'Doesn’t explain hyperkalemia and pigmentation.'],
    ] },
  },
  labs: { r: [
    ['Sodium', '126', 'mmol/L', '135–145', 'low'],
    ['Potassium', '6.2', 'mmol/L', '3.5–5.0', 'high'],
    ['Glucose', '52', 'mg/dL', '70–140', 'low'],
    ['Cortisol (before treatment)', '1.8', 'mcg/dL', 'over 18 in stress', 'low'],
    ['ACTH', '890', 'pg/mL', '10–60', 'high'],
    ['21-hydroxylase antibodies', 'Positive', '', 'negative', 'abnormal'],
    ['Very-long-chain fatty acids', 'Normal', '', 'normal', 'normal'],
  ] },
  decision: {
    junior: ['What saved Sam, and how will he stay safe?', [
      ['A shot of the missing hormone; now he takes daily pills, extra doses when sick, and carries an emergency shot', 'Exactly. He can live a full life.', true],
      ['Fluids alone; it was just the stomach bug', 'His glands stopped working.'],
      ['He needs a kidney transplant', 'His kidneys are fine; the adrenal glands are the problem.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Autoimmune Addison disease: hydrocortisone and fludrocortisone, sick-day rules, emergency IM hydrocortisone kit, medical ID, screen for other autoimmune conditions', 'Correct.', true],
      ['Prednisone alone with no mineralocorticoid', 'Primary disease needs fludrocortisone.'],
      ['Steroids only when sick', 'Daily replacement is lifelong.'],
    ]],
    wrap: 'Sam recovers in two days. He learns to triple his dose when he has a fever and keeps an emergency injection in his skateboard backpack.',
  },
  debrief: {
    science: 'The adrenal glands sit on top of the kidneys. Their outer layer makes cortisol, which keeps blood sugar and blood pressure steady during stress, and aldosterone, which tells the kidneys to keep salt. When the adrenals fail, the pituitary floods the body with ACTH, which also darkens the skin.',
    pearl: 'Shock that doesn’t respond to fluids, with low sodium, high potassium and low sugar: think adrenal crisis and give hydrocortisone.',
    uncertainty: 'Adrenal insufficiency often goes unrecognized for months because early symptoms are vague.',
    human: 'Sam felt relieved that his tiredness had a name. Being believed is part of healing.',
    closing: 'Two small glands quietly keep you standing. Healers notice when they stop.',
  },
  founder: 'Teaching point: cortisol and aldosterone, primary vs secondary adrenal insufficiency, stress dosing. Pairs with Cushing (Ruby) and CAH.',
});

export const NEWBORN_CAH = makeCase({
  code: 'CASE-091', slug: 'newborn-cah', room: 'newborn-nursery', emergency: true,
  title: 'Two Weeks Old and Losing Salt', summary: 'Baby Leila is vomiting, losing weight and suddenly very sleepy at 2 weeks old. Her newborn screen flagged a hormone. Solve it before she goes into shock.',
  specialty: 'Pediatric Endocrinology', system: 'Newborn', minutes: [20, 30],
  patient: { name: 'Leila Haddad', age: '13 days', concern: 'Vomiting, poor feeding and lethargy', interests: [] },
  art: 'a 13-day-old baby girl in a hospital warmer with a small IV in her hand, looking pale and sleepy, a neonatologist and nurse working quickly, her worried parents holding hands in the background, bright NICU light',
  opening: {
    scene: 'Leila was born healthy at term. At day 10 she started vomiting after feeds. Today she won’t wake to eat. The state lab also just called: her screen showed a very high 17-hydroxyprogesterone.',
    dialogue: 'She keeps throwing up and now she won’t wake up.',
    narrator: 'A salt-wasting crisis in the second week of life is a newborn emergency, and a lesson in steroid chemistry.',
    narratorRole: 'Neonatologist',
    speaker: 'Leila’s mother',
  },
  history: {
    min: 3, speaker: 'Leila’s parents',
    q: [
      ['When did the vomiting start?', 'About three days ago, after almost every feed.', 'Salt-wasting crises usually appear around days 7 to 14.'],
      ['Is she wetting diapers?', 'Fewer than before.', 'Dehydration.'],
      ['Did anyone notice anything about her genitals at birth?', 'The nurse said her clitoris looked a little large.', 'Extra androgens before birth can virilize genitals in girls.'],
      ['Have any babies in the family died young?', 'My cousin’s baby died at two weeks; they never knew why.', 'An inherited condition may run in the family.'],
      ['Is the vomit green?', 'No, it looks like milk.', 'Green vomit would suggest a blockage in the intestines.'],
    ],
  },
  exam: {
    text: 'The team examines Leila.',
    f: [['Weight', '10% below birth weight', 'low'], ['Heart rate', '188', 'high'], ['Capillary refill', '4 seconds', 'abnormal'], ['Skin', 'Darker skin on the genital folds', 'abnormal'], ['Genitals', 'Enlarged clitoris, partially fused labia', 'abnormal'], ['Tone', 'Floppy, hard to wake', 'abnormal']],
    junior: ['What is most urgent?', [
      ['Fluids, sugar and the missing hormone, because she is in shock', 'Right. Stabilize first, then explain.', true],
      ['Decide her diagnosis before treating', 'She is too sick to wait.'],
      ['Feed her more', 'She can’t keep feeds down and needs IV fluids.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Salt-wasting congenital adrenal hyperplasia (21-hydroxylase deficiency) in adrenal crisis', 'Correct. Virilized 46,XX infant with shock in week two.', true],
      ['Pyloric stenosis', 'Nonbilious vomiting, but causes alkalosis and low potassium, not this picture.'],
      ['Neonatal sepsis', 'Must also treat empirically, but the screen and genitals point to CAH.'],
    ]],
  },
  act: {
    title: 'Stabilize the newborn',
    junior: {
      prompt: 'Put the steps in order.',
      steps: [['Check breathing and heart rate', 'ABCs.'], ['Give a salt-water fluid bolus', 'For shock.'], ['Treat low sugar', 'Babies have small sugar reserves.'], ['Give hydrocortisone', 'Replaces cortisol and helps keep salt.'], ['Watch potassium on the heart monitor', 'High potassium can affect the heartbeat.']],
      distractors: [['Wait for the confirmatory test', 'She’s in shock now.'], ['Send her home with formula', 'She needs the ICU.']],
    },
    senior: {
      prompt: 'Order the management.',
      steps: [['ABCs, IV or IO access', 'Shock.'], ['Draw electrolytes, glucose, 17-OHP, cortisol, renin before steroids if feasible', 'Critical sample.'], ['20 mL/kg normal saline bolus; dextrose', 'Volume and glucose.'], ['Stress-dose hydrocortisone', 'Glucocorticoid and mineralocorticoid effect.'], ['Treat hyperkalemia if ECG changes; start fludrocortisone and salt', 'Maintenance.']],
      distractors: [['Hypotonic fluids', 'Worsens hyponatremia.'], ['Genital surgery decisions today', 'Never urgent; involve the family and a specialized team later.']],
    },
  },
  model: {
    junior: {
      layers: [['gene', 'A missing enzyme from both parents’ genes', 'The adrenal can’t finish making cortisol and aldosterone.'], ['backup', 'The steps back up', 'Building blocks pile up and turn into androgens.'], ['salt', 'No aldosterone: salt leaks out in urine', 'Low sodium, high potassium, dehydration.'], ['andro', 'Extra androgens before birth', 'Changed how her genitals formed.']],
      clues: [['screen', 'Very high 17-OHP on screen', 'backup', 'A building block that piled up.'], ['vomit', 'Vomiting and weight loss', 'salt', 'Losing salt and water.'], ['shock', 'Floppy, fast heart rate', 'salt', 'Shock from salt loss.'], ['genital', 'Enlarged clitoris', 'andro', 'Androgen effect.'], ['cousin', 'Cousin’s baby died at 2 weeks', 'gene', 'Possibly the same condition.']],
      wrap: 'Leila is missing an enzyme the adrenal needs to finish cortisol and aldosterone. The building blocks pile up and become androgens, and without aldosterone she leaks salt until she goes into shock.',
    },
    senior: {
      layers: [['cyp21', 'CYP21A2 mutation (autosomal recessive)', '21-hydroxylase deficiency.'], ['block', 'Blocked cortisol and aldosterone synthesis', 'Precursors accumulate.'], ['shunt', 'Shunting to androgens', 'Prenatal virilization of 46,XX.'], ['acth', 'High ACTH drives adrenal hyperplasia', 'Loss of cortisol feedback.'], ['sw', 'Salt wasting', 'Hyponatremia, hyperkalemia, acidosis.']],
      clues: [['ohp', '17-OHP 9,800 ng/dL', 'block', 'Substrate of 21-hydroxylase.'], ['virl', 'Virilized genitalia', 'shunt', 'Prenatal androgens.'], ['pig', 'Hyperpigmented folds', 'acth', 'High ACTH.'], ['lytes', 'Na 124, K 7.1', 'sw', 'Aldosterone deficiency.'], ['fam', 'Unexplained infant death in family', 'cyp21', 'Recessive inheritance.']],
      wrap: 'Your model predicts a 46,XX karyotype, normal uterus and ovaries on ultrasound, and lifelong hydrocortisone with fludrocortisone.',
    },
  },
  ddx: {
    junior: { options: [
      ['cah', 'A missing adrenal enzyme (CAH)', 'leading', 'Screen result, salt loss and genital changes.'],
      ['infection', 'A serious infection', 'cantmiss', 'Newborns in shock get antibiotics until infection is ruled out.'],
      ['pyloric', 'Stomach outlet blockage (pyloric stenosis)', 'possible', 'Causes vomiting at this age.'],
      ['reflux', 'Spitting up', 'unlikely', 'Doesn’t cause shock.'],
    ] },
    senior: { options: [
      ['cah', 'Salt-wasting 21-hydroxylase deficiency', 'leading', 'Classic.'],
      ['sepsis', 'Neonatal sepsis', 'cantmiss', 'Cultures and empiric antibiotics.'],
      ['pyloric', 'Pyloric stenosis', 'possible', 'Hypochloremic alkalosis, not hyperkalemic acidosis.'],
      ['ahc', 'Adrenal hypoplasia congenita', 'possible', 'Salt wasting without virilization, mostly boys.'],
      ['pha', 'Pseudohypoaldosteronism', 'possible', 'Salt wasting with very high aldosterone.'],
    ] },
  },
  labs: { r: [
    ['Sodium', '124', 'mmol/L', '135–145', 'low'],
    ['Potassium', '7.1', 'mmol/L', '3.5–6.0', 'high'],
    ['Glucose', '48', 'mg/dL', 'over 60', 'low'],
    ['17-hydroxyprogesterone', '9,800', 'ng/dL', 'under 200', 'high'],
    ['Renin', 'Very high', '', 'normal', 'high'],
    ['Karyotype', '46,XX', '', '—', 'note'],
    ['Pelvic ultrasound', 'Normal uterus and ovaries', '', '—', 'normal'],
  ] },
  decision: {
    junior: ['What does Leila have, and what will keep her safe?', [
      ['CAH. Daily hormone medicines, a little extra salt, and extra doses when she’s sick', 'Exactly. With treatment she can grow up healthy.', true],
      ['A stomach virus', 'Her hormones and salt levels show CAH.'],
      ['She needs surgery right away', 'No surgery is urgent. Her family will decide about any surgery later with a team.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Salt-wasting CAH: hydrocortisone, fludrocortisone and sodium chloride; stress dosing; genetic counseling; multidisciplinary DSD team with family-centered, unhurried decisions', 'Correct.', true],
      ['Hydrocortisone only', 'Salt-wasting infants also need fludrocortisone and salt.'],
      ['Assign care decisions without the family', 'Decisions are shared and unhurried.'],
    ]],
    wrap: 'Leila wakes up and feeds within a day. Her parents learn stress dosing, and her cousin’s family is offered genetic testing.',
  },
  debrief: {
    science: 'The adrenal gland builds cortisol and aldosterone from cholesterol through a chain of enzyme steps. If one enzyme is missing, earlier molecules pile up and spill into the androgen pathway. The brain senses low cortisol and raises ACTH, which makes the adrenal grow (hyperplasia).',
    pearl: 'A newborn in week two with vomiting, shock, low sodium and high potassium: think salt-wasting CAH. Boys may look completely normal, so newborn screening is essential.',
    uncertainty: 'Decisions about genital surgery in children with CAH are debated. Many teams now wait so the child can take part.',
    human: 'Leila’s parents had many questions. Healers give accurate information at the family’s pace.',
    closing: 'One missing enzyme, one chain of chemistry, one baby saved.',
  },
  founder: 'Teaching point: steroidogenesis pathway and enzyme blocks; recessive inheritance; respectful DSD care. Diagram opportunity: the adrenal steroid pathway.',
});

export const LUIS_KLINEFELTER = makeCase({
  code: 'CASE-092', slug: 'luis-klinefelter', room: 'childrens-clinic', seniorOnly: true,
  title: 'Tall, but Not Finishing', summary: 'Luis is the tallest kid in his grade, but at 16 his puberty seems stuck partway. An extra chromosome holds the answer.',
  specialty: 'Adolescent Endocrinology', system: H, minutes: [15, 25],
  patient: { name: 'Luis Ortega', age: 16, concern: 'Breast tissue and incomplete puberty', interests: ['Volleyball', 'Video games'] },
  art: 'a 16-year-old tall slender Latino teenage boy with long arms sitting on a clinic exam table in a volleyball t-shirt, talking with a friendly male doctor who holds a karyotype chart, private calm clinic room',
  opening: {
    scene: 'Luis is 193 cm and his arms are longer than his height. He started puberty at 12, but his voice is still high, he barely shaves, and he’s embarrassed about breast tissue. He struggled with reading in elementary school.',
    dialogue: 'My friends finished puberty. I feel stuck halfway.',
    narrator: 'One extra X chromosome changes how the testes work. It is one of the most common chromosome differences, and most people never know they have it.',
    narratorRole: 'Adolescent endocrinologist',
  },
  history: {
    min: 3,
    q: [
      ['When did puberty start?', 'Around 12, with some hair.', 'Puberty often starts normally in Klinefelter syndrome but doesn’t finish.'],
      ['How long has the breast tissue been there?', 'Since 13, and it hasn’t gone away.', 'Pubertal gynecomastia usually fades within 2 years.'],
      ['How has school been?', 'I needed help with reading and language.', 'Language-based learning differences are common.'],
      ['Do you have enough energy?', 'I get tired easily.', 'Low testosterone can cause fatigue.'],
      ['Any medicines or supplements?', 'No.', 'Some substances cause breast tissue growth.'],
    ],
  },
  exam: {
    text: 'The endocrinologist examines Luis with his permission and a chaperone present.',
    f: [['Height', '193 cm, arm span longer than height', 'high'], ['Breasts', 'Firm breast tissue on both sides', 'abnormal'], ['Testes', 'Small and firm, 4 mL each', 'abnormal'], ['Body hair', 'Sparse', 'abnormal'], ['Pubic hair', 'Tanner 4', 'note']],
    junior: ['What does it mean that his testes are small and firm at 16?', [
      ['They aren’t working fully, so they aren’t making enough testosterone', 'Right. Testosterone finishes puberty.', true],
      ['That’s normal for tall people', 'Height doesn’t shrink testes.'],
      ['He just started puberty late', 'He started on time but didn’t finish.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Hypergonadotropic hypogonadism with small firm testes, gynecomastia and eunuchoid proportions: Klinefelter syndrome (47,XXY)', 'Correct. Confirm with a karyotype.', true],
      ['Constitutional delay', 'He started on time; testes should be over 15 mL at this stage.'],
      ['Kallmann syndrome', 'That would be low LH and FSH with absent puberty.'],
    ]],
  },
  model: {
    junior: {
      layers: [['chrom', 'An extra X chromosome (XXY)', 'Happens by chance when an egg or sperm forms.'], ['testes', 'The testes don’t develop fully', 'Fewer working cells.'], ['lowt', 'Low testosterone', 'Puberty stalls.'], ['signs', 'Tall, long arms, breast tissue', 'Hormone balance tilts.']],
      clues: [['tall', 'Very tall with long arms', 'signs', 'Growth plates close late without enough testosterone.'], ['small', 'Small, firm testes', 'testes', 'Testes affected.'], ['breast', 'Breast tissue that stayed', 'lowt', 'Relatively more estrogen than testosterone.'], ['reading', 'Needed help with reading', 'chrom', 'Common learning differences.'], ['kary', 'Karyotype 47,XXY', 'chrom', 'The cause.']],
      wrap: 'Luis has an extra X chromosome. His testes didn’t fully develop and make too little testosterone, so his puberty stalled, he grew tall with long arms and he has breast tissue.',
    },
    senior: {
      layers: [['nondis', 'Meiotic nondisjunction', '47,XXY.'], ['fib', 'Seminiferous tubule fibrosis', 'Small firm testes; infertility.'], ['hypo', 'Primary hypogonadism', 'Low testosterone, high LH and FSH.'], ['e2', 'Increased estradiol-to-testosterone ratio', 'Gynecomastia.'], ['ep', 'Delayed epiphyseal closure', 'Long limbs.']],
      clues: [['k', '47,XXY karyotype', 'nondis', 'Diagnosis.'], ['fsh', 'FSH 48', 'hypo', 'Pituitary pushing hard.'], ['t', 'Testosterone 180', 'hypo', 'Low for stage.'], ['gyn', 'Persistent gynecomastia', 'e2', 'Hormone ratio.'], ['span', 'Arm span over height', 'ep', 'Proportions.']],
      wrap: 'Your model predicts low testosterone with high LH and FSH, improvement on testosterone therapy, and likely need for fertility counseling.',
    },
  },
  ddx: {
    junior: { options: [
      ['klin', 'An extra X chromosome (Klinefelter syndrome)', 'leading', 'Tall, small testes, stalled puberty.'],
      ['normal', 'Normal teen breast growth', 'possible', 'Common, but usually goes away and puberty finishes.'],
      ['late', 'Late bloomer', 'unlikely', 'He started on time.'],
      ['marfan', 'Marfan syndrome', 'possible', 'Tall with long arms, but puberty is normal.'],
    ] },
    senior: { options: [
      ['ks', 'Klinefelter syndrome', 'leading', 'Most common cause of primary hypogonadism in males.'],
      ['pg', 'Physiologic pubertal gynecomastia', 'possible', 'Normal testes and completing puberty.'],
      ['marfan', 'Marfan syndrome', 'possible', 'Lens dislocation, aortic root dilation.'],
      ['tumor', 'hCG- or estrogen-secreting tumor', 'cantmiss', 'Check hCG and testicular exam.'],
      ['drugs', 'Drug-induced gynecomastia', 'possible', 'Anabolic steroids, marijuana, some medicines.'],
    ] },
  },
  labs: { r: [
    ['Karyotype', '47,XXY', '', '46,XY', 'abnormal'],
    ['Testosterone', '180', 'ng/dL', '300–950 for stage', 'low'],
    ['LH', '22', 'IU/L', '1.5–9', 'high'],
    ['FSH', '48', 'IU/L', '1.5–12', 'high'],
    ['hCG', 'Undetectable', '', 'undetectable', 'normal'],
  ] },
  decision: {
    junior: ['What will help Luis?', [
      ['Testosterone treatment to finish puberty, support for learning, and an expert talk about future fertility', 'Exactly. Many people with XXY live full lives.', true],
      ['Nothing; it’s just how he is', 'Treatment helps energy, bones and puberty.'],
      ['Surgery on his chromosomes', 'Chromosomes can’t be changed, but hormones can be supported.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Testosterone replacement, fertility preservation discussion before therapy, bone density, education supports; surgery for gynecomastia if persistent and distressing', 'Correct. Testosterone can suppress remaining sperm production, so discuss fertility first.', true],
      ['Growth hormone', 'Not indicated.'],
      ['Observation only', 'Low testosterone affects bones, mood and energy.'],
    ]],
    wrap: 'Luis meets with a fertility specialist, then starts testosterone. His energy improves, he joins the varsity volleyball team and he connects with an online group for teens with XXY.',
  },
  debrief: {
    science: 'Chromosomes sometimes don’t separate properly when eggs or sperm form. An extra X in a male causes Klinefelter syndrome, which affects about 1 in 600 males. The testes develop scar tissue, testosterone stays low and the pituitary pushes harder with high LH and FSH.',
    pearl: 'Small, firm testes in a teenager whose puberty stalled: check a karyotype.',
    uncertainty: 'Many people with XXY are never diagnosed. Experts debate whether earlier diagnosis would help.',
    human: 'Luis worried about being “less of a man.” His doctor talked honestly about identity, fertility options and what the diagnosis does and doesn’t mean.',
    closing: 'A karyotype is a picture of a person’s chromosomes, not a picture of who they are.',
  },
  founder: 'Senior track. Teaching point: nondisjunction; primary vs secondary hypogonadism. Pairs with Turner syndrome (CASE-041) for a chromosome case conference.',
});
