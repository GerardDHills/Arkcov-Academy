import { makeCase } from './kit';

// Heart cases, part C: rhythm and inflammation. Values are illustrative teaching values.

const HC = 'Heart & Circulation';

export const AISHA_SVT = makeCase({
  code: 'CASE-103', slug: 'aisha-svt', room: 'emergency-department', emergency: true,
  title: 'A Heart Racing at 240', summary: 'During band practice, Aisha’s heart suddenly starts pounding too fast to count. Learn about the heart’s electrical shortcuts, and a trick with ice water.',
  specialty: 'Pediatric Cardiology', system: HC, minutes: [15, 25],
  patient: { name: 'Aisha Rahman', age: 13, concern: 'Sudden racing heartbeat', interests: ['Trumpet', 'Coding'] },
  art: 'a 13-year-old South Asian Muslim girl in a hijab sitting on an emergency room stretcher with ECG leads on, a nurse holding a bag of ice water near her face, a monitor showing a very fast heart rate, her band teacher waiting nearby with her trumpet case',
  opening: {
    scene: 'Aisha was playing trumpet when her heart suddenly started pounding. It felt like it switched on like a light. Twenty minutes later it’s still racing. The ED monitor reads 240.',
    dialogue: 'It started all at once, like flipping a switch. I feel dizzy.',
    narrator: 'A heart rate that starts and stops like a switch suggests an electrical short circuit, not a normal fast rhythm.',
    narratorRole: 'Pediatric cardiologist',
  },
  history: {
    min: 3,
    q: [
      ['Did it start suddenly or gradually?', 'Suddenly, in one beat.', 'Abrupt onset and offset suggest reentry.'],
      ['Has this happened before?', 'A few short times. It stopped when I coughed.', 'Prior episodes that stop with straining fit SVT.'],
      ['Did you pass out?', 'No, just dizzy.', 'Fainting would be more concerning.'],
      ['Do you drink energy drinks or take medicines?', 'No.', 'Stimulants can trigger arrhythmias.'],
      ['Any family history of sudden death?', 'No.', 'Important for other rhythm problems.'],
    ],
  },
  exam: {
    text: 'The team examines Aisha.',
    f: [['Heart rate', '240, regular', 'high'], ['Blood pressure', '102/64', 'normal'], ['Mental status', 'Alert', 'normal'], ['Breathing', 'Normal', 'normal'], ['ECG', 'Narrow, regular complexes, no visible P waves', 'abnormal']],
    junior: ['Aisha is awake with normal blood pressure. What can be tried first?', [
      ['A vagal move, like bearing down or ice water on her face, to slow the electrical signal', 'Right. It activates a nerve that slows the heart’s relay station.', true],
      ['An electric shock right away', 'Only if she becomes unstable.'],
      ['Wait for it to stop by itself all day', 'It needs treatment if it doesn’t stop soon.'],
    ]],
    senior: ['How do you interpret the ECG?', [
      ['Narrow-complex regular tachycardia without P waves: supraventricular tachycardia', 'Correct. A rate of 240 is too fast and fixed for sinus tachycardia.', true],
      ['Sinus tachycardia', 'Varies with activity and has P waves; rarely above 220 in a child.'],
      ['Ventricular tachycardia', 'That has wide QRS complexes.'],
    ]],
  },
  act: {
    title: 'Break the circuit',
    junior: {
      prompt: 'Put the steps in order.',
      steps: [['Check that she is awake and her blood pressure is OK', 'Stable means time to try simple steps.'], ['Try a vagal move (bear down or ice to the face)', 'Slows the relay station.'], ['Start an IV', 'For medicine.'], ['Give adenosine fast through the IV', 'Briefly pauses the relay station to reset the rhythm.'], ['Shock only if she becomes unstable', 'Last resort.']],
      distractors: [['Shock her right away while she is stable', 'Not needed when stable.'], ['Give her a sports drink', 'Won’t stop the circuit.']],
    },
    senior: {
      prompt: 'Order the management of stable SVT.',
      steps: [['Assess stability (perfusion, mental status, BP)', 'Determines the pathway.'], ['Vagal maneuvers (modified Valsalva, ice to face)', 'First-line in stable patients.'], ['IV adenosine as a rapid push with flush, ECG recording', 'Blocks the AV node briefly.'], ['Repeat at a higher dose if needed', 'Then consider other agents.'], ['Synchronized cardioversion if unstable', 'For hypotension or altered mental status.']],
      distractors: [['Verapamil in an infant', 'Can cause collapse in infants.'], ['Unsynchronized defibrillation for stable SVT', 'Not indicated.']],
    },
  },
  model: {
    junior: {
      layers: [['relay', 'The heart has a relay station (AV node)', 'Signals pass from top to bottom.'], ['loop', 'An extra electrical pathway makes a loop', 'Signals spin around and around.'], ['fast', 'Every loop makes a heartbeat', 'Very fast and regular.'], ['less', 'The heart doesn’t have time to fill', 'Dizziness.']],
      clues: [['switch', 'Started like a switch', 'loop', 'The loop snapped on.'], ['rate', 'Rate 240', 'fast', 'One beat per loop.'], ['cough', 'Stopped before with coughing', 'relay', 'Straining slows the relay station.'], ['dizzy', 'Dizzy', 'less', 'Less filling time.'], ['narrow', 'Narrow ECG complexes', 'relay', 'Signals still go through the normal lower wiring.']],
      wrap: 'Aisha has an extra electrical pathway that makes a loop with her heart’s relay station. Signals spin around the loop, making her heart beat very fast, and a vagal move or adenosine can break it.',
    },
    senior: {
      layers: [['sub', 'Accessory pathway or dual AV nodal pathways', 'Substrate for reentry.'], ['trig', 'Premature beat trigger', 'Initiates the circuit.'], ['reentry', 'Reentrant circuit through the AV node', 'AVRT or AVNRT.'], ['term', 'AV node block terminates the circuit', 'Vagal maneuvers or adenosine.']],
      clues: [['onset', 'Abrupt onset and offset', 'reentry', 'Hallmark of reentry.'], ['nop', 'No visible P waves', 'reentry', 'Retrograde P buried in QRS.'], ['vagal', 'Prior termination with Valsalva', 'term', 'AV node-dependent circuit.'], ['narrow', 'Narrow QRS', 'sub', 'Orthodromic conduction.'], ['pac', 'Starts after a skipped beat', 'trig', 'A premature beat triggers it.']],
      wrap: 'Your model predicts conversion with adenosine and a resting ECG to look for pre-excitation (a delta wave).',
    },
  },
  ddx: {
    junior: { options: [
      ['svt', 'An electrical loop in the heart (SVT)', 'leading', 'Started like a switch, very fast and regular.'],
      ['anxiety', 'Panic or anxiety', 'possible', 'Can cause a fast heartbeat, but not 240.'],
      ['exercise', 'Normal fast heartbeat from playing', 'unlikely', 'That speeds up and slows down gradually.'],
      ['vt', 'A dangerous rhythm from the lower heart', 'cantmiss', 'Looks different on the ECG.'],
    ] },
    senior: { options: [
      ['svt', 'Supraventricular tachycardia (AVRT/AVNRT)', 'leading', 'Classic features.'],
      ['sinus', 'Sinus tachycardia', 'possible', 'Variable, P waves present.'],
      ['flutter', 'Atrial flutter', 'possible', 'Sawtooth flutter waves; rare in healthy children.'],
      ['vt', 'Ventricular tachycardia', 'cantmiss', 'Wide QRS.'],
      ['wpw', 'WPW syndrome', 'possible', 'Check the baseline ECG after conversion.'],
    ] },
  },
  labs: { title: 'ECG and labs', r: [
    ['ECG during episode', 'Narrow-complex tachycardia at 240, no P waves', '', '—', 'abnormal'],
    ['ECG after adenosine', 'Normal sinus rhythm, no delta wave', '', '—', 'normal'],
    ['Electrolytes', 'Normal', '', 'normal', 'normal'],
    ['TSH', 'Normal', '', 'normal', 'normal'],
  ] },
  decision: {
    junior: ['What happened and what’s next for Aisha?', [
      ['An electrical loop caused SVT; she can learn vagal moves at home and may get the extra path fixed', 'Exactly. Many kids are cured with a catheter procedure.', true],
      ['She can never play trumpet again', 'She can.'],
      ['It was just anxiety', 'The ECG showed SVT.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Teach vagal maneuvers; consider beta-blocker prophylaxis; refer for electrophysiology study and catheter ablation if recurrent', 'Correct. Ablation cures most patients.', true],
      ['Lifelong amiodarone', 'Too many side effects for routine SVT.'],
      ['No follow-up', 'Recurrent SVT deserves cardiology follow-up.'],
    ]],
    wrap: 'Ice water to the face fails, but adenosine snaps Aisha’s heart back to 88 beats a minute. Six months later, an ablation cures her SVT, and she plays a trumpet solo at the spring concert.',
  },
  debrief: {
    science: 'Each heartbeat starts in the sinus node and passes through the AV node to the ventricles. If an extra pathway exists, a signal can loop back up and around, creating a reentry circuit. The vagus nerve slows the AV node, which can break the loop.',
    pearl: 'Infants with SVT may show only poor feeding, pale skin and fast breathing. In babies, ice to the face can work as a vagal maneuver.',
    uncertainty: 'Some children outgrow SVT, especially infants. Deciding when to ablate is individualized.',
    human: 'Aisha was terrified when the adenosine made her feel like her heart stopped for a second. Warning patients first makes a big difference.',
    closing: 'The heart is an electrical machine, and healers are its electricians.',
  },
  founder: 'Teaching point: conduction system and reentry; vagal physiology; adenosine. Senior Unit 9 extension.',
});

