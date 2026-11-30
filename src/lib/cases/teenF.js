import { makeCase } from './kit';

// Reproductive health cases. Adolescent care is confidential and nonjudgmental. Values are illustrative teaching values.

const RH = 'Reproductive Health';

export const CHLAMYDIA = makeCase({
  code: 'CASE-343', slug: 'chlamydia', room: 'reproductive-health-clinic', seniorOnly: true,
  title: 'Lower Belly Pain and a Confidential Visit', summary: 'Seventeen-year-old Jordyn has lower belly pain and unusual discharge. She asks to speak with the doctor alone. Her cervix is tender when examined.',
  specialty: 'Adolescent Medicine and Gynecology', system: RH, minutes: [15, 20],
  patient: { name: 'Jordyn Pierce', age: 17, concern: 'Lower belly pain and discharge', interests: ['Track', 'Nursing school plans'] },
  art: 'a 17-year-old Black teenage girl sitting in a private adolescent clinic room talking with a female doctor, a confidentiality poster on the wall, a urine sample cup and test kit on the counter',
  opening: {
    scene: 'Jordyn has had dull lower belly pain and changed discharge for a week. She asks her mother to step out. She shares that she’s sexually active with a new partner and they haven’t always used condoms.',
    dialogue: 'Is this going to be private?',
    narrator: 'Confidential care keeps teens coming back. Many sexually transmitted infections cause few symptoms but real damage.',
    narratorRole: 'Adolescent medicine physician',
    speaker: 'Jordyn',
  },
  history: {
    min: 3, speaker: 'Jordyn (privately)',
    q: [
      ['How long has the pain lasted?', 'About a week.', 'Subacute.'],
      ['Any fever or vomiting?', 'Low fever yesterday.', 'Pelvic inflammatory disease features.'],
      ['When was your last period?', 'Two weeks ago, normal.', 'Pregnancy test still required.'],
      ['Condom use?', 'Not every time.', 'Prevention counseling.'],
      ['Any pain with urination?', 'A little.', 'Urethritis.'],
    ],
  },
  exam: {
    text: 'The physician examines Jordyn with a chaperone.',
    f: [['Temperature', '38.1 °C', 'high'], ['Lower abdomen', 'Tender both sides', 'abnormal'], ['Cervix', 'Inflamed with discharge; tender with movement', 'abnormal'], ['Adnexa', 'Tender, no mass', 'abnormal'], ['Right upper abdomen', 'Not tender', 'normal']],
    junior: ['Why is confidential care important for teens?', [
      ['Teens are more likely to get tested and treated when they trust their privacy is protected', 'Right.', true],
      ['It isn’t important', 'It is.'],
      ['So parents never find out anything', 'Safety exceptions exist.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Pelvic inflammatory disease, likely from chlamydia and/or gonorrhea (cervical motion tenderness, adnexal tenderness, fever)', 'Correct.', true],
      ['Appendicitis', 'Bilateral tenderness and cervical findings.'],
      ['Ectopic pregnancy', 'Must exclude with pregnancy test.'],
    ]],
  },
  model: {
    junior: {
      layers: [['germ', 'A germ spreads through sexual contact', 'Chlamydia.'], ['cervix', 'It infects the cervix', 'Often silent.'], ['climb', 'It can climb up to the tubes', 'PID.'], ['scar', 'Infection can scar the tubes', 'Future fertility.']],
      clues: [['discharge', 'Discharge', 'cervix', 'Infection.'], ['pain', 'Belly pain', 'climb', 'Spread.'], ['fever', 'Fever', 'climb', 'Inflammation.'], ['tender', 'Tender cervix', 'climb', 'PID sign.'], ['naat', 'Positive test', 'germ', 'Confirms.']],
      wrap: 'A germ passed through sexual contact infected Jordyn’s cervix and climbed up to her fallopian tubes, causing pain and fever. Treating it quickly helps prevent scarring.',
    },
    senior: {
      layers: [['ct', 'Chlamydia trachomatis', 'Intracellular bacterium.'], ['ascend', 'Ascending infection', 'Endometritis, salpingitis.'], ['seq', 'Sequelae', 'Infertility, ectopic, chronic pain.'], ['ept', 'Expedited partner therapy', 'Prevents reinfection.']],
      clues: [['cmt', 'Cervical motion tenderness', 'ascend', 'PID criterion.'], ['naat', 'NAAT positive for chlamydia', 'ct', 'Diagnosis.'], ['hcg', 'Negative pregnancy test', 'ascend', 'Excludes ectopic.'], ['partner', 'New partner', 'ept', 'Treat partner.'], ['retest', 'Retest in 3 months', 'seq', 'Reinfection common.']],
      wrap: 'Your model predicts cure with ceftriaxone, doxycycline and metronidazole for PID, partner treatment, abstinence until both are treated, retesting in 3 months and HIV/syphilis testing.',
    },
  },
  ddx: {
    junior: { options: [
      ['pid', 'Infection that spread up from the cervix', 'leading', 'Pain, fever, tender cervix.'],
      ['app', 'Appendicitis', 'possible', 'Usually one side.'],
      ['preg', 'Pregnancy problem', 'cantmiss', 'Test needed.'],
    ] },
    senior: { options: [
      ['pid', 'PID (chlamydia/gonorrhea)', 'leading', 'Classic.'],
      ['ectopic', 'Ectopic pregnancy', 'cantmiss', 'hCG.'],
      ['app', 'Appendicitis', 'possible', 'Exam.'],
      ['torsion', 'Ovarian torsion', 'cantmiss', 'Sudden severe pain.'],
      ['toa', 'Tubo-ovarian abscess', 'possible', 'Ultrasound if severe.'],
    ] },
  },
  labs: { r: [
    ['Urine pregnancy test', 'Negative', '', 'negative', 'normal'],
    ['Chlamydia NAAT', 'Positive', '', 'negative', 'abnormal'],
    ['Gonorrhea NAAT', 'Negative', '', 'negative', 'normal'],
    ['HIV and syphilis', 'Negative', '', 'negative', 'normal'],
    ['Pelvic ultrasound', 'No abscess', '', '—', 'normal'],
  ] },
  decision: {
    junior: ['What helps Jordyn?', [
      ['Antibiotics, treating her partner too, and talking about protection, all kept private', 'Exactly.', true],
      ['Wait and see', 'Infection can scar the tubes.'],
      ['Treat only Jordyn', 'Reinfection risk.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Outpatient PID regimen (ceftriaxone IM, doxycycline and metronidazole for 14 days), recheck in 72 hours, expedited partner therapy, abstain until treated, test for HIV/syphilis, retest in 3 months, counsel on condoms and contraception, confidential follow-up', 'Correct.', true],
      ['Single-dose azithromycin only', 'Inadequate for PID.'],
      ['Notify parents without consent', 'Confidentiality for STI care in most places.'],
    ]],
    wrap: 'Jordyn feels better in two days. Her partner gets treated too. She schedules a follow-up and leaves with condoms and a contraception plan.',
  },
  debrief: {
    science: 'Chlamydia lives inside cells of the cervix. It often causes no symptoms but can climb into the uterus and tubes, causing inflammation and scarring.',
    pearl: 'Sexually active teen with pelvic pain plus cervical motion tenderness: treat for PID. Always check pregnancy. Treat partners.',
    uncertainty: 'Who will develop long-term fertility problems is hard to predict.',
    human: 'Jordyn was nervous about privacy. Her trust in the clinic made her more likely to come back.',
    closing: 'Confidential, nonjudgmental care protects health.',
  },
  founder: 'Teaching point: infection and public health (Senior Unit 6). Confidentiality laws vary by state; teachers should note local rules.',
});

