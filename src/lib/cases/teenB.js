import { makeCase } from './kit';

// Emergency cases, part B: hydrocarbons, bites, anesthesia, water and fire. Values are illustrative teaching values.

const ER = 'Emergency & Resuscitation';

export const HYDROCARBON = makeCase({
  code: 'CASE-325', slug: 'hydrocarbon', room: 'emergency-department', emergency: true,
  title: 'Coughing After Lamp Oil', summary: 'Two-year-old Fintan drank lamp oil from a decorative lamp and immediately coughed and gagged. Now he’s breathing fast. The danger is in his lungs, not his stomach.',
  specialty: 'Pediatric Emergency Medicine', system: ER, minutes: [15, 20],
  patient: { name: 'Fintan Quinlan', age: 2, concern: 'Coughing and fast breathing after drinking lamp oil', interests: ['Trains', 'Playdough'] },
  art: 'a 2-year-old white toddler sitting on his father’s lap in an emergency department with a nasal oxygen cannula, coughing, a colorful decorative oil lamp in a clear bag, a chest X-ray on screen',
  opening: {
    scene: 'Fintan grabbed a colorful decorative oil lamp and took a sip. He immediately coughed, gagged and vomited. Now, two hours later, he’s breathing fast and has a cough.',
    dialogue: 'He coughed so hard right after.',
    narrator: 'Thin oily hydrocarbons spread easily into the lungs when coughed or aspirated, causing chemical pneumonia.',
    narratorRole: 'Pediatric emergency physician',
    speaker: 'Fintan’s father',
  },
  history: {
    min: 3, speaker: 'Fintan’s father',
    q: [
      ['What did he drink?', 'Lamp oil from a decorative lamp.', 'Low-viscosity hydrocarbon.'],
      ['Did he cough or choke right away?', 'Yes, a lot.', 'Aspiration likely.'],
      ['Did he vomit?', 'Once.', 'Re-exposure.'],
      ['Any trouble breathing now?', 'He’s breathing fast.', 'Pneumonitis.'],
      ['Did anyone try to make him vomit?', 'No.', 'Good; inducing vomiting is harmful.'],
    ],
  },
  exam: {
    text: 'The emergency physician examines Fintan.',
    f: [['Breathing rate', '48', 'high'], ['Oxygen', '93%', 'low'], ['Lungs', 'Crackles on the right', 'abnormal'], ['Temperature', '38.2 °C', 'high'], ['Breath smell', 'Like oil', 'note']],
    junior: ['Why shouldn’t you make a child vomit after swallowing lamp oil?', [
      ['Vomiting can send more oil into the lungs', 'Right.', true],
      ['It’s fine to do', 'It’s harmful.'],
      ['Because oil is safe to swallow', 'The lungs are the problem.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Hydrocarbon aspiration pneumonitis (low viscosity, high volatility); fever is common and doesn’t mean bacterial infection', 'Correct.', true],
      ['Bacterial pneumonia', 'Chemical pneumonitis; antibiotics not routinely needed.'],
      ['Foreign body aspiration', 'History of liquid ingestion.'],
    ]],
  },
  model: {
    junior: {
      layers: [['thin', 'Lamp oil is thin and slippery', 'Spreads easily.'], ['aspirate', 'Coughing sent some into his lungs', 'Aspiration.'], ['damage', 'It damages the lung’s slippery coating', 'Surfactant.'], ['breath', 'Lungs get inflamed and stiff', 'Fast breathing.']],
      clues: [['cough', 'Coughed right away', 'aspirate', 'Aspiration.'], ['fast', 'Fast breathing', 'breath', 'Lung injury.'], ['crackles', 'Crackles', 'damage', 'Inflammation.'], ['xray', 'Patchy X-ray changes', 'damage', 'Pneumonitis.'], ['fever', 'Fever', 'damage', 'Inflammation, not infection.']],
      wrap: 'Lamp oil is thin and slippery. Coughing sent some into Fintan’s lungs, where it damaged the slippery coating and inflamed the lungs, making him breathe fast.',
    },
    senior: {
      layers: [['visc', 'Low viscosity, high volatility', 'High aspiration risk.'], ['surf', 'Surfactant disruption', 'Atelectasis, V/Q mismatch.'], ['inflam', 'Chemical pneumonitis', 'Peaks 24 to 72 hours.'], ['obs', 'Observation rules', 'Asymptomatic at 6 hours with normal X-ray can go home.']],
      clues: [['cxr', 'Right lower lobe infiltrates', 'inflam', 'Imaging.'], ['spo2', 'SpO2 93%', 'surf', 'Hypoxemia.'], ['febr', 'Fever', 'inflam', 'Common.'], ['symptomatic', 'Symptomatic', 'obs', 'Admit.'], ['lamp', 'Lamp oil', 'visc', 'High risk.']],
      wrap: 'Your model predicts improvement over 2 to 5 days with oxygen and supportive care; antibiotics and steroids aren’t routinely helpful.',
    },
  },
  ddx: {
    junior: { options: [
      ['hc', 'Lung injury from lamp oil', 'leading', 'Coughing after drinking oil, fast breathing.'],
      ['pneumonia', 'Germ pneumonia', 'possible', 'Fever, but cause is the oil.'],
      ['asthma', 'Asthma', 'unlikely', 'No history.'],
    ] },
    senior: { options: [
      ['hap', 'Hydrocarbon aspiration pneumonitis', 'leading', 'Classic.'],
      ['bact', 'Bacterial pneumonia', 'possible', 'Later superinfection.'],
      ['fb', 'Foreign body', 'unlikely', 'Liquid.'],
      ['camphor', 'Camphor or other toxic additive', 'possible', 'Seizures; check product.'],
    ] },
  },
  labs: { r: [
    ['Chest X-ray (6 hours)', 'Patchy opacities in right lower lung', '', '—', 'abnormal'],
    ['Oxygen saturation', '93', '%', '>95', 'low'],
  ] },
  decision: {
    junior: ['What helps Fintan?', [
      ['Oxygen and watching in the hospital; no vomiting, and lamp oil stored safely away', 'Exactly.', true],
      ['Antibiotics right away', 'Not usually needed.'],
      ['Drink milk to coat the stomach', 'Doesn’t help lungs.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Admit for oxygen and monitoring, no emesis or charcoal or lavage, supportive respiratory care, avoid routine antibiotics and steroids, poison control, product safety counseling', 'Correct.', true],
      ['Gastric lavage', 'Increases aspiration.'],
      ['Discharge now', 'Symptomatic.'],
    ]],
    wrap: 'Fintan needs oxygen for two days and recovers fully. His parents remove the decorative lamps.',
  },
  debrief: {
    science: 'Thin, slippery hydrocarbons like lamp oil spread across the lung surface and break down surfactant, causing collapse and inflammation. The lungs, not the stomach, are the main danger.',
    pearl: 'Coughing or choking after a hydrocarbon swallow means aspiration. Don’t induce vomiting. Observe 6 hours; symptoms or abnormal X-ray need admission.',
    uncertainty: 'Fever is common; distinguishing later bacterial infection is hard.',
    human: 'Fintan’s dad bought the lamp for decoration. The team explained why colorful lamp oil is so tempting to toddlers.',
    closing: 'Viscosity predicts danger.',
  },
  founder: 'Teaching point: physical properties and toxicity (Junior Unit 7 matter). Pairs with Rory (button battery) and Lukas (caustic).',
});

