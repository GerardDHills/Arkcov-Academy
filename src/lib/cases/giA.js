import { makeCase } from './kit';

// Digestive system cases, part A: liver and surgical emergencies. Values are illustrative teaching values.

const GI = 'Digestive System';

export const BILIARY_ATRESIA = makeCase({
  code: 'CASE-208', slug: 'biliary-atresia', room: 'newborn-nursery', emergency: true,
  title: 'Still Yellow at Five Weeks', summary: 'Baby Aurelio is still yellow at five weeks old. His stools are pale like clay and his urine is dark. The clock is ticking on a surgery that works best early.',
  specialty: 'Pediatric Gastroenterology and Surgery', system: GI, minutes: [20, 30],
  patient: { name: 'Baby Aurelio Santos', age: '5 weeks', concern: 'Yellow skin, pale stools and dark urine', interests: [] },
  art: 'a 5-week-old Filipino baby boy with yellow skin lying in a newborn care bassinet, a stool color card showing pale and normal colors held by a nurse, a pediatric surgeon talking with his parents',
  opening: {
    scene: 'Aurelio is breastfed and gaining weight. Everyone said his yellow color was “breast milk jaundice.” At five weeks, he’s still yellow, his diapers have pale, chalky stools and his urine stains the diaper dark yellow.',
    dialogue: 'His poop looks almost white. Is that normal?',
    narrator: 'Pale stools in a jaundiced baby are never normal. Bile isn’t reaching the gut.',
    narratorRole: 'Pediatric gastroenterologist',
    speaker: 'Aurelio’s mother',
  },
  history: {
    min: 3, speaker: 'Aurelio’s mother',
    q: [
      ['What color are his stools?', 'Pale, almost white, for two weeks.', 'Acholic stools mean bile isn’t flowing.'],
      ['What color is his urine?', 'Dark yellow.', 'Conjugated bilirubin spills into urine.'],
      ['Is he growing?', 'Yes, he’s feeding well.', 'Babies with biliary atresia often look well at first.'],
      ['When did the yellow start?', 'At birth and it never went away.', 'Prolonged jaundice past 2 to 3 weeks needs testing.'],
      ['Any bleeding?', 'No.', 'Vitamin K absorption can fail.'],
    ],
  },
  exam: {
    text: 'The gastroenterologist examines Aurelio.',
    f: [['Skin and eyes', 'Yellow-green', 'abnormal'], ['Liver', 'Firm, 3 cm below ribs', 'abnormal'], ['Spleen', 'Tip felt', 'note'], ['Stool in diaper', 'Pale, clay-colored', 'abnormal'], ['Weight', 'Normal gain', 'normal']],
    junior: ['What blood test separates worrisome jaundice from common newborn jaundice?', [
      ['Checking how much of the bilirubin is “direct” (processed by the liver)', 'Right. High direct bilirubin is never normal.', true],
      ['A blood type', 'Helpful early, but not the key test here.'],
      ['A sugar test', 'Not the main test.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Cholestatic jaundice with acholic stools and firm hepatomegaly: biliary atresia until proven otherwise; urgent evaluation for Kasai portoenterostomy', 'Correct.', true],
      ['Breast milk jaundice', 'That is unconjugated with normal stool color.'],
      ['Gilbert syndrome', 'Unconjugated, mild, older children.'],
    ]],
  },
  model: {
    junior: {
      layers: [['ducts', 'Bile ducts outside the liver are scarred and blocked', 'Biliary atresia.'], ['backup', 'Bile backs up into the liver', 'Liver gets firm.'], ['blood', 'Bile pigment spills into blood and urine', 'Yellow skin, dark urine.'], ['stool', 'No bile reaches the gut', 'Pale stools.']],
      clues: [['pale', 'Pale stools', 'stool', 'No bile in gut.'], ['dark', 'Dark urine', 'blood', 'Pigment in urine.'], ['direct', 'High direct bilirubin', 'backup', 'Processed but stuck.'], ['liver', 'Firm liver', 'backup', 'Scarring.'], ['us', 'Ultrasound: no normal gallbladder', 'ducts', 'Blocked ducts.']],
      wrap: 'Aurelio’s bile ducts outside the liver are scarred shut. Bile backs up into his liver and spills into his blood and urine, while no bile reaches his gut, so his stools are pale.',
    },
    senior: {
      layers: [['ob', 'Progressive fibro-obliterative cholangiopathy', 'Extrahepatic ducts.'], ['chol', 'Conjugated hyperbilirubinemia', 'Direct bilirubin over 1 mg/dL.'], ['fib', 'Rapid liver fibrosis', 'Cirrhosis within months.'], ['fat', 'Fat-soluble vitamin malabsorption', 'A, D, E, K.']],
      clues: [['db', 'Direct bilirubin 6.2', 'chol', 'Cholestasis.'], ['ggt', 'GGT very high', 'ob', 'Biliary obstruction.'], ['us', 'Triangular cord sign, small gallbladder', 'ob', 'Ultrasound.'], ['hida', 'No excretion on HIDA', 'ob', 'Blocked.'], ['ioc', 'Intraoperative cholangiogram confirms', 'ob', 'Diagnosis.']],
      wrap: 'Your model predicts better outcomes if a Kasai portoenterostomy is done before about 60 days; many children still need a liver transplant later.',
    },
  },
  ddx: {
    junior: { options: [
      ['ba', 'Blocked bile ducts (biliary atresia)', 'leading', 'Pale stools, dark urine, firm liver.'],
      ['bmj', 'Breast milk jaundice', 'unlikely', 'Stools would be normal color.'],
      ['a1at', 'Alpha-1 antitrypsin deficiency', 'possible', 'Another liver cause.'],
    ] },
    senior: { options: [
      ['ba', 'Biliary atresia', 'leading', 'Classic.'],
      ['a1at', 'Alpha-1 antitrypsin deficiency', 'possible', 'Check phenotype.'],
      ['alagille', 'Alagille syndrome', 'possible', 'Paucity of ducts, heart murmur, butterfly vertebrae.'],
      ['cc', 'Choledochal cyst', 'possible', 'Cyst on ultrasound.'],
      ['infect', 'Congenital infection or UTI', 'possible', 'Sepsis workup.'],
    ] },
  },
  labs: { r: [
    ['Total bilirubin', '8.4', 'mg/dL', '<1.5 after 2 weeks', 'high'],
    ['Direct (conjugated) bilirubin', '6.2', 'mg/dL', '<1.0', 'high'],
    ['GGT', '640', 'U/L', '<200 infant', 'high'],
    ['Ultrasound', 'Small irregular gallbladder, triangular cord sign', '', '—', 'abnormal'],
    ['Alpha-1 antitrypsin phenotype', 'Normal (MM)', '', 'MM', 'normal'],
  ] },
  decision: {
    junior: ['What does Aurelio need?', [
      ['A surgery soon to connect his liver to his intestine so bile can drain, plus vitamins', 'Exactly. Earlier is better.', true],
      ['More sunlight', 'Doesn’t help this kind of jaundice.'],
      ['Wait until 3 months', 'Waiting lowers success.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Urgent intraoperative cholangiogram and Kasai portoenterostomy, fat-soluble vitamin supplements with vitamin K, MCT-rich formula support, monitor for cholangitis, early transplant center referral', 'Correct.', true],
      ['Phototherapy', 'Doesn’t treat conjugated hyperbilirubinemia.'],
      ['Ursodiol alone', 'Not a substitute for surgery.'],
    ]],
    wrap: 'Aurelio has his Kasai operation at 6 weeks. His stools turn yellow within weeks. He’ll be followed closely, as some children still need a transplant later.',
  },
  debrief: {
    science: 'Bile is made in the liver and drains through ducts to the intestine, where it helps absorb fats and gives stool its color. In biliary atresia, those ducts scar shut, so bile backs up and damages the liver.',
    pearl: 'Any baby still jaundiced after 2 to 3 weeks needs a direct bilirubin check. Pale stools are an emergency sign. Stool color cards help parents spot it.',
    uncertainty: 'The cause of biliary atresia is unknown; immune and viral theories are being studied.',
    human: 'Aurelio’s parents had been reassured several times. Their observation about stool color made the difference.',
    closing: 'Look in the diaper.',
  },
  founder: 'Teaching point: bilirubin metabolism (conjugated vs unconjugated). Future SVG: bilirubin pathway (original). Pairs with Ezra (vitamin K, CASE-173).',
});

