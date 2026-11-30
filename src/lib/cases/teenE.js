import { makeCase } from './kit';

// Puberty and hormone cases. Values are illustrative teaching values.

const HM = 'Hormones & Metabolism';

export const KALLMANN = makeCase({
  code: 'CASE-338', slug: 'kallmann', room: 'childrens-clinic', seniorOnly: true,
  title: 'No Signs of Puberty and No Sense of Smell', summary: 'Sixteen-year-old Anders hasn’t started puberty. He is shorter than his friends, and he mentions he has never been able to smell smoke or his mother’s cooking.',
  specialty: 'Pediatric Endocrinology', system: HM, minutes: [15, 20],
  patient: { name: 'Anders Halvorsen', age: 16, concern: 'No signs of puberty', interests: ['Robotics', 'Cross-country skiing'] },
  art: 'a 16-year-old Norwegian American boy in an endocrinology clinic, looking younger than his age, holding a scratch-and-sniff smell test booklet, an endocrinologist explaining a diagram of the brain’s hormone signals',
  opening: {
    scene: 'Anders is 16 with no voice change, facial hair or growth spurt. His friends have all shot up. During the visit he mentions he has never been able to smell anything, which he thought was normal.',
    dialogue: 'I figured everyone exaggerates about smells.',
    narrator: 'The cells that start puberty and the cells that build the smell system travel together before birth. One gene problem can affect both.',
    narratorRole: 'Pediatric endocrinologist',
    speaker: 'Anders',
  },
  history: {
    min: 3, speaker: 'Anders and his father',
    q: [
      ['Any signs of puberty at all?', 'No.', 'Absent puberty by 14 is delayed.'],
      ['Can you smell anything?', 'No, never.', 'Anosmia.'],
      ['Family history of late puberty?', 'No; his dad was average.', 'Constitutional delay less likely.'],
      ['Any headaches or vision changes?', 'No.', 'Pituitary tumor screen.'],
      ['Any chronic illness or poor eating?', 'No.', 'Functional causes.'],
    ],
  },
  exam: {
    text: 'The endocrinologist examines Anders.',
    f: [['Tanner stage', '1 (prepubertal)', 'abnormal'], ['Testes', 'Small, prepubertal volume', 'abnormal'], ['Smell test', 'Unable to identify any odors', 'abnormal'], ['Height', 'Below peers but on his childhood curve', 'note'], ['Visual fields', 'Normal', 'normal']],
    junior: ['Why might smell and puberty be connected?', [
      ['The cells that start puberty travel along the smell nerves before birth', 'Right.', true],
      ['Smelling food makes you grow', 'No.'],
      ['They aren’t connected', 'They are in this condition.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Hypogonadotropic hypogonadism with anosmia: Kallmann syndrome (failed GnRH neuron migration with olfactory development)', 'Correct.', true],
      ['Constitutional delay of growth and puberty', 'Anosmia and age 16 argue against.'],
      ['Klinefelter syndrome', 'Primary testicular failure with high LH/FSH.'],
    ]],
  },
  model: {
    junior: {
      layers: [['brain', 'The brain sends a “start puberty” signal', 'GnRH.'], ['travel', 'Those signal cells travel with smell nerves before birth', 'Migration.'], ['stuck', 'In Anders, they didn’t arrive', 'No signal.'], ['body', 'No signal means no puberty hormones', 'No testosterone.']],
      clues: [['nosmell', 'No sense of smell', 'travel', 'Smell nerves.'], ['nopub', 'No puberty', 'body', 'No hormones.'], ['small', 'Small testes', 'body', 'Not stimulated.'], ['lowlh', 'Low LH and FSH', 'stuck', 'Brain signal missing.'], ['mri', 'Missing smell bulbs on MRI', 'travel', 'Confirms.']],
      wrap: 'Before birth, the cells that make the “start puberty” signal travel along the smell nerves. In Anders, they didn’t arrive, so his brain never sends the signal and he also can’t smell.',
    },
    senior: {
      layers: [['gnrh', 'GnRH neuron migration', 'From olfactory placode.'], ['hh', 'Hypogonadotropic hypogonadism', 'Low LH, FSH, testosterone.'], ['genes', 'Genetic causes', 'ANOS1 (KAL1), FGFR1 and others.'], ['tx', 'Hormone replacement', 'Testosterone; gonadotropins for fertility.']],
      clues: [['lh', 'Low LH and FSH', 'hh', 'Central.'], ['t', 'Low testosterone', 'hh', 'Hypogonadism.'], ['olf', 'Absent olfactory bulbs on MRI', 'gnrh', 'Migration defect.'], ['anos', 'Anosmia', 'gnrh', 'Kallmann.'], ['gene', 'Gene testing', 'genes', 'Counseling.']],
      wrap: 'Your model predicts normal pubertal development with gradually increasing testosterone, and future fertility possible with gonadotropin therapy.',
    },
  },
  ddx: {
    junior: { options: [
      ['kallmann', 'A brain-signal problem linked to smell (Kallmann)', 'leading', 'No puberty plus no smell.'],
      ['late', 'Just a late bloomer', 'possible', 'But no smell is unusual.'],
      ['tumor', 'Brain tumor', 'cantmiss', 'MRI checks.'],
    ] },
    senior: { options: [
      ['ks', 'Kallmann syndrome', 'leading', 'Classic.'],
      ['cdgp', 'Constitutional delay', 'possible', 'Hard to distinguish without anosmia.'],
      ['tumor', 'Craniopharyngioma or pituitary lesion', 'cantmiss', 'MRI.'],
      ['kf', 'Klinefelter', 'unlikely', 'High gonadotropins.'],
      ['func', 'Functional hypogonadism', 'unlikely', 'No illness or restriction.'],
    ] },
  },
  labs: { r: [
    ['LH', '<0.3', 'IU/L', 'pubertal 1–8', 'low'],
    ['FSH', '0.6', 'IU/L', 'pubertal 1.5–12', 'low'],
    ['Testosterone', '15', 'ng/dL', 'adult male 300–1000', 'low'],
    ['Bone age', '13 years', '', '—', 'low'],
    ['MRI brain', 'Absent olfactory bulbs; normal pituitary', '', '—', 'abnormal'],
  ] },
  decision: {
    junior: ['What helps Anders?', [
      ['Hormone treatment to start puberty, and gene testing and counseling', 'Exactly.', true],
      ['Just wait longer', 'He’s 16 with a clear cause.'],
      ['Growth hormone', 'Not the missing hormone.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Gradually escalating testosterone to induce puberty, bone density check, genetic testing and family counseling, discuss future fertility with gonadotropins, smell safety (smoke and gas detectors), psychosocial support', 'Correct.', true],
      ['Full adult testosterone dose immediately', 'Gradual is better.'],
      ['Observation for 2 more years', 'Delays bone and psychosocial development.'],
    ]],
    wrap: 'Anders starts low-dose testosterone and develops over the next two years. He installs extra smoke detectors since he can’t smell smoke.',
  },
  debrief: {
    science: 'The neurons that make GnRH (the brain’s puberty starter) begin near the nose and migrate into the brain alongside smell nerves. When migration fails, both smell and puberty are affected.',
    pearl: 'Delayed puberty plus no sense of smell: Kallmann syndrome. Always ask about smell in delayed puberty.',
    uncertainty: 'Some people with Kallmann later recover their own hormone production.',
    human: 'Anders felt left behind his friends. Treatment helped him catch up physically and emotionally.',
    closing: 'One migration, two systems.',
  },
  founder: 'Teaching point: embryology and cell migration, hormone axes (Senior Units 2 and 5). Future SVG: hypothalamic-pituitary-gonadal axis.',
});