export const SPIDER = makeCase({
  code: 'CASE-326', slug: 'spider', room: 'emergency-department', emergency: true,
  title: 'Belly Cramps After a Woodpile', summary: 'Ten-year-old Cody was stacking firewood and felt a pinprick on his hand. An hour later he has severe belly cramps, sweating and muscle pain. A black spider with a red hourglass was in the pile.',
  specialty: 'Pediatric Emergency Medicine and Toxicology', system: ER, minutes: [15, 20],
  patient: { name: 'Cody Ramsey', age: 10, concern: 'Severe belly cramps and muscle pain after a spider bite', interests: ['Camping', 'Fishing'] },
  art: 'a 10-year-old white boy on an emergency department bed clutching his belly and sweating, a tiny bite mark on his hand, a photo of a black widow spider with a red hourglass on his father’s phone, a nurse giving IV pain medicine',
  opening: {
    scene: 'Cody felt a small pinprick while stacking firewood. His father saw a shiny black spider with a red hourglass. Within an hour, Cody has severe belly cramps, chest tightness, sweating and muscle aches in his back and legs.',
    dialogue: 'My stomach feels like a rock.',
    narrator: 'Black widow venom acts on nerves, causing intense muscle cramps that can mimic a surgical belly.',
    narratorRole: 'Toxicologist',
    speaker: 'Cody’s father',
  },
  history: {
    min: 3, speaker: 'Cody’s father',
    q: [
      ['What did the spider look like?', 'Shiny black with a red hourglass.', 'Black widow.'],
      ['When did pain start?', 'Within an hour.', 'Typical.'],
      ['Where is the pain?', 'Belly, back, legs.', 'Muscle cramping.'],
      ['Any trouble breathing?', 'Chest feels tight.', 'Muscle involvement.'],
      ['Any allergies?', 'No.', 'Relevant if antivenom considered.'],
    ],
  },
  exam: {
    text: 'The emergency physician examines Cody.',
    f: [['Hand', 'Tiny puncture with faint redness', 'note'], ['Belly', 'Rigid but not tender to release', 'abnormal'], ['Sweating', 'Heavy, localized and general', 'abnormal'], ['Blood pressure', '142/94', 'high'], ['Heart rate', '118', 'high']],
    junior: ['Why does a tiny bite cause belly pain?', [
      ['The venom affects nerves that control muscles everywhere, causing big cramps', 'Right.', true],
      ['The bite is infected', 'Too soon.'],
      ['He ate something bad', 'No.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Latrodectism (black widow envenomation): neurotoxin causing neurotransmitter release, muscle rigidity, diaphoresis, hypertension', 'Correct.', true],
      ['Appendicitis', 'Rigid but no rebound; history of bite.'],
      ['Brown recluse bite', 'Local necrosis, not neuromuscular.'],
    ]],
  },
  model: {
    junior: {
      layers: [['bite', 'The black widow injects venom', 'Tiny bite.'], ['nerves', 'Venom makes nerves dump signal chemicals', 'Too many signals.'], ['cramps', 'Muscles cramp hard', 'Belly, back.'], ['body', 'Sweating, high blood pressure', 'Whole body.']],
      clues: [['spider', 'Red hourglass', 'bite', 'Black widow.'], ['rock', 'Hard belly', 'cramps', 'Muscle.'], ['sweat', 'Sweating', 'body', 'Nerve effect.'], ['bp', 'High blood pressure', 'body', 'Nerve effect.'], ['small', 'Tiny bite mark', 'bite', 'Venom matters, not wound.']],
      wrap: 'The black widow injected venom that makes Cody’s nerves release too many signal chemicals. His muscles cramp hard, especially his belly, and he sweats with high blood pressure.',
    },
    senior: {
      layers: [['alpha', 'Alpha-latrotoxin', 'Presynaptic pores.'], ['release', 'Massive neurotransmitter release', 'Acetylcholine, norepinephrine.'], ['rigid', 'Muscle rigidity and pain', 'Pseudo-acute abdomen.'], ['tx', 'Analgesia, benzodiazepines, antivenom for severe', 'Treatment.']],
      clues: [['abdo', 'Abdominal rigidity without peritonitis', 'rigid', 'Classic.'], ['diaph', 'Diaphoresis', 'release', 'Autonomic.'], ['ht', 'Hypertension', 'release', 'Catecholamines.'], ['onset', 'Onset within 1 hour', 'alpha', 'Typical.'], ['wound', 'Minimal local reaction', 'alpha', 'Neurotoxic.']],
      wrap: 'Your model predicts relief with IV opioids and benzodiazepines; antivenom for refractory severe symptoms after weighing allergic risk.',
    },
  },
  ddx: {
    junior: { options: [
      ['bw', 'Black widow bite', 'leading', 'Red hourglass, cramps, sweating.'],
      ['app', 'Appendicitis', 'possible', 'Belly pain, but no rebound and bite story.'],
      ['allergy', 'Allergic reaction', 'unlikely', 'No hives or swelling.'],
    ] },
    senior: { options: [
      ['lat', 'Latrodectism', 'leading', 'Classic.'],
      ['acute', 'Acute abdomen', 'possible', 'Exam.'],
      ['scorp', 'Scorpion envenomation', 'possible', 'Geography.'],
      ['tetanus', 'Tetanus', 'unlikely', 'Trismus, slower.'],
    ] },
  },
  labs: { r: [
    ['CK', 'Mildly high', '', 'normal', 'high'],
    ['White cells', 'Mildly high', '', 'normal', 'note'],
  ] },
  decision: {
    junior: ['What helps Cody?', [
      ['Strong pain medicine and muscle relaxing medicine, and antivenom if very severe', 'Exactly.', true],
      ['Surgery on his belly', 'Not needed.'],
      ['Cut and suck the bite', 'Never.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Clean wound, tetanus update, IV opioid analgesia and benzodiazepines, monitor BP, consider antivenom for severe refractory symptoms (with anaphylaxis preparedness), poison control', 'Correct.', true],
      ['Calcium gluconate', 'Not effective.'],
      ['Antibiotics', 'Not needed.'],
    ]],
    wrap: 'Cody’s pain eases with IV medicines over a few hours, and he goes home the next day. Now he wears gloves for woodpiles.',
  },
  debrief: {
    science: 'Black widow venom opens channels in nerve endings, causing a flood of signal chemicals. Muscles cramp, blood pressure rises and the person sweats heavily.',
    pearl: 'Severe muscle cramps, rigid belly and sweating after a bite near woodpiles or sheds: black widow. Treat pain and spasm.',
    uncertainty: 'The best role for antivenom is debated because of allergy risk.',
    human: 'Cody was scared of spiders afterward. Learning about them helped turn fear into respect.',
    closing: 'Small bites can cause big effects.',
  },
  founder: 'Teaching point: synapses (Junior Unit 3). Pairs with Tomás (organophosphate) for a neurotransmitter conference.',
});

