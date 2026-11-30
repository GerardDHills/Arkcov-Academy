import { makeCase } from './kit';

// Nutrition cases: too little and too much. Values are illustrative teaching values.

const HM = 'Hormones & Metabolism';

export const KWASHIORKOR = makeCase({
  code: 'CASE-350', slug: 'kwashiorkor', room: 'childrens-clinic',
  title: 'Swollen but Starving', summary: 'Three-year-old Baraka arrived recently with his family after months in a refugee camp. His legs and face are puffy, his hair is thin and reddish, and his skin is peeling. He looks round, but he is badly undernourished.',
  specialty: 'General Pediatrics and Global Health', system: HM, minutes: [20, 25],
  patient: { name: 'Baraka Mwangi', age: 3, concern: 'Swelling, peeling skin and tiredness', interests: ['Toy cars', 'Singing'] },
  art: 'a 3-year-old East African boy sitting quietly on his mother’s lap in a pediatric clinic, puffy feet and face, thin light-colored hair, patchy peeling skin on his legs, an interpreter and pediatrician speaking kindly with the family, a measuring tape for arm circumference',
  opening: {
    scene: 'Baraka’s family arrived two weeks ago after a long time in a refugee camp. He has been apathetic and irritable. His feet, legs and face are swollen, his hair has turned thin and reddish, and patches of skin are peeling.',
    dialogue: 'He used to run and laugh. Now he barely plays.',
    narrator: 'Swelling can hide severe malnutrition. Feeding must restart carefully, because the starved body can be harmed by too much too fast.',
    narratorRole: 'Global health pediatrician',
    speaker: 'Baraka’s mother (through an interpreter)',
  },
  history: {
    min: 3, speaker: 'Baraka’s mother (through an interpreter)',
    q: [
      ['What did he eat in the camp?', 'Mostly maize porridge.', 'Low protein, low micronutrients.'],
      ['When did the swelling start?', 'About two months ago.', 'Edematous malnutrition.'],
      ['Any diarrhea or infections?', 'Diarrhea often.', 'Infection and malnutrition cycle.'],
      ['Is he eating now?', 'Very little.', 'Poor appetite is a danger sign.'],
      ['Has he had vaccines?', 'Some in the camp.', 'Catch-up.'],
    ],
  },
  exam: {
    text: 'The pediatrician examines Baraka.',
    f: [['Edema', 'Pitting in feet, legs and face', 'abnormal'], ['Hair', 'Thin, sparse, reddish', 'abnormal'], ['Skin', 'Flaky “peeling paint” patches', 'abnormal'], ['Liver', 'Enlarged', 'abnormal'], ['Mid-upper arm', 'Thin under the swelling', 'abnormal'], ['Temperature', '35.8 °C', 'low']],
    junior: ['Why does Baraka look puffy even though he is starving?', [
      ['Without enough protein in his blood, fluid leaks into his tissues', 'Right.', true],
      ['He’s eating too much', 'He’s undernourished.'],
      ['He has an allergy', 'No.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Severe acute malnutrition with edema (kwashiorkor): bilateral pitting edema, dermatosis, hair changes, hepatomegaly, hypothermia; high risk of hypoglycemia, infection and refeeding syndrome', 'Correct.', true],
      ['Nephrotic syndrome', 'Check urine, but skin, hair and history point to malnutrition.'],
      ['Marasmus', 'Severe wasting without edema.'],
    ]],
  },
  model: {
    junior: {
      layers: [['protein', 'Blood proteins keep fluid inside vessels', 'Albumin.'], ['low', 'Too little protein and nutrients lowers them', 'Malnutrition.'], ['leak', 'Fluid leaks into tissues', 'Swelling.'], ['fragile', 'The body is fragile and must restart slowly', 'Careful feeding.']],
      clues: [['puffy', 'Puffy legs and face', 'leak', 'Edema.'], ['hair', 'Reddish thin hair', 'low', 'Nutrient lack.'], ['skin', 'Peeling skin', 'low', 'Nutrient lack.'], ['diet', 'Mostly porridge', 'low', 'Low protein.'], ['cold', 'Low temperature', 'fragile', 'Danger sign.']],
      wrap: 'Baraka didn’t get enough protein and nutrients, so his blood proteins fell and fluid leaked into his tissues, making him puffy. His body is fragile, so feeding has to restart slowly and carefully.',
    },
    senior: {
      layers: [['sam', 'Severe acute malnutrition with edema', 'Kwashiorkor.'], ['mech', 'Mechanisms', 'Low albumin, oxidative stress, gut microbiome changes.'], ['who', 'WHO stabilization steps', 'Hypoglycemia, hypothermia, dehydration, electrolytes, infection, micronutrients.'], ['refeed', 'Refeeding risk', 'Phosphate, potassium, magnesium.']],
      clues: [['alb', 'Albumin 1.8', 'mech', 'Low.'], ['glu', 'Glucose 3.0', 'who', 'Treat hypoglycemia.'], ['temp', 'Hypothermia', 'who', 'Warm.'], ['phos', 'Low phosphate', 'refeed', 'Monitor.'], ['infx', 'Likely hidden infection', 'who', 'Antibiotics for all SAM.']],
      wrap: 'Your model predicts recovery with WHO-guided stabilization (warmth, glucose, cautious fluids, broad antibiotics, micronutrients, starter therapeutic milk), then gradual rehabilitation feeds, with slow loss of edema.',
    },
  },
  ddx: {
    junior: { options: [
      ['kwash', 'Severe malnutrition with swelling', 'leading', 'Swelling, hair and skin changes, poor diet.'],
      ['kidney', 'Kidney protein leak', 'possible', 'Check urine.'],
      ['heart', 'Heart failure', 'unlikely', 'No heart signs.'],
    ] },
    senior: { options: [
      ['kw', 'Kwashiorkor (edematous SAM)', 'leading', 'Classic.'],
      ['neph', 'Nephrotic syndrome', 'possible', 'Urine protein.'],
      ['ple', 'Protein-losing enteropathy', 'possible', 'Chronic diarrhea.'],
      ['liver', 'Liver disease', 'possible', 'LFTs.'],
      ['tb', 'Tuberculosis or HIV', 'cantmiss', 'Screen in refugee child.'],
    ] },
  },
  labs: { r: [
    ['Albumin', '1.8', 'g/dL', '3.5–5.0', 'low'],
    ['Glucose', '3.0', 'mmol/L', '3.9–5.5', 'low'],
    ['Phosphate', 'Low-normal', '', 'normal', 'note'],
    ['Urine protein', 'Negative', '', 'negative', 'normal'],
    ['Hemoglobin', '8.5', 'g/dL', '11–14', 'low'],
    ['HIV and TB screen', 'Negative', '', 'negative', 'normal'],
  ] },
  decision: {
    junior: ['What helps Baraka recover?', [
      ['Keeping him warm, treating low sugar and infections, and restarting special milk slowly', 'Exactly.', true],
      ['Feed him as much as possible right away', 'Too fast can harm him.'],
      ['Water pills for the swelling', 'Dangerous.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Admit; follow WHO steps: treat hypoglycemia and hypothermia, avoid IV fluids unless shock, broad-spectrum antibiotics, micronutrients (vitamin A, zinc, folate; iron later), starter therapeutic milk (F-75) then catch-up (F-100 or RUTF), monitor electrolytes for refeeding syndrome, screen for TB and HIV, social and refugee services, catch-up vaccines', 'Correct.', true],
      ['Diuretics', 'Harmful.'],
      ['Albumin infusion', 'Not recommended.'],
    ]],
    wrap: 'Baraka’s swelling fades over two weeks. His smile and appetite come back. His family connects with a refugee resettlement program and community food support.',
  },
  debrief: {
    science: 'When diets lack protein and micronutrients, blood protein levels fall and fluid leaks out of vessels. Infections and gut changes add to the damage. The starved body adapts in ways that make fast refeeding dangerous.',
    pearl: 'Edema in a malnourished child is severe acute malnutrition. Follow stepwise WHO care: warmth, glucose, antibiotics, cautious feeding.',
    uncertainty: 'Why some children develop edema and others pure wasting isn’t fully understood.',
    human: 'Baraka’s mother had carried him through so much. The team honored her strength.',
    closing: 'Food security is health security.',
  },
  founder: 'Teaching point: proteins and osmotic pressure (Junior Unit 2 food energy; Senior Unit 6 public health; Junior Unit 10 earth health). Pairs with the scurvy and rickets cases for a nutrition conference.',
});

