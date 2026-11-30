import { makeCase } from './kit';

// Immunology and infection cases, part D: hives, drug reactions, vaccines and common viral illnesses. Values are illustrative teaching values.

const II = 'Infection & Immunity';

export const URTICARIA = makeCase({
  code: 'CASE-193', slug: 'urticaria', room: 'childrens-clinic',
  title: 'Hives That Move Around', summary: 'Four-year-old Lior woke up covered in itchy welts that come and go in different places. He had a cold last week. His parents fear a food allergy.',
  specialty: 'General Pediatrics', system: 'Skin', minutes: [10, 20],
  patient: { name: 'Lior Ben-David', age: 4, concern: 'Itchy welts that come and go', interests: ['Dinosaur puzzles', 'Scooter'] },
  art: 'a 4-year-old Israeli American boy with raised pink welts on his arms and belly sitting on an exam table in a children’s clinic playing with a dinosaur puzzle, a pediatrician circling a welt with a pen to track it, his mother taking notes',
  opening: {
    scene: 'Lior had a runny nose and cough last week. Two days ago he woke with raised, itchy pink welts on his trunk and arms. Each welt fades within hours, but new ones appear elsewhere. He’s eating, playing and breathing normally.',
    dialogue: 'Is he allergic to something he ate?',
    narrator: 'In young children, hives that come and go after a virus are usually the immune system reacting to the infection, not a food.',
    narratorRole: 'Pediatrician',
    speaker: 'Lior’s mother',
  },
  history: {
    min: 3, speaker: 'Lior’s mother',
    q: [
      ['How long does each welt last?', 'A few hours, then it moves.', 'Individual hives under 24 hours.'],
      ['Any new foods or medicines?', 'No new foods. Just ibuprofen for his cold.', 'NSAIDs can worsen hives.'],
      ['Any trouble breathing, lip swelling or vomiting?', 'No.', 'No anaphylaxis.'],
      ['Do the spots leave bruises?', 'No, they disappear completely.', 'Urticarial vasculitis leaves marks.'],
      ['Any joint swelling or fever now?', 'No.', 'Distinguishes from serum sickness–like reaction.'],
    ],
  },
  exam: {
    text: 'The pediatrician examines Lior.',
    f: [['Skin', 'Raised pink welts with pale centers, some ring-shaped', 'abnormal'], ['Lips and tongue', 'Normal', 'normal'], ['Breathing', 'Clear', 'normal'], ['Joints', 'Normal', 'normal'], ['Temperature', 'Normal', 'normal']],
    junior: ['How can you tell this isn’t a dangerous reaction right now?', [
      ['His breathing, lips and behavior are normal; only his skin is involved', 'Right. Skin-only hives without other symptoms.', true],
      ['Hives are never dangerous', 'They can be part of anaphylaxis.'],
      ['Because he’s smiling', 'Helpful, but check all systems.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Acute urticaria, most likely post-viral, possibly worsened by NSAIDs', 'Correct.', true],
      ['Erythema multiforme', 'Target lesions are fixed for days, not moving in hours.'],
      ['Food allergy', 'No new foods; timing doesn’t fit.'],
    ]],
  },
  model: {
    junior: {
      layers: [['virus', 'His cold stirred up his immune system', 'Lots of signals.'], ['mast', 'Skin mast cells release histamine', 'Easily triggered.'], ['leak', 'Small vessels leak fluid into skin', 'A welt.'], ['move', 'Each welt fades as fluid is reabsorbed', 'New ones pop up elsewhere.']],
      clues: [['cold', 'Cold last week', 'virus', 'Trigger.'], ['itch', 'Very itchy', 'mast', 'Histamine.'], ['welt', 'Raised welts', 'leak', 'Fluid in skin.'], ['hours', 'Each lasts hours', 'move', 'Comes and goes.'], ['nofood', 'No new foods', 'virus', 'Not food.']],
      wrap: 'Lior’s cold stirred up his immune system, making his skin’s mast cells release histamine. Small vessels leak fluid into the skin, making welts that fade in hours and pop up elsewhere.',
    },
    senior: {
      layers: [['viral', 'Post-infectious immune activation', 'Most common trigger in young children.'], ['mastl', 'Mast cell degranulation', 'Not necessarily IgE-specific.'], ['nsaid', 'NSAIDs worsen urticaria', 'COX-1 inhibition.'], ['acute', 'Acute (under 6 weeks)', 'Usually self-limited.']],
      clues: [['uri', 'Recent URI', 'viral', 'Trigger.'], ['ibu', 'Ibuprofen use', 'nsaid', 'Aggravator.'], ['transient', 'Lesions under 24 h, no bruising', 'mastl', 'Classic hives.'], ['noanaph', 'No systemic signs', 'acute', 'Skin-limited.'], ['annular', 'Annular lesions', 'mastl', 'Can mimic target lesions.']],
      wrap: 'Your model predicts resolution within days to a few weeks with daily non-sedating antihistamines and avoiding NSAIDs; no allergy testing is needed.',
    },
  },
  ddx: {
    junior: { options: [
      ['hives', 'Hives after a virus', 'leading', 'Recent cold, welts that move.'],
      ['food', 'Food allergy', 'possible', 'No new foods.'],
      ['anaph', 'Severe allergic reaction', 'cantmiss', 'Watch breathing and swelling.'],
    ] },
    senior: { options: [
      ['au', 'Acute post-viral urticaria', 'leading', 'Classic.'],
      ['em', 'Erythema multiforme', 'possible', 'Fixed targets for days.'],
      ['ssl', 'Serum sickness–like reaction', 'possible', 'Joint swelling, fever.'],
      ['uv', 'Urticarial vasculitis', 'unlikely', 'Lesions over 24 h, bruising.'],
      ['ige', 'IgE food allergy', 'possible', 'Exposure within 2 hours.'],
    ] },
  },
  labs: { r: [
    ['Testing', 'Not needed for typical acute urticaria', '', '—', 'note'],
  ] },
  decision: {
    junior: ['What helps Lior?', [
      ['A daily non-sleepy antihistamine, skipping ibuprofen, and knowing the warning signs of a bad reaction', 'Exactly. Most hives fade in days to weeks.', true],
      ['Blood tests for every food', 'Not needed.'],
      ['Stop all foods he usually eats', 'Not needed.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Scheduled second-generation antihistamine (can increase dose), avoid NSAIDs, anaphylaxis return precautions, no routine labs or allergy tests; short steroid course only if severe', 'Correct.', true],
      ['Epinephrine auto-injector for all hives', 'Only if anaphylaxis risk.'],
      ['Broad allergy panel', 'High false positives.'],
    ]],
    wrap: 'Lior takes a daily antihistamine and switches to acetaminophen. His hives fade over 10 days.',
  },
  debrief: {
    science: 'Hives happen when mast cells in the skin release histamine, making small vessels leak fluid. In young children, viral infections are the most common trigger, even without any allergy.',
    pearl: 'Each hive lasts less than 24 hours and leaves no mark. If a lesion lasts longer or bruises, think vasculitis. Look for signs of anaphylaxis.',
    uncertainty: 'Why viruses trigger hives in some children and not others is unclear.',
    human: 'Lior’s mom had already thrown away half the pantry. Reassurance saved time and worry.',
    closing: 'Not every allergic-looking rash is an allergy.',
  },
  founder: 'Teaching point: mast cells, hives vs other rashes. Atlas: rash morphology table (urticaria vs EM vs SSLR). Pairs with next case (serum sickness–like reaction).',
});

