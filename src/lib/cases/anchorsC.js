import { makeCase } from './kit';

// Anchor cases for the Senior Cadet Program units, part C.
// Values are illustrative teaching values. Every case seeds as a draft.

export const KWAME_MALARIA = makeCase({
  code: 'CASE-073', slug: 'kwame-malaria', room: 'infection-immunity-clinic',
  title: 'Fever After the Wedding', summary: 'Kwame came home from a family wedding in Ghana with fevers that come and go. Discover a parasite, and why sickle cell trait evolved.',
  specialty: 'Pediatric Infectious Diseases', system: 'Infection & Immunity', minutes: [20, 30],
  patient: { name: 'Kwame Boateng', age: 15, concern: 'Fevers, chills and headache two weeks after travel', interests: ['Soccer', 'Photography'] },
  art: 'a 15-year-old Black Ghanaian American boy wrapped in a blanket and shivering on a clinic exam table, his mother beside him holding a phone with wedding photos, a doctor looking at a blood smear through a microscope in the background, warm clinic light',
  opening: {
    scene: 'Kwame spent three weeks in Ghana for his cousin’s wedding. Ten days after returning to Philadelphia, he started having shaking chills, then high fevers and drenching sweats every other day. His mom gave him ibuprofen and hoped it was the flu.',
    dialogue: 'I shake so hard my teeth chatter, then I’m burning up, then I’m soaked. Then I feel OK for a day.',
    narrator: 'Fever in a traveler returning from a malaria region is malaria until proven otherwise.',
    narratorRole: 'Travel medicine specialist',
  },
  history: {
    min: 3,
    q: [
      ['Where did you travel and for how long?', 'Kumasi and a village outside it. Three weeks.', 'Sub-Saharan Africa has the highest risk of the most dangerous malaria species.'],
      ['Did you take malaria prevention pills?', 'I took them for the first week, then forgot.', 'Prophylaxis only works if taken before, during and after travel.'],
      ['Were you bitten by mosquitoes?', 'All the time, especially in the evening.', 'Anopheles mosquitoes bite from dusk to dawn.'],
      ['Do you have sickle cell trait?', 'No. My mom does, I think.', 'Sickle cell trait offers partial protection against severe malaria.'],
      ['Are you confused, peeing dark urine or having trouble breathing?', 'No, just weak.', 'Those would be signs of severe malaria.'],
      ['Did anyone else get sick?', 'My cousin had malaria last year.', 'Malaria is common there; it doesn’t spread person to person.'],
    ],
  },
  exam: {
    text: 'The doctor examines Kwame between fevers.',
    f: [['Temperature', '39.6 °C', 'high'], ['Heart rate', '118', 'high'], ['Eyes', 'Slightly yellow', 'abnormal'], ['Spleen', 'Enlarged, tip felt', 'abnormal'], ['Mental status', 'Alert and oriented', 'normal'], ['Breathing', 'Normal', 'normal']],
    junior: ['What is the most important test today?', [
      ['A blood smear to look for malaria parasites inside red blood cells', 'Right. Malaria can turn dangerous in a day, so the test can’t wait.', true],
      ['A flu swab and go home', 'A flu test misses the dangerous diagnosis.'],
      ['Nothing; fevers after travel are normal', 'Never. Fever after travel to a malaria area needs a smear the same day.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Probable falciparum malaria: cyclical fevers, splenomegaly, jaundice and missed prophylaxis; urgent thick and thin smears', 'Correct. Repeat smears every 12 to 24 hours if the first is negative.', true],
      ['Typhoid fever', 'Possible after travel, but cyclical fever with hemolysis favors malaria.'],
      ['Dengue fever', 'Consider, but dengue causes rash and low platelets without cyclical paroxysms.'],
    ]],
  },
  model: {
    junior: {
      layers: [['bite', 'An infected mosquito bit him', 'It injected parasites.'], ['liver', 'Parasites hid in his liver', 'For a week or more, with no symptoms.'], ['rbc', 'Parasites invaded red blood cells', 'Multiplying inside them.'], ['burst', 'Red cells burst together', 'Causing chills and fever in cycles.']],
      clues: [['mosq', 'Many mosquito bites in Ghana', 'bite', 'Mosquitoes carry the parasite.'], ['pills', 'Stopped his prevention pills', 'bite', 'Nothing stopped the parasite.'], ['delay', 'Sick 10 days after coming home', 'liver', 'The liver stage takes time.'], ['cycles', 'Fevers every other day', 'burst', 'Parasites burst out on a schedule.'], ['yellow', 'Yellow eyes', 'rbc', 'Broken red cells release yellow bilirubin.']],
      wrap: 'A mosquito gave Kwame malaria parasites. They grew in his liver, then invaded his red blood cells, bursting them on a schedule that causes cycles of chills and fever.',
    },
    senior: {
      layers: [['spor', 'Sporozoite inoculation', 'Female Anopheles mosquito.'], ['hep', 'Hepatic schizogony', 'Asymptomatic incubation of 7 to 30 days.'], ['eryth', 'Erythrocytic cycle', 'Merozoites invade RBCs and replicate.'], ['lysis', 'Synchronous hemolysis and cytokine release', 'Paroxysms; anemia; jaundice; splenomegaly.'], ['sel', 'Balancing selection', 'HbAS reduces severe malaria, keeping HbS common.']],
      clues: [['bites', 'Dusk mosquito exposure', 'spor', 'Anopheles feeding pattern.'], ['incub', 'Symptoms 10 days after return', 'hep', 'Liver stage.'], ['para', 'Ring forms in RBCs', 'eryth', 'Blood stage.'], ['fever', 'Every-other-day paroxysms', 'lysis', '48-hour cycle.'], ['spleen', 'Splenomegaly', 'lysis', 'Clearing infected cells.'], ['trait', 'Mother with sickle trait', 'sel', 'Trait is common where malaria is.']],
      wrap: 'Your model predicts ring forms on the smear, anemia, low platelets and high bilirubin, and explains why sickle cell trait spread in malaria regions.',
    },
  },
  ddx: {
    junior: { options: [
      ['mal', 'Malaria', 'leading', 'Fevers in cycles after mosquito bites in Ghana.'],
      ['flu', 'The flu', 'possible', 'Causes fever, but not fever every other day with yellow eyes.'],
      ['typhoid', 'Typhoid fever', 'possible', 'Another travel infection from food or water.'],
      ['mening', 'Meningitis', 'cantmiss', 'Fever with a stiff neck or confusion. Kwame is alert.'],
    ] },
    senior: { options: [
      ['pf', 'Plasmodium falciparum malaria', 'leading', 'West Africa, missed prophylaxis, paroxysms.'],
      ['pv', 'P. vivax or ovale malaria', 'possible', 'Can relapse from dormant liver forms.'],
      ['typh', 'Enteric (typhoid) fever', 'possible', 'Sustained fever, relative bradycardia, rose spots.'],
      ['dengue', 'Dengue', 'possible', 'Retro-orbital pain, rash, leukopenia.'],
      ['severe', 'Severe malaria', 'cantmiss', 'Parasitemia above 5%, altered mental status, acidosis, renal failure.'],
    ] },
  },
  labs: { both: true, r: [
    ['Thin blood smear', 'Ring forms, banana-shaped gametocytes', '', 'none', 'abnormal', 'P. falciparum'],
    ['Parasitemia', '2.5', '%', '0', 'high', 'Below the 5% severe threshold'],
    ['Hemoglobin', '10.2', 'g/dL', '13–16', 'low'],
    ['Platelets', '88', '× 10³/µL', '150–450', 'low'],
    ['Total bilirubin', '2.8', 'mg/dL', 'under 1.2', 'high'],
    ['Glucose', '84', 'mg/dL', '70–140', 'normal'],
    ['Hemoglobin electrophoresis', 'HbA only', '', '—', 'note', 'No sickle trait'],
  ] },
  decision: {
    junior: ['What is making Kwame sick?', [
      ['Malaria from a mosquito bite; he needs medicine today', 'Exactly. Caught early, malaria is curable.', true],
      ['The flu', 'The smear shows parasites.'],
      ['He caught it from his cousin', 'Malaria spreads by mosquitoes, not people.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Uncomplicated falciparum malaria: admit, start artemether-lumefantrine, repeat smears to confirm clearance', 'Correct. Admission is reasonable for falciparum in a child to watch for progression.', true],
      ['Chloroquine', 'Widespread resistance in West Africa.'],
      ['Treat only if fever returns', 'Falciparum can become severe within hours.'],
    ]],
    wrap: 'Kwame’s parasites clear in 48 hours. Before his next trip, he sets a phone alarm for his prevention pills and packs a bed net.',
  },
  debrief: {
    science: 'Malaria parasites spend part of their life in mosquitoes and part in people. Inside red cells they multiply and burst out together, causing chills and fever. Sickle cell trait makes infected red cells sickle and get cleared faster, so people with trait survive severe malaria more often. That survival advantage kept the sickle gene common in malaria regions.',
    pearl: 'Fever within a year of travel to a malaria region: ask about travel and get a smear the same day.',
    uncertainty: 'Malaria parasites keep evolving resistance, even to artemisinin in some regions.',
    human: 'Kwame’s family visits Ghana often and many relatives have had malaria. Healers respect what families know while sharing new protections.',
    closing: 'Evolution isn’t only in textbooks. It shaped Kwame’s family tree.',
  },
  founder: 'Anchor case for Senior Unit 5 (Heredity, Probability & Evolution). Teaching point: Plasmodium life cycle and balancing selection for HbS. Pair with the Hardy-Weinberg spreadsheet.',
});