export const OBESITY = makeCase({
  code: 'CASE-351', slug: 'obesity', room: 'childrens-clinic',
  title: 'Dark Skin on the Neck', summary: 'Twelve-year-old Devontae came for a sports physical. His BMI is high, and he has velvety dark skin on his neck. His blood test shows prediabetes. His family wants a plan that works for them.',
  specialty: 'General Pediatrics and Pediatric Weight Management', system: HM, minutes: [15, 20],
  patient: { name: 'Devontae Brooks', age: 12, concern: 'Sports physical; high blood sugar on screening', interests: ['Football', 'Drawing comics'] },
  art: 'a 12-year-old Black boy in a pediatric clinic wearing a football jersey, sitting with his grandmother, a pediatrician sitting with them showing a family-friendly plate and activity chart, a respectful, encouraging mood',
  opening: {
    scene: 'Devontae wants to play football this fall. At his sports physical, his BMI is above the 95th percentile and he has velvety dark skin on the back of his neck. His A1c is in the prediabetes range. His grandmother has type 2 diabetes.',
    dialogue: 'I just want to play and not get diabetes like Grandma.',
    narrator: 'Obesity is a chronic disease shaped by genes, environment and stress, not willpower. The goal is health, and families lead the plan.',
    narratorRole: 'Pediatrician',
    speaker: 'Devontae',
  },
  history: {
    min: 3, speaker: 'Devontae and his grandmother',
    q: [
      ['What does a typical day of eating and drinking look like?', 'Sports drinks and soda most days; fast food a few times a week.', 'Sugary drinks.'],
      ['How much screen time and activity?', 'Lots of gaming; not much outside play.', 'Activity.'],
      ['How is his sleep?', 'He snores loudly.', 'Sleep apnea screen.'],
      ['Any teasing or low mood?', 'Some kids tease him.', 'Bullying and mental health.'],
      ['What would your family like to work on?', 'Drinks first, and more activity together.', 'Family-led goals.'],
    ],
  },
  exam: {
    text: 'The pediatrician examines Devontae with respect and privacy.',
    f: [['BMI', 'Above the 95th percentile (class 1)', 'abnormal'], ['Neck and armpits', 'Velvety dark skin (acanthosis nigricans)', 'abnormal'], ['Blood pressure', 'Elevated for age and height', 'abnormal'], ['Tonsils', 'Large', 'note'], ['Knees and hips', 'Normal range of motion', 'normal']],
    junior: ['What does the dark, velvety skin on his neck tell the doctor?', [
      ['His body has to make extra insulin because cells aren’t listening to it well', 'Right.', true],
      ['He isn’t washing', 'It’s not dirt; it doesn’t wash off.'],
      ['It’s a sunburn', 'No.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Obesity with insulin resistance (acanthosis), prediabetes, elevated blood pressure and possible obstructive sleep apnea; screen for fatty liver and lipids', 'Correct.', true],
      ['Type 1 diabetes', 'No weight loss or ketones; A1c in prediabetes range.'],
      ['Cushing syndrome', 'Growth would slow; no striae or moon face.'],
    ]],
  },
  model: {
    junior: {
      layers: [['energy', 'Energy in and energy used are out of balance', 'Many causes.'], ['resist', 'Cells stop listening to insulin well', 'Insulin resistance.'], ['extra', 'The pancreas makes extra insulin', 'Darkens skin.'], ['tired', 'Over time, the pancreas can tire out', 'Diabetes.']],
      clues: [['dark', 'Dark velvety neck', 'extra', 'High insulin.'], ['a1c', 'Prediabetes A1c', 'tired', 'Early warning.'], ['soda', 'Sugary drinks', 'energy', 'Big contributor.'], ['snore', 'Snoring', 'energy', 'Sleep affects hunger hormones.'], ['grandma', 'Grandma’s diabetes', 'tired', 'Family risk.']],
      wrap: 'Devontae’s energy balance is off, and his cells don’t listen well to insulin. His pancreas makes extra insulin, darkening his skin. Over time, it could tire out and cause diabetes, but changes now can turn this around.',
    },
    senior: {
      layers: [['multi', 'Multifactorial chronic disease', 'Genes, environment, sleep, stress, social factors.'], ['ir', 'Insulin resistance', 'Hyperinsulinemia, acanthosis.'], ['comorb', 'Comorbidities', 'Prediabetes, hypertension, MASLD, OSA, mental health.'], ['tx', 'Treatment', 'Intensive family-based lifestyle treatment; medication or surgery for some.']],
      clues: [['a1c', 'A1c 6.0%', 'comorb', 'Prediabetes.'], ['alt', 'ALT mildly elevated', 'comorb', 'Fatty liver.'], ['bp', 'Elevated BP', 'comorb', 'Monitor.'], ['ac', 'Acanthosis', 'ir', 'Sign.'], ['snore', 'Snoring with big tonsils', 'comorb', 'Sleep study.']],
      wrap: 'Your model predicts improved insulin sensitivity and A1c with family-based intensive health behavior treatment, sugary drink elimination, activity and sleep treatment, with medication considered if needed and ongoing support for bullying.',
    },
  },
  ddx: {
    junior: { options: [
      ['ir', 'Obesity with insulin resistance and prediabetes', 'leading', 'Dark neck skin, high A1c.'],
      ['t1d', 'Type 1 diabetes', 'unlikely', 'No weight loss or thirst.'],
      ['thyroid', 'Slow thyroid', 'possible', 'Check if growth slows.'],
    ] },
    senior: { options: [
      ['obesity', 'Obesity with insulin resistance, prediabetes', 'leading', 'Classic.'],
      ['t2d', 'Type 2 diabetes', 'possible', 'A1c below threshold now.'],
      ['hypothy', 'Hypothyroidism', 'possible', 'TSH.'],
      ['genetic', 'Monogenic obesity (MC4R)', 'possible', 'Early severe onset.'],
      ['cushing', 'Cushing syndrome', 'unlikely', 'Normal growth.'],
    ] },
  },
  labs: { r: [
    ['HbA1c', '6.0', '%', '<5.7', 'high'],
    ['Fasting glucose', '108', 'mg/dL', '70–99', 'high'],
    ['ALT', '48', 'U/L', '<26 (boys)', 'high'],
    ['Lipids', 'Triglycerides high, HDL low', '', '—', 'abnormal'],
    ['TSH', 'Normal', '', 'normal', 'normal'],
  ] },
  decision: {
    junior: ['What helps Devontae?', [
      ['A family plan: swap sugary drinks for water, move together, get good sleep, and regular checkups with a supportive team', 'Exactly.', true],
      ['Skip meals', 'Unhealthy and unsafe.'],
      ['Stop sports', 'Activity helps.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Person-first, nonjudgmental counseling, intensive family-based health behavior treatment (sugary drink elimination, activity he enjoys, sleep), sleep study for snoring, recheck A1c, BP, ALT and lipids, consider medication (such as metformin or a GLP-1 receptor agonist) per guidelines, address bullying and mental health, clear him for football with safety guidance', 'Correct.', true],
      ['Restrictive crash diet', 'Unsafe and not effective.'],
      ['Wait until diabetes develops', 'Act now.'],
    ]],
    wrap: 'Devontae and his grandmother swap soda for water and walk together after dinner. He plays football, gets his tonsils checked, and six months later his A1c is back to normal.',
  },
  debrief: {
    science: 'When cells resist insulin, the pancreas makes more of it. High insulin causes skin darkening and pushes the liver to store fat. If the pancreas can’t keep up, blood sugar rises toward diabetes.',
    pearl: 'Acanthosis nigricans signals insulin resistance. Screen for prediabetes, fatty liver, high blood pressure and sleep apnea. Use respectful, person-first language and family-led goals.',
    uncertainty: 'Long-term use of newer weight medications in adolescents is still being studied.',
    human: 'Devontae was tired of being teased. His team focused on what he could do, not on blame.',
    closing: 'Health, not shame, is the goal.',
  },
  founder: 'Teaching point: insulin and energy balance (Junior Unit 2 food energy, Senior Unit 4 metabolism). Language kept person-first and weight-neutral in tone; no calorie or weight targets. Pairs with Yesenia (gestational diabetes).',
});