export const MALIGNANT_HYPERTHERMIA = makeCase({
  code: 'CASE-327', slug: 'malignant-hyperthermia', room: 'emergency-department', seniorOnly: true, emergency: true,
  title: 'Rising Temperature in the Operating Room', summary: 'During surgery to fix his broken arm, twelve-year-old Lars’s carbon dioxide rises sharply, his jaw is rigid and his temperature climbs fast. His uncle had a reaction to anesthesia.',
  specialty: 'Pediatric Anesthesiology and Critical Care', system: ER, minutes: [15, 25],
  patient: { name: 'Lars Eriksson', age: 12, concern: 'Rising temperature and rigidity during anesthesia', interests: ['Hockey', 'Snowboarding'] },
  art: 'an operating room with a 12-year-old Swedish American boy under anesthesia, anesthesiologists mixing dantrolene, a monitor showing rising end-tidal CO2 and temperature, cold packs being applied, a large cart labeled with a crisis checklist',
  opening: {
    scene: 'Lars is under general anesthesia for a forearm fracture repair using a gas anesthetic and succinylcholine. Within 20 minutes, his end-tidal CO2 rises sharply, his jaw is stiff, his heart rate is 160 and his temperature is climbing. After surgery, his family mentions an uncle who “almost died under anesthesia.”',
    dialogue: 'His CO2 is going up despite increasing ventilation.',
    narrator: 'In some people, certain anesthetics trigger muscles to burn energy uncontrollably. Speed saves lives.',
    narratorRole: 'Pediatric anesthesiologist',
  },
  history: {
    min: 3,
    q: [
      ['Which anesthetics were used?', 'Sevoflurane and succinylcholine.', 'Triggers.'],
      ['Any family anesthesia reactions?', 'An uncle nearly died.', 'Autosomal dominant.'],
      ['Any muscle problems or heat illness before?', 'He cramps easily in heat.', 'Possible RYR1.'],
      ['When did CO2 rise?', '20 minutes into surgery.', 'Early sign.'],
      ['Any dark urine?', 'Yes, in the catheter bag.', 'Rhabdomyolysis.'],
    ],
  },
  exam: {
    text: 'The anesthesiologist examines Lars.',
    f: [['End-tidal CO2', '78 mmHg and rising', 'high'], ['Jaw and muscles', 'Rigid', 'abnormal'], ['Heart rate', '160', 'high'], ['Temperature', '39.8 °C and rising', 'high'], ['Urine', 'Dark brown', 'abnormal']],
    junior: ['What’s happening in Lars’s muscles?', [
      ['They’re contracting and burning energy uncontrollably, making heat and CO2', 'Right.', true],
      ['He’s waking up', 'He’s still anesthetized.'],
      ['Fever from infection', 'Too fast.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Malignant hyperthermia (RYR1-related): rising end-tidal CO2, rigidity, tachycardia, hyperthermia, rhabdomyolysis after volatile anesthetic and succinylcholine', 'Correct.', true],
      ['Sepsis', 'Too rapid; trigger-associated.'],
      ['Thyroid storm', 'Not with rigidity and trigger timing.'],
    ]],
  },
  model: {
    junior: {
      layers: [['gene', 'A gene change makes muscle calcium channels leaky', 'RYR1.'], ['trigger', 'Certain anesthetics open them wide', 'Triggers.'], ['calcium', 'Calcium floods the muscle', 'Constant contraction.'], ['heat', 'Muscles burn energy, making heat, CO2 and acid', 'Crisis.']],
      clues: [['uncle', 'Uncle’s reaction', 'gene', 'Inherited.'], ['co2', 'Rising CO2', 'heat', 'Metabolism.'], ['rigid', 'Stiff jaw', 'calcium', 'Contraction.'], ['temp', 'Rising temperature', 'heat', 'Heat.'], ['urine', 'Dark urine', 'heat', 'Muscle breakdown.']],
      wrap: 'Lars has a gene change that makes muscle calcium channels leaky. The anesthetics opened them wide, flooding his muscles with calcium so they contract constantly and burn energy, making heat, CO2 and acid.',
    },
    senior: {
      layers: [['ryr1', 'RYR1 variant', 'Sarcoplasmic reticulum calcium release.'], ['hyper', 'Hypermetabolic state', 'CO2, heat, lactate.'], ['rhabdo', 'Rhabdomyolysis', 'Hyperkalemia, myoglobinuria.'], ['dantrolene', 'Dantrolene', 'Blocks RYR1.']],
      clues: [['etco2', 'End-tidal CO2 78', 'hyper', 'Earliest sign.'], ['k', 'Potassium 6.4', 'rhabdo', 'Arrhythmia risk.'], ['ck', 'CK 28,000', 'rhabdo', 'Muscle injury.'], ['gas', 'pH 7.12, lactate 8', 'hyper', 'Acidosis.'], ['fh', 'Family history', 'ryr1', 'Inherited.']],
      wrap: 'Your model predicts resolution with stopping triggers, dantrolene 2.5 mg/kg repeated until signs resolve, cooling and treatment of hyperkalemia; family testing and trigger-free anesthesia in the future.',
    },
  },
  ddx: {
    junior: { options: [
      ['mh', 'Dangerous reaction to anesthesia (malignant hyperthermia)', 'leading', 'CO2 and temperature rising, stiff muscles.'],
      ['infection', 'Infection', 'unlikely', 'Too fast.'],
      ['light', 'Too light anesthesia', 'possible', 'Doesn’t explain heat and CO2.'],
    ] },
    senior: { options: [
      ['mh', 'Malignant hyperthermia', 'leading', 'Classic.'],
      ['sepsis', 'Sepsis', 'possible', 'Slower.'],
      ['nms', 'Neuroleptic malignant syndrome', 'unlikely', 'No antipsychotics.'],
      ['ss', 'Serotonin syndrome', 'unlikely', 'No serotonergic drugs.'],
      ['hypercarbia', 'Equipment malfunction', 'possible', 'Check circuit.'],
    ] },
  },
  labs: { r: [
    ['Arterial blood gas', 'pH 7.12, PaCO2 82, lactate 8', '', 'pH 7.35–7.45', 'abnormal'],
    ['Potassium', '6.4', 'mmol/L', '3.5–5.0', 'high'],
    ['CK', '28000', 'U/L', '<200', 'high'],
    ['Urine myoglobin', 'Positive', '', 'negative', 'abnormal'],
  ] },
  decision: {
    junior: ['What saves Lars?', [
      ['Stop the trigger anesthetics, give the antidote dantrolene, cool him and protect his heart and kidneys', 'Exactly.', true],
      ['Give more anesthesia gas', 'That’s the trigger.'],
      ['Acetaminophen for fever', 'Doesn’t address cause.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Call for help and MH cart, stop volatile agent, hyperventilate with 100% oxygen, dantrolene 2.5 mg/kg IV repeated, active cooling, treat hyperkalemia (calcium, insulin/glucose, bicarbonate), fluids for myoglobinuria, ICU for 24 hours; MH hotline; family genetic counseling', 'Correct.', true],
      ['Calcium channel blockers with dantrolene', 'Contraindicated (hyperkalemia, cardiovascular collapse).'],
      ['Continue surgery as planned', 'Stop or finish quickly with trigger-free technique.'],
    ]],
    wrap: 'Lars responds to two doses of dantrolene. His temperature and CO2 normalize. He’s tested for RYR1, and his family is counseled. His future surgeries will use trigger-free anesthesia.',
  },
  debrief: {
    science: 'In malignant hyperthermia, a faulty muscle calcium channel opens uncontrollably with certain anesthetics. Calcium floods muscle cells, causing continuous contraction and runaway metabolism.',
    pearl: 'Unexplained rising end-tidal CO2 under anesthesia, with rigidity and rising temperature: malignant hyperthermia. Dantrolene immediately. Ask about family anesthesia reactions before surgery.',
    uncertainty: 'Some RYR1 variants also cause heat-related illness during exercise; risk counseling is evolving.',
    human: 'Lars’s family didn’t realize the uncle’s story mattered. Now they share it with every doctor.',
    closing: 'Family history can prevent emergencies.',
  },
  founder: 'Teaching point: muscle contraction and calcium, pharmacogenetics (Senior Units 4 and 7). Pairs with the exertional rhabdomyolysis case (CASE-072).',
});

