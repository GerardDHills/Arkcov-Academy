import { makeCase } from './kit';

// Anchor cases for the Junior and Senior Cadet Program units, part B.
// Values are illustrative teaching values. Every case seeds as a draft.

export const MATEO_BIKE = makeCase({
  code: 'CASE-068', slug: 'mateo-bike', room: 'emergency-department', emergency: true,
  title: 'The Cracked Helmet', summary: 'Diego flew over his handlebars. His helmet cracked, his wrist is bent, and his head is fine. Learn the physics that saved him.',
  specialty: 'Pediatric Emergency Medicine', system: 'Bones, Joints & Sports', minutes: [15, 25],
  patient: { name: 'Diego Reyes', age: 11, concern: 'Wrist pain after a bike crash', interests: ['BMX', 'Soccer'] },
  art: 'an 11-year-old Latino boy in a pediatric emergency room holding his left wrist against his chest, a cracked bike helmet with scuffs on the bed beside him, his older sister standing nearby, a nurse adjusting a splint, bright ER light',
  opening: {
    scene: 'Diego was racing down a hill when his front wheel hit a curb. He flew over the handlebars and landed on his outstretched left hand, then his head hit the sidewalk. His helmet has a long crack through it.',
    dialogue: 'My wrist looks like a fork. My head is OK, I think.',
    narrator: 'A crash is physics: speed, mass and how quickly you stop. A helmet changes how quickly your head stops.',
    narratorRole: 'Pediatric emergency physician',
  },
  history: {
    min: 3,
    q: [
      ['Did you pass out or forget anything?', 'No. I remember all of it.', 'No loss of consciousness or amnesia is reassuring after a head impact.'],
      ['Do you have a headache or feel like throwing up?', 'No headache. My wrist is the problem.', 'Worsening headache and vomiting would be red flags.'],
      ['How did you land?', 'On my hand, with my arm straight out.', 'A fall on an outstretched hand is the classic way to break the wrist.'],
      ['Can you feel and move your fingers?', 'Yes, they tingle a little.', 'Checking nerves and blood flow past an injury comes first.'],
      ['How fast were you going?', 'Really fast. It’s a big hill.', 'Higher speed means more energy to absorb.'],
      ['Does your neck hurt?', 'No.', 'Always ask about the neck after a head impact.'],
    ],
  },
  exam: {
    text: 'The nurse checks his vital signs and the doctor examines him head to toe.',
    f: [['Mental status', 'Alert and oriented, normal', 'normal'], ['Scalp', 'Small scrape, no swelling', 'note'], ['Neck', 'No tenderness', 'normal'], ['Left wrist', 'Swollen, bent backward like a dinner fork', 'abnormal'], ['Fingers', 'Pink, quick capillary refill, can move all', 'normal'], ['Helmet', 'Cracked shell, crushed foam liner', 'note']],
    junior: ['Why is the crushed helmet foam actually good news?', [
      ['The foam crushed so his head stopped more slowly, spreading out the force', 'Right. The helmet broke so his skull didn’t have to.', true],
      ['It means the helmet was cheap', 'Helmets are designed to crush. Replace one after any big crash.'],
      ['It means he hit his head harder than he thinks', 'It means the helmet absorbed the energy.'],
    ]],
    senior: ['How do you interpret the exam?', [
      ['Distal radius fracture with dorsal angulation; neurovascularly intact; low-risk head injury', 'Correct. Normal mental status, no LOC, no vomiting, no signs of skull fracture.', true],
      ['Needs a head CT because the helmet cracked', 'A cracked helmet alone is not a CT rule; the clinical decision rules are reassuring.'],
      ['Wrist sprain', 'Visible deformity indicates fracture until proven otherwise.'],
    ]],
  },
  act: {
    title: 'Injury care',
    junior: {
      prompt: 'Put the care steps in order.',
      steps: [['Check that he is awake and breathing', 'Always first.'], ['Check the neck before moving him', 'Protect the spine.'], ['Check the fingers for color and feeling', 'Make sure blood and nerves work past the break.'], ['Splint the wrist the way it lies', 'Don’t try to straighten it.'], ['Get an X-ray', 'See the break.']],
      distractors: [['Pull the wrist straight right away', 'That can hurt nerves and vessels. Doctors do it with medicine for pain.'], ['Take his helmet off and throw it away before checking him', 'Patient first.']],
    },
    senior: {
      prompt: 'Order the trauma approach.',
      steps: [['Primary survey: airway, breathing, circulation, disability', 'ABCDE.'], ['Cervical spine assessment', 'Clinical clearance criteria.'], ['Head injury risk assessment', 'PECARN rule for imaging decisions.'], ['Distal neurovascular exam', 'Median nerve and radial pulse.'], ['Splint, analgesia, radiographs', 'Then closed reduction if needed.']],
      distractors: [['CT head for every cracked helmet', 'Use validated rules to avoid unneeded radiation.'], ['Reduce before checking pulses', 'Document the neurovascular exam first.']],
    },
  },
  model: {
    junior: {
      layers: [['energy', 'Fast bike, lots of energy', 'Energy has to go somewhere in a crash.'], ['hand', 'He stopped himself with his hand', 'The force went up the arm.'], ['break', 'The wrist bone bent and broke', 'Like a dinner fork.'], ['helmet', 'The helmet crushed instead of his skull', 'Slowing the stop protected his brain.']],
      clues: [['hill', 'Big hill, high speed', 'energy', 'More speed means much more energy.'], ['fall', 'Landed on outstretched hand', 'hand', 'The classic way to break a wrist.'], ['fork', 'Dinner-fork deformity', 'break', 'The end of the radius tipped backward.'], ['foam', 'Crushed foam liner', 'helmet', 'Energy absorbed.'], ['normal', 'Normal mental status', 'helmet', 'His brain was protected.']],
      wrap: 'Diego’s speed carried a lot of energy. His hand took the force and his wrist broke, while his helmet crushed to protect his brain.',
    },
    senior: {
      layers: [['ke', 'Kinetic energy (½mv²)', 'Doubling speed quadruples energy.'], ['impulse', 'Impulse: force × time = change in momentum', 'Longer stopping time, lower peak force.'], ['foosh', 'Axial load through an extended wrist', 'Dorsal angulation of the distal radius.'], ['protect', 'Helmet foam deformation', 'Extends deceleration time and lowers brain acceleration.']],
      clues: [['speed', 'High downhill speed', 'ke', 'Energy scales with velocity squared.'], ['crack', 'Cracked shell, crushed liner', 'protect', 'Energy absorbed by the helmet.'], ['wrist', 'Dinner-fork deformity', 'foosh', 'Classic distal radius fracture.'], ['brain', 'No LOC, normal exam', 'impulse', 'Lower peak force reached the brain.'], ['tingle', 'Mild finger tingling', 'foosh', 'Median nerve stretch; recheck after reduction.']],
      wrap: 'Your model predicts a dorsally angulated distal radius fracture on X-ray that may need reduction, and it explains why a helmet is replaced after a single crash.',
    },
  },
  ddx: {
    junior: { options: [
      ['radius', 'Broken wrist (radius)', 'leading', 'Bent like a fork after landing on his hand.'],
      ['sprain', 'Sprained wrist', 'possible', 'Can swell, but doesn’t bend the wrist out of shape.'],
      ['head', 'Brain injury', 'cantmiss', 'Always check after a head hit. He is alert with no red flags.'],
      ['elbow', 'Broken elbow', 'possible', 'Check the joint above and below every injury.'],
    ] },
    senior: { options: [
      ['drf', 'Distal radius fracture', 'leading', 'Deformity after FOOSH.'],
      ['scaph', 'Scaphoid fracture', 'possible', 'Snuffbox tenderness; often missed on first X-ray.'],
      ['supra', 'Supracondylar humerus fracture', 'cantmiss', 'Examine the elbow; risk to the brachial artery.'],
      ['tbi', 'Intracranial injury', 'cantmiss', 'Low risk by PECARN; observe.'],
      ['physis', 'Growth plate (Salter-Harris) injury', 'possible', 'Common in children; affects future growth.'],
    ] },
  },
  labs: { title: 'Imaging', r: [
    ['Wrist X-ray', 'Distal radius fracture, dorsally angulated 25°', '', '—', 'abnormal'],
    ['Elbow X-ray', 'Normal', '', '—', 'normal'],
    ['Head CT', 'Not indicated by PECARN criteria', '', '—', 'note'],
  ] },
  decision: {
    junior: ['What happened to Diego?', [
      ['A broken wrist, and a helmet that did its job', 'Exactly. A cast and a new helmet.', true],
      ['A sprain', 'The X-ray shows a break.'],
      ['A serious brain injury', 'His brain is fine. That’s the helmet’s gift.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Closed reduction under sedation, cast for about 4 to 6 weeks, recheck nerves, replace the helmet', 'Correct. Children’s bones remodel well.', true],
      ['CT head and admission', 'Not indicated.'],
      ['Sling only', 'Angulated fractures need reduction and casting.'],
    ]],
    wrap: 'Diego’s wrist is straightened under sedation and casted. His teammates sign it. His sister buys him a new helmet with a note: “This one is for the next crash.”',
  },
  debrief: {
    science: 'A moving body carries energy. In a crash that energy has to go somewhere. A helmet’s foam crushes, which makes the head stop more slowly. By Newton’s second law, a longer stopping time means a smaller force on the brain.',
    pearl: 'After any hard crash, replace the helmet, even if it looks fine. The foam only protects once.',
    uncertainty: 'Some children with mild head injuries are watched rather than scanned. Healers weigh radiation risk against the chance of missing bleeding.',
    human: 'Diego almost didn’t wear his helmet that day because his friends weren’t. One decision changed his whole story.',
    closing: 'Engineers and healers protect people together.',
  },
  founder: 'Anchor case for Junior Unit 8 (Forces, Motion & Injury). Teaching point: impulse and energy, FOOSH fractures. Run with the egg-drop helmet lab.',
});