export const AIS = makeCase({
  code: 'CASE-339', slug: 'ais', room: 'reproductive-health-clinic', seniorOnly: true,
  title: 'No Period at Sixteen', summary: 'Sixteen-year-old Celeste has developed breasts but hasn’t had a period. She has little underarm or pubic hair. An ultrasound finds no uterus.',
  specialty: 'Pediatric Endocrinology and Adolescent Gynecology', system: 'Reproductive Health', minutes: [20, 25],
  patient: { name: 'Celeste Ambrose', age: 16, concern: 'No periods yet', interests: ['Volleyball', 'Fashion design'] },
  art: 'a 16-year-old tall mixed-race teenage girl in an adolescent gynecology clinic, sitting with her mother, an endocrinologist and a psychologist talking with them gently, a simple diagram of hormone receptors on a tablet',
  opening: {
    scene: 'Celeste developed breasts at 12 and is tall, but she has never had a period. She has very little pubic or underarm hair. An ultrasound found no uterus.',
    dialogue: 'Everyone else got theirs years ago.',
    narrator: 'Hormones only work if their receptors can hear them. Some differences of sex development come down to a receptor.',
    narratorRole: 'Pediatric endocrinologist',
    speaker: 'Celeste',
  },
  history: {
    min: 3, speaker: 'Celeste and her mother',
    q: [
      ['When did breasts develop?', 'At 12.', 'Estrogen effect present.'],
      ['Any pubic or underarm hair?', 'Very little.', 'Androgen effect absent.'],
      ['Any groin lumps or hernia surgery as a child?', 'A hernia repair at age 3.', 'Testes can be found in hernias.'],
      ['Family history?', 'An aunt never had periods.', 'X-linked inheritance.'],
      ['How is she feeling about all this?', 'Worried and confused.', 'Psychological support essential.'],
    ],
  },
  exam: {
    text: 'The endocrinologist examines Celeste with her consent and a chaperone.',
    f: [['Breasts', 'Tanner 4', 'normal'], ['Pubic hair', 'Tanner 1', 'abnormal'], ['Vagina', 'Short, blind-ending', 'abnormal'], ['Inguinal region', 'Small soft masses both sides', 'abnormal'], ['Ultrasound', 'No uterus; gonads in groin', 'abnormal']],
    junior: ['How can someone make hormones but not respond to them?', [
      ['The receptors that “hear” the hormone don’t work', 'Right.', true],
      ['The hormones are fake', 'No.'],
      ['The hormones are blocked by food', 'No.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Complete androgen insensitivity syndrome (46,XY, androgen receptor variant): breast development from aromatized testosterone, absent androgen-dependent hair, no uterus (AMH effect), inguinal testes', 'Correct.', true],
      ['Müllerian agenesis (MRKH)', 'Normal pubic hair and ovaries.'],
      ['Turner syndrome', 'No breast development typically.'],
    ]],
  },
  model: {
    junior: {
      layers: [['dna', 'Her body made testes before birth', 'XY chromosomes.'], ['hormone', 'Testes make testosterone', 'Normal levels.'], ['deaf', 'Her cells can’t “hear” testosterone', 'Receptor change.'], ['estrogen', 'Some testosterone turns into estrogen, which she does hear', 'Breasts.']],
      clues: [['breasts', 'Breasts developed', 'estrogen', 'Estrogen works.'], ['hair', 'Little body hair', 'deaf', 'Can’t hear testosterone.'], ['uterus', 'No uterus', 'dna', 'Testes signal.'], ['hernia', 'Groin lumps', 'dna', 'Testes.'], ['aunt', 'Aunt similar', 'deaf', 'Inherited.']],
      wrap: 'Celeste’s body made testes before birth, which make testosterone. Her cells can’t hear testosterone, but some becomes estrogen, which she does respond to, so she developed breasts without a uterus.',
    },
    senior: {
      layers: [['ar', 'Androgen receptor variant', 'X-linked.'], ['amh', 'AMH from Sertoli cells', 'Müllerian regression.'], ['arom', 'Aromatization', 'Estrogen drives breast development.'], ['care', 'Multidisciplinary care', 'Disclosure, gonad decisions, psychology.']],
      clues: [['karyo', '46,XY', 'ar', 'Genetic sex.'], ['t', 'High-normal testosterone', 'ar', 'Insensitivity.'], ['lh', 'High LH', 'ar', 'No feedback.'], ['nout', 'No uterus', 'amh', 'AMH worked.'], ['breast', 'Breasts', 'arom', 'Estrogen.']],
      wrap: 'Your model predicts healthy life with careful, honest disclosure, shared decisions about gonads (tumor risk is low before adulthood), estrogen if gonads removed, bone health and psychological support.',
    },
  },
  ddx: {
    junior: { options: [
      ['ais', 'Body can’t respond to testosterone (AIS)', 'leading', 'Breasts but no hair or uterus.'],
      ['mrkh', 'Uterus didn’t form (MRKH)', 'possible', 'But hair would be normal.'],
      ['late', 'Late period', 'unlikely', 'No uterus.'],
    ] },
    senior: { options: [
      ['cais', 'Complete AIS', 'leading', 'Classic.'],
      ['mrkh', 'MRKH', 'possible', 'Karyotype distinguishes.'],
      ['5ard', '5-alpha-reductase deficiency', 'unlikely', 'Virilizes at puberty.'],
      ['turner', 'Turner syndrome', 'unlikely', 'No breasts.'],
      ['imperf', 'Imperforate hymen', 'unlikely', 'Uterus would be present.'],
    ] },
  },
  labs: { r: [
    ['Karyotype', '46,XY', '', '—', 'note'],
    ['Testosterone', '520', 'ng/dL', 'female 15–70', 'high'],
    ['LH', 'High', '', 'normal', 'high'],
    ['Estradiol', 'Normal female range', '', '—', 'normal'],
    ['AR gene', 'Pathogenic variant', '', '—', 'abnormal'],
  ] },
  decision: {
    junior: ['What helps Celeste?', [
      ['An honest, kind team explaining her body, choices about her care, and support for her feelings', 'Exactly.', true],
      ['Keep it secret from her', 'Honesty is essential.'],
      ['Rush into surgery', 'Decisions should be shared and unhurried.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Multidisciplinary DSD team, age-appropriate honest disclosure, psychology support, shared decision on gonad timing (low pre-adult tumor risk), hormone replacement if gonadectomy, vaginal dilation options when she chooses, bone density, family genetic counseling, peer support', 'Correct.', true],
      ['Immediate gonadectomy without discussion', 'Not required urgently.'],
      ['Testosterone therapy', 'Won’t work.'],
    ]],
    wrap: 'Celeste meets with a psychologist and a peer support group. She decides with her team to keep her gonads for now and revisit later. She feels in control of her care.',
  },
  debrief: {
    science: 'Hormones act through receptors. In androgen insensitivity, the testosterone receptor doesn’t work, so the body develops along a female path, while some testosterone converted to estrogen causes breast development.',
    pearl: 'Primary amenorrhea with breasts but little pubic hair and no uterus: androgen insensitivity. Karyotype and testosterone confirm.',
    uncertainty: 'The best timing for gonad removal is debated.',
    human: 'Celeste’s identity as a young woman didn’t change. Her team respected that and her privacy.',
    closing: 'Receptors decide what hormones mean.',
  },
  founder: 'Teaching point: hormone receptors, X-linked inheritance (Senior Units 1 and 5). Sensitive: honest, respectful language; identity is the patient’s.',
});

