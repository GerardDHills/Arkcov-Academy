import { makeCase } from './kit';

// Eye cases, part D. Values are illustrative teaching values.

const EENT = 'Eyes, Ears, Nose & Throat';

export const CATARACT = makeCase({
  code: 'CASE-309', slug: 'cataract', room: 'newborn-nursery',
  title: 'No Red Reflex in One Eye', summary: 'At baby Magnolia’s newborn exam, her left eye has no red reflex. Behind her pupil is a cloudy lens. The brain’s window for learning to see is short.',
  specialty: 'Pediatric Ophthalmology', system: EENT, minutes: [10, 15],
  patient: { name: 'Baby Magnolia Reyes', age: '2 days', concern: 'Absent red reflex in left eye', interests: [] },
  art: 'a newborn Latina baby girl in a newborn nursery being examined by a pediatrician with an ophthalmoscope, one pupil glowing red and the other dull gray-white, her parents watching',
  opening: {
    scene: 'On Magnolia’s newborn exam, the right eye shows a bright red reflex, but the left looks dull and white-gray. She’s otherwise healthy. Her mother had a rash and fever early in pregnancy.',
    dialogue: 'What does it mean that her eye doesn’t glow?',
    narrator: 'Light must reach the retina for the brain to learn to see. A cloudy lens blocks it, and early removal is critical.',
    narratorRole: 'Pediatric ophthalmologist',
    speaker: 'Magnolia’s mother',
  },
  history: {
    min: 3, speaker: 'Magnolia’s mother',
    q: [
      ['Any illness in pregnancy?', 'A rash and fever early on.', 'Congenital rubella or other infection.'],
      ['Was your rubella vaccine up to date?', 'I’m not sure.', 'Immunity status.'],
      ['Any family history of childhood cataracts?', 'No.', 'Inherited forms are often dominant.'],
      ['Is she feeding well?', 'Yes.', 'Galactosemia check.'],
      ['Did she pass her hearing screen?', 'One ear referred.', 'Rubella causes deafness.'],
    ],
  },
  exam: {
    text: 'The ophthalmologist examines Magnolia.',
    f: [['Left red reflex', 'Absent, white-gray', 'abnormal'], ['Right red reflex', 'Normal', 'normal'], ['Left lens (dilated)', 'Dense central cloudiness', 'abnormal'], ['Retina (right)', 'Normal', 'normal'], ['Heart', 'Murmur', 'abnormal']],
    junior: ['Why is early surgery so important?', [
      ['The brain learns to see in the first months; a blocked eye can lose vision forever', 'Right. This is amblyopia.', true],
      ['For appearance only', 'It’s about vision.'],
      ['Cataracts go away', 'Not congenital dense cataracts.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Dense unilateral congenital cataract with possible congenital rubella (heart murmur, failed hearing); urgent surgery within weeks', 'Correct.', true],
      ['Retinoblastoma', 'Lens is cloudy; retina normal-appearing under exam.'],
      ['Corneal clouding', 'Cornea clear.'],
    ]],
  },
  model: {
    junior: {
      layers: [['lens', 'The lens should be clear', 'Focuses light.'], ['cloudy', 'Magnolia’s lens is cloudy', 'Cataract.'], ['block', 'Light can’t reach the retina', 'No clear image.'], ['brain', 'The brain may stop using that eye', 'Amblyopia.']],
      clues: [['reflex', 'No red reflex', 'cloudy', 'Blocked.'], ['dense', 'Dense lens cloudiness', 'cloudy', 'Cataract.'], ['rash', 'Mom’s rash in pregnancy', 'lens', 'Infection affected lens.'], ['hearing', 'Failed hearing screen', 'lens', 'Rubella pattern.'], ['murmur', 'Heart murmur', 'lens', 'Rubella pattern.']],
      wrap: 'Magnolia’s lens is cloudy, so light can’t reach her retina. If not cleared early, her brain may stop using that eye. Mom’s rash, the heart murmur and hearing result suggest rubella.',
    },
    senior: {
      layers: [['congenital', 'Congenital cataract causes', 'Idiopathic, genetic, infectious, metabolic.'], ['rubella', 'Congenital rubella syndrome', 'Cataract, PDA, sensorineural deafness.'], ['critical', 'Critical period', 'Surgery by 6 weeks for unilateral dense.'], ['rehab', 'Optical rehabilitation', 'Contact lens, patching.']],
      clues: [['uni', 'Unilateral dense', 'critical', 'Urgent.'], ['igm', 'Rubella IgM positive', 'rubella', 'Cause.'], ['echo', 'PDA on echo', 'rubella', 'Cardiac.'], ['oae', 'Hearing loss', 'rubella', 'Deafness.'], ['gal', 'Normal galactosemia screen', 'congenital', 'Excluded.']],
      wrap: 'Your model predicts the best vision with cataract surgery by 6 weeks, contact lens correction and patching, plus management of hearing and heart.',
    },
  },
  ddx: {
    junior: { options: [
      ['cat', 'Cloudy lens (cataract)', 'leading', 'No red reflex, cloudy lens.'],
      ['rb', 'Eye cancer', 'cantmiss', 'Also causes white pupil.'],
      ['normal', 'Bad lighting', 'unlikely', 'Other eye is normal.'],
    ] },
    senior: { options: [
      ['cc', 'Congenital cataract (rubella)', 'leading', 'Classic.'],
      ['rb', 'Retinoblastoma', 'cantmiss', 'Ultrasound.'],
      ['pfv', 'Persistent fetal vasculature', 'possible', 'Small eye.'],
      ['gal', 'Galactosemia', 'possible', 'Bilateral, metabolic.'],
    ] },
  },
  labs: { r: [
    ['Rubella IgM (infant)', 'Positive', '', 'negative', 'abnormal'],
    ['Echocardiogram', 'Patent ductus arteriosus', '', '—', 'abnormal'],
    ['Hearing test (ABR)', 'Bilateral hearing loss', '', '—', 'abnormal'],
    ['Eye ultrasound', 'Retina attached, no mass', '', '—', 'normal'],
  ] },
  decision: {
    junior: ['What helps Magnolia see?', [
      ['Cataract surgery in the first weeks, a special contact lens and patching the good eye', 'Exactly.', true],
      ['Wait until she’s older', 'Vision would be lost.'],
      ['Eye drops', 'Won’t clear the lens.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Cataract extraction by 4 to 6 weeks, aphakic contact lens, patching regimen, hearing aids and early intervention, cardiology for PDA, contact precautions (rubella shedding), public health report', 'Correct.', true],
      ['Immediate lens implant in newborn', 'Usually deferred in infants.'],
      ['Treat hearing only', 'Eye is urgent.'],
    ]],
    wrap: 'Magnolia has surgery at 5 weeks and wears a contact lens. She gets hearing aids. Her family learns how vaccines prevent rubella.',
  },
  debrief: {
    science: 'Vision develops as the brain receives clear images in the first months. A cloudy lens blocks light, and the brain stops using that eye. Early surgery opens the window.',
    pearl: 'Every newborn needs a red reflex check. An absent or white reflex needs urgent ophthalmology referral.',
    uncertainty: 'Long-term vision after unilateral cataract surgery varies with patching adherence.',
    human: 'Magnolia’s mom didn’t know rubella could affect her baby. Vaccines protect future pregnancies.',
    closing: 'The brain learns to see on a deadline.',
  },
  founder: 'Teaching point: critical periods in brain development, vaccines. Pairs with Indira (retinoblastoma white pupil) and Juliette (hemangioma amblyopia).',
});

