import { makeCase } from './kit';

// Blood cases, part A: red cell disorders. Values are illustrative teaching values.

const BC = 'Blood & Cancer';

export const SICKLE_APLASTIC = makeCase({
  code: 'CASE-153', slug: 'sickle-aplastic', room: 'blood-cancer-center', emergency: true,
  title: 'Pale After a Rash', summary: 'Kendrick has sickle cell disease. After his little sister had “slapped cheeks,” he became pale and exhausted. His marrow has stopped making red cells.',
  specialty: 'Pediatric Hematology', system: BC, minutes: [20, 30],
  patient: { name: 'Kendrick Owusu', age: 8, concern: 'Very pale and tired with a fever', interests: ['Basketball cards', 'Cartoons'] },
  art: 'an 8-year-old Black boy with sickle cell disease lying pale and tired on a hospital bed in a blood and cancer center, a bag of red blood cells hanging on an IV pole, his little sister with rosy red cheeks sitting with their mother',
  opening: {
    scene: 'Kendrick has sickle cell anemia (HbSS). His usual hemoglobin is 8. Last week his 4-year-old sister had bright red cheeks and a lacy rash. Now Kendrick has a fever, is very pale and gets dizzy standing.',
    dialogue: 'I’m so tired. I just want to lie down.',
    narrator: 'Red cells in sickle cell disease live only 10 to 20 days instead of 120. If the marrow pauses, anemia gets dangerous fast.',
    narratorRole: 'Pediatric hematologist',
  },
  history: {
    min: 3,
    q: [
      ['Has anyone at home been sick?', 'My sister had red cheeks and a rash.', 'Fifth disease, caused by parvovirus B19.'],
      ['Is your belly bigger or sore on the left?', 'No.', 'Splenic sequestration also causes sudden anemia, with a big spleen.'],
      ['Any chest pain or trouble breathing?', 'No.', 'Acute chest syndrome would be another emergency.'],
      ['Is your urine darker than usual?', 'No.', 'More hemolysis would darken urine.'],
      ['What is your usual hemoglobin?', 'Around 8, my doctor says.', 'Knowing baseline is essential.'],
    ],
  },
  exam: {
    text: 'The hematologist examines Kendrick.',
    f: [['Temperature', '38.7 °C', 'high'], ['Heart rate', '132', 'high'], ['Skin and lips', 'Very pale', 'abnormal'], ['Spleen', 'Not felt (as usual)', 'normal'], ['Eyes', 'Less yellow than usual', 'note'], ['Breathing', 'Normal', 'normal']],
    junior: ['Why are his eyes less yellow than usual?', [
      ['His marrow stopped making new red cells, so fewer cells are breaking down to make yellow bilirubin', 'Right. A clue that the factory paused.', true],
      ['He’s getting better', 'He’s actually very anemic.'],
      ['He drank more water', 'That doesn’t change bilirubin much.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Transient aplastic crisis from parvovirus B19 in HbSS: severe anemia without splenomegaly', 'Correct. The reticulocyte count will be very low.', true],
      ['Splenic sequestration', 'Spleen isn’t enlarged; reticulocytes would be high.'],
      ['Hyperhemolysis', 'Would show high reticulocytes and more jaundice.'],
    ]],
  },
  model: {
    junior: {
      layers: [['virus', 'Parvovirus from his sister', 'Fifth disease.'], ['factory', 'The virus pauses the red cell factory', 'It infects young red cells in the marrow.'], ['short', 'His red cells already die fast', 'Sickle cells live only weeks.'], ['anemia', 'Hemoglobin drops quickly', 'Pale, tired, dizzy.']],
      clues: [['sister', 'Sister with slapped cheeks', 'virus', 'Parvovirus.'], ['retic', 'Almost no new red cells', 'factory', 'Factory paused.'], ['scd', 'Sickle cell disease', 'short', 'Short red cell life.'], ['pale', 'Very pale and dizzy', 'anemia', 'Severe anemia.'], ['yellow', 'Less yellow eyes', 'factory', 'Fewer cells breaking down.']],
      wrap: 'Parvovirus from Kendrick’s sister paused his red cell factory. Because his sickle cells already die quickly, his hemoglobin fell fast.',
    },
    senior: {
      layers: [['b19', 'Parvovirus B19 infection', 'Targets erythroid progenitors (P antigen).'], ['arrest', 'Erythroid aplasia for 7 to 10 days', 'Reticulocytopenia.'], ['lifespan', 'Shortened RBC survival in HbSS', '10 to 20 days.'], ['drop', 'Precipitous hemoglobin fall', 'High-output state.']],
      clues: [['contact', 'Sibling with erythema infectiosum', 'b19', 'Exposure.'], ['retic', 'Reticulocytes 0.2%', 'arrest', 'Aplasia.'], ['hb', 'Hb 3.8 from baseline 8', 'drop', 'Severe.'], ['hr', 'Tachycardia', 'drop', 'Compensation.'], ['bili', 'Lower bilirubin', 'arrest', 'Less hemolysis of new cells.']],
      wrap: 'Your model predicts recovery of reticulocytes within about a week and the need for transfusion now; siblings with sickle cell disease should be watched.',
    },
  },
  ddx: {
    junior: { options: [
      ['aplastic', 'Red cell factory paused by a virus (aplastic crisis)', 'leading', 'Sister’s rash, very low new red cells.'],
      ['spleen', 'Blood trapped in the spleen', 'cantmiss', 'Would make the spleen big.'],
      ['infection', 'Serious bacterial infection', 'cantmiss', 'Fever in sickle cell disease needs antibiotics.'],
      ['iron', 'Low iron', 'unlikely', 'Doesn’t drop this fast.'],
    ] },
    senior: { options: [
      ['tac', 'Transient aplastic crisis', 'leading', 'Reticulocytopenia, B19 exposure.'],
      ['seq', 'Splenic sequestration', 'cantmiss', 'Enlarging spleen, high reticulocytes.'],
      ['sepsis', 'Bacteremia', 'cantmiss', 'Blood culture and ceftriaxone for fever.'],
      ['hyper', 'Hyperhemolysis', 'possible', 'Post-transfusion; high LDH.'],
      ['acs', 'Acute chest syndrome', 'possible', 'Respiratory findings.'],
    ] },
  },
  labs: { r: [
    ['Hemoglobin', '3.8', 'g/dL', 'his baseline about 8', 'low'],
    ['Reticulocyte count', '0.2', '%', 'his baseline 10 to 15', 'low'],
    ['Total bilirubin', '1.4', 'mg/dL', 'his baseline about 3', 'note'],
    ['Parvovirus B19 PCR', 'Positive', '', 'negative', 'abnormal'],
    ['Blood culture', 'No growth', '', 'no growth', 'normal'],
  ] },
  decision: {
    junior: ['What does Kendrick need?', [
      ['A careful red blood cell transfusion, antibiotics for the fever until cultures are back, and keeping him away from other sick kids', 'Exactly. His marrow will restart in about a week.', true],
      ['Iron pills', 'He isn’t low on iron.'],
      ['Rest at home', 'Hb 3.8 is dangerous.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Slow transfusion of packed red cells, ceftriaxone after blood culture, droplet precautions, check siblings with SCD', 'Correct. Transfuse slowly to avoid heart failure in severe chronic anemia.', true],
      ['IVIG for everyone', 'Reserved for immunocompromised patients with persistent B19.'],
      ['No transfusion; wait for recovery', 'Too dangerous at this level.'],
    ]],
    wrap: 'Kendrick receives a slow transfusion and his reticulocytes bounce back within a week. Parvovirus gives lifelong immunity, so this crisis won’t happen again.',
  },
  debrief: {
    science: 'Parvovirus B19 infects the young red cells in the marrow and stops production for about a week. In most people this goes unnoticed because red cells live 120 days. In sickle cell disease, cells live only 10 to 20 days, so a week-long pause causes severe anemia.',
    pearl: 'In sickle cell disease, always compare to baseline hemoglobin and check reticulocytes. Low retics mean the factory stopped; high retics mean cells are being lost or destroyed.',
    uncertainty: 'There is no parvovirus vaccine yet, though research is ongoing.',
    human: 'Kendrick’s sister felt guilty for “making him sick.” The team explained she couldn’t have known.',
    closing: 'Reticulocytes tell you whether the factory is working.',
  },
  founder: 'Teaching point: reticulocyte count as factory output; red cell lifespan. Atlas: aplastic crisis vs sequestration comparison. Pairs with Jayden (sequestration, CASE-042).',
});