export const LILY_MEASLES = makeCase({
  code: 'CASE-074', slug: 'lily-measles', room: 'infection-immunity-clinic',
  title: 'Three Cs and a Rash', summary: 'Ruthie has a cough, red eyes and a rash that started on her face. Three classmates are sick too. Think like a public health detective.',
  specialty: 'Pediatric Infectious Diseases', system: 'Infection & Immunity', minutes: [20, 30],
  patient: { name: 'Ruthie Hostetler', age: 6, concern: 'High fever, cough, red eyes and a spreading rash', interests: ['Horses', 'Coloring'] },
  art: 'a 6-year-old white girl lying on a clinic bed with red watery eyes and a blotchy red rash on her face and neck, wearing a surgical mask, her mother wearing a mask beside her, a doctor in a gown and N95 mask examining her, a small negative-pressure room',
  opening: {
    scene: 'Ruthie has had a high fever for four days, a hacking cough, a runny nose and red, watery eyes. Yesterday a rash appeared at her hairline and spread down her body. Three children from her small school are also sick. She has never been vaccinated.',
    dialogue: 'Her eyes hurt in the light and the rash keeps spreading. Three kids in her class have it too.',
    narrator: 'Measles is one of the most contagious diseases on Earth. One case is a public health emergency.',
    narratorRole: 'Infectious disease physician',
    speaker: 'Ruthie’s mother',
  },
  history: {
    min: 3,
    speaker: 'Ruthie’s mother',
    q: [
      ['Has Ruthie had any vaccines?', 'No. We weren’t sure they were safe.', 'Two doses of MMR vaccine are about 97% effective against measles.'],
      ['Where did the rash start?', 'At her hairline and face, then down her chest and arms.', 'Head-to-toe spread is classic for measles.'],
      ['Did she have a cough and red eyes before the rash?', 'Yes, for three days before.', 'Cough, coryza (runny nose) and conjunctivitis are the three Cs.'],
      ['Have any classmates traveled recently?', 'One family came back from overseas a month ago.', 'Imported cases spark outbreaks in under-vaccinated communities.'],
      ['Is she breathing hard or very sleepy?', 'She breathes fast when she coughs.', 'Pneumonia is the most common cause of measles deaths in children.'],
      ['Is anyone at home pregnant or a baby?', 'My sister is pregnant and visits every day.', 'Measles is dangerous in pregnancy and for infants.'],
    ],
  },
  exam: {
    text: 'Ruthie is placed in an airborne isolation room. Staff wear N95 masks.',
    f: [['Temperature', '40.1 °C', 'high'], ['Eyes', 'Red, watery, sensitive to light', 'abnormal'], ['Inside cheeks', 'Tiny white spots on red background', 'abnormal'], ['Skin', 'Red blotchy rash merging on face and chest', 'abnormal'], ['Lungs', 'Crackles at the right base', 'abnormal'], ['Oxygen saturation', '94%', 'low']],
    junior: ['What are the tiny white spots inside her cheeks?', [
      ['Koplik spots, a sign that points to measles', 'Right. They look like grains of salt on a red background.', true],
      ['Thrush, a yeast infection', 'Thrush is thicker and wipes off.'],
      ['Canker sores', 'Canker sores are larger and painful.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Clinical measles with Koplik spots and probable pneumonia; airborne isolation and immediate public health notification', 'Correct. Report on suspicion; don’t wait for confirmation.', true],
      ['Kawasaki disease', 'Conjunctivitis and rash overlap, but cough, coryza and Koplik spots point to measles.'],
      ['Scarlet fever', 'Sandpaper rash and strawberry tongue without the three Cs.'],
    ]],
  },
  model: {
    junior: {
      layers: [['spread', 'The virus floats in the air', 'It can stay in a room for 2 hours after a sick person leaves.'], ['noshield', 'Ruthie had no vaccine protection', 'Her immune system hadn’t met it before.'], ['body', 'The virus spreads through her body', 'Fever, cough, red eyes.'], ['rash', 'Rash and lung infection', 'The immune system fights back.']],
      clues: [['class', 'Three classmates sick', 'spread', 'Passed through the air.'], ['vax', 'Never vaccinated', 'noshield', 'No protection.'], ['3c', 'Cough, runny nose, red eyes', 'body', 'The early signs.'], ['kop', 'Koplik spots', 'body', 'A measles fingerprint.'], ['crackle', 'Crackles in the lung', 'rash', 'Pneumonia.']],
      wrap: 'Measles traveled through the air at Ruthie’s school. With no vaccine protection, the virus spread through her body, causing fever, the three Cs, a rash and pneumonia.',
    },
    senior: {
      layers: [['air', 'Airborne transmission (R0 12 to 18)', 'Highest transmissibility of common viruses.'], ['herd', 'Loss of herd immunity', 'Needs about 95% coverage to stop spread.'], ['vir', 'Viremia and epithelial infection', 'Respiratory tract, conjunctiva, skin.'], ['imm', 'Immune amnesia', 'Measles erases prior immune memory.'], ['comp', 'Complications', 'Pneumonia, encephalitis, SSPE years later.']],
      clues: [['import', 'Imported case from travel', 'air', 'Seeds an outbreak.'], ['cluster', 'Undervaccinated school', 'herd', 'Coverage below threshold.'], ['prod', 'Prodrome then rash', 'vir', 'Classic timeline.'], ['pneu', 'Crackles, SpO₂ 94%', 'comp', 'Viral or secondary bacterial pneumonia.'], ['future', 'Risk of later infections', 'imm', 'Immune memory loss.']],
      wrap: 'Your model predicts positive measles PCR and IgM, low vitamin A, and further cases among unvaccinated contacts unless exposure prophylaxis is given within 72 hours.',
    },
  },
  ddx: {
    junior: { options: [
      ['measles', 'Measles', 'leading', 'Three Cs, Koplik spots and a head-to-toe rash.'],
      ['rubella', 'Rubella (German measles)', 'possible', 'Milder, with swollen glands behind the ears.'],
      ['roseola', 'Roseola', 'unlikely', 'Rash appears after the fever goes away, mostly in babies.'],
      ['kawasaki', 'Kawasaki disease', 'cantmiss', 'Long fever, red eyes and rash, but no cough or Koplik spots.'],
    ] },
    senior: { options: [
      ['measles', 'Measles (rubeola)', 'leading', 'Classic prodrome and exanthem.'],
      ['kawasaki', 'Kawasaki disease', 'cantmiss', 'Overlaps; Koplik spots and cough argue against.'],
      ['scarlet', 'Scarlet fever', 'possible', 'Sandpaper rash after strep pharyngitis.'],
      ['drug', 'Drug eruption', 'possible', 'Morbilliform rash after a new medicine.'],
      ['adeno', 'Adenovirus', 'possible', 'Conjunctivitis and pharyngitis; can mimic.'],
    ] },
  },
  labs: { r: [
    ['Measles PCR (throat swab)', 'Positive', '', 'negative', 'abnormal'],
    ['Measles IgM', 'Positive', '', 'negative', 'abnormal'],
    ['Vitamin A level', 'Low', '', 'normal', 'low'],
    ['Chest X-ray', 'Right lower lobe opacity', '', '—', 'abnormal'],
    ['White blood cells', '3.8', '× 10³/µL', '5–14.5', 'low'],
  ] },
  decision: {
    junior: ['What should happen for Ruthie and her community?', [
      ['Treat Ruthie, report the outbreak, and offer vaccines and protection to people she exposed', 'Exactly. One patient, a whole community of care.', true],
      ['Treat Ruthie quietly and send her back to school when the rash fades', 'Others are still at risk, including her pregnant aunt.'],
      ['Give antibiotics to kill the virus', 'Antibiotics don’t kill viruses.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Admit with airborne isolation, give vitamin A, treat pneumonia supportively; notify public health; MMR within 72 hours or immune globulin within 6 days for susceptible contacts', 'Correct.', true],
      ['Ribavirin for all cases', 'Not routinely recommended.'],
      ['MMR for her pregnant aunt', 'MMR is a live vaccine and is contraindicated in pregnancy; she would receive immune globulin if not immune.'],
    ]],
    wrap: 'Ruthie recovers after a week in the hospital. The health department holds a vaccine clinic at her school. Ruthie’s mother decides to vaccinate her younger son.',
  },
  debrief: {
    science: 'Vaccines teach the immune system to recognize a germ before it ever causes disease. When enough of a community is immune, a virus can’t find enough new hosts to keep spreading. That’s herd immunity. Measles spreads so easily that about 95% of people need to be immune.',
    pearl: 'Fever plus cough, runny nose and red eyes, followed by a rash spreading from the face down: think measles. Isolate and report.',
    uncertainty: 'Vaccine hesitancy has many roots. Listening with respect changes more minds than arguing.',
    human: 'Ruthie’s mother loves her children and wanted to keep them safe. Healers meet families where they are.',
    closing: 'Public health protects people you will never meet.',
  },
  founder: 'Anchor case for Senior Unit 6 (Ecosystems, Environment & Public Health). Teaching point: R0, herd immunity, outbreak response. Run the herd-immunity simulation.',
});