export const SERUM_SICKNESS = makeCase({
  code: 'CASE-194', slug: 'serum-sickness', room: 'childrens-clinic',
  title: 'Swollen Joints After Antibiotics', summary: 'On day 9 of amoxicillin for an ear infection, two-year-old Penelope has a purple ring-shaped rash, fever and swollen, painful ankles. She won’t walk.',
  specialty: 'General Pediatrics', system: II, minutes: [15, 20],
  patient: { name: 'Penelope Stavros', age: 2, concern: 'Rash, fever and swollen ankles during antibiotics', interests: ['Stuffed bunnies', 'Bubbles'] },
  art: 'a 2-year-old Greek American toddler girl with ring-shaped dusky pink welts on her legs and puffy ankles sitting on her mother’s lap in a children’s clinic holding a stuffed bunny, an amoxicillin bottle on the counter',
  opening: {
    scene: 'Penelope is on day 9 of amoxicillin for an ear infection. Yesterday she got a ring-shaped rash with dusky centers, a fever, and puffy, painful ankles and wrists. She refuses to walk.',
    dialogue: 'The ear infection was getting better. Now this.',
    narrator: 'A rash, fever and joint swelling one to three weeks into an antibiotic course is a recognizable reaction.',
    narratorRole: 'Pediatrician',
    speaker: 'Penelope’s mother',
  },
  history: {
    min: 3, speaker: 'Penelope’s mother',
    q: [
      ['What day of antibiotics is she on?', 'Day 9.', 'Typical timing 1 to 3 weeks.'],
      ['Where is the swelling?', 'Ankles and wrists.', 'Joint symptoms.'],
      ['Any mouth sores or eye redness?', 'No.', 'Mucosal involvement suggests SJS.'],
      ['Has she taken amoxicillin before?', 'Once, with no problem.', 'Prior tolerance.'],
      ['Any blisters or peeling skin?', 'No.', 'Reassuring.'],
    ],
  },
  exam: {
    text: 'The pediatrician examines Penelope.',
    f: [['Skin', 'Ring-shaped welts with dusky centers on legs and trunk', 'abnormal'], ['Ankles and wrists', 'Swollen, tender', 'abnormal'], ['Temperature', '38.4 °C', 'high'], ['Mouth and eyes', 'Normal', 'normal'], ['Lymph nodes', 'Mildly enlarged', 'note']],
    junior: ['Which sign would make this an emergency?', [
      ['Blisters, peeling skin or sores in the mouth and eyes', 'Right. Those suggest a much more serious reaction.', true],
      ['Itchiness', 'Common and not dangerous alone.'],
      ['Fever', 'Common here.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Serum sickness–like reaction to amoxicillin (or cefaclor classically): fever, urticarial or annular rash with dusky centers, arthralgia/arthritis, 1 to 3 weeks into course', 'Correct.', true],
      ['Stevens-Johnson syndrome', 'No mucosal involvement or skin detachment.'],
      ['Septic arthritis', 'Multiple joints and rash favor SSLR.'],
    ]],
  },
  model: {
    junior: {
      layers: [['drug', 'Her body reacted to the antibiotic', 'After about a week.'], ['immune', 'Immune signals spread through the body', 'Not a typical allergy.'], ['skin', 'Ring-shaped rash', 'Skin inflamed.'], ['joints', 'Swollen joints and fever', 'Joints inflamed.']],
      clues: [['day9', 'Day 9 of amoxicillin', 'drug', 'Timing.'], ['rash', 'Ring-shaped dusky rash', 'skin', 'Classic.'], ['ankles', 'Swollen ankles', 'joints', 'Joints.'], ['fever', 'Fever', 'immune', 'Body-wide.'], ['nomucosa', 'Mouth and eyes fine', 'skin', 'Not SJS.']],
      wrap: 'About a week into amoxicillin, Penelope’s immune system reacted to the drug, causing a ring-shaped rash, fever and swollen, painful joints.',
    },
    senior: {
      layers: [['sslr', 'Serum sickness–like reaction', 'Mechanism not fully immune-complex.'], ['delay', 'Delayed onset 1 to 3 weeks', 'Unlike IgE reactions.'], ['self', 'Self-limited after stopping drug', 'Days to weeks.'], ['label', 'Allergy labeling implications', 'Avoid over-labeling penicillin allergy.']],
      clues: [['timing', 'Day 9', 'delay', 'Typical.'], ['comp', 'Normal complement (often)', 'sslr', 'Unlike true serum sickness.'], ['noprot', 'No proteinuria', 'sslr', 'Kidneys spared.'], ['mucosa', 'No mucosal involvement', 'self', 'Benign course.'], ['prior', 'Prior tolerance', 'label', 'Future testing possible.']],
      wrap: 'Your model predicts resolution within 1 to 2 weeks after stopping amoxicillin, with antihistamines and NSAIDs for comfort; a future supervised drug challenge may clarify the allergy label.',
    },
  },
  ddx: {
    junior: { options: [
      ['sslr', 'Delayed reaction to the antibiotic', 'leading', 'Rash, fever, swollen joints on day 9.'],
      ['sjs', 'Severe skin reaction (SJS)', 'cantmiss', 'Would include blisters and mouth sores.'],
      ['joint', 'Joint infection', 'possible', 'Usually one joint, very ill.'],
    ] },
    senior: { options: [
      ['sslr', 'Serum sickness–like reaction', 'leading', 'Classic.'],
      ['sjs', 'SJS/TEN', 'cantmiss', 'Mucosa, Nikolsky sign.'],
      ['dress', 'DRESS', 'possible', 'Eosinophilia, organ involvement, later onset.'],
      ['ssjia', 'Systemic JIA', 'possible', 'Quotidian fevers, salmon rash.'],
      ['hsp', 'IgA vasculitis', 'possible', 'Palpable purpura.'],
    ] },
  },
  labs: { r: [
    ['CBC', 'Mild white cell rise, no eosinophilia', '', '—', 'note'],
    ['Urinalysis', 'Normal', '', 'normal', 'normal'],
    ['Complement C3, C4', 'Normal', '', 'normal', 'normal'],
  ] },
  decision: {
    junior: ['What helps Penelope?', [
      ['Stop amoxicillin, give medicine for itch and joint pain, and check back in a few days', 'Exactly. It fades once the drug is gone.', true],
      ['Keep the antibiotic going', 'Stop the trigger.'],
      ['Hospital for IV steroids', 'Usually not needed.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Stop amoxicillin (ear infection course nearly complete), antihistamine and NSAID for symptoms, short steroid course only if severe, document reaction carefully, refer to allergy later for evaluation rather than lifelong penicillin label', 'Correct.', true],
      ['Switch to a cephalosporin and continue', 'Course is essentially complete.'],
      ['Label as anaphylactic penicillin allergy', 'Mislabels and limits future care.'],
    ]],
    wrap: 'Penelope walks again in 4 days and the rash fades in a week. An allergist later confirms she can safely take penicillin.',
  },
  debrief: {
    science: 'A serum sickness–like reaction is a delayed immune reaction to a medicine, causing rash, fever and joint swelling one to three weeks after starting it. It is different from fast IgE allergy and from life-threatening skin reactions.',
    pearl: 'Rash plus joint swelling plus fever 1 to 3 weeks into an antibiotic: SSLR. Check mouth, eyes and skin for signs of SJS.',
    uncertainty: 'Many children labeled penicillin-allergic can tolerate it later; best testing strategies continue to evolve.',
    human: 'Penelope’s mother was afraid all antibiotics were now dangerous. Clear labeling prevented that fear.',
    closing: 'Naming a reaction correctly protects future care.',
  },
  founder: 'Teaching point: drug reaction types by timing (Gell and Coombs simplified). Atlas: drug reaction table. Pairs with Lior (urticaria).',
});