export const DROWNING = makeCase({
  code: 'CASE-328', slug: 'drowning', room: 'emergency-department', emergency: true,
  title: 'Found in the Pool', summary: 'Three-year-old Selena was found face-down in a backyard pool after a few minutes unwatched during a party. Her father pulled her out and started CPR.',
  specialty: 'Pediatric Emergency Medicine', system: ER, minutes: [20, 25],
  patient: { name: 'Selena Ruiz', age: 3, concern: 'Drowning in a backyard pool', interests: ['Princess dolls', 'Swimming with floaties'] },
  art: 'a 3-year-old Latina girl in an emergency department resuscitation bay with an oxygen mask, a warming blanket, monitors, a team working calmly, her wet father in the background being comforted by a social worker',
  opening: {
    scene: 'During a birthday party, Selena slipped away and was found face-down in the pool. Her father pulled her out; she wasn’t breathing. He gave rescue breaths and CPR, and she coughed and started breathing after about a minute. Now she’s drowsy and coughing.',
    dialogue: 'I only looked away for a minute.',
    narrator: 'Drowning harms the body by lack of oxygen. Fast rescue breaths are the most important treatment.',
    narratorRole: 'Pediatric emergency physician',
    speaker: 'Selena’s father',
  },
  history: {
    min: 3, speaker: 'Selena’s father',
    q: [
      ['How long was she underwater?', 'Maybe 2 to 3 minutes.', 'Submersion time predicts outcome.'],
      ['Did she breathe on her own after CPR?', 'After about a minute of breaths.', 'Good prognostic sign.'],
      ['Was there a pool fence?', 'No, the gate was open.', 'Prevention.'],
      ['Could she swim?', 'Only with floaties.', 'Not water competent.'],
      ['Any diving or neck injury?', 'No.', 'Spine precautions only if trauma.'],
    ],
  },
  exam: {
    text: 'The emergency physician examines Selena.',
    f: [['Breathing', 'Fast, with crackles both sides', 'abnormal'], ['Oxygen', '90% on mask', 'low'], ['Alertness', 'Drowsy, opens eyes to voice', 'note'], ['Temperature', '35.4 °C', 'low'], ['Heart rate', '140', 'high']],
    junior: ['Why are rescue breaths so important in drowning?', [
      ['The main problem is lack of oxygen, so getting air into the lungs comes first', 'Right.', true],
      ['To warm her up', 'No.'],
      ['To push water out', 'Not the goal.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Drowning with hypoxemia, aspiration-related lung injury and mild hypothermia; good prognostic signs (short submersion, early bystander CPR, spontaneous breathing)', 'Correct.', true],
      ['Dry drowning hours later', 'Not a recognized separate entity; symptoms start early.'],
      ['Seizure in water', 'Possible cause; ask history.'],
    ]],
  },
  model: {
    junior: {
      layers: [['under', 'Underwater, she couldn’t breathe', 'No oxygen.'], ['aspirate', 'A little water got into her lungs', 'Washes out surfactant.'], ['brain', 'The brain needs oxygen every minute', 'Most sensitive organ.'], ['rescue', 'Fast CPR brought oxygen back', 'Saved her brain.']],
      clues: [['min', '2 to 3 minutes underwater', 'under', 'Short time.'], ['crackles', 'Crackles in lungs', 'aspirate', 'Lung injury.'], ['drowsy', 'Drowsy', 'brain', 'Oxygen lack effect.'], ['cpr', 'Dad started CPR', 'rescue', 'Lifesaving.'], ['cold', 'Low temperature', 'under', 'Cool water.']],
      wrap: 'Underwater, Selena couldn’t breathe, and a little water entered her lungs. Her brain needs oxygen every minute, and her dad’s fast CPR brought oxygen back in time.',
    },
    senior: {
      layers: [['hypoxia', 'Hypoxemia drives injury', 'Brain and heart.'], ['surf', 'Surfactant washout', 'ARDS-like injury.'], ['prog', 'Prognostic factors', 'Submersion time, time to CPR, initial responsiveness.'], ['prevent', 'Prevention', 'Four-sided fencing, supervision, swim lessons.']],
      clues: [['short', 'Under 5 minutes', 'prog', 'Favorable.'], ['bcpr', 'Bystander CPR', 'prog', 'Favorable.'], ['gcs', 'Responds to voice', 'prog', 'Favorable.'], ['cxr', 'Bilateral opacities', 'surf', 'Lung injury.'], ['fence', 'No fence', 'prevent', 'Risk.']],
      wrap: 'Your model predicts full recovery with oxygen and possibly noninvasive ventilation, rewarming and observation for 6 to 24 hours.',
    },
  },
  ddx: {
    junior: { options: [
      ['drown', 'Drowning with lung injury', 'leading', 'Found in pool, needed CPR.'],
      ['seizure', 'Seizure causing the drowning', 'possible', 'Ask about history.'],
      ['injury', 'Head or neck injury', 'possible', 'If she fell or dove.'],
    ] },
    senior: { options: [
      ['dr', 'Drowning with ARDS-like lung injury', 'leading', 'Classic.'],
      ['seizure', 'Underlying seizure', 'possible', 'History.'],
      ['lqts', 'Long QT triggering event', 'possible', 'ECG.'],
      ['nat', 'Inadequate supervision or neglect', 'possible', 'Social assessment with compassion.'],
    ] },
  },
  labs: { r: [
    ['Chest X-ray', 'Patchy opacities both lungs', '', '—', 'abnormal'],
    ['Blood gas', 'Mild respiratory and metabolic acidosis', '', '—', 'abnormal'],
    ['ECG', 'Normal QTc', '', '—', 'normal'],
    ['Glucose', 'Normal', '', 'normal', 'normal'],
  ] },
  decision: {
    junior: ['What helps Selena now and other kids later?', [
      ['Oxygen, warming and close watching; pool fences, constant watching and swim lessons to prevent drowning', 'Exactly.', true],
      ['Go home right away', 'She needs monitoring.'],
      ['Antibiotics for all', 'Not routinely.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Oxygen and CPAP or high-flow, rewarming, admit for observation, ECG for arrhythmia causes, no routine antibiotics or steroids; drowning prevention counseling (four-sided fencing, “water watcher,” swim lessons, CPR training) delivered without blame', 'Correct.', true],
      ['Heimlich to remove water', 'Not recommended.'],
      ['Discharge after 1 hour', 'Observe at least 6 hours.'],
    ]],
    wrap: 'Selena needs oxygen overnight and goes home the next day fully recovered. Her family installs a pool fence and signs up for swim lessons.',
  },
  debrief: {
    science: 'In drowning, the airway is blocked by water, so oxygen levels fall. Water in the lungs washes away surfactant, making them stiff. The brain is most sensitive to lack of oxygen, so rescue breaths are most important.',
    pearl: 'Drowning is often silent and fast. Bystander CPR with rescue breaths saves lives. Observe at least 6 hours after a drowning event with symptoms.',
    uncertainty: 'Long-term brain effects after longer submersions are hard to predict early.',
    human: 'Selena’s father blamed himself. The team told him his CPR saved her life.',
    closing: 'Drowning is fast and silent; prevention is layered.',
  },
  founder: 'Teaching point: oxygen delivery, CPR (Junior Unit 7). Pairs with the carbon monoxide case on oxygen delivery.',
});