export const ALPHA_THAL = makeCase({
  code: 'CASE-154', slug: 'alpha-thal', room: 'blood-cancer-center',
  title: 'Small Cells, Plenty of Iron', summary: 'Thao’s red cells are tiny on a routine check, and iron pills haven’t helped. Count her red cells and look at her family to solve it.',
  specialty: 'Pediatric Hematology', system: BC, minutes: [15, 25],
  patient: { name: 'Thao Tran', age: 12, concern: 'Small red blood cells that didn’t improve with iron', interests: ['Badminton', 'Baking'] },
  art: 'a 12-year-old Vietnamese American girl sitting in a blood and cancer center consultation room with her mother, a hematologist showing them a picture of small red blood cells on a tablet next to a simple family tree drawing',
  opening: {
    scene: 'Thao’s routine checkup found a hemoglobin of 11.2 with very small red cells. She took iron pills for three months with no change. She feels fine and plays badminton daily.',
    dialogue: 'I took every iron pill. Why didn’t it help?',
    narrator: 'Not all small red cells mean low iron. Sometimes the cells are small because of how hemoglobin is built.',
    narratorRole: 'Pediatric hematologist',
  },
  history: {
    min: 3,
    q: [
      ['Do you eat iron-rich foods?', 'Yes, lots of meat and greens.', 'Diet is good.'],
      ['Do you have heavy periods?', 'I haven’t started yet.', 'No menstrual blood loss.'],
      ['Has anyone in your family been told they have small cells or “thalassemia”?', 'My mom was told she had small cells too.', 'Thalassemia traits run in families.'],
      ['Where is your family from?', 'Vietnam.', 'Alpha thalassemia is common in Southeast Asian families.'],
      ['Do you feel tired?', 'No.', 'Trait usually causes no symptoms.'],
    ],
  },
  exam: {
    text: 'The hematologist examines Thao.',
    f: [['Color', 'Normal', 'normal'], ['Spleen', 'Not enlarged', 'normal'], ['Growth', 'Normal', 'normal'], ['Energy', 'Normal', 'normal']],
    junior: ['Why might iron pills not help small red cells?', [
      ['The cells may be small because of an inherited difference in how hemoglobin is made, not low iron', 'Right. Iron can’t fix a gene difference.', true],
      ['She didn’t take enough', 'She took them faithfully.'],
      ['Iron pills never work', 'They work for iron deficiency.'],
    ]],
    senior: ['What test pattern would point to thalassemia trait rather than iron deficiency?', [
      ['A high red cell count with very small cells (Mentzer index under 13), normal ferritin and a normal RDW', 'Correct.', true],
      ['Low ferritin', 'That points to iron deficiency.'],
      ['High MCV', 'Thalassemia causes low MCV.'],
    ]],
  },
  model: {
    junior: {
      layers: [['genes', 'Hemoglobin is built from alpha and beta chains', 'Four alpha genes in total.'], ['missing', 'Thao is missing two alpha genes', 'Inherited from her family.'], ['small', 'Each red cell has a little less hemoglobin', 'So cells are small.'], ['fine', 'Her body makes extra cells to make up for it', 'She feels fine.']],
      clues: [['mom', 'Mom has small cells', 'genes', 'Inherited.'], ['vietnam', 'Family from Vietnam', 'missing', 'Common trait there.'], ['ferritin', 'Normal iron stores', 'small', 'Not iron deficiency.'], ['rbc', 'High red cell count', 'fine', 'Body compensating.'], ['noeffect', 'Iron didn’t help', 'missing', 'A gene difference.']],
      wrap: 'Thao is missing two of her four alpha globin genes. Each red cell has a bit less hemoglobin, so cells are small, but her body makes extra cells and she feels fine.',
    },
    senior: {
      layers: [['del', 'Alpha-globin gene deletions', 'Four genes on chromosome 16.'], ['trait', 'Two-gene deletion (alpha thalassemia trait)', 'Cis (--/αα) common in Southeast Asia.'], ['micro', 'Microcytosis with erythrocytosis', 'Mild or no anemia.'], ['risk', 'Reproductive risk', 'Cis carriers can have Hb Bart hydrops fetalis offspring.']],
      clues: [['mentzer', 'Mentzer index 9', 'micro', 'MCV/RBC under 13.'], ['ferr', 'Normal ferritin', 'micro', 'Not iron deficient.'], ['elec', 'Normal hemoglobin electrophoresis', 'trait', 'Alpha trait doesn’t change it after infancy.'], ['dna', 'Alpha-globin DNA testing: --/αα', 'del', 'Cis deletion.'], ['eth', 'Southeast Asian ancestry', 'risk', 'Cis deletions common.']],
      wrap: 'Your model predicts normal ferritin, a normal electrophoresis and a two-gene deletion on DNA testing; iron is not needed and could cause overload over time.',
    },
  },
  ddx: {
    junior: { options: [
      ['thal', 'Alpha thalassemia trait', 'leading', 'Small cells, normal iron, mom has it too.'],
      ['iron', 'Iron deficiency', 'possible', 'Most common cause of small cells, but her iron is normal.'],
      ['lead', 'Lead poisoning', 'possible', 'Can make cells small; check if exposure.'],
    ] },
    senior: { options: [
      ['at', 'Alpha thalassemia trait', 'leading', 'Classic labs and ancestry.'],
      ['ida', 'Iron deficiency anemia', 'possible', 'Low ferritin, high RDW, low RBC count.'],
      ['bt', 'Beta thalassemia trait', 'possible', 'Elevated HbA2 on electrophoresis.'],
      ['acd', 'Anemia of inflammation', 'possible', 'Chronic disease; normal-to-high ferritin.'],
      ['lead', 'Lead poisoning', 'possible', 'Basophilic stippling.'],
    ] },
  },
  labs: { r: [
    ['Hemoglobin', '11.2', 'g/dL', '11.5–15.5', 'low'],
    ['MCV', '64', 'fL', '77–95', 'low'],
    ['RBC count', '6.9', '× 10⁶/µL', '4.0–5.2', 'high'],
    ['RDW', '13', '%', '11.5–14.5', 'normal'],
    ['Ferritin', '58', 'ng/mL', '15–150', 'normal'],
    ['Hemoglobin electrophoresis', 'Normal HbA2 and HbF', '', '—', 'normal'],
    ['Alpha-globin gene testing', 'Two-gene deletion on the same chromosome (--/αα)', '', '—', 'abnormal'],
  ] },
  decision: {
    junior: ['What does Thao need?', [
      ['No treatment, stop iron pills, and genetic counseling when she’s older', 'Exactly. Trait is not a disease.', true],
      ['More iron', 'Extra iron isn’t helpful and can build up.'],
      ['Blood transfusions', 'Not needed.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Reassurance, stop iron, document the trait to prevent future unnecessary iron therapy, reproductive genetic counseling in the future', 'Correct.', true],
      ['Continue iron for another 6 months', 'Iron stores are normal.'],
      ['Chronic transfusions', 'Not indicated.'],
    ]],
    wrap: 'Thao stops her iron pills. Her chart now notes alpha thalassemia trait so future doctors won’t start iron again.',
  },
  debrief: {
    science: 'Adult hemoglobin has two alpha and two beta chains. Four genes make alpha chains. Losing one or two causes small red cells but little or no anemia. Losing three causes HbH disease; losing all four causes a severe condition before birth.',
    pearl: 'Small red cells that don’t respond to iron: check ferritin and consider thalassemia trait. A high RBC count with small cells is a clue.',
    uncertainty: 'Alpha thalassemia trait is invisible on standard hemoglobin electrophoresis after infancy, so it’s often missed.',
    human: 'Thao had been taking pills that upset her stomach for months. The right diagnosis spared her that.',
    closing: 'The right diagnosis can mean stopping a treatment.',
  },
  founder: 'Teaching point: hemoglobin structure and gene dosage; Mentzer index. Atlas comparison: iron deficiency vs thalassemia trait vs lead vs anemia of inflammation.',
});

