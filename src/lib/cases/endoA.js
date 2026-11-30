import { makeCase } from './kit';

// Hormones and growth cases, part A. Values are illustrative teaching values.

const H = 'Hormones & Metabolism';

export const CAMILLE_CPP = makeCase({
  code: 'CASE-083', slug: 'camille-cpp', room: 'childrens-clinic',
  title: 'Growing Up Too Soon', summary: 'Camille is 6 and already developing breasts and growing fast. Find out which clock in her brain started early.',
  specialty: 'Pediatric Endocrinology', system: H, minutes: [15, 25],
  patient: { name: 'Camille Joseph', age: 6, concern: 'Breast development and a growth spurt', interests: ['Ballet', 'Unicorns'] },
  art: 'a 6-year-old Haitian American girl in a sparkly t-shirt standing against a growth chart in a pediatric clinic while a doctor marks her height, her mother watching with a concerned smile, bright cheerful clinic',
  opening: {
    scene: 'Camille’s mom noticed small breast buds six months ago. Camille has outgrown three pairs of shoes this year and is now the tallest in first grade.',
    dialogue: 'She’s only 6. Isn’t this too early?',
    narrator: 'Puberty is run by a clock in the brain. Sometimes the clock starts early; sometimes something else is making hormones.',
    narratorRole: 'Pediatric endocrinologist',
    speaker: 'Camille’s mother',
  },
  history: {
    min: 3, speaker: 'Camille’s mother',
    q: [
      ['When did the breast changes start?', 'About six months ago, and they’re getting bigger.', 'Progression over months suggests true puberty rather than a benign variant.'],
      ['Has she grown faster than her friends?', 'She grew 9 centimeters this year.', 'Normal growth at this age is about 5 to 6 cm a year.'],
      ['Any headaches, vision changes or vomiting?', 'No.', 'Brain tumors can cause early puberty; those symptoms would worry us more.'],
      ['Has she had any vaginal bleeding?', 'No.', 'Early bleeding would mean puberty is advanced.'],
      ['Could she have gotten into estrogen creams or pills?', 'I don’t use any.', 'Outside estrogen can cause breast growth without true puberty.'],
      ['When did you start puberty?', 'Around 10.', 'Family patterns can help, but 6 is early for any family.'],
    ],
  },
  exam: {
    text: 'The endocrinologist measures Camille and checks her pubertal stage.',
    f: [['Height', 'Above the 97th percentile (was 50th at age 4)', 'high'], ['Breasts', 'Tanner stage 3 buds', 'abnormal'], ['Pubic hair', 'Tanner stage 2', 'abnormal'], ['Skin', 'No café-au-lait spots', 'normal'], ['Neurologic exam and vision', 'Normal', 'normal']],
    junior: ['What does crossing up two growth-chart lines tell you?', [
      ['Hormones are speeding up her growth', 'Right. Sex hormones cause the growth spurt of puberty.', true],
      ['She’ll be a very tall adult', 'Early puberty actually closes growth plates early, so she may end up shorter.'],
      ['Nothing; kids grow differently', 'Jumping from the 50th to the 97th percentile is not normal variation.'],
    ]],
    senior: ['How do you interpret the exam?', [
      ['Progressive precocious puberty in normal sequence with growth acceleration; suspect central (GnRH-dependent) cause', 'Correct. Normal order plus growth spurt suggests the hypothalamic clock started early.', true],
      ['Premature thelarche', 'Isolated breast buds without growth acceleration or pubic hair.'],
      ['Peripheral precocious puberty', 'Possible, but normal sequence favors central.'],
    ]],
  },
  model: {
    junior: {
      layers: [['clock', 'The brain’s puberty clock started early', 'The hypothalamus releases GnRH.'], ['pit', 'The pituitary sends signals to the ovaries', 'LH and FSH.'], ['estro', 'Ovaries make estrogen', 'The main girl puberty hormone.'], ['body', 'Breasts grow and height shoots up', 'Puberty changes.']],
      clues: [['buds', 'Breast buds', 'estro', 'Estrogen grows breast tissue.'], ['spurt', 'Grew 9 cm in a year', 'body', 'Hormone-driven growth.'], ['hair', 'Pubic hair', 'body', 'Another puberty sign.'], ['lh', 'High LH after a stimulation test', 'pit', 'The pituitary is switched on.'], ['order', 'Changes in the normal order', 'clock', 'The whole system started, just early.']],
      wrap: 'Camille’s brain started its puberty clock years early. Signals from her pituitary turned on her ovaries, and estrogen caused breast growth and a growth spurt.',
    },
    senior: {
      layers: [['gnrh', 'Premature pulsatile GnRH', 'Idiopathic in most girls.'], ['gonado', 'Rising LH and FSH', 'LH-predominant response to stimulation.'], ['sex', 'Gonadal estradiol', 'Drives secondary sex characteristics.'], ['bone', 'Advanced bone age', 'Early epiphyseal fusion threatens adult height.']],
      clues: [['seq', 'Normal pubertal sequence', 'gnrh', 'Central activation.'], ['lh', 'Stimulated LH 9.8', 'gonado', 'Pubertal response.'], ['e2', 'Estradiol elevated', 'sex', 'Ovarian activation.'], ['ba', 'Bone age 9 years', 'bone', 'Three years ahead.'], ['mri', 'Normal MRI', 'gnrh', 'Idiopathic central precocious puberty.']],
      wrap: 'Your model predicts that a GnRH agonist will pause puberty and preserve adult height.',
    },
  },
  ddx: {
    junior: { options: [
      ['cpp', 'Puberty starting too early from the brain', 'leading', 'Normal order, growth spurt, pituitary turned on.'],
      ['thel', 'Breast buds alone that go away', 'possible', 'Common in toddlers, without a growth spurt.'],
      ['estrogen', 'Estrogen from creams or pills', 'possible', 'Ask about medicines at home.'],
      ['tumor', 'A brain tumor', 'cantmiss', 'Less common in girls, but checked with MRI.'],
    ] },
    senior: { options: [
      ['cpp', 'Idiopathic central precocious puberty', 'leading', 'Most common cause in girls.'],
      ['cns', 'CNS lesion (e.g., hypothalamic hamartoma)', 'cantmiss', 'MRI in girls under 6 and all boys.'],
      ['ppp', 'Peripheral precocious puberty (e.g., McCune-Albright, ovarian cyst)', 'possible', 'Suppressed LH and FSH.'],
      ['thel', 'Premature thelarche', 'possible', 'Nonprogressive, normal growth and bone age.'],
      ['hypothy', 'Severe primary hypothyroidism', 'possible', 'Can cause precocity with slow growth.'],
    ] },
  },
  labs: { r: [
    ['Bone age', '9 years', '', 'matches age 6', 'high'],
    ['LH after GnRH stimulation', '9.8', 'IU/L', 'prepubertal under 5', 'high'],
    ['Estradiol', '28', 'pg/mL', 'prepubertal under 10', 'high'],
    ['TSH', '2.1', 'mIU/L', '0.5–4.5', 'normal'],
    ['Brain MRI', 'Normal', '', '—', 'normal'],
  ] },
  decision: {
    junior: ['What is happening to Camille?', [
      ['Her puberty clock started early; a medicine can pause it until the right age', 'Exactly. She keeps growing at a normal pace.', true],
      ['She’s just tall', 'Her hormones show puberty.'],
      ['She ate too much chicken', 'A popular myth. Food doesn’t start puberty this early.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Idiopathic CPP: GnRH agonist therapy (e.g., leuprolide) until a more typical age; monitor growth and bone age', 'Correct. Continuous GnRH stimulation paradoxically suppresses the axis.', true],
      ['Aromatase inhibitor', 'Used for peripheral causes.'],
      ['Observation only', 'Rapidly progressing puberty at 6 threatens height and well-being.'],
    ]],
    wrap: 'Camille gets a long-acting injection every few months. Her growth slows to a normal pace, and she stays in ballet class with her friends.',
  },
  debrief: {
    science: 'Puberty starts in the hypothalamus, which releases GnRH in pulses. That tells the pituitary to release LH and FSH, which wake up the ovaries or testes. Continuous GnRH-like medicine overwhelms the system and shuts it down, a surprising twist that pauses puberty.',
    pearl: 'Puberty before 8 in girls or 9 in boys needs a doctor’s visit. In boys it more often has a serious cause.',
    uncertainty: 'Researchers are studying why puberty is starting earlier on average than it did decades ago.',
    human: 'Camille felt different from her classmates. Her doctor explained her body in kid-friendly words and connected her family with support.',
    closing: 'Hormones are messengers. Healers learn who sent the message.',
  },
  founder: 'Teaching point: hypothalamic-pituitary-gonadal axis; paradox of GnRH agonists. Links to Senior Unit 2 (homeostasis and feedback).',
});