export const SYPHILIS = makeCase({
  code: 'CASE-344', slug: 'syphilis', room: 'reproductive-health-clinic', seniorOnly: true,
  title: 'A Rash on the Palms', summary: 'Seventeen-year-old Marcel has a non-itchy rash on his palms and soles, swollen glands and patchy hair loss. A few weeks ago, he had a painless sore that went away.',
  specialty: 'Adolescent Medicine and Infectious Diseases', system: RH, minutes: [15, 20],
  patient: { name: 'Marcel Dubois', age: 17, concern: 'Rash on palms and soles', interests: ['Basketball', 'Fashion'] },
  art: 'a 17-year-old Haitian American teenage boy in a clinic showing his palms with faint reddish-brown spots, a doctor looking closely, a confidential testing sign on the wall',
  opening: {
    scene: 'Marcel has had a rash for two weeks. It’s on his chest, palms and soles and doesn’t itch. He has patchy hair loss and swollen neck glands. A month ago he had a painless sore that healed on its own.',
    dialogue: 'The sore didn’t hurt, so I ignored it.',
    narrator: 'Syphilis is called “the great imitator.” The rash on the palms and soles is a major clue.',
    narratorRole: 'Infectious diseases physician',
    speaker: 'Marcel',
  },
  history: {
    min: 3, speaker: 'Marcel (privately)',
    q: [
      ['Where was the painless sore?', 'On my genitals.', 'Primary chancre.'],
      ['When?', 'About 6 weeks ago.', 'Secondary stage timing.'],
      ['Are you sexually active?', 'Yes, with male partners.', 'Risk and testing.'],
      ['Any vision or hearing changes or headaches?', 'No.', 'Neuro/ocular syphilis screen.'],
      ['Any allergies to penicillin?', 'No.', 'Treatment.'],
    ],
  },
  exam: {
    text: 'The physician examines Marcel.',
    f: [['Rash', 'Reddish-brown flat spots on palms, soles and trunk', 'abnormal'], ['Lymph nodes', 'Enlarged, painless', 'abnormal'], ['Scalp', 'Patchy “moth-eaten” hair loss', 'abnormal'], ['Eyes', 'Normal', 'normal'], ['Neurologic exam', 'Normal', 'normal']],
    junior: ['Why is a rash on the palms and soles an important clue?', [
      ['Few illnesses cause rash there, so it narrows the list', 'Right.', true],
      ['All rashes start there', 'No.'],
      ['It means an allergy', 'Not usually.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Secondary syphilis: palm and sole rash, lymphadenopathy, alopecia after a painless chancre', 'Correct.', true],
      ['Pityriasis rosea', 'Spares palms and soles typically.'],
      ['Drug rash', 'No new drugs.'],
    ]],
  },
  model: {
    junior: {
      layers: [['sore', 'A painless sore appears where the germ entered', 'First stage.'], ['spread', 'The germ spreads through the blood', 'Second stage.'], ['rash', 'Rash, swollen glands, hair loss', 'Whole body.'], ['hide', 'Without treatment it hides and can damage organs later', 'Latent stage.']],
      clues: [['chancre', 'Painless sore', 'sore', 'Primary.'], ['palms', 'Palm and sole rash', 'rash', 'Secondary.'], ['nodes', 'Swollen glands', 'spread', 'Systemic.'], ['hair', 'Hair loss', 'rash', 'Secondary.'], ['healed', 'Sore healed alone', 'hide', 'Doesn’t mean cured.']],
      wrap: 'Marcel’s painless sore was where the germ entered. It healed, but the germ spread through his blood, causing a rash on his palms and soles, swollen glands and hair loss.',
    },
    senior: {
      layers: [['tp', 'Treponema pallidum', 'Spirochete.'], ['stages', 'Primary, secondary, latent, tertiary', 'Stages.'], ['tests', 'Nontreponemal and treponemal tests', 'RPR and TP-PA.'], ['pcn', 'Benzathine penicillin G', 'Cure.']],
      clues: [['rpr', 'RPR 1:64', 'tests', 'Active, high titer.'], ['tppa', 'Treponemal test positive', 'tests', 'Confirms.'], ['rash', 'Palm and sole rash', 'stages', 'Secondary.'], ['neuro', 'Normal neuro and eye exam', 'stages', 'No LP needed.'], ['hiv', 'HIV test', 'tp', 'Co-test.']],
      wrap: 'Your model predicts cure with one intramuscular dose of benzathine penicillin G, a possible Jarisch-Herxheimer reaction, RPR monitoring at 6 and 12 months, partner notification, HIV testing and PrEP discussion.',
    },
  },
  ddx: {
    junior: { options: [
      ['syph', 'Syphilis', 'leading', 'Painless sore, then palm rash.'],
      ['allergy', 'Allergic rash', 'unlikely', 'Doesn’t itch, no new things.'],
      ['virus', 'Virus rash', 'possible', 'Usually doesn’t hit palms.'],
    ] },
    senior: { options: [
      ['ss', 'Secondary syphilis', 'leading', 'Classic.'],
      ['hiv', 'Acute HIV', 'cantmiss', 'Co-infection; test.'],
      ['pr', 'Pityriasis rosea', 'possible', 'Spares palms.'],
      ['rmsf', 'Rocky Mountain spotted fever', 'unlikely', 'Acutely ill, tick exposure.'],
      ['hfm', 'Hand-foot-mouth', 'unlikely', 'Age and course.'],
    ] },
  },
  labs: { r: [
    ['RPR', '1:64', 'titer', 'nonreactive', 'abnormal'],
    ['Treponemal antibody', 'Positive', '', 'negative', 'abnormal'],
    ['HIV antigen/antibody', 'Negative', '', 'negative', 'normal'],
    ['Chlamydia/gonorrhea NAAT (all sites)', 'Negative', '', 'negative', 'normal'],
  ] },
  decision: {
    junior: ['What helps Marcel?', [
      ['A penicillin shot cures it; his partners get tested, and he learns how to stay protected', 'Exactly.', true],
      ['Rash cream only', 'Doesn’t treat the infection.'],
      ['Wait for it to go away', 'It will hide and come back.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Benzathine penicillin G 2.4 million units IM once, warn about Jarisch-Herxheimer reaction, RPR at 6 and 12 months, partner notification through health department, HIV and STI testing, discuss PrEP and condoms, report to public health', 'Correct.', true],
      ['Oral amoxicillin for 7 days', 'Not standard.'],
      ['Lumbar puncture for all', 'Only with neuro or eye symptoms.'],
    ]],
    wrap: 'Marcel gets one shot and has a mild fever that night. His rash fades over weeks. His RPR falls on follow-up, and he starts PrEP.',
  },
  debrief: {
    science: 'Syphilis is caused by a corkscrew-shaped bacterium. It starts as a painless sore, then spreads through the blood. Without treatment, it can hide for years and damage the brain, heart and eyes.',
    pearl: 'Rash on palms and soles plus a history of a painless genital sore: secondary syphilis. One penicillin shot cures early syphilis.',
    uncertainty: 'Penicillin supply shortages have complicated treatment at times.',
    human: 'Marcel worried about judgment. A nonjudgmental clinic made him comfortable coming back.',
    closing: 'A painless sore still matters.',
  },
  founder: 'Teaching point: public health and partner notification (Senior Unit 6). Pairs with congenital syphilis newborn case.',
});