export const DEVON_WPW = makeCase({
  code: 'CASE-104', slug: 'devon-wpw', room: 'heart-center',
  title: 'The Delta Wave', summary: 'Devon’s pre-participation ECG shows a slurred upstroke before every heartbeat. He feels fine. Decide whether a hidden shortcut is dangerous.',
  specialty: 'Pediatric Electrophysiology', system: HC, minutes: [15, 25],
  patient: { name: 'Devon Carter', age: 15, concern: 'Abnormal ECG at a sports screening', interests: ['Lacrosse', 'Drumming'] },
  art: 'a 15-year-old Black teenage boy in a lacrosse t-shirt sitting in a heart center consultation room, a cardiologist pointing at an ECG printout with a small sloped wave circled before each heartbeat, bright modern clinic',
  opening: {
    scene: 'Devon’s school offers ECG screening for athletes. His shows a short PR interval and a slurred start to each QRS. He’s had a few episodes of racing heart that stopped on their own.',
    dialogue: 'I feel totally fine. Do I need to worry?',
    narrator: 'Some electrical shortcuts are harmless. Others can carry dangerous rhythms straight to the ventricles.',
    narratorRole: 'Pediatric electrophysiologist',
  },
  history: {
    min: 3,
    q: [
      ['Have you ever felt your heart race?', 'A few times, for a few minutes. It stopped by itself.', 'Palpitations plus pre-excitation means WPW syndrome, not just a pattern.'],
      ['Have you ever fainted?', 'No.', 'Syncope would raise concern for dangerous rhythms.'],
      ['Has anyone in your family died suddenly?', 'No.', 'Important to ask for all rhythm problems.'],
      ['Do you use stimulants or energy drinks?', 'Sometimes before games.', 'Avoid them; they can trigger arrhythmias.'],
      ['Any chest pain?', 'No.', 'Less likely to be ischemic.'],
    ],
  },
  exam: {
    text: 'The electrophysiologist reviews the ECG and examines Devon.',
    f: [['Heart rate', '68, regular', 'normal'], ['Exam', 'Normal heart sounds, no murmur', 'normal'], ['PR interval', 'Short (90 ms)', 'abnormal'], ['QRS', 'Wide with a slurred upstroke (delta wave)', 'abnormal'], ['Echocardiogram', 'Normal structure', 'normal']],
    junior: ['What does the slurred start (delta wave) mean?', [
      ['Some of the heartbeat’s signal takes a shortcut and arrives early', 'Right. The shortcut skips the normal relay station’s delay.', true],
      ['The ECG machine is broken', 'The pattern is real and repeatable.'],
      ['His heart muscle is weak', 'His echo shows normal muscle.'],
    ]],
    senior: ['How do you interpret this?', [
      ['Ventricular pre-excitation via an accessory pathway (WPW pattern) with palpitations: WPW syndrome', 'Correct. Risk stratify the pathway.', true],
      ['Normal variant', 'Delta waves indicate an accessory pathway.'],
      ['Bundle branch block', 'Short PR and delta wave distinguish WPW.'],
    ]],
  },
  model: {
    junior: {
      layers: [['short', 'An extra electrical shortcut', 'Connects the upper and lower heart directly.'], ['early', 'Signals arrive early', 'Skipping the relay’s pause.'], ['delta', 'A delta wave on the ECG', 'The early part of the heartbeat.'], ['loop', 'The shortcut can make loops', 'Causing racing heartbeats.']],
      clues: [['pr', 'Short PR interval', 'early', 'No pause.'], ['slur', 'Slurred upstroke', 'delta', 'Early activation.'], ['racing', 'Episodes of racing heart', 'loop', 'Loops through the shortcut.'], ['echo', 'Normal heart structure', 'short', 'Only the wiring is different.']],
      wrap: 'Devon has an extra electrical shortcut between his upper and lower heart. Signals arrive early, making a delta wave, and the shortcut can make loops that race his heart.',
    },
    senior: {
      layers: [['ap', 'Accessory pathway (bundle of Kent)', 'Bypasses the AV node.'], ['pre', 'Ventricular pre-excitation', 'Short PR, delta wave, wide QRS.'], ['avrt', 'AVRT risk', 'Palpitations.'], ['af', 'Risk of pre-excited atrial fibrillation', 'Rapid conduction can degenerate to VF.']],
      clues: [['delta', 'Delta wave', 'pre', 'Early ventricular activation.'], ['palp', 'Palpitations', 'avrt', 'Reentry.'], ['eps', 'Pathway conducts very fast on testing', 'af', 'High-risk pathway.'], ['loss', 'Delta wave persists with exercise', 'ap', 'Pathway doesn’t block at higher rates.']],
      wrap: 'Your model predicts that electrophysiology testing will show a fast-conducting pathway, and that ablation removes both the palpitations and the sudden death risk.',
    },
  },
  ddx: {
    junior: { options: [
      ['wpw', 'An extra electrical shortcut (WPW)', 'leading', 'Delta wave and racing episodes.'],
      ['normal', 'Normal ECG for an athlete', 'possible', 'Athletes have some ECG changes, but not delta waves.'],
      ['hcm', 'Thick heart muscle', 'possible', 'Can change the ECG; echo is normal.'],
    ] },
    senior: { options: [
      ['wpw', 'WPW syndrome', 'leading', 'Pre-excitation plus symptoms.'],
      ['pattern', 'WPW pattern without arrhythmia', 'possible', 'Asymptomatic; still needs risk assessment.'],
      ['hcm', 'HCM with pre-excitation (PRKAG2)', 'possible', 'Echo normal here.'],
      ['ebstein', 'Ebstein anomaly', 'possible', 'Associated with WPW; echo normal.'],
    ] },
  },
  labs: { title: 'Heart testing', both: true, r: [
    ['Exercise stress test', 'Delta wave persists at peak exercise', '', 'should disappear if low risk', 'abnormal'],
    ['Electrophysiology study', 'Left-sided accessory pathway, conducts very rapidly', '', '—', 'abnormal'],
  ] },
  decision: {
    junior: ['What should Devon do?', [
      ['Have the shortcut ablated with a catheter, then return to lacrosse', 'Exactly. The fix is usually permanent.', true],
      ['Ignore it since he feels fine', 'His shortcut could carry a dangerous rhythm.'],
      ['Quit all sports forever', 'After ablation, he can play.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Catheter ablation of the high-risk accessory pathway; avoid AV-nodal blockers if pre-excited AF ever occurs', 'Correct. Blocking the AV node in pre-excited AF can push conduction down the pathway.', true],
      ['Digoxin prophylaxis', 'Contraindicated; can enhance pathway conduction.'],
      ['Observation only', 'Risky with a fast pathway.'],
    ]],
    wrap: 'Devon has a successful ablation. His ECG is normal the next morning, and he’s back at lacrosse in a week.',
  },
  debrief: {
    science: 'The AV node delays signals so the atria can finish squeezing before the ventricles. An accessory pathway skips that delay, so part of the ventricle activates early, creating the delta wave. If the atria fibrillate, a fast pathway can pass hundreds of signals a minute to the ventricles.',
    pearl: 'Short PR + delta wave = WPW. Avoid AV-nodal blocking drugs in pre-excited atrial fibrillation.',
    uncertainty: 'Doctors debate how to manage children who have a WPW pattern but no symptoms.',
    human: 'Devon almost skipped the screening. One ECG found a problem he never knew he had.',
    closing: 'Screening finds problems before they find you.',
  },
  founder: 'Teaching point: AV node delay and accessory pathways. Pairs with Aisha (SVT) and Jordan (HCM) for an athlete-screening conference.',
});