export const OWEN_CDGP = makeCase({
  code: 'CASE-084', slug: 'owen-cdgp', room: 'childrens-clinic',
  title: 'The Late Bloomer', summary: 'Callum is 14, the shortest in his grade, and hasn’t started puberty. His dad says he was the same. Learn to tell a normal variant from a problem.',
  specialty: 'Pediatric Endocrinology', system: H, minutes: [15, 25],
  patient: { name: 'Callum Murphy', age: 14, concern: 'Short and no signs of puberty', interests: ['Wrestling', 'Guitar'] },
  art: 'a 14-year-old white boy with freckles standing next to his tall father in a pediatric clinic hallway beside a height chart, the boy looking a bit self-conscious in a wrestling hoodie, a friendly endocrinologist showing a bone age x-ray on a tablet',
  opening: {
    scene: 'Callum is the shortest boy in ninth grade and his voice hasn’t changed. Teammates on the wrestling team are growing beards. His dad, now 183 cm, says he didn’t grow until 16.',
    dialogue: 'Everyone’s passing me. Is something wrong with me?',
    narrator: 'Not every child runs on the same schedule. Healers learn to recognize a slow clock that is still a normal clock.',
    narratorRole: 'Pediatric endocrinologist',
  },
  history: {
    min: 3,
    q: [
      ['How has your growth been over the years?', 'Always short, but I grow about the same each year.', 'Steady growth along a low line is reassuring.'],
      ['When did your parents go through puberty?', 'Dad grew a lot at 16 and 17. Mom got her period at 14.', 'Late puberty often runs in families.'],
      ['Can you smell things normally?', 'Yes, I can smell everything.', 'No sense of smell plus no puberty suggests Kallmann syndrome.'],
      ['Do you have belly pain, diarrhea or fatigue?', 'No.', 'Chronic illness like celiac disease or Crohn disease can delay puberty.'],
      ['Are you cutting weight for wrestling?', 'A little before matches.', 'Too little energy can delay puberty; worth discussing.'],
    ],
  },
  exam: {
    text: 'The endocrinologist examines Callum.',
    f: [['Height', '3rd percentile, growing about 5 cm a year', 'low'], ['Weight for height', 'Normal', 'normal'], ['Testes', 'Volume 3 mL (prepubertal)', 'note'], ['Smell test', 'Normal', 'normal'], ['Body proportions', 'Normal', 'normal']],
    junior: ['Why is Callum’s steady growth a good sign?', [
      ['He’s growing at a normal speed for a child who hasn’t started puberty', 'Right. Slow but steady usually means a late start, not a disease.', true],
      ['It means he’ll stay short forever', 'Late bloomers usually catch up after puberty starts.'],
      ['Steady growth doesn’t matter', 'Growth speed is one of the most useful clues.'],
    ]],
    senior: ['How do you interpret the exam?', [
      ['Constitutional delay of growth and puberty is likely: normal growth velocity, family history, no red flags', 'Correct. A delayed bone age will support it.', true],
      ['Growth hormone deficiency', 'GHD causes slow growth velocity.'],
      ['Primary testicular failure', 'Would show high LH and FSH.'],
    ]],
  },
  model: {
    junior: {
      layers: [['family', 'Late puberty runs in his family', 'His dad and mom were late too.'], ['clock', 'His puberty clock is set later', 'Still a normal clock.'], ['bones', 'His bones are “younger” than his age', 'More growing time left.'], ['catch', 'He’ll catch up later', 'His growth spurt is still coming.']],
      clues: [['dad', 'Dad grew at 16', 'family', 'Family pattern.'], ['steady', 'Grows 5 cm every year', 'clock', 'Normal speed before puberty.'], ['ba', 'Bone age 12 at age 14', 'bones', 'Growth plates are open longer.'], ['smell', 'Normal sense of smell', 'clock', 'Points away from Kallmann syndrome.'], ['testes', 'Testes still small', 'catch', 'Puberty hasn’t started yet.']],
      wrap: 'Callum inherited a late puberty clock. His bones are younger than his age, so he still has extra growing time, and his growth spurt is on its way.',
    },
    senior: {
      layers: [['gen', 'Familial timing', 'Polygenic trait.'], ['axis', 'Delayed hypothalamic activation', 'Low but normal-for-bone-age gonadotropins.'], ['ba', 'Delayed skeletal maturation', 'Bone age about 2 years behind.'], ['outcome', 'Normal adult height potential', 'Usually close to target height.']],
      clues: [['fh', 'Family history of delay', 'gen', 'Strongest predictor.'], ['lh', 'Prepubertal LH and FSH', 'axis', 'Can’t easily separate from hypogonadism, so follow over time.'], ['bone', 'Bone age 12', 'ba', 'Supports delay.'], ['gv', 'Normal growth velocity', 'outcome', 'No disease process.'], ['mph', 'Midparental height 178 cm', 'outcome', 'Expected final height.']],
      wrap: 'Your model predicts spontaneous puberty within a year or two, and normal labs for thyroid, celiac and inflammation.',
    },
  },
  ddx: {
    junior: { options: [
      ['cdgp', 'Late bloomer (constitutional delay)', 'leading', 'Family history, steady growth, young bone age.'],
      ['ghd', 'Not enough growth hormone', 'possible', 'Usually causes slow growth speed.'],
      ['ill', 'Hidden illness like celiac disease', 'possible', 'Check with blood tests.'],
      ['kall', 'A condition where puberty never starts (Kallmann)', 'cantmiss', 'Often no sense of smell. Callum smells normally.'],
    ] },
    senior: { options: [
      ['cdgp', 'Constitutional delay of growth and puberty', 'leading', 'Most common cause of delayed puberty in boys.'],
      ['hh', 'Hypogonadotropic hypogonadism', 'cantmiss', 'Kallmann, pituitary disease; persistent beyond 18 without spontaneous puberty.'],
      ['klin', 'Klinefelter syndrome', 'possible', 'Small firm testes, tall stature, high LH and FSH.'],
      ['chronic', 'Chronic disease or energy deficit', 'possible', 'Celiac, IBD, restrictive eating.'],
      ['ghd', 'Growth hormone deficiency', 'possible', 'Slow velocity, low IGF-1.'],
    ] },
  },
  labs: { r: [
    ['Bone age', '12 years', '', 'matches age 14', 'low'],
    ['LH', '0.4', 'IU/L', 'prepubertal', 'note'],
    ['Testosterone', '18', 'ng/dL', 'prepubertal', 'note'],
    ['TSH and free T4', 'Normal', '', 'normal', 'normal'],
    ['Celiac antibody (tTG-IgA)', 'Negative', '', 'negative', 'normal'],
    ['IGF-1', 'Normal for bone age', '', 'normal', 'normal'],
  ] },
  decision: {
    junior: ['What should Callum hear?', [
      ['He’s a healthy late bloomer; his growth spurt is coming, and a short course of medicine is an option if he wants', 'Exactly. Reassurance with a plan.', true],
      ['He needs growth hormone shots for years', 'His growth hormone is normal.'],
      ['Nothing can be done', 'Options exist if the wait is hard for him.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Reassurance and follow-up; offer a short course of low-dose testosterone if delay is distressing; address weight cutting', 'Correct. A brief course jump-starts puberty without reducing adult height.', true],
      ['Long-term growth hormone', 'Not indicated.'],
      ['Brain MRI', 'Not needed without red flags.'],
    ]],
    wrap: 'Callum chooses a short course of testosterone. Within a year his voice deepens and he grows 10 cm. His coach changes the team’s weight-cutting rules.',
  },
  debrief: {
    science: 'Growth plates are areas of cartilage at the ends of long bones. A bone age X-ray of the hand shows how mature they are. If bone age lags behind real age, a child has more time left to grow.',
    pearl: 'No testicular growth by 14 in boys or no breast development by 13 in girls deserves an evaluation, even if it usually turns out to be a normal late start.',
    uncertainty: 'It can be hard to tell a late bloomer from a child whose puberty won’t start on its own. Sometimes only time gives the answer.',
    human: 'Being the smallest in the locker room was hard on Callum. His doctor took that seriously, not just the lab numbers.',
    closing: 'Normal comes in many speeds.',
  },
  founder: 'Teaching point: bone age, growth velocity, familial patterns. Pair with the Kallmann syndrome case later in the library.',
});

