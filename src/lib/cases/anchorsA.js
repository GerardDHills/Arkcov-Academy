import { makeCase } from './kit';

// Anchor cases for the Junior and Senior Cadet Program units, part A.
// Values are illustrative teaching values. Every case seeds as a draft.

export const DARIUS_T1D = makeCase({
  code: 'CASE-063', slug: 'darius-t1d', room: 'childrens-clinic', unit: 'Clinical Cases',
  title: 'Thirsty All the Time', summary: 'Darius drinks water all day, runs to the bathroom all night and is losing weight. Find out why his body can’t use its fuel.',
  specialty: 'Pediatric Endocrinology', system: 'Hormones & Metabolism', minutes: [20, 30],
  patient: { name: 'Darius Coleman', age: 13, concern: 'Thirst, frequent urination and weight loss', interests: ['Track', 'Robotics club'] },
  art: 'a 13-year-old Black boy in a track team t-shirt sitting on a pediatric clinic exam table holding a large water bottle, looking tired and thin, his mother beside him, a nurse holding a small glucose meter, warm clinic light',
  opening: {
    scene: 'Darius has been refilling his water bottle six times a day. He gets up three times a night to pee, and his track shorts keep slipping down. His mom thought it was a growth spurt until his coach said he looked worn out.',
    dialogue: 'I’m so thirsty. I drink and drink and it doesn’t help. And I’m starving, but I keep losing weight.',
    narrator: 'Thirst, peeing a lot and weight loss in a child is a pattern every healer should recognize in seconds.',
    narratorRole: 'Pediatric endocrinologist',
  },
  history: {
    min: 3,
    q: [
      ['How long has this been going on?', 'About three weeks. It’s been getting worse.', 'A few weeks of symptoms is typical for new type 1 diabetes.'],
      ['How much weight have you lost?', 'My mom weighed me. Almost 4 kilograms.', 'Losing weight while eating more means the body can’t use the food it takes in.'],
      ['Are you waking up at night to pee?', 'Every night, two or three times.', 'New nighttime urination in a child who used to sleep through is an important clue.'],
      ['Any belly pain, vomiting or fast breathing?', 'No. Just tired.', 'Good. Vomiting, belly pain and deep fast breathing would suggest diabetic ketoacidosis, an emergency.'],
      ['Does anyone in your family have diabetes or thyroid disease?', 'My aunt has thyroid problems.', 'Autoimmune diseases tend to cluster in families.'],
      ['Have you been sick lately?', 'I had a cold last month.', 'Infections sometimes come right before diabetes shows itself, but they don’t cause it.'],
    ],
  },
  exam: {
    text: 'The nurse checks Darius’s vital signs and weight, and the doctor examines him.',
    f: [['Weight', 'Down 4 kg since his last checkup', 'abnormal'], ['Heart rate', '98, normal', 'normal'], ['Breathing', 'Normal rate, not deep', 'normal'], ['Mouth', 'Lips dry', 'abnormal'], ['Belly', 'Soft, not tender', 'normal'], ['Fingerstick glucose', '412 mg/dL', 'high']],
    junior: ['What does the fingerstick glucose tell you?', [
      ['There is far too much sugar in his blood', 'Right. A normal level is about 70 to 140. His blood is full of sugar his cells can’t use.', true],
      ['He ate candy before coming in', 'A snack can raise sugar a little, but not to 412, and not with thirst and weight loss.'],
      ['His blood sugar is normal', 'Normal is about 70 to 140. 412 is very high.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Symptomatic hyperglycemia meeting criteria for diabetes; check for ketones and acidosis next', 'Correct. A random glucose of 200 or more with classic symptoms is diagnostic. The next question is whether he is in DKA.', true],
      ['Stress hyperglycemia from a recent cold', 'Stress raises glucose modestly and briefly, without weeks of polyuria and weight loss.'],
      ['Type 2 diabetes because he is a teenager', 'Rapid onset with weight loss in a lean, active child points to type 1.'],
    ]],
  },
  model: {
    junior: {
      layers: [['immune', 'The immune system attacks the pancreas', 'By mistake, it destroys the cells that make insulin.'], ['noins', 'No insulin key', 'Insulin unlocks cells so sugar can get in.'], ['sugar', 'Sugar piles up in the blood', 'Cells are starving even with lots of sugar outside.'], ['kidney', 'Kidneys spill sugar into urine', 'Sugar pulls water with it.'], ['signs', 'Thirst, peeing and weight loss', 'What Darius notices.']],
      clues: [['aunt', 'Aunt with thyroid disease', 'immune', 'Autoimmune diseases run in families.'], ['glucose', 'Blood sugar 412', 'sugar', 'Sugar stuck outside the cells.'], ['night', 'Peeing at night', 'kidney', 'Sugar in the urine drags water out.'], ['thirst', 'Always thirsty', 'signs', 'His body is trying to replace lost water.'], ['weight', 'Lost 4 kg while eating more', 'noins', 'Without insulin, cells can’t use food, so the body burns fat and muscle.'], ['dry', 'Dry lips', 'signs', 'He is mildly dehydrated.']],
      wrap: 'Darius’s immune system destroyed the insulin-making cells in his pancreas. Without the insulin key, sugar piles up in his blood and spills into his urine, taking water with it.',
    },
    senior: {
      layers: [['auto', 'Autoimmune beta-cell destruction', 'T-cell mediated, with islet autoantibodies.'], ['def', 'Absolute insulin deficiency', 'Glucose can’t enter muscle and fat.'], ['hyper', 'Hyperglycemia and glycosuria', 'Above the renal threshold (about 180 mg/dL).'], ['osm', 'Osmotic diuresis', 'Polyuria, polydipsia, dehydration.'], ['catab', 'Catabolism', 'Lipolysis and proteolysis cause weight loss; ketones may follow.']],
      clues: [['fam', 'Family autoimmunity', 'auto', 'Shared genetic risk (HLA).'], ['bg', 'Glucose 412', 'hyper', 'Far above the renal threshold.'], ['noct', 'Nocturia', 'osm', 'Glucose in tubules holds water.'], ['poly', 'Polydipsia', 'osm', 'Compensation for water loss.'], ['wt', '4 kg weight loss with hyperphagia', 'catab', 'Energy-starved tissues break down fat and protein.'], ['lean', 'Lean, active teen', 'def', 'Insulin deficiency rather than resistance.']],
      wrap: 'Your model predicts glycosuria, positive islet autoantibodies, a low C-peptide and an elevated HbA1c, and it predicts ketones if insulin is not started.',
    },
  },
  ddx: {
    junior: { options: [
      ['t1', 'Type 1 diabetes', 'leading', 'Thirst, peeing, weight loss and very high blood sugar.'],
      ['dka', 'Diabetic ketoacidosis (DKA)', 'cantmiss', 'The dangerous next step if diabetes is missed. He has no vomiting or fast breathing yet.'],
      ['t2', 'Type 2 diabetes', 'possible', 'Usually slower and in teens with extra weight; Darius is lean.'],
      ['water', 'Drinking too much water out of habit', 'unlikely', 'That would not cause a sugar of 412 or weight loss.'],
      ['uti', 'Bladder infection', 'unlikely', 'Could cause frequent peeing, but not thirst, weight loss or high sugar.'],
    ] },
    senior: { options: [
      ['t1', 'Type 1 diabetes mellitus', 'leading', 'Acute polyuria, polydipsia, weight loss and marked hyperglycemia in a lean adolescent.'],
      ['dka', 'Evolving DKA', 'cantmiss', 'Must check ketones, pH and bicarbonate today.'],
      ['t2', 'Type 2 diabetes', 'possible', 'Consider with obesity, acanthosis or family history; autoantibodies help separate.'],
      ['mody', 'Monogenic diabetes (MODY)', 'possible', 'Strong multigenerational family history, antibody negative.'],
      ['di', 'Diabetes insipidus', 'unlikely', 'Polyuria with normal glucose; his glucose is very high.'],
      ['psych', 'Primary polydipsia', 'unlikely', 'Normal glucose and dilute urine.'],
    ] },
  },
  labs: { both: true, r: [
    ['Blood glucose', '412', 'mg/dL', '70–140', 'high'],
    ['Hemoglobin A1c', '11.2', '%', 'under 5.7', 'high', 'Average sugar over about 3 months'],
    ['Urine glucose', 'Large', '', 'negative', 'abnormal'],
    ['Urine ketones', 'Small', '', 'negative', 'abnormal'],
    ['Venous pH', '7.36', '', '7.35–7.45', 'normal', 'Not in DKA'],
    ['Bicarbonate', '21', 'mmol/L', '22–29', 'low'],
    ['GAD65 antibody', 'Positive', '', 'negative', 'abnormal', 'Marker of autoimmune diabetes'],
  ] },
  decision: {
    junior: ['Look back at your differential. What is happening to Darius?', [
      ['Type 1 diabetes, caught before it became an emergency', 'Exactly. He needs insulin every day, and he can still run track.', true],
      ['DKA', 'His blood is not acidic yet. Catching it early kept him out of the ICU.'],
      ['A bladder infection', 'That doesn’t explain sugar in his blood.'],
    ]],
    senior: ['Which explanation is best supported?', [
      ['New-onset type 1 diabetes without DKA; start basal-bolus insulin and diabetes education', 'Correct. Normal pH, positive autoantibody, high A1c.', true],
      ['Type 2 diabetes; start metformin', 'Autoimmune markers and catabolic weight loss point to insulin deficiency.'],
      ['DKA requiring an insulin drip', 'pH and bicarbonate do not meet DKA criteria.'],
    ]],
    wrap: 'Darius starts long-acting and mealtime insulin and learns to count carbohydrates and use a glucose sensor. Six weeks later he runs his best 800 meters yet.',
  },
  debrief: {
    science: 'Insulin is the hormone that lets glucose move from the blood into muscle and fat cells. In type 1 diabetes, the immune system destroys the beta cells of the pancreas. Sugar builds up in the blood, spills into the urine and pulls water with it, so children pee more, drink more and lose weight.',
    pearl: 'Thirst plus frequent urination plus weight loss in a child: check a fingerstick glucose today. Waiting a few days can turn new diabetes into DKA.',
    uncertainty: 'Scientists still do not know exactly what triggers the immune attack. Research on delaying type 1 diabetes in high-risk children is ongoing.',
    human: 'Darius worried he would have to quit track. Learning that athletes with type 1 diabetes compete at the highest levels changed how he felt about his diagnosis.',
    closing: 'Diabetes is managed by the person who has it, every day. Great healers teach as much as they treat.',
  },
  founder: 'Anchor case for Junior Unit 2 (Food, Energy & Growth). Teaching point: insulin as the key, glucose as fuel, osmotic diuresis. Pair with the DKA case for seniors.',
});