export const IMANI_LQTS = makeCase({
  code: 'CASE-105', slug: 'imani-longqt', room: 'heart-center',
  title: 'Fainting in the Pool', summary: 'Nadira faints while swimming laps and has to be pulled from the water. Her ECG hides a measurement that changes everything.',
  specialty: 'Pediatric Electrophysiology', system: HC, minutes: [20, 30],
  patient: { name: 'Nadira Brooks-Hall', age: 12, concern: 'Fainted while swimming', interests: ['Swim team', 'Poetry'] },
  art: 'a 12-year-old Black girl wrapped in a towel with wet braids sitting on a heart center exam table, ECG stickers on her chest, a cardiologist measuring an interval on an ECG printout with calipers, her grandmother holding her hand',
  opening: {
    scene: 'During swim practice, Nadira went limp in the middle of a lap. A lifeguard pulled her out and she woke up quickly. Last year she fainted when a fire alarm startled her.',
    dialogue: 'I don’t remember anything. One second I was swimming, then I was on the deck.',
    narrator: 'Fainting during exercise, especially swimming, or with a sudden loud noise, is a cardiac red flag until proven otherwise.',
    narratorRole: 'Pediatric electrophysiologist',
  },
  history: {
    min: 3,
    q: [
      ['Did you feel dizzy or warm before fainting?', 'No warning at all.', 'No warning signs are more worrying than a typical faint.'],
      ['Have you fainted before?', 'Once when the fire alarm went off at school.', 'Fainting with a sudden startle is linked to one type of long QT.'],
      ['Has anyone in your family drowned or died suddenly?', 'My cousin drowned at 14 in a lake. He was a good swimmer.', 'Unexplained drowning in a strong swimmer can be a hidden heart rhythm problem.'],
      ['Are you deaf or does anyone have hearing loss from birth?', 'No.', 'A rare form of long QT includes deafness.'],
      ['Do you take any medicines?', 'An antibiotic for an ear infection last week.', 'Some medicines lengthen the QT interval.'],
    ],
  },
  exam: {
    text: 'The cardiologist examines Nadira and measures her ECG.',
    f: [['Heart rate', '72', 'normal'], ['Exam', 'Normal heart sounds', 'normal'], ['Hearing', 'Normal', 'normal'], ['QTc', '520 ms', 'high'], ['T waves', 'Broad, notched', 'abnormal']],
    junior: ['Why is fainting in the pool more worrying than fainting after standing up too fast?', [
      ['Fainting during exercise without warning can be a heart rhythm problem', 'Right. Regular faints usually have warning signs and happen at rest or standing.', true],
      ['It isn’t more worrying', 'Exercise faints always need a heart check.'],
      ['She was just tired', 'Tired swimmers slow down; they don’t lose consciousness.'],
    ]],
    senior: ['How do you interpret the ECG?', [
      ['Prolonged QTc with exertional and swim-triggered syncope: congenital long QT syndrome, likely type 1', 'Correct. Swimming is a classic LQT1 trigger; startle is more LQT2.', true],
      ['Normal QT for a girl', 'A normal QTc is under about 460 ms.'],
      ['Vasovagal syncope', 'No prodrome; exertional; prolonged QT.'],
    ]],
  },
  model: {
    junior: {
      layers: [['gene', 'A gene change in an ion channel', 'Tiny gates that let charged particles in and out of heart cells.'], ['slow', 'Heart cells take longer to recharge', 'A long QT on the ECG.'], ['risk', 'A dangerous rhythm can start', 'Especially with exercise, swimming or a startle.'], ['faint', 'She faints', 'The heart isn’t pumping well for a few seconds.']],
      clues: [['qt', 'QTc 520', 'slow', 'Long recharge time.'], ['pool', 'Fainted swimming', 'risk', 'A classic trigger.'], ['alarm', 'Fainted with fire alarm', 'risk', 'Sudden adrenaline.'], ['cousin', 'Cousin drowned', 'gene', 'Runs in families.'], ['abx', 'Recent antibiotic', 'slow', 'Some medicines make the QT longer.']],
      wrap: 'Nadira has a gene change in a heart ion channel, so her heart cells recharge slowly. With swimming or a startle, a dangerous rhythm can start and she faints.',
    },
    senior: {
      layers: [['chan', 'Potassium channel loss of function (KCNQ1)', 'Slow delayed rectifier current.'], ['repol', 'Prolonged repolarization', 'Long QTc.'], ['ead', 'Early afterdepolarizations', 'Triggered activity.'], ['tdp', 'Torsades de pointes', 'Can self-terminate (syncope) or become VF.']],
      clues: [['qtc', 'QTc 520 ms', 'repol', 'Marked prolongation.'], ['swim', 'Swimming trigger', 'chan', 'Typical of LQT1.'], ['fam', 'Unexplained drowning in a relative', 'chan', 'Autosomal dominant.'], ['drug', 'Macrolide exposure', 'repol', 'QT-prolonging drug.'], ['sync', 'Syncope without prodrome', 'tdp', 'Self-limited torsades.']],
      wrap: 'Your model predicts a KCNQ1 variant, protection with beta-blockers and screening ECGs for first-degree relatives.',
    },
  },
  ddx: {
    junior: { options: [
      ['lqts', 'A heart rhythm problem from a gene (long QT)', 'leading', 'Long QT and fainting with swimming.'],
      ['vasovagal', 'A regular faint', 'possible', 'Usually with warning signs and standing.'],
      ['seizure', 'Seizure', 'possible', 'Can look like fainting; the ECG points to the heart.'],
      ['drown', 'Near-drowning only', 'possible', 'Something caused her to go limp first.'],
    ] },
    senior: { options: [
      ['lqts', 'Congenital long QT syndrome', 'leading', 'Classic.'],
      ['cpvt', 'Catecholaminergic polymorphic VT', 'cantmiss', 'Exertional syncope with a normal resting ECG.'],
      ['hcm', 'Hypertrophic cardiomyopathy', 'possible', 'Echo needed.'],
      ['drug', 'Drug-induced QT prolongation alone', 'possible', 'Recheck after stopping the drug.'],
      ['vaso', 'Vasovagal syncope', 'unlikely', 'Exertional without prodrome.'],
    ] },
  },
  labs: { both: true, r: [
    ['QTc (repeated after stopping antibiotic)', '505', 'ms', 'under 460', 'high'],
    ['Potassium', '4.1', 'mmol/L', '3.5–5.0', 'normal'],
    ['Magnesium', '2.0', 'mg/dL', '1.7–2.2', 'normal'],
    ['Echocardiogram', 'Normal', '', '—', 'normal'],
    ['Genetic testing', 'KCNQ1 pathogenic variant', '', '—', 'abnormal'],
  ] },
  decision: {
    junior: ['How can Nadira stay safe?', [
      ['A daily heart medicine, avoiding certain other medicines, never swimming alone, and testing her family', 'Exactly. Most people with long QT live full lives with the right plan.', true],
      ['Stop all exercise forever', 'Many people with long QT stay active with care and planning.'],
      ['Nothing; it was a one-time thing', 'She fainted twice from the same cause.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Beta-blocker (nadolol or propranolol), avoid QT-prolonging drugs, AED access, shared decision about sports, cascade family screening', 'Correct. ICD if symptoms continue despite therapy.', true],
      ['Amiodarone', 'Itself prolongs QT.'],
      ['No treatment; stop the antibiotic', 'Her QT stays long without it.'],
    ]],
    wrap: 'Nadira starts nadolol and carries a card listing medicines to avoid. Her mother and younger brother are tested; her brother also has the variant and starts treatment before he ever faints.',
  },
  debrief: {
    science: 'Heart cells charge and recharge with every beat through ion channels. The QT interval on the ECG shows how long the ventricles take to recharge. A slow potassium channel lengthens QT and can trigger a twisting rhythm called torsades de pointes.',
    pearl: 'Fainting during exercise, especially swimming, or with a sudden loud noise needs an ECG with a measured QTc.',
    uncertainty: 'Some people with long QT gene variants never have symptoms. Predicting who will is still hard.',
    human: 'Nadira’s cousin’s death finally made sense to the family. Answers can bring grief and relief at once.',
    closing: 'One ECG can protect an entire family tree.',
  },
  founder: 'Teaching point: ion channels and repolarization; QTc. Diagram: cardiac action potential phases (adapted from the toxicology board review slide on Na⁺ and K⁺ channel blockade, Froberg, credited).',
});