export const BEN_GHD = makeCase({
  code: 'CASE-085', slug: 'ben-ghd', room: 'childrens-clinic',
  title: 'Falling Off the Curve', summary: 'Eli was average height until age 5. Now he’s falling further behind every year. Plot his growth and find the missing hormone.',
  specialty: 'Pediatric Endocrinology', system: H, minutes: [15, 25],
  patient: { name: 'Eli Goldberg', age: 8, concern: 'Getting shorter compared to classmates', interests: ['Lego', 'Swimming'] },
  art: 'an 8-year-old Jewish American boy with curly brown hair standing on a stadiometer in a pediatric clinic, chubby cheeks and a youthful face, a nurse reading his height, a growth chart on the wall with a line drifting downward',
  opening: {
    scene: 'Eli used to be in the middle of his class line. Now he’s at the very front, and his little sister is almost as tall. His pants from two years ago still fit.',
    dialogue: 'My sister is going to pass me.',
    narrator: 'A child who is short is different from a child who is growing too slowly. The growth chart tells the story over time.',
    narratorRole: 'Pediatric endocrinologist',
  },
  history: {
    min: 3,
    q: [
      ['How has his growth changed over time?', 'He was on the 50th percentile until 5, now he’s at the 3rd.', 'Crossing percentile lines downward is a red flag.'],
      ['Has his weight dropped too?', 'No, he’s actually a bit chubby.', 'Height slowing while weight holds steady suggests a hormone problem rather than poor nutrition.'],
      ['Any headaches or vision trouble?', 'No.', 'A tumor near the pituitary can cause hormone deficiencies.'],
      ['As a newborn, did he have low blood sugar or a small penis?', 'He had low sugar on day one.', 'Newborn hypoglycemia can be an early sign of growth hormone deficiency.'],
      ['How tall are his parents?', 'Both average height.', 'His genetic target is average.'],
    ],
  },
  exam: {
    text: 'The endocrinologist examines Eli.',
    f: [['Height', '3rd percentile; grew 3.5 cm last year', 'low'], ['Weight for height', 'Slightly high, extra fat around the belly', 'note'], ['Face', 'Youthful, round face', 'note'], ['Thyroid', 'Normal size', 'normal'], ['Visual fields', 'Normal', 'normal']],
    junior: ['Eli grew only 3.5 cm last year. Is that normal for an 8-year-old?', [
      ['No, most 8-year-olds grow about 5 to 6 cm a year', 'Right. Slow growth speed is the key clue.', true],
      ['Yes, everyone grows differently', 'Growth speed has a normal range, and he’s below it.'],
      ['It’s normal because he eats well', 'Food is only one part of growth.'],
    ]],
    senior: ['How do you interpret the growth pattern?', [
      ['Decelerating growth velocity with preserved weight gain: an endocrine cause such as GH deficiency or hypothyroidism', 'Correct. Malnutrition lowers weight first.', true],
      ['Familial short stature', 'Parents are average height, and his velocity is low.'],
      ['Constitutional delay', 'Velocity is normal in constitutional delay.'],
    ]],
  },
  model: {
    junior: {
      layers: [['pit', 'The pituitary gland makes too little growth hormone', 'A pea-sized gland under the brain.'], ['igf', 'The liver makes less of the growth messenger (IGF-1)', 'Growth hormone tells the liver to make it.'], ['plates', 'Growth plates grow slowly', 'Bones lengthen less each year.'], ['short', 'He falls off his growth curve', 'Height lags behind.']],
      clues: [['curve', 'Crossed down from 50th to 3rd', 'short', 'A change, not just short.'], ['speed', 'Only 3.5 cm last year', 'plates', 'Growth plates working slowly.'], ['chubby', 'Chubby with a young face', 'pit', 'Growth hormone also burns fat.'], ['sugar', 'Low sugar as a newborn', 'pit', 'Growth hormone helps keep sugar up in babies.'], ['lowigf', 'Low IGF-1', 'igf', 'The messenger is low.']],
      wrap: 'Eli’s pituitary isn’t making enough growth hormone. His liver makes less IGF-1, so his growth plates grow slowly and he falls off his curve.',
    },
    senior: {
      layers: [['gh', 'GH deficiency', 'Pituitary or hypothalamic.'], ['igf', 'Low IGF-1 and IGFBP-3', 'Hepatic mediators.'], ['chond', 'Reduced chondrocyte proliferation', 'At the growth plate.'], ['meta', 'Metabolic effects', 'Increased fat, hypoglycemia in infancy.']],
      clues: [['stim', 'Peak GH 4 on two stimulation tests', 'gh', 'Below the diagnostic cutoff.'], ['igfl', 'Low IGF-1', 'igf', 'Screening test.'], ['vel', 'Velocity 3.5 cm a year', 'chond', 'Growth failure.'], ['adip', 'Central adiposity', 'meta', 'GH is lipolytic.'], ['neo', 'Neonatal hypoglycemia', 'meta', 'GH counters insulin.']],
      wrap: 'Your model predicts a delayed bone age, low GH on stimulation testing and a pituitary MRI that may show a small gland.',
    },
  },
  ddx: {
    junior: { options: [
      ['ghd', 'Not enough growth hormone', 'leading', 'Slow growth, chubby, low IGF-1.'],
      ['thyroid', 'Underactive thyroid', 'possible', 'Can also slow growth; check thyroid tests.'],
      ['celiac', 'Celiac disease', 'possible', 'Can slow growth, usually with weight loss.'],
      ['tumor', 'A growth near the pituitary', 'cantmiss', 'Checked with MRI.'],
    ] },
    senior: { options: [
      ['ghd', 'Growth hormone deficiency', 'leading', 'Low velocity, low IGF-1, failed stimulation tests.'],
      ['hypo', 'Acquired hypothyroidism', 'possible', 'Normal TSH rules it out here.'],
      ['cranio', 'Craniopharyngioma', 'cantmiss', 'Headache, visual field defects, multiple deficiencies.'],
      ['cushing', 'Cushing syndrome', 'possible', 'Weight gain with growth failure.'],
      ['celiac', 'Celiac disease', 'possible', 'Screen with tTG-IgA.'],
      ['turner', 'Turner syndrome', 'unlikely', 'Only in girls.'],
    ] },
  },
  labs: { r: [
    ['IGF-1', 'Low for age', '', 'age-based', 'low'],
    ['Bone age', '6 years', '', 'matches age 8', 'low'],
    ['TSH and free T4', 'Normal', '', 'normal', 'normal'],
    ['tTG-IgA', 'Negative', '', 'negative', 'normal'],
    ['Peak GH (two stimulation tests)', '4.1', 'ng/mL', 'over 10', 'low'],
    ['Pituitary MRI', 'Small anterior pituitary, no tumor', '', '—', 'abnormal'],
  ] },
  decision: {
    junior: ['What is slowing Eli’s growth?', [
      ['His pituitary isn’t making enough growth hormone; daily or weekly shots can help him grow', 'Exactly. Many kids catch up a lot.', true],
      ['He needs to eat more', 'He gains weight fine; it’s a hormone issue.'],
      ['Nothing; he’ll grow later', 'His growth hormone is truly low.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Isolated GH deficiency: recombinant growth hormone, monitor growth, IGF-1 and other pituitary hormones over time', 'Correct.', true],
      ['Observation', 'Treatment works best when started early.'],
      ['Testosterone', 'Not the deficient hormone.'],
    ]],
    wrap: 'Eli starts growth hormone. He grows 10 cm in the first year. His sister still teases him, but now he can reach the top shelf of his Lego cabinet.',
  },
  debrief: {
    science: 'Growth hormone from the pituitary tells the liver to make IGF-1, which signals cartilage cells in growth plates to divide. Growth hormone also raises blood sugar and burns fat, which is why children who lack it may be chubby and, as babies, may have low sugar.',
    pearl: 'Plot height every visit. A child crossing percentiles downward needs a closer look even if they are not very short yet.',
    uncertainty: 'Growth hormone stimulation tests aren’t perfect; some children with normal hormone levels fail them.',
    human: 'Eli worried about shots. Learning to give them himself made him proud.',
    closing: 'A growth chart is a story told in dots. Healers read the plot.',
  },
  founder: 'Teaching point: growth velocity versus height, IGF-1 axis. Junior Unit 2 extension.',
});