export const HSV_GENITAL = makeCase({
  code: 'CASE-345', slug: 'hsv-genital', room: 'reproductive-health-clinic', seniorOnly: true,
  title: 'Painful Blisters', summary: 'Eighteen-year-old Alondra has painful blisters and burning with urination. She also has a fever and body aches. It’s her first time having anything like this.',
  specialty: 'Adolescent Medicine and Gynecology', system: RH, minutes: [15, 20],
  patient: { name: 'Alondra Cervantes', age: 18, concern: 'Painful genital blisters', interests: ['Photography', 'College biology'] },
  art: 'an 18-year-old Mexican American young woman sitting in an adolescent clinic room looking worried, a nurse practitioner holding a swab kit and a simple diagram of a nerve showing a virus resting in a ganglion',
  opening: {
    scene: 'Alondra has had painful clustered blisters and sores for three days. Peeing burns. She has a fever, headache and body aches. She has a new partner.',
    dialogue: 'Does this mean I’ll have it forever?',
    narrator: 'Herpes viruses hide in nerves. The first outbreak is usually the worst, and treatment helps.',
    narratorRole: 'Adolescent medicine physician',
    speaker: 'Alondra',
  },
  history: {
    min: 3, speaker: 'Alondra (privately)',
    q: [
      ['When did it start?', 'Three days ago.', 'Treatment window.'],
      ['Ever had cold sores or this before?', 'No.', 'Primary infection.'],
      ['Can you urinate?', 'It burns a lot, but yes.', 'Urinary retention risk.'],
      ['Any neck stiffness or severe headache?', 'Mild headache only.', 'Aseptic meningitis screen.'],
      ['Partner symptoms?', 'Not that I know.', 'Asymptomatic shedding is common.'],
    ],
  },
  exam: {
    text: 'The clinician examines Alondra with a chaperone.',
    f: [['Genital skin', 'Clusters of small vesicles and shallow painful ulcers', 'abnormal'], ['Inguinal nodes', 'Tender, enlarged both sides', 'abnormal'], ['Temperature', '38.3 °C', 'high'], ['Neck', 'Supple', 'normal'], ['Bladder', 'Not distended', 'normal']],
    junior: ['Where does the herpes virus hide between outbreaks?', [
      ['Inside nerve cells', 'Right.', true],
      ['In the blood', 'No.'],
      ['It leaves the body', 'It stays.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Primary genital herpes (HSV-2 or HSV-1) with systemic symptoms and dysuria', 'Correct.', true],
      ['Syphilis chancre', 'Painless, single.'],
      ['Chancroid', 'Rare; deep, purulent ulcers.'],
    ]],
  },
  model: {
    junior: {
      layers: [['enter', 'The virus enters skin', 'Contact.'], ['blisters', 'It makes painful blisters', 'Outbreak.'], ['nerve', 'It travels up the nerve to hide', 'Latency.'], ['wake', 'It can wake up later, usually milder', 'Recurrences.']],
      clues: [['vesicles', 'Clustered blisters', 'blisters', 'Typical.'], ['fever', 'Fever and aches', 'enter', 'First infection.'], ['burn', 'Burning pee', 'blisters', 'Sores.'], ['nodes', 'Swollen glands', 'enter', 'Immune response.'], ['forever', 'Stays in body', 'nerve', 'Latency.']],
      wrap: 'The herpes virus entered Alondra’s skin and made painful blisters. It travels up nerves to hide, and may wake up later, usually with milder outbreaks.',
    },
    senior: {
      layers: [['hsv', 'HSV-1 or HSV-2', 'Both cause genital infection.'], ['latency', 'Latency in sacral ganglia', 'Reactivation.'], ['shed', 'Asymptomatic shedding', 'Transmission without symptoms.'], ['rx', 'Antivirals', 'Shorten course; suppression reduces transmission.']],
      clues: [['pcr', 'PCR positive HSV-2', 'hsv', 'Diagnosis.'], ['prim', 'First episode, systemic', 'hsv', 'Primary.'], ['ganglia', 'Recurrence', 'latency', 'Expected.'], ['partner', 'Partner without symptoms', 'shed', 'Explains.'], ['valacyclovir', 'Valacyclovir', 'rx', 'Treat.']],
      wrap: 'Your model predicts healing over 1 to 2 weeks with antivirals, possible milder recurrences, and the option of daily suppression to reduce outbreaks and transmission.',
    },
  },
  ddx: {
    junior: { options: [
      ['hsv', 'Herpes', 'leading', 'Painful blisters, fever.'],
      ['syph', 'Syphilis', 'possible', 'Usually painless.'],
      ['uti', 'Urinary infection', 'possible', 'Burning, but blisters point elsewhere.'],
    ] },
    senior: { options: [
      ['hsv', 'Primary genital HSV', 'leading', 'Classic.'],
      ['syph', 'Primary syphilis', 'possible', 'Test all ulcers.'],
      ['chancroid', 'Chancroid', 'unlikely', 'Rare.'],
      ['behcet', 'Behçet disease', 'unlikely', 'Recurrent oral ulcers.'],
      ['lipschutz', 'Lipschütz ulcer', 'possible', 'Non-STI ulcers in teens.'],
    ] },
  },
  labs: { r: [
    ['HSV PCR (lesion swab)', 'Positive, HSV-2', '', 'negative', 'abnormal'],
    ['Syphilis serology', 'Negative', '', 'negative', 'normal'],
    ['HIV', 'Negative', '', 'negative', 'normal'],
    ['Chlamydia/gonorrhea NAAT', 'Negative', '', 'negative', 'normal'],
  ] },
  decision: {
    junior: ['What helps Alondra?', [
      ['Antiviral medicine, pain relief, honest education, and support that people with herpes live full lives', 'Exactly.', true],
      ['Antibiotics', 'It’s a virus.'],
      ['Nothing can help', 'Antivirals help.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Valacyclovir 7 to 10 days, analgesia and sitz baths, check for urinary retention, test for other STIs, counsel on recurrence, asymptomatic shedding, condoms and suppressive therapy, partner disclosure support, address stigma', 'Correct.', true],
      ['Wait until it heals', 'Antivirals shorten first episodes.'],
      ['IV acyclovir for all', 'Only for severe or complicated disease.'],
    ]],
    wrap: 'Alondra’s sores heal in 10 days. She learns about suppressive therapy and that many people have HSV. She feels less alone.',
  },
  debrief: {
    science: 'Herpes simplex virus infects skin cells, then travels up nerves to rest in nerve clusters. It can reactivate later, causing outbreaks or silent shedding.',
    pearl: 'Painful grouped vesicles and ulcers with fever: primary HSV. Antivirals shorten it. Suppression lowers recurrences and transmission.',
    uncertainty: 'Vaccines for HSV are still in development.',
    human: 'Alondra feared shame. Accurate information and empathy eased that.',
    closing: 'Common, manageable and nothing to be ashamed of.',
  },
  founder: 'Teaching point: viral latency (Senior Unit 1). Pairs with neonatal HSV and shingles cases for a latency conference.',
});