export const GILBERT = makeCase({
  code: 'CASE-209', slug: 'gilbert', room: 'childrens-clinic',
  title: 'Yellow Eyes After Fasting', summary: 'During a few days of fasting and a cold, sixteen-year-old Farid’s eyes turned slightly yellow. He feels fine otherwise. The liver is healthy; one enzyme is just slow.',
  specialty: 'General Pediatrics', system: GI, minutes: [10, 15],
  patient: { name: 'Farid Rahimi', age: 16, concern: 'Yellow eyes during a cold and fasting', interests: ['Cricket', 'Chemistry'] },
  art: 'a 16-year-old Afghan American teen boy with faintly yellow eyes sitting relaxed in a children’s clinic, a doctor explaining a simple liver drawing, a water bottle and dates on the table',
  opening: {
    scene: 'Farid has been fasting during daylight for several days and has a cold. His friend noticed his eyes look yellow. He has no belly pain, dark urine or pale stools. This happened once before when he had the flu.',
    dialogue: 'My friend said my eyes look like a highlighter.',
    narrator: 'Mild jaundice with stress or fasting, in an otherwise healthy teen, often has a harmless cause.',
    narratorRole: 'Pediatrician',
  },
  history: {
    min: 3,
    q: [
      ['When does it happen?', 'When I’m sick or not eating.', 'Triggers.'],
      ['Any dark urine or pale stools?', 'No.', 'Not cholestatic.'],
      ['Any belly pain or itching?', 'No.', 'Reassuring.'],
      ['Any family history?', 'My dad’s eyes get yellow sometimes.', 'Inherited.'],
      ['Any medicines or alcohol?', 'No.', 'Drug-induced causes.'],
    ],
  },
  exam: {
    text: 'The pediatrician examines Farid.',
    f: [['Eyes', 'Mildly yellow', 'abnormal'], ['Skin', 'Normal color', 'normal'], ['Liver and spleen', 'Normal', 'normal'], ['General', 'Well', 'normal']],
    junior: ['Which kind of bilirubin is high in Gilbert syndrome?', [
      ['The unprocessed (indirect) kind, because the liver enzyme that processes it is slower', 'Right.', true],
      ['The processed (direct) kind', 'That points to blocked bile flow or liver injury.'],
      ['Neither', 'Bilirubin is mildly high.'],
    ]],
    senior: ['What workup is enough?', [
      ['Fractionated bilirubin, liver enzymes and CBC/reticulocytes to exclude hemolysis; if isolated mild unconjugated hyperbilirubinemia, diagnose Gilbert syndrome', 'Correct.', true],
      ['Liver biopsy', 'Not needed.'],
      ['Genetic testing for everyone', 'Usually unnecessary.'],
    ]],
  },
  model: {
    junior: {
      layers: [['enzyme', 'The UGT1A1 enzyme is a bit slow', 'Inherited.'], ['stress', 'Fasting and illness slow it more', 'Triggers.'], ['build', 'Unprocessed bilirubin builds up', 'Mildly.'], ['eyes', 'Eyes turn slightly yellow', 'Harmless.']],
      clues: [['fast', 'Fasting', 'stress', 'Trigger.'], ['cold', 'Having a cold', 'stress', 'Trigger.'], ['indirect', 'High indirect bilirubin', 'build', 'Unprocessed.'], ['lfts', 'Normal liver tests', 'enzyme', 'Healthy liver.'], ['dad', 'Dad has it too', 'enzyme', 'Inherited.']],
      wrap: 'Farid’s liver enzyme that processes bilirubin is a little slow. Fasting and illness slow it more, so unprocessed bilirubin builds up and his eyes turn slightly yellow. His liver is healthy.',
    },
    senior: {
      layers: [['ugt', 'Reduced UGT1A1 activity (promoter variant)', 'About 30% of normal.'], ['unconj', 'Mild unconjugated hyperbilirubinemia', 'Usually under 4 mg/dL.'], ['trigger', 'Fasting, illness, exertion', 'Increase bilirubin.'], ['drugs', 'Drug metabolism', 'Irinotecan toxicity; some drug labels mention it.']],
      clues: [['tb', 'Total bilirubin 2.8, direct 0.2', 'unconj', 'Unconjugated.'], ['hemo', 'Normal CBC and retic', 'unconj', 'No hemolysis.'], ['lft', 'Normal ALT, AST, ALP', 'ugt', 'Healthy liver.'], ['pattern', 'Recurrent with fasting', 'trigger', 'Pattern.'], ['fam', 'Father similar', 'ugt', 'Inherited.']],
      wrap: 'Your model predicts no treatment needed and bilirubin returning toward normal once eating normally.',
    },
  },
  ddx: {
    junior: { options: [
      ['gilbert', 'Gilbert syndrome', 'leading', 'Mild yellow eyes with fasting, normal liver tests.'],
      ['hep', 'Hepatitis', 'possible', 'Would raise liver enzymes.'],
      ['hemolysis', 'Red cells breaking down', 'possible', 'Would cause anemia.'],
    ] },
    senior: { options: [
      ['gs', 'Gilbert syndrome', 'leading', 'Classic.'],
      ['hem', 'Hemolysis', 'possible', 'Anemia, high retics, LDH.'],
      ['cn', 'Crigler-Najjar type 2', 'unlikely', 'Higher bilirubin.'],
      ['hep', 'Viral hepatitis', 'possible', 'Transaminases.'],
    ] },
  },
  labs: { r: [
    ['Total bilirubin', '2.8', 'mg/dL', '0.2–1.2', 'high'],
    ['Direct bilirubin', '0.2', 'mg/dL', '<0.3', 'normal'],
    ['ALT and AST', 'Normal', '', 'normal', 'normal'],
    ['Hemoglobin and reticulocytes', 'Normal', '', 'normal', 'normal'],
  ] },
  decision: {
    junior: ['What does Farid need?', [
      ['Reassurance; it’s harmless and may happen again when he’s sick or fasting', 'Exactly.', true],
      ['Stop fasting forever', 'Not needed; he can make his own choices.'],
      ['Liver medicine', 'Not needed.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Reassurance, no follow-up labs needed, inform future clinicians; tell him he can continue fasting safely with hydration', 'Correct.', true],
      ['Repeat bilirubin monthly', 'Unnecessary.'],
      ['Phenobarbital', 'Not indicated.'],
    ]],
    wrap: 'Farid’s eyes return to normal a few days after his fast ends. He jokes that his liver just likes regular meals.',
  },
  debrief: {
    science: 'The liver attaches sugar groups to bilirubin so it can leave in bile. In Gilbert syndrome, the enzyme that does this works more slowly, so unprocessed bilirubin rises a little during fasting or illness.',
    pearl: 'Mild jaundice with fasting or illness, unconjugated bilirubin, normal liver enzymes and no hemolysis: Gilbert syndrome. No treatment needed.',
    uncertainty: 'Some studies suggest mildly higher bilirubin may protect against heart disease; this is not proven.',
    human: 'Farid was worried he’d have to give up fasting. Respecting his practice was part of the care.',
    closing: 'Not every yellow is a warning.',
  },
  founder: 'Teaching point: conjugation, direct vs indirect bilirubin. Pairs with Aurelio (biliary atresia) to contrast.',
});