export const VACCINE_ANAPH = makeCase({
  code: 'CASE-195', slug: 'vaccine-anaph', room: 'childrens-clinic',
  title: 'Fainting After a Shot', summary: 'Thirteen-year-old Zainab went pale and slumped two minutes after her HPV vaccine. Is it anaphylaxis or a faint? The answer changes everything.',
  specialty: 'General Pediatrics', system: II, minutes: [15, 20],
  patient: { name: 'Zainab Hussain', age: 13, concern: 'Fainted after a vaccine', interests: ['Poetry', 'Track'] },
  art: 'a 13-year-old Pakistani American girl in a headscarf lying flat on an exam table in a children’s clinic with her legs raised, color returning to her face, a nurse taking her pulse, a vaccine tray in the background, her mother holding her hand',
  opening: {
    scene: 'Zainab got her HPV and meningococcal vaccines while sitting up. Within two minutes she said she felt dizzy, went pale and sweaty and slumped. She had a few jerks of her arms and woke within 20 seconds. She has always disliked needles.',
    dialogue: 'Everything went gray and then I was on the floor.',
    narrator: 'Fainting after vaccines is common in teens. Anaphylaxis is rare. Knowing the difference keeps kids safe and keeps vaccines available.',
    narratorRole: 'Pediatrician',
  },
  history: {
    min: 3,
    q: [
      ['How fast did symptoms start?', 'Right after the shot.', 'Seconds to minutes favor fainting.'],
      ['Any itching, hives, swelling or trouble breathing?', 'No.', 'No allergic signs.'],
      ['Have you fainted before with needles or blood?', 'Once at a blood draw.', 'Vasovagal history.'],
      ['Did you eat today?', 'I skipped breakfast.', 'Contributes.'],
      ['Any heart racing or chest pain before?', 'No.', 'No cardiac warning signs.'],
    ],
  },
  exam: {
    text: 'The pediatrician examines Zainab.',
    f: [['Heart rate', '52, rising to 84 after lying down', 'note'], ['Blood pressure', '86/50, rising to 108/68', 'note'], ['Skin', 'Pale and sweaty, no hives', 'note'], ['Breathing', 'Clear', 'normal'], ['Alertness', 'Fully awake', 'normal']],
    junior: ['Which clue points to fainting instead of a severe allergy?', [
      ['A slow heart rate with paleness that improves when lying down, and no hives or breathing problems', 'Right. Anaphylaxis usually brings a fast heart rate and skin or breathing signs.', true],
      ['She jerked her arms', 'Brief jerks are common in fainting.'],
      ['She felt dizzy', 'Both can cause dizziness.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Vasovagal syncope after vaccination with brief convulsive movements, not anaphylaxis', 'Correct.', true],
      ['Anaphylaxis', 'No skin, respiratory or GI signs; bradycardia.'],
      ['Seizure', 'Brief jerks with quick recovery fit convulsive syncope.'],
    ]],
  },
  model: {
    junior: {
      layers: [['trigger', 'Needle fear and pain trigger a reflex', 'Vagus nerve.'], ['slow', 'Heart slows and vessels widen', 'Blood pressure drops.'], ['brain', 'Less blood reaches the brain', 'Gray vision, faint.'], ['recover', 'Lying flat brings blood back', 'Quick recovery.']],
      clues: [['needle', 'Dislikes needles', 'trigger', 'Trigger.'], ['hr', 'Slow heart rate', 'slow', 'Vagal reflex.'], ['gray', 'Vision went gray', 'brain', 'Less blood flow.'], ['flat', 'Better when lying down', 'recover', 'Blood returns.'], ['nohives', 'No hives or wheeze', 'trigger', 'Not allergy.']],
      wrap: 'Zainab’s needle fear triggered a reflex that slowed her heart and widened her blood vessels. Less blood reached her brain, so she fainted, and lying flat brought her right back.',
    },
    senior: {
      layers: [['vv', 'Vasovagal reflex', 'Bradycardia and vasodilation.'], ['hypo', 'Cerebral hypoperfusion', 'Brief convulsive movements possible.'], ['anaph', 'Anaphylaxis features (absent here)', 'Tachycardia, urticaria, wheeze, vomiting.'], ['safety', 'Vaccine safety monitoring', 'Report events; anaphylaxis is about 1 per million doses.']],
      clues: [['brady', 'Bradycardia', 'vv', 'Vagal.'], ['onset', 'Onset within 2 minutes', 'vv', 'Syncope typical.'], ['noskin', 'No skin findings', 'anaph', 'Absent.'], ['jerks', 'Few jerks under 20 seconds', 'hypo', 'Convulsive syncope.'], ['upright', 'Vaccinated sitting up', 'safety', 'Positioning matters.']],
      wrap: 'Your model predicts full recovery and safe future vaccination lying down with a 15-minute observation period.',
    },
  },
  ddx: {
    junior: { options: [
      ['faint', 'Fainting (vasovagal)', 'leading', 'Slow heart, pale, no hives, fast recovery.'],
      ['anaph', 'Severe allergic reaction', 'cantmiss', 'Would have hives, wheeze or vomiting.'],
      ['seizure', 'Seizure', 'possible', 'Usually longer with confusion after.'],
    ] },
    senior: { options: [
      ['vv', 'Vasovagal syncope', 'leading', 'Classic.'],
      ['anaph', 'Anaphylaxis', 'cantmiss', 'Rule out by systems review.'],
      ['seizure', 'Epileptic seizure', 'possible', 'Prolonged postictal state.'],
      ['cardiac', 'Cardiac syncope', 'unlikely', 'Exertional, no warning.'],
    ] },
  },
  labs: { r: [
    ['Testing', 'None needed', '', '—', 'note'],
  ] },
  decision: {
    junior: ['How should Zainab get future shots?', [
      ['Lying down, after eating, with a 15-minute rest afterward', 'Exactly. She can still get every vaccine safely.', true],
      ['Never get vaccines again', 'Fainting isn’t a reason to skip vaccines.'],
      ['Carry an epinephrine pen', 'Not needed for fainting.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Reassure, report to VAERS as an adverse event, future vaccinations lying down with observation, eat beforehand, distraction and pain-reduction strategies; no contraindication to further doses', 'Correct.', true],
      ['Allergy referral and avoid HPV vaccine', 'No allergic features.'],
      ['EEG and MRI', 'Not indicated for typical convulsive syncope.'],
    ]],
    wrap: 'Zainab rests, eats a snack and goes home. Six months later she gets her second dose lying down with no problems.',
  },
  debrief: {
    science: 'Fear or pain can trigger a reflex through the vagus nerve that slows the heart and relaxes blood vessels. Blood pressure drops and the brain briefly gets less blood. Anaphylaxis instead causes a fast heart rate plus skin, breathing or gut symptoms.',
    pearl: 'Teens should be vaccinated seated or lying down and observed for 15 minutes. Brief jerks during a faint are not a seizure.',
    uncertainty: 'Fear of needles is a growing reason for missed vaccines; best ways to reduce it are being studied.',
    human: 'Zainab worried she’d embarrassed herself. The nurse said it happens often and is nothing to be ashamed of.',
    closing: 'Knowing the difference keeps people safe and vaccines available.',
  },
  founder: 'Teaching point: vasovagal physiology, anaphylaxis criteria, vaccine safety systems. Pairs with Jonah (syncope) in heart batch.',
});

