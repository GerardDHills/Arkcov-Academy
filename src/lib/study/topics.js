// Medical topics for Study Hall. Every note is filed under one of these; that is
// what keeps Study Hall medical-only and lets notes, cards, questions, cases and
// simulations be compared. The body-system names match the Case Library and the
// Question of the Day bank exactly, so scores line up without translation.
// (safe to import in the browser)

const T = (id, group, words) => ({ id, group, words });

export const TOPICS = [
  T('Emergency & Resuscitation', 'Body systems', 'shock resuscitation cpr airway trauma triage poisoning overdose toxicity antidote anaphylaxis burn drowning intubation epinephrine toxidrome hemorrhage'),
  T('Newborn', 'Body systems', 'newborn neonate neonatal neonatology preterm premature apgar nicu surfactant birth gestation gestational bronchopulmonary congenital'),
  T('Blood & Cancer', 'Body systems', 'blood anemia sickle hemoglobin hemoglobinopathy thalassemia platelet platelets leukemia lymphoma hematology oncology cancer tumor chemotherapy marrow ferritin iron hemophilia thrombocytopenia neutropenia transfusion hydroxyurea hemolysis hemolytic coagulation clotting erythrocyte reticulocyte neuroblastoma sarcoma bleeding thrombosis'),
  T('Heart & Circulation', 'Body systems', 'heart cardiac cardiology murmur ventricle ventricular atrium atrial aorta aortic valve arrhythmia ecg ekg hypertension myocardial tetralogy septal defect coronary pericarditis endocarditis tachycardia bradycardia circulation'),
  T('Lungs & Breathing', 'Body systems', 'lung lungs asthma pneumonia bronchiolitis respiratory breathing wheeze wheezing alveoli alveolar pulmonary cystic fibrosis croup oxygen ventilation pleural spirometry bronchi'),
  T('Digestive System', 'Body systems', 'stomach intestine bowel liver hepatic hepatitis gastro gastrointestinal esophagus esophageal pancreas pancreatitis appendicitis crohn colitis celiac bile biliary jaundice vomiting diarrhea constipation gi digestion digestive'),
  T('Kidneys & Urinary Tract', 'Body systems', 'kidney kidneys renal nephron nephrotic nephritic nephritis glomerular glomerulus glomerulonephritis urine urinary uti creatinine dialysis bladder ureter proteinuria hematuria electrolyte sodium potassium acidosis nephrology'),
  T('Hormones & Metabolism', 'Body systems', 'hormone hormones diabetes insulin glucose thyroid thyroiditis adrenal cortisol pituitary endocrine endocrinology graves cushing addison puberty growth parathyroid hba1c ketoacidosis dka obesity'),
  T('Brain & Nerves', 'Body systems', 'brain nerve nerves neuron neurology seizure epilepsy stroke migraine headache meningitis spinal cerebral cerebellum neuropathy neuromuscular concussion hydrocephalus synapse axon dementia'),
  T('Infection & Immunity', 'Body systems', 'infection infections immune immunity immunology immunodeficiency virus bacteria antibody antibodies vaccine vaccines sepsis fever antibiotic antibiotics allergy allergic lymphocyte antigen measles lupus autoimmune tuberculosis malaria'),
  T('Bones, Joints & Sports', 'Body systems', 'bone bones joint joints fracture arthritis muscle muscles ligament tendon scoliosis orthopedic sports osteomyelitis cartilage skeleton skeletal hip knee ankle rickets'),
  T('Skin', 'Body systems', 'skin rash dermatology dermatitis eczema acne psoriasis cellulitis impetigo lesion melanoma epidermis hives urticaria scabies tinea'),
  T('Eyes, Ears, Nose & Throat', 'Body systems', 'eye eyes ear ears nose throat vision hearing retina retinopathy retinal cornea cataract otitis tonsil sinus sinusitis pharyngitis conjunctivitis strabismus glaucoma'),
  T('Genetics & Metabolism', 'Body systems', 'gene genes genetic genetics chromosome chromosomes dna rna mutation inheritance inherited autosomal recessive dominant syndrome trisomy genome enzyme phenylketonuria pku lysosomal karyotype punnett'),
  T('Reproductive Health', 'Body systems', 'reproductive pregnancy uterus uterine ovary ovarian menstrual menstruation testis testicular prostate placenta preeclampsia obstetrics gynecology endometriosis'),
  T('Mind & Behavior', 'Body systems', 'depression anxiety psychiatry psychiatric psychology adhd autism behavior mental schizophrenia bipolar ptsd ocd developmental milestones'),
  T('Child Protection', 'Body systems', 'neglect safeguarding'),
  T('Cells & Biochemistry', 'Foundations', 'cell cells mitochondria mitochondrion nucleus ribosome membrane organelle atp glycolysis krebs protein proteins amino biochemistry lipid carbohydrate osmosis diffusion mitosis meiosis'),
  T('Anatomy & Histology', 'Foundations', 'anatomy artery vein histology tissue epithelium epithelial connective organ embryology foramen plexus'),
  T('Pharmacology', 'Foundations', 'drug drugs pharmacology dose dosing receptor agonist antagonist inhibitor pharmacokinetics half-life cyp450 opioid beta-blocker'),
  T('Microbiology', 'Foundations', 'gram-positive gram-negative streptococcus staphylococcus escherichia fungus fungal parasite microbiology culture viral bacterial organism'),
  T('Public Health & Statistics', 'Foundations', 'epidemiology prevalence incidence sensitivity specificity biostatistics p-value confidence cohort randomized trial public health screening predictive'),
  T('Clinical Skills & Ethics', 'Foundations', 'consent ethics confidentiality professionalism interview physical exam examination vitals communication auscultation history-taking'),
];