export const NIA_SCREEN = makeCase({
  code: 'CASE-064', slug: 'nia-newborn-screen', room: 'newborn-nursery',
  title: 'A Phone Call About Efua', summary: 'Two weeks after Efua goes home, her parents get a call: her newborn screen shows sickle cell disease. They want to know why.',
  specialty: 'Pediatric Hematology', system: 'Newborn', minutes: [20, 30],
  patient: { name: 'Efua Asante', age: '2 weeks', concern: 'Abnormal newborn screen', interests: [] },
  art: 'a young Black mother and father sitting together in a bright clinic room holding their sleeping 2-week-old baby girl wrapped in a yellow blanket, a hematologist sitting across from them gently explaining with a simple drawing of red blood cells, hopeful warm light',
  opening: {
    scene: 'Efua was born healthy and went home on day two. Two weeks later the state lab calls: her newborn screen shows only hemoglobin F and S. Her parents, Kofi and Abena, come to the hematology clinic with a notebook full of questions.',
    dialogue: 'We’re both healthy. How can our baby have sickle cell disease?',
    narrator: 'A newborn screen finds hidden disease before it causes harm. Today you get to explain genetics to a family.',
    narratorRole: 'Pediatric hematologist',
    speaker: 'Efua’s father',
  },
  history: {
    min: 3,
    speaker: 'Efua’s parents',
    prompt: 'Efua can’t talk yet. Choose questions to ask her parents. Ask at least 3.',
    q: [
      ['Is Efua feeding and growing well?', 'She eats every 2 to 3 hours and has regained her birth weight.', 'Babies with sickle cell disease look healthy at first because of fetal hemoglobin.'],
      ['Has either of you been told you have sickle cell trait?', 'I found out when I played college football. Abena never knew.', 'Trait means carrying one sickle gene and one normal gene.'],
      ['Has anyone in the family had sickle cell disease?', 'My cousin in Ghana has it.', 'Sickle genes are common in families from places where malaria is or was common.'],
      ['Has she had a fever?', 'No.', 'Fever is an emergency in sickle cell disease because the spleen doesn’t protect well against bacteria.'],
      ['Any yellow skin or swelling of her hands or feet?', 'No.', 'Not yet. Painful swelling of hands and feet can appear around 6 months.'],
    ],
  },
  exam: {
    text: 'The hematologist examines Efua from head to toe.',
    f: [['General', 'Alert, pink, vigorous', 'normal'], ['Weight', 'Above birth weight', 'normal'], ['Eyes', 'Not yellow', 'normal'], ['Spleen', 'Not enlarged', 'normal'], ['Hands and feet', 'No swelling', 'normal']],
    junior: ['Efua looks perfectly healthy. What does that mean?', [
      ['She may still have sickle cell disease. Babies are protected for the first months by fetal hemoglobin', 'Right. That’s exactly why newborn screening matters: it finds the disease before symptoms.', true],
      ['The test must be wrong', 'Screens can be wrong, so we confirm, but a healthy look doesn’t rule out the disease.'],
      ['She will never have symptoms', 'Symptoms usually begin after the fetal hemoglobin fades, around 6 months.'],
    ]],
    senior: ['Why is Efua asymptomatic now?', [
      ['High hemoglobin F levels in early infancy prevent HbS polymerization', 'Correct. HbF falls over the first 6 to 12 months, and symptoms follow.', true],
      ['She has sickle cell trait, not disease', 'An FS pattern (no HbA) suggests disease, not trait (which shows FAS).'],
      ['Newborns have no spleen yet', 'Newborns have a spleen; its function is lost gradually in sickle cell disease.'],
    ]],
  },
  model: {
    junior: {
      layers: [['parents', 'Each parent carries one sickle gene', 'They have trait and are healthy.'], ['chance', 'Efua got a sickle gene from each parent', 'A 1 in 4 chance for each pregnancy.'], ['hbs', 'Her red cells make sickle hemoglobin', 'HbS can stick together when oxygen is low.'], ['fetal', 'Baby hemoglobin protects her now', 'It fades over the first year.']],
      clues: [['dadtrait', 'Dad has sickle cell trait', 'parents', 'He carries one sickle gene.'], ['screen', 'Screen shows F and S, no A', 'chance', 'No normal adult hemoglobin means two sickle genes.'], ['cousin', 'Cousin with sickle cell disease', 'parents', 'The gene runs in the family.'], ['healthy', 'Healthy-looking baby', 'fetal', 'Fetal hemoglobin keeps her red cells round for now.'], ['nofever', 'No symptoms yet', 'fetal', 'Protection is temporary.']],
      wrap: 'Both parents carry one sickle gene. Efua inherited both. Her body makes sickle hemoglobin, but baby hemoglobin protects her for the first months.',
    },
    senior: {
      layers: [['ar', 'Autosomal recessive inheritance', 'Two carrier parents: 25% affected per pregnancy.'], ['mut', 'HBB point mutation (Glu6Val)', 'Produces HbS.'], ['poly', 'HbS polymerizes when deoxygenated', 'Rigid sickled cells.'], ['hbf', 'HbF inhibits polymerization', 'Switch to adult hemoglobin over the first year.'], ['risk', 'Functional asplenia and infection risk', 'Develops in early childhood.']],
      clues: [['trait', 'Father with sickle trait', 'ar', 'Heterozygous carrier.'], ['fs', 'FS on newborn screen', 'mut', 'Homozygous HbS, no HbA.'], ['well', 'Asymptomatic infant', 'hbf', 'High HbF.'], ['ghana', 'West African ancestry', 'ar', 'High carrier frequency from malaria selection.'], ['plan', 'Needs penicillin by 2 months', 'risk', 'Prevents pneumococcal sepsis.']],
      wrap: 'Your model predicts confirmatory hemoglobin electrophoresis showing HbS with HbF and no HbA, and a mother who carries trait or another beta-globin variant.',
    },
  },
  ddx: {
    junior: { options: [
      ['scd', 'Sickle cell disease', 'leading', 'Two sickle genes: one from each parent.'],
      ['trait', 'Sickle cell trait', 'possible', 'One gene. The screen would show normal hemoglobin A too.'],
      ['sbthal', 'Sickle beta thalassemia', 'possible', 'A sickle gene plus a beta thalassemia gene can look similar on the first screen.'],
      ['error', 'A lab mistake', 'unlikely', 'Possible, which is why every positive screen is confirmed.'],
    ] },
    senior: { options: [
      ['ss', 'HbSS sickle cell anemia', 'leading', 'FS pattern with a carrier father.'],
      ['sb0', 'HbS beta-zero thalassemia', 'possible', 'Also FS on screen; maternal testing and DNA separate them.'],
      ['shpfh', 'HbS with hereditary persistence of fetal hemoglobin', 'possible', 'Mild condition; high HbF persists.'],
      ['trait', 'Sickle cell trait', 'unlikely', 'Would show FAS.'],
      ['transfused', 'Screen after transfusion', 'unlikely', 'Not transfused; transfusion confuses screens.'],
    ] },
  },
  labs: { title: 'Confirmatory testing', both: true, r: [
    ['Hemoglobin electrophoresis (Efua)', 'HbF 78%, HbS 22%, HbA 0%', '', 'HbA present', 'abnormal'],
    ['Mother’s electrophoresis', 'HbA 60%, HbS 38%', '', 'HbA only', 'abnormal', 'Sickle cell trait'],
    ['Father’s electrophoresis', 'HbA 59%, HbS 39%', '', 'HbA only', 'abnormal', 'Sickle cell trait'],
    ['Hemoglobin (Efua)', '13.8', 'g/dL', '11–17 at 2 weeks', 'normal'],
  ] },
  decision: {
    junior: ['What should the family hear today?', [
      ['Efua has sickle cell disease. Starting penicillin by 2 months, vaccines and fever plans keeps her safe, and treatments and cures exist', 'Exactly. Honest and hopeful.', true],
      ['Nothing can be done until she gets sick', 'Starting care early prevents the most dangerous complications.'],
      ['One parent caused this', 'Both parents passed on one gene, and no one is to blame.'],
    ]],
    senior: ['Which explanation and plan are best supported?', [
      ['HbSS from two carrier parents; penicillin prophylaxis by 2 months, fever action plan, hydroxyurea offered at 9 months, TCD screening from age 2', 'Correct. Early comprehensive care has transformed survival.', true],
      ['Sickle trait; no follow-up', 'No HbA is present.'],
      ['Start chronic transfusions now', 'Not indicated in an asymptomatic infant.'],
    ]],
    wrap: 'Efua’s parents learn how to take her temperature, give penicillin twice a day and feel her spleen. They leave with a care plan and the clinic’s 24-hour number.',
  },
  debrief: {
    science: 'Each person has two copies of the beta-globin gene. A single letter change makes sickle hemoglobin. One copy (trait) is usually harmless. Two copies cause sickle cell disease. When both parents carry trait, each child has a 1 in 4 chance of the disease, a 1 in 2 chance of trait and a 1 in 4 chance of neither.',
    pearl: 'Every baby in the United States is screened at birth for sickle cell disease. A fever of 38.5 °C (101.3 °F) or higher in a child with sickle cell disease is an emergency.',
    uncertainty: 'Gene therapies can now cure some patients, but access, cost and long-term results are still being studied.',
    human: 'Kofi wondered if he should have been tested before starting a family. Good genetic counseling informs without blaming.',
    closing: 'A screen is a promise to a family: we found it early, and we will walk with you.',
  },
  founder: 'Anchor case for Junior Unit 4 (Genes, Traits & Inheritance). Teaching point: Punnett square for two carriers; trait versus disease; newborn screening. Ideal for a live genetics case conference.',
});