export const MONO = makeCase({
  code: 'CASE-196', slug: 'mono', room: 'childrens-clinic',
  title: 'Sore Throat, Big Spleen', summary: 'Seventeen-year-old Callahan has had a sore throat, fevers and fatigue for a week. A rash appeared after amoxicillin. He plays football and the season starts Friday.',
  specialty: 'Adolescent Medicine', system: II, minutes: [15, 25],
  patient: { name: 'Callahan Reed', age: 17, concern: 'Sore throat, fever and exhaustion', interests: ['Football', 'Weightlifting'] },
  art: 'a tired 17-year-old white teen boy in a football hoodie sitting on an exam table in a children’s clinic, swollen neck glands visible, a faint rash on his arms, a doctor gently feeling his left upper belly, a football helmet on the chair',
  opening: {
    scene: 'Callahan has had a terrible sore throat, fevers and exhaustion for a week. Urgent care gave him amoxicillin for “strep” before the test came back, and two days later he broke out in a rash. His girlfriend was sick last month.',
    dialogue: 'I just need to be cleared for Friday’s game.',
    narrator: 'Mono can enlarge the spleen. A hit in football could rupture it.',
    narratorRole: 'Adolescent medicine physician',
  },
  history: {
    min: 3,
    q: [
      ['How long have you been sick?', 'About a week.', 'Typical.'],
      ['Was the strep test positive?', 'It came back negative.', 'Amoxicillin wasn’t needed.'],
      ['When did the rash start?', 'Two days after amoxicillin.', 'Classic with EBV.'],
      ['Any belly pain on the left?', 'A little.', 'Splenic enlargement.'],
      ['Has anyone close to you been sick?', 'My girlfriend had mono last month.', 'Spread through saliva.'],
    ],
  },
  exam: {
    text: 'The physician examines Callahan.',
    f: [['Throat', 'Large tonsils with white coating', 'abnormal'], ['Neck', 'Swollen nodes, especially at the back of the neck', 'abnormal'], ['Spleen', 'Felt 3 cm below ribs', 'abnormal'], ['Skin', 'Pink rash on trunk and arms', 'abnormal'], ['Eyelids', 'Slightly puffy', 'note']],
    junior: ['Why can’t Callahan play football Friday?', [
      ['His spleen is swollen and could tear if he’s hit', 'Right. A torn spleen bleeds dangerously.', true],
      ['He’ll infect the team', 'Spread is through saliva, not the main concern.'],
      ['He’s too tired', 'True, but not the safety reason.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Infectious mononucleosis (EBV) with splenomegaly and amoxicillin-associated rash; no contact sports for at least 3 to 4 weeks', 'Correct.', true],
      ['Strep pharyngitis with penicillin allergy', 'Strep negative; EBV rash isn’t a true allergy.'],
      ['Acute leukemia', 'Consider if blood counts are very abnormal.'],
    ]],
  },
  model: {
    junior: {
      layers: [['ebv', 'Epstein-Barr virus spreads by saliva', '“Kissing disease.”'], ['bcells', 'It infects B cells', 'In throat and nodes.'], ['tcells', 'T cells fight back hard', 'Swollen tonsils, nodes and spleen.'], ['rash', 'Amoxicillin triggers a rash during mono', 'Not a true allergy.']],
      clues: [['gf', 'Girlfriend had mono', 'ebv', 'Spread.'], ['nodes', 'Swollen back-of-neck nodes', 'tcells', 'Immune fight.'], ['spleen', 'Big spleen', 'tcells', 'Busy immune organ.'], ['atyp', 'Atypical lymphocytes', 'tcells', 'Activated T cells.'], ['amox', 'Rash after amoxicillin', 'rash', 'Classic.']],
      wrap: 'Callahan caught Epstein-Barr virus through saliva. It infected his B cells, and his T cells fought back hard, swelling his tonsils, nodes and spleen. Amoxicillin set off a rash, which isn’t a true allergy.',
    },
    senior: {
      layers: [['ebvb', 'EBV infects B cells via CD21', 'Latent infection.'], ['ctl', 'CD8 T-cell expansion', 'Atypical lymphocytes.'], ['spl', 'Splenic enlargement', 'Rupture risk highest in first 3 weeks.'], ['het', 'Heterophile antibodies', 'Monospot.']],
      clues: [['mono', 'Monospot positive', 'het', 'Test.'], ['atypl', 'Atypical lymphocytes 25%', 'ctl', 'CD8 response.'], ['lft', 'Mildly elevated liver enzymes', 'ctl', 'Hepatitis.'], ['us', 'Spleen enlarged on exam', 'spl', 'Risk.'], ['vca', 'EBV VCA IgM positive', 'ebvb', 'Confirms acute.']],
      wrap: 'Your model predicts recovery over 2 to 4 weeks with fatigue possibly lasting longer; return to contact sports after at least 3 to 4 weeks and symptom resolution.',
    },
  },
  ddx: {
    junior: { options: [
      ['mono', 'Mono (EBV)', 'leading', 'Sore throat, big spleen, rash after amoxicillin.'],
      ['strep', 'Strep throat', 'unlikely', 'Test was negative.'],
      ['leuk', 'Leukemia', 'possible', 'Rare; check blood counts.'],
    ] },
    senior: { options: [
      ['ebv', 'EBV infectious mononucleosis', 'leading', 'Classic.'],
      ['cmv', 'CMV mononucleosis', 'possible', 'Heterophile negative.'],
      ['hiv', 'Acute HIV', 'cantmiss', 'Test sexually active teens.'],
      ['gas', 'Group A strep', 'possible', 'Can coexist.'],
      ['all', 'Leukemia or lymphoma', 'possible', 'Abnormal smear, cytopenias.'],
    ] },
  },
  labs: { r: [
    ['Monospot', 'Positive', '', 'negative', 'abnormal'],
    ['Lymphocytes', '62% with 25% atypical', '', '20–40%', 'high'],
    ['ALT', '110', 'U/L', '<40', 'high'],
    ['Platelets', '140', '× 10³/µL', '150–450', 'low'],
    ['Rapid strep', 'Negative', '', 'negative', 'normal'],
    ['HIV test', 'Negative', '', 'negative', 'normal'],
  ] },
  decision: {
    junior: ['What does Callahan need?', [
      ['Rest, fluids, pain medicine, stop amoxicillin, and no football or heavy lifting for at least a month', 'Exactly. Protect the spleen.', true],
      ['Play Friday with a pad over the spleen', 'Not safe.'],
      ['Strong antibiotics', 'Antibiotics don’t treat viruses.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Supportive care, stop amoxicillin (don’t label as penicillin allergy), avoid contact sports and heavy lifting at least 3 to 4 weeks and until spleen not palpable and symptoms resolved; steroids only for airway obstruction or severe complications', 'Correct.', true],
      ['Routine steroids', 'Not recommended for uncomplicated mono.'],
      ['Acyclovir', 'Not effective clinically.'],
    ]],
    wrap: 'Callahan misses the first four games but returns safely in week five. He jokes that his spleen is the team’s new mascot.',
  },
  debrief: {
    science: 'EBV infects B cells in the throat. The body responds with many activated T cells, which swell lymph nodes, tonsils, liver and spleen. The spleen’s capsule stretches and becomes easier to tear.',
    pearl: 'Sore throat, back-of-neck nodes, fatigue and an amoxicillin rash: think mono. No contact sports for at least 3 to 4 weeks.',
    uncertainty: 'Exact timing for safe return to sports is debated; ultrasound measurement of spleen size has limits.',
    human: 'Callahan felt letting down his team was worse than being sick. His coach told him safety came first.',
    closing: 'Some games are worth sitting out.',
  },
  founder: 'Teaching point: EBV biology, spleen anatomy and sport safety. Pairs with Ximena (Hodgkin; EBV link) and Burkitt.',
});

