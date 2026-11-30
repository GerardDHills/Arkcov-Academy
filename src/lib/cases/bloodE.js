import { makeCase } from './kit';

// Blood cases, part E: newborn blood problems, methemoglobinemia and sickle cell infection. Values are illustrative teaching values.

const BC = 'Blood & Cancer';

export const VIT_K = makeCase({
  code: 'CASE-173', slug: 'vit-k', room: 'newborn-nursery', emergency: true,
  title: 'The Shot That Was Skipped', summary: 'Five-week-old Ezra was born at home and his parents declined the newborn vitamin K shot. Now he’s sleepy, vomiting and his soft spot is bulging.',
  specialty: 'Neonatology and Hematology', system: BC, minutes: [20, 30],
  patient: { name: 'Ezra Lindqvist', age: '5 weeks', concern: 'Sleepy, vomiting and a bulging soft spot', interests: [] },
  art: 'a 5-week-old white baby boy lying in an isolette in a newborn care unit, sleepy and pale, a small bruise on his arm, a nurse checking his soft spot, his parents holding hands nearby, soft calm lighting',
  opening: {
    scene: 'Ezra was born at home and breastfeeds well. His parents chose to skip the vitamin K shot because they wanted to avoid needles. Over the last day he’s been very sleepy, vomited twice and has a bruise where his sleeve rubbed. His soft spot feels full.',
    dialogue: 'We read it wasn’t necessary for healthy babies.',
    narrator: 'Babies are born with very little vitamin K. Without the newborn shot, some will bleed, sometimes into the brain.',
    narratorRole: 'Neonatologist',
    speaker: 'Ezra’s father',
  },
  history: {
    min: 3, speaker: 'Ezra’s parents',
    q: [
      ['Did he get the vitamin K shot at birth?', 'No, we declined it.', 'Key risk factor.'],
      ['Is he exclusively breastfed?', 'Yes.', 'Breast milk has little vitamin K.'],
      ['Any yellow skin or pale stools?', 'He’s still a little yellow, and stools are pale.', 'Liver or bile problems reduce vitamin K absorption; check bilirubin.'],
      ['Any bleeding from the umbilical stump or nose?', 'His belly button oozed last week.', 'Earlier warning bleeding.'],
      ['Any falls or injuries?', 'No.', 'Must still consider.'],
    ],
  },
  exam: {
    text: 'The neonatologist examines Ezra.',
    f: [['Alertness', 'Very sleepy, weak cry', 'abnormal'], ['Soft spot', 'Bulging', 'abnormal'], ['Skin', 'Pale, bruise on arm, mildly yellow', 'abnormal'], ['Heart rate', '178', 'high'], ['Breathing', 'Irregular pauses', 'abnormal']],
    junior: ['Why is a bulging soft spot worrying here?', [
      ['It may mean bleeding is putting pressure on his brain', 'Right. This is an emergency.', true],
      ['He’s just full from feeding', 'Feeding doesn’t do this.'],
      ['It’s normal at 5 weeks', 'A bulging soft spot is not normal.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Late vitamin K deficiency bleeding with intracranial hemorrhage in a breastfed infant without prophylaxis; prolonged jaundice and pale stools raise concern for cholestasis', 'Correct.', true],
      ['Hemophilia', 'Would affect aPTT only; PT is prolonged here.'],
      ['Meningitis alone', 'Must consider, but the bleeding picture fits VKDB.'],
    ]],
  },
  model: {
    junior: {
      layers: [['low', 'Babies are born with little vitamin K', 'It doesn’t cross the placenta well.'], ['milk', 'Breast milk has little vitamin K', 'And no shot.'], ['factors', 'The liver can’t finish making clotting factors', 'Factors II, VII, IX, X.'], ['bleed', 'Bleeding happens, even in the brain', 'Bulging soft spot.']],
      clues: [['noshot', 'No vitamin K shot', 'low', 'Missing protection.'], ['breast', 'Only breast milk', 'milk', 'Low vitamin K.'], ['pt', 'Very long clotting time (PT)', 'factors', 'Factors not working.'], ['ct', 'Brain bleed on scan', 'bleed', 'Dangerous bleed.'], ['belly', 'Belly button oozing', 'bleed', 'Warning sign.']],
      wrap: 'Ezra was born with little vitamin K and didn’t get the shot. Breast milk had too little to make up for it, so his liver couldn’t finish making clotting factors and he bled into his brain.',
    },
    senior: {
      layers: [['gamma', 'Vitamin K–dependent gamma-carboxylation', 'Factors II, VII, IX, X, protein C and S.'], ['late', 'Late VKDB (2 to 12 weeks)', 'Exclusive breastfeeding, no prophylaxis.'], ['chol', 'Cholestasis worsens absorption', 'Fat-soluble vitamin.'], ['ich', 'Intracranial hemorrhage common in late VKDB', 'High morbidity.']],
      clues: [['ptinr', 'PT very prolonged, aPTT prolonged', 'gamma', 'Multiple factors.'], ['plt', 'Normal platelets and fibrinogen', 'gamma', 'Not DIC.'], ['correct', 'PT corrects after vitamin K', 'gamma', 'Confirms.'], ['bili', 'Direct bilirubin high', 'chol', 'Check for biliary atresia.'], ['ctscan', 'Subdural and parenchymal bleed', 'ich', 'ICH.']],
      wrap: 'Your model predicts PT correction within hours of vitamin K, but brain injury may persist; the cholestasis must be investigated urgently for biliary atresia.',
    },
  },
  ddx: {
    junior: { options: [
      ['vkdb', 'Bleeding from missing vitamin K', 'leading', 'No shot, breastfed, brain bleed.'],
      ['injury', 'Injury from someone hurting him', 'cantmiss', 'Must always be considered with infant brain bleeds.'],
      ['hemo', 'Hemophilia', 'possible', 'Lab pattern differs.'],
    ] },
    senior: { options: [
      ['vkdb', 'Late vitamin K deficiency bleeding', 'leading', 'Classic.'],
      ['nat', 'Abusive head trauma', 'cantmiss', 'Retinal exam, skeletal survey if labs don’t explain.'],
      ['ba', 'Biliary atresia (underlying)', 'cantmiss', 'Direct hyperbilirubinemia, pale stools.'],
      ['hemo', 'Hemophilia', 'possible', 'Isolated aPTT.'],
      ['dic', 'DIC from sepsis', 'possible', 'Low platelets and fibrinogen.'],
    ] },
  },
  labs: { r: [
    ['PT', '>120', 's', '11–15', 'high'],
    ['aPTT', '>150', 's', '30–45', 'high'],
    ['Platelets', '330', '× 10³/µL', '150–450', 'normal'],
    ['Fibrinogen', 'Normal', '', 'normal', 'normal'],
    ['Hemoglobin', '7.4', 'g/dL', '9–14', 'low'],
    ['Direct bilirubin', '3.1', 'mg/dL', '<1', 'high'],
    ['Head CT', 'Subdural and intraparenchymal hemorrhage', '', '—', 'abnormal'],
  ] },
  decision: {
    junior: ['What does Ezra need right now?', [
      ['Vitamin K in his vein, plasma to replace clotting factors fast, brain surgery doctors and a check of his liver', 'Exactly. Stop the bleeding first, then find why his liver is struggling.', true],
      ['Wait for the bleeding to stop', 'It won’t stop safely.'],
      ['Platelet transfusion', 'Platelets are normal.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['IV vitamin K plus four-factor PCC or FFP for life-threatening bleeding, neurosurgery consult, red cell transfusion, evaluate cholestasis urgently (ultrasound, hepatology), nonjudgmental counseling', 'Correct.', true],
      ['Oral vitamin K only', 'Too slow for ICH.'],
      ['Skip cholestasis workup', 'Biliary atresia needs early surgery.'],
    ]],
    wrap: 'Ezra’s clotting corrects within hours. He needs neurosurgery and long rehab. He’s also diagnosed with biliary atresia and has surgery. His parents become advocates for the vitamin K shot.',
  },
  debrief: {
    science: 'Vitamin K helps the liver finish building several clotting factors. Newborns have very little, and breast milk has little more. A single shot at birth protects for months. Babies with liver or bile problems absorb vitamin K poorly and are at highest risk.',
    pearl: 'Bleeding in an infant who didn’t get vitamin K: check PT. Prolonged jaundice with pale stools: check direct bilirubin and think biliary atresia.',
    uncertainty: 'Oral vitamin K regimens protect less reliably than the shot; some families still choose them.',
    human: 'Ezra’s parents made a choice out of love and caution. The team responded with compassion, not blame.',
    closing: 'A tiny shot prevents a rare but devastating bleed.',
  },
  founder: 'Teaching point: vitamin K–dependent factors, newborn prophylaxis, vaccine/prophylaxis hesitancy communication. Pairs with Kaito (iron) and Teodor (scurvy) for a vitamin conference.',
});

export const RH_DISEASE = makeCase({
  code: 'CASE-174', slug: 'rh-disease', room: 'newborn-nursery', emergency: true,
  title: 'Yellow on Day One', summary: 'Baby Soraya turned yellow within 12 hours of birth. Her mother’s antibodies crossed the placenta and are attacking Soraya’s red cells.',
  specialty: 'Neonatology', system: BC, minutes: [20, 30],
  patient: { name: 'Baby Soraya Amini', age: '14 hours', concern: 'Yellow skin within the first day of life', interests: [] },
  art: 'a newborn Persian baby girl under blue phototherapy lights in a newborn nursery wearing eye shields, her mother in a wheelchair beside the isolette, a neonatologist reviewing a blood type card',
  opening: {
    scene: 'Soraya was born at term. Her mother is O negative and this is her second baby. She didn’t receive anti-D shots during her first pregnancy, which was overseas. At 12 hours, Soraya’s face and chest are yellow.',
    dialogue: 'My first baby was fine. Why is she yellow so soon?',
    narrator: 'Jaundice in the first 24 hours of life is never normal. It usually means red cells are being destroyed.',
    narratorRole: 'Neonatologist',
    speaker: 'Soraya’s mother',
  },
  history: {
    min: 3, speaker: 'Soraya’s mother',
    q: [
      ['What is your blood type?', 'O negative.', 'Rh-negative mother.'],
      ['Did you get a “RhoGAM” shot in your first pregnancy?', 'I don’t think so.', 'Anti-D prevents sensitization.'],
      ['Was the first baby Rh positive?', 'I think so.', 'Sensitization at first delivery.'],
      ['Any prenatal antibody screen this time?', 'It was positive late in pregnancy.', 'Alloimmunization.'],
      ['Is she feeding?', 'A little sleepy.', 'Watch for bilirubin effects.'],
    ],
  },
  exam: {
    text: 'The neonatologist examines Soraya.',
    f: [['Skin', 'Yellow from face to chest', 'abnormal'], ['Color', 'Pale', 'abnormal'], ['Liver and spleen', 'Both slightly enlarged', 'abnormal'], ['Tone and alertness', 'Sleepy but responsive', 'note'], ['Swelling', 'None', 'normal']],
    junior: ['Why is jaundice in the first day worrying?', [
      ['It usually means red cells are breaking down too fast', 'Right. Normal newborn jaundice starts after day 1.', true],
      ['All babies are yellow on day 1', 'Not normal.'],
      ['She ate too much', 'Not the cause.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Hemolytic disease of the newborn from anti-D alloimmunization; risk of rapidly rising bilirubin', 'Correct.', true],
      ['Physiologic jaundice', 'Never in the first 24 hours.'],
      ['Breast milk jaundice', 'Appears after the first week.'],
    ]],
  },
  model: {
    junior: {
      layers: [['types', 'Mom is Rh negative, baby is Rh positive', 'Different blood types.'], ['first', 'In the first pregnancy, mom’s body learned to attack Rh', 'Antibodies formed.'], ['cross', 'Those antibodies crossed to Soraya', 'Through the placenta.'], ['break', 'Soraya’s red cells break down', 'Making her yellow and pale.']],
      clues: [['oneg', 'Mom is O negative', 'types', 'Rh negative.'], ['noshot', 'No prevention shot last time', 'first', 'Antibodies formed.'], ['coombs', 'Positive Coombs test', 'cross', 'Antibodies on baby’s cells.'], ['bili', 'Bilirubin rising fast', 'break', 'Cells breaking.'], ['day1', 'Yellow on day 1', 'break', 'Too fast.']],
      wrap: 'Soraya’s mom’s body learned to attack Rh-positive blood during her first pregnancy. Those antibodies crossed the placenta and are breaking down Soraya’s red cells, making her yellow and pale.',
    },
    senior: {
      layers: [['sens', 'Maternal anti-D sensitization', 'Fetomaternal hemorrhage at first delivery.'], ['igg', 'IgG crosses the placenta', 'Coats fetal Rh+ RBCs.'], ['hemol', 'Extravascular hemolysis', 'Splenic destruction.'], ['bili', 'Unconjugated hyperbilirubinemia', 'Risk of kernicterus.']],
      clues: [['dat', 'Positive DAT', 'igg', 'Antibody-coated cells.'], ['ab', 'Maternal anti-D titer high', 'sens', 'Sensitized.'], ['retic', 'High reticulocytes, nucleated RBCs', 'hemol', 'Marrow response.'], ['rate', 'Bilirubin rising 0.5 mg/dL/h', 'bili', 'Rapid rise.'], ['hb', 'Hemoglobin 11', 'hemol', 'Anemia.']],
      wrap: 'Your model predicts that intensive phototherapy and possibly IVIG or an exchange transfusion will keep bilirubin below dangerous levels; late anemia can occur weeks later.',
    },
  },
  ddx: {
    junior: { options: [
      ['rh', 'Mom’s antibodies attacking baby’s blood (Rh disease)', 'leading', 'O-negative mom, day-1 jaundice.'],
      ['abo', 'ABO blood type mismatch', 'possible', 'Usually milder.'],
      ['normal', 'Normal newborn jaundice', 'unlikely', 'Not on day 1.'],
    ] },
    senior: { options: [
      ['rh', 'Rh (anti-D) hemolytic disease', 'leading', 'Classic.'],
      ['abo', 'ABO incompatibility', 'possible', 'O mother, A or B baby; milder.'],
      ['g6pd', 'G6PD deficiency', 'possible', 'DAT negative.'],
      ['hs', 'Hereditary spherocytosis', 'possible', 'Family history.'],
      ['sepsis', 'Sepsis', 'possible', 'Always consider.'],
    ] },
  },
  labs: { r: [
    ['Baby blood type', 'A positive', '', '—', 'note'],
    ['Direct Coombs (DAT)', 'Strongly positive', '', 'negative', 'abnormal'],
    ['Total bilirubin (14 h)', '11', 'mg/dL', 'below phototherapy line', 'high'],
    ['Hemoglobin', '11', 'g/dL', '14–20', 'low'],
    ['Reticulocytes', '12', '%', '3–7', 'high'],
  ] },
  decision: {
    junior: ['What helps Soraya?', [
      ['Strong blue lights to break down bilirubin, close checks, and possibly a blood exchange', 'Exactly. Keeping bilirubin safe protects her brain.', true],
      ['Sunlight at home', 'Not safe or enough.'],
      ['Stop feeding', 'Feeding helps clear bilirubin.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Intensive phototherapy, bilirubin every 4 to 6 hours, IVIG if rising despite phototherapy, exchange transfusion if near threshold, follow hemoglobin for late anemia; ensure mom gets future pregnancy care with titers', 'Correct.', true],
      ['Give the mother anti-D now', 'Too late once sensitized.'],
      ['Discharge with outpatient follow-up', 'Unsafe.'],
    ]],
    wrap: 'Soraya’s bilirubin peaks just below the exchange threshold with intensive phototherapy and IVIG. Her mom learns why anti-D matters for any future pregnancies.',
  },
  debrief: {
    science: 'If an Rh-negative mother is exposed to Rh-positive blood (often at delivery), her immune system makes anti-D antibodies. In the next pregnancy, these IgG antibodies cross the placenta and destroy the baby’s red cells.',
    pearl: 'Jaundice in the first 24 hours is never normal. Check blood types, a Coombs test and bilirubin right away.',
    uncertainty: 'Anti-D prophylaxis made Rh disease rare where it’s available; worldwide, access is still uneven.',
    human: 'Soraya’s mom felt she’d done something wrong. The team explained that prevention had not been offered to her.',
    closing: 'Prevention in one pregnancy protects the next.',
  },
  founder: 'Teaching point: alloimmunization, IgG transport, bilirubin and kernicterus, global equity. Atlas: neonatal jaundice approach.',
});

export const NAIT = makeCase({
  code: 'CASE-175', slug: 'nait', room: 'newborn-nursery', emergency: true,
  title: 'Spots at Birth', summary: 'Baby Ansel was born covered in tiny red-purple spots. He’s otherwise well. His platelet count is dangerously low, and the reason is his mother’s immune system.',
  specialty: 'Neonatology and Hematology', system: BC, minutes: [15, 25],
  patient: { name: 'Baby Ansel Becker', age: '6 hours', concern: 'Tiny red-purple spots all over his skin', interests: [] },
  art: 'a healthy-looking newborn white baby boy with scattered tiny red-purple dots on his chest and legs lying in a bassinet in a newborn nursery, a neonatologist and hematologist reviewing a lab result, his mother resting nearby',
  opening: {
    scene: 'Ansel is a healthy-looking first baby born by uncomplicated delivery. Soon after birth, the nurse noticed tiny red and purple dots on his chest, legs and back. His mother’s own platelet count was normal during pregnancy.',
    dialogue: 'He seems perfect except for these spots.',
    narrator: 'Mom has normal platelets, baby has very few. The antibodies came from mom and target something on the baby’s platelets that mom doesn’t have.',
    narratorRole: 'Pediatric hematologist',
    speaker: 'Ansel’s mother',
  },
  history: {
    min: 3, speaker: 'Ansel’s mother',
    q: [
      ['Is your platelet count normal?', 'Yes, it was checked.', 'Points away from maternal ITP.'],
      ['Any infections or fevers during pregnancy?', 'No.', 'Congenital infection is another cause.'],
      ['Is this your first baby?', 'Yes.', 'Unlike Rh disease, NAIT often affects first babies.'],
      ['Any medicines in pregnancy?', 'Only prenatal vitamins.', 'Drugs can rarely cause low platelets.'],
      ['Is he feeding and alert?', 'Yes, very well.', 'A well baby with low platelets suggests immune cause.'],
    ],
  },
  exam: {
    text: 'The neonatologist examines Ansel.',
    f: [['Skin', 'Widespread petechiae and a few small bruises', 'abnormal'], ['Alertness', 'Alert, feeding well', 'normal'], ['Liver and spleen', 'Normal', 'normal'], ['Temperature', 'Normal', 'normal'], ['Fontanelle', 'Soft', 'normal']],
    junior: ['Why do tiny red dots appear with low platelets?', [
      ['Tiny blood vessels leak because there aren’t enough platelets to plug them', 'Right. Each dot is a tiny bleed.', true],
      ['It’s a newborn rash', 'These don’t fade when pressed.'],
      ['From the birth squeeze', 'Can happen on the face, but not everywhere.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Well-appearing newborn with severe thrombocytopenia and normal maternal platelets: neonatal alloimmune thrombocytopenia until proven otherwise; risk of intracranial hemorrhage', 'Correct.', true],
      ['Neonatal sepsis', 'Baby is well; consider, but this fits immune cause.'],
      ['Maternal ITP', 'Mom’s platelets are normal.'],
    ]],
  },
  model: {
    junior: {
      layers: [['diff', 'Baby’s platelets have a marker from dad', 'Mom doesn’t have it.'], ['ab', 'Mom’s body made antibodies against it', 'During pregnancy.'], ['cross', 'The antibodies crossed the placenta', 'To Ansel.'], ['low', 'Ansel’s platelets are destroyed', 'Tiny bleeds.']],
      clues: [['momplt', 'Mom’s platelets normal', 'diff', 'Mom isn’t affected.'], ['spots', 'Spots everywhere', 'low', 'Low platelets.'], ['well', 'Baby is well otherwise', 'ab', 'Immune cause.'], ['hpa', 'HPA-1a mismatch', 'diff', 'Dad’s marker.'], ['count', 'Platelets 12', 'low', 'Very low.']],
      wrap: 'Ansel inherited a platelet marker from his dad that his mom doesn’t have. Her body made antibodies that crossed the placenta and destroyed his platelets, causing tiny bleeds.',
    },
    senior: {
      layers: [['hpa', 'Fetomaternal HPA incompatibility', 'HPA-1a most common in white populations.'], ['igg', 'Maternal anti-HPA IgG', 'Crosses placenta from early pregnancy.'], ['destroy', 'Fetal and neonatal platelet destruction', 'Severe thrombocytopenia.'], ['ich', 'ICH risk, even in utero', 'Most feared outcome.']],
      clues: [['mat', 'Normal maternal platelet count', 'hpa', 'Alloimmune, not autoimmune.'], ['type', 'Mom HPA-1b/1b, dad HPA-1a/1a', 'hpa', 'Incompatible.'], ['abt', 'Maternal anti-HPA-1a positive', 'igg', 'Confirms.'], ['us', 'Head ultrasound normal', 'ich', 'No bleed.'], ['first', 'First pregnancy affected', 'igg', 'Unlike Rh.']],
      wrap: 'Your model predicts a quick platelet rise with matched (HPA-negative) platelets or random donor platelets plus IVIG, and that future pregnancies need antenatal IVIG.',
    },
  },
  ddx: {
    junior: { options: [
      ['nait', 'Mom’s antibodies attacking baby’s platelets', 'leading', 'Mom normal, baby very low.'],
      ['infect', 'Infection', 'possible', 'Baby would usually look sick.'],
      ['itp', 'Mom’s ITP', 'possible', 'Mom’s count would be low.'],
    ] },
    senior: { options: [
      ['nait', 'NAIT', 'leading', 'Classic.'],
      ['sepsis', 'Sepsis or DIC', 'cantmiss', 'Ill-appearing, abnormal coags.'],
      ['torch', 'Congenital infection (CMV)', 'possible', 'Hepatosplenomegaly.'],
      ['mitp', 'Maternal ITP', 'possible', 'Low maternal count.'],
      ['inherited', 'Inherited thrombocytopenia', 'possible', 'Family history, platelet size.'],
    ] },
  },
  labs: { r: [
    ['Baby platelets', '12', '× 10³/µL', '150–450', 'low'],
    ['Mother’s platelets', '240', '× 10³/µL', '150–450', 'normal'],
    ['Coagulation tests', 'Normal', '', 'normal', 'normal'],
    ['Head ultrasound', 'No bleeding', '', '—', 'normal'],
    ['Parental HPA typing', 'Mother HPA-1b/1b, father HPA-1a/1a', '', '—', 'abnormal'],
    ['Maternal anti-HPA-1a antibody', 'Positive', '', 'negative', 'abnormal'],
  ] },
  decision: {
    junior: ['What helps Ansel?', [
      ['Platelet transfusion and IVIG, a head ultrasound, and special care for mom’s future pregnancies', 'Exactly. Protect his brain now and plan ahead.', true],
      ['Mom’s own platelets without washing', 'Her plasma contains the antibody; mom’s platelets must be washed if used.'],
      ['Nothing', 'Platelets of 12 risk brain bleeding.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Transfuse platelets (HPA-compatible if available, random donor if not), IVIG, head ultrasound, daily counts; refer mom for antenatal IVIG in future pregnancies', 'Correct.', true],
      ['Steroids alone', 'Too slow.'],
      ['Wait for counts to recover on their own', 'Unsafe at this level.'],
    ]],
    wrap: 'Ansel’s platelets rise after transfusion and IVIG. His head ultrasound stays normal. His mom’s next pregnancy will include weekly IVIG.',
  },
  debrief: {
    science: 'Platelets carry inherited markers (HPAs). When a baby inherits a marker from dad that mom lacks, mom’s immune system can make antibodies that cross the placenta and destroy the baby’s platelets. Unlike Rh disease, it often affects first pregnancies.',
    pearl: 'A well newborn with severe low platelets and a mother with normal platelets: think NAIT. Check a head ultrasound.',
    uncertainty: 'There’s no routine screening for NAIT in pregnancy; who should be screened is debated.',
    human: 'Ansel’s parents worried about having more children. Knowing it can be managed gave them hope.',
    closing: 'Comparing mother and baby is how you find the immune story.',
  },
  founder: 'Teaching point: alloimmune vs autoimmune, placental IgG transfer. Pairs with Soraya (Rh disease) for a maternal antibody conference.',
});

export const METHEMOGLOBIN = makeCase({
  code: 'CASE-176', slug: 'methemoglobin', room: 'emergency-department', emergency: true,
  title: 'Blue Lips, Normal Lungs', summary: 'After using a numbing spray for a sore mouth, Oskar is blue around his lips. His oxygen reading is stuck at 85% even on oxygen. His blood is chocolate brown.',
  specialty: 'Pediatric Emergency Medicine', system: BC, minutes: [15, 20],
  patient: { name: 'Oskar Johansson', age: 13, concern: 'Blue lips and headache after a throat spray', interests: ['Hockey', 'Chess'] },
  art: 'a 13-year-old white boy with bluish-gray lips sitting on an emergency department stretcher with an oxygen mask, a tube of chocolate-brown blood next to a tube of red blood on a tray, a doctor comparing them',
  opening: {
    scene: 'Oskar had braces tightened and his mouth hurt, so he used a benzocaine numbing spray many times over the afternoon. Now his lips look blue-gray, he has a headache and feels short of breath. His lungs sound clear.',
    dialogue: 'I just kept spraying it because it helped the pain.',
    narrator: 'When a child looks blue but the lungs work, look at the hemoglobin itself.',
    narratorRole: 'Pediatric emergency physician',
  },
  history: {
    min: 3,
    q: [
      ['What did you use, and how much?', 'A benzocaine spray, a lot.', 'Benzocaine is an oxidant.'],
      ['Any trouble breathing before?', 'No.', 'Not a lung problem.'],
      ['Any heart problems?', 'No.', 'Not cyanotic heart disease.'],
      ['Any other medicines?', 'No.', 'Dapsone and nitrates also cause methemoglobinemia.'],
      ['Family history of blood problems?', 'No.', 'Consider G6PD before treatment.'],
    ],
  },
  exam: {
    text: 'The emergency physician examines Oskar.',
    f: [['Lips and nail beds', 'Blue-gray', 'abnormal'], ['Pulse oximetry', '85% on room air and 86% on 100% oxygen', 'abnormal'], ['Lungs', 'Clear', 'normal'], ['Heart rate', '112', 'high'], ['Blood drawn', 'Chocolate brown, doesn’t turn red in air', 'abnormal']],
    junior: ['Why doesn’t extra oxygen fix his oxygen reading?', [
      ['His hemoglobin has been changed so it can’t carry oxygen, no matter how much he breathes in', 'Right. The problem is in the blood, not the lungs.', true],
      ['The mask isn’t on right', 'It’s on correctly.'],
      ['His lungs are blocked', 'His lungs are clear.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Acquired methemoglobinemia from benzocaine with cyanosis unresponsive to oxygen and a saturation gap', 'Correct.', true],
      ['Pneumonia', 'Clear lungs, no response pattern fits.'],
      ['Carbon monoxide poisoning', 'Pulse ox typically reads normal or high.'],
    ]],
  },
  model: {
    junior: {
      layers: [['iron', 'Hemoglobin iron needs to stay in its “ferrous” form', 'To grab oxygen.'], ['oxid', 'The spray changed the iron to “ferric” form', 'Methemoglobin.'], ['hold', 'Ferric iron can’t carry oxygen', 'And holds on to the oxygen it has.'], ['blue', 'Blood turns brown and skin looks blue', 'Cyanosis.']],
      clues: [['spray', 'Lots of numbing spray', 'oxid', 'Oxidant.'], ['brown', 'Chocolate-brown blood', 'blue', 'Methemoglobin.'], ['ox', 'Oxygen doesn’t help reading', 'hold', 'Can’t carry oxygen.'], ['lungs', 'Clear lungs', 'iron', 'Lungs fine.'], ['level', 'Methemoglobin 32%', 'oxid', 'High level.']],
      wrap: 'The numbing spray changed the iron in Oskar’s hemoglobin into a form that can’t carry oxygen. His blood turned brown, his skin looks blue, and extra oxygen can’t help.',
    },
    senior: {
      layers: [['fe3', 'Oxidation of heme Fe2+ to Fe3+', 'Methemoglobin.'], ['shift', 'Left-shifted oxygen dissociation', 'Remaining heme releases O2 poorly.'], ['gap', 'Saturation gap', 'Pulse ox near 85%, ABG PaO2 normal.'], ['reduce', 'NADPH-methemoglobin reductase pathway', 'Methylene blue uses it.']],
      clues: [['benz', 'Benzocaine exposure', 'fe3', 'Oxidant.'], ['cooxi', 'Co-oximetry MetHb 32%', 'fe3', 'Diagnostic.'], ['abg', 'PaO2 normal on ABG', 'gap', 'Gap.'], ['spo2', 'SpO2 stuck around 85%', 'gap', 'Classic.'], ['g6pdok', 'G6PD normal', 'reduce', 'Methylene blue safe.']],
      wrap: 'Your model predicts rapid improvement in color and symptoms within an hour of methylene blue (since G6PD is normal).',
    },
  },
  ddx: {
    junior: { options: [
      ['methb', 'Changed hemoglobin from the spray (methemoglobinemia)', 'leading', 'Blue, clear lungs, brown blood.'],
      ['lung', 'Lung problem', 'unlikely', 'Lungs are clear.'],
      ['heart', 'Heart problem', 'unlikely', 'No history.'],
    ] },
    senior: { options: [
      ['methb', 'Acquired methemoglobinemia', 'leading', 'Classic.'],
      ['cong', 'Congenital methemoglobinemia', 'possible', 'Lifelong cyanosis.'],
      ['co', 'Carbon monoxide poisoning', 'possible', 'Co-oximetry distinguishes.'],
      ['sulf', 'Sulfhemoglobinemia', 'unlikely', 'Doesn’t respond to methylene blue.'],
    ] },
  },
  labs: { r: [
    ['Methemoglobin (co-oximetry)', '32', '%', '<2', 'high'],
    ['Arterial PaO2', '310', 'mmHg', 'on 100% O2', 'normal'],
    ['Pulse oximetry', '85', '%', '>95', 'low'],
    ['G6PD screen', 'Normal', '', 'normal', 'normal'],
  ] },
  decision: {
    junior: ['What helps Oskar?', [
      ['Stop the spray and give a medicine (methylene blue) that changes the iron back', 'Exactly. He turns pink again quickly.', true],
      ['Breathing tube', 'His lungs work.'],
      ['More spray to numb the pain', 'That’s the cause.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Stop benzocaine, oxygen, IV methylene blue 1 to 2 mg/kg for symptomatic MetHb over 20% (G6PD normal), recheck level; counsel on OTC topical anesthetic risks', 'Correct.', true],
      ['Methylene blue without considering G6PD', 'May cause hemolysis and not work in G6PD deficiency.'],
      ['Hyperbaric oxygen first', 'Not first-line.'],
    ]],
    wrap: 'Oskar’s lips turn pink within 30 minutes of methylene blue. His dentist suggests safer pain relief for future tightenings.',
  },
  debrief: {
    science: 'Hemoglobin’s iron must stay in the ferrous (Fe2+) form to carry oxygen. Oxidizing drugs flip it to ferric (Fe3+), making methemoglobin, which can’t carry oxygen and makes the rest hold oxygen too tightly.',
    pearl: 'Cyanosis that doesn’t improve with oxygen, a pulse oximeter stuck near 85% and brown blood: check methemoglobin with co-oximetry.',
    uncertainty: 'Some people with partial enzyme deficiencies are more vulnerable; how often this is a factor is unclear.',
    human: 'Oskar felt silly for overusing the spray. Many products don’t make the risk clear.',
    closing: 'Oxygen in the air doesn’t help if the blood can’t carry it.',
  },
  founder: 'Teaching point: heme chemistry, pulse oximetry limits, oxidant drugs. Pairs with Yusuf (G6PD) and Brynn (CO, CASE-070) for an oxygen-delivery conference.',
});

export const SICKLE_OSTEO = makeCase({
  code: 'CASE-177', slug: 'sickle-osteo', room: 'blood-cancer-center',
  title: 'Pain Crisis or Something More?', summary: 'Desmond has sickle cell disease and knows his pain crises well. This leg pain feels different: one spot, swollen, with a fever that won’t quit.',
  specialty: 'Pediatric Hematology', system: BC, minutes: [20, 30],
  patient: { name: 'Desmond Achebe', age: 10, concern: 'Leg pain and fever that won’t go away', interests: ['Chess club', 'Drawing comics'] },
  art: 'a 10-year-old Black boy with sickle cell disease resting in a hospital bed in a blood and cancer center with a swollen, red lower leg propped on a pillow, an MRI of the tibia on a monitor, his grandmother reading his comic sketches',
  opening: {
    scene: 'Desmond has HbSS and gets 2 or 3 pain crises a year. Five days ago his left shin started hurting. Unlike his usual crises, the pain is in one spot, the skin is red and swollen, and he’s had fever every day despite IV fluids and pain medicine.',
    dialogue: 'My crises move around. This one stays right here.',
    narrator: 'Bone infarction and bone infection look alike in sickle cell disease. Patient insight and persistent fever are key clues.',
    narratorRole: 'Pediatric hematologist',
  },
  history: {
    min: 3,
    q: [
      ['How is this pain different from your usual crises?', 'It’s in one spot and the skin is red.', 'Listen to the patient’s experience.'],
      ['How many days of fever?', 'Five, every day.', 'Prolonged fever suggests infection.'],
      ['Are you taking hydroxyurea?', 'Yes, every day.', 'Disease-modifying therapy.'],
      ['Have you had your spleen checked or vaccines?', 'My spleen doesn’t work, I take penicillin and had all my shots.', 'Functional asplenia.'],
      ['Any recent diarrhea or stomach bugs?', 'Some loose stools last week.', 'Salmonella from the gut can seed bone.'],
    ],
  },
  exam: {
    text: 'The hematologist examines Desmond.',
    f: [['Temperature', '39.1 °C', 'high'], ['Left shin', 'Red, warm, swollen, very tender in one spot', 'abnormal'], ['Other bones', 'Not tender', 'normal'], ['Ability to bear weight', 'Refuses', 'abnormal'], ['Chest', 'Clear', 'normal']],
    junior: ['What makes this different from a usual pain crisis?', [
      ['Pain stuck in one spot, with redness and fever that won’t go away', 'Right. That could be infection in the bone.', true],
      ['It’s on the left side', 'Side doesn’t matter.'],
      ['He’s younger', 'Not the reason.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Possible osteomyelitis in HbSS, distinct from vaso-occlusive infarction: focal pain, persistent fever, rising CRP; Salmonella is a key organism', 'Correct.', true],
      ['Typical vaso-occlusive crisis', 'Doesn’t usually cause persistent high fever and focal redness.'],
      ['Cellulitis only', 'Bone tenderness and inability to bear weight suggest deeper infection.'],
    ]],
  },
  model: {
    junior: {
      layers: [['sickle', 'Sickled cells block small bone vessels', 'Dead bone patches.'], ['spleen', 'His spleen can’t filter germs well', 'Infection risk.'], ['germ', 'Germs from his gut reach the dead bone', 'Salmonella.'], ['infect', 'Bone infection grows', 'One spot, red, fever.']],
      clues: [['onespot', 'Pain in one spot', 'infect', 'Focused infection.'], ['fever', 'Fever for five days', 'infect', 'Persistent.'], ['diarrhea', 'Recent loose stools', 'germ', 'Gut germs.'], ['culture', 'Salmonella in blood culture', 'germ', 'The germ.'], ['mri', 'MRI shows pus in bone', 'infect', 'Abscess.']],
      wrap: 'Sickled cells left patches of dead bone in Desmond’s shin. His spleen can’t filter germs well, so Salmonella from his gut reached the dead bone and started an infection.',
    },
    senior: {
      layers: [['infarct', 'Bone infarction from vaso-occlusion', 'Devitalized bone.'], ['asplenia', 'Functional asplenia', 'Impaired opsonization.'], ['salm', 'Salmonella bacteremia', 'Gut microinfarcts allow translocation.'], ['osteo', 'Osteomyelitis with subperiosteal abscess', 'Needs drainage.']],
      clues: [['crp', 'CRP 18 and rising', 'osteo', 'Rising inflammation.'], ['bcx', 'Blood culture: Salmonella', 'salm', 'Organism.'], ['mri', 'Subperiosteal fluid on MRI', 'osteo', 'Abscess.'], ['focal', 'Focal tenderness', 'osteo', 'Infection pattern.'], ['spl', 'Penicillin prophylaxis and asplenia', 'asplenia', 'Risk.']],
      wrap: 'Your model predicts improvement after drainage and prolonged antibiotics targeting Salmonella (and staph until cultures guide), with transfusion support if needed for surgery.',
    },
  },
  ddx: {
    junior: { options: [
      ['osteo', 'Bone infection', 'leading', 'One spot, redness, fever that won’t stop.'],
      ['voc', 'Usual pain crisis', 'possible', 'Common, but this feels different to him.'],
      ['skin', 'Skin infection only', 'possible', 'Doesn’t explain bone tenderness.'],
    ] },
    senior: { options: [
      ['om', 'Osteomyelitis (Salmonella or S. aureus)', 'leading', 'Fits.'],
      ['infarct', 'Bone infarction', 'possible', 'Often coexists; imaging can overlap.'],
      ['cell', 'Cellulitis', 'possible', 'Superficial.'],
      ['sa', 'Septic arthritis', 'possible', 'Joint effusion.'],
    ] },
  },
  labs: { r: [
    ['White cells', '24', '× 10³/µL', 'his baseline 12', 'high'],
    ['CRP', '18', 'mg/dL', '<1', 'high'],
    ['Blood culture', 'Salmonella species', '', 'no growth', 'abnormal'],
    ['MRI tibia', 'Bone marrow edema with subperiosteal fluid collection', '', '—', 'abnormal'],
    ['Hemoglobin', '7.2', 'g/dL', 'his baseline 8', 'low'],
  ] },
  decision: {
    junior: ['What helps Desmond?', [
      ['Antibiotics that kill Salmonella for several weeks, and surgery to drain the pus', 'Exactly. And the team believed him when he said it felt different.', true],
      ['More pain medicine only', 'That would miss the infection.'],
      ['Go home and rest', 'He needs treatment.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Surgical drainage with bone cultures, IV antibiotics covering Salmonella and S. aureus (e.g., ceftriaxone plus anti-staph agent) narrowed to culture, prolonged course, pre-op transfusion to HbS under about 60% if needed', 'Correct.', true],
      ['Treat as VOC and reassess in a week', 'Risks delayed diagnosis.'],
      ['Oral antibiotics alone', 'Not for bacteremia with abscess.'],
    ]],
    wrap: 'Desmond’s abscess is drained, and he finishes six weeks of antibiotics. He draws a comic about “the pain that was different.”',
  },
  debrief: {
    science: 'In sickle cell disease, blocked vessels can leave dead patches of bone, and a weak spleen can’t clear bacteria well. Gut microinfarcts let Salmonella into the blood, and dead bone gives it a place to grow.',
    pearl: 'In sickle cell disease, a crisis that feels “different” to the patient, with focal pain and persistent fever, needs cultures, inflammation markers and MRI.',
    uncertainty: 'Distinguishing infarction from infection early can be hard; no single test is perfect.',
    human: 'Desmond knew his body. Believing patients with sickle cell disease about their pain is both good medicine and good care.',
    closing: 'The patient is the expert on what is usual for them.',
  },
  founder: 'Teaching point: functional asplenia, Salmonella osteomyelitis, listening to patients with SCD. Pairs with Kendrick (aplastic crisis) and Jayden (sequestration).',
});