export const JALEN_OTITIS = makeCase({
  code: 'CASE-065', slug: 'jalen-otitis', room: 'childrens-clinic',
  title: 'The Ear Infection That Came Back', summary: 'Jalen’s ear still hurts after a full course of antibiotics. Learn how bacteria fight back, and how healers use antibiotics wisely.',
  specialty: 'General Pediatrics', system: 'Infection & Immunity', minutes: [15, 25],
  patient: { name: 'Jalen Brooks', age: 3, concern: 'Ear pain and fever again after antibiotics', interests: ['Trucks', 'Dancing'] },
  art: 'a 3-year-old Black boy sitting on his father’s lap in a pediatric clinic, tugging at his right ear and looking unhappy, a pediatrician kneeling with an otoscope, a toy truck on the exam table, warm afternoon light',
  opening: {
    scene: 'Jalen finished 10 days of amoxicillin for an ear infection last week. Now he has a fever again and won’t stop pulling his right ear. He is in daycare five days a week.',
    dialogue: 'He took every dose. Why isn’t it working?',
    narrator: 'Bacteria evolve. Every antibiotic we use is part of an arms race.',
    narratorRole: 'Pediatrician',
    speaker: 'Jalen’s father',
  },
  history: {
    min: 3,
    speaker: 'Jalen and his father',
    q: [
      ['When did the fever come back?', 'Yesterday. 39.2 °C.', 'Fever with ear pain suggests the middle ear infection is active again.'],
      ['Has he had antibiotics recently?', 'He finished amoxicillin 5 days ago.', 'Antibiotics in the past 30 days raise the chance that resistant bacteria are the cause.', 'Father'],
      ['Does he go to daycare?', 'Yes, full time.', 'Daycare spreads bacteria, including resistant ones.', 'Father'],
      ['Is anyone smoking around him?', 'His grandpa smokes on the porch.', 'Smoke exposure increases ear infections.', 'Father'],
      ['Is there swelling or redness behind his ear?', 'No.', 'Good. That would suggest mastoiditis, a serious complication.', 'Father'],
      ['How is his hearing?', 'He says “what?” a lot.', 'Fluid behind the eardrum muffles sound.', 'Father'],
    ],
  },
  exam: {
    text: 'The pediatrician looks into both ears with an otoscope.',
    f: [['Temperature', '39.0 °C', 'high'], ['Right eardrum', 'Red and bulging, fluid behind it', 'abnormal'], ['Left eardrum', 'Gray and clear', 'normal'], ['Behind the ear', 'No swelling or redness', 'normal'], ['Neck', 'Moves freely', 'normal']],
    junior: ['What does the bulging red eardrum mean?', [
      ['Pus is trapped behind the eardrum: a middle ear infection', 'Right. The bulge is pressure from fluid and pus.', true],
      ['He has wax in his ear', 'Wax blocks the view, but doesn’t make the eardrum bulge.'],
      ['He has swimmer’s ear', 'Swimmer’s ear is an infection of the ear canal, outside the eardrum.'],
    ]],
    senior: ['How do you interpret the exam?', [
      ['Recurrent acute otitis media soon after amoxicillin: likely a resistant organism', 'Correct. Treatment failure within 30 days suggests beta-lactamase producers or resistant pneumococcus.', true],
      ['Otitis media with effusion, no treatment needed', 'A bulging, inflamed eardrum with fever is acute infection.'],
      ['Mastoiditis requiring CT', 'No postauricular swelling or displacement of the ear.'],
    ]],
  },
  model: {
    junior: {
      layers: [['germs', 'Many bacteria live in his nose and throat', 'Some are slightly different from others.'], ['kill', 'The antibiotic kills most of them', 'But not the few with a survival trick.'], ['survive', 'The tough ones survive and multiply', 'Now most of the bacteria are resistant.'], ['back', 'The infection comes back', 'The old medicine no longer works.']],
      clues: [['daycare', 'Daycare full time', 'germs', 'Kids share bacteria.'], ['amox', 'Recent amoxicillin', 'kill', 'The medicine cleared the easy ones.'], ['soon', 'Fever back within a week', 'survive', 'Survivors grew back fast.'], ['bulge', 'Bulging eardrum again', 'back', 'The infection returned.'], ['smoke', 'Smoke at home', 'germs', 'Smoke irritates the tubes that drain the ear.']],
      wrap: 'Amoxicillin killed most of Jalen’s ear bacteria, but a few had a way to survive. They multiplied, and now the infection is back with tougher bacteria.',
    },
    senior: {
      layers: [['colon', 'Nasopharyngeal colonization', 'S. pneumoniae, H. influenzae, M. catarrhalis.'], ['et', 'Eustachian tube dysfunction', 'Fluid and bacteria trapped in the middle ear.'], ['sel', 'Antibiotic selection pressure', 'Susceptible strains cleared, resistant strains enriched.'], ['mech', 'Resistance mechanism', 'Beta-lactamase destroys amoxicillin.'], ['fail', 'Clinical treatment failure', 'Recurrence within 30 days.']],
      clues: [['dc', 'Daycare attendance', 'colon', 'High carriage of resistant strains.'], ['smoke', 'Secondhand smoke', 'et', 'Impairs mucociliary clearance.'], ['recent', 'Amoxicillin within 30 days', 'sel', 'Selection for resistant flora.'], ['fever', 'Recurrent fever and bulging TM', 'fail', 'Active infection.'], ['bl', 'Likely beta-lactamase producer', 'mech', 'Why amoxicillin-clavulanate is chosen next.']],
      wrap: 'Your model predicts a better response to amoxicillin-clavulanate, which adds a beta-lactamase inhibitor, and shows why unnecessary antibiotics drive resistance.',
    },
  },
  ddx: {
    junior: { options: [
      ['aom', 'Ear infection with tougher bacteria', 'leading', 'Came back right after antibiotics.'],
      ['virus', 'A new cold virus', 'possible', 'Viruses cause many fevers, but don’t make the eardrum bulge with pus by themselves.'],
      ['mastoid', 'Infection spreading to the bone behind the ear', 'cantmiss', 'Watch for swelling and redness behind the ear. Jalen has none.'],
      ['wax', 'Earwax', 'unlikely', 'Wax doesn’t cause fever.'],
    ] },
    senior: { options: [
      ['raom', 'Recurrent AOM with resistant organism', 'leading', 'Failure within 30 days of amoxicillin.'],
      ['mastoid', 'Acute mastoiditis', 'cantmiss', 'Postauricular swelling, protrusion of the auricle.'],
      ['ome', 'Otitis media with effusion', 'possible', 'Fluid without acute inflammation; common after AOM.'],
      ['viral', 'Concurrent viral illness', 'possible', 'Often coexists.'],
      ['chol', 'Cholesteatoma', 'unlikely', 'Chronic drainage and hearing loss.'],
    ] },
  },
  decision: {
    junior: ['What should happen next?', [
      ['A different antibiotic that the tough bacteria can’t break, and later a hearing check', 'Right. And only using antibiotics when they’re needed keeps them working for everyone.', true],
      ['The same amoxicillin again', 'The bacteria that survived it are now in charge.'],
      ['Antibiotics for every cold from now on', 'Using antibiotics too often creates more resistant bacteria.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Amoxicillin-clavulanate, follow-up hearing assessment, and ENT referral if infections keep recurring', 'Correct. Three episodes in 6 months or 4 in a year may warrant ear tubes.', true],
      ['Repeat high-dose amoxicillin', 'Treatment failure calls for beta-lactamase coverage.'],
      ['Routine prophylactic antibiotics', 'No longer recommended; it drives resistance.'],
    ]],
    wrap: 'Jalen’s fever breaks in two days on amoxicillin-clavulanate. His grandpa agrees to smoke away from the house, and a hearing check in two months is normal.',
  },
  debrief: {
    science: 'In any group of bacteria, a few may carry a gene that helps them survive an antibiotic, such as an enzyme that breaks the drug apart. The antibiotic kills the others, and the survivors multiply. That is natural selection happening in a few days.',
    pearl: 'Most colds and many sore throats are caused by viruses, and antibiotics don’t kill viruses. Using antibiotics only when needed keeps them working.',
    uncertainty: 'Some ear infections clear on their own. Healers balance the risk of waiting against the risk of resistance.',
    human: 'Jalen’s father felt he had done something wrong. He hadn’t. Resistance is a problem for whole communities, not one family.',
    closing: 'Every prescription is a choice that affects the next patient too.',
  },
  founder: 'Anchor case for Junior Unit 5 (Survival, Selection & Superbugs). Teaching point: selection pressure and resistance mechanisms; antibiotic stewardship. Run with the bead-selection lab.',
});