export const THELARCHE = makeCase({
  code: 'CASE-340', slug: 'thelarche', room: 'childrens-clinic',
  title: 'A Small Lump at Two', summary: 'Two-year-old Lucía has small breast buds on both sides. Her parents are worried about early puberty. She is growing normally and has no other changes.',
  specialty: 'Pediatric Endocrinology', system: HM, minutes: [10, 15],
  patient: { name: 'Lucía Benítez', age: 2, concern: 'Breast buds', interests: ['Blocks', 'Animal sounds'] },
  art: 'a 2-year-old Latina toddler in a pediatric clinic playing with blocks on the floor, her parents talking with a pediatric endocrinologist who points to a growth chart showing a steady curve',
  opening: {
    scene: 'Lucía’s mother noticed small, soft lumps under both nipples. Lucía has no pubic hair, no growth spurt and no body odor.',
    dialogue: 'Is she starting puberty already?',
    narrator: 'Isolated breast development in toddlers is common and usually goes away on its own. The growth chart tells the story.',
    narratorRole: 'Pediatric endocrinologist',
    speaker: 'Lucía’s mother',
  },
  history: {
    min: 3, speaker: 'Lucía’s mother',
    q: [
      ['When did you notice the buds?', 'A few months ago; they haven’t grown.', 'Stable.'],
      ['Any pubic hair, odor or growth spurt?', 'No.', 'Isolated.'],
      ['Any creams or oils with estrogen, lavender or tea tree?', 'No.', 'Exogenous estrogen.'],
      ['Any vaginal bleeding?', 'No.', 'Red flag absent.'],
      ['Is she growing normally?', 'Same as always.', 'Normal velocity.'],
    ],
  },
  exam: {
    text: 'The endocrinologist examines Lucía.',
    f: [['Breasts', 'Small, soft buds both sides (Tanner 2)', 'note'], ['Pubic hair', 'None', 'normal'], ['Growth velocity', 'Normal, steady on her curve', 'normal'], ['Vulva', 'Prepubertal (not estrogenized)', 'normal'], ['Skin', 'No café-au-lait spots', 'normal']],
    junior: ['What tells the doctor this is probably harmless?', [
      ['She’s growing normally with no other puberty signs', 'Right.', true],
      ['The lumps are small', 'Helpful but growth matters most.'],
      ['She’s happy', 'Nice, but not the key.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Premature thelarche: isolated breast development in a toddler with normal growth velocity, no other pubertal signs; benign and self-limited', 'Correct.', true],
      ['Central precocious puberty', 'Would show growth acceleration and advanced bone age.'],
      ['McCune-Albright', 'No café-au-lait spots.'],
    ]],
  },
  model: {
    junior: {
      layers: [['minipuberty', 'Babies have a small burst of hormones', 'Minipuberty.'], ['leftover', 'Some toddlers keep a little estrogen effect', 'Breast buds.'], ['isolated', 'No growth spurt or other changes', 'Not true puberty.'], ['fade', 'It usually fades by itself', 'Watchful waiting.']],
      clues: [['buds', 'Breast buds', 'leftover', 'Estrogen effect.'], ['growth', 'Normal growth', 'isolated', 'Key sign.'], ['hair', 'No pubic hair', 'isolated', 'Only one change.'], ['stable', 'Not getting bigger', 'fade', 'Reassuring.'], ['age', 'Age 2', 'minipuberty', 'Common time.']],
      wrap: 'Babies have a small burst of hormones after birth. Some toddlers like Lucía keep a little estrogen effect, causing breast buds. She’s growing normally with no other changes, so this usually fades on its own.',
    },
    senior: {
      layers: [['hpg', 'Transient HPG activity', 'FSH-dominant.'], ['iso', 'Isolated breast development', 'No growth acceleration.'], ['flags', 'Red flags', 'Growth spurt, bone age advance, progression, bleeding.'], ['followup', 'Follow-up', 'Recheck in 3 to 6 months.']],
      clues: [['vel', 'Normal velocity', 'iso', 'Benign.'], ['ba', 'Bone age matches age', 'iso', 'Benign.'], ['noflags', 'No red flags', 'flags', 'Observe.'], ['fsh', 'Mildly raised FSH if checked', 'hpg', 'Pattern.'], ['plan', 'Recheck', 'followup', 'Watch.']],
      wrap: 'Your model predicts regression over months to a few years, with a small chance of progression to true puberty, which follow-up would catch.',
    },
  },
  ddx: {
    junior: { options: [
      ['thelarche', 'Harmless early breast buds', 'leading', 'Only breasts, normal growth.'],
      ['puberty', 'True early puberty', 'possible', 'Would grow faster.'],
      ['cream', 'Estrogen from a cream', 'possible', 'Ask about products.'],
    ] },
    senior: { options: [
      ['pt', 'Premature thelarche', 'leading', 'Classic.'],
      ['cpp', 'Central precocious puberty', 'cantmiss', 'Velocity and bone age.'],
      ['exo', 'Exogenous estrogen', 'possible', 'History.'],
      ['mas', 'McCune-Albright', 'unlikely', 'No spots.'],
      ['cyst', 'Ovarian cyst', 'possible', 'If progressive.'],
    ] },
  },
  labs: { r: [
    ['Bone age', 'Matches chronological age', '', '—', 'normal'],
  ] },
  decision: {
    junior: ['What should Lucía’s family do?', [
      ['Watch and recheck her growth in a few months; call if other changes appear', 'Exactly.', true],
      ['Start medicine to stop puberty', 'Not puberty.'],
      ['Surgery to remove the buds', 'Never; harms breast development.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Reassurance, check bone age if any doubt, recheck growth and exam in 3 to 6 months, return sooner for growth spurt, pubic hair or bleeding; avoid estrogen-containing products', 'Correct.', true],
      ['GnRH stimulation test for all', 'Only if signs of progression.'],
      ['Biopsy', 'Not indicated.'],
    ]],
    wrap: 'Lucía’s breast buds shrink by her next visit. Her parents are relieved.',
  },
  debrief: {
    science: 'Infants have a temporary burst of reproductive hormones called minipuberty. In some toddlers, a small estrogen effect lingers, causing breast buds without true puberty.',
    pearl: 'Isolated breast buds in a toddler with normal growth: premature thelarche. The growth chart separates benign from true puberty.',
    uncertainty: 'A small number progress to central precocious puberty, so follow-up matters.',
    human: 'Lucía’s parents feared the worst. A growth chart reassured them.',
    closing: 'The growth curve tells the story.',
  },
  founder: 'Teaching point: hormone feedback loops (Senior Unit 2). Pairs with Kiara (adrenarche) and existing precocious puberty case for a “early changes” conference.',
});