export const SAMUEL_ARF = makeCase({
  code: 'CASE-106', slug: 'samuel-rheumatic', room: 'heart-center',
  title: 'After the Sore Throat', summary: 'A month after an untreated sore throat, Tunde has swollen joints that move from knee to ankle to wrist, and a new murmur. Connect the strep to the heart.',
  specialty: 'Pediatric Cardiology', system: HC, minutes: [20, 30],
  patient: { name: 'Tunde Adeyemi', age: 10, concern: 'Painful joints that move around and a fever', interests: ['Soccer', 'Drawing maps'] },
  art: 'a 10-year-old Nigerian boy recently arrived in the US sitting on a heart center exam table with a swollen red ankle, a cardiologist listening to his heart, his father beside him, an echocardiogram screen in the background showing a heart valve',
  opening: {
    scene: 'Tunde moved from Lagos two months ago. He had a sore throat before the move but never saw a doctor. Now he has a fever, and painful, swollen joints that move: knee one day, ankle the next, then his wrist.',
    dialogue: 'My knee got better, then my ankle hurt. Now my wrist.',
    narrator: 'Rheumatic fever is the immune system attacking the body after strep throat. It is rare in the United States now, but still common worldwide.',
    narratorRole: 'Pediatric cardiologist',
  },
  history: {
    min: 3,
    q: [
      ['Did you have a sore throat recently?', 'About a month ago. It went away by itself.', 'Rheumatic fever follows untreated strep throat by 2 to 4 weeks.'],
      ['Do the painful joints move around?', 'Yes, one gets better and another starts.', 'Migratory arthritis of large joints is classic.'],
      ['Have you had any jerky movements you can’t control?', 'No.', 'That would be Sydenham chorea.'],
      ['Are you short of breath or tired?', 'A little tired.', 'Carditis can cause heart failure.'],
      ['Have you had rheumatic fever before?', 'No.', 'Recurrences damage the heart more.'],
    ],
  },
  exam: {
    text: 'The cardiologist examines Tunde.',
    f: [['Temperature', '38.6 °C', 'high'], ['Right wrist', 'Hot, swollen, very tender', 'abnormal'], ['Murmur', 'New soft blowing murmur at the apex', 'abnormal'], ['Skin', 'Faint pink rings on the trunk', 'abnormal'], ['Elbows', 'Small painless bumps', 'abnormal']],
    junior: ['How could a sore throat lead to heart trouble?', [
      ['The immune system made antibodies against strep that also attack the heart and joints by mistake', 'Right. A case of mistaken identity.', true],
      ['The strep germs moved into his heart', 'The germs aren’t in his heart; his immune system is.'],
      ['It’s a coincidence', 'The timing and pattern fit.'],
    ]],
    senior: ['How do you interpret the findings using the Jones criteria?', [
      ['Acute rheumatic fever: carditis, migratory polyarthritis, erythema marginatum and subcutaneous nodules (major), plus fever, with evidence of strep infection', 'Correct. Two major criteria plus evidence of prior group A strep is enough.', true],
      ['Septic arthritis', 'Migratory pattern and murmur point to ARF.'],
      ['Juvenile idiopathic arthritis', 'Doesn’t migrate this way or cause carditis.'],
    ]],
  },
  model: {
    junior: {
      layers: [['strep', 'A strep throat infection', 'Never treated.'], ['mimic', 'Antibodies against strep look like his own tissues', 'Mistaken identity.'], ['attack', 'His immune system attacks joints, heart and skin', 'Inflammation.'], ['valve', 'Heart valves can be scarred', 'The most serious part.']],
      clues: [['throat', 'Sore throat a month ago', 'strep', 'The trigger.'], ['aso', 'High strep antibody test', 'mimic', 'Proof of the strep infection.'], ['joints', 'Joints that move around', 'attack', 'Inflammation in large joints.'], ['murmur', 'New murmur', 'valve', 'A leaky valve.'], ['rings', 'Pink rings on the skin', 'attack', 'A skin sign.']],
      wrap: 'An untreated strep throat taught Tunde’s immune system to make antibodies that also attack his own joints, skin and heart valves by mistake.',
    },
    senior: {
      layers: [['gas', 'Group A streptococcal pharyngitis', 'Untreated.'], ['mim', 'Molecular mimicry', 'M protein resembles cardiac myosin and valve tissue.'], ['inflam', 'Type II hypersensitivity', 'Pancarditis, arthritis, chorea, skin.'], ['rhd', 'Rheumatic heart disease', 'Mitral valve most affected.']],
      clues: [['aso', 'ASO 980', 'gas', 'Prior strep.'], ['mr', 'Mitral regurgitation on echo', 'rhd', 'Valvulitis.'], ['poly', 'Migratory polyarthritis', 'inflam', 'Major criterion.'], ['em', 'Erythema marginatum', 'inflam', 'Major criterion.'], ['pr', 'Prolonged PR interval', 'inflam', 'Minor criterion.']],
      wrap: 'Your model predicts mitral regurgitation on echo, elevated ESR and CRP, and that monthly penicillin injections will prevent recurrences that would worsen valve damage.',
    },
  },
  ddx: {
    junior: { options: [
      ['arf', 'Rheumatic fever', 'leading', 'Strep throat, moving joint pain, new murmur.'],
      ['septic', 'Infected joint', 'cantmiss', 'One very painful joint that doesn’t move around.'],
      ['jia', 'Childhood arthritis', 'possible', 'Usually lasts weeks in the same joints.'],
      ['lyme', 'Lyme disease', 'possible', 'Causes joint swelling; he wasn’t in tick areas.'],
    ] },
    senior: { options: [
      ['arf', 'Acute rheumatic fever with carditis', 'leading', 'Meets Jones criteria.'],
      ['ie', 'Infective endocarditis', 'cantmiss', 'Fever plus murmur; blood cultures needed.'],
      ['psra', 'Post-streptococcal reactive arthritis', 'possible', 'Non-migratory, no carditis.'],
      ['sjia', 'Systemic JIA', 'possible', 'Quotidian fever, salmon rash.'],
      ['lupus', 'SLE', 'possible', 'Multisystem; check ANA.'],
    ] },
  },
  labs: { r: [
    ['ASO titer', '980', 'IU/mL', 'under 200', 'high'],
    ['ESR', '88', 'mm/hr', 'under 20', 'high'],
    ['CRP', '9.2', 'mg/dL', 'under 1', 'high'],
    ['ECG', 'PR interval prolonged', '', '—', 'abnormal'],
    ['Echocardiogram', 'Moderate mitral regurgitation, thickened mitral leaflets', '', '—', 'abnormal'],
    ['Blood cultures', 'No growth', '', 'no growth', 'normal'],
  ] },
  decision: {
    junior: ['What does Tunde need?', [
      ['Penicillin to clear strep, anti-inflammatory medicine, and penicillin shots every month for years to prevent it from coming back', 'Exactly. Prevention protects his heart.', true],
      ['A short course of antibiotics only', 'He needs long-term prevention.'],
      ['Heart surgery right away', 'Most valves are watched first.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Treat strep, high-dose aspirin or NSAID for arthritis, manage carditis, then secondary prophylaxis with benzathine penicillin every 4 weeks for at least 10 years or until age 40 given valve disease', 'Correct.', true],
      ['Steroids alone', 'Reserved for severe carditis; doesn’t replace prophylaxis.'],
      ['No prophylaxis after recovery', 'Recurrences cause cumulative valve damage.'],
    ]],
    wrap: 'Tunde’s joints settle within days. He gets a penicillin shot every month and a cardiology visit twice a year. He draws a map of where rheumatic fever is still common for his science project.',
  },
  debrief: {
    science: 'Some strep bacteria carry proteins that look like proteins in human heart valves and joints. Antibodies made against strep can cross-react, attacking the body. This is called molecular mimicry.',
    pearl: 'Treating strep throat with antibiotics prevents rheumatic fever. That is the main reason we test and treat sore throats.',
    uncertainty: 'Rheumatic heart disease still affects millions worldwide, mostly where access to care is limited.',
    human: 'Tunde’s family couldn’t see a doctor before the move. Health equity shapes who gets these diseases.',
    closing: 'A ten-day course of penicillin can protect a heart for life.',
  },
  founder: 'Teaching point: molecular mimicry; Jones criteria (J♥NES mnemonic: Joints, heart, Nodules, Erythema marginatum, Sydenham chorea). Global health angle.',
});