export const STRABISMUS = makeCase({
  code: 'CASE-310', slug: 'strabismus', room: 'childrens-clinic',
  title: 'The Eye That Turns In', summary: 'Three-year-old Wolfgang’s right eye turns inward, especially when he looks at something close. His grandmother says “he’ll grow out of it.”',
  specialty: 'Pediatric Ophthalmology', system: EENT, minutes: [10, 15],
  patient: { name: 'Wolfgang Becker', age: 3, concern: 'Right eye turns inward', interests: ['Picture books', 'Trains'] },
  art: 'a 3-year-old German American boy wearing new glasses in a children’s clinic, one eye slightly turned inward in a before photo on a tablet, an eye doctor doing a cover test with a toy target',
  opening: {
    scene: 'Wolfgang’s right eye started turning inward about six months ago, especially when he looks at books. He sometimes squints or covers one eye. His grandmother says it’s normal and he’ll grow out of it.',
    dialogue: 'He closes one eye when he looks at pictures.',
    narrator: 'An eye that turns after early infancy needs evaluation. Children don’t outgrow it, and vision in that eye can be lost.',
    narratorRole: 'Pediatric ophthalmologist',
    speaker: 'Wolfgang’s mother',
  },
  history: {
    min: 3, speaker: 'Wolfgang’s mother',
    q: [
      ['When did it start?', 'About six months ago.', 'Acquired at age 2 to 3.'],
      ['Is it worse when looking close?', 'Yes, with books.', 'Accommodative esotropia.'],
      ['Does he close one eye?', 'Sometimes.', 'Avoiding double vision.'],
      ['Anyone in the family wear thick glasses?', 'His dad is very farsighted.', 'Hyperopia.'],
      ['Any headaches or vomiting?', 'No.', 'Exclude neurologic causes.'],
    ],
  },
  exam: {
    text: 'The ophthalmologist examines Wolfgang.',
    f: [['Cover test', 'Right eye turns in', 'abnormal'], ['Light reflex on corneas', 'Off-center in right eye', 'abnormal'], ['Eye movements', 'Full', 'normal'], ['Dilated refraction', 'High farsightedness both eyes', 'abnormal'], ['Visual acuity', 'Right weaker than left', 'abnormal']],
    junior: ['Why is “he’ll grow out of it” risky advice?', [
      ['The brain may ignore the turned eye, and its vision can be lost permanently', 'Right. Amblyopia.', true],
      ['It’s good advice', 'Not after early infancy.'],
      ['It only affects looks', 'It affects vision.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Refractive accommodative esotropia from high hyperopia with right amblyopia', 'Correct.', true],
      ['Pseudostrabismus', 'Light reflexes would be symmetric.'],
      ['Sixth nerve palsy', 'Eye movements are full.'],
    ]],
  },
  model: {
    junior: {
      layers: [['farsight', 'His eyes are very farsighted', 'Must focus hard.'], ['link', 'Focusing hard also pulls eyes inward', 'Linked reflex.'], ['turn', 'One eye turns in', 'Esotropia.'], ['amblyopia', 'The brain starts ignoring that eye', 'Lazy eye.']],
      clues: [['books', 'Worse with books', 'link', 'Near focus.'], ['dad', 'Dad very farsighted', 'farsight', 'Inherited.'], ['refract', 'High farsightedness', 'farsight', 'Confirms.'], ['cover', 'Eye turns in on cover test', 'turn', 'Strabismus.'], ['weak', 'Right vision weaker', 'amblyopia', 'Lazy eye.']],
      wrap: 'Wolfgang is very farsighted, so he focuses hard to see up close. Focusing hard also pulls his eyes inward, so one turns in, and his brain is starting to ignore that eye.',
    },
    senior: {
      layers: [['ac', 'Accommodation-convergence linkage', 'Synkinesis.'], ['hyperopia', 'Uncorrected hyperopia', 'Excess accommodation.'], ['esot', 'Esotropia', 'Misalignment.'], ['amb', 'Strabismic amblyopia', 'Suppression.']],
      clues: [['refl', '+5.00 diopters both eyes', 'hyperopia', 'High.'], ['near', 'Greater at near', 'ac', 'Accommodative.'], ['hirsch', 'Asymmetric corneal light reflex', 'esot', 'True strabismus.'], ['va', 'Reduced acuity right eye', 'amb', 'Amblyopia.'], ['full', 'Full ductions', 'esot', 'Not paralytic.']],
      wrap: 'Your model predicts straight eyes with full hyperopic glasses and improved vision in the right eye with patching or atropine penalization of the left.',
    },
  },
  ddx: {
    junior: { options: [
      ['ae', 'Eye turning from farsightedness', 'leading', 'Worse up close, dad farsighted.'],
      ['pseudo', 'Looks crossed but isn’t', 'possible', 'Light reflex test tells.'],
      ['nerve', 'Nerve problem', 'possible', 'Eye movements are full.'],
    ] },
    senior: { options: [
      ['ae', 'Refractive accommodative esotropia', 'leading', 'Classic.'],
      ['pseudo', 'Pseudoesotropia', 'possible', 'Wide nasal bridge.'],
      ['cn6', 'Sixth nerve palsy (raised ICP)', 'cantmiss', 'Abduction deficit.'],
      ['rb', 'Retinoblastoma causing strabismus', 'cantmiss', 'Red reflex check.'],
    ] },
  },
  labs: { r: [
    ['Cycloplegic refraction', '+5.00 diopters both eyes', '', '—', 'abnormal'],
    ['Visual acuity', 'Right 20/60, left 20/30', '', 'equal', 'abnormal'],
    ['Red reflex and fundus', 'Normal', '', 'normal', 'normal'],
  ] },
  decision: {
    junior: ['What helps Wolfgang?', [
      ['Glasses to correct farsightedness and a patch on the stronger eye to train the weaker one', 'Exactly.', true],
      ['Wait for him to grow out of it', 'Vision could be lost.'],
      ['Surgery first', 'Glasses often fix this type.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Full cycloplegic hyperopic correction worn full-time, patching or atropine penalization for amblyopia, follow-up every few months; surgery if residual deviation', 'Correct.', true],
      ['Eye exercises only', 'Not effective for this.'],
      ['Partial correction', 'Full correction needed.'],
    ]],
    wrap: 'With glasses, Wolfgang’s eyes straighten. After a few months of patching, the vision in his right eye nearly matches the left.',
  },
  debrief: {
    science: 'Focusing and eye alignment are linked. A very farsighted child focuses hard, which also pulls the eyes inward. If one eye turns, the brain suppresses its image, and vision in that eye fails to develop.',
    pearl: 'Any constant eye turn after about 4 months needs an eye exam. Children don’t outgrow true strabismus; amblyopia is time-sensitive.',
    uncertainty: 'How late amblyopia can still be treated continues to be studied.',
    human: 'Wolfgang’s grandmother apologized. The team thanked the family for coming in.',
    closing: 'Eyes and brain learn together.',
  },
  founder: 'Teaching point: optics and lenses (Junior Unit 9 waves). Pairs with Magnolia (cataract).',
});