export const ROSEOLA = makeCase({
  code: 'CASE-197', slug: 'roseola', room: 'childrens-clinic',
  title: 'The Rash After the Fever', summary: 'Ten-month-old Rumi had three days of high fevers but seemed fairly well. The fever broke, and then a pink rash appeared on her trunk.',
  specialty: 'General Pediatrics', system: II, minutes: [10, 15],
  patient: { name: 'Rumi Tanaka-Sato', age: '10 months', concern: 'Rash after three days of high fever', interests: ['Crawling', 'Board books'] },
  art: 'a happy 10-month-old Japanese baby girl crawling on a play mat in a children’s clinic wearing only a diaper, with small pink spots on her chest and belly, a pediatrician smiling with her father',
  opening: {
    scene: 'Rumi had fevers up to 40 °C for three days but was playful when the fever came down. This morning the fever broke, and pink spots appeared on her chest, belly and back. She’s eating normally.',
    dialogue: 'The fever is gone, but now there’s a rash. Is it an allergy to her fever medicine?',
    narrator: 'Fever first, then rash as the fever leaves: the order is the diagnosis.',
    narratorRole: 'Pediatrician',
    speaker: 'Rumi’s father',
  },
  history: {
    min: 3, speaker: 'Rumi’s father',
    q: [
      ['How high were the fevers?', 'Up to 40.', 'High fever is typical.'],
      ['Did she seem very sick during the fever?', 'Fussy, but she played between doses.', 'Well-appearing.'],
      ['When did the rash appear?', 'After the fever stopped.', 'Classic order.'],
      ['Any seizures?', 'No.', 'Febrile seizures can occur with HHV-6.'],
      ['Any new medicines besides fever medicine?', 'No.', 'Drug rash less likely.'],
    ],
  },
  exam: {
    text: 'The pediatrician examines Rumi.',
    f: [['Skin', 'Small pink spots that blanch, on trunk and neck', 'abnormal'], ['Temperature', '37.1 °C', 'normal'], ['Behavior', 'Happy, playful', 'normal'], ['Back of neck nodes', 'Slightly enlarged', 'note'], ['Ears and throat', 'Normal', 'normal']],
    junior: ['Why is the timing of the rash so helpful?', [
      ['In roseola, the rash shows up right as the fever goes away', 'Right. That order is a signature.', true],
      ['All viruses cause a rash after fever', 'Not all.'],
      ['It proves an allergy', 'Not an allergy.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Roseola infantum (HHV-6): high fever for 3 to 5 days in a well-appearing infant, rash at defervescence', 'Correct.', true],
      ['Measles', 'Rash during fever, starts on face, with cough and red eyes.'],
      ['Drug reaction to acetaminophen', 'Very unlikely.'],
    ]],
  },
  model: {
    junior: {
      layers: [['virus', 'A common virus (HHV-6)', 'Most kids get it by age 2.'], ['fever', 'High fever as the body fights it', 'For several days.'], ['clear', 'The immune system controls the virus', 'Fever ends.'], ['rash', 'A harmless rash appears', 'Immune reaction in skin.']],
      clues: [['age', '10 months old', 'virus', 'Typical age.'], ['highfever', 'High fever 3 days', 'fever', 'Immune fight.'], ['well', 'Playful between fevers', 'fever', 'Not seriously ill.'], ['after', 'Rash after fever breaks', 'rash', 'Classic order.'], ['blanch', 'Pink spots that fade with pressure', 'rash', 'Harmless rash.']],
      wrap: 'Rumi caught HHV-6, a common baby virus. She had high fevers as her body fought it, and when her immune system took control, the fever stopped and a harmless rash appeared.',
    },
    senior: {
      layers: [['hhv6', 'HHV-6B primary infection', 'Saliva spread; latent afterward.'], ['febrile', 'High fever 3 to 5 days', 'Febrile seizures in some.'], ['exanthem', 'Exanthem at defervescence', 'Blanching maculopapular.'], ['benign', 'Self-limited', 'No treatment needed.']],
      clues: [['ageg', '6 to 24 months', 'hhv6', 'Peak.'], ['fev', 'Fever to 40 °C', 'febrile', 'High.'], ['def', 'Rash at defervescence', 'exanthem', 'Pathognomonic timing.'], ['nag', 'Nagayama spots on palate (some)', 'exanthem', 'Clue.'], ['well', 'Well-appearing', 'benign', 'Reassuring.']],
      wrap: 'Your model predicts the rash will fade in 1 to 2 days without treatment.',
    },
  },
  ddx: {
    junior: { options: [
      ['roseola', 'Roseola', 'leading', 'Rash after fever ends.'],
      ['measles', 'Measles', 'possible', 'Rash during fever with cough and red eyes.'],
      ['drug', 'Medicine allergy', 'unlikely', 'Timing and pattern don’t fit.'],
    ] },
    senior: { options: [
      ['r', 'Roseola (HHV-6)', 'leading', 'Classic.'],
      ['measles', 'Measles', 'cantmiss', 'Check vaccine status and exposures.'],
      ['entero', 'Enteroviral exanthem', 'possible', 'Rash during fever.'],
      ['kd', 'Kawasaki disease', 'cantmiss', 'Fever 5+ days with rash; ill child.'],
      ['drug', 'Drug eruption', 'unlikely', 'No new drugs.'],
    ] },
  },
  labs: { r: [
    ['Testing', 'None needed', '', '—', 'note'],
  ] },
  decision: {
    junior: ['What does Rumi need?', [
      ['Nothing special; the rash will fade on its own', 'Exactly. She can go back to normal life.', true],
      ['Allergy testing', 'Not needed.'],
      ['Antibiotics', 'It’s a virus.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Reassurance, no labs or treatment, education about febrile seizures if future fevers, return precautions', 'Correct.', true],
      ['Stop acetaminophen permanently', 'Not a drug reaction.'],
      ['CBC and blood culture', 'Not needed in a well infant after fever resolves.'],
    ]],
    wrap: 'Rumi’s rash fades by the next day. Her dad learns the “fever first, rash second” rule for roseola.',
  },
  debrief: {
    science: 'HHV-6 is a herpesvirus most children catch before age 2. It causes several days of high fever. When the immune system controls it, the fever drops and a short-lived rash appears.',
    pearl: 'High fever in a well-appearing baby for 3 to 5 days, then rash as the fever breaks: roseola. Febrile seizures can happen during the fever phase.',
    uncertainty: 'HHV-6 stays in the body for life; its role in later illnesses is still studied.',
    human: 'Rumi’s dad was ready to stop all fever medicine. Understanding the pattern brought relief.',
    closing: 'Sometimes the order of symptoms tells the story.',
  },
  founder: 'Teaching point: viral exanthems by timing. Atlas: childhood rash timeline (measles, rubella, roseola, fifth, varicella, HFMD). Future SVG: rash timeline comparison (original).',
});