export const SOPHIE_LYME = makeCase({
  code: 'CASE-066', slug: 'sophie-lyme', room: 'infection-immunity-clinic',
  title: 'The Bull’s-Eye', summary: 'After a week at summer camp, Sophie has a growing red ring on her leg. Trace a disease from the forest to her bloodstream.',
  specialty: 'Pediatric Infectious Diseases', system: 'Infection & Immunity', minutes: [15, 25],
  patient: { name: 'Sophie Lindqvist', age: 10, concern: 'Expanding red rash after camp', interests: ['Hiking', 'Drawing birds'] },
  art: 'a 10-year-old white girl with blond braids sitting on a clinic exam table, pointing at a large round red bull’s-eye rash on the back of her knee, a camp t-shirt and hiking boots, a doctor looking closely, bright clinic with a forest view through the window',
  opening: {
    scene: 'Sophie came home from a week of camp in the woods of Pennsylvania. Four days later her mom noticed a red patch behind her knee. It has grown to the size of a coaster and has a pale center.',
    dialogue: 'It doesn’t itch or hurt. It just keeps getting bigger.',
    narrator: 'Some diseases need an ecosystem: a host, a vector and an environment. Lyme disease needs all three.',
    narratorRole: 'Infectious disease specialist',
  },
  history: {
    min: 3,
    q: [
      ['Did you find a tick on you?', 'I found a tiny black dot on my leg at camp and pulled it off. I thought it was a freckle with legs.', 'Deer ticks are as small as a poppy seed. Many people never notice them.'],
      ['Where was the camp?', 'In the woods near a lake, with tall grass and lots of deer.', 'Deer and mice, ticks and tall grass are the Lyme ecosystem.'],
      ['Do you have a fever or feel achy?', 'A little tired, and my head hurt yesterday.', 'Mild flu-like symptoms are common in early Lyme disease.'],
      ['Any joint swelling, facial drooping or racing heartbeat?', 'No.', 'Those would suggest the infection has spread.'],
      ['Did you use bug spray?', 'Sometimes.', 'Repellents and tick checks prevent most tick-borne infections.'],
    ],
  },
  exam: {
    text: 'The doctor measures the rash and examines Sophie.',
    f: [['Temperature', '37.8 °C', 'note'], ['Rash', '9 cm red oval with central clearing behind the right knee', 'abnormal'], ['Face', 'Symmetric smile, eyes close fully', 'normal'], ['Heart', 'Regular rate and rhythm', 'normal'], ['Joints', 'No swelling', 'normal']],
    junior: ['What is the rash most likely?', [
      ['Erythema migrans, the classic Lyme disease rash', 'Right. A red ring larger than 5 cm that grows after a tick bite in summer.', true],
      ['Ringworm', 'Ringworm is scaly and itchy, and doesn’t keep growing this fast.'],
      ['A spider bite', 'Spider bites are usually painful and don’t form a growing ring.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Early localized Lyme disease: erythema migrans is a clinical diagnosis', 'Correct. No testing is needed; antibodies may not have formed yet.', true],
      ['Order Lyme serology before treating', 'Serology is often negative this early and should not delay treatment.'],
      ['Early disseminated Lyme disease', 'No cranial nerve palsy, carditis or multiple rashes.'],
    ]],
  },
  model: {
    junior: {
      layers: [['eco', 'Ticks live where mice and deer live', 'They pick up the bacteria from mice.'], ['bite', 'A tick bites and stays attached', 'Bacteria travel from the tick into the skin.'], ['spread', 'The bacteria spread outward in the skin', 'Making a growing ring.'], ['body', 'The body notices the invader', 'Tiredness, headache, low fever.']],
      clues: [['woods', 'Camp in the woods with deer', 'eco', 'A perfect tick habitat.'], ['dot', 'Tiny dot with legs', 'bite', 'A deer tick.'], ['ring', 'Ring growing to 9 cm', 'spread', 'Bacteria moving outward.'], ['tired', 'Tired and headache', 'body', 'Her immune system is reacting.'], ['spray', 'Bug spray only sometimes', 'bite', 'Ticks could reach her skin.']],
      wrap: 'Ticks pick up Lyme bacteria from mice in the forest. One bit Sophie and passed the bacteria into her skin, where they spread outward as a ring.',
    },
    senior: {
      layers: [['res', 'Reservoir and vector', 'White-footed mice carry Borrelia burgdorferi; Ixodes ticks transmit it.'], ['inoc', 'Inoculation after prolonged attachment', 'Transmission rises after about 36 to 48 hours attached.'], ['local', 'Local dermal spread', 'Erythema migrans 3 to 30 days after the bite.'], ['diss', 'Risk of dissemination', 'Cranial nerve palsy, carditis, meningitis, arthritis.']],
      clues: [['habitat', 'Wooded area with deer and grass', 'res', 'Ecological risk.'], ['tick', 'Small tick removed at camp', 'inoc', 'Likely a nymph, often unnoticed.'], ['em', 'Expanding 9 cm annular lesion', 'local', 'Classic EM.'], ['sx', 'Low-grade fever, headache', 'local', 'Common with early disease.'], ['exam', 'Normal heart and nerves', 'diss', 'No evidence of spread yet.']],
      wrap: 'Your model predicts cure with oral doxycycline and shows why untreated infection can disseminate weeks later.',
    },
  },
  ddx: {
    junior: { options: [
      ['lyme', 'Lyme disease', 'leading', 'A tick bite in the woods and a growing red ring.'],
      ['ring', 'Ringworm (a fungus)', 'possible', 'Can be ring-shaped but is scaly and itchy.'],
      ['cell', 'Skin infection (cellulitis)', 'possible', 'Usually hot, painful and swollen.'],
      ['rmsf', 'Rocky Mountain spotted fever', 'cantmiss', 'A dangerous tick illness with high fever and spots on wrists and ankles. Sophie doesn’t have those.'],
    ] },
    senior: { options: [
      ['em', 'Erythema migrans (early localized Lyme)', 'leading', 'Pathognomonic in context.'],
      ['tinea', 'Tinea corporis', 'possible', 'Scaly, raised border, slow growth.'],
      ['stari', 'Southern tick-associated rash illness', 'possible', 'Lone star tick; similar rash in southern states.'],
      ['cell', 'Cellulitis', 'possible', 'Warm, tender, poorly demarcated.'],
      ['rmsf', 'Rocky Mountain spotted fever', 'cantmiss', 'Fever and petechial rash starting at wrists and ankles; treat empirically if suspected.'],
      ['ga', 'Granuloma annulare', 'unlikely', 'Chronic, no tick exposure needed.'],
    ] },
  },
  decision: {
    junior: ['What should Sophie’s plan be?', [
      ['Antibiotic pills for about 10 days, and better tick protection next time', 'Exactly. Caught early, Lyme disease is cured.', true],
      ['Wait for a blood test first', 'Early on, blood tests are often negative. The rash is enough to diagnose it.'],
      ['Nothing; the rash will fade', 'The rash fades, but the bacteria can spread to the heart, nerves and joints.'],
    ]],
    senior: ['Which management is best supported?', [
      ['Oral doxycycline for 10 days, with tick-prevention counseling', 'Correct. Doxycycline is safe for short courses at any age.', true],
      ['IV ceftriaxone', 'Reserved for meningitis or severe carditis.'],
      ['Serology and treat only if positive', 'Not recommended for EM.'],
    ]],
    wrap: 'Sophie’s rash fades within a week. She designs a tick-check poster for next summer’s campers.',
  },
  debrief: {
    science: 'Lyme disease is caused by a spiral-shaped bacterium. It lives in white-footed mice and is carried by deer ticks, which feed on mice and then on people. Deer help tick populations grow. Change one part of that ecosystem and the number of cases changes.',
    pearl: 'Use repellent, wear long pants in tall grass, and do a full tick check after being outdoors. Removing a tick within 24 hours makes Lyme disease much less likely.',
    uncertainty: 'Some people have lingering fatigue after treatment. Researchers are still learning why.',
    human: 'Sophie was scared that the woods were dangerous now. Learning how to protect herself helped her love hiking again.',
    closing: 'Healers think in ecosystems: the patient, the place and everything living in it.',
  },
  founder: 'Anchor case for Junior Unit 6 (Ecosystems & Outbreaks). Teaching point: reservoir, vector, host; EM as a clinical diagnosis. Pair with a tick-habitat field study.',
});