export const BABY_HEARING = makeCase({
  code: 'CASE-069', slug: 'baby-hearing', room: 'newborn-nursery',
  title: 'Did She Hear That?', summary: 'Baby Zuri passes every newborn check but one: her hearing screen. Discover how sound waves, an ear and a hidden virus connect.',
  specialty: 'Neonatology', system: 'Newborn', minutes: [15, 25],
  patient: { name: 'Zuri Mensah', age: '2 days', concern: 'Failed newborn hearing screen in both ears', interests: [] },
  art: 'a 2-day-old baby girl sleeping in a hospital bassinet with a tiny soft hearing-screen earphone on one ear and small sensor stickers on her forehead, a hearing screener with a tablet beside her, her mother watching from a hospital bed, soft warm nursery light',
  opening: {
    scene: 'Zuri was born small but healthy. Before discharge, every baby gets a hearing screen. Tiny earphones play soft clicks while sensors read her brain’s response. She refers (fails) in both ears, twice.',
    dialogue: 'She startles when the door slams. How can she not hear?',
    narrator: 'Hearing is waves turned into nerve signals. A screen checks every step of that path.',
    narratorRole: 'Neonatologist',
    speaker: 'Zuri’s mother',
  },
  history: {
    min: 3,
    speaker: 'Zuri’s mother',
    prompt: 'Ask Zuri’s mother about the pregnancy. Ask at least 3.',
    q: [
      ['Were you sick during the pregnancy?', 'I had a fever and was tired for about a week early on. My daycare kids were all sick.', 'Toddlers in daycare often shed cytomegalovirus (CMV) in saliva and urine.'],
      ['Was she born early or small?', 'On time but small, 2.4 kilograms.', 'Being small for gestational age can be a clue to infection before birth.'],
      ['Does anyone in the family have hearing loss as a child?', 'No.', 'Many permanent childhood hearing loss cases are genetic, so family history matters.'],
      ['Did she need oxygen or medicines that can affect hearing?', 'No.', 'Some antibiotics and severe jaundice can harm hearing.'],
      ['How was her jaundice?', 'A little yellow, nothing needed.', 'Very high bilirubin can damage the hearing nerve.'],
    ],
  },
  exam: {
    text: 'The neonatologist examines Zuri.',
    f: [['Weight', '2.4 kg (small for gestational age)', 'abnormal'], ['Head size', 'Small for age', 'abnormal'], ['Skin', 'A few tiny purple dots', 'abnormal'], ['Liver and spleen', 'Spleen tip felt', 'abnormal'], ['Ears', 'Normal shape, canals open', 'normal'], ['Eyes', 'Red reflex present', 'normal']],
    junior: ['Which clue suggests this isn’t only an ear problem?', [
      ['Small head, tiny purple dots and a large spleen point to an infection before birth', 'Right. Several body systems are involved, so look for one cause.', true],
      ['Her ears look normal, so nothing is wrong', 'The problem is inside the ear and nerve, which you can’t see.'],
      ['She startles at loud noises, so she can hear', 'Startling to very loud sounds is possible with significant hearing loss.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Bilateral failed screen plus SGA, microcephaly, petechiae and splenomegaly suggest symptomatic congenital CMV', 'Correct. Test urine or saliva for CMV within 21 days of birth.', true],
      ['Fluid in the ear canals after delivery', 'Common cause of a false refer, but doesn’t explain the other findings.'],
      ['Genetic hearing loss only', 'Possible, but the systemic signs point to infection.'],
    ]],
  },
  model: {
    junior: {
      layers: [['virus', 'Mom caught a virus from toddlers', 'Mild for her.'], ['cross', 'The virus crossed to the baby', 'Through the placenta.'], ['ear', 'It damaged the inner ear', 'The cochlea turns sound waves into nerve signals.'], ['other', 'It affected other organs too', 'Brain, blood and spleen.']],
      clues: [['daycare', 'Mom works with toddlers', 'virus', 'Toddlers spread CMV in saliva.'], ['fever', 'Mom’s fever early in pregnancy', 'cross', 'Early infection is the most harmful.'], ['screen', 'Failed both ears', 'ear', 'Sound isn’t reaching the brain.'], ['dots', 'Tiny purple dots', 'other', 'Low platelets.'], ['head', 'Small head', 'other', 'The virus affected brain growth.']],
      wrap: 'Zuri’s mom caught CMV from the toddlers she cares for. The virus crossed the placenta and harmed Zuri’s inner ears and other organs.',
    },
    senior: {
      layers: [['prim', 'Primary maternal CMV infection', 'Highest fetal risk with early-pregnancy primary infection.'], ['transpl', 'Transplacental transmission', 'Most common congenital infection in the US.'], ['coch', 'Cochlear and auditory nerve injury', 'Sensorineural hearing loss, may progress.'], ['sys', 'Systemic congenital disease', 'IUGR, microcephaly, thrombocytopenia, hepatosplenomegaly.']],
      clues: [['child', 'Daycare exposure', 'prim', 'Leading source for pregnant women.'], ['early', 'First-trimester febrile illness', 'transpl', 'Severe sequelae.'], ['abr', 'Bilateral ABR refer', 'coch', 'Sensorineural loss.'], ['pete', 'Petechiae', 'sys', 'Thrombocytopenia.'], ['sga', 'SGA and microcephaly', 'sys', 'Symptomatic disease.']],
      wrap: 'Your model predicts a positive urine CMV PCR, low platelets and possibly periventricular calcifications on head ultrasound.',
    },
  },
  ddx: {
    junior: { options: [
      ['cmv', 'Infection before birth (CMV)', 'leading', 'Hearing plus other organs affected.'],
      ['fluid', 'Fluid in the ears from birth', 'possible', 'Common, but wouldn’t explain the dots or small head.'],
      ['genes', 'Hearing loss from genes', 'possible', 'Common cause of childhood hearing loss.'],
      ['fine', 'Her hearing is fine', 'unlikely', 'Two failed screens in both ears need follow-up.'],
    ] },
    senior: { options: [
      ['ccmv', 'Symptomatic congenital CMV', 'leading', 'Multisystem findings plus SNHL.'],
      ['toxo', 'Congenital toxoplasmosis', 'possible', 'Hydrocephalus, diffuse calcifications, chorioretinitis.'],
      ['rub', 'Congenital rubella', 'possible', 'Cataracts, heart defects, deafness; rare with vaccination.'],
      ['gjb2', 'Connexin 26 (GJB2) hearing loss', 'possible', 'Most common genetic cause; no systemic signs.'],
      ['syph', 'Congenital syphilis', 'cantmiss', 'Always check maternal syphilis status.'],
    ] },
  },
  labs: { both: true, r: [
    ['Urine CMV PCR', 'Positive', '', 'negative', 'abnormal', 'Must be tested before 21 days of life'],
    ['Platelets', '62', '× 10³/µL', '150–450', 'low'],
    ['ALT', '88', 'U/L', 'under 45', 'high'],
    ['Head ultrasound', 'Periventricular calcifications', '', '—', 'abnormal'],
    ['Diagnostic ABR', 'Moderate to severe hearing loss, both ears', '', '—', 'abnormal'],
    ['Maternal syphilis screen', 'Negative', '', 'negative', 'normal'],
  ] },
  decision: {
    junior: ['What explains Zuri’s failed hearing screen?', [
      ['Congenital CMV damaged her inner ears; she can start medicine and get hearing aids early', 'Exactly. Early hearing support helps her learn language on time.', true],
      ['Fluid that will drain on its own', 'The tests show a nerve-level hearing loss.'],
      ['Nothing; rescreen at age 5', 'Waiting would cost her years of language.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Symptomatic congenital CMV with SNHL: oral valganciclovir for 6 months, hearing aids, audiology and developmental follow-up', 'Correct. Antiviral therapy can preserve hearing.', true],
      ['Observe; CMV is self-limited', 'Symptomatic disease with hearing loss benefits from treatment.'],
      ['Cochlear implant immediately', 'Hearing aids first; implants are considered later if needed.'],
    ]],
    wrap: 'Zuri starts valganciclovir and gets tiny pink hearing aids at 3 months. At her first birthday party, she turns toward her name every time.',
  },
  debrief: {
    science: 'Sound is a pressure wave. The eardrum and tiny bones pass it to the cochlea, where hair cells turn vibrations into nerve signals. A newborn hearing screen measures that whole path in a few minutes, while the baby sleeps.',
    pearl: 'Hearing is checked by 1 month, confirmed by 3 months, and supported by 6 months. Babies who hear early learn language on time.',
    uncertainty: 'Many pregnant people never know they had CMV. Researchers are studying whether screening during pregnancy would help.',
    human: 'Zuri’s mother felt guilty for working in daycare. Simple handwashing after diaper changes and not sharing utensils lower the risk; no one is to blame.',
    closing: 'A two-minute screen can change a child’s whole life of learning.',
  },
  founder: 'Anchor case for Junior Unit 9 (Waves & Medical Imaging). Teaching point: sound as a wave; cochlea as a transducer; ABR. Pair with the sound-wave lab.',
});