export const VAGINITIS = makeCase({
  code: 'CASE-346', slug: 'vaginitis', room: 'reproductive-health-clinic', seniorOnly: true,
  title: 'A Fishy Odor', summary: 'Sixteen-year-old Yaritza has thin discharge with a fishy smell and mild itching. She wonders if she has an infection from a partner. The microscope will help sort it out.',
  specialty: 'Adolescent Gynecology', system: RH, minutes: [10, 15],
  patient: { name: 'Yaritza Delgado', age: 16, concern: 'Discharge and odor', interests: ['Debate team', 'Salsa dancing'] },
  art: 'a 16-year-old Puerto Rican teenage girl in an adolescent clinic, a clinician looking through a microscope, a simple chart comparing three types of vaginal infections on the wall',
  opening: {
    scene: 'Yaritza has had thin grayish discharge with a fishy odor for a week, worse after her period. She has mild itching. She’s been using scented washes to cover the smell.',
    dialogue: 'I keep washing, but it’s worse.',
    narrator: 'The vagina has its own healthy bacteria. Upsetting their balance causes several common problems.',
    narratorRole: 'Adolescent gynecologist',
    speaker: 'Yaritza',
  },
  history: {
    min: 3, speaker: 'Yaritza (privately)',
    q: [
      ['What is the discharge like?', 'Thin, gray, fishy smell.', 'BV pattern.'],
      ['Itching or burning?', 'Mild itching.', 'Candida or trich more itchy.'],
      ['Douching or scented products?', 'Yes, scented wash.', 'Risk factor.'],
      ['Sexually active?', 'Yes, one partner.', 'Trichomonas testing.'],
      ['Any pelvic pain or fever?', 'No.', 'No PID signs.'],
    ],
  },
  exam: {
    text: 'The clinician examines Yaritza with a chaperone.',
    f: [['Discharge', 'Thin, gray, homogeneous', 'abnormal'], ['Vaginal pH', '5.2', 'high'], ['Whiff test', 'Positive (fishy odor with KOH)', 'abnormal'], ['Microscopy', 'Clue cells; no trichomonads; no yeast', 'abnormal'], ['Cervix', 'Normal', 'normal']],
    junior: ['What normally keeps the vagina healthy?', [
      ['Good bacteria that keep it slightly acidic', 'Right.', true],
      ['Scented soap', 'Disrupts it.'],
      ['Nothing; it’s sterile', 'It has healthy bacteria.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Bacterial vaginosis (Amsel criteria: thin discharge, pH over 4.5, positive whiff, clue cells); test for trichomonas', 'Correct.', true],
      ['Candida vaginitis', 'Thick white discharge, normal pH.'],
      ['Trichomoniasis', 'Motile trichomonads, frothy discharge; test by NAAT.'],
    ]],
  },
  model: {
    junior: {
      layers: [['lacto', 'Good bacteria (lactobacilli) keep things acidic', 'Healthy balance.'], ['upset', 'Washing and other changes upset the balance', 'Fewer good bacteria.'], ['overgrow', 'Other bacteria overgrow', 'Odor.'], ['fix', 'Medicine and stopping scented washes restore balance', 'Treatment.']],
      clues: [['fishy', 'Fishy smell', 'overgrow', 'Amines.'], ['ph', 'High pH', 'upset', 'Less acid.'], ['wash', 'Scented wash', 'upset', 'Cause.'], ['clue', 'Clue cells', 'overgrow', 'Bacteria on cells.'], ['thin', 'Thin gray discharge', 'overgrow', 'Typical.']],
      wrap: 'Good bacteria normally keep Yaritza’s vagina acidic. Scented washes upset the balance, letting other bacteria overgrow and cause a fishy odor. Medicine and gentle care restore balance.',
    },
    senior: {
      layers: [['micro', 'Vaginal microbiome', 'Lactobacillus dominance.'], ['bv', 'Anaerobic overgrowth', 'Gardnerella, others.'], ['compare', 'Compare BV, candida, trich', 'pH, microscopy.'], ['tx', 'Metronidazole', 'Treat; partner not routinely.']],
      clues: [['ph52', 'pH 5.2', 'bv', 'Raised.'], ['clue', 'Clue cells', 'bv', 'Diagnostic.'], ['notrich', 'Trich NAAT negative', 'compare', 'Excluded.'], ['douche', 'Scented wash', 'micro', 'Disrupts.'], ['metro', 'Metronidazole', 'tx', 'First line.']],
      wrap: 'Your model predicts cure with metronidazole, recurrence in some, and lower risk by avoiding douching and scented products.',
    },
  },
  ddx: {
    junior: { options: [
      ['bv', 'Bacteria out of balance (BV)', 'leading', 'Fishy smell, thin discharge.'],
      ['yeast', 'Yeast infection', 'possible', 'Usually thick and itchy.'],
      ['sti', 'Infection from a partner', 'possible', 'Test for it.'],
    ] },
    senior: { options: [
      ['bv', 'Bacterial vaginosis', 'leading', 'Amsel criteria.'],
      ['tv', 'Trichomoniasis', 'possible', 'NAAT.'],
      ['cand', 'Vulvovaginal candidiasis', 'possible', 'Microscopy.'],
      ['cerv', 'Cervicitis', 'possible', 'NAAT.'],
      ['fb', 'Retained foreign body', 'unlikely', 'Exam.'],
    ] },
  },
  labs: { r: [
    ['Vaginal pH', '5.2', '', '≤4.5', 'high'],
    ['Trichomonas NAAT', 'Negative', '', 'negative', 'normal'],
    ['Chlamydia/gonorrhea NAAT', 'Negative', '', 'negative', 'normal'],
  ] },
  decision: {
    junior: ['What helps Yaritza?', [
      ['A short course of medicine and stopping scented washes', 'Exactly.', true],
      ['Wash more often', 'Makes it worse.'],
      ['Treat her partner', 'Not needed for BV.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Metronidazole oral 7 days (or vaginal gel), avoid alcohol while on it, stop douching and scented products, STI testing, routine partner treatment not needed, return if recurrent', 'Correct.', true],
      ['Fluconazole', 'For yeast.'],
      ['Ceftriaxone', 'For gonorrhea.'],
    ]],
    wrap: 'Yaritza finishes her medicine and switches to plain water. Her symptoms resolve.',
  },
  debrief: {
    science: 'Healthy vaginal bacteria make lactic acid, keeping the environment acidic. When they decrease, other bacteria overgrow, releasing amines that cause odor.',
    pearl: 'Thin gray discharge, fishy odor, pH over 4.5 and clue cells: BV. Treat with metronidazole. Avoid douching.',
    uncertainty: 'Why BV recurs so often is still being studied.',
    human: 'Yaritza thought she wasn’t clean enough. Learning that over-washing was part of the problem surprised her.',
    closing: 'Balance, not scrubbing, keeps the microbiome healthy.',
  },
  founder: 'Teaching point: microbiome and pH (Junior Unit 5, Senior Unit 7 chemistry). Pairs with the gut microbiome cases.',
});