export const ORBITAL_CELLULITIS = makeCase({
  code: 'CASE-311', slug: 'orbital-cellulitis', room: 'emergency-department', emergency: true,
  title: 'Swollen Eye That Hurts to Move', summary: 'Eight-year-old Jamison had a sinus infection. Now his left eyelid is swollen shut, his eye bulges forward and it hurts to move. The infection has spread behind the eye.',
  specialty: 'Pediatric Emergency Medicine and Ophthalmology', system: EENT, minutes: [15, 25],
  patient: { name: 'Jamison Clarke', age: 8, concern: 'Swollen, painful eye after a sinus infection', interests: ['Minecraft', 'Swimming'] },
  art: 'an 8-year-old Black boy on an emergency department stretcher with a red, swollen left eyelid and slightly bulging eye, an IV antibiotic running, a CT image of the orbit on screen, an ophthalmologist checking his eye movements',
  opening: {
    scene: 'Jamison had a stuffy nose and facial pressure for 10 days. Yesterday his left eyelid swelled. Now it’s red and swollen shut, his eye bulges, moving it hurts and he sees double. He has a fever.',
    dialogue: 'It hurts when I look sideways.',
    narrator: 'Swelling around the eye with pain on eye movement or bulging means infection has spread behind the eye.',
    narratorRole: 'Pediatric ophthalmologist',
    speaker: 'Jamison’s mother',
  },
  history: {
    min: 3, speaker: 'Jamison’s mother',
    q: [
      ['Any recent sinus infection?', 'Ten days of congestion and face pressure.', 'Ethmoid sinusitis.'],
      ['Does it hurt to move the eye?', 'Yes.', 'Orbital involvement.'],
      ['Any double vision or blurry vision?', 'Double vision.', 'Muscle involvement.'],
      ['Any headache, vomiting or confusion?', 'Headache.', 'Watch for intracranial spread.'],
      ['Any trauma or bug bite?', 'No.', 'Preseptal causes.'],
    ],
  },
  exam: {
    text: 'The ophthalmologist examines Jamison.',
    f: [['Left eyelid', 'Red, swollen, hard to open', 'abnormal'], ['Eye position', 'Pushed forward and out', 'abnormal'], ['Eye movement', 'Painful and limited', 'abnormal'], ['Vision', '20/30 left (normal right)', 'note'], ['Temperature', '39.0 °C', 'high']],
    junior: ['What finding shows the infection is behind the eye?', [
      ['Pain or difficulty moving the eye, bulging and double vision', 'Right.', true],
      ['Red eyelid', 'Happens in both kinds.'],
      ['Fever', 'Happens in both.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Orbital cellulitis from ethmoid sinusitis with possible subperiosteal abscess; CT orbits and IV antibiotics', 'Correct.', true],
      ['Preseptal cellulitis', 'No proptosis or ophthalmoplegia in preseptal.'],
      ['Allergic swelling', 'No fever or pain with movement.'],
    ]],
  },
  model: {
    junior: {
      layers: [['sinus', 'Sinus infection next to the eye', 'Ethmoid sinus.'], ['wall', 'A thin bone wall separates them', 'Paper-thin.'], ['spread', 'Infection spread behind the eye', 'Into the orbit.'], ['danger', 'Pressure can harm vision and spread to the brain', 'Emergency.']],
      clues: [['sinusl', '10 days of sinus symptoms', 'sinus', 'Source.'], ['bulge', 'Eye bulging', 'spread', 'Behind eye.'], ['move', 'Pain moving eye', 'spread', 'Muscles involved.'], ['double', 'Double vision', 'danger', 'Function.'], ['ct', 'Pus pocket on CT', 'danger', 'Abscess.']],
      wrap: 'Jamison’s sinus infection spread through a paper-thin bone into the space behind his eye. The pressure makes his eye bulge and hurt to move, and it can threaten vision.',
    },
    senior: {
      layers: [['ethmoid', 'Ethmoid sinusitis', 'Lamina papyracea.'], ['septum', 'Orbital septum boundary', 'Preseptal vs postseptal.'], ['spa', 'Subperiosteal abscess', 'May need drainage.'], ['comp', 'Complications', 'Vision loss, cavernous sinus thrombosis, brain abscess.']],
      clues: [['proptosis', 'Proptosis', 'septum', 'Postseptal.'], ['ophth', 'Ophthalmoplegia', 'septum', 'Postseptal.'], ['ctl', 'Medial subperiosteal abscess', 'spa', 'Imaging.'], ['va', 'Vision mildly reduced', 'comp', 'Monitor closely.'], ['mri', 'No intracranial spread', 'comp', 'Reassuring.']],
      wrap: 'Your model predicts improvement within 48 hours on IV ampicillin-sulbactam or ceftriaxone plus vancomycin, with surgical drainage if vision worsens or the abscess is large.',
    },
  },
  ddx: {
    junior: { options: [
      ['orbital', 'Infection behind the eye (orbital cellulitis)', 'leading', 'Bulging, pain moving eye.'],
      ['preseptal', 'Eyelid infection only', 'possible', 'Eye moves normally in that.'],
      ['allergy', 'Allergic swelling', 'unlikely', 'Fever and pain.'],
    ] },
    senior: { options: [
      ['oc', 'Orbital cellulitis with SPA', 'leading', 'Classic.'],
      ['psc', 'Preseptal cellulitis', 'possible', 'No orbital signs.'],
      ['cst', 'Cavernous sinus thrombosis', 'cantmiss', 'Bilateral, cranial nerves.'],
      ['rms', 'Orbital rhabdomyosarcoma', 'possible', 'Afebrile, painless.'],
    ] },
  },
  labs: { r: [
    ['CT orbits and sinuses', 'Ethmoid sinusitis with small medial subperiosteal abscess', '', '—', 'abnormal'],
    ['White cells', '18', '× 10³/µL', '4.5–13.5', 'high'],
    ['CRP', '9.4', 'mg/dL', '<1', 'high'],
  ] },
  decision: {
    junior: ['What does Jamison need?', [
      ['IV antibiotics in the hospital, frequent eye checks, and surgery if it gets worse', 'Exactly.', true],
      ['Eye drops at home', 'Not enough.'],
      ['Warm compress only', 'Not enough.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Admit, IV ampicillin-sulbactam (or ceftriaxone with clindamycin or vancomycin), ophthalmology and ENT, vision checks every few hours, nasal saline and decongestant, surgical drainage for worsening vision or large abscess', 'Correct.', true],
      ['Oral antibiotics and discharge', 'Orbital involvement needs IV.'],
      ['Steroids alone', 'Not without antibiotics.'],
    ]],
    wrap: 'Jamison improves on IV antibiotics without surgery. His eye movements and vision return to normal.',
  },
  debrief: {
    science: 'The ethmoid sinuses sit next to the eye socket, separated by paper-thin bone. Infection can spread behind the eye, where swelling and pus push the eye forward and press on muscles and the optic nerve.',
    pearl: 'Eyelid swelling with pain on eye movement, double vision, bulging or vision changes: orbital cellulitis. Image and give IV antibiotics.',
    uncertainty: 'When to drain small abscesses versus continue antibiotics is debated.',
    human: 'Jamison was scared of the IV. Child life helped him with a game during placement.',
    closing: 'Anatomy explains how infections spread.',
  },
  founder: 'Teaching point: sinus and orbit anatomy. Future SVG: sinuses and orbit relationship (original). Pairs with Aarav (orbital RMS) and sinusitis case.',
});

