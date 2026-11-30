import { makeCase } from './kit';

// Emergency cases, part C: opioids, anticholinergics and animal bites. Values are illustrative teaching values.

const ER = 'Emergency & Resuscitation';

export const OPIOID = makeCase({
  code: 'CASE-330', slug: 'opioid', room: 'emergency-department', seniorOnly: true, emergency: true,
  title: 'Found Unresponsive After a Party', summary: 'Seventeen-year-old Kellan was found barely breathing in a friend’s bathroom after taking a pill he thought was a pain reliever. His pupils are pinpoint. A friend gave him a nasal spray before the ambulance arrived.',
  specialty: 'Pediatric Emergency Medicine and Adolescent Medicine', system: ER, minutes: [15, 25],
  patient: { name: 'Kellan Doyle', age: 17, concern: 'Unresponsive with slow breathing after taking a pill', interests: ['Lacrosse', 'Music production'] },
  art: 'a 17-year-old white teenage boy on an emergency department stretcher wearing an oxygen mask, groggy but awake, a used naloxone nasal spray in a clear bag, a nurse watching the monitor, a worried friend in the doorway',
  opening: {
    scene: 'Kellan’s friend found him slumped in the bathroom, lips bluish, taking a breath only every few seconds. Another friend had a naloxone nasal spray from a school training and gave it. Kellan started breathing faster. In the emergency department he is groggy again.',
    dialogue: 'He said it was just a pain pill from someone’s cousin.',
    narrator: 'Counterfeit pills often contain fentanyl. Naloxone reverses the breathing problem, but it can wear off before the drug does.',
    narratorRole: 'Pediatric emergency physician',
    speaker: 'Kellan’s friend',
  },
  history: {
    min: 3, speaker: 'Kellan’s friend',
    q: [
      ['What did he take?', 'A blue pill someone said was oxycodone.', 'Counterfeit pills often contain fentanyl.'],
      ['How was he breathing?', 'Barely, every few seconds.', 'Respiratory depression.'],
      ['Who gave the nasal spray and when?', 'Me, about 25 minutes ago.', 'Naloxone timing.'],
      ['Anything else, like alcohol or anxiety pills?', 'Some beer.', 'Co-ingestants deepen sedation.'],
      ['Has he done this before?', 'I don’t think so.', 'Opioid naive.'],
    ],
  },
  exam: {
    text: 'The emergency physician examines Kellan.',
    f: [['Breathing rate', '8', 'low'], ['Oxygen', '89% on room air', 'low'], ['Pupils', 'Pinpoint', 'abnormal'], ['Alertness', 'Groggy, responds to loud voice', 'abnormal'], ['Bowel sounds', 'Quiet', 'note']],
    junior: ['Why is Kellan getting sleepy again after the spray worked?', [
      ['The antidote wears off sooner than the strong drug, so the drug’s effect comes back', 'Right.', true],
      ['The spray was fake', 'It worked at first.'],
      ['He’s just tired', 'His breathing is slowing; that’s dangerous.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Opioid toxidrome (miosis, respiratory depression, CNS depression), likely fentanyl from a counterfeit pill, with recurrent sedation as naloxone wears off', 'Correct.', true],
      ['Alcohol intoxication alone', 'Doesn’t explain pinpoint pupils and naloxone response.'],
      ['Clonidine poisoning', 'Possible mimic, but naloxone response and history favor opioid.'],
    ]],
  },
  model: {
    junior: {
      layers: [['receptor', 'Opioids fit into brain “locks” called receptors', 'Mu receptors.'], ['breath', 'The breathing center slows down', 'Fewer breaths.'], ['oxygen', 'Oxygen drops', 'Blue lips.'], ['antidote', 'Naloxone knocks opioids off the locks for a while', 'Short acting.']],
      clues: [['pupils', 'Pinpoint pupils', 'receptor', 'Opioid sign.'], ['slow', 'Very slow breathing', 'breath', 'Main danger.'], ['blue', 'Bluish lips', 'oxygen', 'Low oxygen.'], ['woke', 'Woke after spray', 'antidote', 'Confirms opioid.'], ['again', 'Sleepy again', 'antidote', 'Wore off.']],
      wrap: 'The pill had a strong opioid that fit into Kellan’s brain receptors and slowed his breathing center. Naloxone pushed it off for a while, but it wore off before the drug did.',
    },
    senior: {
      layers: [['mu', 'Mu-opioid receptor agonism', 'Brainstem respiratory depression.'], ['fent', 'Fentanyl potency', 'Counterfeit pills, variable dose.'], ['nalox', 'Naloxone pharmacokinetics', 'Shorter half-life than many opioids.'], ['after', 'Aftercare', 'Naloxone kit, harm reduction, substance use support.']],
      clues: [['rr', 'RR 8', 'mu', 'Respiratory depression.'], ['miosis', 'Miosis', 'mu', 'Toxidrome.'], ['pill', 'Counterfeit pill', 'fent', 'Fentanyl risk.'], ['resedation', 'Resedation at 25 minutes', 'nalox', 'Repeat dosing.'], ['etoh', 'Alcohol', 'mu', 'Additive.']],
      wrap: 'Your model predicts recovery with repeat naloxone titrated to breathing (not full wakefulness) and observation, possibly an infusion, followed by a nonjudgmental conversation, a naloxone kit and follow-up.',
    },
  },
  ddx: {
    junior: { options: [
      ['opioid', 'Opioid overdose', 'leading', 'Pinpoint pupils, slow breathing, woke with naloxone.'],
      ['alcohol', 'Too much alcohol', 'possible', 'Adds to sleepiness.'],
      ['head', 'Head injury from falling', 'cantmiss', 'Check for injuries.'],
    ] },
    senior: { options: [
      ['op', 'Opioid (fentanyl) toxicity', 'leading', 'Classic toxidrome.'],
      ['clon', 'Clonidine or alpha-2 agonist', 'possible', 'Mimic.'],
      ['benzo', 'Benzodiazepine co-ingestion', 'possible', 'Counterfeit pills.'],
      ['hypogly', 'Hypoglycemia', 'cantmiss', 'Check glucose.'],
      ['tbi', 'Head injury', 'cantmiss', 'Exam.'],
    ] },
  },
  labs: { r: [
    ['Glucose', 'Normal', '', 'normal', 'normal'],
    ['Venous blood gas', 'pH 7.28, CO2 62', '', 'pH 7.35–7.45', 'abnormal'],
    ['Acetaminophen and salicylate', 'Undetectable', '', '—', 'normal'],
    ['ECG', 'Normal intervals', '', '—', 'normal'],
  ] },
  decision: {
    junior: ['What helps Kellan now and later?', [
      ['Breathing support and more naloxone, watching for hours, then kind help and a naloxone kit for his friends and family', 'Exactly.', true],
      ['Send him home once he wakes up', 'It can wear off again.'],
      ['Let him sleep it off', 'Dangerous.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Bag-mask support as needed, repeat naloxone in small titrated doses targeting adequate breathing, infusion if repeated resedation, observe at least 4 to 6 hours after last dose, check co-ingestants, confidential nonjudgmental adolescent assessment, naloxone kit, fentanyl test strip and harm-reduction education, referral for substance use support', 'Correct.', true],
      ['Large naloxone dose to full alertness', 'Can trigger severe withdrawal and vomiting.'],
      ['Discharge 30 minutes after naloxone', 'Resedation risk.'],
    ]],
    wrap: 'Kellan needs a naloxone infusion overnight. In the morning, the adolescent medicine team talks with him privately. He agrees to follow-up, and his friends leave with naloxone kits.',
  },
  debrief: {
    science: 'Opioids attach to receptors in the brainstem that control breathing. Too much shuts breathing down. Naloxone competes for the same receptors but leaves the body faster than many opioids.',
    pearl: 'Pinpoint pupils plus slow breathing: give naloxone and support breathing. Watch for resedation. Counterfeit pills often contain fentanyl.',
    uncertainty: 'How long to observe after reversal depends on the drug, which is often unknown.',
    human: 'A friend’s quick action with a nasal spray saved Kellan. The team praised that friend for acting fast.',
    closing: 'Naloxone saves lives; friends can carry it.',
  },
  founder: 'Teaching point: receptors and dose response (Senior Unit 7, chemistry of medicines; Senior Unit 6 public health). Pairs with Tomás (organophosphate) and Cody (spider) for a receptor conference.',
});