export const GDM = makeCase({
  code: 'CASE-347', slug: 'gdm', room: 'reproductive-health-clinic', seniorOnly: true,
  title: 'Sugar in Pregnancy', summary: 'Eighteen-year-old Yesenia is 26 weeks pregnant. Her glucose screening test came back high. She wonders how sugar in her blood could affect her baby.',
  specialty: 'Adolescent Medicine and Maternal-Fetal Medicine', system: RH, minutes: [15, 20],
  patient: { name: 'Yesenia Morales Ruiz', age: 18, concern: 'High glucose in pregnancy', interests: ['Cooking', 'Planning a nursery'] },
  art: 'an 18-year-old pregnant Latina young woman in a prenatal clinic holding a glucose meter, a dietitian and nurse showing her a colorful plate model, an ultrasound image on the wall',
  opening: {
    scene: 'Yesenia is 26 weeks pregnant with her first baby. Her one-hour glucose screening was high, and her follow-up three-hour test confirmed gestational diabetes. Her mother has type 2 diabetes.',
    dialogue: 'Will the baby be okay?',
    narrator: 'The placenta makes hormones that resist insulin. Some mothers can’t keep up, and blood sugar crosses to the baby.',
    narratorRole: 'Maternal-fetal medicine physician',
    speaker: 'Yesenia',
  },
  history: {
    min: 3, speaker: 'Yesenia',
    q: [
      ['How far along are you?', '26 weeks.', 'Typical screening time.'],
      ['Family history of diabetes?', 'My mom has type 2.', 'Risk factor.'],
      ['Any symptoms like thirst or frequent urination?', 'A little, but I thought it was pregnancy.', 'Often silent.'],
      ['Who supports you?', 'My mom and my boyfriend.', 'Support for care.'],
      ['Are you in school or working?', 'Finishing high school.', 'Plan around schedule.'],
    ],
  },
  exam: {
    text: 'The physician examines Yesenia.',
    f: [['Blood pressure', '118/72', 'normal'], ['Fundal height', 'Measures 28 weeks', 'note'], ['Fetal heart rate', '145', 'normal'], ['Urine', 'Trace glucose, no protein', 'note'], ['Ultrasound', 'Baby measuring slightly large', 'note']],
    junior: ['Why can a mother’s high blood sugar make a baby grow bigger?', [
      ['Extra sugar crosses to the baby, who makes extra insulin, which acts like a growth signal', 'Right.', true],
      ['The baby eats more food', 'Not directly.'],
      ['It doesn’t affect the baby', 'It does.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Gestational diabetes with mild fetal overgrowth; placental hormones increase insulin resistance beyond maternal beta-cell capacity', 'Correct.', true],
      ['Pre-existing type 2 diabetes', 'Possible; check A1c and postpartum testing.'],
      ['Normal pregnancy glucose', 'Diagnostic test was abnormal.'],
    ]],
  },
  model: {
    junior: {
      layers: [['placenta', 'The placenta makes hormones that block insulin', 'Insulin resistance.'], ['keep', 'Her pancreas can’t keep up', 'High sugar.'], ['cross', 'Sugar crosses to the baby', 'Not insulin.'], ['grow', 'The baby makes extra insulin and grows big', 'Macrosomia.']],
      clues: [['test', 'High glucose test', 'keep', 'Diagnosis.'], ['mom', 'Mother has diabetes', 'keep', 'Risk.'], ['big', 'Baby measuring large', 'grow', 'Effect.'], ['week', 'Week 26', 'placenta', 'Hormones peak.'], ['urine', 'Sugar in urine', 'keep', 'High blood sugar.']],
      wrap: 'Yesenia’s placenta makes hormones that block insulin. Her pancreas can’t keep up, so sugar rises and crosses to the baby, who makes extra insulin and grows larger.',
    },
    senior: {
      layers: [['hpl', 'Human placental lactogen and other hormones', 'Insulin resistance.'], ['pedersen', 'Fetal hyperinsulinemia', 'Pedersen hypothesis.'], ['risks', 'Risks', 'Macrosomia, shoulder dystocia, neonatal hypoglycemia, preeclampsia.'], ['manage', 'Management', 'Nutrition, activity, glucose monitoring, insulin or metformin if needed.']],
      clues: [['ogtt', 'Abnormal 3-hour test', 'hpl', 'Diagnosis.'], ['lga', 'Large for dates', 'pedersen', 'Effect.'], ['bp', 'Normal BP', 'risks', 'Monitor for preeclampsia.'], ['smbg', 'Fasting and post-meal targets', 'manage', 'Monitoring.'], ['future', 'Mother’s future type 2 risk', 'risks', 'Postpartum test.']],
      wrap: 'Your model predicts good outcomes with nutrition therapy, activity and glucose monitoring (insulin if targets aren’t met), newborn glucose checks, and a postpartum glucose test plus long-term diabetes screening.',
    },
  },
  ddx: {
    junior: { options: [
      ['gdm', 'Pregnancy diabetes', 'leading', 'High test in mid-pregnancy.'],
      ['t2', 'Diabetes from before pregnancy', 'possible', 'Check.'],
      ['normal', 'Normal pregnancy', 'unlikely', 'Test was high.'],
    ] },
    senior: { options: [
      ['gdm', 'Gestational diabetes', 'leading', 'Classic.'],
      ['t2dm', 'Undiagnosed type 2', 'possible', 'A1c.'],
      ['mody', 'MODY', 'possible', 'Strong family history; rare.'],
      ['t1', 'Type 1 diabetes', 'unlikely', 'No ketosis.'],
    ] },
  },
  labs: { r: [
    ['3-hour glucose tolerance test', 'Two values above threshold', '', '—', 'abnormal'],
    ['HbA1c', '5.6', '%', '<5.7', 'normal'],
    ['Urine protein', 'Negative', '', 'negative', 'normal'],
  ] },
  decision: {
    junior: ['What helps Yesenia and her baby?', [
      ['Checking her sugar, balanced meals, walking after meals, and medicine if needed; the baby’s sugar is checked after birth', 'Exactly.', true],
      ['Stop eating carbs completely', 'Not healthy; balanced meals.'],
      ['Nothing; it goes away', 'Needs management now.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Medical nutrition therapy with a dietitian, regular activity, home glucose monitoring, insulin (or metformin) if targets not met, growth ultrasounds, plan delivery, newborn glucose monitoring, postpartum glucose test at 4 to 12 weeks, lifelong diabetes screening, school and social support', 'Correct.', true],
      ['Induce delivery now', 'Too early.'],
      ['Sulfonylurea first line', 'Insulin preferred when medication needed.'],
    ]],
    wrap: 'Yesenia keeps her sugars in range with meal planning and walks. Her baby is born healthy at 39 weeks, and his sugars are watched for a day. Her postpartum test is normal.',
  },
  debrief: {
    science: 'Placental hormones make the mother’s body resist insulin. If the pancreas can’t make enough extra insulin, blood sugar rises. Glucose crosses the placenta, and the baby’s extra insulin drives growth.',
    pearl: 'Gestational diabetes increases risks for large babies and newborn low blood sugar. Treatment reduces them. Mothers need lifelong diabetes screening.',
    uncertainty: 'Best screening approach (one-step vs two-step) is debated.',
    human: 'Yesenia worried she had harmed her baby. Her team reassured her it wasn’t her fault and that she was doing the right things.',
    closing: 'Two patients, one plan.',
  },
  founder: 'Teaching point: insulin and glucose homeostasis (Senior Unit 2, Unit 4). Pairs with the infant of a diabetic mother newborn case and Devontae (obesity and prediabetes).',
});