export const KAYLA_CO = makeCase({
  code: 'CASE-070', slug: 'kayla-co', room: 'emergency-department', emergency: true,
  title: 'The Generator in the Garage', summary: 'After an ice storm knocks out the power, a whole family has headaches. The danger is invisible and has no smell.',
  specialty: 'Emergency Medicine', system: 'Emergency & Resuscitation', minutes: [15, 25],
  patient: { name: 'Brynn Morris', age: 12, concern: 'Headache, vomiting and dizziness in the whole family', interests: ['Basketball', 'Baking'] },
  art: 'a 12-year-old white girl with a red ponytail in an emergency room wearing a clear oxygen mask, sitting on a stretcher next to her younger brother and mother who also wear masks, snow visible through the window, worried but calm, soft hospital light',
  opening: {
    scene: 'An ice storm knocked out the power two days ago. To stay warm, the family ran a gas generator in the attached garage with the door cracked open. This morning Brynn, her brother and her mom all woke up with pounding headaches and nausea. The dog wouldn’t get up.',
    dialogue: 'We all have the flu, I think. My head is splitting.',
    narrator: 'When everyone in a home is “sick” at once, especially in winter, think about the air.',
    narratorRole: 'Emergency physician',
  },
  history: {
    min: 3,
    q: [
      ['Is everyone in the house sick?', 'Me, my brother, my mom. Even our dog.', 'A household cluster with pets affected points to a shared exposure, not a virus.'],
      ['How have you been heating the house?', 'Mom put the generator in the garage.', 'Fuel-burning engines make carbon monoxide.'],
      ['Do you feel better when you go outside?', 'Yes, I felt better at school yesterday.', 'Symptoms that improve away from home are a classic clue.'],
      ['Any fever or runny nose?', 'No fever.', 'Flu usually brings fever and body aches.'],
      ['Do you feel confused or have chest pain?', 'I feel foggy. No chest pain.', 'Confusion and chest pain are signs of severe poisoning.'],
      ['Is there a carbon monoxide detector?', 'I don’t think we have one.', 'Detectors save lives.'],
    ],
  },
  exam: {
    text: 'Everyone is placed on 100% oxygen right away. You examine Brynn.',
    f: [['Pulse oximeter', '99%', 'note'], ['Heart rate', '112', 'high'], ['Mental status', 'Slow to answer', 'abnormal'], ['Skin', 'Normal color', 'normal'], ['Neurologic exam', 'Unsteady when walking', 'abnormal']],
    junior: ['Her oxygen reading is 99%. Why might it be wrong?', [
      ['The finger sensor can’t tell carbon monoxide-hemoglobin from oxygen-hemoglobin', 'Right. Both look red to the sensor, so the reading looks normal even when oxygen delivery is poor.', true],
      ['99% means she can’t be poisoned', 'That’s the trap. A normal pulse oximeter doesn’t rule out CO poisoning.'],
      ['The sensor is broken', 'It works. It just can’t see carbon monoxide.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Suspected CO poisoning; pulse oximetry is falsely reassuring; check carboxyhemoglobin by co-oximetry', 'Correct. Treat with 100% oxygen while confirming.', true],
      ['Viral illness in the family', 'Afebrile household cluster with a generator indoors.'],
      ['Normal oxygenation; discharge', 'SpO2 cannot detect COHb.'],
    ]],
  },
  act: {
    title: 'Get out and get oxygen',
    junior: {
      prompt: 'Put the safety steps in order.',
      steps: [['Get everyone out of the house into fresh air', 'Stop the exposure first.'], ['Call 911 from outside', 'Firefighters can test the air.'], ['Give 100% oxygen', 'Pushes carbon monoxide off hemoglobin faster.'], ['Check CO levels in the blood', 'Confirms how much was absorbed.'], ['Never run engines indoors or in garages', 'Prevents the next one.']],
      distractors: [['Open a window and go back to sleep', 'Not enough. Leave the house.'], ['Stay home and take flu medicine', 'This isn’t the flu.']],
    },
    senior: {
      prompt: 'Order the management.',
      steps: [['Remove from the source', 'Scene safety.'], ['100% oxygen by non-rebreather', 'Half-life of COHb falls from about 5 hours to about 1 hour.'], ['Co-oximetry COHb, ECG, troponin, lactate', 'Assess severity and cardiac injury.'], ['Consider hyperbaric oxygen for severe cases', 'Loss of consciousness, neurologic signs, very high COHb or pregnancy.'], ['Notify public health and test the home', 'Others may still be exposed.']],
      distractors: [['Rely on SpO2 to guide oxygen', 'Falsely normal in CO poisoning.'], ['Room air if comfortable', 'High-flow oxygen speeds elimination.']],
    },
  },
  model: {
    junior: {
      layers: [['source', 'The generator made invisible gas', 'Carbon monoxide: no color, no smell.'], ['blood', 'CO grabs hemoglobin', 'It sticks about 250 times more tightly than oxygen.'], ['less', 'Less oxygen reaches the body', 'Red cells are carrying CO instead.'], ['signs', 'Headache, vomiting, confusion', 'The brain and heart feel it first.']],
      clues: [['gen', 'Generator in the garage', 'source', 'Fumes leaked into the house.'], ['all', 'Whole family and dog sick', 'source', 'Same air, same poison.'], ['ox', 'Pulse oximeter reads 99%', 'blood', 'The sensor is fooled by CO on hemoglobin.'], ['head', 'Splitting headache', 'signs', 'The brain is short on oxygen.'], ['better', 'Better at school', 'source', 'Away from the gas.']],
      wrap: 'The generator released carbon monoxide into the house. CO grabbed hemoglobin in the family’s red cells, so less oxygen reached their brains.',
    },
    senior: {
      layers: [['inc', 'Incomplete combustion', 'Hydrocarbon fuel produces CO in enclosed spaces.'], ['bind', 'CO binds hemoglobin (COHb)', 'Affinity about 240 times that of oxygen.'], ['shift', 'Left-shifted dissociation curve', 'Remaining oxygen is held more tightly.'], ['cell', 'Cellular toxicity', 'Inhibits cytochrome oxidase; neurologic and cardiac injury.']],
      clues: [['gen', 'Indoor generator use', 'inc', 'Common after storms.'], ['cluster', 'Household and pet cluster', 'inc', 'Shared exposure.'], ['spo2', 'Normal SpO2', 'bind', 'Oximeters misread COHb.'], ['fog', 'Ataxia and slowed thinking', 'cell', 'CNS toxicity.'], ['hr', 'Tachycardia', 'shift', 'Tissue hypoxia despite normal PaO2.']],
      wrap: 'Your model predicts an elevated COHb on co-oximetry with a normal PaO2, and it explains delayed neurologic symptoms that can appear weeks later.',
    },
  },
  ddx: {
    junior: { options: [
      ['co', 'Carbon monoxide poisoning', 'leading', 'A generator indoors and the whole family sick.'],
      ['flu', 'The flu', 'possible', 'Spreads in families, but usually with fever and no pets affected.'],
      ['food', 'Food poisoning', 'possible', 'Could cause vomiting together, but not confusion that improves outside.'],
      ['mening', 'Meningitis', 'cantmiss', 'Headache and vomiting, but usually with fever and stiff neck.'],
    ] },
    senior: { options: [
      ['co', 'Carbon monoxide poisoning', 'leading', 'Exposure plus cluster plus symptoms.'],
      ['cn', 'Cyanide toxicity', 'possible', 'Consider in house fires with smoke inhalation.'],
      ['viral', 'Viral gastroenteritis', 'possible', 'Afebrile cluster could mimic it.'],
      ['menin', 'Meningitis', 'cantmiss', 'Fever, neck stiffness.'],
      ['meth', 'Methemoglobinemia', 'possible', 'Cyanosis with normal PaO2; different exposure.'],
    ] },
  },
  labs: { title: 'Laboratory', both: true, r: [
    ['Carboxyhemoglobin (COHb)', '24', '%', 'under 3 (nonsmoker)', 'high'],
    ['Pulse oximetry', '99', '%', '95–100', 'note', 'Falsely normal'],
    ['Lactate', '3.1', 'mmol/L', 'under 2', 'high'],
    ['Troponin', 'Normal', '', 'normal', 'normal'],
    ['ECG', 'Sinus tachycardia', '', '—', 'note'],
  ] },
  decision: {
    junior: ['What made the family sick?', [
      ['Carbon monoxide from the generator', 'Exactly. Oxygen treatment and a CO detector at home.', true],
      ['The flu', 'No fever, and the dog got sick too.'],
      ['Bad leftovers', 'The pattern fits the air, not food.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['CO poisoning with neurologic symptoms: 100% oxygen, consult for hyperbaric therapy, notify the fire department, follow-up for delayed neurologic effects', 'Correct.', true],
      ['Discharge home with antiemetics', 'They would return to the same air.'],
      ['Oxygen only until SpO2 is normal', 'SpO2 was never abnormal.'],
    ]],
    wrap: 'The fire department finds dangerous CO levels in the house. After hyperbaric oxygen, Brynn’s fog lifts. A neighbor donates two CO detectors.',
  },
  debrief: {
    science: 'Burning fuel without enough oxygen makes carbon monoxide. It binds hemoglobin far more tightly than oxygen does, so red cells carry less oxygen. Breathing pure oxygen pushes it off faster, and pressurized oxygen faster still.',
    pearl: 'Never run a generator, grill or car in a home or garage, even with the door open. Put a CO detector on every floor.',
    uncertainty: 'Doctors still debate exactly who benefits most from hyperbaric oxygen.',
    human: 'Brynn’s mom was trying to keep her kids warm. Storm safety education reaches families before the next disaster.',
    closing: 'Some of the most dangerous threats are the ones you can’t see. Healers learn to look for them.',
  },
  founder: 'Anchor case for Junior Unit 10 (Earth, Sky & Health). Teaching point: combustion chemistry, hemoglobin binding, disaster safety. Pair with the hazard-mapping activity.',
});

export const ETHAN_AML = makeCase({
  code: 'CASE-071', slug: 'ethan-aml', room: 'blood-cancer-center',
  title: 'A Match for Minh', summary: 'Minh’s leukemia came back fighting. Learn how stem cells, cell division and a donor’s gift can cure cancer.',
  specialty: 'Pediatric Oncology', system: 'Blood & Cancer', minutes: [20, 30], seniorOnly: false,
  patient: { name: 'Minh Nguyen', age: 14, concern: 'Bruises, fatigue and gum bleeding', interests: ['Piano', 'Chess'] },
  art: 'a 14-year-old Vietnamese American boy in a hospital infusion chair wearing a soft beanie, smiling weakly while holding a chess piece, an IV pole beside him, his older sister in the next chair, a hematologist showing them a tablet, hopeful warm light',
  opening: {
    scene: 'Minh has had bruises on his legs for two weeks. His gums bleed when he brushes, and he fell asleep during piano practice. Today his doctor called with his blood counts.',
    dialogue: 'I thought I was just tired from finals. My gums bleed every time I brush.',
    narrator: 'Leukemia begins with one stem cell that forgets how to stop dividing.',
    narratorRole: 'Pediatric oncologist',
  },
  history: {
    min: 3,
    q: [
      ['How long have you noticed the bruises?', 'About two weeks. I didn’t hit anything.', 'Bruises without injury suggest low platelets.'],
      ['Have you had fevers or infections?', 'A fever last week that went away.', 'Low normal white cells means poor infection defense.'],
      ['Are you short of breath when climbing stairs?', 'Yes, it’s embarrassing.', 'Anemia lowers oxygen delivery.'],
      ['Any bone pain or swollen gums?', 'My gums look puffy.', 'Monocytic AML can infiltrate the gums.'],
      ['Do you have brothers or sisters?', 'One sister, Linh. She’s 17.', 'A full sibling has a 1 in 4 chance of being an HLA match.'],
    ],
  },
  exam: {
    text: 'The oncologist examines Minh.',
    f: [['Skin', 'Bruises and tiny red dots (petechiae) on both legs', 'abnormal'], ['Conjunctiva', 'Pale', 'abnormal'], ['Gums', 'Swollen, bleeding at the edges', 'abnormal'], ['Lymph nodes', 'Not enlarged', 'normal'], ['Liver and spleen', 'Spleen tip felt', 'abnormal']],
    junior: ['Bruises, paleness and fevers together suggest what?', [
      ['All three blood cell lines are low, so the bone marrow isn’t working normally', 'Right. Red cells (pale), platelets (bruises) and white cells (infections).', true],
      ['He bumps into things a lot', 'Bruises without injury plus paleness and fever point to the marrow.'],
      ['He isn’t eating enough iron', 'Iron deficiency causes paleness, not bruises and fevers.'],
    ]],
    senior: ['How do you interpret the exam?', [
      ['Signs of marrow failure (anemia, thrombocytopenia, neutropenia) with gingival infiltration: acute leukemia until proven otherwise', 'Correct. A CBC with smear and a bone marrow exam are next.', true],
      ['ITP', 'ITP causes isolated thrombocytopenia without pallor or gum infiltration.'],
      ['Scurvy', 'Gum bleeding and bruising occur, but not marrow failure.'],
    ]],
  },
  model: {
    junior: {
      layers: [['stem', 'A blood stem cell gets a DNA mistake', 'It stops listening to “stop dividing” signals.'], ['crowd', 'Blast cells multiply and crowd the marrow', 'Like weeds taking over a garden.'], ['low', 'Normal blood cells can’t be made', 'Fewer red cells, platelets and white cells.'], ['signs', 'Tired, bruises and fevers', 'What Minh feels.']],
      clues: [['blast', 'Blasts in his blood', 'crowd', 'Immature cells spilling out of the marrow.'], ['pale', 'Pale and short of breath', 'low', 'Not enough red cells.'], ['bruise', 'Bruises and petechiae', 'low', 'Not enough platelets.'], ['fever', 'Recent fever', 'low', 'Not enough working white cells.'], ['gums', 'Swollen gums', 'crowd', 'Leukemia cells can move into tissues.']],
      wrap: 'One blood stem cell picked up DNA mistakes and kept dividing. Its offspring crowded out Minh’s healthy marrow, so he can’t make enough normal blood cells.',
    },
    senior: {
      layers: [['mut', 'Acquired mutations in a myeloid progenitor', 'Block differentiation and drive proliferation.'], ['clone', 'Clonal expansion of myeloblasts', 'More than 20% blasts in marrow defines AML.'], ['fail', 'Marrow failure', 'Displacement of normal hematopoiesis.'], ['tissue', 'Extramedullary infiltration', 'Gums, skin, spleen.'], ['risk', 'Relapse risk', 'High-risk genetics favor transplant.']],
      clues: [['auer', 'Auer rods on smear', 'clone', 'Myeloid lineage.'], ['cbc', 'Pancytopenia with circulating blasts', 'fail', 'Marrow replaced.'], ['ging', 'Gingival hypertrophy', 'tissue', 'Monocytic infiltration.'], ['flt3', 'FLT3-ITD mutation', 'mut', 'High-risk marker.'], ['relapse', 'Relapse after first remission', 'risk', 'Indication for transplant.']],
      wrap: 'Your model predicts that chemotherapy induces remission, but with high-risk genetics and relapse, cure depends on replacing the marrow with a donor’s healthy stem cells.',
    },
  },
  ddx: {
    junior: { options: [
      ['leuk', 'Leukemia (blood cancer)', 'leading', 'All blood cells low with blast cells in the blood.'],
      ['itp', 'Low platelets from an immune reaction (ITP)', 'possible', 'Causes bruises, but red and white cells are normal.'],
      ['aplastic', 'Bone marrow that stopped working (aplastic anemia)', 'possible', 'All counts low, but no blast cells.'],
      ['iron', 'Low iron', 'unlikely', 'Doesn’t cause bruises and fevers.'],
    ] },
    senior: { options: [
      ['aml', 'Acute myeloid leukemia', 'leading', 'Myeloblasts with Auer rods.'],
      ['all', 'Acute lymphoblastic leukemia', 'possible', 'More common in children; flow cytometry distinguishes it.'],
      ['aa', 'Aplastic anemia', 'possible', 'Pancytopenia with an empty marrow.'],
      ['apl', 'Acute promyelocytic leukemia', 'cantmiss', 'High risk of bleeding from DIC; check clotting today.'],
      ['ebv', 'EBV with cytopenias', 'unlikely', 'Lymphadenopathy, atypical lymphocytes.'],
    ] },
  },
  labs: { r: [
    ['White blood cells', '38.2', '× 10³/µL', '4.5–13.5', 'high', '62% blasts'],
    ['Hemoglobin', '7.1', 'g/dL', '13–16', 'low'],
    ['Platelets', '18', '× 10³/µL', '150–450', 'low'],
    ['Absolute neutrophil count', '0.4', '× 10³/µL', '1.5–8.0', 'low'],
    ['Peripheral smear', 'Myeloblasts with Auer rods', '', '—', 'abnormal'],
    ['Fibrinogen', '260', 'mg/dL', '200–400', 'normal', 'No DIC'],
    ['HLA typing (sister Linh)', '10 of 10 match', '', '—', 'note'],
  ] },
  decision: {
    junior: ['What gives Minh the best chance of a cure?', [
      ['Chemotherapy, then a stem cell transplant from his sister, who is a perfect match', 'Exactly. Her healthy stem cells will rebuild his blood.', true],
      ['Iron pills and rest', 'This is leukemia, not low iron.'],
      ['Waiting to see if it goes away', 'Leukemia doesn’t go away without treatment.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Induction chemotherapy; with relapsed FLT3-positive AML, proceed to matched sibling hematopoietic stem cell transplant', 'Correct. Transplant offers graft-versus-leukemia effect.', true],
      ['Steroids alone', 'Not effective for AML.'],
      ['Transplant without achieving remission first', 'Remission before transplant improves outcomes.'],
    ]],
    wrap: 'Minh reaches remission again. Linh donates her stem cells. On day 21, his new white cells appear. He plays piano at the hospital’s spring concert.',
  },
  debrief: {
    science: 'Blood stem cells divide by mitosis to make every kind of blood cell. Cancer happens when mutations break the controls that tell cells when to stop dividing and when to mature. A stem cell transplant replaces the patient’s marrow with healthy donor stem cells.',
    pearl: 'Bruising, paleness and repeated fevers together mean check a complete blood count. When all three cell lines are low, think about the marrow.',
    uncertainty: 'Not every patient has a matched sibling. Registries, cord blood and half-matched family donors help, and research continues.',
    human: 'Linh was nervous about donating. Learning that her body would replace the cells within weeks helped her say yes.',
    closing: 'Every donor registry swab could be someone’s Linh.',
  },
  founder: 'Anchor case for Senior Unit 3 (Cell Division, Stem Cells & Cancer). Teaching point: cell cycle control, clonal expansion, HSCT. Invite a transplant physician or a donor.',
});

export const MARCUS_RHABDO = makeCase({
  code: 'CASE-072', slug: 'marcus-rhabdo', room: 'sports-medicine-clinic',
  title: 'Tea-Colored', summary: 'After a punishing first day of conditioning, Jamal’s legs are rock hard and his urine looks like cola. Follow energy from glucose to muscle to kidney.',
  specialty: 'Sports Medicine', system: 'Bones, Joints & Sports', minutes: [20, 30],
  patient: { name: 'Jamal Webb', age: 16, concern: 'Severe leg pain and dark urine after workouts', interests: ['Sprinting', 'Music production'] },
  art: 'a 16-year-old Black teenage sprinter in a track hoodie sitting on a sports clinic exam table wincing and rubbing his swollen thighs, a clear specimen cup with dark tea-colored urine on the counter, a sports medicine doctor examining him, bright clinic light',
  opening: {
    scene: 'Jamal came back from summer break and the new coach ran 100 squat jumps and repeat 400-meter sprints. Jamal pushed through cramps. Two days later his thighs are swollen and too sore to bend, and his urine is the color of cola.',
    dialogue: 'I’ve been sore before, but never like this. And my pee is brown.',
    narrator: 'Muscles run on ATP. When they are pushed past their limit, they can break apart, and the kidneys pay the price.',
    narratorRole: 'Sports medicine physician',
  },
  history: {
    min: 3,
    q: [
      ['What did the workout involve?', '100 squat jumps, then 8 sprints. No breaks. It was 32 °C.', 'Eccentric exercise, heat and unaccustomed intensity cause muscle breakdown.'],
      ['How much did you drink?', 'Not much. I didn’t want to cramp.', 'Dehydration reduces kidney blood flow.'],
      ['Do you take supplements?', 'Creatine and a pre-workout.', 'Stimulants can increase muscle stress.'],
      ['Do you have sickle cell trait?', 'I think so. My mom said I do.', 'Sickle cell trait raises the risk of exertional collapse and muscle breakdown with extreme exertion.'],
      ['Are you peeing less?', 'Less than usual.', 'Less urine may mean the kidneys are struggling.'],
    ],
  },
  exam: {
    text: 'The doctor examines Jamal.',
    f: [['Heart rate', '96', 'normal'], ['Thighs', 'Swollen, very tender, tight', 'abnormal'], ['Strength', 'Limited by pain', 'abnormal'], ['Urine', 'Dark brown', 'abnormal'], ['Pulses in feet', 'Strong', 'normal']],
    junior: ['Why might Jamal’s urine be brown?', [
      ['Broken muscle cells released a protein that the kidneys are filtering out', 'Right. The protein is called myoglobin, and it can hurt the kidneys.', true],
      ['He is very dehydrated, so his urine is dark yellow', 'Dehydration makes urine dark yellow, not cola-brown.'],
      ['He ate beets', 'Beets turn urine pink-red, not brown, and don’t cause swollen muscles.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Exertional rhabdomyolysis with myoglobinuria; risk of acute kidney injury', 'Correct. Check CK, creatinine and potassium.', true],
      ['Delayed-onset muscle soreness only', 'DOMS does not cause dark urine or severe swelling.'],
      ['Compartment syndrome', 'Pulses are intact, but monitor tense muscles for this complication.'],
    ]],
  },
  model: {
    junior: {
      layers: [['energy', 'Muscles ran out of energy', 'ATP powers every muscle squeeze.'], ['break', 'Muscle cells broke open', 'Their insides leaked into the blood.'], ['myo', 'Myoglobin reached the kidneys', 'Turning urine brown.'], ['kidney', 'Kidneys are under stress', 'Less water made it worse.']],
      clues: [['jumps', '100 squat jumps and sprints', 'energy', 'Far beyond his training.'], ['heat', 'Hot day', 'energy', 'Heat adds stress.'], ['sore', 'Swollen, rock-hard thighs', 'break', 'Injured muscle swells.'], ['brown', 'Cola-colored urine', 'myo', 'Myoglobin in the urine.'], ['nodrink', 'Didn’t drink much', 'kidney', 'Less flow to flush the kidneys.']],
      wrap: 'Jamal pushed his muscles past their energy supply. Muscle cells broke apart and released myoglobin, which his kidneys are now filtering into brown urine.',
    },
    senior: {
      layers: [['atp', 'ATP depletion', 'Aerobic capacity exceeded; anaerobic glycolysis and lactate.'], ['pump', 'Ion pump failure', 'Na⁺/K⁺-ATPase fails; calcium floods the cell.'], ['lysis', 'Myocyte lysis', 'CK, myoglobin and potassium released.'], ['aki', 'Pigment nephropathy', 'Myoglobin is toxic to tubules, worse with dehydration and acidic urine.']],
      clues: [['ecc', 'Unaccustomed eccentric exercise', 'atp', 'High mechanical and metabolic stress.'], ['trait', 'Sickle cell trait', 'atp', 'Risk factor with extreme exertion and heat.'], ['ck', 'Very high CK', 'lysis', 'Marker of muscle breakdown.'], ['k', 'Potassium 5.6', 'lysis', 'Released from cells.'], ['cr', 'Rising creatinine', 'aki', 'Kidney injury.']],
      wrap: 'Your model predicts that aggressive IV fluids will bring the CK down and protect the kidneys, and that hyperkalemia must be watched on the ECG.',
    },
  },
  ddx: {
    junior: { options: [
      ['rhabdo', 'Muscle breakdown (rhabdomyolysis)', 'leading', 'Extreme workout, swollen muscles and brown urine.'],
      ['sore', 'Normal soreness', 'possible', 'Everyone gets sore, but not with brown urine.'],
      ['kidney', 'Kidney disease', 'possible', 'Could cause dark urine, but not swollen muscles.'],
      ['blood', 'Blood in the urine', 'possible', 'A dipstick can’t tell blood from myoglobin; a microscope can.'],
    ] },
    senior: { options: [
      ['er', 'Exertional rhabdomyolysis', 'leading', 'Classic history and findings.'],
      ['doms', 'Delayed-onset muscle soreness', 'possible', 'Normal urine, CK only mildly raised.'],
      ['meta', 'Metabolic myopathy (e.g., McArdle, CPT2 deficiency)', 'possible', 'Recurrent episodes should prompt testing.'],
      ['gn', 'Glomerulonephritis', 'possible', 'RBCs and casts on microscopy.'],
      ['cs', 'Compartment syndrome', 'cantmiss', 'Pain out of proportion, tense compartments.'],
    ] },
  },
  labs: { both: true, r: [
    ['Creatine kinase (CK)', '62,000', 'U/L', 'under 300', 'high'],
    ['Creatinine', '1.6', 'mg/dL', '0.6–1.1', 'high'],
    ['Potassium', '5.6', 'mmol/L', '3.5–5.0', 'high'],
    ['Urine dipstick blood', 'Large', '', 'negative', 'abnormal'],
    ['Urine microscopy red cells', '0–2', '/hpf', '0–2', 'normal', 'Dipstick positive without red cells means myoglobin'],
    ['Lactate', '1.4', 'mmol/L', 'under 2', 'normal', 'Normalized since the workout'],
  ] },
  decision: {
    junior: ['What is happening to Jamal?', [
      ['His muscles broke down from the extreme workout; IV fluids will flush his kidneys', 'Exactly. He will recover, then train back up slowly.', true],
      ['He has kidney disease forever', 'With treatment, most kidneys recover fully.'],
      ['He is just sore; ice and practice tomorrow', 'Brown urine is a warning sign.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Admit for IV isotonic fluids, monitor urine output, CK, creatinine and potassium; graduated return to training', 'Correct.', true],
      ['NSAIDs for pain and go home', 'NSAIDs can worsen kidney injury.'],
      ['Emergency fasciotomy', 'Only if compartment syndrome develops.'],
    ]],
    wrap: 'After three days of IV fluids, Jamal’s urine clears and his creatinine returns to normal. His school adopts acclimatization rules for all new coaches.',
  },
  debrief: {
    science: 'Muscle cells use ATP for every contraction. Short bursts rely on anaerobic glycolysis, which produces lactate. When demand outpaces supply for too long, the cell’s pumps fail, calcium floods in and the cell breaks apart, releasing CK, potassium and myoglobin.',
    pearl: 'Dark urine after hard exercise is an emergency. A dipstick positive for blood with few red cells on the microscope means myoglobin.',
    uncertainty: 'Not everyone with sickle cell trait is at equal risk; heat, hydration and training intensity matter most.',
    human: 'Jamal didn’t want to look weak by stopping. Coaches who build up workouts gradually and welcome water breaks protect their athletes.',
    closing: 'Strength grows from training that respects the body’s limits.',
  },
  founder: 'Anchor case for Senior Unit 4 (Metabolism & Energy). Teaching point: ATP, aerobic vs anaerobic metabolism, lactate, pigment nephropathy. Sensitive note on sickle cell trait without stigma.',
});
