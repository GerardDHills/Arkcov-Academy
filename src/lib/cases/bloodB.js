import { makeCase } from './kit';

// Blood cases, part B: bleeding and nutritional anemias. Values are illustrative teaching values.

const BC = 'Blood & Cancer';

export const HEMOPHILIA = makeCase({
  code: 'CASE-158', slug: 'hemophilia', room: 'blood-cancer-center', emergency: true,
  title: 'The Swollen Knee', summary: 'Cruz, 2, bumped his knee on a toy and it swelled up hot and tight. His bruises have always been big. One missing clotting factor explains it.',
  specialty: 'Pediatric Hematology', system: BC, minutes: [20, 30],
  patient: { name: 'Cruz Alvarado', age: 2, concern: 'Swollen, painful knee after a small bump', interests: ['Toy trucks', 'Bath time'] },
  art: 'a 2-year-old Latino boy with a swollen right knee sitting on his mother’s lap in a blood and cancer center, a few large bruises on his shins, a nurse preparing an IV infusion, toy trucks on the bed',
  opening: {
    scene: 'Cruz started walking at 13 months and has had big bruises on his legs and chest ever since. Yesterday he fell onto a plastic truck. Today his right knee is swollen, warm and he won’t straighten it or walk.',
    dialogue: 'He just bumped it. Why is it so big?',
    narrator: 'Bleeding into a joint after a small bump is a hallmark of a clotting factor problem.',
    narratorRole: 'Pediatric hematologist',
    speaker: 'Cruz’s mother',
  },
  history: {
    min: 3, speaker: 'Cruz’s mother',
    q: [
      ['Did he bleed a lot at his circumcision?', 'Yes, they had to put pressure for a long time.', 'Bleeding with procedures is a clue.'],
      ['Do men in your family have bleeding problems?', 'My brother bleeds easily and gets shots for it.', 'X-linked: passes through mothers to sons.'],
      ['When did the bruising start?', 'When he started walking.', 'Bruises appear as children become mobile.'],
      ['Any nosebleeds or blood in urine?', 'No.', 'Mucosal bleeding is more typical of platelet or von Willebrand problems.'],
      ['Has anyone hurt him?', 'No, he’s always with me or my mom.', 'Always ask; but the family history points elsewhere.'],
    ],
  },
  exam: {
    text: 'The hematologist examines Cruz.',
    f: [['Right knee', 'Swollen, warm, held bent', 'abnormal'], ['Bruises', 'Several large, raised bruises on shins and chest', 'abnormal'], ['Small pinpoint spots (petechiae)', 'None', 'normal'], ['Nose and gums', 'No bleeding', 'normal']],
    junior: ['What is most likely inside his knee?', [
      ['Blood, because his blood doesn’t clot well', 'Right. A joint bleed (hemarthrosis).', true],
      ['Pus from an infection', 'Possible in general, but the bleeding history points to blood.'],
      ['A broken bone', 'Small bump; no deformity.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Hemarthrosis with deep-tissue bleeding pattern in a boy with a maternal uncle on factor: likely hemophilia', 'Correct. Joint and muscle bleeds suggest a factor deficiency.', true],
      ['Immune thrombocytopenia', 'Causes petechiae and mucosal bleeding, not joint bleeds.'],
      ['Septic arthritis', 'Always consider, but don’t tap a joint before factor is given in suspected hemophilia.'],
    ]],
  },
  model: {
    junior: {
      layers: [['gene', 'A gene on the X chromosome makes factor VIII', 'Boys have one X.'], ['missing', 'Cruz makes very little factor VIII', 'A key clotting helper.'], ['clot', 'His clots are weak and fall apart', 'Platelets plug, but no strong net forms.'], ['bleed', 'Bleeding goes deep into joints and muscles', 'Swollen knee.']],
      clues: [['uncle', 'Uncle gets shots for bleeding', 'gene', 'Passed through mom.'], ['factor', 'Low factor VIII', 'missing', 'The missing helper.'], ['ptt', 'Slow clotting test (PTT)', 'clot', 'Weak net.'], ['knee', 'Swollen knee', 'bleed', 'Joint bleed.'], ['bruise', 'Big raised bruises', 'bleed', 'Deep bleeding.']],
      wrap: 'Cruz inherited a changed factor VIII gene on his X chromosome from his mom. Without enough factor VIII, his clots fall apart, so small bumps cause deep bleeds into joints and muscles.',
    },
    senior: {
      layers: [['f8', 'F8 mutation, X-linked recessive', 'Hemophilia A; about a third arise new.'], ['tenase', 'Impaired intrinsic tenase complex', 'Less thrombin burst on platelet surface.'], ['fibrin', 'Unstable fibrin clot', 'Primary hemostasis intact.'], ['joint', 'Hemarthrosis and synovitis', 'Target joints; iron drives arthropathy.']],
      clues: [['fh', 'Affected maternal uncle', 'f8', 'Carrier mother.'], ['aptt', 'Prolonged aPTT, normal PT', 'tenase', 'Intrinsic pathway.'], ['mix', 'aPTT corrects on mixing', 'tenase', 'Deficiency, not inhibitor.'], ['level', 'Factor VIII under 1%', 'f8', 'Severe.'], ['plt', 'Normal platelets', 'fibrin', 'Primary hemostasis fine.']],
      wrap: 'Your model predicts that replacing factor VIII to about 80 to 100% now, then starting prophylaxis, will stop this bleed and prevent joint damage.',
    },
  },
  ddx: {
    junior: { options: [
      ['hemo', 'Missing clotting factor (hemophilia)', 'leading', 'Joint bleed, uncle with the same.'],
      ['vwd', 'Von Willebrand disease', 'possible', 'Usually nose and gum bleeding.'],
      ['itp', 'Low platelets (ITP)', 'possible', 'Would show tiny red spots.'],
      ['abuse', 'Injury from someone hurting him', 'cantmiss', 'Always consider with bruising in toddlers.'],
    ] },
    senior: { options: [
      ['ha', 'Severe hemophilia A', 'leading', 'Classic.'],
      ['hb', 'Hemophilia B', 'possible', 'Same picture; factor IX assay distinguishes.'],
      ['vwd3', 'Type 3 von Willebrand disease', 'possible', 'Very low VWF also lowers factor VIII.'],
      ['nat', 'Non-accidental trauma', 'cantmiss', 'Evaluate if labs are normal.'],
      ['sa', 'Septic arthritis', 'possible', 'Fever, raised CRP.'],
    ] },
  },
  labs: { r: [
    ['Platelets', '310', '× 10³/µL', '150–450', 'normal'],
    ['PT', '12', 's', '11–14', 'normal'],
    ['aPTT', '78', 's', '25–38', 'high'],
    ['Mixing study', 'aPTT corrects', '', '—', 'note'],
    ['Factor VIII activity', '<1', '%', '50–150', 'low'],
    ['Factor IX activity', '92', '%', '50–150', 'normal'],
    ['VWF antigen', '105', '%', '50–150', 'normal'],
  ] },
  decision: {
    junior: ['What does Cruz need first?', [
      ['Factor VIII medicine right away, then regular preventive treatment', 'Exactly. Treat the bleed fast to protect the joint.', true],
      ['Drain the knee with a needle first', 'Not before factor; it could cause more bleeding.'],
      ['Ice and wait', 'He needs factor.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Factor VIII concentrate to 80 to 100% now, rest and physical therapy after, then prophylaxis (factor VIII or emicizumab), carrier testing for mom, avoid NSAIDs and IM injections', 'Correct.', true],
      ['Platelet transfusion', 'Platelets are normal.'],
      ['Aspirin for pain', 'Worsens bleeding.'],
    ]],
    wrap: 'Cruz gets factor VIII and his knee settles over days. He starts weekly preventive injections and is back to chasing trucks.',
  },
  debrief: {
    science: 'Clotting has two steps. Platelets form a quick plug, then clotting factors build a strong fibrin net. Factor VIII is needed for that net. Without it, the plug forms but falls apart, so bleeding restarts deep in joints and muscles.',
    pearl: 'Platelet problems cause skin and mucosal bleeding (petechiae, nosebleeds). Factor problems cause deep bleeding (joints, muscles). Long aPTT with normal PT points to factors VIII, IX, XI or XII.',
    uncertainty: 'Gene therapy for hemophilia is now approved for adults; its long-term durability in children is still being studied.',
    human: 'Cruz’s mom felt guilty for “passing it on.” The team explained that carriers can’t control what they inherit.',
    closing: 'Where something bleeds tells you which part of clotting is broken.',
  },
  founder: 'Teaching point: primary vs secondary hemostasis, X-linked inheritance, mixing studies. Atlas: platelet-type vs factor-type bleeding table. Future SVG: coagulation cascade (original drawing).',
});