export const BETA_THAL = makeCase({
  code: 'CASE-155', slug: 'beta-thal', room: 'blood-cancer-center',
  title: 'The Big Belly and the Bones', summary: 'Andreas is 9 months old, pale, with a large belly and a prominent forehead. His body is trying to make red cells everywhere it can.',
  specialty: 'Pediatric Hematology', system: BC, minutes: [20, 30],
  patient: { name: 'Andreas Christou', age: '9 months', concern: 'Pale, poor feeding and big belly', interests: [] },
  art: 'a 9-month-old Greek Cypriot baby boy, very pale with a slightly prominent forehead and full belly, sitting in his mother’s lap in a blood and cancer center, a hematologist gently feeling his belly, warm light',
  opening: {
    scene: 'Andreas was healthy for his first months. Since about 6 months he has grown pale, fussy and tired, feeds poorly and his belly has grown big. His parents are both from Cyprus and were told they “carry something in the blood.”',
    dialogue: 'He was fine as a newborn. Now he’s so pale.',
    narrator: 'Some anemias wait until fetal hemoglobin fades, then appear around 6 months.',
    narratorRole: 'Pediatric hematologist',
    speaker: 'Andreas’s mother',
  },
  history: {
    min: 3, speaker: 'Andreas’s parents',
    q: [
      ['When did he become pale?', 'Around 6 months.', 'Timing matches the switch from fetal to adult hemoglobin.'],
      ['What were you told about your blood?', 'We both have “thalassemia minor.”', 'Two carriers can have a child with thalassemia major.'],
      ['Is he growing?', 'He’s dropped on his chart.', 'Severe anemia impairs growth.'],
      ['Is he yellow?', 'A little.', 'Ineffective red cell production causes mild jaundice.'],
      ['Any fevers?', 'No.', 'Infection isn’t the cause.'],
    ],
  },
  exam: {
    text: 'The hematologist examines Andreas.',
    f: [['Color', 'Very pale, mildly yellow', 'abnormal'], ['Liver and spleen', 'Both enlarged', 'abnormal'], ['Forehead and cheekbones', 'Prominent', 'abnormal'], ['Heart rate', '160', 'high'], ['Weight', 'Dropped to 5th percentile', 'low']],
    junior: ['Why are his liver and spleen big?', [
      ['They’re trying to make extra red cells and clearing broken ones', 'Right. The body makes blood wherever it can.', true],
      ['He’s overeating', 'He’s barely eating.'],
      ['It’s normal for babies', 'This is too big.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Beta thalassemia major: severe microcytic anemia appearing after fetal hemoglobin declines, with extramedullary hematopoiesis', 'Correct. Both parents are carriers.', true],
      ['Iron deficiency anemia', 'Doesn’t cause hepatosplenomegaly and bone changes.'],
      ['Sickle cell disease', 'Electrophoresis distinguishes.'],
    ]],
  },
  model: {
    junior: {
      layers: [['genes', 'Both beta globin genes have changes', 'One from each parent.'], ['fetal', 'Baby hemoglobin protected him at first', 'It fades by 6 months.'], ['broken', 'His body can’t make enough normal hemoglobin', 'Red cells are made broken.'], ['overwork', 'The body tries harder everywhere', 'Big spleen, liver, expanding bones.']],
      clues: [['parents', 'Both parents carry thalassemia', 'genes', 'One gene from each.'], ['six', 'Pale at 6 months', 'fetal', 'After the switch.'], ['spleen', 'Big liver and spleen', 'overwork', 'Making and clearing cells.'], ['forehead', 'Prominent forehead', 'overwork', 'Bone marrow expanding.'], ['hb', 'Very low hemoglobin', 'broken', 'Severe anemia.']],
      wrap: 'Andreas inherited a changed beta globin gene from each parent. Baby hemoglobin protected him until about 6 months; now he can’t make enough working hemoglobin, and his body overworks to make blood everywhere it can.',
    },
    senior: {
      layers: [['hbb', 'Biallelic HBB mutations', 'β0 or β+.'], ['imbal', 'Alpha-chain excess', 'Unpaired alpha chains precipitate.'], ['ie', 'Ineffective erythropoiesis', 'Precursors die in the marrow.'], ['emh', 'Marrow expansion and extramedullary hematopoiesis', 'Skull and facial bones, liver, spleen.'], ['iron', 'Iron overload', 'From increased absorption and transfusions.']],
      clues: [['timing', 'Onset at 6 months', 'hbb', 'HbF declines.'], ['elec', 'HbF high, HbA absent', 'hbb', 'β0 thalassemia.'], ['smear', 'Target cells, nucleated RBCs', 'ie', 'Ineffective production.'], ['face', 'Frontal bossing', 'emh', 'Marrow expansion.'], ['hsm', 'Hepatosplenomegaly', 'emh', 'Extramedullary.']],
      wrap: 'Your model predicts lifelong transfusion dependence, iron chelation, and possible cure through stem cell transplant or gene therapy.',
    },
  },
  ddx: {
    junior: { options: [
      ['btm', 'Beta thalassemia major', 'leading', 'Both parents carriers, pale at 6 months, big spleen.'],
      ['iron', 'Low iron', 'possible', 'Common, but doesn’t make the spleen and bones change.'],
      ['scd', 'Sickle cell disease', 'possible', 'Also appears after 6 months.'],
    ] },
    senior: { options: [
      ['btm', 'Beta thalassemia major', 'leading', 'Classic.'],
      ['hbe', 'HbE/beta thalassemia', 'possible', 'Common in Southeast Asia; variable severity.'],
      ['hbh', 'HbH disease', 'possible', 'Alpha thalassemia, three-gene deletion.'],
      ['ida', 'Iron deficiency', 'unlikely', 'Doesn’t cause organomegaly.'],
      ['scd', 'Sickle cell disease', 'possible', 'Electrophoresis distinguishes.'],
    ] },
  },
  labs: { r: [
    ['Hemoglobin', '5.4', 'g/dL', '10.5–13.5', 'low'],
    ['MCV', '58', 'fL', '70–86', 'low'],
    ['Smear', 'Target cells, very irregular cells, nucleated red cells', '', '—', 'abnormal'],
    ['Hemoglobin electrophoresis', 'HbF 96%, HbA2 4%, no HbA', '', 'HbA present', 'abnormal'],
    ['HBB gene testing', 'Two β0 mutations', '', '—', 'abnormal'],
  ] },
  decision: {
    junior: ['What does Andreas need?', [
      ['Regular blood transfusions, medicine to remove extra iron, and possibly a stem cell transplant to cure it', 'Exactly. Many children with thalassemia thrive.', true],
      ['Iron supplements', 'Iron would build up dangerously.'],
      ['Nothing', 'He needs transfusions to grow.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Chronic transfusions every 3 to 4 weeks, iron chelation, folate, HLA typing of siblings for HSCT; gene therapy is an emerging option', 'Correct.', true],
      ['Splenectomy now', 'Delayed; infection risk in infancy.'],
      ['Iron therapy', 'Contraindicated.'],
    ]],
    wrap: 'Andreas starts monthly transfusions and grows back up his curve. His older sister is an HLA match, and the family plans a transplant.',
  },
  debrief: {
    science: 'In beta thalassemia, too few beta chains are made, so extra alpha chains clump inside red cell precursors and kill them in the marrow. The body responds by expanding marrow, even in skull and face bones, and making blood in the liver and spleen.',
    pearl: 'Beta thalassemia major shows up around 6 months when fetal hemoglobin fades. Never give iron to a child with thalassemia unless iron deficiency is proven.',
    uncertainty: 'Gene therapy can now free some patients from transfusions, but cost and access remain big challenges.',
    human: 'Andreas’s parents were never told what their carrier status could mean. Carrier screening and counseling help families plan.',
    closing: 'Blood is built from genes. When the recipe changes, the whole body responds.',
  },
  founder: 'Teaching point: globin chain imbalance, ineffective erythropoiesis, chelation. Atlas: alpha vs beta thalassemia comparison.',
});