export const DYSMENORRHEA = makeCase({
  code: 'CASE-348', slug: 'dysmenorrhea', room: 'reproductive-health-clinic',
  title: 'Missing School for Cramps', summary: 'Fifteen-year-old Layla misses two days of school every month because of painful period cramps. Her exam is normal. Is this normal, and what can help?',
  specialty: 'Adolescent Gynecology', system: RH, minutes: [10, 15],
  patient: { name: 'Layla Haddad', age: 15, concern: 'Painful periods', interests: ['Soccer', 'Graphic novels'] },
  art: 'a 15-year-old Lebanese American teenage girl in an adolescent clinic holding a heating pad, a period-tracking app on her phone, a doctor drawing a simple diagram of the uterus and prostaglandins',
  opening: {
    scene: 'Layla’s periods started at 12. For the last two years, the first two days bring cramping lower belly pain, nausea and sometimes diarrhea. She misses school each month.',
    dialogue: 'Is everyone supposed to hurt this much?',
    narrator: 'Period pain is common, but missing school isn’t something teens should just put up with.',
    narratorRole: 'Adolescent gynecologist',
    speaker: 'Layla',
  },
  history: {
    min: 3, speaker: 'Layla',
    q: [
      ['When does the pain start?', 'Right when my period starts, for two days.', 'Primary pattern.'],
      ['What have you tried?', 'A little ibuprofen after it starts.', 'Timing and dose.'],
      ['Is the bleeding heavy?', 'Normal, about 5 days.', 'Not heavy.'],
      ['Pain between periods or with sex?', 'No.', 'Secondary causes less likely.'],
      ['Family history of endometriosis?', 'Not that we know.', 'Risk.'],
    ],
  },
  exam: {
    text: 'The gynecologist examines Layla.',
    f: [['Abdomen', 'Soft, nontender today', 'normal'], ['External genital exam', 'Normal', 'normal'], ['Growth and vitals', 'Normal', 'normal'], ['Pelvic exam', 'Not needed for typical primary dysmenorrhea', 'note'], ['Pain score during periods', '8/10', 'abnormal']],
    junior: ['What chemical causes period cramps?', [
      ['Prostaglandins that make the uterus squeeze', 'Right.', true],
      ['Adrenaline', 'No.'],
      ['Insulin', 'No.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Primary dysmenorrhea from prostaglandin-mediated uterine contractions, with no signs of secondary causes', 'Correct.', true],
      ['Endometriosis', 'Consider if pain persists despite treatment.'],
      ['Obstructive uterine anomaly', 'Would cause worsening pain from first periods, possibly a mass.'],
    ]],
  },
  model: {
    junior: {
      layers: [['lining', 'The uterus lining breaks down', 'Period.'], ['prosta', 'It releases prostaglandins', 'Chemical signals.'], ['squeeze', 'They make the uterus squeeze hard', 'Cramps.'], ['body', 'They also affect the gut', 'Nausea, diarrhea.']],
      clues: [['start', 'Pain starts with period', 'lining', 'Timing.'], ['cramp', 'Cramping', 'squeeze', 'Contractions.'], ['nausea', 'Nausea and diarrhea', 'body', 'Prostaglandins.'], ['normal', 'Normal exam', 'lining', 'Primary.'], ['ibu', 'Ibuprofen helps a little', 'prosta', 'Blocks them.']],
      wrap: 'When Layla’s uterus lining breaks down, it releases prostaglandins that make the uterus squeeze hard and upset her gut. Ibuprofen blocks prostaglandins, especially if taken early.',
    },
    senior: {
      layers: [['pg', 'Prostaglandin F2-alpha', 'Myometrial contraction, ischemia.'], ['nsaid', 'NSAIDs', 'COX inhibition; start early.'], ['hormonal', 'Hormonal options', 'Reduce lining and prostaglandins.'], ['secondary', 'Red flags for secondary causes', 'Endometriosis, anomalies.']],
      clues: [['timing', 'Onset with menses', 'pg', 'Primary.'], ['late', 'Late NSAID start', 'nsaid', 'Fix timing.'], ['school', 'School absence', 'hormonal', 'Escalate if needed.'], ['noflags', 'No red flags', 'secondary', 'Primary.'], ['refractory', 'If persists', 'secondary', 'Evaluate.']],
      wrap: 'Your model predicts improvement with scheduled NSAIDs started 1 to 2 days before or at onset, heat and activity, with hormonal options if needed and endometriosis evaluation if pain persists.',
    },
  },
  ddx: {
    junior: { options: [
      ['primary', 'Common period cramps', 'leading', 'Pain at the start of periods, normal exam.'],
      ['endo', 'Endometriosis', 'possible', 'If medicine doesn’t help.'],
      ['app', 'Appendicitis', 'unlikely', 'Comes every month with periods.'],
    ] },
    senior: { options: [
      ['pd', 'Primary dysmenorrhea', 'leading', 'Classic.'],
      ['endo', 'Endometriosis', 'possible', 'Refractory pain.'],
      ['anomaly', 'Obstructive Müllerian anomaly', 'possible', 'Ultrasound if suspected.'],
      ['pid', 'PID', 'unlikely', 'No STI symptoms; screen if sexually active.'],
      ['ibd', 'IBD', 'unlikely', 'Not cyclic.'],
    ] },
  },
  labs: { r: [
    ['Labs or imaging', 'Not needed for typical primary dysmenorrhea', '', '—', 'normal'],
  ] },
  decision: {
    junior: ['What helps Layla?', [
      ['Taking ibuprofen on a schedule starting right before her period, heat and exercise, and hormone options if needed', 'Exactly.', true],
      ['Just tough it out', 'She deserves relief.'],
      ['Take ibuprofen only once pain is worst', 'Earlier works better.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Scheduled NSAID (ibuprofen or naproxen) starting 1 to 2 days before or at onset for 2 to 3 days, heat, exercise, track symptoms; hormonal contraception if inadequate; evaluate for endometriosis if refractory', 'Correct.', true],
      ['Opioids', 'Not appropriate.'],
      ['Laparoscopy now', 'Only if refractory.'],
    ]],
    wrap: 'Layla starts ibuprofen the day before her period using her tracking app. She misses no school the next month.',
  },
  debrief: {
    science: 'As the uterine lining sheds, it releases prostaglandins that make the uterus contract strongly and reduce its blood flow, causing pain. NSAIDs block prostaglandin production.',
    pearl: 'Primary dysmenorrhea: NSAIDs started early and on schedule. If pain persists despite treatment, think endometriosis.',
    uncertainty: 'Endometriosis is often diagnosed years late in teens.',
    human: 'Layla thought she had to suffer. Being taken seriously mattered.',
    closing: 'Period pain that keeps teens home deserves treatment.',
  },
  founder: 'Teaching point: chemical signaling and drug mechanisms (Senior Unit 7).',
});

