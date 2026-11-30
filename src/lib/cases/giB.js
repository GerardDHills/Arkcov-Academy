import { makeCase } from './kit';

// Digestive system cases, part B: bleeding, motility and inflammation. Values are illustrative teaching values.

const GI = 'Digestive System';

export const MECKEL = makeCase({
  code: 'CASE-213', slug: 'meckel', room: 'emergency-department', emergency: true,
  title: 'Painless Red Blood', summary: 'Two-year-old Ronan passed a large, painless, brick-red stool and is now pale. He has no belly pain. A leftover pouch from before birth is bleeding.',
  specialty: 'Pediatric Surgery', system: GI, minutes: [15, 25],
  patient: { name: 'Ronan Gallagher', age: 2, concern: 'Large amount of painless red blood in stool', interests: ['Tractors', 'Splashing'] },
  art: 'a pale 2-year-old white boy resting on his mother’s lap in an emergency department, an IV in his hand, a nuclear medicine scan image on a monitor showing a bright spot in the lower right belly, a surgeon explaining',
  opening: {
    scene: 'Ronan woke up and passed a large maroon-red stool, then another an hour later. He isn’t in pain, has no fever and was playing until he became pale and sleepy.',
    dialogue: 'There was so much blood, but he doesn’t seem to hurt.',
    narrator: 'Painless, heavy rectal bleeding in a toddler points to an acid-making pouch in the small intestine.',
    narratorRole: 'Pediatric surgeon',
    speaker: 'Ronan’s mother',
  },
  history: {
    min: 3, speaker: 'Ronan’s mother',
    q: [
      ['Is he in pain?', 'No.', 'Painless bleeding.'],
      ['What color is the blood?', 'Dark red, like bricks.', 'Small bowel source.'],
      ['Any vomiting?', 'No.', 'No obstruction.'],
      ['Any constipation or hard stools?', 'No.', 'Not a fissure.'],
      ['Any recent illness?', 'No.', 'Not infectious.'],
    ],
  },
  exam: {
    text: 'The emergency physician examines Ronan.',
    f: [['Heart rate', '160', 'high'], ['Color', 'Pale', 'abnormal'], ['Belly', 'Soft, not tender', 'normal'], ['Rectal', 'Maroon blood', 'abnormal'], ['Blood pressure', '84/50', 'note']],
    junior: ['Why would a pouch in the intestine bleed?', [
      ['It contains stomach-type tissue that makes acid, which burns the nearby intestine', 'Right. Acid in the wrong place.', true],
      ['It gets scratched by food', 'No.'],
      ['It’s infected', 'Not the usual cause.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Bleeding Meckel diverticulum with ectopic gastric mucosa; resuscitate and obtain a Meckel (technetium-99m pertechnetate) scan', 'Correct.', true],
      ['Intussusception', 'Painful, currant-jelly stool.'],
      ['Juvenile polyp', 'Usually smaller, bright red bleeding.'],
    ]],
  },
  model: {
    junior: {
      layers: [['remnant', 'A leftover tube from before birth', 'Becomes a small pouch.'], ['gastric', 'It has stomach lining inside', 'Makes acid.'], ['ulcer', 'Acid burns the nearby intestine', 'Ulcer.'], ['bleed', 'The ulcer bleeds a lot', 'Painless.']],
      clues: [['brick', 'Brick-red stool', 'bleed', 'Small bowel bleeding.'], ['nopain', 'No pain', 'ulcer', 'Painless ulcer.'], ['scan', 'Bright spot on scan', 'gastric', 'Stomach tissue.'], ['pale', 'Pale, fast heart rate', 'bleed', 'Blood loss.'], ['age', 'Age 2', 'remnant', 'Typical age.']],
      wrap: 'Ronan has a small pouch left over from before birth. It contains stomach lining that makes acid, which burned an ulcer in the nearby intestine that bled heavily without pain.',
    },
    senior: {
      layers: [['omph', 'Persistent omphalomesenteric (vitelline) duct', 'True diverticulum.'], ['ectopic', 'Ectopic gastric mucosa', 'Takes up pertechnetate.'], ['ulc', 'Adjacent ileal ulceration', 'Painless hemorrhage.'], ['comp', 'Other complications', 'Intussusception lead point, volvulus, diverticulitis.']],
      clues: [['scanl', 'Positive Meckel scan', 'ectopic', 'Diagnostic.'], ['hb', 'Hb 6.8', 'ulc', 'Significant loss.'], ['bun', 'Normal BUN', 'ulc', 'Not upper GI.'], ['soft', 'Soft belly', 'ulc', 'No obstruction.'], ['rule2', 'About 2% of people, often symptomatic before 2', 'omph', 'Rule of twos.']],
      wrap: 'Your model predicts cure with surgical resection after transfusion and stabilization.',
    },
  },
  ddx: {
    junior: { options: [
      ['meckel', 'Bleeding Meckel pouch', 'leading', 'Painless, lots of dark red blood.'],
      ['intuss', 'Intussusception', 'possible', 'Usually painful.'],
      ['fissure', 'Small tear at the bottom', 'unlikely', 'Only streaks of blood.'],
    ] },
    senior: { options: [
      ['md', 'Meckel diverticulum', 'leading', 'Classic.'],
      ['intuss', 'Intussusception', 'possible', 'Pain, mass.'],
      ['polyp', 'Juvenile polyp', 'possible', 'Smaller bleeds.'],
      ['dup', 'Intestinal duplication', 'possible', 'Can contain gastric mucosa.'],
      ['ugib', 'Upper GI bleed', 'possible', 'Elevated BUN, hematemesis.'],
    ] },
  },
  labs: { r: [
    ['Hemoglobin', '6.8', 'g/dL', '11–13.5', 'low'],
    ['BUN', '10', 'mg/dL', '5–18', 'normal'],
    ['Coagulation tests', 'Normal', '', 'normal', 'normal'],
    ['Technetium-99m pertechnetate scan', 'Focal uptake in right lower belly', '', '—', 'abnormal'],
  ] },
  decision: {
    junior: ['What does Ronan need?', [
      ['A blood transfusion and surgery to remove the pouch', 'Exactly.', true],
      ['Iron pills', 'Too slow for this bleed.'],
      ['Stool softeners', 'Not the cause.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['IV access, fluid and packed red cell transfusion, type and cross, Meckel scan, laparoscopic diverticulectomy or segmental resection', 'Correct.', true],
      ['Colonoscopy first', 'Not helpful for small bowel source.'],
      ['Observe; bleeding usually stops', 'May recur.'],
    ]],
    wrap: 'Ronan gets a transfusion and has the pouch removed laparoscopically. He goes home in two days.',
  },
  debrief: {
    science: 'Before birth, a tube connects the gut to the yolk sac. It usually disappears. If part remains, it forms a pouch in the small intestine that may contain stomach lining, which makes acid and causes ulcers.',
    pearl: 'Large, painless, brick-red or maroon rectal bleeding in a toddler: think Meckel diverticulum and get a Meckel scan.',
    uncertainty: 'Whether to remove an incidental Meckel found during another surgery is debated.',
    human: 'Ronan’s mom was terrified by the amount of blood. Seeing him pink up after transfusion was a relief.',
    closing: 'Embryology explains surprises.',
  },
  founder: 'Teaching point: vitelline duct, GI bleeding by age and color. Atlas: rule of twos (rewrite own words). Pairs with Alessandro (malrotation).',
});

export const HIRSCHSPRUNG = makeCase({
  code: 'CASE-214', slug: 'hirschsprung', room: 'newborn-nursery',
  title: 'No Meconium on Day Two', summary: 'Baby Otis hasn’t passed his first stool at 48 hours. His belly is swelling. When the doctor does a rectal exam, gas and stool burst out.',
  specialty: 'Pediatric Surgery', system: GI, minutes: [15, 25],
  patient: { name: 'Baby Otis Lindgren', age: '2 days', concern: 'No first stool and a swollen belly', interests: [] },
  art: 'a 2-day-old white newborn boy with a rounded, swollen belly in a newborn nursery bassinet, a pediatric surgeon and nurse with a gentle exam setup, an X-ray showing dilated bowel loops on a monitor',
  opening: {
    scene: 'Otis was born at term. Most babies pass meconium in the first 24 hours; Otis hasn’t by 48 hours. His belly is swelling and he spit up green once. His older cousin has Down syndrome.',
    dialogue: 'He hasn’t pooped yet. Is that a problem?',
    narrator: 'A newborn who doesn’t pass meconium by 48 hours needs evaluation for missing nerve cells in the bowel.',
    narratorRole: 'Pediatric surgeon',
    speaker: 'Otis’s father',
  },
  history: {
    min: 3, speaker: 'Otis’s father',
    q: [
      ['Has he passed any stool?', 'No.', 'Delayed meconium.'],
      ['Is he vomiting?', 'Once, green.', 'Obstruction.'],
      ['Any family history of bowel problems?', 'My brother had surgery as a baby for “bowel nerves.”', 'Familial.'],
      ['Is he feeding?', 'Less now.', 'Distension.'],
      ['Any fever?', 'No.', 'Watch for enterocolitis.'],
    ],
  },
  exam: {
    text: 'The surgeon examines Otis.',
    f: [['Belly', 'Distended, soft', 'abnormal'], ['Anus', 'Normal position', 'normal'], ['Rectal exam', 'Tight, then explosive gas and stool', 'abnormal'], ['Temperature', 'Normal', 'normal']],
    junior: ['Why does stool burst out after the rectal exam?', [
      ['The exam opens up a tight segment that can’t relax on its own', 'Right. The “squirt sign.”', true],
      ['He was ready to go anyway', 'Not the reason.'],
      ['The finger caused irritation', 'Not the main cause.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Probable Hirschsprung disease: delayed meconium, distension, bilious emesis, explosive release on rectal exam; confirm with rectal suction biopsy', 'Correct.', true],
      ['Meconium ileus', 'Associated with CF; contrast enema shows microcolon and pellets.'],
      ['Imperforate anus', 'Anus is normal.'],
    ]],
  },
  model: {
    junior: {
      layers: [['migrate', 'Nerve cells travel down the gut before birth', 'From top to bottom.'], ['stop', 'They stopped before reaching the end', 'No nerves in the last part.'], ['tight', 'The nerveless part stays squeezed tight', 'Can’t relax.'], ['block', 'Stool backs up above it', 'Swollen belly.']],
      clues: [['meconium', 'No first stool', 'block', 'Blocked.'], ['belly', 'Swollen belly', 'block', 'Backup.'], ['squirt', 'Burst after exam', 'tight', 'Tight segment opened.'], ['biopsy', 'No nerve cells on biopsy', 'stop', 'Diagnosis.'], ['uncle', 'Uncle had it', 'migrate', 'Inherited risk.']],
      wrap: 'Nerve cells travel down Otis’s gut before birth but stopped before reaching the end. That last part stays squeezed tight and can’t relax, so stool backs up above it.',
    },
    senior: {
      layers: [['ncc', 'Failed neural crest migration', 'Absent ganglion cells.'], ['aganglion', 'Aganglionic distal segment', 'Rectosigmoid in most.'], ['tonic', 'Tonic contraction, failed internal sphincter relaxation', 'Functional obstruction.'], ['entero', 'Hirschsprung-associated enterocolitis', 'Life-threatening.']],
      clues: [['rsb', 'Rectal suction biopsy: absent ganglion cells, increased AChE', 'aganglion', 'Diagnostic.'], ['enema', 'Transition zone on contrast enema', 'aganglion', 'Supportive.'], ['ret', 'RET variant (family)', 'ncc', 'Genetics.'], ['xr', 'Dilated loops', 'tonic', 'Obstruction.'], ['t21', 'Association with Down syndrome', 'ncc', 'Risk factor.']],
      wrap: 'Your model predicts relief with pull-through surgery, with ongoing risk of enterocolitis and constipation afterward.',
    },
  },
  ddx: {
    junior: { options: [
      ['hd', 'Missing nerve cells in the gut (Hirschsprung)', 'leading', 'No first stool, burst after exam.'],
      ['cf', 'Sticky stool from cystic fibrosis (meconium ileus)', 'possible', 'Also delays first stool.'],
      ['normal', 'Normal delay', 'unlikely', 'Not with a swollen belly.'],
    ] },
    senior: { options: [
      ['hd', 'Hirschsprung disease', 'leading', 'Classic.'],
      ['mi', 'Meconium ileus (CF)', 'possible', 'Microcolon, sweat test.'],
      ['mps', 'Meconium plug / small left colon', 'possible', 'Infant of diabetic mother.'],
      ['ia', 'Ileal atresia', 'possible', 'Contrast enema.'],
      ['hypo', 'Hypothyroidism', 'possible', 'Newborn screen.'],
    ] },
  },
  labs: { r: [
    ['Abdominal X-ray', 'Dilated bowel loops, no rectal gas', '', '—', 'abnormal'],
    ['Contrast enema', 'Narrow rectum with funnel-shaped transition to wide colon', '', '—', 'abnormal'],
    ['Rectal suction biopsy', 'No ganglion cells; increased acetylcholinesterase staining', '', '—', 'abnormal'],
  ] },
  decision: {
    junior: ['What helps Otis?', [
      ['Rectal washouts to relieve the blockage, then surgery to remove the part without nerves', 'Exactly.', true],
      ['Laxatives', 'Can’t fix missing nerves.'],
      ['Wait for him to poop', 'He can’t.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Rectal irrigations, IV fluids, watch for enterocolitis (fever, explosive diarrhea), then pull-through surgery; teach family warning signs', 'Correct.', true],
      ['Anal dilation alone', 'Not definitive.'],
      ['Oral laxatives', 'Ineffective.'],
    ]],
    wrap: 'Otis has a pull-through surgery at three weeks. His family learns the signs of enterocolitis to watch for at home.',
  },
  debrief: {
    science: 'Nerve cells in the gut wall coordinate squeezing and relaxing. In Hirschsprung disease, they never reached the last part of the colon, so it stays contracted and blocks stool.',
    pearl: 'No meconium by 48 hours in a term baby: think Hirschsprung. Fever and explosive diarrhea in a child with Hirschsprung can be life-threatening enterocolitis.',
    uncertainty: 'Some children have bowel problems even after successful surgery; why varies.',
    human: 'Otis’s father’s own brother had the same surgery. Family history guided the team.',
    closing: 'Missing nerves can stop a whole system.',
  },
  founder: 'Teaching point: enteric nervous system, neural crest. Pairs with the constipation case to contrast functional constipation.',
});

export const CONSTIPATION = makeCase({
  code: 'CASE-215', slug: 'constipation', room: 'childrens-clinic',
  title: 'The Stomachache Before School', summary: 'Seven-year-old Matilda has belly pain most mornings and accidents in her underwear. She hides when she needs to poop. Her bowel is stretched full.',
  specialty: 'General Pediatrics', system: GI, minutes: [15, 20],
  patient: { name: 'Matilda Fischer', age: 7, concern: 'Belly pain and stool accidents', interests: ['Gymnastics', 'Craft kits'] },
  art: 'a 7-year-old white girl sitting shyly in a children’s clinic hugging a craft kit, a pediatrician kneeling and showing a friendly cartoon chart of stool shapes, her father beside her, a footstool next to a toilet in a drawing',
  opening: {
    scene: 'Matilda has had belly pain most school mornings for months. She poops every 4 or 5 days, large and painful, and has started having small accidents in her underwear. She avoids school bathrooms and hides at home when she needs to go.',
    dialogue: 'It hurts when I go, so I hold it.',
    narrator: 'Withholding stool leads to a cycle: hard stool, pain, more holding. The leaks are a sign of a full rectum, not a behavior problem.',
    narratorRole: 'Pediatrician',
  },
  history: {
    min: 3,
    q: [
      ['How often do you poop?', 'Every few days.', 'Infrequent.'],
      ['Does it hurt?', 'Yes, it’s big and hard.', 'Painful defecation.'],
      ['Do you hold it in?', 'Yes, especially at school.', 'Withholding.'],
      ['Any blood?', 'A little on the paper sometimes.', 'Fissure.'],
      ['Any weight loss, vomiting or leg weakness?', 'No.', 'No red flags.'],
      ['When did you first pass stool as a baby?', 'Day one, Dad says.', 'Not Hirschsprung pattern.'],
    ],
  },
  exam: {
    text: 'The pediatrician examines Matilda.',
    f: [['Belly', 'Soft with firm stool felt in lower left', 'abnormal'], ['Anus', 'Small tear at 6 o’clock', 'abnormal'], ['Lower back', 'Normal skin, no dimple', 'normal'], ['Leg reflexes', 'Normal', 'normal'], ['Growth', 'Normal', 'normal']],
    junior: ['Why does Matilda have small accidents?', [
      ['Soft stool leaks around a big hard stool stuck in her stretched rectum', 'Right. It’s not on purpose.', true],
      ['She’s being lazy', 'Not true.'],
      ['She has diarrhea', 'It’s overflow.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Functional constipation with fecal impaction, overflow incontinence and anal fissure; no red flags', 'Correct.', true],
      ['Hirschsprung disease', 'Normal meconium passage and withholding behavior argue against.'],
      ['Spinal cord tethering', 'Normal back and neuro exam.'],
    ]],
  },
  model: {
    junior: {
      layers: [['pain', 'One painful poop', 'Started the fear.'], ['hold', 'She holds it in', 'Stool stays longer.'], ['hard', 'Colon pulls water out; stool gets harder', 'More pain.'], ['stretch', 'Rectum stretches and loses feeling', 'Leaks happen.']],
      clues: [['hurts', 'Painful poops', 'pain', 'Start of cycle.'], ['school', 'Avoids school bathrooms', 'hold', 'Withholding.'], ['firm', 'Stool felt in belly', 'hard', 'Hard stool.'], ['leaks', 'Underwear accidents', 'stretch', 'Overflow.'], ['tear', 'Small tear', 'pain', 'Keeps the pain going.']],
      wrap: 'One painful poop made Matilda afraid, so she holds it in. Her colon pulls water out and stool gets harder, causing more pain. Her rectum stretches and loses feeling, so soft stool leaks around.',
    },
    senior: {
      layers: [['withhold', 'Stool withholding', 'Contraction of external sphincter and gluteals.'], ['dehyd', 'Colonic water reabsorption', 'Harder stools.'], ['mega', 'Rectal dilation and decreased sensation', 'Megarectum.'], ['overflow', 'Overflow (retentive) fecal incontinence', 'Encopresis.']],
      clues: [['rome', 'Meets Rome IV criteria', 'withhold', 'Diagnosis.'], ['mass', 'Palpable fecal mass', 'mega', 'Impaction.'], ['fiss', 'Anal fissure', 'withhold', 'Pain cycle.'], ['nored', 'No red flags', 'withhold', 'Functional.'], ['soil', 'Soiling', 'overflow', 'Overflow.']],
      wrap: 'Your model predicts improvement with disimpaction then months of maintenance PEG, scheduled toilet sits and positive reinforcement; relapses are common if stopped early.',
    },
  },
  ddx: {
    junior: { options: [
      ['fc', 'Constipation from holding it in', 'leading', 'Painful, infrequent stools with leaks.'],
      ['hd', 'Hirschsprung disease', 'unlikely', 'She pooped normally as a baby.'],
      ['celiac', 'Celiac disease', 'possible', 'Can cause tummy problems; screen if other signs.'],
    ] },
    senior: { options: [
      ['fc', 'Functional constipation', 'leading', 'Classic.'],
      ['hypothyroid', 'Hypothyroidism', 'possible', 'Growth, fatigue.'],
      ['celiac', 'Celiac disease', 'possible', 'Consider screening.'],
      ['spinal', 'Spinal dysraphism', 'possible', 'Back findings, neuro signs.'],
      ['hd', 'Hirschsprung disease', 'unlikely', 'Normal meconium.'],
    ] },
  },
  labs: { r: [
    ['Testing', 'Not routinely needed without red flags', '', '—', 'note'],
  ] },
  decision: {
    junior: ['What helps Matilda?', [
      ['A clean-out, then daily stool softener, sitting on the toilet after meals with feet on a stool, and a reward chart', 'Exactly. Make pooping painless again.', true],
      ['Punish the accidents', 'Makes it worse.'],
      ['Stop the softener as soon as she poops', 'Needs months.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Oral PEG disimpaction, then daily maintenance PEG for at least 2 months after normal habits, scheduled toilet sits with foot support, behavioral reinforcement, school bathroom access plan, sitz baths for fissure', 'Correct.', true],
      ['Daily enemas long-term', 'Invasive; oral preferred.'],
      ['Fiber alone', 'Insufficient with impaction.'],
    ]],
    wrap: 'After a clean-out and daily softener, Matilda poops every day without pain. With a school bathroom pass, her accidents stop within two months.',
  },
  debrief: {
    science: 'When stool stays in the colon, water is absorbed and it hardens. Painful passing leads children to hold it in, which makes the stool larger and harder. The rectum stretches and loses sensation, so liquid stool leaks around.',
    pearl: 'Most childhood constipation is functional. Look for red flags (delayed meconium, poor growth, back or neuro findings). Treat long enough; stopping early leads to relapse.',
    uncertainty: 'Long-term use of PEG appears safe; families often worry about dependence.',
    human: 'Matilda was ashamed of her accidents. Hearing that it wasn’t her fault changed everything.',
    closing: 'Shame makes constipation worse; understanding makes it better.',
  },
  founder: 'Teaching point: withholding cycle diagram (future SVG, original). Pairs with Otis (Hirschsprung) to contrast.',
});

export const GERD = makeCase({
  code: 'CASE-216', slug: 'gerd', room: 'childrens-clinic',
  title: 'The Happy Spitter', summary: 'Three-month-old Bram spits up after almost every feed. He’s growing well and smiling. His parents want medicine. Most babies just need time.',
  specialty: 'General Pediatrics', system: GI, minutes: [10, 15],
  patient: { name: 'Bram de Vries', age: '3 months', concern: 'Spitting up after every feed', interests: [] },
  art: 'a smiling 3-month-old Dutch baby boy being held upright on his father’s shoulder with a burp cloth in a children’s clinic, a growth chart on the screen showing steady growth, a pediatrician smiling',
  opening: {
    scene: 'Bram spits up small to medium amounts after most feeds. He’s formula-fed, gaining weight well, sleeps okay and smiles a lot. His parents have changed formulas twice and ask for reflux medicine.',
    dialogue: 'We go through ten burp cloths a day.',
    narrator: 'Spitting up is normal in most babies. The question is whether it’s causing harm.',
    narratorRole: 'Pediatrician',
    speaker: 'Bram’s father',
  },
  history: {
    min: 3, speaker: 'Bram’s father',
    q: [
      ['Is he gaining weight?', 'Yes, he’s chunky.', 'Growth is reassuring.'],
      ['Is the spit-up ever green, bloody or forceful?', 'No, just milky.', 'No red flags.'],
      ['Does he arch, cry or refuse feeds?', 'Not really.', 'No signs of pain.'],
      ['Any breathing problems or choking spells?', 'No.', 'No respiratory complications.'],
      ['How much does he drink per feed?', 'About 6 ounces.', 'Overfeeding worsens spit-up.'],
    ],
  },
  exam: {
    text: 'The pediatrician examines Bram.',
    f: [['Weight', '75th percentile, steady', 'normal'], ['Belly', 'Soft', 'normal'], ['Fontanelle', 'Normal', 'normal'], ['Development', 'Smiling, good head control', 'normal']],
    junior: ['Why do many babies spit up?', [
      ['The muscle at the top of the stomach is still loose, and the stomach is small', 'Right. It tightens with age.', true],
      ['They’re allergic to milk', 'Not usually.'],
      ['They’re sick', 'Usually not.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Physiologic gastroesophageal reflux (“happy spitter”) without features of GERD; possible overfeeding', 'Correct.', true],
      ['GERD requiring PPI', 'No complications.'],
      ['Pyloric stenosis', 'Projectile, worsening vomiting with poor weight gain.'],
    ]],
  },
  model: {
    junior: {
      layers: [['valve', 'The stomach’s top valve is still loose', 'Normal in babies.'], ['small', 'A small stomach and lots of milk', 'Fills fast.'], ['lying', 'Babies lie flat a lot', 'Milk comes back up.'], ['grow', 'It improves as he grows and sits up', 'Most by 12 months.']],
      clues: [['spit', 'Spits up after feeds', 'valve', 'Loose valve.'], ['six', '6 ounces per feed', 'small', 'Big volume.'], ['happy', 'Happy and growing', 'grow', 'No harm.'], ['milky', 'Milky, not green', 'valve', 'Simple reflux.'], ['age', '3 months old', 'grow', 'Peak age.']],
      wrap: 'Bram’s stomach valve is still loose and his stomach is small, so milk comes back up, especially when he lies flat or drinks a lot. He’s happy and growing, and it will improve as he gets older.',
    },
    senior: {
      layers: [['tlesr', 'Transient lower esophageal sphincter relaxations', 'Physiologic.'], ['vol', 'High feed volume relative to gastric capacity', 'Overfeeding.'], ['natural', 'Natural history', 'Peaks 4 months; resolves by 12 to 18 months.'], ['gerd', 'GERD defined by troublesome symptoms or complications', 'Not present.']],
      clues: [['growth', 'Normal growth', 'natural', 'Reassuring.'], ['vol', '6 oz feeds at 3 months', 'vol', 'High for weight.'], ['nopain', 'No arching or refusal', 'gerd', 'No GERD.'], ['nored', 'No red flags', 'tlesr', 'Physiologic.'], ['ppi', 'PPIs not indicated', 'gerd', 'Risks without benefit.']],
      wrap: 'Your model predicts improvement with smaller, more frequent feeds and time; medication isn’t needed.',
    },
  },
  ddx: {
    junior: { options: [
      ['ger', 'Normal baby spit-up (reflux)', 'leading', 'Happy, growing, milky spit-up.'],
      ['pyloric', 'Pyloric stenosis', 'possible', 'Forceful vomiting, poor weight gain.'],
      ['allergy', 'Milk protein allergy', 'possible', 'Blood in stool, eczema.'],
    ] },
    senior: { options: [
      ['ger', 'Physiologic GER', 'leading', 'Classic.'],
      ['gerd', 'GERD', 'possible', 'Troublesome symptoms or complications.'],
      ['cmpa', 'Cow’s milk protein allergy', 'possible', 'Blood, eczema, poor growth.'],
      ['ps', 'Pyloric stenosis', 'possible', 'Projectile, 3 to 6 weeks.'],
      ['malrot', 'Malrotation', 'cantmiss', 'Bilious vomiting.'],
    ] },
  },
  labs: { r: [
    ['Testing', 'None needed', '', '—', 'note'],
  ] },
  decision: {
    junior: ['What helps Bram’s family?', [
      ['Smaller, more frequent feeds, burping, holding upright after feeds, and patience', 'Exactly. Medicine isn’t needed.', true],
      ['Reflux medicine', 'Not needed and has side effects.'],
      ['Sleep on his tummy', 'Back to sleep is safest.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Reassurance, reduce feed volume (avoid overfeeding), more frequent smaller feeds, upright after feeds, consider thickened feeds; safe sleep on back; return if red flags; no acid suppression', 'Correct.', true],
      ['Empiric PPI', 'No benefit for crying or spit-up in infants; infection risk.'],
      ['Positional sleep wedge', 'Not safe.'],
    ]],
    wrap: 'Bram’s parents switch to smaller feeds and spit-up drops by half. By 10 months, it’s nearly gone.',
  },
  debrief: {
    science: 'In infants, the muscle between the esophagus and stomach often relaxes briefly, and the stomach is small. Milk easily comes back up. This improves as babies grow, sit up and eat solids.',
    pearl: 'A happy, well-growing baby who spits up has reflux, not reflux disease. Red flags: green or bloody vomit, poor growth, forceful vomiting, breathing problems.',
    uncertainty: 'Acid medicines are often prescribed to infants despite little evidence of benefit.',
    human: 'Bram’s parents were exhausted from laundry. Normalizing it, with practical tips, helped.',
    closing: 'Sometimes the best treatment is time.',
  },
  founder: 'Teaching point: GER vs GERD, avoiding overtreatment. Atlas: infant vomiting algorithm. Pairs with Alessandro (malrotation) on red flags.',
});

export const CROHN = makeCase({
  code: 'CASE-217', slug: 'crohn', room: 'childrens-clinic',
  title: 'Not Growing, Mouth Sores and Belly Pain', summary: 'Thirteen-year-old Haruto hasn’t grown in a year, has belly pain, mouth sores and a painful bump near his bottom. His inflammation runs from mouth to anus.',
  specialty: 'Pediatric Gastroenterology', system: GI, minutes: [20, 30],
  patient: { name: 'Haruto Watanabe-Brooks', age: 13, concern: 'Belly pain, weight loss and no growth', interests: ['Skateboarding', 'Anime'] },
  art: 'a thin 13-year-old Japanese American teen boy sitting in a children’s clinic with his growth chart on a screen showing flattening height, a gastroenterologist explaining a simple diagram of the intestines with patchy red areas',
  opening: {
    scene: 'Haruto has had crampy belly pain and loose stools for a year, lost 4 kg and hasn’t grown taller. He gets mouth sores and has a painful lump near his anus that drains. His friends are passing him in height.',
    dialogue: 'Everyone’s getting taller except me.',
    narrator: 'Poor growth can be the first sign of inflammation in the gut.',
    narratorRole: 'Pediatric gastroenterologist',
  },
  history: {
    min: 3,
    q: [
      ['Where is the pain?', 'Lower right, crampy.', 'Terminal ileum.'],
      ['Any blood in the stool?', 'Sometimes a little.', 'Can occur.'],
      ['Any mouth sores?', 'Often.', 'Aphthous ulcers.'],
      ['Any pain near your bottom?', 'A bump that drains.', 'Perianal disease.'],
      ['Any joint pain or eye redness?', 'My knees ache.', 'Extraintestinal.'],
      ['Family history?', 'My aunt has Crohn’s.', 'Genetic risk.'],
    ],
  },
  exam: {
    text: 'The gastroenterologist examines Haruto.',
    f: [['Height', 'Dropped from 50th to 20th percentile', 'low'], ['Mouth', 'Two small ulcers', 'abnormal'], ['Belly', 'Tender in right lower area', 'abnormal'], ['Perianal', 'Skin tag and draining opening (fistula)', 'abnormal'], ['Joints', 'Normal', 'normal']],
    junior: ['How is Crohn disease different from a stomach bug?', [
      ['It’s long-lasting inflammation from the immune system, not a short infection', 'Right. It needs long-term care.', true],
      ['It’s contagious', 'No.'],
      ['It goes away in a week', 'It’s chronic.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Crohn disease with ileal involvement, perianal fistula, growth failure and aphthous ulcers', 'Correct.', true],
      ['Ulcerative colitis', 'No perianal fistula or small bowel; continuous colitis.'],
      ['Celiac disease', 'Growth failure, but not fistula.'],
    ]],
  },
  model: {
    junior: {
      layers: [['immune', 'The immune system attacks the gut', 'Over and over.'], ['patchy', 'Patchy spots from mouth to bottom', 'Skip areas.'], ['deep', 'Inflammation goes deep through the wall', 'Can make tunnels.'], ['growth', 'Inflammation steals energy for growing', 'Short and thin.']],
      clues: [['sores', 'Mouth sores', 'patchy', 'Anywhere in gut.'], ['rlq', 'Right lower belly pain', 'patchy', 'End of small intestine.'], ['fistula', 'Draining bump near bottom', 'deep', 'Tunnel.'], ['height', 'Not growing', 'growth', 'Inflammation.'], ['calpro', 'High stool calprotectin', 'immune', 'Gut inflammation.']],
      wrap: 'Haruto’s immune system attacks his gut in patches from mouth to bottom. The inflammation goes deep enough to form a tunnel near his bottom, and it uses up energy he needs to grow.',
    },
    senior: {
      layers: [['transmural', 'Transmural, skip-lesion inflammation', 'Any GI segment.'], ['gran', 'Noncaseating granulomas', 'Pathology.'], ['cyto', 'TNF-driven inflammation', 'Target for biologics.'], ['growthl', 'Growth failure', 'Cytokines and undernutrition.']],
      clues: [['mre', 'MR enterography: thickened terminal ileum', 'transmural', 'Ileal.'], ['scope', 'Colonoscopy: skip lesions, ulcers', 'transmural', 'Skip.'], ['bx', 'Granulomas on biopsy', 'gran', 'Pathology.'], ['crp', 'CRP and ESR high, albumin low', 'cyto', 'Systemic.'], ['peri', 'Perianal fistula', 'transmural', 'High-risk feature.']],
      wrap: 'Your model predicts that early anti-TNF therapy (with fistula care) can heal the gut and restore growth; exclusive enteral nutrition is an alternative induction option for some.',
    },
  },
  ddx: {
    junior: { options: [
      ['crohn', 'Crohn disease', 'leading', 'Not growing, mouth sores, bump near bottom.'],
      ['uc', 'Ulcerative colitis', 'possible', 'Usually bloody diarrhea, colon only.'],
      ['celiac', 'Celiac disease', 'possible', 'Also stunts growth.'],
    ] },
    senior: { options: [
      ['cd', 'Crohn disease', 'leading', 'Classic.'],
      ['uc', 'Ulcerative colitis', 'possible', 'Colon only.'],
      ['ye', 'Yersinia ileitis', 'possible', 'Acute.'],
      ['tb', 'Intestinal TB', 'possible', 'Exposure, caseating granulomas.'],
      ['celiac', 'Celiac disease', 'possible', 'tTG IgA.'],
    ] },
  },
  labs: { r: [
    ['Hemoglobin', '10.2', 'g/dL', '12–16', 'low'],
    ['Albumin', '2.9', 'g/dL', '3.5–5', 'low'],
    ['CRP', '4.8', 'mg/dL', '<1', 'high'],
    ['Fecal calprotectin', '1200', 'µg/g', '<50', 'high'],
    ['Colonoscopy and biopsies', 'Ileal ulcers, skip lesions, noncaseating granulomas', '', '—', 'abnormal'],
    ['MR enterography', 'Thickened terminal ileum, perianal fistula', '', '—', 'abnormal'],
  ] },
  decision: {
    junior: ['What helps Haruto grow and feel better?', [
      ['Medicine that calms the immune system, good nutrition and care for the bump near his bottom', 'Exactly. Healing helps him grow again.', true],
      ['Antibiotics only', 'Doesn’t treat the cause.'],
      ['Just eat more', 'Inflammation must be controlled.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Early anti-TNF therapy (infliximab or adalimumab) given perianal disease and growth failure, fistula drainage with seton if abscess, nutrition support, monitor growth and bone health; TB screening before biologic', 'Correct.', true],
      ['Long-term steroids', 'Harm growth and bones.'],
      ['Surgery first', 'Medical therapy first unless complications.'],
    ]],
    wrap: 'Haruto starts infliximab after his fistula is drained. Six months later, his pain is gone and he’s grown 4 cm.',
  },
  debrief: {
    science: 'In Crohn disease, the immune system keeps attacking parts of the gut. Inflammation can be patchy anywhere from mouth to anus and goes through the full wall, causing narrowing and tunnels (fistulas).',
    pearl: 'Poor growth, weight loss, mouth sores and perianal disease in a teen: think Crohn disease. Check growth curves.',
    uncertainty: 'Why Crohn disease is rising worldwide is unclear; diet, microbes and genes all seem to play a role.',
    human: 'Haruto felt self-conscious about his height. Watching his growth curve rise again was a big moment.',
    closing: 'A growth chart can be a diagnostic tool.',
  },
  founder: 'Teaching point: IBD comparison (Crohn vs UC table, future SVG original). Pairs with the UC case.',
});