export const WILSON = makeCase({
  code: 'CASE-210', slug: 'wilson', room: 'childrens-clinic', seniorOnly: true,
  title: 'Grades, Tremor and the Liver', summary: 'Fourteen-year-old Thaddeus’s grades have dropped, his handwriting is shaky and his mood has changed. His liver tests are abnormal. A ring in his eyes gives it away.',
  specialty: 'Pediatric Hepatology and Neurology', system: GI, minutes: [20, 30],
  patient: { name: 'Thaddeus Kerr', age: 14, concern: 'Tremor, falling grades and abnormal liver tests', interests: ['Trumpet', 'Comic drawing'] },
  art: 'a 14-year-old white teen boy sitting in a children’s clinic with a shaky signature on a paper in front of him, a close-up inset of an eye with a golden-brown ring at the edge of the iris, an ophthalmologist with a slit lamp',
  opening: {
    scene: 'Over a year, Thaddeus’s grades fell, he became irritable and his trumpet playing suffered because his hands shake. His handwriting is now hard to read. Routine labs showed high liver enzymes. His older sister had “unexplained hepatitis” at 12.',
    dialogue: 'My hands shake when I hold the trumpet. And I can’t focus.',
    narrator: 'Liver disease with neurologic or psychiatric changes in a teen should prompt a search for copper.',
    narratorRole: 'Pediatric hepatologist',
  },
  history: {
    min: 3,
    q: [
      ['When did the tremor start?', 'Over the last six months.', 'Progressive.'],
      ['Any mood changes?', 'I get angry fast now.', 'Psychiatric symptoms.'],
      ['Has anyone in the family had liver problems?', 'My sister had hepatitis nobody explained.', 'Autosomal recessive.'],
      ['Any yellow skin or belly swelling?', 'No.', 'Compensated so far.'],
      ['Any drooling or trouble speaking?', 'My speech is a bit slurred.', 'Neurologic involvement.'],
    ],
  },
  exam: {
    text: 'The hepatologist examines Thaddeus.',
    f: [['Eyes (slit lamp)', 'Golden-brown ring at the edge of the cornea', 'abnormal'], ['Hands', 'Tremor worse when holding arms out', 'abnormal'], ['Speech', 'Mildly slurred', 'abnormal'], ['Liver', 'Slightly enlarged', 'abnormal'], ['Spleen', 'Tip felt', 'note']],
    junior: ['What is the ring in his eyes made of?', [
      ['Copper deposited in the cornea', 'Right. Kayser-Fleischer rings.', true],
      ['Iron', 'Not this.'],
      ['Cholesterol', 'That’s an arcus, different.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Wilson disease with hepatic and neuropsychiatric involvement and Kayser-Fleischer rings', 'Correct.', true],
      ['Autoimmune hepatitis', 'Doesn’t explain neuro signs or KF rings.'],
      ['Essential tremor', 'Doesn’t explain liver disease.'],
    ]],
  },
  model: {
    junior: {
      layers: [['gene', 'ATP7B gene doesn’t work', 'From both parents.'], ['copper', 'The liver can’t send copper into bile', 'Copper builds up.'], ['liver', 'Copper damages the liver', 'High liver tests.'], ['brain', 'Copper spills into brain and eyes', 'Tremor, mood, eye rings.']],
      clues: [['sister', 'Sister had unexplained hepatitis', 'gene', 'Inherited.'], ['ring', 'Eye rings', 'brain', 'Copper in eyes.'], ['tremor', 'Tremor', 'brain', 'Copper in brain.'], ['urine', 'High urine copper', 'copper', 'Overflow.'], ['cp', 'Low ceruloplasmin', 'copper', 'Copper not loaded.']],
      wrap: 'Thaddeus’s ATP7B gene doesn’t work, so his liver can’t send copper into bile. Copper builds up and damages his liver, then spills into his brain and eyes.',
    },
    senior: {
      layers: [['atp7b', 'Biallelic ATP7B variants', 'Copper-transporting ATPase.'], ['excr', 'Impaired biliary copper excretion and ceruloplasmin loading', 'Low ceruloplasmin.'], ['hep', 'Hepatic copper toxicity', 'Hepatitis to cirrhosis to failure.'], ['cns', 'Basal ganglia deposition', 'Tremor, dysarthria, psychiatric.']],
      clues: [['cerul', 'Ceruloplasmin 8', 'excr', 'Low.'], ['u24', '24-h urine copper 220 µg', 'excr', 'High.'], ['kf', 'KF rings', 'cns', 'Nearly always with neuro disease.'], ['mri', 'Basal ganglia changes on MRI', 'cns', 'Deposition.'], ['bx', 'Liver copper high', 'hep', 'Confirms.']],
      wrap: 'Your model predicts stabilization with chelation (penicillamine or trientine) or zinc, a low-copper diet, and screening of siblings; neurologic symptoms may briefly worsen when chelation starts.',
    },
  },
  ddx: {
    junior: { options: [
      ['wilson', 'Copper buildup (Wilson disease)', 'leading', 'Liver, tremor, eye rings, sister affected.'],
      ['aih', 'Autoimmune hepatitis', 'possible', 'Liver only.'],
      ['drugs', 'Drug or substance use', 'possible', 'Can change mood and grades.'],
    ] },
    senior: { options: [
      ['wd', 'Wilson disease', 'leading', 'Classic.'],
      ['aih', 'Autoimmune hepatitis', 'possible', 'Autoantibodies, IgG.'],
      ['psc', 'Primary sclerosing cholangitis', 'possible', 'Cholestatic.'],
      ['subs', 'Substance use', 'possible', 'Toxicology.'],
      ['hd', 'Juvenile Huntington disease', 'unlikely', 'No liver involvement.'],
    ] },
  },
  labs: { r: [
    ['ALT', '120', 'U/L', '<40', 'high'],
    ['Ceruloplasmin', '8', 'mg/dL', '20–40', 'low'],
    ['24-hour urine copper', '220', 'µg/day', '<40', 'high'],
    ['Slit-lamp exam', 'Kayser-Fleischer rings', '', '—', 'abnormal'],
    ['ATP7B gene', 'Two pathogenic variants', '', '—', 'abnormal'],
  ] },
  decision: {
    junior: ['What helps Thaddeus?', [
      ['Medicine to remove copper, a low-copper diet and testing his siblings', 'Exactly. Treatment can stop and partly reverse damage.', true],
      ['Copper supplements', 'He has too much.'],
      ['Only school support', 'He needs medical treatment.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Chelation with trientine or penicillamine (start low, increase slowly), then zinc maintenance; avoid high-copper foods; screen siblings; neuropsychiatric support; transplant only for fulminant failure', 'Correct.', true],
      ['Stop treatment once symptoms improve', 'Lifelong therapy needed.'],
      ['Steroids for hepatitis', 'Not the cause.'],
    ]],
    wrap: 'Thaddeus starts trientine. Over a year his tremor eases and his grades recover. His younger brother is tested and starts zinc before any symptoms.',
  },
  debrief: {
    science: 'The ATP7B pump moves copper into bile and loads it onto ceruloplasmin. When it fails, copper builds up first in the liver, then overflows into the brain, eyes and other organs.',
    pearl: 'Any child over 3 with unexplained liver disease, or a teen with liver plus neuropsychiatric symptoms: check ceruloplasmin and urine copper.',
    uncertainty: 'No single test is perfect; diagnosis uses a combination score.',
    human: 'Thaddeus had been labeled as “not trying.” A diagnosis changed how teachers saw him.',
    closing: 'Behavior changes can have a biological cause.',
  },
  founder: 'Teaching point: copper metabolism, multisystem genetic disease. Pairs with A1AT case for inherited liver disease.',
});