export const NLD = makeCase({
  code: 'CASE-312', slug: 'nld', room: 'childrens-clinic',
  title: 'The Always-Watery Eye', summary: 'Three-month-old Oona’s left eye has been watery with some crust since birth. The white of the eye is not red. A tear drain hasn’t opened yet.',
  specialty: 'General Pediatrics', system: EENT, minutes: [10, 15],
  patient: { name: 'Baby Oona Fitzgerald', age: '3 months', concern: 'Watery eye with crusting since birth', interests: [] },
  art: 'a 3-month-old Irish American baby girl in a children’s clinic with a slightly watery left eye with mild crust on the lashes, a pediatrician demonstrating gentle massage near the inner corner of the eye to her father',
  opening: {
    scene: 'Oona’s left eye has been watery since birth, with yellowish crust on her lashes in the morning. The eye itself isn’t red, and she doesn’t squint at light. She’s otherwise well.',
    dialogue: 'Her eye looks like she’s always crying.',
    narrator: 'A watery eye from birth with a quiet white eye usually means the tear drainage duct hasn’t opened yet.',
    narratorRole: 'Pediatrician',
    speaker: 'Oona’s father',
  },
  history: {
    min: 3, speaker: 'Oona’s father',
    q: [
      ['When did it start?', 'Since birth.', 'Congenital.'],
      ['Is the white of the eye red?', 'No.', 'Not conjunctivitis.'],
      ['Does she squint or avoid light?', 'No.', 'Congenital glaucoma causes light sensitivity and tearing.'],
      ['Any swelling at the inner corner?', 'No.', 'Dacryocystitis would be red and swollen.'],
      ['Is the eye cloudy?', 'No.', 'Glaucoma clue.'],
    ],
  },
  exam: {
    text: 'The pediatrician examines Oona.',
    f: [['Left eye', 'Watery with crust on lashes', 'abnormal'], ['Conjunctiva', 'Not red', 'normal'], ['Cornea', 'Clear, normal size', 'normal'], ['Inner corner', 'Gentle pressure brings up a little mucus', 'abnormal'], ['Red reflex', 'Normal', 'normal']],
    junior: ['Where do tears normally go?', [
      ['Through a small drain at the inner corner into the nose', 'Right. That’s why your nose runs when you cry.', true],
      ['They evaporate only', 'Some do, but most drain.'],
      ['Into the brain', 'No.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Congenital nasolacrimal duct obstruction (membrane at valve of Hasner)', 'Correct.', true],
      ['Congenital glaucoma', 'Would have photophobia, cloudy or large cornea.'],
      ['Bacterial conjunctivitis', 'Red conjunctiva.'],
    ]],
  },
  model: {
    junior: {
      layers: [['make', 'Eyes make tears all the time', 'To keep them moist.'], ['drain', 'Tears drain through a duct into the nose', 'Tear drain.'], ['blocked', 'Oona’s duct has a thin membrane at the end', 'Not opened yet.'], ['overflow', 'Tears overflow and crust', 'Watery eye.']],
      clues: [['birth', 'Since birth', 'blocked', 'Congenital.'], ['white', 'White eye', 'overflow', 'Not infection.'], ['mucus', 'Mucus with pressure', 'blocked', 'Backed up.'], ['clear', 'Clear cornea', 'overflow', 'Not glaucoma.'], ['crust', 'Morning crust', 'overflow', 'Dried tears.']],
      wrap: 'Oona’s eyes make tears that should drain into her nose, but her drain still has a thin membrane at the end. Tears overflow and crust, but her eye itself is healthy.',
    },
    senior: {
      layers: [['hasner', 'Imperforate membrane at valve of Hasner', 'Distal duct.'], ['common', 'Common in newborns', 'About 5 to 20%.'], ['resolve', 'Spontaneous resolution', 'Most by 12 months.'], ['glaucoma', 'Rule out congenital glaucoma', 'Tearing plus photophobia.']],
      clues: [['onset', 'Onset at birth', 'hasner', 'Congenital.'], ['reflux', 'Reflux of mucus with pressure', 'hasner', 'Sign.'], ['quiet', 'Quiet conjunctiva', 'common', 'Benign.'], ['cornea', 'Normal corneal diameter', 'glaucoma', 'Excluded.'], ['age', '3 months', 'resolve', 'Likely to resolve.']],
      wrap: 'Your model predicts spontaneous opening with gentle massage by 12 months; probing if persistent.',
    },
  },
  ddx: {
    junior: { options: [
      ['nld', 'Blocked tear drain', 'leading', 'Watery since birth, white eye.'],
      ['pinkeye', 'Pink eye', 'unlikely', 'Eye isn’t red.'],
      ['glaucoma', 'High eye pressure (glaucoma)', 'cantmiss', 'Would have light sensitivity, cloudy eye.'],
    ] },
    senior: { options: [
      ['nldo', 'Congenital NLDO', 'leading', 'Classic.'],
      ['glauc', 'Congenital glaucoma', 'cantmiss', 'Photophobia, buphthalmos.'],
      ['conj', 'Conjunctivitis', 'possible', 'Red eye.'],
      ['dacryo', 'Dacryocystitis', 'possible', 'Red swollen medial canthus.'],
    ] },
  },
  labs: { r: [
    ['Testing', 'Not needed', '', '—', 'note'],
  ] },
  decision: {
    junior: ['What helps Oona?', [
      ['Gentle massage over the drain a few times a day and wiping crust; it usually opens by 1 year', 'Exactly.', true],
      ['Antibiotic drops every day', 'Not needed unless infected.'],
      ['Surgery now', 'Too early.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Lacrimal sac (Crigler) massage, warm wipes, antibiotic drops only for infection, ophthalmology referral for probing if persistent around 12 months or for dacryocystitis', 'Correct.', true],
      ['Continuous antibiotic drops', 'Not indicated.'],
      ['Immediate probing', 'Most resolve.'],
    ]],
    wrap: 'Oona’s eye stops watering at 8 months.',
  },
  debrief: {
    science: 'Tears are made constantly and drain through a small duct into the nose. In many newborns, a thin membrane at the end hasn’t opened yet, so tears back up and overflow.',
    pearl: 'Watery eye since birth with a white, quiet eye: blocked tear duct. Tearing with light sensitivity or a cloudy cornea: urgent glaucoma evaluation.',
    uncertainty: 'The best time for probing is debated.',
    human: 'Oona’s dad worried about infection. A simple massage technique gave him something useful to do.',
    closing: 'Plumbing problems can be simple.',
  },
  founder: 'Teaching point: lacrimal drainage anatomy. Pairs with newborn conjunctivitis case.',
});

