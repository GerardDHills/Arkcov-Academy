// Teaching diagrams drawn for Arkcov Academy (public/diagrams/*.svg, made by
// tools/diagrams/make.py). Adapted diagrams carry their source credit here and
// inside the image; the rest are original illustrations of general concepts.

const ATLAS = 'Adapted from the Pediatric Board Atlas by Gerard D. Hills, MD. Redrawn for Arkcov Academy.';
const ORIGINAL = 'Original Arkcov Academy illustration.';

const D = (slug, title, credit, cases, alt) => ({ slug, title, credit, cases, alt, src: `/diagrams/${slug}.svg` });

export const DIAGRAMS = [
  D('toxidromes', 'Four toxidromes at the bedside',
    'Adapted from the toxidromes section of “Medical Toxicology Board Review,” Blake Froberg, MD. Redrawn for Arkcov Academy.',
    ['CASE-320', 'CASE-322', 'CASE-323', 'CASE-330', 'CASE-331'],
    'Table comparing anticholinergic, cholinergic, sympathomimetic and opioid toxidromes.'),
  D('cardiac-action-potential', 'The ventricular action potential and the ECG', ORIGINAL,
    ['CASE-078', 'CASE-103', 'CASE-104', 'CASE-105', 'CASE-239', 'CASE-323'],
    'Action potential phases 0 to 4 with their ions, aligned with an ECG, showing how sodium-channel blockade widens the QRS.'),
  D('sickle-cell-cascade', 'Sickle cell disease: from one letter to the whole body', ATLAS,
    ['CASE-018', 'CASE-042', 'CASE-062', 'CASE-064', 'CASE-177'],
    'Flow chart from the HBB mutation to polymerization, sickling, vaso-occlusion, hemolysis and organ damage.'),
  D('dka-cascade', 'Diabetic ketoacidosis: when insulin is missing', ATLAS, ['CASE-010', 'CASE-063'],
    'Flow chart from insulin deficiency to ketones, osmotic diuresis, acidosis and deep, fast breathing.'),
  D('acetaminophen-liver', 'Acetaminophen overdose: how a safe drug harms the liver', ATLAS, ['CASE-075'],
    'Flow chart from acetaminophen overdose to NAPQI, glutathione depletion and liver injury, with the NAC antidote.'),
  D('malignant-hyperthermia', 'Malignant hyperthermia: a trigger meets a leaky channel', ATLAS, ['CASE-327'],
    'Flow chart from a trigger anesthetic to RYR1 calcium release, hypermetabolism and rhabdomyolysis.'),
  D('nephrotic-syndrome', 'Nephrotic syndrome: a leaky kidney filter', ATLAS, ['CASE-022'],
    'Flow chart from podocyte injury to albumin loss, edema and hyperlipidemia.'),
  D('bilirubin-pathway', 'Where yellow comes from: the bilirubin pathway', ATLAS,
    ['CASE-056', 'CASE-174', 'CASE-208', 'CASE-209'],
    'Loop from red cell breakdown to unconjugated bilirubin, liver conjugation, bile and stool, with recycling.'),
  D('urea-cycle', 'The urea cycle: turning ammonia into urea', ATLAS, ['CASE-272'],
    'Urea cycle with the OTC step blocked and notes on ammonia and orotic acid.'),
  D('fasting-fuel-map', 'Fuel map: fed and fasting', ORIGINAL, ['CASE-005', 'CASE-272', 'CASE-274', 'CASE-280'],
    'Fed and fasting fuel use with markers for glycogen storage, fat-oxidation and urea cycle defects.'),
  D('coagulation-cascade', 'Clotting cascade, simplified', ATLAS, ['CASE-158', 'CASE-173'],
    'Intrinsic, extrinsic and common clotting pathways with markers for hemophilia and vitamin K deficiency.'),
  D('hpg-axis', 'The puberty command chain', ATLAS,
    ['CASE-083', 'CASE-084', 'CASE-338', 'CASE-339', 'CASE-340', 'CASE-341', 'CASE-342'],
    'Hypothalamus to pituitary to gonads to tissues, with feedback and markers for Kallmann syndrome and androgen insensitivity.'),
  D('nondisjunction', 'Nondisjunction: how a cell ends up with an extra chromosome', ORIGINAL, ['CASE-263'],
    'Normal meiosis beside nondisjunction, producing gametes with two copies or none.'),
  D('skin-layers-burns', 'Skin layers and burn depth', ORIGINAL, ['CASE-297', 'CASE-329'],
    'Skin cross-section with superficial, partial-thickness and full-thickness burn depths.'),
  D('gonadal-veins', 'Why varicoceles are usually on the left', ORIGINAL, ['CASE-349'],
    'The right testicular vein joining the IVC and the left joining the left renal vein at a right angle.'),
];

export const diagramBySlug = (slug) => DIAGRAMS.find((d) => d.slug === slug) || null;
export const diagramsForCase = (code) => DIAGRAMS.filter((d) => d.cases.includes(code));

// Diagrams shown inside course lessons, keyed by program/unit/session/activity.
export const LESSON_FIGURES = {
  'junior/cells/s3/systems': ['sickle-cell-cascade', 'bilirubin-pathway'],
  'junior/food-energy/s2/insulin': ['dka-cascade'],
  'junior/genes/s2/protein': ['sickle-cell-cascade'],
  'junior/genes/s3/punnett': ['nondisjunction'],
  'junior/heat-matter/s3/newborns': ['skin-layers-burns'],
  'senior/dna-to-patient/s1/dogma': ['sickle-cell-cascade'],
  'senior/dna-to-patient/s3/meiosis': ['nondisjunction'],
  'senior/homeostasis/s1/feedback': ['dka-cascade'],
  'senior/homeostasis/s3/axes': ['hpg-axis'],
  'senior/metabolism/s1/atp': ['malignant-hyperthermia'],
  'senior/metabolism/s3/fuels': ['fasting-fuel-map', 'urea-cycle'],
  'senior/chemistry-medicines/s1/liver': ['acetaminophen-liver'],
  'senior/chemistry-medicines/s3/antidotes': ['toxidromes'],
  'senior/electric-body/s2/ecg': ['cardiac-action-potential'],
};