export const TASHA_PRL = makeCase({
  code: 'CASE-086', slug: 'tasha-prolactinoma', room: 'reproductive-health-clinic', seniorOnly: true,
  title: 'Missed Periods and Headaches', summary: 'Tasha hasn’t had a period in five months and has milky discharge from her breasts. She isn’t pregnant. Follow a hormone from the pituitary to the ovary.',
  specialty: 'Adolescent Medicine', system: 'Hormones & Metabolism', minutes: [20, 30],
  patient: { name: 'Tasha Bennett', age: 17, concern: 'No periods, headaches and breast discharge', interests: ['Track', 'Student government'] },
  art: 'a 17-year-old Black teenage girl in a track jacket sitting in a calm reproductive health clinic consultation room talking with a female doctor who holds a simple diagram of the pituitary gland, warm natural light, respectful and private',
  opening: {
    scene: 'Tasha’s periods were regular until five months ago, then stopped. She’s had headaches behind her eyes, and recently noticed milky discharge from both breasts.',
    dialogue: 'I took three pregnancy tests. All negative. What’s going on?',
    narrator: 'Missed periods have a long list of causes. The first test is always a pregnancy test. Then follow the hormones.',
    narratorRole: 'Adolescent medicine physician',
  },
  history: {
    min: 3,
    q: [
      ['Could you be pregnant?', 'No, and the tests were negative.', 'Pregnancy is the most common cause of missed periods and is always checked first.'],
      ['Do you take any medicines?', 'No. I stopped an antipsychotic my old doctor tried a year ago.', 'Some medicines raise prolactin; she stopped this one long ago.'],
      ['Have you lost weight or been training harder?', 'No, same as always.', 'Low energy intake and heavy training can stop periods.'],
      ['Any vision changes?', 'I bump into things on the sides sometimes.', 'A pituitary mass can press on the optic nerves and narrow side vision.'],
      ['Do you feel cold, tired or constipated?', 'No.', 'Low thyroid can raise prolactin.'],
    ],
  },
  exam: {
    text: 'The doctor examines Tasha with a chaperone present.',
    f: [['Breasts', 'Milky discharge from both sides when pressed', 'abnormal'], ['Visual fields', 'Reduced side vision in both eyes', 'abnormal'], ['Thyroid', 'Normal', 'normal'], ['Weight', 'Stable, normal', 'normal'], ['Skin', 'No acne or extra hair', 'normal']],
    junior: ['What kind of discharge is milky breast discharge when someone isn’t pregnant or nursing?', [
      ['A sign that a milk-making hormone (prolactin) is too high', 'Right. Prolactin tells the breasts to make milk.', true],
      ['An infection', 'Infections cause pus and pain.'],
      ['Normal during exercise', 'This needs a check.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Galactorrhea with secondary amenorrhea and bitemporal visual field loss: hyperprolactinemia from a pituitary macroadenoma', 'Correct. The optic chiasm sits just above the pituitary.', true],
      ['PCOS', 'PCOS causes irregular periods and androgen excess, not galactorrhea and visual loss.'],
      ['Functional hypothalamic amenorrhea', 'No weight change or training increase.'],
    ]],
  },
  model: {
    junior: {
      layers: [['tumor', 'A small, noncancerous growth in the pituitary', 'It makes extra prolactin.'], ['prl', 'Too much prolactin', 'The milk hormone.'], ['block', 'Prolactin blocks the period signal', 'The brain stops sending signals to the ovaries.'], ['press', 'The growth presses on eye nerves', 'Side vision narrows.']],
      clues: [['milk', 'Milky discharge', 'prl', 'Prolactin making milk.'], ['noperiod', 'No period for 5 months', 'block', 'Ovaries aren’t being signaled.'], ['side', 'Bumps into things on the sides', 'press', 'The optic nerves cross right above the pituitary.'], ['head', 'Headaches', 'tumor', 'A growing mass.'], ['preg', 'Negative pregnancy tests', 'tumor', 'Points to another cause.']],
      wrap: 'A benign growth in Tasha’s pituitary makes too much prolactin. Prolactin makes milk and shuts off her period signal, and the growth presses on the nerves for her side vision.',
    },
    senior: {
      layers: [['lacto', 'Lactotroph adenoma', 'Benign pituitary tumor.'], ['prl', 'Hyperprolactinemia', 'Level correlates with tumor size.'], ['gnrh', 'GnRH suppression', 'Low LH and FSH.'], ['chiasm', 'Optic chiasm compression', 'Bitemporal hemianopia.']],
      clues: [['level', 'Prolactin 240 ng/mL', 'prl', 'Very high; typical of prolactinoma.'], ['mri', '1.4 cm pituitary mass', 'lacto', 'Macroadenoma.'], ['amen', 'Secondary amenorrhea', 'gnrh', 'Hypogonadotropic.'], ['vf', 'Bitemporal field loss', 'chiasm', 'Mass effect.'], ['tsh', 'Normal TSH', 'lacto', 'Excludes hypothyroidism.']],
      wrap: 'Your model predicts tumor shrinkage and return of periods on a dopamine agonist, because dopamine normally restrains prolactin.',
    },
  },
  ddx: {
    junior: { options: [
      ['prl', 'A pituitary growth making extra prolactin', 'leading', 'Milk discharge, no periods, vision changes.'],
      ['preg', 'Pregnancy', 'possible', 'Always checked first; her tests are negative.'],
      ['stress', 'Stress or training', 'possible', 'Can stop periods but not cause milk or vision loss.'],
      ['thyroid', 'Thyroid problem', 'possible', 'Low thyroid can raise prolactin.'],
    ] },
    senior: { options: [
      ['prlma', 'Prolactin-secreting macroadenoma', 'leading', 'Very high prolactin with mass effect.'],
      ['stalk', 'Stalk compression by a nonfunctioning tumor', 'possible', 'Prolactin usually under 100.'],
      ['drug', 'Medication-induced hyperprolactinemia', 'possible', 'Antipsychotics; she stopped long ago.'],
      ['hypothy', 'Primary hypothyroidism', 'possible', 'TRH stimulates prolactin.'],
      ['preg', 'Pregnancy', 'cantmiss', 'Always exclude.'],
    ] },
  },
  labs: { r: [
    ['Urine hCG', 'Negative', '', 'negative', 'normal'],
    ['Prolactin', '240', 'ng/mL', 'under 25', 'high'],
    ['TSH', '1.9', 'mIU/L', '0.5–4.5', 'normal'],
    ['LH and FSH', 'Low', '', 'normal', 'low'],
    ['Pituitary MRI', '1.4 cm mass touching the optic chiasm', '', '—', 'abnormal'],
  ] },
  decision: {
    junior: ['What should Tasha’s plan be?', [
      ['A pill that shrinks the growth and lowers prolactin, with eye checks', 'Exactly. Most of these shrink without surgery.', true],
      ['Brain surgery right away', 'Medicine usually works first.'],
      ['Birth control pills to bring back periods', 'That doesn’t fix the cause.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Prolactinoma: dopamine agonist (cabergoline), repeat visual fields and MRI; surgery only if it fails', 'Correct.', true],
      ['Transsphenoidal surgery first', 'Medical therapy is first-line even with visual loss.'],
      ['Observation', 'Visual compromise needs treatment.'],
    ]],
    wrap: 'On cabergoline, Tasha’s prolactin falls, her side vision returns within weeks and her period comes back in three months. She runs her best season yet.',
  },
  debrief: {
    science: 'The pituitary sits in a bony cup just below the optic chiasm, where nerves from the inner half of each eye cross. Prolactin makes milk; dopamine from the brain normally holds prolactin in check. High prolactin quiets the hormones that run the menstrual cycle.',
    pearl: 'Missed periods: pregnancy test first, then prolactin, thyroid and FSH.',
    uncertainty: 'How long medicine should continue after a tumor shrinks varies from person to person.',
    human: 'Tasha was afraid to talk about breast discharge. A private, respectful visit made it easier.',
    closing: 'A tiny gland can change the whole body. Healers trace the messenger back to its source.',
  },
  founder: 'Senior track. Teaching point: pituitary anatomy and the optic chiasm; dopamine inhibition of prolactin; amenorrhea workup. Chaperone and privacy modeled.',
});