export const A1AT = makeCase({
  code: 'CASE-211', slug: 'a1at', room: 'newborn-nursery',
  title: 'The Protein That Got Stuck', summary: 'Six-week-old Lucan is still jaundiced, slow to grow and had bleeding from a heel prick that wouldn’t stop. A protein meant to protect his lungs is stuck in his liver.',
  specialty: 'Pediatric Hepatology', system: GI, minutes: [15, 25],
  patient: { name: 'Baby Lucan Sorensen', age: '6 weeks', concern: 'Prolonged jaundice, poor weight gain, bleeding', interests: [] },
  art: 'a 6-week-old white Scandinavian baby boy with yellow skin sleeping in a newborn care bassinet, a small bandage on his heel, a hepatologist reviewing a lab printout with his parents',
  opening: {
    scene: 'Lucan was small for his age at birth and has stayed jaundiced. His heel prick for newborn screening bled for a long time. His stools are pale yellow. His grandfather had emphysema at 45 without smoking.',
    dialogue: 'Grandpa’s lungs failed young. Could this be related?',
    narrator: 'One inherited protein problem can harm a baby’s liver and an adult’s lungs.',
    narratorRole: 'Pediatric hepatologist',
    speaker: 'Lucan’s father',
  },
  history: {
    min: 3, speaker: 'Lucan’s father',
    q: [
      ['What color are the stools?', 'Pale yellow, sometimes lighter.', 'Partial cholestasis.'],
      ['Any bleeding?', 'The heel prick bled for a long time.', 'Vitamin K deficiency from cholestasis.'],
      ['Did he get vitamin K at birth?', 'Yes.', 'Still deficient due to malabsorption.'],
      ['Family history of lung or liver disease?', 'Grandpa had emphysema at 45, never smoked.', 'A1AT deficiency.'],
      ['Is he gaining weight?', 'Slowly.', 'Fat malabsorption.'],
    ],
  },
  exam: {
    text: 'The hepatologist examines Lucan.',
    f: [['Skin', 'Jaundiced', 'abnormal'], ['Liver', 'Enlarged, firm', 'abnormal'], ['Weight', 'Below 3rd percentile', 'low'], ['Heel', 'Small bruise at prick site', 'note']],
    junior: ['How can one protein problem cause both liver and lung disease?', [
      ['The misshapen protein gets stuck in the liver (damaging it) and doesn’t reach the lungs to protect them', 'Right. Two problems from one protein.', true],
      ['It’s a coincidence', 'They’re linked.'],
      ['Grandpa caught it from smoking', 'He never smoked.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Neonatal cholestasis from alpha-1 antitrypsin deficiency (PiZZ) with vitamin K–responsive coagulopathy', 'Correct.', true],
      ['Biliary atresia', 'Must be excluded; A1AT phenotype distinguishes.'],
      ['Cystic fibrosis liver disease', 'Check sweat test if unclear.'],
    ]],
  },
  model: {
    junior: {
      layers: [['gene', 'A changed SERPINA1 gene', 'Z variant.'], ['fold', 'The protein folds wrong', 'Gets stuck.'], ['liver', 'Stuck protein damages the liver', 'Jaundice, cholestasis.'], ['lung', 'Too little reaches the lungs', 'Later lung damage.']],
      clues: [['gramps', 'Grandpa’s early emphysema', 'lung', 'Lung effect.'], ['jaundice', 'Long-lasting jaundice', 'liver', 'Liver injury.'], ['low', 'Low A1AT level', 'fold', 'Not released.'], ['zz', 'ZZ phenotype', 'gene', 'Inherited.'], ['bleed', 'Bleeding heel', 'liver', 'Vitamin K not absorbed.']],
      wrap: 'Lucan inherited a changed gene that makes alpha-1 antitrypsin fold wrong. It gets stuck in his liver, damaging it, and too little reaches his lungs, which can cause lung disease later.',
    },
    senior: {
      layers: [['z', 'PiZZ (Glu342Lys)', 'Polymerization in ER.'], ['gain', 'Hepatic gain-of-function toxicity', 'PAS-positive globules.'], ['loss', 'Pulmonary loss-of-function', 'Unopposed neutrophil elastase.'], ['vit', 'Cholestasis and vitamin K deficiency', 'Prolonged INR.']],
      clues: [['a1at', 'Serum A1AT 25 mg/dL', 'loss', 'Low.'], ['pi', 'PiZZ phenotype', 'z', 'Diagnostic.'], ['inr', 'INR 2.1, corrects with vitamin K', 'vit', 'Malabsorption.'], ['db', 'Direct bilirubin 3.5', 'gain', 'Cholestasis.'], ['fh', 'Grandfather emphysema', 'loss', 'Family.']],
      wrap: 'Your model predicts that most infants’ cholestasis improves, but some progress to cirrhosis; lifelong smoke avoidance protects the lungs.',
    },
  },
  ddx: {
    junior: { options: [
      ['a1at', 'Alpha-1 antitrypsin deficiency', 'leading', 'Long jaundice, grandpa’s lungs.'],
      ['ba', 'Biliary atresia', 'cantmiss', 'Needs urgent surgery if present.'],
      ['cf', 'Cystic fibrosis', 'possible', 'Can affect liver and lungs.'],
    ] },
    senior: { options: [
      ['a1at', 'A1AT deficiency (PiZZ)', 'leading', 'Classic.'],
      ['ba', 'Biliary atresia', 'cantmiss', 'Exclude.'],
      ['alagille', 'Alagille syndrome', 'possible', 'Facial features, heart murmur.'],
      ['pfic', 'PFIC', 'possible', 'Low GGT types.'],
      ['cf', 'Cystic fibrosis', 'possible', 'Sweat test.'],
    ] },
  },
  labs: { r: [
    ['Direct bilirubin', '3.5', 'mg/dL', '<1.0', 'high'],
    ['INR', '2.1 (1.1 after vitamin K)', '', '0.9–1.2', 'high'],
    ['Alpha-1 antitrypsin level', '25', 'mg/dL', '90–200', 'low'],
    ['A1AT phenotype', 'PiZZ', '', 'PiMM', 'abnormal'],
    ['Ultrasound', 'Gallbladder present, no triangular cord', '', '—', 'normal'],
  ] },
  decision: {
    junior: ['What helps Lucan?', [
      ['Vitamins A, D, E and K, special formula for growth, liver follow-up and keeping him away from smoke', 'Exactly. Protect his liver now and lungs later.', true],
      ['Surgery to unblock ducts', 'Ducts aren’t blocked.'],
      ['Nothing', 'He needs nutrition and vitamins.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Fat-soluble vitamin supplementation, MCT formula, ursodiol, monitor for portal hypertension, transplant referral if failure, strict smoke avoidance, test family members', 'Correct.', true],
      ['A1AT augmentation infusions for the liver', 'Augmentation doesn’t help liver disease.'],
      ['Kasai procedure', 'For biliary atresia.'],
    ]],
    wrap: 'Lucan’s jaundice fades by 5 months and he catches up on growth. His family makes their home smoke-free and his father learns he’s a carrier.',
  },
  debrief: {
    science: 'Alpha-1 antitrypsin is made in the liver and travels to the lungs to block an enzyme that breaks down tissue. The Z variant folds badly and gets stuck in liver cells, harming the liver, while too little reaches the lungs.',
    pearl: 'Neonatal cholestasis workup includes A1AT phenotype. Family history of early emphysema without smoking is a clue.',
    uncertainty: 'Why only some PiZZ infants develop severe liver disease is unknown. New therapies to reduce the stuck protein are being tested.',
    human: 'Lucan’s family learned why grandpa got sick so young. One diagnosis explained two generations.',
    closing: 'A protein in the wrong place can do harm in two ways.',
  },
  founder: 'Teaching point: protein folding, gain vs loss of function. Pairs with Aurelio (biliary atresia).',
});