export const TOPIC_IDS = TOPICS.map((t) => t.id);
// School subjects, for class notes in the Journal. Study Hall's own notes stay medical.
export const SUBJECTS = [
  T('Biology', 'School subjects', 'biology bio cell cells photosynthesis ecosystem evolution mitosis meiosis organism dna ecology species'),
  T('Chemistry', 'School subjects', 'chemistry chem atom atoms molecule periodic reaction stoichiometry mole acid base ionic covalent electron'),
  T('Physics', 'School subjects', 'physics force velocity acceleration newton momentum energy circuit wave waves gravity friction'),
  T('Anatomy Class', 'School subjects', 'anatomy physiology skeletal muscular'),
  T('Health Science', 'School subjects', 'health nutrition wellness cna emt cpr medical terminology'),
  T('Earth & Environment', 'School subjects', 'earth geology climate environmental environment plate tectonics weather rock ocean apes'),
  T('Math', 'School subjects', 'math algebra geometry calculus trigonometry statistics equation function functions slope derivative precalculus precalc'),
  T('Computer Science', 'School subjects', 'computer programming code coding python java algorithm'),
  T('English', 'School subjects', 'english literature essay novel poem poetry grammar theme shakespeare rhetoric writing'),
  T('History & Social Studies', 'School subjects', 'history war revolution government civics economics president empire constitution geography psychology sociology'),
  T('World Languages', 'School subjects', 'spanish french latin german mandarin chinese arabic asl vocabulary verb verbs conjugation'),
  T('Other Class', 'School subjects', ''),
];
export const SUBJECT_IDS = SUBJECTS.map((t) => t.id);
export const isMedical = (t) => TOPIC_IDS.includes(t);
export const isTopic = (t) => isMedical(t) || SUBJECT_IDS.includes(t);
// What a note in each area may be filed under.
export const allowedIn = (area, t) => (area === 'journal' ? isTopic(t) : isMedical(t));

const INDEX = new Map();
TOPICS.forEach((t) => t.words.split(' ').forEach((w) => { if (!INDEX.has(w)) INDEX.set(w, []); INDEX.get(w).push(t.id); }));
const words = (s) => String(s || '').toLowerCase().match(/[a-z][a-z0-9-]*/g) || [];

// Best-guess school subject from a class, file or note name. Never null: class notes
// always make cards, so an unrecognized one is filed under Other Class.
export function detectSubject(title, text = '') {
  const t = words(title); const x = words(text).slice(0, 1500);
  const best = SUBJECTS.map((u) => { const w = new Set(u.words.split(' ')); return [u.id, t.filter((k) => w.has(k)).length * 5 + Math.min(4, x.filter((k) => w.has(k)).length)]; }).sort((a, b) => b[1] - a[1])[0];
  return best[1] >= 3 ? best[0] : 'Other Class';
}

// Best-guess topic from a note's title and text. The title counts three times as
// much. Returns null when nothing medical is recognized (the student then picks).
export function detectTopic(title, text = '') {
  const score = {};
  const add = (list, n) => list.forEach((w) => (INDEX.get(w) || (w.endsWith('s') && INDEX.get(w.slice(0, -1))) || []).forEach((t) => { score[t] = (score[t] || 0) + n; }));
  add(words(title), 3);
  add(words(text).slice(0, 4000), 1);
  const best = Object.entries(score).sort((a, b) => b[1] - a[1])[0];
  return best && best[1] >= 3 ? best[0] : null;
}

// Classrooms whose graded lessons belong to one body system.
export const ROOM_TOPIC = {
  'blood-cancer-center': 'Blood & Cancer', 'heart-center': 'Heart & Circulation', 'heart-dome': 'Heart & Circulation',
  'brain-nerve-center': 'Brain & Nerves', 'brain-pavilion': 'Brain & Nerves', 'behavioral-health-center': 'Mind & Behavior',
  'infection-immunity-clinic': 'Infection & Immunity', 'genetics-metabolism-clinic': 'Genetics & Metabolism',
  'newborn-nursery': 'Newborn', 'reproductive-health-clinic': 'Reproductive Health', 'sports-medicine-clinic': 'Bones, Joints & Sports',
  'emergency-department': 'Emergency & Resuscitation', 'clinical-skills-lab': 'Clinical Skills & Ethics',
};