export const ANTICHOLINERGIC = makeCase({
  code: 'CASE-331', slug: 'anticholinergic', room: 'emergency-department', seniorOnly: true, emergency: true,
  title: 'Seeing Bugs on the Wall', summary: 'Fifteen-year-old Odessa is agitated, picking at invisible bugs, hot and flushed, with huge pupils. She took a large amount of an over-the-counter allergy medicine after seeing an online challenge.',
  specialty: 'Pediatric Emergency Medicine and Toxicology', system: ER, minutes: [15, 25],
  patient: { name: 'Odessa Merriweather', age: 15, concern: 'Confusion and hallucinations after taking allergy pills', interests: ['Dance videos', 'Thrift shopping'] },
  art: 'a 15-year-old Black teenage girl on an emergency department bed, flushed, with wide pupils, picking at the air, a nurse speaking calmly to her, an empty allergy medicine box in a clear bag, dim lights',
  opening: {
    scene: 'Odessa’s mother found her talking to people who weren’t there and picking at the blanket. Her skin is red and dry, and she feels hot. An empty box of diphenhydramine was in her trash.',
    dialogue: 'There are bugs everywhere. Get them off.',
    narrator: 'Blocking acetylcholine shuts down the “rest and digest” system: hot, dry, red, blind and confused.',
    narratorRole: 'Toxicologist',
    speaker: 'Odessa',
  },
  history: {
    min: 3, speaker: 'Odessa’s mother',
    q: [
      ['What and how much did she take?', 'A whole box of allergy pills, maybe 20.', 'Large diphenhydramine dose.'],
      ['Why?', 'She said she saw a video challenge. I’m not sure.', 'Screen privately for self-harm intent.'],
      ['When?', 'About 3 hours ago.', 'Timing.'],
      ['Has she peed?', 'Not since this morning.', 'Urinary retention.'],
      ['Any seizures?', 'No.', 'Seizure risk.'],
    ],
  },
  exam: {
    text: 'The emergency physician examines Odessa.',
    f: [['Heart rate', '142', 'high'], ['Temperature', '38.6 °C', 'high'], ['Pupils', 'Large, slow to react', 'abnormal'], ['Skin', 'Flushed, dry, no sweat', 'abnormal'], ['Bladder', 'Full on ultrasound', 'abnormal'], ['Mental state', 'Agitated, hallucinating', 'abnormal']],
    junior: ['Why is her skin dry even though she’s hot?', [
      ['The medicine blocks the signal that turns on sweating', 'Right.', true],
      ['She’s dehydrated from not drinking', 'Not the main reason.'],
      ['She has a skin infection', 'No.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Anticholinergic toxidrome from diphenhydramine: tachycardia, hyperthermia, mydriasis, dry flushed skin, urinary retention, delirium; check ECG for sodium-channel effects', 'Correct.', true],
      ['Sympathomimetic toxicity', 'Would sweat.'],
      ['Serotonin syndrome', 'Clonus, sweating, diarrhea.'],
    ]],
  },
  model: {
    junior: {
      layers: [['block', 'The medicine blocks a messenger called acetylcholine', 'Antimuscarinic.'], ['dry', 'No sweat, no spit, no peeing', 'Dry and full.'], ['heart', 'The heart speeds up', 'Brake removed.'], ['brain', 'The brain gets confused and sees things', 'Delirium.']],
      clues: [['bugs', 'Seeing bugs', 'brain', 'Delirium.'], ['skin', 'Red, dry skin', 'dry', 'No sweat.'], ['pupils', 'Big pupils', 'block', 'Eye muscle.'], ['fast', 'Fast heart', 'heart', 'Brake off.'], ['bladder', 'Full bladder', 'dry', 'Can’t pee.']],
      wrap: 'Too much allergy medicine blocked the acetylcholine messenger. Without it, Odessa can’t sweat or pee, her heart races, her pupils are big and her brain is confused.',
    },
    senior: {
      layers: [['musc', 'Muscarinic blockade', 'Peripheral and central.'], ['na', 'Sodium-channel blockade at high doses', 'Wide QRS, seizures.'], ['physo', 'Physostigmine', 'Reverses central effects in selected cases.'], ['intent', 'Intent assessment', 'Confidential safety screen when sober.']],
      clues: [['mydr', 'Mydriasis', 'musc', 'Toxidrome.'], ['anhid', 'Anhidrosis', 'musc', 'Distinguishes from sympathomimetic.'], ['qrs', 'QRS 108 ms', 'na', 'Sodium-channel effect.'], ['delir', 'Agitated delirium', 'physo', 'Candidate if QRS normal.'], ['dose', 'Large ingestion', 'intent', 'Screen.']],
      wrap: 'Your model predicts recovery over 12 to 24 hours with benzodiazepines for agitation, cooling, bladder catheter, sodium bicarbonate if QRS widens, toxicology consult on physostigmine, and a private safety assessment.',
    },
  },
  ddx: {
    junior: { options: [
      ['antichol', 'Allergy medicine poisoning', 'leading', 'Dry, hot, red, big pupils, seeing things.'],
      ['infection', 'Brain infection', 'possible', 'Fever and confusion, but clear ingestion.'],
      ['stimulant', 'Stimulant drug', 'possible', 'Would be sweaty.'],
    ] },
    senior: { options: [
      ['ac', 'Anticholinergic toxidrome', 'leading', 'Classic.'],
      ['symp', 'Sympathomimetic', 'possible', 'Diaphoresis distinguishes.'],
      ['ss', 'Serotonin syndrome', 'possible', 'Clonus.'],
      ['enceph', 'Encephalitis', 'cantmiss', 'If not improving.'],
      ['si', 'Intentional self-harm ingestion', 'cantmiss', 'Assess privately.'],
    ] },
  },
  labs: { r: [
    ['ECG', 'Sinus tachycardia, QRS 108 ms', '', 'QRS <100', 'abnormal'],
    ['Acetaminophen level', 'Undetectable', '', '—', 'normal'],
    ['Glucose', 'Normal', '', 'normal', 'normal'],
    ['CK', 'Mildly high', '', 'normal', 'high'],
  ] },
  decision: {
    junior: ['What helps Odessa?', [
      ['A calm, dim room, calming medicine, cooling, a bladder catheter, heart monitoring, and a private talk about how she’s doing', 'Exactly.', true],
      ['Allergy medicine to calm her', 'More of the cause.'],
      ['Send her home to sleep', 'She needs monitoring.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Continuous monitoring, benzodiazepines for agitation, external cooling, bladder catheterization, sodium bicarbonate for QRS widening, toxicology consult for physostigmine if QRS normal, check acetaminophen, private HEADSS and suicide-risk screen once lucid, poison control', 'Correct.', true],
      ['Haloperidol for agitation', 'Can worsen anticholinergic effects and lower seizure threshold.'],
      ['Activated charcoal now in an agitated patient', 'Aspiration risk.'],
    ]],
    wrap: 'Odessa clears over a day. When she’s lucid, she tells the team privately that she’s been feeling low. A mental health team meets with her before discharge.',
  },
  debrief: {
    science: 'Acetylcholine runs the body’s “rest and digest” system. Blocking it leaves heart speeding, sweat glands off, bladder stuck and the brain confused.',
    pearl: '“Hot as a hare, dry as a bone, red as a beet, blind as a bat, mad as a hatter, full as a flask.” Dry skin separates anticholinergic from stimulant toxicity.',
    uncertainty: 'Physostigmine works well for delirium but has risks; its use varies by center.',
    human: 'Odessa first called it a challenge. A private, gentle conversation uncovered that she was struggling.',
    closing: 'Every intentional ingestion deserves a safety conversation.',
  },
  founder: 'Teaching point: autonomic nervous system (Senior Unit 9 electric body). Mnemonic is a classic teaching rhyme. Sensitive topic: includes self-harm screening at a pattern level.',
});