export const ZOE_APAP = makeCase({
  code: 'CASE-075', slug: 'zoe-acetaminophen', room: 'emergency-department', emergency: true, seniorOnly: true,
  title: 'Two Medicines, One Ingredient', summary: 'Valeria took cold medicine and pain pills for days. Both had acetaminophen. Learn how the liver handles a drug, and how one antidote works.',
  specialty: 'Medical Toxicology', system: 'Emergency & Resuscitation', minutes: [20, 30],
  patient: { name: 'Valeria Castillo', age: 17, concern: 'Nausea and right-sided belly pain after a bad cold', interests: ['Debate team', 'Volleyball'] },
  art: 'a 17-year-old Latina teenage girl in an emergency room bed looking pale and nauseated, holding a plastic basin, two boxes of over-the-counter medicine on the tray table beside her, her father reading the labels, a nurse hanging an IV bag, soft ER light',
  opening: {
    scene: 'Valeria had a terrible cold before finals. For four days she took a “severe cold and flu” syrup every 4 hours and extra-strength pain pills for her headache. Today she can’t stop vomiting and her right upper belly aches.',
    dialogue: 'I just wanted to feel well enough to study. I followed the boxes... I think.',
    narrator: 'Acetaminophen is safe at the right dose and dangerous above it. Many products contain it, and doses add up.',
    narratorRole: 'Medical toxicologist',
  },
  history: {
    min: 3,
    q: [
      ['What medicines did you take, and how often?', 'The cold syrup every 4 hours, and two extra-strength pain pills three or four times a day.', 'Both contain acetaminophen. Together she took far more than the daily maximum.'],
      ['Did you know both had acetaminophen?', 'No. One said “APAP” on the label. I didn’t know what that meant.', 'Acetaminophen appears under several names, including APAP and paracetamol.'],
      ['Have you been eating?', 'Barely, for four days.', 'Fasting lowers the liver’s glutathione, making acetaminophen more toxic.'],
      ['Did you take anything to hurt yourself?', 'No, I promise. I just wanted to stop feeling sick.', 'Always ask privately and directly. Here, the overdose was unintentional.'],
      ['Do you drink alcohol?', 'No.', 'Alcohol use also increases liver risk.'],
    ],
  },
  exam: {
    text: 'The doctor examines Valeria.',
    f: [['Heart rate', '104', 'high'], ['Eyes', 'Not yellow yet', 'normal'], ['Belly', 'Tender below the right ribs', 'abnormal'], ['Mental status', 'Alert, oriented', 'normal'], ['Skin', 'No bruising', 'normal']],
    junior: ['Why does her right upper belly hurt?', [
      ['Her liver is injured from too much acetaminophen', 'Right. The liver sits under the right ribs.', true],
      ['She has appendicitis', 'Appendix pain is usually lower right.'],
      ['She pulled a muscle coughing', 'Possible, but her history points to the liver.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Repeated supratherapeutic acetaminophen ingestion with probable hepatotoxicity; check APAP level and liver enzymes; start NAC', 'Correct. The nomogram does not apply to repeated ingestions.', true],
      ['Viral hepatitis', 'Possible, but the dose history is the leading explanation.'],
      ['Gallbladder disease', 'Consider, but the medicine history comes first.'],
    ]],
  },
  model: {
    junior: {
      layers: [['dose', 'Too much acetaminophen added up', 'From two different products.'], ['liver', 'The liver turns some of it into a toxic chemical', 'Normally a protector cleans it up.'], ['used', 'The protector ran out', 'Not eating made it run low.'], ['injury', 'Liver cells were injured', 'Pain, vomiting.']],
      clues: [['two', 'Cold syrup plus pain pills', 'dose', 'Same ingredient, double dose.'], ['apap', 'Didn’t know APAP meant acetaminophen', 'dose', 'Label confusion.'], ['fast', 'Barely ate for four days', 'used', 'Less protector available.'], ['pain', 'Right upper belly pain', 'injury', 'The liver is hurting.'], ['vomit', 'Vomiting', 'injury', 'A sign of liver stress.']],
      wrap: 'Valeria took acetaminophen from two products. Her liver changed some of it into a toxic chemical, and because she hadn’t eaten, her liver’s protector ran out, so liver cells were injured.',
    },
    senior: {
      layers: [['metab', 'Metabolism: glucuronidation and sulfation', 'Most of a normal dose becomes harmless.'], ['cyp', 'CYP2E1 pathway produces NAPQI', 'A small toxic fraction.'], ['gsh', 'Glutathione depletion', 'Overdose and fasting exhaust stores.'], ['necro', 'Centrilobular hepatocyte necrosis', 'Zone 3 injury; AST and ALT rise.'], ['nac', 'NAC replenishes glutathione', 'Most protective early, still helpful late.']],
      clues: [['supra', 'Repeated supratherapeutic doses', 'cyp', 'More substrate.'], ['fasting', 'Four days of poor intake', 'gsh', 'Less glutathione.'], ['ruq', 'RUQ tenderness', 'necro', 'Hepatic injury.'], ['lft', 'AST in the thousands', 'necro', 'Hepatocellular damage.'], ['level', 'Detectable APAP level', 'nac', 'Indication for NAC.']],
      wrap: 'Your model predicts very high AST and ALT, a rising INR if injury is severe, and improvement with N-acetylcysteine.',
    },
  },
  ddx: {
    junior: { options: [
      ['apap', 'Liver injury from too much acetaminophen', 'leading', 'Two products with the same ingredient.'],
      ['hep', 'A liver virus (hepatitis)', 'possible', 'Can cause the same symptoms.'],
      ['flu', 'Stomach flu', 'possible', 'Doesn’t explain liver pain.'],
      ['gall', 'Gallbladder problem', 'possible', 'Pain in the same area.'],
    ] },
    senior: { options: [
      ['apap', 'Acetaminophen hepatotoxicity (repeated supratherapeutic ingestion)', 'leading', 'Dose history plus symptoms.'],
      ['viral', 'Acute viral hepatitis', 'possible', 'Check hepatitis A, B, C serologies.'],
      ['intent', 'Intentional ingestion', 'cantmiss', 'Always screen privately for self-harm.'],
      ['coing', 'Co-ingestion', 'cantmiss', 'Check salicylate level and ECG on every ingestion.'],
      ['chole', 'Cholecystitis', 'possible', 'Ultrasound if enzymes don’t explain it.'],
    ] },
  },
  labs: { r: [
    ['Acetaminophen level', '42', 'mcg/mL', 'under 20 therapeutic', 'high'],
    ['AST', '2,850', 'U/L', 'under 40', 'high'],
    ['ALT', '3,410', 'U/L', 'under 40', 'high'],
    ['INR', '1.6', '', '0.9–1.1', 'high'],
    ['Salicylate level', 'Undetectable', '', 'undetectable', 'normal'],
    ['Glucose', '78', 'mg/dL', '70–140', 'normal'],
    ['ECG', 'Sinus tachycardia', '', '—', 'note'],
  ] },
  decision: {
    junior: ['What happened to Valeria?', [
      ['She took too much acetaminophen by accident from two medicines; an antidote can protect her liver', 'Exactly. And now she knows to read every label.', true],
      ['She has the flu', 'Her liver tests show injury from the medicine.'],
      ['Nothing can help now', 'The antidote helps even when started late.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['IV N-acetylcysteine until the APAP level is undetectable and liver enzymes are improving; monitor INR and glucose; consult the liver team', 'Correct. Notify transplant hepatology if INR or acidosis worsen.', true],
      ['Activated charcoal', 'Not useful days after ingestion.'],
      ['Wait for a 4-hour level and use the nomogram', 'The nomogram applies only to a single acute ingestion with a known time.'],
    ]],
    wrap: 'After two days of NAC, Valeria’s enzymes begin to fall. She leads a debate-team project on medicine labels and gives a talk to her school.',
  },
  debrief: {
    science: 'The liver changes most acetaminophen into harmless forms. A small amount becomes a toxic chemical called NAPQI, which the liver neutralizes with glutathione. Too much acetaminophen, or too little glutathione, lets NAPQI damage liver cells. N-acetylcysteine refills glutathione.',
    pearl: 'Check every medicine label for acetaminophen (APAP). Never take two products that both contain it unless a healthcare professional says so.',
    uncertainty: 'Some people develop liver injury at lower doses, especially when fasting. That makes clear labeling and education important.',
    human: 'Valeria felt embarrassed. Accidental overdoses are common and preventable, and they say more about confusing labels than about the person.',
    closing: 'Chemistry happens inside every one of us, every time we take a pill.',
  },
  founder: 'Anchor case for Senior Unit 7 (Chemistry of Life & Medicines). Unintentional ingestion by design. Teaching point: drug metabolism, glutathione, antidotes. Senior track only; always screen privately for self-harm in any ingestion.',
});

export const GRACE_SIADH = makeCase({
  code: 'CASE-076', slug: 'grace-siadh', room: 'childrens-clinic',
  title: 'Too Much Water', summary: 'Chioma is recovering from meningitis when she becomes confused and has a seizure. Her sodium is low. Find out why her body is holding on to water.',
  specialty: 'Pediatric Nephrology', system: 'Kidneys & Urinary Tract', minutes: [20, 30],
  patient: { name: 'Chioma Okonkwo', age: 9, concern: 'Confusion and a seizure while in the hospital', interests: ['Gymnastics', 'Reading mysteries'] },
  art: 'a 9-year-old Nigerian American girl in a hospital bed with an IV in her arm, looking drowsy, her mother holding her hand, a nurse checking a monitor and an IV fluid pump, a get-well card shaped like a gymnast on the table, calm hospital light',
  opening: {
    scene: 'Chioma was admitted three days ago with bacterial meningitis and started IV antibiotics and fluids. This morning she was improving, but this afternoon she became confused, vomited and had a brief seizure.',
    dialogue: 'She was talking and laughing this morning. Now she doesn’t know where she is.',
    narrator: 'Sodium controls where water goes. When sodium falls fast, water rushes into brain cells.',
    narratorRole: 'Pediatric nephrologist',
    speaker: 'Chioma’s mother',
  },
  history: {
    min: 3,
    speaker: 'the nurse and Chioma’s mother',
    prompt: 'Chioma is too drowsy to answer. Ask her nurse and mother. Ask at least 3.',
    q: [
      ['How much IV fluid has she received?', 'Full maintenance rate since admission, plus she’s been drinking a lot of juice.', 'Extra free water adds to the problem when the kidneys can’t get rid of it.', 'Nurse'],
      ['How much is she peeing?', 'Less than expected.', 'Holding on to water reduces urine output.', 'Nurse'],
      ['Has her weight changed?', 'Up 1 kilogram since admission.', 'Weight gain means water retention.', 'Nurse'],
      ['Has she had diarrhea or lost fluid?', 'No.', 'Fluid losses would point to a different cause of low sodium.', 'Mother'],
      ['Has her fever come back?', 'No fever since yesterday.', 'Worsening infection could also cause confusion.', 'Nurse'],
    ],
  },
  exam: {
    text: 'The team examines Chioma after the seizure stops.',
    f: [['Mental status', 'Drowsy, confused', 'abnormal'], ['Blood pressure', '108/66', 'normal'], ['Swelling', 'None', 'normal'], ['Mucous membranes', 'Moist', 'normal'], ['Neck', 'Mild stiffness, improving', 'note']],
    junior: ['She has no swelling and isn’t dehydrated. What does her low sodium mean?', [
      ['Her body is holding on to too much water, which dilutes her sodium', 'Right. There’s plenty of sodium; there’s just too much water mixed in.', true],
      ['She isn’t eating enough salt', 'Diet is rarely the cause in a hospital patient.'],
      ['She lost salt from sweating', 'She hasn’t had big losses.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Euvolemic hyponatremia with seizure, likely SIADH from meningitis, worsened by hypotonic fluids', 'Correct. Symptomatic hyponatremia needs hypertonic saline now.', true],
      ['Cerebral salt wasting', 'Possible after brain injury, but she is not volume depleted.'],
      ['Hypovolemic hyponatremia', 'No losses; moist membranes and weight gain.'],
    ]],
  },
  act: {
    title: 'Treat the seizure, fix the sodium',
    junior: {
      prompt: 'Put the steps in order.',
      steps: [['Keep her safe and breathing during the seizure', 'Airway first.'], ['Check her sodium right away', 'Find the cause.'], ['Give a small amount of extra-salty IV fluid', 'Pulls water out of brain cells.'], ['Cut back on the extra water', 'Stop adding to the problem.'], ['Raise sodium slowly after that', 'Too fast can hurt the brain too.']],
      distractors: [['Give more plain water', 'That makes it worse.'], ['Fix it as fast as possible all the way', 'Correcting too fast is dangerous.']],
    },
    senior: {
      prompt: 'Order the management.',
      steps: [['Stabilize airway; treat seizure', 'ABCs and benzodiazepine if ongoing.'], ['Stat sodium, serum and urine osmolality, urine sodium', 'Confirm and classify.'], ['3% saline bolus for symptomatic hyponatremia', 'Raise sodium 4 to 6 mmol/L quickly to stop seizures.'], ['Fluid restriction; switch to isotonic fluids', 'Treat SIADH.'], ['Limit correction to about 8 to 10 mmol/L per 24 hours', 'Prevents osmotic demyelination.']],
      distractors: [['Rapid full correction to 140', 'Risk of osmotic demyelination.'], ['Continue hypotonic maintenance fluids', 'Worsens hyponatremia.']],
    },
  },
  model: {
    junior: {
      layers: [['brain', 'Meningitis irritated her brain', 'The brain sends a “save water” signal.'], ['adh', 'Too much save-water hormone (ADH)', 'The kidneys hold on to water.'], ['dilute', 'Sodium gets diluted', 'Same salt, more water.'], ['swell', 'Water moves into brain cells', 'Brain cells swell, causing confusion and seizure.']],
      clues: [['mening', 'Meningitis', 'brain', 'The trigger.'], ['urine', 'Peeing less', 'adh', 'Kidneys keeping water.'], ['weight', 'Weight up 1 kg', 'dilute', 'Extra water in her body.'], ['juice', 'IV fluids plus lots of juice', 'dilute', 'More water added.'], ['seizure', 'Seizure and confusion', 'swell', 'Swollen brain cells.']],
      wrap: 'Meningitis made Chioma’s brain release too much ADH. Her kidneys held on to water, diluting her sodium, and water moved into her brain cells, causing confusion and a seizure.',
    },
    senior: {
      layers: [['cns', 'CNS insult', 'Meningitis stimulates nonosmotic ADH release.'], ['siadh', 'Inappropriate ADH', 'Concentrated urine despite low serum osmolality.'], ['h2o', 'Free-water retention', 'Euvolemic hyponatremia.'], ['osm', 'Osmotic shift', 'Water moves into neurons; cerebral edema.']],
      clues: [['menin', 'Bacterial meningitis', 'cns', 'Known cause.'], ['uosm', 'Urine osmolality 520', 'siadh', 'Inappropriately concentrated.'], ['una', 'Urine sodium 60', 'siadh', 'Not sodium-avid.'], ['sna', 'Serum sodium 121', 'h2o', 'Dilutional.'], ['sz', 'Seizure', 'osm', 'Cerebral edema.']],
      wrap: 'Your model predicts low serum osmolality, inappropriately concentrated urine with high urine sodium, normal thyroid and adrenal function, and improvement with fluid restriction.',
    },
  },
  ddx: {
    junior: { options: [
      ['siadh', 'Too much save-water hormone (SIADH)', 'leading', 'Low sodium without dehydration after meningitis.'],
      ['worse', 'Meningitis getting worse', 'cantmiss', 'Could cause seizures; her fever is gone and she was improving.'],
      ['salt', 'Losing salt in her urine', 'possible', 'Would make her dehydrated.'],
      ['sugar', 'Low blood sugar', 'cantmiss', 'Always check sugar after a seizure.'],
    ] },
    senior: { options: [
      ['siadh', 'SIADH', 'leading', 'Euvolemic, concentrated urine, CNS trigger.'],
      ['csw', 'Cerebral salt wasting', 'possible', 'Hypovolemic with high urine sodium.'],
      ['iatro', 'Iatrogenic hypotonic fluid excess', 'possible', 'Contributes; often together with SIADH.'],
      ['ai', 'Adrenal insufficiency', 'possible', 'Check cortisol if not responding.'],
      ['abscess', 'Brain abscess or empyema', 'cantmiss', 'New seizure in meningitis may need imaging.'],
    ] },
  },
  labs: { r: [
    ['Sodium', '121', 'mmol/L', '135–145', 'low'],
    ['Serum osmolality', '252', 'mOsm/kg', '275–295', 'low'],
    ['Urine osmolality', '520', 'mOsm/kg', 'should be under 100 when serum is low', 'high'],
    ['Urine sodium', '60', 'mmol/L', '—', 'high'],
    ['Glucose', '96', 'mg/dL', '70–140', 'normal'],
    ['TSH', 'Normal', '', 'normal', 'normal'],
    ['Morning cortisol', 'Normal', '', 'normal', 'normal'],
  ] },
  decision: {
    junior: ['What explains Chioma’s seizure?', [
      ['Her body held on to too much water, so her sodium got too low', 'Exactly. Careful treatment fixes it.', true],
      ['Her meningitis came back', 'She was improving and has no fever.'],
      ['She has epilepsy', 'The seizure has a clear cause.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['SIADH from meningitis: hypertonic saline for symptoms, then fluid restriction and isotonic fluids, with slow correction', 'Correct.', true],
      ['Large volumes of normal saline', 'In SIADH, the kidneys excrete the salt and keep the water.'],
      ['Start an antiseizure medicine only', 'Treat the cause.'],
    ]],
    wrap: 'After a small 3% saline bolus, Chioma stops seizing. Her sodium rises slowly over two days, and she goes home on day 10 practicing cartwheels in the hallway.',
  },
  debrief: {
    science: 'Water moves across cell membranes toward the side with more dissolved particles, a process called osmosis. When blood sodium falls, water moves into cells. Brain cells are trapped inside the skull, so even a little swelling causes headache, confusion or seizures.',
    pearl: 'Low sodium plus confusion or seizure is an emergency. Correct it enough to stop symptoms, then slowly.',
    uncertainty: 'The ideal IV fluid for children has been debated for years. Many hospitals now use isotonic fluids for maintenance to prevent cases like this.',
    human: 'Chioma’s mother thought the juice would help. The team explained without blame and added a fluid plan to the whiteboard.',
    closing: 'Chemistry in a beaker and chemistry in a brain follow the same rules.',
  },
  founder: 'Second anchor for Senior Unit 7 (Chemistry of Life & Medicines). Teaching point: osmosis and tonicity, hyponatremia classification, rate of correction.',
});

export const ANDRE_CRASH = makeCase({
  code: 'CASE-077', slug: 'andre-crash', room: 'emergency-department', emergency: true,
  title: 'The Airbag Did Its Job', summary: 'Darnell’s car was hit at an intersection. He walked away, but his belly hurts and his heart is racing. Find the bleeding you can’t see.',
  specialty: 'Trauma Surgery', system: 'Emergency & Resuscitation', minutes: [20, 30],
  patient: { name: 'Darnell Washington', age: 17, concern: 'Left belly and shoulder pain after a car crash', interests: ['Basketball', 'Learning to fix cars'] },
  art: 'a 17-year-old Black teenage boy on a trauma bay stretcher in a cervical collar, a red seatbelt bruise across his chest and belly, a trauma team around him with an ultrasound probe on his left side, a deflated airbag image on a monitor, intense focused ER lighting',
  opening: {
    scene: 'Darnell was driving through an intersection when another car ran a red light and hit his driver’s side at about 50 km/h. His seatbelt and airbag worked. He walked to the ambulance. Now, 40 minutes later, his left upper belly hurts and the pain goes into his left shoulder.',
    dialogue: 'I feel OK mostly. My stomach hurts. And my shoulder, weirdly.',
    narrator: 'In trauma, the injuries that kill are often the quiet ones inside. Physics tells you where to look.',
    narratorRole: 'Trauma surgeon',
  },
  history: {
    min: 3,
    q: [
      ['Were you wearing a seatbelt?', 'Yes. And the airbag went off.', 'Restraints lower the risk of death, but can leave their own bruises.'],
      ['Where did the other car hit you?', 'My side, the driver’s door.', 'Side impacts transmit force to the left chest and spleen.'],
      ['Did you hit your head or pass out?', 'No.', 'Important to ask in every crash.'],
      ['Where does it hurt most?', 'Left upper stomach, and my left shoulder tip.', 'Blood under the diaphragm can refer pain to the shoulder (Kehr sign).'],
      ['Do you feel dizzy when you sit up?', 'A little.', 'Dizziness when sitting up suggests blood loss.'],
      ['Do you take any medicines?', 'No.', 'Blood thinners would increase bleeding risk.'],
    ],
  },
  exam: {
    text: 'The trauma team performs the primary survey.',
    f: [['Airway and breathing', 'Talking, clear lungs', 'normal'], ['Heart rate', '128', 'high'], ['Blood pressure', '104/70', 'note'], ['Skin', 'Seatbelt bruise across chest and belly; pale, cool hands', 'abnormal'], ['Belly', 'Tender in the left upper part', 'abnormal'], ['Ultrasound (FAST)', 'Fluid around the spleen', 'abnormal']],
    junior: ['His blood pressure is almost normal. Why is the team still worried?', [
      ['His heart is racing to make up for lost blood; pressure drops late', 'Right. A fast heart rate and cool skin are early warnings of bleeding.', true],
      ['They aren’t worried; he’s talking', 'Talking means his airway is fine, not that he isn’t bleeding.'],
      ['He is just nervous', 'Nerves don’t cause fluid around the spleen.'],
    ]],
    senior: ['How do you interpret the primary survey?', [
      ['Compensated hemorrhagic shock from a probable splenic injury; positive FAST', 'Correct. Tachycardia is the earliest sign; young people maintain blood pressure until late.', true],
      ['Hemodynamically normal; discharge', 'HR 128 and cool extremities indicate shock.'],
      ['Rib fractures only', 'Doesn’t explain free fluid.'],
    ]],
  },
  act: {
    title: 'Trauma bay',
    junior: {
      prompt: 'Put the trauma steps in order.',
      steps: [['Check airway and breathing', 'He can talk, so his airway is open.'], ['Check circulation and stop visible bleeding', 'Heart rate, skin, pressure.'], ['Place two IVs and send blood for type and match', 'Get ready for a transfusion.'], ['Look inside with ultrasound', 'Find hidden bleeding.'], ['Give blood and get the surgeons', 'Replace what he lost.']],
      distractors: [['Let him walk to the bathroom', 'He could faint.'], ['Send him home with pain medicine', 'He is bleeding inside.']],
    },
    senior: {
      prompt: 'Order the trauma resuscitation.',
      steps: [['Primary survey ABCDE with spinal precautions', 'Find life threats in order.'], ['Two large-bore IVs; type and crossmatch', 'Prepare for transfusion.'], ['FAST exam', 'Identify intraperitoneal fluid.'], ['Transfuse blood products early; avoid excess crystalloid', 'Balanced resuscitation.'], ['CT if stable; OR or angioembolization if unstable', 'Definitive hemorrhage control.']],
      distractors: [['Large crystalloid boluses until blood pressure is high', 'Dilutes clotting factors and worsens bleeding.'], ['CT before resuscitation in an unstable patient', 'Never take an unstable patient to the scanner.']],
    },
  },
  model: {
    junior: {
      layers: [['force', 'The crash pushed his body against the belt', 'Momentum had to go somewhere.'], ['spleen', 'His spleen tore', 'The spleen is full of blood and sits on the left.'], ['bleed', 'Blood leaked into his belly', 'You can’t see it from outside.'], ['heart', 'His heart raced to keep up', 'Pumping faster with less blood.']],
      clues: [['side', 'Hit on the driver’s side', 'force', 'Force went into his left side.'], ['belt', 'Seatbelt bruise', 'force', 'Shows where force landed.'], ['left', 'Left upper belly pain', 'spleen', 'Right over the spleen.'], ['shoulder', 'Left shoulder pain', 'bleed', 'Blood irritates the diaphragm nerve.'], ['hr', 'Heart rate 128', 'heart', 'Making up for blood loss.']],
      wrap: 'The crash pushed Darnell into his seatbelt. The force tore his spleen, which is bleeding into his belly, so his heart is racing to keep blood flowing.',
    },
    senior: {
      layers: [['mom', 'Change in momentum over a short time', 'Large impulse to the left flank.'], ['organ', 'Solid organ injury', 'Splenic laceration.'], ['hemo', 'Hemoperitoneum', 'Positive FAST; Kehr sign.'], ['comp', 'Compensated shock', 'Catecholamines raise heart rate and vasoconstrict.'], ['decomp', 'Risk of decompensation', 'Hypotension appears after about 30% blood loss.']],
      clues: [['tbone', 'T-bone collision at 50 km/h', 'mom', 'Lateral force.'], ['kehr', 'Left shoulder pain', 'hemo', 'Diaphragmatic irritation.'], ['fast', 'Fluid around the spleen', 'hemo', 'Intraperitoneal blood.'], ['cool', 'Cool, pale hands', 'comp', 'Vasoconstriction.'], ['tachy', 'HR 128 with BP 104/70', 'decomp', 'Late hypotension expected if bleeding continues.']],
      wrap: 'Your model predicts a falling hemoglobin and, if he stays stable after transfusion, a grade III splenic laceration on CT managed without surgery.',
    },
  },
  ddx: {
    junior: { options: [
      ['spleen', 'Torn spleen bleeding inside', 'leading', 'Left belly and shoulder pain, racing heart, fluid on ultrasound.'],
      ['ribs', 'Broken ribs', 'possible', 'Common in side crashes; could happen too.'],
      ['bruise', 'Just a seatbelt bruise', 'unlikely', 'A bruise doesn’t make the heart race.'],
      ['lung', 'Collapsed lung', 'cantmiss', 'Check breathing sounds; his lungs are clear.'],
    ] },
    senior: { options: [
      ['splenic', 'Splenic laceration with hemoperitoneum', 'leading', 'Mechanism, Kehr sign, positive FAST.'],
      ['liver', 'Liver laceration', 'possible', 'Right-sided; can coexist.'],
      ['ptx', 'Tension pneumothorax', 'cantmiss', 'Absent breath sounds, hypotension, tracheal deviation.'],
      ['bowel', 'Hollow viscus injury from seatbelt', 'cantmiss', 'Seatbelt sign raises risk; may appear later.'],
      ['renal', 'Kidney injury', 'possible', 'Check urine for blood.'],
    ] },
  },
  labs: { r: [
    ['Hemoglobin', '10.8 then 9.4 one hour later', 'g/dL', '13–17', 'low'],
    ['Lactate', '3.4', 'mmol/L', 'under 2', 'high'],
    ['Urinalysis', 'No blood', '', 'negative', 'normal'],
    ['CT abdomen (after transfusion, now stable)', 'Grade III splenic laceration, no active contrast blush', '', '—', 'abnormal'],
  ] },
  decision: {
    junior: ['What is happening to Darnell?', [
      ['His spleen is torn and bleeding inside; he needs blood and close watching by surgeons', 'Exactly. Fast teamwork turned a hidden injury into a recovery.', true],
      ['He just has bruises', 'Bruises don’t cause shock.'],
      ['He needs to go home and rest', 'He is bleeding inside.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Splenic laceration responding to transfusion: ICU admission, serial exams and hemoglobin, nonoperative management, surgery if unstable', 'Correct. Most pediatric splenic injuries heal without removing the spleen.', true],
      ['Immediate splenectomy', 'Only for persistent instability.'],
      ['Discharge after CT', 'Grade III injuries need admission and activity restriction.'],
    ]],
    wrap: 'Darnell stabilizes after two units of blood. His spleen heals without surgery. Six weeks later he’s cleared to drive and plays pickup basketball again after three months.',
  },
  debrief: {
    science: 'Momentum is mass times velocity. In a crash, a car stops in a fraction of a second. Seatbelts and airbags stretch that stopping time and spread the force across stronger parts of the body. The spleen, packed with blood and protected only by the lower left ribs, can still tear.',
    pearl: 'In trauma, a fast heart rate is the earliest sign of bleeding. Low blood pressure is a late sign.',
    uncertainty: 'Deciding when to operate and when to watch is one of the hardest calls in trauma care.',
    human: 'Darnell kept apologizing about the car. The surgeon told him the car did its job and so did he: he buckled up.',
    closing: 'Physics wrote this injury. Good design and fast teamwork wrote the ending.',
  },
  founder: 'Anchor case for Senior Unit 8 (Forces, Momentum & Trauma). Teaching point: impulse and momentum, compensated shock, FAST. Invite a trauma surgeon or crash-test engineer.',
});