export const MALROTATION = makeCase({
  code: 'CASE-212', slug: 'malrotation', room: 'emergency-department', emergency: true,
  title: 'Green Vomit', summary: 'Ten-day-old Alessandro was feeding well until this morning. Now he’s vomiting bright green. Green vomit in a baby is a surgical emergency until proven otherwise.',
  specialty: 'Pediatric Surgery', system: GI, minutes: [15, 25],
  patient: { name: 'Baby Alessandro Bianchi', age: '10 days', concern: 'Bright green vomiting', interests: [] },
  art: 'a 10-day-old Italian baby boy lying in an emergency department warmer with a nasogastric tube, a burp cloth with green stain set aside, a pediatric surgeon and radiologist looking at an upper GI contrast image, worried parents',
  opening: {
    scene: 'Alessandro was born healthy and feeding well. This morning he vomited three times, each bright green. He’s now fussy and his belly looks a bit full. He passed a normal stool yesterday.',
    dialogue: 'It’s green, like grass. He’s never thrown up like this.',
    narrator: 'Bilious vomiting in a newborn may mean the intestine has twisted and is losing its blood supply. Minutes matter.',
    narratorRole: 'Pediatric surgeon',
    speaker: 'Alessandro’s father',
  },
  history: {
    min: 3, speaker: 'Alessandro’s father',
    q: [
      ['What color is the vomit?', 'Bright green.', 'Bilious: blockage beyond the bile duct entry.'],
      ['Has he pooped?', 'Yesterday, normal.', 'Normal stool doesn’t rule out volvulus.'],
      ['Any blood in the stool?', 'Not yet.', 'Blood suggests bowel ischemia.'],
      ['Is he feeding?', 'He tries, then vomits.', 'Obstruction.'],
      ['Was the pregnancy normal?', 'Yes.', 'No prenatal clue.'],
    ],
  },
  exam: {
    text: 'The emergency physician examines Alessandro.',
    f: [['Heart rate', '182', 'high'], ['Belly', 'Mildly full, tender', 'abnormal'], ['Color', 'Pale', 'note'], ['Capillary refill', '3 seconds', 'note'], ['Stool', 'None now', 'note']],
    junior: ['Why is green vomit in a baby an emergency?', [
      ['It can mean the intestine is twisted and losing blood flow', 'Right. Call surgery right away.', true],
      ['It means he ate too much', 'No.'],
      ['It’s normal spit-up', 'Spit-up isn’t green.'],
    ]],
    senior: ['What is the next step?', [
      ['Urgent surgical consult and an upper GI contrast study to look for malrotation with midgut volvulus; NG decompression and IV fluids', 'Correct.', true],
      ['Discharge with reflux medicine', 'Dangerous.'],
      ['Wait for blood in stool', 'That’s a late sign.'],
    ]],
  },
  model: {
    junior: {
      layers: [['rotate', 'Intestines didn’t rotate normally before birth', 'Malrotation.'], ['narrow', 'They hang on a narrow stalk', 'Easy to twist.'], ['twist', 'The bowel twisted (volvulus)', 'Blocks food and blood.'], ['danger', 'Without blood, bowel can die', 'Emergency.']],
      clues: [['green', 'Green vomit', 'twist', 'Blockage past bile entry.'], ['ugi', 'Corkscrew on contrast study', 'twist', 'Twisted duodenum.'], ['dj', 'Bowel junction in the wrong place', 'rotate', 'Malrotation.'], ['hr', 'Fast heart rate', 'danger', 'Stress.'], ['tender', 'Tender belly', 'danger', 'Ischemia.']],
      wrap: 'Alessandro’s intestines didn’t rotate normally before birth, so they hung on a narrow stalk and twisted. The twist blocks food and blood, causing green vomit and risking the bowel.',
    },
    senior: {
      layers: [['malrot', 'Incomplete intestinal rotation', 'Narrow mesenteric base.'], ['volv', 'Midgut volvulus around SMA', 'Clockwise twist.'], ['isch', 'Mesenteric ischemia', 'Necrosis within hours.'], ['ladd', 'Ladd bands', 'Duodenal obstruction.']],
      clues: [['bil', 'Bilious emesis', 'volv', 'Obstruction distal to ampulla.'], ['ugil', 'Abnormal DJ flexure position, corkscrew', 'malrot', 'Diagnostic.'], ['lact', 'Lactate 3.2', 'isch', 'Ischemia.'], ['xr', 'Paucity of distal gas', 'volv', 'Obstruction.'], ['us', 'Whirlpool sign', 'volv', 'Supports.']],
      wrap: 'Your model predicts bowel salvage with emergency Ladd procedure; delay risks short bowel syndrome or death.',
    },
  },
  ddx: {
    junior: { options: [
      ['volv', 'Twisted intestine (malrotation with volvulus)', 'leading', 'Green vomit in a newborn.'],
      ['reflux', 'Reflux', 'unlikely', 'Reflux isn’t green.'],
      ['infect', 'Stomach bug', 'possible', 'Doesn’t usually cause green vomit in newborns.'],
    ] },
    senior: { options: [
      ['mv', 'Malrotation with midgut volvulus', 'leading', 'Must exclude urgently.'],
      ['da', 'Duodenal atresia', 'possible', 'Usually from day 1; double bubble.'],
      ['hirsch', 'Hirschsprung enterocolitis', 'possible', 'Delayed meconium, distension.'],
      ['nec', 'NEC', 'possible', 'Preterm, pneumatosis.'],
      ['sepsis', 'Sepsis with ileus', 'possible', 'Fever, labs.'],
    ] },
  },
  labs: { r: [
    ['Upper GI contrast', 'Duodenojejunal junction right of midline with corkscrew appearance', '', '—', 'abnormal'],
    ['Lactate', '3.2', 'mmol/L', '<2', 'high'],
    ['Abdominal X-ray', 'Gas in stomach and duodenum, little distal gas', '', '—', 'abnormal'],
  ] },
  decision: {
    junior: ['What does Alessandro need now?', [
      ['Emergency surgery to untwist the bowel and fix its position', 'Exactly. Every minute counts.', true],
      ['Change formula', 'Not the problem.'],
      ['Observe overnight', 'Too risky.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['NG decompression, IV fluids and antibiotics, emergency Ladd procedure (detorsion, divide bands, widen mesentery, appendectomy), second-look surgery if bowel viability uncertain', 'Correct.', true],
      ['CT first, surgery tomorrow', 'Delay risks bowel loss.'],
      ['Contrast enema to reduce', 'That’s for intussusception.'],
    ]],
    wrap: 'Alessandro goes straight to surgery. The bowel is dusky but pinks up after untwisting. He feeds again in four days.',
  },
  debrief: {
    science: 'Before birth, the intestines rotate and anchor in a set position with a broad base. In malrotation, they don’t, so they hang on a narrow stalk that can twist, cutting off blood to most of the small intestine.',
    pearl: 'Green vomit in an infant is volvulus until proven otherwise. Get surgery and an upper GI study immediately.',
    uncertainty: 'Whether to operate on malrotation found by chance without symptoms is debated.',
    human: 'Alessandro’s father wondered if he should have waited. The team praised him for coming right away.',
    closing: 'Green means go.',
  },
  founder: 'Teaching point: gut rotation embryology. Future SVG: normal vs malrotated gut (original). Atlas: bilious vs nonbilious vomiting algorithm.',
});