export const ADRENARCHE = makeCase({
  code: 'CASE-341', slug: 'adrenarche', room: 'childrens-clinic',
  title: 'Body Odor at Seven', summary: 'Seven-year-old Kiara has body odor and a little pubic hair. She has no breast development and is growing steadily.',
  specialty: 'Pediatric Endocrinology', system: HM, minutes: [10, 15],
  patient: { name: 'Kiara Washington', age: 7, concern: 'Body odor and some pubic hair', interests: ['Gymnastics', 'Unicorns'] },
  art: 'a 7-year-old Black girl in a pediatric clinic doing a cartwheel pose for her doctor, her mother laughing, a growth chart on the wall with a steady line, a diagram of the adrenal glands above the kidneys',
  opening: {
    scene: 'Kiara’s mother noticed body odor after gymnastics and a few pubic hairs. Kiara has no breast buds and her growth is steady.',
    dialogue: 'She’s only seven. Is this normal?',
    narrator: 'The adrenal glands wake up before the ovaries. Early adrenal activity is often harmless.',
    narratorRole: 'Pediatric endocrinologist',
    speaker: 'Kiara’s mother',
  },
  history: {
    min: 3, speaker: 'Kiara’s mother',
    q: [
      ['When did odor and hair start?', 'Over the past six months.', 'Gradual.'],
      ['Any breast growth?', 'No.', 'No estrogen effect.'],
      ['Any growth spurt or acne?', 'No.', 'No virilization.'],
      ['Any clitoral enlargement or voice change?', 'No.', 'Red flags absent.'],
      ['Was she born small for her age?', 'A little small.', 'Associated factor.'],
    ],
  },
  exam: {
    text: 'The endocrinologist examines Kiara.',
    f: [['Pubic hair', 'Tanner 2, sparse', 'note'], ['Breasts', 'Tanner 1', 'normal'], ['Axillary odor', 'Present', 'note'], ['Clitoris', 'Normal size', 'normal'], ['Growth velocity', 'Normal', 'normal'], ['Blood pressure', 'Normal', 'normal']],
    junior: ['Which gland is causing these changes?', [
      ['The adrenal glands on top of the kidneys', 'Right.', true],
      ['The ovaries', 'No breast changes means not ovaries yet.'],
      ['The thyroid', 'No.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Premature adrenarche: early adrenal androgen (DHEAS) rise with odor and pubic hair, no virilization, normal growth; benign but linked to later insulin resistance in some', 'Correct.', true],
      ['Nonclassic CAH', 'Possible if rapid growth, advanced bone age or virilization.'],
      ['Central precocious puberty', 'No breast development.'],
    ]],
  },
  model: {
    junior: {
      layers: [['adrenal', 'Adrenal glands wake up early', 'Adrenarche.'], ['mild', 'They make mild androgens', 'DHEAS.'], ['signs', 'Odor and a little hair', 'Mild effects.'], ['vs', 'No breasts or growth spurt', 'Not true puberty.']],
      clues: [['odor', 'Body odor', 'signs', 'Mild androgen.'], ['hair', 'Pubic hair', 'signs', 'Mild androgen.'], ['nobreast', 'No breasts', 'vs', 'Ovaries quiet.'], ['growth', 'Normal growth', 'vs', 'Benign.'], ['dheas', 'Mild DHEAS rise', 'mild', 'Lab sign.']],
      wrap: 'Kiara’s adrenal glands woke up a little early and make mild hormones that cause body odor and some hair. Her ovaries are still quiet, so this isn’t true puberty.',
    },
    senior: {
      layers: [['zr', 'Zona reticularis maturation', 'DHEAS production.'], ['benign', 'Benign course', 'Normal velocity, bone age.'], ['flags', 'Red flags', 'Virilization, rapid growth, very high androgens.'], ['metab', 'Metabolic association', 'Insulin resistance, PCOS later.']],
      clues: [['dhs', 'DHEAS mildly up for age', 'zr', 'Adrenarche.'], ['17ohp', 'Normal 17-OHP', 'flags', 'Excludes NCCAH.'], ['ba', 'Bone age slightly advanced', 'benign', 'Common, mild.'], ['sga', 'Born small', 'metab', 'Risk factor.'], ['noclit', 'No clitoromegaly', 'flags', 'Reassuring.']],
      wrap: 'Your model predicts normal timing of true puberty, with healthy habits encouraged for metabolic health and follow-up for red flags.',
    },
  },
  ddx: {
    junior: { options: [
      ['adren', 'Early adrenal hormones (harmless)', 'leading', 'Odor and hair only.'],
      ['puberty', 'True early puberty', 'possible', 'No breasts or spurt.'],
      ['tumor', 'Hormone-making tumor', 'cantmiss', 'Would cause fast changes.'],
    ] },
    senior: { options: [
      ['pa', 'Premature adrenarche', 'leading', 'Classic.'],
      ['nccah', 'Nonclassic CAH', 'possible', '17-OHP.'],
      ['tumor', 'Adrenal or ovarian tumor', 'cantmiss', 'Rapid virilization.'],
      ['cpp', 'CPP', 'unlikely', 'No thelarche.'],
      ['exo', 'Exogenous androgen exposure', 'possible', 'Parent’s gel.'],
    ] },
  },
  labs: { r: [
    ['DHEAS', 'Mildly elevated for age (pubertal range)', '', 'prepubertal', 'high'],
    ['17-hydroxyprogesterone', 'Normal', '', 'normal', 'normal'],
    ['Testosterone', 'Prepubertal', '', 'normal', 'normal'],
    ['Bone age', 'Slightly advanced (within 2 SD)', '', '—', 'note'],
  ] },
  decision: {
    junior: ['What helps Kiara?', [
      ['Reassurance, deodorant, healthy habits, and a checkup in a few months', 'Exactly.', true],
      ['Medicine to stop puberty', 'Not puberty.'],
      ['Surgery', 'Not needed.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Reassurance, check DHEAS, 17-OHP and bone age, follow growth in 4 to 6 months, return for virilization or rapid growth, healthy lifestyle for metabolic risk, ask about exposure to adult testosterone gels', 'Correct.', true],
      ['Adrenal MRI for all', 'Only with red flags.'],
      ['GnRH agonist', 'Not indicated.'],
    ]],
    wrap: 'Kiara uses a kid deodorant and keeps doing gymnastics. Her true puberty starts at a typical age.',
  },
  debrief: {
    science: 'The adrenal glands start making mild androgens (DHEAS) a few years before the ovaries or testes wake up. When this happens early, children get odor and some hair without true puberty.',
    pearl: 'Odor and pubic hair without breast development, growth spurt or virilization: premature adrenarche. Check for red flags.',
    uncertainty: 'The link with later insulin resistance and PCOS isn’t fully understood.',
    human: 'Kiara’s mother was relieved to hear it was common, and Kiara was mostly excited about her new deodorant.',
    closing: 'Two hormone systems, two timelines.',
  },
  founder: 'Teaching point: endocrine glands (Senior Unit 2). Pairs with Lucía (thelarche).',
});