export const ELENA_IE = makeCase({
  code: 'CASE-107', slug: 'elena-endocarditis', room: 'heart-center',
  title: 'Fevers That Won’t Quit', summary: 'Elena had heart surgery as a baby. Now she has had fevers for three weeks after a dental visit. Find where bacteria are hiding.',
  specialty: 'Pediatric Cardiology', system: HC, minutes: [20, 30],
  patient: { name: 'Elena Petrova', age: 14, concern: 'Three weeks of fevers and tiredness', interests: ['Figure skating', 'Chemistry'] },
  art: 'a 14-year-old white girl with a long scar visible at the top of her chest under her t-shirt collar, looking tired on a heart center exam bed, a doctor examining small red spots on her fingertips, an IV pole with antibiotics nearby',
  opening: {
    scene: 'Elena had her tetralogy of Fallot repaired at 6 months old and has a replacement pulmonary valve. For three weeks she has had evening fevers, night sweats and fatigue. She had two teeth filled a month ago.',
    dialogue: 'I keep thinking it’s the flu, but it won’t go away.',
    narrator: 'A fever that won’t quit in someone with a repaired heart or artificial valve is endocarditis until proven otherwise.',
    narratorRole: 'Pediatric cardiologist',
  },
  history: {
    min: 3,
    q: [
      ['How long have you had fevers?', 'Three weeks, mostly at night.', 'Prolonged fever needs a cause.'],
      ['Did you have any dental work?', 'Two fillings a month ago.', 'Mouth bacteria can enter the blood during dental work.'],
      ['Did you take antibiotics before the dentist?', 'I forgot this time.', 'People with prosthetic valves take antibiotics before certain dental procedures.'],
      ['Any painful spots on your fingers or toes?', 'A sore red bump on my finger.', 'Painful finger bumps are a sign of endocarditis.'],
      ['Any headache or weakness on one side?', 'No.', 'Clots from infected valves can travel to the brain.'],
    ],
  },
  exam: {
    text: 'The cardiologist examines Elena.',
    f: [['Temperature', '38.9 °C', 'high'], ['Murmur', 'Louder than at her last visit', 'abnormal'], ['Fingers', 'A tender red bump on one fingertip; tiny dark lines under nails', 'abnormal'], ['Spleen', 'Tip felt', 'abnormal'], ['Eyes', 'Small hemorrhages on the retina', 'abnormal']],
    junior: ['Why might a dental visit matter?', [
      ['Bacteria from her mouth may have entered her blood and stuck to her heart valve', 'Right. Damaged or artificial valves are sticky targets.', true],
      ['It doesn’t matter', 'The timing is an important clue.'],
      ['Dentists cause fevers', 'Dental care is important; the issue is bacteria entering the blood.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Probable infective endocarditis of a prosthetic valve with embolic and immunologic phenomena', 'Correct. Obtain three sets of blood cultures before antibiotics.', true],
      ['Viral illness', 'Three weeks with new murmur and embolic signs is not viral.'],
      ['Rheumatic fever', 'No preceding strep; embolic findings point to IE.'],
    ]],
  },
  model: {
    junior: {
      layers: [['entry', 'Bacteria entered her blood', 'During dental work.'], ['stick', 'They stuck to her artificial valve', 'Rough surfaces trap bacteria.'], ['grow', 'A clump of bacteria grew (vegetation)', 'Protected from her immune system.'], ['spread', 'Pieces break off and travel', 'Tiny spots in fingers and eyes.']],
      clues: [['dental', 'Fillings without antibiotics', 'entry', 'The way in.'], ['valve', 'Artificial pulmonary valve', 'stick', 'A target.'], ['fever', 'Fevers for 3 weeks', 'grow', 'Bacteria keep spilling into the blood.'], ['finger', 'Painful finger bump', 'spread', 'A tiny piece traveled there.'], ['murmur', 'Louder murmur', 'grow', 'The clump changes blood flow.']],
      wrap: 'Bacteria from Elena’s mouth got into her blood during dental work, stuck to her artificial valve and grew into a clump. Pieces break off and travel, while bacteria spill into her blood and cause fevers.',
    },
    senior: {
      layers: [['bact', 'Transient bacteremia', 'Viridans streptococci from the mouth.'], ['nidus', 'Prosthetic material as a nidus', 'Platelet-fibrin deposits.'], ['veg', 'Vegetation', 'Continuous bacteremia.'], ['emb', 'Embolic and immune phenomena', 'Janeway lesions, Osler nodes, Roth spots, splinters.']],
      clues: [['dent', 'Dental procedure without prophylaxis', 'bact', 'Source.'], ['pv', 'Prosthetic pulmonary valve', 'nidus', 'High-risk substrate.'], ['bc', 'All 3 blood cultures positive', 'veg', 'Continuous bacteremia.'], ['osler', 'Tender fingertip nodule', 'emb', 'Osler node (immune).'], ['roth', 'Retinal hemorrhages', 'emb', 'Roth spots.']],
      wrap: 'Your model predicts streptococci in all blood cultures, a vegetation on echo and a long IV antibiotic course.',
    },
  },
  ddx: {
    junior: { options: [
      ['ie', 'Infection on a heart valve (endocarditis)', 'leading', 'Long fevers, heart valve, dental work, finger spots.'],
      ['flu', 'The flu', 'unlikely', 'Doesn’t last 3 weeks.'],
      ['mono', 'Mono', 'possible', 'Long tiredness and fever, but not finger spots.'],
      ['cancer', 'Leukemia or lymphoma', 'possible', 'Can cause long fevers and night sweats.'],
    ] },
    senior: { options: [
      ['ie', 'Prosthetic valve endocarditis', 'leading', 'Duke criteria met.'],
      ['lymphoma', 'Lymphoma', 'possible', 'B symptoms; check CBC and imaging if cultures negative.'],
      ['ebv', 'EBV mononucleosis', 'possible', 'Lymphadenopathy, atypical lymphocytes.'],
      ['arf', 'Rheumatic fever', 'possible', 'No strep history.'],
      ['sle', 'Lupus endocarditis', 'possible', 'Sterile vegetations.'],
    ] },
  },
  labs: { r: [
    ['Blood cultures (3 sets)', 'All growing viridans streptococci', '', 'no growth', 'abnormal'],
    ['CRP', '12.4', 'mg/dL', 'under 1', 'high'],
    ['Hemoglobin', '10.1', 'g/dL', '12–16', 'low'],
    ['Urinalysis', 'Microscopic blood', '', 'negative', 'abnormal'],
    ['Echocardiogram', '9 mm vegetation on the prosthetic pulmonary valve', '', '—', 'abnormal'],
  ] },
  decision: {
    junior: ['What does Elena need?', [
      ['Weeks of IV antibiotics, and antibiotics before future dental work', 'Exactly. Prevention matters for her for life.', true],
      ['A few days of pills', 'Valve infections need long IV treatment.'],
      ['Stop going to the dentist', 'Healthy teeth lower her risk. She just needs antibiotics first.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Prolonged IV antibiotics guided by susceptibilities (at least 6 weeks for prosthetic valves), surgical evaluation, and dental prophylaxis education', 'Correct.', true],
      ['Two weeks of oral amoxicillin', 'Inadequate for prosthetic valve IE.'],
      ['Start antibiotics before cultures to save time', 'Cultures first unless she is unstable.'],
    ]],
    wrap: 'Elena gets six weeks of IV antibiotics through a PICC line, mostly at home. Her vegetation shrinks and she doesn’t need surgery. She sets a calendar reminder for every future dental visit.',
  },
  debrief: {
    science: 'Normal heart valves are smooth. Damaged or artificial valves have rough spots where platelets and fibrin collect. Bacteria in the blood can stick there and grow, protected inside a clump called a vegetation.',
    pearl: 'People with artificial valves, prior endocarditis or certain repaired heart defects take antibiotics before some dental procedures.',
    uncertainty: 'Guidelines on who needs dental prophylaxis have narrowed over time as evidence changed.',
    human: 'Elena felt guilty for forgetting. The team focused on the plan, not the blame.',
    closing: 'Good oral health is heart health.',
  },
  founder: 'Teaching point: Duke criteria, embolic vs immunologic signs, prophylaxis. Pairs with Kai (TOF) as a lifelong-follow-up story.',
});