export const G6PD = makeCase({
  code: 'CASE-156', slug: 'g6pd', room: 'blood-cancer-center', emergency: true,
  title: 'After the Fava Beans', summary: 'Two days after a family feast with fava beans, Yusuf is yellow, pale and his urine is dark. His red cells couldn’t handle the oxidative stress.',
  specialty: 'Pediatric Hematology', system: BC, minutes: [15, 25],
  patient: { name: 'Yusuf Haddadi', age: 6, concern: 'Yellow eyes, pale and dark urine', interests: ['Soccer', 'Dinosaurs'] },
  art: 'a 6-year-old Middle Eastern boy with yellow eyes and pale skin sitting on a hospital bed in a blood and cancer center, a plate of fava beans illustrated on a family photo, a doctor looking at a blood smear on a screen, his father beside him',
  opening: {
    scene: 'At a family celebration, Yusuf ate a big plate of fresh fava beans. Two days later he’s pale, his eyes are yellow and his urine looks like cola. His uncle had something similar as a child.',
    dialogue: 'His pee is so dark, and he’s yellow like a banana.',
    narrator: 'Some red cells lack an enzyme that protects them from oxidative damage. Certain foods, infections or medicines can break them apart.',
    narratorRole: 'Pediatric hematologist',
    speaker: 'Yusuf’s father',
  },
  history: {
    min: 3, speaker: 'Yusuf’s father',
    q: [
      ['What did he eat recently?', 'Fava beans at a celebration.', 'Fava beans are a classic oxidant trigger.'],
      ['Any new medicines?', 'No.', 'Some antibiotics and malaria drugs also trigger hemolysis.'],
      ['Has anyone in the family had this?', 'My brother did as a boy.', 'X-linked inheritance through the mother’s side, often affecting boys.'],
      ['Any fever or infection?', 'No.', 'Infections are the most common trigger.'],
      ['Has this happened before?', 'No.', 'Episodes are triggered, not constant.'],
    ],
  },
  exam: {
    text: 'The hematologist examines Yusuf.',
    f: [['Heart rate', '128', 'high'], ['Eyes', 'Yellow', 'abnormal'], ['Skin', 'Pale', 'abnormal'], ['Spleen', 'Tip felt', 'note'], ['Urine', 'Dark brown', 'abnormal']],
    junior: ['Why is his urine dark?', [
      ['Broken red cells release hemoglobin into the blood, and some spills into the urine', 'Right. Hemolysis inside the blood vessels.', true],
      ['He’s dehydrated', 'Dehydration makes urine dark yellow, not cola brown.'],
      ['He ate dark food', 'Beans don’t color urine like this.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Acute intravascular hemolysis triggered by fava beans in G6PD deficiency', 'Correct. Look for bite cells and Heinz bodies.', true],
      ['Autoimmune hemolytic anemia', 'Coombs test would be positive; there’s a clear trigger.'],
      ['Hepatitis', 'Doesn’t explain anemia and hemoglobinuria.'],
    ]],
  },
  model: {
    junior: {
      layers: [['enzyme', 'His red cells lack the G6PD enzyme', 'It protects cells from oxidative damage.'], ['trigger', 'Fava beans create oxidative stress', 'A chemical attack.'], ['break', 'Unprotected red cells break apart', 'Hemolysis.'], ['signs', 'Pale, yellow and dark urine', 'What we see.']],
      clues: [['uncle', 'Uncle had the same', 'enzyme', 'Inherited.'], ['fava', 'Ate fava beans', 'trigger', 'The trigger.'], ['bite', 'Bite cells on smear', 'break', 'Damaged cells.'], ['yellow', 'Yellow eyes', 'signs', 'Bilirubin from broken cells.'], ['urine', 'Cola-colored urine', 'signs', 'Hemoglobin in urine.']],
      wrap: 'Yusuf’s red cells lack the protective G6PD enzyme. Fava beans created oxidative stress, so his unprotected red cells broke apart, making him pale and yellow with dark urine.',
    },
    senior: {
      layers: [['xl', 'X-linked G6PD deficiency', 'Hemizygous males most affected.'], ['nadph', 'Reduced NADPH and glutathione', 'Can’t neutralize oxidants.'], ['heinz', 'Oxidized hemoglobin precipitates (Heinz bodies)', 'Spleen bites them out.'], ['ivh', 'Intravascular and extravascular hemolysis', 'Hemoglobinuria, jaundice.']],
      clues: [['male', 'Boy with affected maternal uncle', 'xl', 'X-linked.'], ['fava', 'Fava bean ingestion', 'nadph', 'Oxidant trigger.'], ['heinzb', 'Heinz bodies', 'heinz', 'Denatured hemoglobin.'], ['bite', 'Bite cells', 'heinz', 'Splenic removal.'], ['ldh', 'High LDH, low haptoglobin', 'ivh', 'Hemolysis markers.']],
      wrap: 'Your model predicts a low G6PD activity level (which may look falsely normal during a crisis because young cells have more enzyme), recovery after avoiding triggers and possible transfusion if severe.',
    },
  },
  ddx: {
    junior: { options: [
      ['g6pd', 'Missing protective enzyme (G6PD deficiency)', 'leading', 'Fava beans, dark urine, uncle had it.'],
      ['hep', 'Liver infection (hepatitis)', 'possible', 'Causes yellow eyes, but not this anemia.'],
      ['spher', 'Hereditary spherocytosis', 'possible', 'Another inherited cause of breaking cells.'],
    ] },
    senior: { options: [
      ['g6pd', 'G6PD deficiency with acute hemolysis', 'leading', 'Classic trigger.'],
      ['aiha', 'Autoimmune hemolytic anemia', 'possible', 'Positive DAT.'],
      ['hs', 'Hereditary spherocytosis', 'possible', 'Spherocytes, family history.'],
      ['hus', 'HUS', 'cantmiss', 'Schistocytes, thrombocytopenia, kidney injury.'],
      ['pnh', 'PNH', 'possible', 'Rare in children.'],
    ] },
  },
  labs: { r: [
    ['Hemoglobin', '6.8', 'g/dL', '11.5–14.5', 'low'],
    ['Reticulocytes', '8', '%', '0.5–2', 'high'],
    ['Smear', 'Bite cells, blister cells, Heinz bodies', '', '—', 'abnormal'],
    ['Direct Coombs (DAT)', 'Negative', '', 'negative', 'normal'],
    ['Urine dipstick blood', 'Large, with few red cells on microscopy', '', 'negative', 'abnormal'],
    ['G6PD activity (repeated 3 months later)', 'Low', '', 'normal', 'low'],
  ] },
  decision: {
    junior: ['How can Yusuf stay safe?', [
      ['Avoid fava beans and certain medicines, and tell every doctor about his G6PD deficiency', 'Exactly. Prevention is the treatment.', true],
      ['Take daily iron', 'Not the problem.'],
      ['Never eat beans of any kind', 'Only fava beans are the concern.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Supportive care, transfuse if severely symptomatic, hydration; education on triggers (fava beans, naphthalene, certain antibiotics and antimalarials such as primaquine, rasburicase); recheck G6PD after recovery', 'Correct.', true],
      ['Steroids', 'Not helpful for G6PD hemolysis.'],
      ['Splenectomy', 'Not indicated.'],
    ]],
    wrap: 'Yusuf recovers without a transfusion. His family gets a printed list of foods and medicines to avoid, and his little brother is tested too.',
  },
  debrief: {
    science: 'Red cells face constant oxidative stress from carrying oxygen. G6PD makes NADPH, which keeps glutathione ready to neutralize oxidants. Without enough G6PD, oxidants damage hemoglobin, which clumps into Heinz bodies, and the cells break apart.',
    pearl: 'Sudden pallor, jaundice and dark urine after fava beans, an infection or a new medicine: think G6PD deficiency. Testing right after a crisis can be falsely normal.',
    uncertainty: 'G6PD deficiency is common in regions where malaria was common, likely because it offered some protection.',
    human: 'Yusuf’s family loves fava beans in traditional dishes. The team helped them adapt recipes respectfully.',
    closing: 'One enzyme protects billions of red cells every day.',
  },
  founder: 'Teaching point: oxidative stress biochemistry (NADPH, glutathione), X-linked inheritance, malaria selection. Pairs with Kwame (malaria) for an evolution conference.',
});