export const VWD = makeCase({
  code: 'CASE-159', slug: 'vwd', room: 'blood-cancer-center',
  title: 'Periods That Won’t Stop', summary: 'Tamsin, 14, soaks through pads every hour and has had nosebleeds all her life. Her mom thought heavy periods were normal. They aren’t.',
  specialty: 'Pediatric Hematology', system: BC, minutes: [15, 25],
  patient: { name: 'Tamsin Reilly', age: 14, concern: 'Very heavy periods and frequent nosebleeds', interests: ['Swimming', 'Sketching'] },
  art: 'a 14-year-old white girl with red hair sitting in a blood and cancer center exam room with her mother, looking tired and a little pale, a hematologist kindly explaining with a simple diagram of platelets and a sticky protein',
  opening: {
    scene: 'Tamsin’s periods last 9 days and she changes a soaked pad every hour on heavy days. She’s had nosebleeds lasting over 20 minutes since childhood. Her mom also had heavy periods and bled a lot after a tooth extraction.',
    dialogue: 'I miss swim practice every month. Mom said it’s just how our family is.',
    narrator: 'The most common inherited bleeding disorder often hides behind “heavy periods run in the family.”',
    narratorRole: 'Pediatric hematologist',
  },
  history: {
    min: 3,
    q: [
      ['How often do you change pads on heavy days?', 'Every hour, sometimes I leak through.', 'Over 80 mL per cycle is heavy menstrual bleeding.'],
      ['How long do your nosebleeds last?', 'Sometimes half an hour.', 'Over 10 minutes is significant.'],
      ['Did you bleed a lot after any procedure?', 'After my wisdom tooth… no, my baby tooth came out and bled all night.', 'Procedural bleeding.'],
      ['Does anyone in the family bleed easily?', 'Mom does.', 'Often autosomal dominant.'],
      ['Are you tired or dizzy?', 'Always tired.', 'Iron deficiency from blood loss.'],
    ],
  },
  exam: {
    text: 'The hematologist examines Tamsin.',
    f: [['Color', 'Pale', 'abnormal'], ['Heart rate', '102', 'high'], ['Bruises', 'A few small bruises on arms', 'note'], ['Joints', 'Normal', 'normal']],
    junior: ['What kind of bleeding pattern does Tamsin have?', [
      ['Bleeding from surfaces like the nose and uterus, which points to a problem with the first sticky plug', 'Right. This is “mucosal” bleeding.', true],
      ['Deep joint bleeding', 'Her joints are normal.'],
      ['Normal bleeding', 'Hour-long soaking isn’t normal.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Mucocutaneous bleeding with heavy menstrual bleeding and family history: likely type 1 von Willebrand disease, plus iron deficiency anemia', 'Correct.', true],
      ['Hemophilia A', 'Possible in carrier females, but pattern is mucosal.'],
      ['Anovulatory cycles alone', 'Common, but the nosebleeds and family history point to a bleeding disorder.'],
    ]],
  },
  model: {
    junior: {
      layers: [['vwf', 'Von Willebrand factor is a sticky glue', 'It helps platelets grab the wound.'], ['low', 'Tamsin has less of it', 'Inherited from her mom.'], ['plug', 'Platelet plugs form slowly', 'Surface bleeding lasts longer.'], ['iron', 'Lost blood means lost iron', 'Tired and pale.']],
      clues: [['mom', 'Mom bleeds too', 'low', 'Inherited.'], ['nose', 'Long nosebleeds', 'plug', 'Weak plug.'], ['period', 'Heavy periods', 'plug', 'Surface bleeding.'], ['test', 'Low VWF level', 'vwf', 'The glue is low.'], ['ferritin', 'Low ferritin', 'iron', 'Iron lost.']],
      wrap: 'Tamsin inherited low levels of von Willebrand factor, the glue that helps platelets stick. Her surface bleeding lasts too long, and the blood lost each month drained her iron.',
    },
    senior: {
      layers: [['type1', 'Partial quantitative VWF deficiency', 'Type 1; autosomal dominant.'], ['adhesion', 'Impaired platelet adhesion to collagen', 'Via GPIb.'], ['carrier', 'VWF carries and protects factor VIII', 'Factor VIII mildly low.'], ['ida', 'Iron deficiency from chronic loss', 'Microcytic anemia.']],
      clues: [['ag', 'VWF antigen 32%', 'type1', 'Quantitative.'], ['act', 'Activity to antigen ratio about 1', 'type1', 'Not type 2.'], ['f8', 'Factor VIII 45%', 'carrier', 'Reduced carrier.'], ['bat', 'High bleeding assessment score', 'adhesion', 'Clinical severity.'], ['iron', 'Ferritin 4', 'ida', 'Depleted stores.']],
      wrap: 'Your model predicts response to desmopressin (DDAVP), improvement with tranexamic acid and hormonal therapy, and recovery after iron repletion.',
    },
  },
  ddx: {
    junior: { options: [
      ['vwd', 'Low sticky glue (von Willebrand disease)', 'leading', 'Nosebleeds, heavy periods, mom has the same.'],
      ['itp', 'Low platelets', 'possible', 'Platelet count rules in or out.'],
      ['hormone', 'Hormone-related heavy periods', 'possible', 'Common in teens, but doesn’t explain nosebleeds.'],
    ] },
    senior: { options: [
      ['vwd1', 'Type 1 von Willebrand disease', 'leading', 'Fits.'],
      ['vwd2', 'Type 2 von Willebrand disease', 'possible', 'Activity/antigen ratio under 0.7.'],
      ['pfd', 'Platelet function disorder', 'possible', 'Test if VWD studies normal.'],
      ['carrier', 'Hemophilia carrier', 'possible', 'Low factor VIII.'],
      ['aub', 'Anovulatory uterine bleeding', 'possible', 'Coexists often.'],
    ] },
  },
  labs: { r: [
    ['Hemoglobin', '8.9', 'g/dL', '12–16', 'low'],
    ['MCV', '68', 'fL', '78–95', 'low'],
    ['Ferritin', '4', 'ng/mL', '15–150', 'low'],
    ['Platelets', '268', '× 10³/µL', '150–450', 'normal'],
    ['VWF antigen', '32', '%', '50–150', 'low'],
    ['VWF activity', '30', '%', '50–150', 'low'],
    ['Factor VIII', '45', '%', '50–150', 'low'],
  ] },
  decision: {
    junior: ['What helps Tamsin?', [
      ['Medicine to boost her glue or hold clots together during periods, plus iron to rebuild her blood', 'Exactly. She can be back in the pool.', true],
      ['Nothing, it’s just her family', 'Heavy bleeding is treatable.'],
      ['Aspirin for cramps', 'Aspirin worsens platelet bleeding.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['DDAVP trial, tranexamic acid during menses, hormonal therapy with gynecology, IV or oral iron, avoid NSAIDs, test mother and siblings', 'Correct.', true],
      ['Hysterectomy', 'Never first-line, especially for a teen.'],
      ['Platelet transfusion', 'Platelets are normal.'],
    ]],
    wrap: 'Tamsin starts tranexamic acid and a hormonal option, gets IV iron, and her energy returns within weeks. Her mom gets tested too.',
  },
  debrief: {
    science: 'Von Willebrand factor is a long sticky protein that tethers platelets to an injured vessel wall and protects factor VIII. Low levels cause slow, oozing bleeding from surfaces like the nose, gums and uterus.',
    pearl: 'Heavy periods from the first period, with nosebleeds or bleeding after procedures: screen for von Willebrand disease. Blood type O lowers VWF levels too.',
    uncertainty: 'VWF levels rise with stress, pregnancy and inflammation, so one normal result doesn’t rule it out.',
    human: 'Tamsin and her mom both lived with symptoms for years because heavy periods were treated as normal.',
    closing: '“It runs in the family” can be a diagnosis waiting to happen.',
  },
  founder: 'Teaching point: primary hemostasis, VWD types, menstrual health equity. Pairs with Cruz (hemophilia) for a bleeding-pattern conference.',
});

export const IRON_DEF = makeCase({
  code: 'CASE-160', slug: 'iron-def', room: 'childrens-clinic',
  title: 'The Milk Toddler', summary: 'Kaito, 18 months, drinks almost 6 cups of cow’s milk a day and eats very little. He’s pale, irritable and loves chewing ice.',
  specialty: 'General Pediatrics', system: BC, minutes: [15, 20],
  patient: { name: 'Kaito Mori', age: '18 months', concern: 'Pale, cranky and a picky eater', interests: ['Sippy cups', 'Building blocks'] },
  art: 'an 18-month-old Japanese American toddler, pale, holding a large sippy cup of milk in a cheerful children’s clinic, a pediatrician kneeling to examine him while his father watches',
  opening: {
    scene: 'Kaito still carries a sippy cup of cow’s milk all day, about 48 ounces. He barely eats meals. His dad noticed he seems pale, cranky and chews ice cubes from the freezer.',
    dialogue: 'He loves milk. Isn’t milk healthy?',
    narrator: 'Too much cow’s milk is the most common reason toddlers run out of iron.',
    narratorRole: 'Pediatrician',
    speaker: 'Kaito’s father',
  },
  history: {
    min: 3, speaker: 'Kaito’s father',
    q: [
      ['How much milk does he drink a day?', 'About six cups, maybe more.', 'More than 24 ounces a day crowds out iron-rich food.'],
      ['What does he eat?', 'A few crackers, sometimes rice.', 'Little iron.'],
      ['Does he chew ice or eat dirt?', 'He loves ice.', 'Pica is a classic sign of iron deficiency.'],
      ['Any dark or bloody stools?', 'Not that I’ve seen.', 'Cow’s milk can cause small hidden bleeding in the gut.'],
      ['Is he meeting milestones?', 'He has about 5 words.', 'Iron deficiency can affect development.'],
      ['Do you live in an older home?', 'Built in 1960.', 'Lead can also cause anemia; screen.'],
    ],
  },
  exam: {
    text: 'The pediatrician examines Kaito.',
    f: [['Color', 'Pale palms and inner eyelids', 'abnormal'], ['Heart rate', '138', 'high'], ['Heart', 'Soft flow murmur', 'note'], ['Weight', 'Above 90th percentile', 'note'], ['Spleen', 'Not enlarged', 'normal']],
    junior: ['Why would a lot of milk cause low iron?', [
      ['Milk has little iron, fills him up so he eats less, and can make his gut bleed a tiny bit', 'Right. Three reasons in one cup.', true],
      ['Milk has too much iron', 'It has very little.'],
      ['Milk makes him grow too fast', 'Not the main problem.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Iron deficiency anemia from excess cow’s milk intake with pica', 'Correct.', true],
      ['Thalassemia trait', 'Possible, but the history and ferritin will distinguish.'],
      ['Leukemia', 'No other cell lines affected, no organomegaly.'],
    ]],
  },
  model: {
    junior: {
      layers: [['milk', 'Too much milk, not enough food', 'Milk is low in iron.'], ['stores', 'His iron stores run out', 'Ferritin drops.'], ['small', 'He makes small, pale red cells', 'Less hemoglobin.'], ['signs', 'Pale, cranky, chewing ice', 'What we see.']],
      clues: [['cups', 'Six cups of milk a day', 'milk', 'Crowds out food.'], ['ferritin', 'Low ferritin', 'stores', 'Empty tank.'], ['mcv', 'Small red cells', 'small', 'Not enough hemoglobin.'], ['ice', 'Chewing ice', 'signs', 'Pica.'], ['pale', 'Pale palms', 'signs', 'Anemia.']],
      wrap: 'Kaito fills up on milk, which has little iron, so he barely eats iron-rich foods. His iron stores ran out, and now his red cells are small and pale.',
    },
    senior: {
      layers: [['intake', 'Low dietary iron with excess milk', 'Calcium and casein inhibit absorption.'], ['loss', 'Occult GI blood loss', 'Cow’s milk colitis.'], ['deplete', 'Ferritin depletion then iron-restricted erythropoiesis', 'Stages.'], ['effects', 'Anemia and neurodevelopmental effects', 'Iron needed for myelination.']],
      clues: [['hx', 'Over 24 oz milk a day', 'intake', 'Key history.'], ['guaiac', 'Stool occult blood positive', 'loss', 'Hidden loss.'], ['ferr', 'Ferritin 3', 'deplete', 'Empty.'], ['rdw', 'High RDW', 'deplete', 'Mixed cell sizes.'], ['plt', 'Platelets 520', 'deplete', 'Reactive thrombocytosis.']],
      wrap: 'Your model predicts a reticulocyte rise within a week of iron and hemoglobin up about 1 g/dL within a month.',
    },
  },
  ddx: {
    junior: { options: [
      ['iron', 'Low iron from too much milk', 'leading', 'Six cups of milk, chewing ice.'],
      ['lead', 'Lead poisoning', 'possible', 'Old house; check lead level.'],
      ['thal', 'Thalassemia trait', 'possible', 'Also small cells.'],
    ] },
    senior: { options: [
      ['ida', 'Nutritional iron deficiency anemia', 'leading', 'Classic.'],
      ['lead', 'Lead toxicity', 'cantmiss', 'Coexists with iron deficiency.'],
      ['thal', 'Thalassemia trait', 'possible', 'Normal ferritin, high RBC count.'],
      ['acd', 'Anemia of inflammation', 'possible', 'Normal or high ferritin.'],
    ] },
  },
  labs: { r: [
    ['Hemoglobin', '7.6', 'g/dL', '10.5–13.5', 'low'],
    ['MCV', '59', 'fL', '70–86', 'low'],
    ['RDW', '19', '%', '11.5–14.5', 'high'],
    ['Ferritin', '3', 'ng/mL', '12–150', 'low'],
    ['Platelets', '520', '× 10³/µL', '150–450', 'high'],
    ['Blood lead level', '2', 'µg/dL', '<3.5', 'normal'],
    ['Stool occult blood', 'Positive', '', 'negative', 'abnormal'],
  ] },
  decision: {
    junior: ['What helps Kaito?', [
      ['Iron drops, less milk (2 cups a day), more iron-rich foods and no bottles or sippy cups of milk all day', 'Exactly. Food first, plus iron medicine.', true],
      ['More milk', 'That’s the problem.'],
      ['A blood transfusion', 'He’s stable; oral iron works.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Oral iron 3 mg/kg/day elemental once daily, limit milk to 16 to 24 oz, iron-rich diet, recheck in 4 weeks, developmental follow-up', 'Correct.', true],
      ['IV iron first-line', 'Reserved for intolerance or malabsorption.'],
      ['Iron with milk to improve taste', 'Milk blocks absorption.'],
    ]],
    wrap: 'Kaito drinks less milk and takes iron drops. A month later his hemoglobin is 10 and he’s eating more at meals.',
  },
  debrief: {
    science: 'Iron sits in the middle of hemoglobin and carries oxygen. When intake can’t meet growth, the body first uses up stores (ferritin), then makes smaller red cells with less hemoglobin.',
    pearl: 'Toddler with anemia: ask how much milk. Over 24 ounces a day is a red flag. Platelets are often high in iron deficiency.',
    uncertainty: 'Iron deficiency without anemia may still affect brain development; how best to screen for it is debated.',
    human: 'Kaito’s dad felt bad for giving “healthy” milk. The team praised his attentiveness and made a plan together.',
    closing: 'Even healthy foods can crowd out what a body needs.',
  },
  founder: 'Teaching point: iron metabolism, ferritin, stages of deficiency, AAP milk guidance. Atlas: microcytic anemia algorithm.',
});

export const B12 = makeCase({
  code: 'CASE-161', slug: 'b12', room: 'childrens-clinic',
  title: 'Tingling Toes and Big Red Cells', summary: 'Sixteen-year-old Paloma has been vegan for three years. Now she’s tired, her feet tingle and her red cells are huge.',
  specialty: 'Adolescent Medicine', system: BC, minutes: [15, 25],
  patient: { name: 'Paloma Reyes', age: 16, concern: 'Tired, tingling feet and trouble with balance', interests: ['Animal rights club', 'Yoga'] },
  art: 'a 16-year-old Latina teen sitting on an exam table in a children’s clinic rubbing her feet, looking tired, a doctor testing her vibration sense with a tuning fork, a reusable water bottle with plant stickers nearby',
  opening: {
    scene: 'Paloma switched to a strict vegan diet three years ago and takes no supplements. Over months she’s become tired, her toes tingle and she wobbles in yoga balance poses with her eyes closed.',
    dialogue: 'I eat super healthy. How can I be lacking anything?',
    narrator: 'One vitamin comes almost only from animal foods, and the body’s stores last years before running out.',
    narratorRole: 'Adolescent medicine physician',
  },
  history: {
    min: 3,
    q: [
      ['Do you eat any animal products?', 'None at all.', 'B12 is found mainly in animal foods.'],
      ['Do you take any supplements or fortified foods?', 'Not really.', 'Vegans need B12 supplements.'],
      ['Is your balance worse in the dark?', 'Yes, I wobble.', 'B12 affects position sense nerves in the spinal cord.'],
      ['Any mood or memory changes?', 'Hard to focus lately.', 'B12 affects the brain too.'],
      ['Any belly surgery or bowel disease?', 'No.', 'Absorption problems also cause B12 deficiency.'],
    ],
  },
  exam: {
    text: 'The physician examines Paloma.',
    f: [['Color', 'Pale, slightly yellow eyes', 'abnormal'], ['Tongue', 'Smooth, red and sore', 'abnormal'], ['Vibration sense at toes', 'Reduced', 'abnormal'], ['Romberg test', 'Sways with eyes closed', 'abnormal'], ['Strength', 'Normal', 'normal']],
    junior: ['Why does Paloma sway when she closes her eyes?', [
      ['The nerves that tell her brain where her feet are aren’t working well', 'Right. With eyes closed, she loses her backup.', true],
      ['She’s dizzy from dehydration', 'Not the main pattern.'],
      ['She’s not concentrating', 'This is a real nerve sign.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Megaloblastic anemia with subacute combined degeneration from dietary B12 deficiency', 'Correct. Dorsal columns affected.', true],
      ['Folate deficiency', 'Causes the same anemia but not the nerve damage.'],
      ['Multiple sclerosis', 'Anemia and glossitis point to B12.'],
    ]],
  },
  model: {
    junior: {
      layers: [['diet', 'No B12 in her diet for years', 'Stores finally ran out.'], ['dna', 'Cells need B12 to copy DNA', 'Red cells can’t divide normally.'], ['big', 'Red cells grow big but few', 'Megaloblastic anemia.'], ['nerves', 'Nerves need B12 to keep their coating', 'Tingling and balance problems.']],
      clues: [['vegan', 'Strict vegan, no supplements', 'diet', 'Not enough B12.'], ['mcv', 'Very big red cells', 'big', 'Can’t divide.'], ['smear', 'Neutrophils with too many lobes', 'dna', 'DNA problem.'], ['tingle', 'Tingling toes', 'nerves', 'Nerve damage.'], ['romberg', 'Sways with eyes closed', 'nerves', 'Position sense.']],
      wrap: 'Paloma’s B12 stores ran out after years without it. Without B12, her blood cells can’t copy DNA properly and grow big and few, and her nerves lose their protective coating.',
    },
    senior: {
      layers: [['intake', 'Dietary B12 deficiency', 'Stores last 3 to 5 years.'], ['synth', 'Impaired thymidine synthesis', 'Nuclear-cytoplasmic asynchrony.'], ['mma', 'Methylmalonyl-CoA accumulates', 'Raises MMA; affects myelin.'], ['scd', 'Subacute combined degeneration', 'Dorsal columns and corticospinal tracts.']],
      clues: [['mcv', 'MCV 118', 'synth', 'Macrocytosis.'], ['hyperseg', 'Hypersegmented neutrophils', 'synth', 'Megaloblastic.'], ['ldh', 'High LDH, mild bilirubin rise', 'synth', 'Ineffective erythropoiesis.'], ['mmalab', 'High MMA and homocysteine', 'mma', 'Confirms B12 over folate.'], ['vib', 'Lost vibration sense', 'scd', 'Dorsal column.']],
      wrap: 'Your model predicts a brisk reticulocyte response to B12 within a week; nerve recovery is slower and may be incomplete, which is why early treatment matters.',
    },
  },
  ddx: {
    junior: { options: [
      ['b12', 'Low vitamin B12', 'leading', 'Vegan without supplements, big cells, tingling.'],
      ['folate', 'Low folate', 'possible', 'Big cells but no nerve problems.'],
      ['thyroid', 'Low thyroid', 'possible', 'Can cause big cells and tiredness.'],
    ] },
    senior: { options: [
      ['b12', 'Dietary B12 deficiency', 'leading', 'Classic.'],
      ['pa', 'Pernicious anemia', 'possible', 'Check intrinsic factor antibodies.'],
      ['fol', 'Folate deficiency', 'possible', 'Normal MMA.'],
      ['mds', 'Myelodysplasia', 'unlikely', 'Rare in teens.'],
      ['hypo', 'Hypothyroidism', 'possible', 'Check TSH.'],
    ] },
  },
  labs: { r: [
    ['Hemoglobin', '8.4', 'g/dL', '12–16', 'low'],
    ['MCV', '118', 'fL', '78–98', 'high'],
    ['Smear', 'Large oval red cells, hypersegmented neutrophils', '', '—', 'abnormal'],
    ['Vitamin B12', '95', 'pg/mL', '200–900', 'low'],
    ['Methylmalonic acid', 'High', '', 'normal', 'high'],
    ['Folate', 'Normal', '', 'normal', 'normal'],
    ['Intrinsic factor antibodies', 'Negative', '', 'negative', 'normal'],
  ] },
  decision: {
    junior: ['What helps Paloma, while respecting her values?', [
      ['B12 shots now, then a vegan B12 supplement every day for life', 'Exactly. She can stay vegan and healthy.', true],
      ['Stop being vegan', 'Not necessary; supplements work.'],
      ['Folate pills only', 'Folate can fix the anemia but not the nerves.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['IM cyanocobalamin loading then maintenance, transition to daily oral B12, dietitian support for a well-planned vegan diet, monitor potassium early in treatment', 'Correct.', true],
      ['Folic acid alone', 'Can mask anemia while nerve damage progresses.'],
      ['Transfusion', 'Not needed when stable.'],
    ]],
    wrap: 'Paloma gets B12 shots, then daily supplements. Her energy returns within weeks; her balance improves over months.',
  },
  debrief: {
    science: 'B12 helps cells make DNA and helps maintain the myelin coating on nerves. Without it, blood cells grow but can’t divide, so they’re large and few. Nerves in the spinal cord that carry position and vibration sense are damaged.',
    pearl: 'Big red cells plus nerve symptoms means B12 until proven otherwise. Giving folate alone can correct anemia but let nerve damage continue.',
    uncertainty: 'Some vegans maintain normal B12 with fortified foods; how much each person needs varies.',
    human: 'Paloma worried she’d be told to abandon her values. The team supported her choice and helped her do it safely.',
    closing: 'Respecting a patient’s values and keeping them safe can go together.',
  },
  founder: 'Teaching point: macrocytic anemia, B12 and folate pathways, dorsal column anatomy. Atlas: macrocytic anemia differential.',
});

export const SCURVY = makeCase({
  code: 'CASE-162', slug: 'scurvy', room: 'childrens-clinic',
  title: 'A Sailor’s Disease in a Modern Kid', summary: 'Teodor, 7, eats only plain crackers and chicken nuggets. Now his gums bleed, his legs hurt and he won’t walk. An old disease has returned.',
  specialty: 'General Pediatrics', system: BC, minutes: [15, 25],
  patient: { name: 'Teodor Novak', age: 7, concern: 'Leg pain, refusing to walk and bleeding gums', interests: ['Trains', 'Lining up toy cars'] },
  art: 'a 7-year-old white autistic boy sitting in a wheelchair in a children’s clinic holding a toy train, his gums slightly swollen, small red spots around hair follicles on his shins, his mother beside him with a lunchbox of plain crackers',
  opening: {
    scene: 'Teodor is autistic and for two years has eaten only plain crackers, chicken nuggets and water. Over a month he began limping, then refused to walk. His gums bleed when brushed and he has tiny spots on his legs.',
    dialogue: 'We thought it was a growing pain, then he just stopped walking.',
    narrator: 'Vitamin C is needed to build collagen. Without it, vessels leak, gums bleed and bones ache.',
    narratorRole: 'Pediatrician',
    speaker: 'Teodor’s mother',
  },
  history: {
    min: 3, speaker: 'Teodor’s mother',
    q: [
      ['What does he eat in a usual day?', 'Plain crackers, nuggets and water. Nothing else for two years.', 'No fruits or vegetables.'],
      ['Any fruit, juice or vitamins?', 'None. He gags on them.', 'Sensory food aversion is common in autism.'],
      ['Where does he hurt?', 'His legs, especially the knees.', 'Bleeding under the bone lining.'],
      ['Do his gums bleed?', 'Every time we brush.', 'Classic scurvy sign.'],
      ['Any fevers or weight loss?', 'No fever.', 'Helps separate from infection or leukemia.'],
    ],
  },
  exam: {
    text: 'The pediatrician examines Teodor.',
    f: [['Gums', 'Swollen, purple and bleeding', 'abnormal'], ['Skin on shins', 'Red spots around hair follicles; corkscrew hairs', 'abnormal'], ['Legs', 'Tender above knees; refuses to stand', 'abnormal'], ['Temperature', '37.0 °C', 'normal'], ['Color', 'Pale', 'note']],
    junior: ['Which vitamin is Teodor most likely missing?', [
      ['Vitamin C, found in fruits and vegetables', 'Right. He’s had none for two years.', true],
      ['Vitamin D', 'Causes rickets, not bleeding gums.'],
      ['Vitamin A', 'Causes night blindness and dry eyes.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Scurvy from restrictive eating: gingival bleeding, perifollicular hemorrhage, corkscrew hairs and subperiosteal bleeding', 'Correct.', true],
      ['Leukemia', 'Important to consider with bone pain and pallor; check CBC and smear.'],
      ['Osteomyelitis', 'No fever, bilateral.'],
    ]],
  },
  model: {
    junior: {
      layers: [['diet', 'No fruits or vegetables for two years', 'No vitamin C.'], ['collagen', 'Vitamin C is needed to build collagen', 'The body’s rebar.'], ['weak', 'Blood vessel walls get weak', 'They leak.'], ['bleed', 'Bleeding gums, spots and sore legs', 'What we see.']],
      clues: [['menu', 'Crackers and nuggets only', 'diet', 'No vitamin C.'], ['gums', 'Bleeding gums', 'bleed', 'Leaky vessels.'], ['spots', 'Spots around hair follicles', 'weak', 'Tiny vessels leaking.'], ['hairs', 'Corkscrew hairs', 'collagen', 'Weak hair structure.'], ['legs', 'Painful legs', 'bleed', 'Bleeding near bones.']],
      wrap: 'Teodor ate no fruits or vegetables for two years, so he ran out of vitamin C. Without it, his body can’t build strong collagen, so vessels leak into gums, skin and around his bones.',
    },
    senior: {
      layers: [['ascorbate', 'Ascorbate deficiency', 'Stores deplete in 1 to 3 months.'], ['hydroxyl', 'Impaired prolyl and lysyl hydroxylation', 'Unstable collagen triple helix.'], ['vessel', 'Capillary fragility', 'Perifollicular and gingival hemorrhage.'], ['bone', 'Subperiosteal hemorrhage and impaired osteoid', 'Pseudoparalysis.']],
      clues: [['arfid', 'Restrictive eating (ARFID) with autism', 'ascorbate', 'Risk group.'], ['vitc', 'Undetectable vitamin C level', 'ascorbate', 'Confirms.'], ['peri', 'Perifollicular hemorrhage', 'vessel', 'Classic.'], ['xray', 'Dense metaphyseal lines and lucent bands on X-ray', 'bone', 'Scurvy lines.'], ['coag', 'Normal platelets and clotting tests', 'vessel', 'Vessel wall, not clotting.']],
      wrap: 'Your model predicts rapid improvement in gums within days and walking within weeks of vitamin C, with feeding therapy needed to prevent recurrence.',
    },
  },
  ddx: {
    junior: { options: [
      ['scurvy', 'Missing vitamin C (scurvy)', 'leading', 'No fruits or veggies, bleeding gums.'],
      ['leuk', 'Leukemia', 'cantmiss', 'Can cause bone pain and bleeding; blood test checks.'],
      ['infect', 'Bone infection', 'possible', 'Usually fever.'],
    ] },
    senior: { options: [
      ['scurvy', 'Scurvy', 'leading', 'Classic findings.'],
      ['all', 'Acute leukemia', 'cantmiss', 'Normal CBC and smear help exclude.'],
      ['jia', 'Juvenile idiopathic arthritis', 'possible', 'Joint swelling, morning stiffness.'],
      ['nat', 'Non-accidental trauma', 'cantmiss', 'Bruising and bone findings.'],
      ['osteo', 'Osteomyelitis', 'possible', 'Fever, raised CRP.'],
    ] },
  },
  labs: { r: [
    ['Vitamin C (ascorbic acid)', 'Undetectable', '', '0.4–2.0 mg/dL', 'low'],
    ['Hemoglobin', '9.8', 'g/dL', '11.5–14.5', 'low'],
    ['White cells and platelets', 'Normal', '', 'normal', 'normal'],
    ['PT and aPTT', 'Normal', '', 'normal', 'normal'],
    ['Knee X-rays', 'Dense lines at growth plates with lucent bands', '', '—', 'abnormal'],
  ] },
  decision: {
    junior: ['What helps Teodor?', [
      ['Vitamin C medicine and a feeding team to gently expand the foods he’ll eat', 'Exactly. Fix the vitamin and the reason it was missing.', true],
      ['Leg casts', 'Not needed.'],
      ['Force him to eat oranges', 'Forcing usually backfires; feeding therapy works better.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Vitamin C replacement, screen for other deficiencies (D, iron, zinc, B12), multidisciplinary feeding therapy for ARFID with autism-informed support, dietitian follow-up', 'Correct.', true],
      ['Bone biopsy', 'Not needed with classic findings and response.'],
      ['Admit for tube feeding immediately', 'Consider only if growth fails or oral intake can’t meet needs.'],
    ]],
    wrap: 'Teodor’s gums stop bleeding in days and he walks again in three weeks. A feeding therapist helps him add a vitamin C–rich smoothie he’ll actually drink.',
  },
  debrief: {
    science: 'Vitamin C is needed by the enzymes that lock collagen fibers into a strong rope. Without it, collagen is weak, so tiny blood vessels leak and bone formation suffers.',
    pearl: 'Leg pain or refusal to walk in a child with a very limited diet, especially with autism or ARFID: check vitamin C. Gums and skin give it away.',
    uncertainty: 'Scurvy is rare but has been reported more often in children with restrictive eating; how often it is missed is unknown.',
    human: 'Teodor’s mom had worked hard to get him to eat anything at all. The team recognized her effort rather than blaming her.',
    closing: 'Old diseases return when the conditions that caused them return.',
  },
  founder: 'Teaching point: collagen synthesis, vitamin deficiencies, ARFID in autism. Atlas: vitamin deficiency table (A, B1, B12, C, D, K).',
});