export const VARICOCELE = makeCase({
  code: 'CASE-349', slug: 'varicocele', room: 'reproductive-health-clinic', seniorOnly: true,
  title: 'A Bag of Worms', summary: 'Fifteen-year-old Soren noticed a soft lump above his left testicle that feels like a bag of worms. It’s bigger when he stands and smaller when he lies down.',
  specialty: 'Pediatric Urology', system: RH, minutes: [10, 15],
  patient: { name: 'Soren Lindgren', age: 15, concern: 'Lump above left testicle', interests: ['Swimming', 'Coding'] },
  art: 'a 15-year-old white teenage boy in a urology clinic fully clothed talking with a doctor, a simple diagram on a screen comparing the left and right testicular veins draining into different larger veins',
  opening: {
    scene: 'Soren felt a soft, lumpy area above his left testicle after swim practice. It’s more noticeable when he stands and seems to disappear when he lies down. Sometimes it aches after long days.',
    dialogue: 'It feels like a bunch of noodles.',
    narrator: 'The left testicular vein drains at a sharp angle, which makes it prone to swelling. Anatomy explains why it’s almost always on the left.',
    narratorRole: 'Pediatric urologist',
    speaker: 'Soren',
  },
  history: {
    min: 3, speaker: 'Soren',
    q: [
      ['Which side?', 'Left.', 'Anatomic.'],
      ['Does it change with position?', 'Bigger standing, smaller lying down.', 'Venous.'],
      ['Any pain?', 'A dull ache after long days.', 'Symptom.'],
      ['Any sudden severe pain?', 'No.', 'Torsion screen.'],
      ['Did it appear suddenly or on the right side?', 'No, slowly on the left.', 'Right-sided or sudden suggests a mass compressing veins.'],
    ],
  },
  exam: {
    text: 'The urologist examines Soren with a chaperone.',
    f: [['Left scrotum standing', 'Soft “bag of worms” above testis', 'abnormal'], ['Lying down', 'Decreases', 'note'], ['Valsalva', 'Increases', 'note'], ['Testis size', 'Left slightly smaller than right', 'abnormal'], ['Right side', 'Normal', 'normal']],
    junior: ['Why does the lump shrink when Soren lies down?', [
      ['It’s made of swollen veins, and blood drains better when lying flat', 'Right.', true],
      ['It’s a muscle', 'No.'],
      ['It’s fluid that moves to the belly', 'That’s a different condition.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Left varicocele (dilated pampiniform plexus) with mild testicular size difference', 'Correct.', true],
      ['Hydrocele', 'Transilluminates, doesn’t change with position.'],
      ['Testicular tumor', 'Solid, within testis.'],
    ]],
  },
  model: {
    junior: {
      layers: [['vein', 'Veins carry blood away from the testicle', 'Drainage.'], ['left', 'The left vein joins at a sharp angle', 'Harder drain.'], ['valves', 'Weak valves let blood pool', 'Swollen veins.'], ['warm', 'Pooled blood warms the testicle', 'Growth effect.']],
      clues: [['worms', 'Bag of worms', 'valves', 'Dilated veins.'], ['leftside', 'Left side', 'left', 'Anatomy.'], ['stand', 'Bigger standing', 'valves', 'Gravity.'], ['small', 'Left testicle smaller', 'warm', 'Effect.'], ['ache', 'Ache', 'valves', 'Pooling.']],
      wrap: 'The left testicular vein joins a big vein at a sharp angle, and weak valves let blood pool. The swollen veins feel like a bag of worms and can warm the testicle.',
    },
    senior: {
      layers: [['anat', 'Left gonadal vein drains to left renal vein', 'Perpendicular, higher pressure.'], ['nut', 'Nutcracker effect', 'Renal vein compression.'], ['thermal', 'Thermal and oxidative effects', 'Testicular growth, sperm.'], ['indications', 'Repair indications', 'Size difference, pain, abnormal semen analysis in older teens.']],
      clues: [['l', 'Left-sided', 'anat', 'Anatomy.'], ['diff', 'Volume difference', 'indications', 'Monitor.'], ['valsalva', 'Increase with Valsalva', 'anat', 'Reflux.'], ['ache', 'Dull ache', 'indications', 'Symptom.'], ['right', 'No right-sided or sudden onset', 'nut', 'No mass concern.']],
      wrap: 'Your model predicts observation with yearly testicular volume measurement, and repair if a persistent size difference over 20%, pain, or later abnormal semen analysis.',
    },
  },
  ddx: {
    junior: { options: [
      ['vari', 'Swollen veins (varicocele)', 'leading', 'Bag of worms, changes with position.'],
      ['hydro', 'Fluid around the testicle', 'possible', 'Doesn’t change with position.'],
      ['tumor', 'Testicle tumor', 'cantmiss', 'Would be inside the testicle.'],
    ] },
    senior: { options: [
      ['vc', 'Varicocele', 'leading', 'Classic.'],
      ['hydro', 'Hydrocele', 'possible', 'Transillumination.'],
      ['hernia', 'Inguinal hernia', 'possible', 'Cough impulse.'],
      ['tumor', 'Testicular tumor', 'cantmiss', 'Ultrasound if unclear.'],
      ['retro', 'Retroperitoneal mass (right-sided or sudden)', 'cantmiss', 'Not in this case.'],
    ] },
  },
  labs: { r: [
    ['Scrotal ultrasound', 'Dilated veins over 3 mm with reflux; left testis 15% smaller', '', '—', 'abnormal'],
  ] },
  decision: {
    junior: ['What should Soren do?', [
      ['Supportive underwear, regular checks of testicle size, and a small surgery only if needed', 'Exactly.', true],
      ['Urgent surgery now', 'Not urgent.'],
      ['Ignore it forever', 'Follow-up matters.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Observation with annual ultrasound volumes, scrotal support and NSAIDs for ache, repair (microsurgical or embolization) if persistent volume difference over 20%, pain, or abnormal semen analysis later; teach testicular self-exam', 'Correct.', true],
      ['Immediate repair for all', 'Only with indications.'],
      ['Antibiotics', 'Not an infection.'],
    ]],
    wrap: 'Soren uses supportive swim briefs and has yearly checks. Two years later, his testicles are equal in size, so no surgery is needed.',
  },
  debrief: {
    science: 'The left testicular vein drains at a right angle into the left kidney vein, so pressure is higher. When valves are weak, blood pools and the veins swell. Extra warmth can affect testicular growth.',
    pearl: 'Left-sided “bag of worms” that decreases lying down: varicocele. Right-sided or sudden varicocele needs imaging for a mass.',
    uncertainty: 'Whether teen repair improves adult fertility isn’t settled.',
    human: 'Soren was embarrassed to bring it up. His doctor thanked him for speaking up and taught him self-exams.',
    closing: 'Anatomy explains asymmetry.',
  },
  founder: 'Teaching point: circulation and pressure (Junior Unit 8 forces, Senior Unit 2). Future SVG: left vs right gonadal venous drainage.',
});