export const SPHEROCYTOSIS = makeCase({
  code: 'CASE-157', slug: 'spherocytosis', room: 'blood-cancer-center',
  title: 'Round Cells and Gallstones', summary: 'Twelve-year-old Bethany has always been a bit pale and yellow when sick. Now she has belly pain after meals. Her red cells are the wrong shape.',
  specialty: 'Pediatric Hematology', system: BC, minutes: [15, 25],
  patient: { name: 'Bethany Larkin', age: 12, concern: 'Belly pain after fatty meals, mild jaundice', interests: ['Horseback riding', 'Choir'] },
  art: 'a 12-year-old white girl with slightly yellow eyes holding her upper right belly in a blood and cancer center, a hematologist showing her mother a picture of small round red blood cells next to normal disc-shaped cells',
  opening: {
    scene: 'Bethany has had mild jaundice with every cold since she was little. Her mother and grandfather had their spleens removed years ago. Now she gets right upper belly pain after pizza and fries.',
    dialogue: 'My mom said I’d probably have the same blood thing she has.',
    narrator: 'A red cell’s shape is its survival tool. Lose the flexible disc and the spleen pulls it out early.',
    narratorRole: 'Pediatric hematologist',
  },
  history: {
    min: 3,
    q: [
      ['Does anyone in your family have blood problems?', 'Mom and Grandpa had their spleens out.', 'Autosomal dominant hereditary spherocytosis.'],
      ['When does the pain happen?', 'After fatty meals, on the right side.', 'Gallstones cause pain after fatty meals.'],
      ['Do you get yellow when sick?', 'Every time I get a cold.', 'Infections increase hemolysis.'],
      ['Did you need treatment for jaundice as a baby?', 'Phototherapy for a week.', 'Newborn jaundice is common in HS.'],
      ['Do you feel tired?', 'A little.', 'Mild anemia.'],
    ],
  },
  exam: {
    text: 'The hematologist examines Bethany.',
    f: [['Eyes', 'Mildly yellow', 'abnormal'], ['Spleen', 'Enlarged, 3 cm below the ribs', 'abnormal'], ['Right upper belly', 'Tender after eating', 'abnormal'], ['Color', 'Slightly pale', 'note']],
    junior: ['Why is her spleen big?', [
      ['It’s working overtime to catch and destroy her misshapen red cells', 'Right. The spleen filters out cells that can’t bend.', true],
      ['She has an infection', 'Her spleen has been big for a long time.'],
      ['It’s normal', 'It shouldn’t be felt this easily.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Hereditary spherocytosis with chronic extravascular hemolysis, splenomegaly and pigment gallstones', 'Correct.', true],
      ['Gilbert syndrome', 'Causes mild jaundice without anemia or splenomegaly.'],
      ['Autoimmune hemolytic anemia', 'Also shows spherocytes, but the family history and negative DAT point to HS.'],
    ]],
  },
  model: {
    junior: {
      layers: [['protein', 'A missing support protein in red cell skin', 'Like spectrin or ankyrin.'], ['round', 'Cells lose pieces and become small and round', 'Spherocytes.'], ['spleen', 'The spleen traps round cells', 'They can’t squeeze through.'], ['effects', 'Anemia, jaundice and gallstones', 'From broken cells.']],
      clues: [['family', 'Mom and grandpa had spleens removed', 'protein', 'Inherited.'], ['smear', 'Round cells on smear', 'round', 'Spherocytes.'], ['bigspleen', 'Big spleen', 'spleen', 'Working overtime.'], ['yellow', 'Yellow with colds', 'effects', 'More breakdown.'], ['stones', 'Gallstones', 'effects', 'Bilirubin builds up as stones.']],
      wrap: 'Bethany inherited a missing support protein in her red cell skin. Her cells become small and round, and her spleen traps them, causing anemia, jaundice and gallstones from all the bilirubin.',
    },
    senior: {
      layers: [['mem', 'Membrane cytoskeleton defect', 'Ankyrin, spectrin, band 3, protein 4.2.'], ['vesic', 'Loss of membrane surface area', 'Spherocytes with high MCHC.'], ['trap', 'Splenic sequestration and destruction', 'Extravascular hemolysis.'], ['pigment', 'Pigment gallstones', 'Chronic unconjugated hyperbilirubinemia.']],
      clues: [['ad', 'Autosomal dominant family history', 'mem', 'Inheritance.'], ['mchc', 'MCHC 37', 'vesic', 'Dense cells.'], ['ema', 'Reduced EMA binding on flow', 'mem', 'Diagnostic.'], ['us', 'Gallstones on ultrasound', 'pigment', 'Complication.'], ['dat', 'Negative DAT', 'trap', 'Not immune.']],
      wrap: 'Your model predicts that removing the gallbladder (and possibly the spleen) will stop the pain and reduce hemolysis.',
    },
  },
  ddx: {
    junior: { options: [
      ['hs', 'Round red cells from birth (hereditary spherocytosis)', 'leading', 'Family history, big spleen, gallstones.'],
      ['gilbert', 'Gilbert syndrome', 'possible', 'Yellow eyes but no anemia.'],
      ['hepatitis', 'Hepatitis', 'possible', 'Liver infection can cause jaundice.'],
    ] },
    senior: { options: [
      ['hs', 'Hereditary spherocytosis', 'leading', 'Classic.'],
      ['aiha', 'Warm autoimmune hemolytic anemia', 'possible', 'DAT positive.'],
      ['g6pd', 'G6PD deficiency', 'possible', 'Episodic with triggers.'],
      ['gilbert', 'Gilbert syndrome', 'unlikely', 'No anemia.'],
    ] },
  },
  labs: { r: [
    ['Hemoglobin', '10.4', 'g/dL', '11.5–15.5', 'low'],
    ['Reticulocytes', '9', '%', '0.5–2', 'high'],
    ['MCHC', '37', 'g/dL', '32–36', 'high'],
    ['Smear', 'Many spherocytes', '', '—', 'abnormal'],
    ['Direct Coombs (DAT)', 'Negative', '', 'negative', 'normal'],
    ['EMA binding test', 'Reduced', '', 'normal', 'low'],
    ['Belly ultrasound', 'Gallstones, enlarged spleen', '', '—', 'abnormal'],
  ] },
  decision: {
    junior: ['What helps Bethany?', [
      ['Removing her gallbladder and maybe her spleen, with vaccines first to protect against infection', 'Exactly. Many people with HS feel much better after.', true],
      ['Iron pills', 'She isn’t iron deficient.'],
      ['Nothing', 'Her gallstones are causing pain.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Cholecystectomy; consider partial or total splenectomy for moderate to severe disease after age 6, with pneumococcal, meningococcal and Hib vaccines first; folic acid', 'Correct.', true],
      ['Splenectomy without vaccines', 'Risk of overwhelming infection.'],
      ['Chronic transfusions', 'Not needed for moderate disease.'],
    ]],
    wrap: 'Bethany has her gallbladder and spleen removed together after vaccines. Her hemoglobin rises to normal and the jaundice is gone.',
  },
  debrief: {
    science: 'A red cell’s skin is supported by a protein net. When part of the net is missing, the cell loses bits of membrane and becomes a small sphere. Spheres can’t bend through the spleen’s tiny slits, so they’re trapped and destroyed.',
    pearl: 'Anemia, jaundice, splenomegaly and a family history of splenectomy or gallstones at a young age: think hereditary spherocytosis.',
    uncertainty: 'Partial splenectomy may preserve some immune function; long-term comparisons are ongoing.',
    human: 'Bethany grew up thinking being yellow was “just her.” A clear explanation made sense of her family history.',
    closing: 'Shape determines survival, even for a cell.',
  },
  founder: 'Teaching point: red cell membrane and splenic filtration. Atlas comparison: intravascular vs extravascular hemolysis.',
});