export const NEWBORN_CH = makeCase({
  code: 'CASE-087', slug: 'newborn-cong-hypothyroid', room: 'newborn-nursery',
  title: 'A Quiet Baby', summary: 'Baby Santiago’s newborn screen shows a very high TSH. He looks fine now. Learn why every week matters for a baby’s brain.',
  specialty: 'Pediatric Endocrinology', system: 'Newborn', minutes: [15, 25],
  patient: { name: 'Santiago Lopez', age: '5 days', concern: 'Abnormal newborn screen (thyroid)', interests: [] },
  art: 'a 5-day-old Latino baby boy sleeping peacefully in his father’s arms in a pediatric endocrine clinic, a small heel bandage on his foot, a nurse explaining a paper lab report, gentle morning light',
  opening: {
    scene: 'Five days after Santiago went home, the state lab called: his screen showed a very high TSH. His parents bring him in. He sleeps a lot and is a “good, quiet baby.”',
    dialogue: 'He hardly ever cries. We thought we got lucky.',
    narrator: 'Thyroid hormone builds the newborn brain. Treating within the first two weeks protects a child’s intelligence for life.',
    narratorRole: 'Pediatric endocrinologist',
    speaker: 'Santiago’s father',
  },
  history: {
    min: 3, speaker: 'Santiago’s parents',
    q: [
      ['How is he feeding?', 'He falls asleep at the breast a lot.', 'Sleepiness and poor feeding are early, subtle signs.'],
      ['How often does he poop?', 'Only every two or three days.', 'Constipation is a sign of low thyroid.'],
      ['Has he been yellow?', 'Still a little yellow.', 'Prolonged jaundice is another clue.'],
      ['Did Mom take thyroid medicines during pregnancy?', 'No.', 'Maternal antithyroid drugs or antibodies can cause temporary hypothyroidism.'],
      ['Does anyone in the family have thyroid disease?', 'Not that we know.', 'Most congenital cases aren’t inherited.'],
    ],
  },
  exam: {
    text: 'The endocrinologist examines Santiago.',
    f: [['Temperature', '36.4 °C', 'note'], ['Soft spot at the back of the head', 'Large posterior fontanelle', 'abnormal'], ['Tongue', 'Slightly large', 'note'], ['Belly button', 'Small umbilical hernia', 'note'], ['Skin', 'Mild jaundice, dry', 'abnormal'], ['Tone', 'A little floppy', 'note']],
    junior: ['Santiago looks fairly normal. Why treat right away?', [
      ['Thyroid hormone is needed for his brain to grow; waiting causes lasting harm', 'Right. Treating early lets him develop normally.', true],
      ['Wait until he looks sick', 'By then, brain development may already be affected.'],
      ['Babies don’t need thyroid hormone', 'They need it more than anyone.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Congenital hypothyroidism with subtle signs; confirm with serum TSH and free T4 and start levothyroxine the same day', 'Correct. Don’t delay treatment for imaging.', true],
      ['Normal newborn; repeat screen in a month', 'Every week of delay matters.'],
      ['Transient hypothyroidism; observe', 'Can’t assume transient; treat and reassess at age 3.'],
    ]],
  },
  model: {
    junior: {
      layers: [['gland', 'His thyroid gland didn’t form properly', 'Missing or in the wrong place.'], ['low', 'Too little thyroid hormone', 'The body’s speed control is low.'], ['tsh', 'The pituitary shouts louder (high TSH)', 'Trying to wake up the thyroid.'], ['slow', 'Everything runs slow', 'Sleepy, constipated, jaundiced.']],
      clues: [['screen', 'Very high TSH on screen', 'tsh', 'The pituitary is pushing hard.'], ['scan', 'Thyroid tissue under the tongue', 'gland', 'It never moved down to the neck.'], ['sleepy', 'Very sleepy, rarely cries', 'slow', 'Low hormone slows the body.'], ['poop', 'Poops every 2 to 3 days', 'slow', 'Slow gut.'], ['t4', 'Low free T4', 'low', 'Not enough hormone.']],
      wrap: 'Santiago’s thyroid gland didn’t move to the right place, so it can’t make enough hormone. His pituitary pushes hard with high TSH, and his body runs slow.',
    },
    senior: {
      layers: [['dysgen', 'Thyroid dysgenesis', 'Agenesis, hypoplasia or ectopy; most common cause.'], ['t4', 'Low T4', 'Inadequate hormone production.'], ['fb', 'Loss of negative feedback', 'TSH rises.'], ['cns', 'Impaired neurodevelopment', 'Myelination and neuronal migration depend on T4.']],
      clues: [['ectopic', 'Lingual thyroid on scan', 'dysgen', 'Ectopic gland.'], ['lowt4', 'Free T4 0.4', 't4', 'Low.'], ['hightsh', 'TSH 180', 'fb', 'Compensatory.'], ['font', 'Large posterior fontanelle', 'cns', 'Delayed bone maturation.'], ['hernia', 'Umbilical hernia, macroglossia', 't4', 'Myxedematous features.']],
      wrap: 'Your model predicts normalization of TSH within weeks on levothyroxine and normal development if treatment starts within two weeks of life.',
    },
  },
  ddx: {
    junior: { options: [
      ['ch', 'Low thyroid from birth', 'leading', 'Very high TSH and low thyroid hormone.'],
      ['error', 'A lab mistake', 'possible', 'Always confirmed with a blood test.'],
      ['jaundice', 'Normal newborn jaundice', 'possible', 'Common, but doesn’t explain the thyroid tests.'],
      ['temp', 'Temporary low thyroid', 'possible', 'Some babies get better, but they still need treatment now.'],
    ] },
    senior: { options: [
      ['dysgen', 'Congenital hypothyroidism from dysgenesis', 'leading', 'Ectopic gland on scan.'],
      ['dyshorm', 'Dyshormonogenesis', 'possible', 'Normal or large gland that can’t make hormone; inherited.'],
      ['transient', 'Transient hypothyroidism (maternal antibodies, iodine)', 'possible', 'Reassessed at 3 years.'],
      ['central', 'Central hypothyroidism', 'possible', 'Low TSH and low T4; missed by TSH-based screens.'],
    ] },
  },
  labs: { both: true, r: [
    ['Serum TSH', '180', 'mIU/L', '1–20 in the first weeks', 'high'],
    ['Free T4', '0.4', 'ng/dL', '0.9–2.3', 'low'],
    ['Thyroid scan', 'Thyroid tissue at the base of the tongue only', '', '—', 'abnormal'],
    ['Total bilirubin', '8.2', 'mg/dL', 'varies by age in hours', 'note'],
  ] },
  decision: {
    junior: ['What does Santiago need?', [
      ['A small thyroid pill every day, crushed in a little milk, starting today', 'Exactly. With treatment he’ll grow and learn normally.', true],
      ['Surgery to move his thyroid', 'Not needed; the pill replaces the hormone.'],
      ['Wait and recheck in a month', 'Every week matters for his brain.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Start levothyroxine about 10 to 15 mcg/kg/day today; recheck TSH and free T4 in 2 weeks; avoid giving with soy or iron', 'Correct.', true],
      ['Delay treatment until an ultrasound is done', 'Imaging should never delay therapy.'],
      ['Liquid T3', 'Levothyroxine (T4) is standard.'],
    ]],
    wrap: 'Santiago starts levothyroxine the same day. Two weeks later he is awake more, feeding better and pooping daily. At 3 he is talking up a storm.',
  },
  debrief: {
    science: 'The thyroid gland forms at the base of the tongue and moves down to the neck before birth. If it doesn’t form or doesn’t move, the baby can’t make enough thyroid hormone. Before newborn screening, this was one of the most common preventable causes of intellectual disability.',
    pearl: 'A “good, quiet baby” with prolonged jaundice, constipation and a big tongue may have low thyroid. Newborn screening catches most cases first.',
    uncertainty: 'Some babies have mild TSH elevations that may not need lifelong treatment. Doctors reassess around age 3.',
    human: 'Santiago’s parents felt overwhelmed. A one-page daily plan and a refrigerator chart made the routine easy.',
    closing: 'Newborn screening is one of public health’s quiet miracles.',
  },
  founder: 'Teaching point: thyroid embryology; feedback (high TSH, low T4); newborn screening. Pairs with the thyroglossal duct cyst case.',
});
