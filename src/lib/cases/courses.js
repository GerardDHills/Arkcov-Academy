import { makeCase } from './kit';

// Cases written for the Junior and Senior Cadet Programs (Courses area).
// Values are illustrative. Every case seeds as a draft until faculty approve it.

// Junior Unit 1 (Cells) anchor case: a new diagnosis of sickle cell disease.
const AMA = makeCase({
  code: 'CASE-062', slug: 'ama-tired', room: 'childrens-clinic', unit: 'Junior Cadet Program',
  title: 'Tired All the Time', summary: 'Ama, 12, falls asleep in class and her eyes turn yellow sometimes. Her answer is hiding inside her red blood cells.',
  specialty: 'Pediatric Hematology', system: 'Blood & Cancer', minutes: [20, 30],
  honor: 'Cell Explorer',
  patient: { name: 'Ama Mensah', age: 12, concern: 'Always tired; yellow eyes sometimes', interests: ['Drawing', 'Choir'] },
  art: 'a tired 12-year-old Black girl in a school uniform sitting on a pediatric exam table, her mother beside her, a pediatrician looking gently at the whites of her eyes, warm clinic light',
  opening: {
    scene: 'Ama and her mom moved to the United States from Ghana 18 months ago. Ama is tired all the time, falls asleep in class and can’t keep up in gym.',
    dialogue: 'Sometimes her eyes turn yellow, especially when she has a cold. And she gets these leg pains that keep her home from school.',
    speaker: 'Ama’s mom',
    narrator: 'Tiredness, yellow eyes and episodes of pain can all come from one kind of cell. Your job is to find which one, and why.',
    narratorRole: 'Pediatric hematologist',
  },
  history: {
    min: 4, speaker: 'Ama’s mom', prompt: 'Ask Ama and her mom at least four questions.',
    q: [
      ['How long has she been tired?', 'Months. It’s been getting worse this school year.', 'A long, slow course points to an ongoing problem, not a sudden infection.'],
      ['When do her eyes turn yellow?', 'On and off, worse when she’s sick.', 'Yellow eyes (jaundice) can come from red cells breaking apart.'],
      ['Tell me about the leg pains.', 'Her legs and back ache for one to three days, then it goes away.', 'Repeated pain episodes are a clue to blocked blood flow.'],
      ['Did her hands or feet ever swell when she was little?', 'Yes, once, when she was about one. Her hands were puffy and she cried.', 'Painful hand and foot swelling in a toddler is often the first sign of sickle cell disease.'],
      ['Does anyone in the family have a blood problem?', 'A cousin in Ghana has a blood problem and gets sick a lot.', 'Sickle cell disease is inherited, so family history matters.'],
      ['Was she tested as a newborn?', 'No. She was born in a small town; there was no newborn test.', 'In the U.S., every newborn is screened for sickle cell disease. Ama never was.'],
      ['Has she had fever or trouble breathing?', 'No fever today, no trouble breathing.', 'Good. Fever in a child with sickle cell disease is an emergency.'],
    ],
  },
  exam: {
    text: 'You examine Ama.',
    f: [
      ['Inner eyelids and palms', 'Pale', 'abnormal'],
      ['Whites of the eyes', 'Mildly yellow', 'abnormal'],
      ['Heart rate at rest', '108 beats per minute', 'high'],
      ['Heart sounds', 'A soft murmur', 'note'],
      ['Belly', 'Soft; spleen not felt', 'normal'],
      ['Temperature', '37.0 °C', 'normal'],
    ],
    junior: ['Why is Ama’s heart beating fast while she rests?', [
      ['Her blood carries less oxygen, so her heart pumps faster to make up for it', 'Right. With fewer red cells, the heart works harder to deliver oxygen.', true],
      ['She is nervous about the visit', 'Possible, but her pale skin points to fewer red cells.'],
      ['She has a fever', 'Her temperature is normal.'],
    ]],
    senior: ['What does the exam suggest?', [
      ['Chronic anemia with hemolysis (pallor, scleral icterus, compensatory tachycardia, flow murmur)', 'Correct. Pallor plus jaundice points to red cells breaking down.', true],
      ['Acute blood loss', 'No bleeding history, and the course is months long.'],
      ['Primary liver disease', 'Jaundice alone could, but pallor and pain episodes fit hemolysis.'],
    ]],
  },
  act: {
    junior: {
      prompt: 'Put the healer’s next steps in order.',
      steps: [
        ['Confirm with a special hemoglobin test', 'It shows exactly which hemoglobin Ama makes.'],
        ['Connect Ama to a sickle cell care team', 'Specialists who know this disease well.'],
        ['Teach the family that fever means go to the emergency room right away', 'Infections are dangerous in sickle cell disease.'],
        ['Make a plan for water and for pain', 'Drinking plenty of water helps; a pain plan helps her stay in school.'],
        ['Explain the diagnosis kindly and offer hope', 'There are good treatments and even cures.'],
      ],
      distractors: [['Tell her she just needs more sleep', 'Her blood explains the tiredness.'], ['Start iron pills', 'Her problem isn’t a lack of iron.']],
    },
    senior: {
      prompt: 'Order the initial plan for a new diagnosis of sickle cell anemia.',
      steps: [
        ['Confirm with hemoglobin electrophoresis or HPLC', 'Defines the genotype.'],
        ['Refer to a comprehensive sickle cell center', 'Coordinated, lifelong care.'],
        ['Teach the fever plan: a temperature of 38.5 °C or higher means the emergency room for a blood culture and antibiotics', 'Functional asplenia raises the risk of serious infection.'],
        ['Catch up vaccines, including pneumococcal and meningococcal', 'Prevents the most dangerous infections.'],
        ['Screen stroke risk with transcranial Doppler ultrasound', 'Recommended yearly from age 2 to 16.'],
        ['Offer hydroxyurea and discuss curative options', 'Hydroxyurea reduces pain crises and other complications.'],
      ],
      distractors: [['Prescribe iron', 'Iron studies are normal; extra iron can build up harmfully.'], ['Transfuse to a normal hemoglobin', 'She is stable; routine transfusion is not the first step.']],
    },
  },
  model: {
    junior: {
      layers: [
        ['gene', 'A change in the hemoglobin gene', 'Inherited from both parents.'],
        ['shape', 'Red cells turn stiff and sickle-shaped', 'They can’t squeeze through small vessels.'],
        ['break', 'Sickle cells break apart early and block vessels', 'They last weeks instead of months.'],
        ['symptoms', 'Tired, yellow eyes and pain', 'Fewer cells, spilled pigment, blocked flow.'],
      ],
      clues: [
        ['cousin', 'A cousin with a blood problem', 'gene', 'It runs in families.'],
        ['hands', 'Swollen hands as a toddler', 'shape', 'Sickled cells blocked tiny vessels in her hands.'],
        ['pain', 'Leg and back pain episodes', 'break', 'Blocked blood flow hurts.'],
        ['yellow', 'Yellow eyes', 'symptoms', 'Broken red cells spill bilirubin.'],
        ['tired', 'Always tired; fast heart', 'symptoms', 'Fewer red cells carry less oxygen.'],
      ],
      wrap: 'One change in a gene made Ama’s red cells stiff and curved. They break early and block blood flow, which explains her tiredness, yellow eyes and pain.',
    },
    senior: {
      layers: [
        ['mut', 'HBB point mutation (Glu6Val), inherited from both parents', 'Hemoglobin S.'],
        ['poly', 'Deoxygenated HbS polymerizes', 'Rigid, sickled red cells.'],
        ['hem', 'Hemolysis and vaso-occlusion', 'Short red-cell survival; blocked microvessels.'],
        ['clin', 'Anemia, jaundice, pain, infection risk', 'Plus marrow working hard to compensate.'],
      ],
      clues: [
        ['fam', 'Affected cousin; West African family', 'mut', 'Autosomal recessive; HbS is common where malaria was.'],
        ['dact', 'Dactylitis at age 1', 'poly', 'Often the first sign.'],
        ['voc', 'Recurrent pain episodes', 'hem', 'Vaso-occlusion.'],
        ['ict', 'Intermittent scleral icterus', 'hem', 'Indirect hyperbilirubinemia.'],
        ['tachy', 'Pallor, tachycardia, flow murmur', 'clin', 'Chronic anemia.'],
      ],
      wrap: 'Your model predicts a low hemoglobin with a high reticulocyte count, raised bilirubin and LDH, sickle cells on the smear, and hemoglobin S with no hemoglobin A.',
    },
  },
  ddx: {
    junior: { options: [
      ['scd', 'Sickle cell disease', 'leading', 'Tiredness, yellow eyes, pain episodes and a family history.'],
      ['leukemia', 'A blood cancer such as leukemia', 'cantmiss', 'It can cause tiredness and leg pain. Doctors check the blood count to rule it out.'],
      ['iron', 'Not enough iron', 'possible', 'Causes tiredness and paleness, but not yellow eyes.'],
      ['liver', 'A liver problem', 'possible', 'Can cause yellow eyes, but not the pale skin and pain episodes.'],
      ['growing', 'Growing pains', 'unlikely', 'Don’t explain the tiredness or yellow eyes.'],
    ] },
    senior: { options: [
      ['hbss', 'Sickle cell anemia (HbSS)', 'leading', 'Hemolysis, dactylitis history, vaso-occlusive pain, family history.'],
      ['leukemia', 'Acute leukemia', 'cantmiss', 'Fatigue, pallor and bone pain; normal white cells and platelets argue against it.'],
      ['sbeta', 'Sickle–beta thalassemia', 'possible', 'Similar picture; a low MCV and raised HbA2 would point here.'],
      ['hs', 'Hereditary spherocytosis', 'possible', 'Hemolysis with jaundice, but no pain crises or sickle cells.'],
      ['ida', 'Iron-deficiency anemia', 'unlikely', 'No hemolysis; low MCV and ferritin expected.'],
    ] },
  },
  labs: { r: [
    ['Hemoglobin', '8.1', 'g/dL', '11.5–15.5', 'low'],
    ['MCV (red cell size)', '86', 'fL', '77–95', 'normal'],
    ['Reticulocytes', '11', '%', '0.5–2.5', 'high'],
    ['White blood cells', '11.8', 'K/µL', '4.5–13.5', 'normal'],
    ['Platelets', '410', 'K/µL', '150–450', 'normal'],
    ['Bilirubin, total', '3.2', 'mg/dL', '0.2–1.2', 'high'],
    ['LDH', '520', 'U/L', '120–300', 'high'],
    ['Ferritin', '85', 'ng/mL', '15–150', 'normal'],
    ['Blood smear', 'Sickle cells, target cells, Howell-Jolly bodies', '', 'Normal red cells', 'abnormal'],
    ['Hemoglobin HPLC', 'HbS 91%, HbF 7%, HbA 0%', '', 'HbA about 97%', 'abnormal'],
  ] },
  decision: {
    junior: ['What explains Ama’s symptoms?', [
      ['Sickle cell disease: her red cells are sickle-shaped, break early and block blood flow', 'Exactly. Now she can get the care she needs.', true],
      ['Not enough sleep', 'Her blood test shows the real cause.'],
      ['Leukemia', 'Her white cells and platelets are normal, and the smear shows sickle cells.'],
    ]],
    senior: ['Which diagnosis is best supported?', [
      ['Sickle cell anemia (HbSS)', 'Correct. Hemolytic anemia with reticulocytosis, sickle cells on smear, and HbS with no HbA and a normal MCV.', true],
      ['Sickle–beta-zero thalassemia', 'Possible on HPLC alone, but the normal MCV favors HbSS; family studies or DNA testing confirm.'],
      ['Hereditary spherocytosis', 'No spherocytes, and the HPLC shows HbS.'],
    ]],
    wrap: 'Ama’s team confirms sickle cell anemia. She meets her sickle cell care team, learns her fever plan, catches up on vaccines and starts hydroxyurea. Two months later she says she has more energy for choir.',
  },
  debrief: {
    science: 'Ama inherited a hemoglobin gene change from each parent. Her hemoglobin S clumps when it gives up oxygen, making red cells stiff and sickle-shaped. Those cells break early (anemia and jaundice) and block small vessels (pain).',
    pearl: 'In the U.S., every newborn is screened for sickle cell disease. Children born where screening isn’t available can reach school age without a diagnosis, so ask where a child was born.',
    uncertainty: 'Sickle cell disease varies a lot from person to person. Ama’s team will learn how it behaves for her and adjust her plan.',
    human: 'Ama had been called lazy for falling asleep in class. A diagnosis gave her an explanation and a plan, and it gave her teachers a reason to support her.',
    closing: 'Good healers ask about a patient’s whole story, including where they were born.',
  },
  journal: 'How did one change in one kind of cell explain all of Ama’s symptoms?',
  founder: 'Junior Unit 1 anchor case. Teaching points: cell structure and function through the red cell; hemolysis versus vaso-occlusion; newborn screening gaps for immigrant children; new-diagnosis counseling. Please review values before approving.',
});

// No portrait has been made yet, so the case uses the Children's Clinic room art.
AMA.data.patient.scene = '/classroom/rooms/childrens-clinic.jpg';

export { AMA };
