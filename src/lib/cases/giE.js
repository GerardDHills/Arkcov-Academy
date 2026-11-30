import { makeCase } from './kit';

// Digestive system cases, part E: caustic injury, esophagus, stomach, dehydration and gallstones. Values are illustrative teaching values.

const GI = 'Digestive System';

export const CAUSTIC = makeCase({
  code: 'CASE-228', slug: 'caustic', room: 'emergency-department', emergency: true,
  title: 'The Drain Cleaner Bottle', summary: 'Three-year-old Lukas drank from an unlabeled cup of drain cleaner in the garage. He’s drooling and crying. His mouth looks fine, but that doesn’t mean his esophagus is.',
  specialty: 'Pediatric Emergency Medicine and Gastroenterology', system: 'Emergency & Resuscitation', minutes: [15, 25],
  patient: { name: 'Lukas Varga', age: 3, concern: 'Drooling and crying after drinking drain cleaner', interests: ['Tool sets', 'Garbage trucks'] },
  art: 'a 3-year-old Hungarian American boy drooling and upset on his mother’s lap in an emergency department, a plastic cup and a drain cleaner bottle in a clear bag on the counter, a doctor checking his mouth with a light',
  opening: {
    scene: 'Lukas’s dad poured drain cleaner into a plastic cup in the garage to measure it. Lukas grabbed it and took a sip before anyone could stop him. He spat some out and started crying, drooling and refusing to swallow. It was 40 minutes ago.',
    dialogue: 'I turned around for one second.',
    narrator: 'Strong alkalis cause deep burns quickly. A normal-looking mouth doesn’t rule out a serious esophageal burn.',
    narratorRole: 'Pediatric emergency physician',
    speaker: 'Lukas’s mother',
  },
  history: {
    min: 3, speaker: 'Lukas’s mother',
    q: [
      ['What exactly did he drink?', 'Drain cleaner. We brought the bottle.', 'Product identity: strong alkali.'],
      ['How much?', 'One sip; he spat some out.', 'Even small amounts can burn.'],
      ['Did he vomit?', 'Once.', 'Re-exposes the esophagus.'],
      ['Any trouble breathing or noisy breathing?', 'No.', 'Airway injury check.'],
      ['Did anyone try to make him vomit or drink something to neutralize it?', 'We gave him a little water.', 'Never induce vomiting or neutralize.'],
    ],
  },
  exam: {
    text: 'The emergency physician examines Lukas.',
    f: [['Mouth', 'Mild redness on lips, no white burns', 'note'], ['Drooling', 'Yes', 'abnormal'], ['Swallowing', 'Refuses', 'abnormal'], ['Breathing', 'Quiet, no stridor', 'normal'], ['Chest and belly', 'Normal', 'normal']],
    junior: ['Why don’t doctors make him vomit?', [
      ['The chemical would burn the food pipe a second time coming back up', 'Right.', true],
      ['It doesn’t work', 'It’s also harmful.'],
      ['He’s too young', 'It’s harmful at any age.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Symptomatic alkali caustic ingestion (drooling, dysphagia, vomiting): needs endoscopy within 12 to 24 hours regardless of oral findings', 'Correct.', true],
      ['Minor ingestion; discharge', 'Symptoms predict injury.'],
      ['Treat with acid to neutralize', 'Causes heat and more injury.'],
    ]],
  },
  model: {
    junior: {
      layers: [['alkali', 'Drain cleaner is a strong base (lye)', 'Very caustic.'], ['melt', 'It melts tissue deeply', 'Liquefactive injury.'], ['esoph', 'The food pipe gets burned', 'Even if the mouth looks okay.'], ['scar', 'Burns can scar and narrow the pipe later', 'Strictures.']],
      clues: [['bottle', 'Drain cleaner bottle', 'alkali', 'Strong base.'], ['drool', 'Drooling', 'esoph', 'Painful to swallow.'], ['vomit', 'Vomited', 'esoph', 'More exposure.'], ['mouth', 'Mouth looks fine', 'esoph', 'Can be misleading.'], ['scope', 'Burns on endoscopy', 'melt', 'Confirmed.']],
      wrap: 'Drain cleaner is a strong base that melts tissue. It burned Lukas’s food pipe even though his mouth looks fine, and deep burns can scar and narrow the pipe later.',
    },
    senior: {
      layers: [['liq', 'Liquefactive necrosis', 'Alkalis penetrate deeply.'], ['grade', 'Zargar grading on endoscopy', 'Guides management.'], ['acute', 'Acute risks', 'Perforation, airway edema, mediastinitis.'], ['late', 'Late complications', 'Strictures (weeks), cancer risk (decades).']],
      clues: [['ph', 'Product pH over 12', 'liq', 'High risk.'], ['symptoms', 'Drooling, dysphagia, vomiting', 'grade', 'Predict injury.'], ['egd', 'Grade 2a burns', 'grade', 'Moderate.'], ['xr', 'No free air', 'acute', 'No perforation.'], ['airway', 'No stridor', 'acute', 'Airway OK.']],
      wrap: 'Your model predicts healing with supportive care and close follow-up for strictures, which may need dilation.',
    },
  },
  ddx: {
    junior: { options: [
      ['caustic', 'Chemical burn of the food pipe', 'leading', 'Drank drain cleaner, drooling.'],
      ['minor', 'No real injury', 'possible', 'Can’t be sure without a scope.'],
      ['airway', 'Airway burn', 'cantmiss', 'Watch breathing.'],
    ] },
    senior: { options: [
      ['ce', 'Caustic esophageal injury', 'leading', 'Classic.'],
      ['perf', 'Perforation', 'cantmiss', 'Chest pain, free air.'],
      ['airway', 'Supraglottic edema', 'cantmiss', 'Stridor, voice change.'],
      ['none', 'No significant injury', 'possible', 'Asymptomatic small ingestions.'],
    ] },
  },
  labs: { r: [
    ['Chest and abdominal X-ray', 'No free air', '', '—', 'normal'],
    ['Endoscopy (12 hours)', 'Superficial ulcers and exudate in esophagus (grade 2a)', '', '—', 'abnormal'],
  ] },
  decision: {
    junior: ['What helps Lukas, and what prevents this?', [
      ['No vomiting, careful observation, a scope to look at the burns, and keeping chemicals in their original locked containers', 'Exactly.', true],
      ['Milk to neutralize it', 'Don’t neutralize.'],
      ['Go home, he looks fine', 'Symptoms mean injury.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['NPO, IV fluids, airway assessment, endoscopy within 12 to 24 hours, PPI, advance diet by grade, follow-up esophagram at 3 weeks for stricture; poison control and injury prevention counseling', 'Correct.', true],
      ['Induce emesis', 'Contraindicated.'],
      ['Blind NG tube placement', 'Risk of perforation.'],
    ]],
    wrap: 'Lukas’s grade 2a burns heal with a PPI and soft diet. A follow-up study shows a mild narrowing that needs one dilation. His family locks up all chemicals in original bottles.',
  },
  debrief: {
    science: 'Strong alkalis dissolve proteins and fats, so they penetrate deep into tissue. The esophagus is often hit hardest. As burns heal, scar tissue can narrow the food pipe weeks later.',
    pearl: 'Caustic ingestion with drooling, vomiting or refusal to swallow needs endoscopy, even if the mouth looks normal. Never induce vomiting or try to neutralize.',
    uncertainty: 'Steroids to prevent strictures remain controversial.',
    human: 'Lukas’s dad felt crushing guilt. The team focused on what helps now and on prevention.',
    closing: 'Prevention is the best treatment for poisoning.',
  },
  founder: 'Teaching point: acid vs alkali injury, poison prevention. Pairs with Rory (button battery, CASE-227).',
});

export const EOE = makeCase({
  code: 'CASE-229', slug: 'eoe', room: 'childrens-clinic',
  title: 'Food That Gets Stuck', summary: 'Fourteen-year-old Ellis chews forever, drinks water with every bite and once needed a scope to remove stuck chicken. He has asthma and eczema.',
  specialty: 'Pediatric Gastroenterology', system: GI, minutes: [15, 25],
  patient: { name: 'Ellis Hartwell', age: 14, concern: 'Food getting stuck when swallowing', interests: ['Marching band', 'Rock climbing'] },
  art: 'a 14-year-old white teen boy in a children’s clinic holding a glass of water, a plate with small cut pieces of chicken, a gastroenterologist showing an endoscopy image of the esophagus with rings and white specks',
  opening: {
    scene: 'Ellis has always been a slow eater. He cuts food tiny, drinks water with every bite and avoids steak and bread. Last month a piece of chicken got stuck and needed emergency endoscopy to remove. He has asthma, eczema and seasonal allergies.',
    dialogue: 'I thought everyone had to drink water to swallow.',
    narrator: 'Allergic inflammation can also affect the esophagus, making it stiff and narrow.',
    narratorRole: 'Pediatric gastroenterologist',
  },
  history: {
    min: 3,
    q: [
      ['How long has swallowing been hard?', 'As long as I can remember.', 'Chronic.'],
      ['What do you do to help food go down?', 'Tiny bites, lots of water.', 'Adaptive behaviors hide symptoms.'],
      ['Any heartburn?', 'Sometimes.', 'Overlaps with GERD.'],
      ['Any allergies?', 'Asthma, eczema, hay fever.', 'Atopy.'],
      ['Did acid medicine help?', 'Not really.', 'Clue.'],
    ],
  },
  exam: {
    text: 'The gastroenterologist examines Ellis.',
    f: [['Growth', 'Normal', 'normal'], ['Skin', 'Mild eczema', 'note'], ['Lungs', 'Clear', 'normal']],
    junior: ['Why might Ellis drink water with every bite?', [
      ['His food pipe is stiff and narrow, so water helps food slide down', 'Right. He adapted without realizing.', true],
      ['He’s thirsty', 'Not the reason.'],
      ['Habit only', 'It’s a coping strategy.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Eosinophilic esophagitis presenting with dysphagia and food impaction in an atopic teen', 'Correct. Confirm on biopsy.', true],
      ['GERD', 'Can cause eosinophils, but impaction and atopy favor EoE.'],
      ['Achalasia', 'Liquids and solids, regurgitation.'],
    ]],
  },
  model: {
    junior: {
      layers: [['allergy', 'His immune system reacts to foods', 'Allergic type.'], ['eos', 'Eosinophils fill the esophagus lining', 'Inflammation.'], ['stiff', 'The esophagus becomes stiff with rings', 'Scarring.'], ['stuck', 'Food gets stuck', 'Dysphagia.']],
      clues: [['atopy', 'Asthma, eczema, allergies', 'allergy', 'Atopic.'], ['water', 'Water with every bite', 'stiff', 'Adaptation.'], ['impaction', 'Chicken stuck', 'stuck', 'Impaction.'], ['rings', 'Rings and furrows on scope', 'stiff', 'Remodeling.'], ['biopsy', 'Many eosinophils on biopsy', 'eos', 'Diagnosis.']],
      wrap: 'Ellis’s immune system reacts to foods in an allergic way. Eosinophils fill his esophagus lining, making it stiff and ringed, so food gets stuck.',
    },
    senior: {
      layers: [['th2', 'Type 2 inflammation (IL-13, IL-5)', 'Food antigen driven.'], ['eosl', '15 or more eosinophils per HPF', 'Diagnostic threshold.'], ['remodel', 'Fibrostenotic remodeling', 'Rings, strictures.'], ['triggers', 'Common triggers', 'Milk, wheat, egg, soy.']],
      clues: [['bx', '60 eos/hpf', 'eosl', 'Diagnostic.'], ['endo', 'Rings, furrows, white exudates', 'remodel', 'Classic.'], ['fi', 'Food impaction', 'remodel', 'Fibrostenosis.'], ['ppi', 'Poor PPI response', 'th2', 'Not GERD alone.'], ['atopyl', 'Atopic history', 'th2', 'Shared pathways.']],
      wrap: 'Your model predicts response to swallowed topical steroids, PPI, dietary elimination or dupilumab, confirmed by repeat biopsy.',
    },
  },
  ddx: {
    junior: { options: [
      ['eoe', 'Allergic inflammation of the food pipe (EoE)', 'leading', 'Food stuck, allergies.'],
      ['gerd', 'Acid reflux', 'possible', 'Some heartburn.'],
      ['stricture', 'Narrowing from another cause', 'possible', 'Scope tells.'],
    ] },
    senior: { options: [
      ['eoe', 'Eosinophilic esophagitis', 'leading', 'Classic.'],
      ['gerd', 'GERD', 'possible', 'pH study.'],
      ['ach', 'Achalasia', 'possible', 'Manometry.'],
      ['ring', 'Schatzki ring', 'unlikely', 'Older adults.'],
    ] },
  },
  labs: { r: [
    ['Endoscopy', 'Rings, linear furrows, white specks', '', '—', 'abnormal'],
    ['Esophageal biopsies', '60 eosinophils per high-power field', '', '<15', 'high'],
    ['Peripheral eosinophils', 'Mildly high', '', 'normal', 'note'],
  ] },
  decision: {
    junior: ['What helps Ellis swallow better?', [
      ['Medicine that calms the inflammation (swallowed steroid or another option) and possibly removing trigger foods, with follow-up scopes', 'Exactly.', true],
      ['Just drink more water', 'Doesn’t treat the cause.'],
      ['Surgery to remove the esophagus', 'Not needed.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Shared decision among PPI, swallowed topical steroid (budesonide or fluticasone), empiric elimination diet (start with milk), or dupilumab; repeat endoscopy at 8 to 12 weeks; dilation for strictures; dietitian support', 'Correct.', true],
      ['Skin prick tests to choose diet', 'Poorly predictive for EoE.'],
      ['Treat only during impactions', 'Disease is chronic.'],
    ]],
    wrap: 'Ellis starts swallowed budesonide. Repeat biopsies show far fewer eosinophils, and he eats a burger without water for the first time.',
  },
  debrief: {
    science: 'In eosinophilic esophagitis, an allergic immune response to foods draws eosinophils into the esophagus. Ongoing inflammation leads to stiffness, rings and narrowing.',
    pearl: 'Food impaction or slow eating with lots of water in an atopic child: think EoE. Biopsy is needed to diagnose it.',
    uncertainty: 'Which treatment is best first depends on preference; long-term outcomes are still being studied.',
    human: 'Ellis never realized his eating was unusual. Naming it helped him advocate for himself.',
    closing: 'People adapt so well that symptoms can hide in habits.',
  },
  founder: 'Teaching point: type 2 inflammation beyond skin and lungs. Pairs with Kiri (eczema), Mateja (rhinitis).',
});

export const H_PYLORI = makeCase({
  code: 'CASE-230', slug: 'h-pylori', room: 'childrens-clinic',
  title: 'Burning Belly and Black Stools', summary: 'Twelve-year-old Ana Lucía has burning upper belly pain that wakes her at night, and her stools turned black yesterday. Her family emigrated from Peru, where her uncle had a stomach ulcer.',
  specialty: 'Pediatric Gastroenterology', system: GI, minutes: [15, 25],
  patient: { name: 'Ana Lucía Quispe', age: 12, concern: 'Burning belly pain and black stools', interests: ['Volleyball', 'Knitting'] },
  art: 'a 12-year-old Peruvian American girl holding her upper belly in a children’s clinic, pale, a gastroenterologist showing an endoscopy image of a small ulcer, her grandmother nearby with knitting',
  opening: {
    scene: 'Ana Lucía has had burning pain just under her breastbone for two months, worse when hungry and waking her at night. Yesterday her stools were black and sticky. She’s been tired. She took ibuprofen often for volleyball injuries.',
    dialogue: 'It burns like something is eating my stomach.',
    narrator: 'Black stools mean bleeding high in the gut. In children, ulcers are less common and need a cause.',
    narratorRole: 'Pediatric gastroenterologist',
  },
  history: {
    min: 3,
    q: [
      ['What color are your stools?', 'Black and sticky.', 'Melena: upper GI bleed.'],
      ['Do you take ibuprofen?', 'Often, for volleyball pain.', 'NSAIDs cause ulcers.'],
      ['Does eating change the pain?', 'It hurts more when I’m hungry.', 'Duodenal ulcer pattern.'],
      ['Has anyone in the family had ulcers or stomach cancer?', 'My uncle had an ulcer.', 'H. pylori clusters in families.'],
      ['Any dizziness?', 'When I stand.', 'Blood loss.'],
    ],
  },
  exam: {
    text: 'The gastroenterologist examines Ana Lucía.',
    f: [['Color', 'Pale', 'abnormal'], ['Heart rate', '112, rises on standing', 'high'], ['Upper belly', 'Tender in the middle', 'abnormal'], ['Rectal', 'Black stool', 'abnormal']],
    junior: ['Why is black stool a warning sign?', [
      ['It means blood from high in the gut, digested on its way down', 'Right.', true],
      ['It’s from iron pills only', 'Iron can darken stool, but she isn’t taking any.'],
      ['It’s normal', 'Not sticky black stool.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Bleeding duodenal ulcer, likely from H. pylori with NSAID use', 'Correct.', true],
      ['Functional dyspepsia', 'Melena and anemia exclude this.'],
      ['Meckel diverticulum', 'Usually painless with red or maroon blood.'],
    ]],
  },
  model: {
    junior: {
      layers: [['bug', 'H. pylori bacteria live in the stomach lining', 'Often caught in childhood.'], ['weaken', 'They weaken the protective lining', 'And increase acid.'], ['nsaid', 'Ibuprofen weakens it more', 'Less protection.'], ['ulcer', 'Acid burns an ulcer that bleeds', 'Black stools.']],
      clues: [['family', 'Uncle had an ulcer', 'bug', 'Family spread.'], ['ibu', 'Frequent ibuprofen', 'nsaid', 'Extra risk.'], ['hungry', 'Pain when hungry', 'ulcer', 'Duodenal pattern.'], ['black', 'Black stool', 'ulcer', 'Bleeding.'], ['biopsy', 'Bacteria on biopsy', 'bug', 'Confirms.']],
      wrap: 'H. pylori bacteria live in Ana Lucía’s stomach lining and weaken its protection. Frequent ibuprofen weakened it more, so acid burned an ulcer that bled, turning her stools black.',
    },
    senior: {
      layers: [['hp', 'H. pylori colonization', 'Urease, antral gastritis.'], ['gastrin', 'Increased gastrin and acid', 'Duodenal ulcer.'], ['pg', 'NSAID prostaglandin inhibition', 'Mucosal defense.'], ['bleed', 'Ulcer bleeding', 'Melena.']],
      clues: [['egd', 'Duodenal ulcer with visible vessel', 'bleed', 'Source.'], ['rut', 'Rapid urease test positive', 'hp', 'Diagnosis.'], ['hist', 'Antral nodularity, organisms on histology', 'hp', 'Confirmation.'], ['hb', 'Hb 8.1', 'bleed', 'Blood loss.'], ['bun', 'BUN high', 'bleed', 'Upper GI blood digestion.']],
      wrap: 'Your model predicts ulcer healing with endoscopic hemostasis, PPI and eradication therapy guided by antibiotic resistance testing, and stopping NSAIDs.',
    },
  },
  ddx: {
    junior: { options: [
      ['ulcer', 'Bleeding stomach ulcer', 'leading', 'Burning pain, black stools.'],
      ['gastritis', 'Inflamed stomach without ulcer', 'possible', 'Less likely to bleed this much.'],
      ['iron', 'Dark stools from iron', 'unlikely', 'No iron pills.'],
    ] },
    senior: { options: [
      ['pud', 'H. pylori peptic ulcer with NSAID use', 'leading', 'Classic.'],
      ['nsaid', 'NSAID ulcer alone', 'possible', 'Test for H. pylori.'],
      ['crohn', 'Upper GI Crohn disease', 'possible', 'Other features.'],
      ['ze', 'Zollinger-Ellison syndrome', 'unlikely', 'Multiple refractory ulcers.'],
    ] },
  },
  labs: { r: [
    ['Hemoglobin', '8.1', 'g/dL', '12–15', 'low'],
    ['BUN', '28', 'mg/dL', '5–18', 'high'],
    ['Endoscopy', 'Duodenal ulcer with a visible vessel; antral nodularity', '', '—', 'abnormal'],
    ['Rapid urease test and histology', 'H. pylori positive', '', 'negative', 'abnormal'],
    ['Clarithromycin resistance testing', 'Resistant', '', '—', 'abnormal'],
  ] },
  decision: {
    junior: ['What helps Ana Lucía?', [
      ['Treat the bleeding with a scope, acid-blocking medicine, antibiotics to clear the bacteria, and stop ibuprofen', 'Exactly.', true],
      ['More ibuprofen for pain', 'Makes ulcers worse.'],
      ['Antacids only', 'Won’t clear the bacteria.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Endoscopic hemostasis, IV then oral PPI, stop NSAIDs, eradication with susceptibility-guided regimen (avoid clarithromycin here, e.g., PPI with amoxicillin and metronidazole ± bismuth), confirm eradication with stool antigen or breath test after 4 weeks off PPI', 'Correct.', true],
      ['Empiric clarithromycin triple therapy', 'Resistance makes failure likely.'],
      ['Test the whole school', 'Not indicated.'],
    ]],
    wrap: 'Ana Lucía’s ulcer heals, and a breath test confirms the bacteria are gone. She switches to acetaminophen and physical therapy for sports pain.',
  },
  debrief: {
    science: 'H. pylori survives stomach acid by making urease, which neutralizes acid around itself. It inflames the stomach lining and increases acid, making ulcers more likely, especially with NSAIDs, which reduce the lining’s defenses.',
    pearl: 'In children, test for H. pylori when an ulcer is found, not for vague belly pain. Always confirm eradication.',
    uncertainty: 'H. pylori antibiotic resistance is rising worldwide; regimens keep changing.',
    human: 'Ana Lucía’s grandmother worried the family was “dirty.” The team explained that H. pylori is very common worldwide.',
    closing: 'Find the cause, not just the ulcer.',
  },
  founder: 'Teaching point: acid physiology, antibiotic resistance. Pairs with Ronan (Meckel) to contrast upper and lower GI bleeding.',
});

export const GASTROENTERITIS = makeCase({
  code: 'CASE-231', slug: 'gastroenteritis', room: 'emergency-department', emergency: true,
  title: 'Vomiting and Diarrhea Since Yesterday', summary: 'Fourteen-month-old Mia-Rose has vomited 8 times and had 10 watery stools since yesterday. Her eyes look sunken and she’s sleepy. How dry is she, and how do we fix it?',
  specialty: 'Pediatric Emergency Medicine', system: GI, minutes: [15, 20],
  patient: { name: 'Mia-Rose Okonkwo', age: '14 months', concern: 'Vomiting, diarrhea and sleepiness', interests: ['Stacking rings', 'Clapping songs'] },
  art: 'a 14-month-old Nigerian American toddler girl looking tired with slightly sunken eyes on her father’s lap in an emergency department, a nurse giving small spoonfuls of oral rehydration solution with a syringe, a timer on the wall',
  opening: {
    scene: 'Since yesterday, Mia-Rose has vomited 8 times and had 10 watery stools. Several kids at daycare have the same bug. She’s had one wet diaper in 12 hours, cries without tears and is sleepier than usual.',
    dialogue: 'She can’t keep anything down, and her diapers are dry.',
    narrator: 'Most children with gastroenteritis can be rehydrated by mouth, a little at a time. The skill is judging how dry they are.',
    narratorRole: 'Pediatric emergency physician',
    speaker: 'Mia-Rose’s father',
  },
  history: {
    min: 3, speaker: 'Mia-Rose’s father',
    q: [
      ['How many wet diapers?', 'One in 12 hours.', 'Low urine output.'],
      ['Any blood in stool?', 'No.', 'Bacterial causes less likely.'],
      ['Is the vomit green?', 'No.', 'Not obstruction.'],
      ['Has she had the rotavirus vaccine?', 'We missed some doses.', 'Rotavirus or norovirus likely.'],
      ['What has she been drinking?', 'Apple juice.', 'High-sugar drinks can worsen diarrhea.'],
    ],
  },
  exam: {
    text: 'The physician examines Mia-Rose.',
    f: [['Heart rate', '158', 'high'], ['Eyes', 'Sunken, no tears', 'abnormal'], ['Mouth', 'Dry', 'abnormal'], ['Capillary refill', '2.5 seconds', 'note'], ['Behavior', 'Sleepy but wakes and cries', 'note'], ['Weight', '9.0 kg (was 9.6 kg last week)', 'low']],
    junior: ['How much fluid has she lost?', [
      ['About 0.6 kg, which is about 6% of her weight: moderate dehydration', 'Right. Weight change is the best guide.', true],
      ['None', 'She’s lost weight.'],
      ['Half her weight', 'That’s impossible.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Acute viral gastroenteritis with moderate dehydration; candidate for ondansetron and oral rehydration therapy', 'Correct.', true],
      ['Severe dehydration requiring IV bolus', 'She’s alert with near-normal perfusion.'],
      ['Intussusception', 'Consider if colicky pain, lethargy, bloody stool.'],
    ]],
  },
  model: {
    junior: {
      layers: [['virus', 'A virus infects the gut lining', 'Rotavirus or norovirus.'], ['loss', 'Water and salts pour out', 'Vomiting and diarrhea.'], ['dry', 'Her body gets dry', 'Fewer wet diapers, no tears.'], ['fix', 'Small, frequent sips replace water and salt', 'Oral rehydration.']],
      clues: [['daycare', 'Daycare outbreak', 'virus', 'Spread.'], ['stools', 'Ten watery stools', 'loss', 'Fluid loss.'], ['diapers', 'One wet diaper', 'dry', 'Low urine.'], ['weight', 'Lost 0.6 kg', 'dry', 'About 6%.'], ['ors', 'Sugar and salt drink', 'fix', 'Absorbed together.']],
      wrap: 'A virus infected Mia-Rose’s gut, so water and salts poured out. Her body got dry. Small, frequent sips of an oral rehydration drink can replace both water and salt.',
    },
    senior: {
      layers: [['viral', 'Viral enteritis', 'Villous injury, secretory and osmotic losses.'], ['isot', 'Isotonic dehydration', 'Most common.'], ['sglt', 'Sodium-glucose cotransport preserved', 'Basis for ORS.'], ['ondans', 'Ondansetron reduces vomiting', 'Improves ORT success.']],
      clues: [['wt', '6% weight loss', 'isot', 'Moderate.'], ['na', 'Sodium 138', 'isot', 'Isotonic.'], ['bicarb', 'Bicarbonate 17', 'viral', 'Stool losses.'], ['ors', 'ORS tolerated after ondansetron', 'sglt', 'Works.'], ['glucose', 'Glucose 68', 'viral', 'Starvation ketosis risk.']],
      wrap: 'Your model predicts successful oral rehydration over 4 hours (about 50 to 100 mL/kg) plus replacement of ongoing losses.',
    },
  },
  ddx: {
    junior: { options: [
      ['gastro', 'Stomach virus with moderate dehydration', 'leading', 'Daycare outbreak, vomiting and diarrhea.'],
      ['intuss', 'Intussusception', 'cantmiss', 'Can start with vomiting.'],
      ['uti', 'Urinary infection', 'possible', 'Can cause vomiting.'],
    ] },
    senior: { options: [
      ['vge', 'Viral gastroenteritis', 'leading', 'Classic.'],
      ['intuss', 'Intussusception', 'cantmiss', 'Colicky pain, lethargy.'],
      ['dka', 'DKA', 'cantmiss', 'Check glucose.'],
      ['hus', 'HUS', 'possible', 'After bloody diarrhea.'],
      ['uti', 'UTI', 'possible', 'Urinalysis.'],
    ] },
  },
  labs: { r: [
    ['Glucose (point of care)', '68', 'mg/dL', '70–110', 'low'],
    ['Sodium', '138', 'mmol/L', '135–145', 'normal'],
    ['Bicarbonate', '17', 'mmol/L', '20–28', 'low'],
  ] },
  decision: {
    junior: ['What helps Mia-Rose?', [
      ['A dose of anti-vomiting medicine, then small sips of oral rehydration solution every few minutes', 'Exactly. Slow and steady.', true],
      ['Apple juice by the cup', 'Too much sugar, too fast.'],
      ['Nothing to drink until vomiting stops', 'She needs fluids.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Single dose ondansetron, ORS 5 mL every 1 to 2 minutes, then replace 50 to 100 mL/kg over 4 hours plus ongoing losses; resume normal diet early; IV fluids only if ORT fails; catch up rotavirus vaccine if still eligible', 'Correct.', true],
      ['IV fluids for all moderate dehydration', 'ORT is as effective.'],
      ['Antidiarrheal medicine (loperamide)', 'Not for young children.'],
    ]],
    wrap: 'After ondansetron, Mia-Rose takes ORS by syringe. Four hours later, she has a wet diaper and is smiling. She goes home with a fluid plan.',
  },
  debrief: {
    science: 'Gut cells absorb sodium and glucose together, and water follows. Even during viral diarrhea, this pathway mostly works, so a drink with the right sugar and salt balance can rehydrate most children.',
    pearl: 'Weight loss is the best measure of dehydration. Small, frequent sips of ORS work for mild to moderate dehydration. Avoid juice and sports drinks for rehydration.',
    uncertainty: 'Oral rehydration has saved millions of lives worldwide, yet it is still underused in many emergency departments.',
    human: 'Mia-Rose’s father was exhausted. A simple plan and a syringe gave him confidence.',
    closing: 'A teaspoon at a time can save a life.',
  },
  founder: 'Teaching point: sodium-glucose cotransport, dehydration assessment, global health. Future SVG: SGLT1 mechanism (original drawing).',
});

export const GALLSTONES = makeCase({
  code: 'CASE-232', slug: 'gallstones', room: 'emergency-department', emergency: true,
  title: 'Pain After Pizza, Fever and Yellow Eyes', summary: 'Fourteen-year-old Jabari has sickle cell disease. After pizza he had right upper belly pain. Now he has fever and his eyes are yellower than usual. A stone is blocking the bile duct.',
  specialty: 'Pediatric Hematology and Surgery', system: GI, minutes: [20, 30],
  patient: { name: 'Jabari Mensah', age: 14, concern: 'Right upper belly pain, fever and more jaundice', interests: ['Basketball', 'Beat-making'] },
  art: 'a 14-year-old Black teen boy with sickle cell disease lying on an emergency department stretcher holding his right upper belly, eyes yellow, headphones around his neck, an ultrasound image of the gallbladder with stones on a screen, his mother beside him',
  opening: {
    scene: 'Jabari has HbSS and has always had mild jaundice. For months, he’s had right upper belly pain after fatty meals. Since last night, the pain is constant, he has a fever of 38.9 °C and his eyes are much more yellow. His urine is dark.',
    dialogue: 'This isn’t like my usual crisis pain. It’s right here under my ribs.',
    narrator: 'Chronic hemolysis makes pigment gallstones. A stone in the common duct with fever is an emergency.',
    narratorRole: 'Pediatric hematologist',
  },
  history: {
    min: 3,
    q: [
      ['Where is the pain?', 'Right upper belly, into my shoulder.', 'Biliary pain pattern.'],
      ['When did it start?', 'After pizza, then constant.', 'Fatty meal trigger.'],
      ['Are you yellower than usual?', 'Much more.', 'Obstruction on top of hemolysis.'],
      ['Any fever or chills?', 'Fever and shaking.', 'Cholangitis.'],
      ['What color are your stools?', 'Lighter than usual.', 'Obstruction.'],
    ],
  },
  exam: {
    text: 'The team examines Jabari.',
    f: [['Temperature', '38.9 °C', 'high'], ['Heart rate', '124', 'high'], ['Eyes', 'Deeply yellow', 'abnormal'], ['Right upper belly', 'Tender, stops breathing in when pressed', 'abnormal'], ['Blood pressure', '104/62', 'note']],
    junior: ['Why do people with sickle cell disease get gallstones?', [
      ['Red cells break down fast, making lots of bilirubin that forms stones', 'Right. Pigment stones.', true],
      ['They eat more fat', 'Not the cause.'],
      ['Sickle cells block the gallbladder', 'Not directly.'],
    ]],
    senior: ['How do you interpret the findings?', [
      ['Choledocholithiasis with acute cholangitis (fever, jaundice, RUQ pain) on a background of chronic hemolysis', 'Correct.', true],
      ['Hepatic sequestration crisis', 'Enlarging liver with falling Hb; consider, but fever and obstruction favor cholangitis.'],
      ['Vaso-occlusive crisis', 'Doesn’t explain obstruction pattern.'],
    ]],
  },
  model: {
    junior: {
      layers: [['hemolysis', 'Red cells break down constantly', 'Sickle cell disease.'], ['bili', 'Lots of bilirubin goes into bile', 'Overloaded.'], ['stones', 'Bilirubin forms pigment stones', 'In the gallbladder.'], ['block', 'A stone blocks the bile duct and bile gets infected', 'Fever, jaundice, pain.']],
      clues: [['scd', 'Sickle cell disease', 'hemolysis', 'Fast breakdown.'], ['pizza', 'Pain after fatty food', 'stones', 'Gallbladder squeezes.'], ['yellow', 'Much yellower', 'block', 'Blocked duct.'], ['fever', 'Fever and chills', 'block', 'Infection.'], ['us', 'Stones and wide duct on ultrasound', 'stones', 'Confirms.']],
      wrap: 'Jabari’s red cells break down constantly, making lots of bilirubin that formed stones. A stone blocked his bile duct, and the trapped bile got infected, causing fever, deep jaundice and pain.',
    },
    senior: {
      layers: [['pigment', 'Calcium bilirubinate stones', 'Chronic hemolysis.'], ['cbd', 'Common bile duct obstruction', 'Conjugated rise, high ALP and GGT.'], ['chol', 'Ascending cholangitis', 'Gram-negative and enterococcal bacteremia risk.'], ['scdrisk', 'SCD-specific risks', 'Perioperative ACS; transfuse before surgery.']],
      clues: [['db', 'Direct bilirubin 5.8 (baseline indirect only)', 'cbd', 'Obstruction.'], ['alp', 'ALP and GGT high', 'cbd', 'Cholestasis.'], ['usd', 'CBD 9 mm with stone', 'cbd', 'Imaging.'], ['bcx', 'Blood culture E. coli', 'chol', 'Bacteremia.'], ['triad', 'Charcot triad', 'chol', 'Fever, jaundice, RUQ pain.']],
      wrap: 'Your model predicts improvement with antibiotics, ERCP to clear the duct, then laparoscopic cholecystectomy after preoperative transfusion.',
    },
  },
  ddx: {
    junior: { options: [
      ['gs', 'Gallstone blocking the bile duct with infection', 'leading', 'Pain after pizza, fever, more jaundice.'],
      ['crisis', 'Usual sickle cell pain crisis', 'possible', 'He says this feels different.'],
      ['liver', 'Blood pooling in the liver', 'cantmiss', 'A sickle cell emergency.'],
    ] },
    senior: { options: [
      ['chol', 'Choledocholithiasis with cholangitis', 'leading', 'Charcot triad.'],
      ['hsq', 'Hepatic sequestration', 'cantmiss', 'Enlarging liver, falling Hb.'],
      ['ihc', 'Intrahepatic cholestasis (sickle cell)', 'cantmiss', 'Severe, high mortality.'],
      ['acc', 'Acute cholecystitis', 'possible', 'Without duct stone.'],
      ['acs', 'Acute chest syndrome', 'possible', 'Can follow; watch.'],
    ] },
  },
  labs: { r: [
    ['Total bilirubin', '9.2', 'mg/dL', 'his baseline about 3', 'high'],
    ['Direct bilirubin', '5.8', 'mg/dL', '<0.3', 'high'],
    ['Alkaline phosphatase and GGT', 'High', '', 'normal', 'high'],
    ['White cells', '22', '× 10³/µL', 'his baseline 11', 'high'],
    ['Hemoglobin', '7.8', 'g/dL', 'his baseline 8', 'note'],
    ['Ultrasound', 'Gallstones, common bile duct 9 mm with stone', '', '—', 'abnormal'],
    ['Blood culture', 'E. coli', '', 'no growth', 'abnormal'],
  ] },
  decision: {
    junior: ['What does Jabari need?', [
      ['IV antibiotics, a procedure to remove the duct stone, then surgery to take out his gallbladder after a blood transfusion', 'Exactly.', true],
      ['Pain medicine and home', 'He has an infection.'],
      ['Surgery immediately without preparing', 'He needs antibiotics and a transfusion plan first.'],
    ]],
    senior: ['Which plan is best supported?', [
      ['Blood cultures, IV piperacillin-tazobactam (or ceftriaxone plus metronidazole), fluids carefully, ERCP for duct clearance, preoperative simple transfusion to Hb about 10, incentive spirometry, then laparoscopic cholecystectomy during the same admission', 'Correct.', true],
      ['Cholecystectomy without transfusion', 'Raises risk of acute chest syndrome.'],
      ['Observe on oral antibiotics', 'Not with cholangitis.'],
    ]],
    wrap: 'Jabari’s duct stone is removed by ERCP. After a transfusion, he has his gallbladder out. He’s back making beats within a week.',
  },
  debrief: {
    science: 'When red cells break down quickly, the liver sends large amounts of bilirubin into bile, which can crystallize into pigment stones. A stone in the common duct traps bile, and trapped bile can become infected.',
    pearl: 'In sickle cell disease, right upper belly pain with fever and rising direct bilirubin: think gallstones and cholangitis. Transfuse before surgery to prevent acute chest syndrome.',
    uncertainty: 'Whether to remove the gallbladder when stones cause no symptoms in SCD is debated.',
    human: 'Jabari described his pain clearly as different. Listening to him sped the diagnosis.',
    closing: 'Chronic disease creates new, predictable problems.',
  },
  founder: 'Teaching point: hemolysis to pigment stones, Charcot triad, perioperative SCD care. Pairs with Bethany (spherocytosis gallstones) and Desmond (Salmonella osteomyelitis).',
});