export const TYRESE_HEAT = makeCase({
  code: 'CASE-067', slug: 'tyrese-heatstroke', room: 'emergency-department', emergency: true,
  title: 'Too Hot to Think', summary: 'On the hottest day of August, Tyrese collapses at football practice and starts talking nonsense. Cool first, ask questions later.',
  specialty: 'Emergency Medicine', system: 'Emergency & Resuscitation', minutes: [15, 25],
  patient: { name: 'Tyrese Hampton', age: 15, concern: 'Collapsed and confused at football practice', interests: ['Football', 'Gospel choir'] },
  art: 'a 15-year-old Black teenage football player in practice pads lying in a tub of ice water on a sunny practice field while an athletic trainer and coach pour ice water over him, teammates watching worried, intense summer sun',
  opening: {
    scene: 'It’s 35 °C (95 °F) and humid at the first full-pads practice of the season. After sprints, Tyrese stumbles, sits down and starts mumbling. The athletic trainer takes a rectal temperature: 41.2 °C (106 °F).',
    dialogue: 'Coach... where’s my... I can’t find the bus...',
    narrator: 'Heat stroke is a race against time. Cool first, transport second.',
    narratorRole: 'Sports medicine physician',
  },
  history: {
    min: 3,
    speaker: 'the athletic trainer and teammates',
    prompt: 'Tyrese is too confused to answer well. Ask the athletic trainer and his teammates. Ask at least 3.',
    q: [
      ['How long has he been practicing?', 'Two hours in full pads. First hot practice of the year.', 'Athletes who aren’t yet used to the heat are at highest risk.', 'Athletic trainer'],
      ['Did he drink water?', 'He skipped the last two water breaks.', 'Dehydration reduces sweating and cooling.', 'Teammate'],
      ['Was he sick recently?', 'He had a stomach bug two days ago.', 'Recent illness and dehydration raise heat-stroke risk.', 'Teammate'],
      ['Has he had a seizure or passed out?', 'No seizure. He sat down before he fell.', 'Seizures can happen in severe heat stroke.', 'Athletic trainer'],
      ['Does he take any medicines or supplements?', 'Some pre-workout powder.', 'Stimulants increase heat production.', 'Teammate'],
    ],
  },
  exam: {
    text: 'The athletic trainer has already started cooling. You check him quickly.',
    f: [['Rectal temperature', '41.2 °C', 'high'], ['Mental status', 'Confused, doesn’t know the day', 'abnormal'], ['Skin', 'Hot, still sweaty', 'abnormal'], ['Heart rate', '148', 'high'], ['Blood pressure', '98/54', 'low'], ['Breathing', '30, fast', 'high']],
    junior: ['What is most important right now?', [
      ['Cool him down as fast as possible, in an ice-water tub, right there on the field', 'Right. Every minute above 40.5 °C damages organs. Cool first, then transport.', true],
      ['Get him to the hospital first, then cool him', 'The ride takes too long. Cool first and you save his brain.'],
      ['Give him a sports drink and let him rest in the shade', 'That works for heat exhaustion, not heat stroke with confusion.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Exertional heat stroke: core temperature above 40 °C with central nervous system dysfunction', 'Correct. Sweating does not rule it out. Cold-water immersion is the treatment.', true],
      ['Heat exhaustion', 'Heat exhaustion has a normal mental status.'],
      ['Hypoglycemia', 'Check glucose, but the core temperature explains this.'],
    ]],
  },
  act: {
    title: 'Cool first',
    junior: {
      prompt: 'Put the heat-stroke steps in order.',
      steps: [['Call 911', 'Help is coming while you work.'], ['Remove pads and helmet', 'Let heat escape.'], ['Put him in an ice-water tub', 'The fastest way to cool.'], ['Check his temperature often', 'Stop cooling at about 38.9 °C (102 °F).'], ['Then take him to the hospital', 'Doctors check his organs.']],
      distractors: [['Wrap him in a blanket', 'That traps heat.'], ['Give him fever medicine', 'Fever medicines don’t work on heat stroke.']],
    },
    senior: {
      prompt: 'Order the management of exertional heat stroke.',
      steps: [['Activate EMS and ensure airway and breathing', 'ABCs first.'], ['Remove equipment and clothing', 'Maximize heat loss.'], ['Cold-water immersion with continuous temperature monitoring', 'Cooling rate about 0.15 °C per minute or faster.'], ['Stop at about 38.9 °C to avoid overshoot', 'Prevents hypothermia.'], ['Transport; check electrolytes, kidney function, CK, liver enzymes and clotting', 'Look for organ injury.']],
      distractors: [['Give acetaminophen', 'Antipyretics don’t lower heat-stroke temperatures and can harm the liver.'], ['Delay cooling until IV access is placed', 'Cooling comes before everything except the airway.']],
    },
  },
  model: {
    junior: {
      layers: [['heat', 'His body made more heat than it lost', 'Sprinting in pads on a hot, humid day.'], ['sweat', 'Sweat couldn’t cool him enough', 'Humid air slows evaporation; he was low on water.'], ['brain', 'His brain overheated', 'Confusion and stumbling.'], ['organs', 'Other organs are under stress', 'Heart racing, blood pressure low.']],
      clues: [['pads', 'Full pads in 35 °C heat', 'heat', 'Pads trap heat.'], ['water', 'Skipped water breaks', 'sweat', 'Less sweat, less cooling.'], ['bug', 'Stomach bug two days ago', 'sweat', 'He started out dehydrated.'], ['confused', 'Can’t find the bus', 'brain', 'The brain is very sensitive to heat.'], ['hr', 'Heart rate 148', 'organs', 'The heart works hard to move hot blood to the skin.']],
      wrap: 'Tyrese made heat faster than his body could lose it. Without enough water, sweating couldn’t keep up, and his brain overheated.',
    },
    senior: {
      layers: [['load', 'Heat load exceeds dissipation', 'Metabolic heat plus environmental heat.'], ['fail', 'Thermoregulatory failure', 'Humidity, dehydration, lack of acclimatization.'], ['cns', 'Direct thermal injury to the CNS', 'Encephalopathy.'], ['sirs', 'Systemic inflammation and organ injury', 'Rhabdomyolysis, kidney injury, liver injury, coagulopathy.']],
      clues: [['acclim', 'First hot practice', 'fail', 'Unacclimatized.'], ['stim', 'Pre-workout stimulant', 'load', 'Increases heat production.'], ['ams', 'Disorientation', 'cns', 'Defines heat stroke.'], ['bp', 'BP 98/54, HR 148', 'sirs', 'Vasodilation and volume loss.'], ['gi', 'Recent gastroenteritis', 'fail', 'Volume depletion.']],
      wrap: 'Your model predicts a rising CK, possible kidney injury and elevated liver enzymes over the next 24 to 48 hours, which is why he is admitted after cooling.',
    },
  },
  ddx: {
    junior: { options: [
      ['hs', 'Heat stroke', 'leading', 'Very high temperature and confusion during exercise in the heat.'],
      ['he', 'Heat exhaustion', 'possible', 'Tired and dizzy, but thinking clearly.'],
      ['conc', 'Concussion', 'possible', 'A hit could cause confusion, but wouldn’t raise his temperature to 41 °C.'],
      ['sugar', 'Low blood sugar', 'cantmiss', 'Always check sugar in a confused person.'],
      ['heart', 'A heart problem', 'cantmiss', 'Collapse during exercise can be cardiac; his heart is beating, and he is very hot.'],
    ] },
    senior: { options: [
      ['ehs', 'Exertional heat stroke', 'leading', 'Core temp above 40 °C with CNS dysfunction during exertion.'],
      ['hyponat', 'Exercise-associated hyponatremia', 'possible', 'Confusion after exercise, usually with normal temperature.'],
      ['eac', 'Exertional collapse with sickle cell trait', 'cantmiss', 'Consider in athletes with trait during intense conditioning.'],
      ['card', 'Cardiac arrest or arrhythmia', 'cantmiss', 'Pulseless collapse needs an AED.'],
      ['mening', 'Meningitis or encephalitis', 'possible', 'Fever with confusion; context makes heat far more likely.'],
      ['tox', 'Stimulant toxicity', 'possible', 'Can contribute to hyperthermia.'],
    ] },
  },
  labs: { title: 'Hospital labs after cooling', r: [
    ['Sodium', '141', 'mmol/L', '135–145', 'normal'],
    ['Glucose', '102', 'mg/dL', '70–140', 'normal'],
    ['Creatinine', '1.4', 'mg/dL', '0.5–1.0', 'high', 'Kidney stress'],
    ['Creatine kinase (CK)', '4,800', 'U/L', 'under 300', 'high', 'Muscle breakdown'],
    ['AST', '210', 'U/L', 'under 40', 'high'],
  ] },
  decision: {
    junior: ['What happened to Tyrese?', [
      ['Heat stroke, saved by fast cooling on the field', 'Exactly. Cooling first is why he will recover fully.', true],
      ['He was just tired', 'Confusion and a temperature of 41 °C are an emergency.'],
      ['A concussion', 'No hit; the heat explains it.'],
    ]],
    senior: ['Which explanation is best supported?', [
      ['Exertional heat stroke with rhabdomyolysis and acute kidney injury; admit, IV fluids, monitor organs, graded return to play', 'Correct. With cooling within 30 minutes, survival approaches 100%.', true],
      ['Heat exhaustion; discharge home', 'CNS dysfunction and organ injury require admission.'],
      ['Primary cardiac arrhythmia', 'His collapse is explained by hyperthermia.'],
    ]],
    wrap: 'Tyrese’s temperature reaches 38.9 °C after 12 minutes in the tub. His kidney numbers return to normal in three days. His team adds heat-acclimatization days and a wet-bulb thermometer.',
  },
  debrief: {
    science: 'The body loses heat mainly by sweating; evaporation carries heat away. On humid days, sweat evaporates slowly. When heat production is greater than heat loss, core temperature rises. Above about 40 °C, proteins in cells begin to break down, and the brain is the first to show it.',
    pearl: 'Heat stroke = very high body temperature + confusion. Cool first, transport second. Ice-water immersion is the fastest method.',
    uncertainty: 'Return-to-play timing after heat stroke is individualized; there isn’t one perfect rule.',
    human: 'Tyrese didn’t want to look weak by taking water breaks. Teams that make water breaks a rule protect everyone.',
    closing: 'Physics and physiology meet on every practice field.',
  },
  founder: 'Anchor case for Junior Unit 7 (Matter, Heat & the Body). Teaching point: heat transfer (evaporation, conduction), cold-water immersion. Build the instant cold pack lab.',
});