export const DOG_BITE = makeCase({
  code: 'CASE-332', slug: 'dog-bite', room: 'emergency-department', emergency: true,
  title: 'The Neighbor’s Dog', summary: 'Six-year-old Pilar was bitten on the cheek and arm by a neighbor’s dog when she leaned in to hug it. The wounds are deep. Does she need stitches, antibiotics or rabies shots?',
  specialty: 'Pediatric Emergency Medicine and Plastic Surgery', system: ER, minutes: [15, 20],
  patient: { name: 'Pilar Ochoa', age: 6, concern: 'Dog bite to the face and arm', interests: ['Drawing horses', 'Puppies (before today)'] },
  art: 'a 6-year-old Latina girl in an emergency department holding gauze to her cheek, sitting on her mother’s lap, a nurse gently washing a bite wound on her forearm, a stuffed dog toy beside her',
  opening: {
    scene: 'Pilar leaned in to hug the neighbor’s dog while it was eating. It bit her cheek and forearm. She has a gaping cut on her cheek and two puncture wounds on her arm.',
    dialogue: 'I just wanted to give him a hug.',
    narrator: 'Most dog bites in young children are to the face, from a familiar dog. Cleaning the wound well matters more than anything else.',
    narratorRole: 'Pediatric emergency physician',
    speaker: 'Pilar',
  },
  history: {
    min: 3, speaker: 'Pilar’s mother',
    q: [
      ['Whose dog is it?', 'The neighbor’s; we know it well.', 'Known dog for rabies observation.'],
      ['Are the dog’s shots up to date?', 'The neighbor says yes.', 'Rabies risk.'],
      ['When did it happen?', 'An hour ago.', 'Wound timing.'],
      ['Is Pilar’s tetanus current?', 'Yes, she had her kindergarten shots.', 'Tetanus.'],
      ['Was the dog provoked?', 'He was eating when she hugged him.', 'Prevention teaching.'],
    ],
  },
  exam: {
    text: 'The emergency physician examines Pilar.',
    f: [['Cheek', '3 cm gaping laceration, no nerve or duct injury', 'abnormal'], ['Forearm', 'Two deep punctures', 'abnormal'], ['Hand function', 'Normal movement and feeling', 'normal'], ['Eye', 'Uninjured', 'normal'], ['Temperature', 'Normal', 'normal']],
    junior: ['What’s the most important first step for a bite wound?', [
      ['Washing it very well with lots of water to flush out germs', 'Right.', true],
      ['Covering it tightly right away', 'Clean first.'],
      ['Putting ice on it', 'Not the priority.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Facial laceration and forearm punctures from a known, vaccinated dog: copious irrigation, primary closure of the face for cosmesis, leave punctures open, antibiotic prophylaxis for high-risk wounds; rabies PEP not needed if dog observed 10 days', 'Correct.', true],
      ['Close all wounds tightly including punctures', 'Punctures have high infection risk.'],
      ['Start rabies vaccine for all dog bites', 'Not for a healthy, observable vaccinated dog.'],
    ]],
  },
  model: {
    junior: {
      layers: [['germs', 'Dog mouths carry lots of germs', 'Pasteurella and others.'], ['deep', 'Deep punctures trap germs', 'Infection risk.'], ['wash', 'Washing flushes them out', 'Most important.'], ['face', 'Face heals well with stitches', 'Good blood flow.']],
      clues: [['cheek', 'Cheek cut', 'face', 'Stitch for healing.'], ['punct', 'Arm punctures', 'deep', 'Leave open.'], ['dog', 'Dog mouth', 'germs', 'Bacteria.'], ['hand', 'Hand moves fine', 'deep', 'No tendon injury.'], ['known', 'Known dog with shots', 'germs', 'Rabies low risk.']],
      wrap: 'Dog mouths carry many germs, and deep punctures trap them. Washing flushes them out. Pilar’s cheek heals well with stitches, and her arm punctures are left open to drain.',
    },
    senior: {
      layers: [['flora', 'Polymicrobial flora', 'Pasteurella, Capnocytophaga, strep, staph, anaerobes.'], ['risk', 'High-risk wound features', 'Face, hand, punctures, immunocompromise.'], ['abx', 'Amoxicillin-clavulanate prophylaxis', '3 to 5 days.'], ['rabies', 'Rabies decision', 'Observe dog 10 days.']],
      clues: [['face', 'Facial wound', 'risk', 'High risk and cosmetic.'], ['punct', 'Punctures', 'risk', 'High risk.'], ['amox', 'Prophylaxis', 'abx', 'Covers flora.'], ['vacc', 'Vaccinated known dog', 'rabies', 'Observe.'], ['age', 'Young child, face', 'flora', 'Common pattern.']],
      wrap: 'Your model predicts good healing with irrigation, facial closure, open punctures, 3 to 5 days of amoxicillin-clavulanate, dog observation and dog-safety teaching.',
    },
  },
  ddx: {
    junior: { options: [
      ['bite', 'Dog bite wounds needing cleaning and stitches', 'leading', 'Clear story.'],
      ['infect', 'Infected wound later', 'possible', 'Watch for redness and pus.'],
      ['rabies', 'Rabies', 'unlikely', 'Vaccinated, known dog.'],
    ] },
    senior: { options: [
      ['lac', 'Dog bite laceration and punctures', 'leading', 'Classic.'],
      ['tendon', 'Tendon or nerve injury', 'cantmiss', 'Exam normal.'],
      ['infx', 'Wound infection', 'possible', 'Prophylaxis.'],
      ['rab', 'Rabies exposure', 'unlikely', 'Observe dog.'],
      ['fracture', 'Facial fracture', 'possible', 'Large dogs; exam.'],
    ] },
  },
  labs: { r: [
    ['Forearm X-ray', 'No fracture or tooth fragment', '', '—', 'normal'],
  ] },
  decision: {
    junior: ['What helps Pilar heal and stay safe?', [
      ['Lots of washing, stitches on her cheek, antibiotics, and learning to never hug a dog while it eats', 'Exactly.', true],
      ['Rabies shots right away', 'Not needed if the dog is watched.'],
      ['Stitch every wound tightly', 'Punctures stay open.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['High-pressure irrigation, primary closure of facial laceration (plastic surgery if complex), leave punctures open, amoxicillin-clavulanate prophylaxis, confirm tetanus, report to animal control for 10-day observation, wound check in 48 hours, dog-safety education', 'Correct.', true],
      ['No antibiotics for any dog bite', 'High-risk wounds benefit.'],
      ['Euthanize the dog for testing', 'Observation suffices for a healthy dog.'],
    ]],
    wrap: 'Pilar’s cheek heals with a thin scar. The dog stays healthy through its observation period. Pilar learns the “ask, wait, let the dog come to you” rule.',
  },
  debrief: {
    science: 'Dog mouths carry a mix of bacteria. Deep punctures trap them under the skin. Washing removes most germs; antibiotics help prevent infection in high-risk wounds.',
    pearl: 'Irrigate thoroughly. Close facial wounds; leave punctures open. Antibiotics for face, hand and puncture wounds. Rabies: observe healthy dogs for 10 days.',
    uncertainty: 'Which wounds truly benefit from antibiotics is debated.',
    human: 'Pilar was afraid of dogs afterward. With the neighbor’s help, she slowly made friends with the dog again.',
    closing: 'Prevention is teaching kids how dogs communicate.',
  },
  founder: 'Teaching point: microbiome and infection (Junior Unit 5), rabies and public health (Senior Unit 6). Pairs with Rory (button battery) for injury prevention.',
});