export const HYPHEMA = makeCase({
  code: 'CASE-313', slug: 'hyphema', room: 'emergency-department', emergency: true,
  title: 'Blood in the Front of the Eye', summary: 'Twelve-year-old Ebenezer was hit in the eye by a lacrosse ball. There’s a layer of blood at the bottom of his iris. He has sickle cell trait.',
  specialty: 'Pediatric Emergency Medicine and Ophthalmology', system: EENT, minutes: [15, 20],
  patient: { name: 'Ebenezer Mensah-Brown', age: 12, concern: 'Eye injury with blood in front of the eye', interests: ['Lacrosse', 'Coding'] },
  art: 'a 12-year-old Black boy sitting upright on an emergency department stretcher with a protective eye shield, a close-up inset of an eye showing a layer of blood at the bottom of the iris, a lacrosse stick nearby, an ophthalmologist measuring eye pressure',
  opening: {
    scene: 'Ebenezer was hit in the right eye by a lacrosse ball without goggles. His vision is blurry and his eye hurts. A thin layer of blood sits at the bottom of the colored part of his eye. He has sickle cell trait.',
    dialogue: 'Everything looks red and blurry.',
    narrator: 'Blood in the front chamber of the eye after trauma needs careful management, especially with sickle cell trait.',
    narratorRole: 'Pediatric ophthalmologist',
  },
  history: {
    min: 3,
    q: [
      ['What hit your eye?', 'A lacrosse ball.', 'Blunt trauma.'],
      ['Were you wearing goggles?', 'No.', 'Prevention.'],
      ['Do you have sickle cell disease or trait?', 'Trait.', 'Sickling in eye fluid raises pressure.'],
      ['Any nausea or severe headache?', 'Some nausea.', 'High eye pressure.'],
      ['Are you taking aspirin or ibuprofen?', 'I took ibuprofen.', 'Avoid NSAIDs.'],
    ],
  },
  exam: {
    text: 'The ophthalmologist examines Ebenezer.',
    f: [['Front chamber', '2 mm layer of blood', 'abnormal'], ['Vision', '20/80 right', 'abnormal'], ['Eye pressure', '32 mmHg', 'high'], ['Pupil', 'Reacts', 'normal'], ['Globe', 'No rupture signs', 'normal']],
    junior: ['Why does sickle cell trait matter here?', [
      ['Red cells can sickle in the eye’s fluid, clogging the drain and raising eye pressure', 'Right.', true],
      ['It doesn’t matter', 'It does.'],
      ['It causes the bleeding', 'Trauma did; trait worsens the course.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Traumatic hyphema with elevated intraocular pressure in a patient with sickle cell trait: higher risk of optic nerve damage at lower pressures', 'Correct.', true],
      ['Ruptured globe', 'No signs; shield until excluded.'],
      ['Subconjunctival hemorrhage', 'Blood is inside the eye.'],
    ]],
  },
  model: {
    junior: {
      layers: [['hit', 'The ball hit the eye hard', 'Blunt force.'], ['bleed', 'A small vessel in the iris bled', 'Into the front chamber.'], ['drain', 'Blood clogs the eye’s fluid drain', 'Pressure rises.'], ['sickle', 'Sickled cells clog it more', 'Trait matters.']],
      clues: [['ball', 'Lacrosse ball', 'hit', 'Force.'], ['layer', 'Layer of blood', 'bleed', 'Hyphema.'], ['pressure', 'Eye pressure 32', 'drain', 'Clogged.'], ['trait', 'Sickle cell trait', 'sickle', 'Risk.'], ['nausea', 'Nausea', 'drain', 'High pressure.']],
      wrap: 'The ball hit Ebenezer’s eye hard, and a small iris vessel bled into the front chamber. The blood, plus sickled cells from his trait, clogs the eye’s drain and raises pressure.',
    },
    senior: {
      layers: [['iris', 'Iris or ciliary body vessel tear', 'Hyphema.'], ['iop', 'Trabecular meshwork obstruction', 'Raised IOP.'], ['sct', 'Sickling in low-oxygen aqueous', 'Even trait carriers.'], ['rebleed', 'Rebleeding risk days 2 to 5', 'Clot retraction.']],
      clues: [['layerl', '2 mm hyphema', 'iris', 'Grade.'], ['iopl', 'IOP 32', 'iop', 'High.'], ['traitl', 'HbAS', 'sct', 'Lower IOP thresholds for intervention.'], ['nsaid', 'Took ibuprofen', 'rebleed', 'Raise rebleed risk.'], ['globe', 'Intact globe', 'iris', 'No rupture.']],
      wrap: 'Your model predicts clearing over days with rest, head elevation, eye shield, cycloplegic and steroid drops and pressure control (avoiding carbonic anhydrase inhibitors that promote sickling); surgery if pressure stays high.',
    },
  },
  ddx: {
    junior: { options: [
      ['hyphema', 'Blood in the front of the eye (hyphema)', 'leading', 'Layer of blood after a hit.'],
      ['rupture', 'Torn eye wall', 'cantmiss', 'Must be excluded.'],
      ['bruise', 'Just a black eye', 'unlikely', 'Blood is inside the eye.'],
    ] },
    senior: { options: [
      ['th', 'Traumatic hyphema with high IOP', 'leading', 'Classic.'],
      ['ogi', 'Open globe injury', 'cantmiss', 'Shield, CT.'],
      ['retinal', 'Retinal detachment or commotio', 'possible', 'Dilated exam later.'],
      ['orbital', 'Orbital fracture', 'possible', 'Restricted movements.'],
    ] },
  },
  labs: { r: [
    ['Intraocular pressure', '32', 'mmHg', '10–21', 'high'],
    ['Sickle solubility (known)', 'Sickle cell trait', '', '—', 'note'],
    ['CT orbits', 'No fracture, globe intact', '', '—', 'normal'],
  ] },
  decision: {
    junior: ['What helps Ebenezer’s eye heal?', [
      ['Rest with head raised, an eye shield, eye drops, no ibuprofen, and goggles for lacrosse from now on', 'Exactly.', true],
      ['Rub the eye', 'Can cause rebleeding.'],
      ['Play tomorrow', 'Needs rest and checks.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Shield, head elevation 30 degrees, limited activity, topical steroid and cycloplegic, pressure-lowering with beta-blocker or alpha-agonist (avoid oral or topical carbonic anhydrase inhibitors and osmotic agents in sickle trait), stop NSAIDs, daily IOP checks, surgical washout if IOP remains high', 'Correct.', true],
      ['Acetazolamide', 'Promotes sickling in trait.'],
      ['Discharge without follow-up', 'Needs daily checks.'],
    ]],
    wrap: 'Ebenezer’s pressure normalizes with drops and the blood clears in 5 days. He now wears lacrosse goggles.',
  },
  debrief: {
    science: 'A hit to the eye can tear small vessels in the iris, filling the front chamber with blood. Blood can block the eye’s drainage, raising pressure. In sickle cell trait, red cells sickle in the eye’s low-oxygen fluid and block drainage more.',
    pearl: 'Hyphema in a child with sickle cell disease or trait: lower threshold for treatment of eye pressure, and avoid carbonic anhydrase inhibitors.',
    uncertainty: 'Best activity restrictions after hyphema vary among experts.',
    human: 'Ebenezer didn’t like goggles. His coach made them mandatory for the team.',
    closing: 'Sickle cell trait isn’t always silent.',
  },
  founder: 'Teaching point: eye fluid dynamics, sickle cell trait implications. Pairs with Kendrick (aplastic crisis) and Desmond (osteomyelitis).',
});