export const BURN = makeCase({
  code: 'CASE-329', slug: 'burn', room: 'emergency-department', emergency: true,
  title: 'The Pot Handle', summary: 'Eighteen-month-old Amos pulled a pot of boiling water off the stove. He has blistered burns on his chest, shoulder and arm. How big is the burn, and what does he need?',
  specialty: 'Pediatric Emergency Medicine and Burn Surgery', system: ER, minutes: [20, 25],
  patient: { name: 'Amos Hailu', age: '18 months', concern: 'Scald burns from boiling water', interests: ['Stacking cups', 'Peekaboo'] },
  art: 'an 18-month-old Ethiopian American toddler in an emergency department with cool wet gauze covering burns on his chest and arm, a nurse estimating burn size on a body chart, his mother crying softly with a social worker beside her',
  opening: {
    scene: 'Amos reached up and pulled the handle of a pot of boiling water. Water spilled down his chest, right shoulder and arm. His mother ran cool water over him and called 911.',
    dialogue: 'I turned around to get a spoon and he pulled the handle.',
    narrator: 'Burn size and depth decide whether a child needs IV fluids and a burn center. Scald pattern should match the story.',
    narratorRole: 'Burn surgeon',
    speaker: 'Amos’s mother',
  },
  history: {
    min: 3, speaker: 'Amos’s mother',
    q: [
      ['What happened exactly?', 'He pulled the pot handle and it spilled on him.', 'Spill pattern expected.'],
      ['How long ago?', '45 minutes.', 'Timing for fluids.'],
      ['Did you cool it?', 'Cool water for about 10 minutes.', 'Correct first aid.'],
      ['Is his tetanus up to date?', 'Yes.', 'Tetanus status.'],
      ['Has he had other injuries?', 'No.', 'Screen for abuse patterns.'],
    ],
  },
  exam: {
    text: 'The burn surgeon examines Amos.',
    f: [['Chest, right shoulder, arm', 'Red, blistered, moist, painful (partial thickness)', 'abnormal'], ['Pattern', 'Irregular splash with drip marks, consistent with spill', 'note'], ['Size', 'About 12% of body surface', 'abnormal'], ['Hands and genitals', 'Spared', 'normal'], ['Heart rate', '160', 'high']],
    junior: ['Why do doctors look at the shape of a burn?', [
      ['The shape should match the story; spills splash and drip, while dunking burns have sharp lines', 'Right.', true],
      ['It doesn’t matter', 'It helps protect children.'],
      ['For photos only', 'It’s about safety.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Partial-thickness scald about 12% TBSA in a toddler, pattern consistent with accidental spill; meets burn center criteria (over 10% partial thickness in a child)', 'Correct.', true],
      ['Superficial burn only', 'Blisters indicate partial thickness.'],
      ['Immersion burn', 'Would show sharp margins and symmetric distribution.'],
    ]],
  },
  model: {
    junior: {
      layers: [['heat', 'Boiling water damaged the skin layers', 'Scald.'], ['blister', 'Partial thickness makes blisters', 'Painful.'], ['leak', 'Damaged skin leaks fluid', 'Dehydration risk.'], ['barrier', 'Skin barrier is broken', 'Infection risk.']],
      clues: [['pot', 'Pulled a pot', 'heat', 'Mechanism.'], ['blisters', 'Blisters', 'blister', 'Depth.'], ['twelve', '12% of body', 'leak', 'Big enough for IV fluids.'], ['splash', 'Splash pattern', 'heat', 'Matches story.'], ['hr', 'Fast heart rate', 'leak', 'Fluid loss, pain.']],
      wrap: 'Boiling water damaged layers of Amos’s skin, causing painful blisters. Damaged skin leaks fluid and lets germs in. The splash pattern matches what his mother described.',
    },
    senior: {
      layers: [['depth', 'Burn depth classification', 'Superficial, partial, full thickness.'], ['tbsa', 'TBSA estimation', 'Lund-Browder chart for children.'], ['capleak', 'Capillary leak and burn shock', 'Fluids for over 10% in children.'], ['nat', 'Abuse screening', 'Pattern, history, delay, other injuries.']],
      clues: [['partial', 'Blistered, moist, blanching', 'depth', 'Partial thickness.'], ['lb', '12% by Lund-Browder', 'tbsa', 'Child chart.'], ['fluids', 'Needs IV fluids', 'capleak', 'Parkland-guided plus maintenance.'], ['pattern', 'Irregular splash', 'nat', 'Consistent.'], ['nodelay', 'No delay seeking care', 'nat', 'Reassuring.']],
      wrap: 'Your model predicts healing without grafting in many partial-thickness scalds with burn center care, fluids, pain control and dressings, plus scar management.',
    },
  },
  ddx: {
    junior: { options: [
      ['scald', 'Accidental scald burn', 'leading', 'Spill pattern matches story.'],
      ['abuse', 'Intentional burn', 'cantmiss', 'Always check pattern and story.'],
      ['ssss', 'Skin peeling illness', 'unlikely', 'Clear injury history.'],
    ] },
    senior: { options: [
      ['acc', 'Accidental partial-thickness scald', 'leading', 'Consistent.'],
      ['inflicted', 'Inflicted immersion burn', 'cantmiss', 'Pattern assessment.'],
      ['ssss', 'SSSS', 'unlikely', 'History.'],
      ['contact', 'Contact burn', 'unlikely', 'Shape.'],
    ] },
  },
  labs: { r: [
    ['TBSA estimate (Lund-Browder)', '12%', '', '—', 'abnormal'],
    ['Glucose', 'Normal', '', 'normal', 'normal'],
  ] },
  decision: {
    junior: ['What helps Amos heal?', [
      ['Pain medicine, IV fluids, special dressings at a burn center, and back burners plus handles turned in at home', 'Exactly.', true],
      ['Ice on the burns', 'Ice damages skin further.'],
      ['Pop all the blisters and put butter on', 'Never butter.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Analgesia, IV fluids by Parkland estimate plus maintenance (titrate to urine output 1 mL/kg/h), clean and dress with appropriate burn dressing, transfer to burn center, tetanus status, document pattern and consistency, social work for support and prevention', 'Correct.', true],
      ['Oral fluids only', 'Burns over 10% in children need IV fluids.'],
      ['Prophylactic antibiotics', 'Not routinely.'],
    ]],
    wrap: 'Amos heals at the burn center over three weeks without grafts. His family learns to cook on back burners with handles turned in.',
  },
  debrief: {
    science: 'Heat damages skin cells and blood vessels. Partial-thickness burns blister and are painful. Burned skin leaks fluid and loses its protective barrier, so larger burns need IV fluids.',
    pearl: 'Cool burns with running water for 20 minutes. Children with partial-thickness burns over 10% need IV fluids and burn center care. Check that the burn pattern fits the story.',
    uncertainty: 'Best dressing choices continue to change with new products.',
    human: 'Amos’s mother felt crushing guilt. The team acknowledged it and focused on recovery and prevention.',
    closing: 'Kitchen safety is child safety.',
  },
  founder: 'Teaching point: skin function, heat transfer (Junior Unit 7). Sensitive: includes abuse screening. Pairs with Marigold (SSSS) on skin barrier.',
});