export const GYNECOMASTIA = makeCase({
  code: 'CASE-342', slug: 'gynecomastia', room: 'childrens-clinic',
  title: 'A Tender Lump Under the Nipple', summary: 'Thirteen-year-old Joaquín has a tender lump under his left nipple. He’s embarrassed and won’t change for gym. He’s in the middle of puberty.',
  specialty: 'Adolescent Medicine and Pediatric Endocrinology', system: HM, minutes: [10, 15],
  patient: { name: 'Joaquín Morales', age: 13, concern: 'Tender breast lump', interests: ['Soccer', 'Video editing'] },
  art: 'a 13-year-old Latino teenage boy sitting on an exam table in a T-shirt, looking embarrassed, a pediatrician sitting at eye level reassuring him, a simple diagram showing hormone balance in puberty',
  opening: {
    scene: 'Joaquín noticed a tender, coin-sized lump under his left nipple a few months ago. Now there’s a smaller one on the right. He avoids changing in the locker room.',
    dialogue: 'Is something wrong with me?',
    narrator: 'Breast tissue in boys during puberty is very common. Explaining why matters as much as the exam.',
    narratorRole: 'Adolescent medicine physician',
    speaker: 'Joaquín',
  },
  history: {
    min: 3, speaker: 'Joaquín (part of visit privately)',
    q: [
      ['When did it start?', 'A few months ago.', 'Puberty timing.'],
      ['Any medicines, supplements or creams?', 'No.', 'Drug causes.'],
      ['Any cannabis or muscle-building products? (asked privately)', 'No.', 'Exogenous causes.'],
      ['Any testicle lumps?', 'No.', 'Tumor screen.'],
      ['How is it affecting you?', 'I skip gym.', 'Psychosocial impact.'],
    ],
  },
  exam: {
    text: 'The pediatrician examines Joaquín.',
    f: [['Left breast', '2.5 cm firm, tender, rubbery disc under areola', 'note'], ['Right breast', '1.5 cm similar disc', 'note'], ['Tanner stage', '3', 'normal'], ['Testes', 'Normal size, no masses', 'normal'], ['Thyroid and liver', 'Normal', 'normal']],
    junior: ['Why can boys get breast tissue during puberty?', [
      ['Hormone levels are changing, and for a while there’s a bit more estrogen effect', 'Right.', true],
      ['Eating too much', 'That’s fat, not this disc.'],
      ['It’s cancer', 'Very rarely.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Physiologic pubertal gynecomastia: firm subareolar glandular disc in a mid-pubertal boy, normal testes, no drugs; temporary estrogen-to-androgen imbalance', 'Correct.', true],
      ['Pseudogynecomastia', 'That’s fat without a disc.'],
      ['Breast cancer', 'Extremely rare; would be eccentric, hard, fixed.'],
    ]],
  },
  model: {
    junior: {
      layers: [['change', 'Puberty hormones rise unevenly', 'Changing balance.'], ['estrogen', 'Estrogen effect is a bit ahead for a while', 'Imbalance.'], ['tissue', 'Breast tissue grows a little', 'Tender disc.'], ['settle', 'As testosterone rises, it settles', 'Usually within 2 years.']],
      clues: [['lump', 'Tender lump', 'tissue', 'Glandular.'], ['mid', 'Middle of puberty', 'change', 'Timing.'], ['testes', 'Normal testes', 'change', 'Normal puberty.'], ['meds', 'No medicines', 'estrogen', 'Physiologic.'], ['both', 'Both sides', 'tissue', 'Common.']],
      wrap: 'During puberty, Joaquín’s hormones rise unevenly, so estrogen’s effect gets a little ahead for a while. Breast tissue grows a bit, and it usually settles as testosterone rises.',
    },
    senior: {
      layers: [['ratio', 'Estrogen-to-androgen ratio', 'Transient imbalance.'], ['arom', 'Peripheral aromatization', 'Adipose tissue.'], ['flags', 'Red flags', 'Over 5 cm, prepubertal, testicular mass, drugs.'], ['course', 'Natural course', 'Most resolve in 1 to 2 years.']],
      clues: [['tanner', 'Tanner 3', 'ratio', 'Peak age.'], ['disc', 'Rubbery disc', 'ratio', 'Glandular.'], ['size', 'Under 5 cm', 'flags', 'Reassuring.'], ['nomass', 'No testicular mass', 'flags', 'Reassuring.'], ['time', 'Months', 'course', 'Watch.']],
      wrap: 'Your model predicts resolution within 1 to 2 years, with reassurance, follow-up and attention to self-esteem; rarely surgery if persistent and distressing after puberty.',
    },
  },
  ddx: {
    junior: { options: [
      ['gyn', 'Normal puberty breast tissue', 'leading', 'Tender disc in mid-puberty.'],
      ['fat', 'Extra fat', 'possible', 'No firm disc.'],
      ['med', 'Caused by a medicine or product', 'possible', 'Ask about it.'],
    ] },
    senior: { options: [
      ['pg', 'Physiologic pubertal gynecomastia', 'leading', 'Classic.'],
      ['drug', 'Drug-induced', 'possible', 'Cannabis, anabolic steroids, some medicines.'],
      ['ks', 'Klinefelter syndrome', 'possible', 'Small firm testes.'],
      ['tumor', 'Testicular or adrenal tumor', 'cantmiss', 'Exam.'],
      ['pseudo', 'Pseudogynecomastia', 'possible', 'Fat.'],
    ] },
  },
  labs: { r: [
    ['Labs', 'Not needed with typical findings', '', '—', 'normal'],
  ] },
  decision: {
    junior: ['What helps Joaquín?', [
      ['Reassurance that it’s common and usually goes away, a checkup in a few months, and support for gym class', 'Exactly.', true],
      ['Surgery now', 'Usually goes away.'],
      ['Testosterone shots', 'Not helpful.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Reassurance and education, avoid offending products, follow-up in 6 months, consider labs if red flags (large, prepubertal, small testes, rapid growth), address body image and offer school accommodations', 'Correct.', true],
      ['Mammogram', 'Not indicated.'],
      ['Routine hormone panel for all', 'Not needed.'],
    ]],
    wrap: 'Joaquín is relieved to learn many boys his age have the same thing. Within a year, the lumps are gone.',
  },
  debrief: {
    science: 'During puberty, estrogen and testosterone rise at different speeds. For a while, estrogen’s effect on breast tissue can get ahead, causing a small, tender disc. It usually fades as testosterone rises.',
    pearl: 'Tender subareolar disc in a mid-pubertal boy with normal testes: physiologic gynecomastia. Check for drugs and testicular masses.',
    uncertainty: 'Who will have persistent tissue after puberty is hard to predict.',
    human: 'Joaquín was embarrassed. Hearing it was common made the difference.',
    closing: 'Common, temporary and worth explaining.',
  },
  founder: 'Teaching point: hormone balance (Senior Unit 2). Pairs with Kiara and Lucía for a puberty conference.',
});
