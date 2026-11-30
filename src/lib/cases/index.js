import { sql } from '@/lib/db';
import { HYPOGLYCEMIA, SEIZURE, NEONATAL, HYPOVOLEMIC, CARDIOGENIC } from './emergencyA';
import { NEUROGENIC, SEPTIC, ANAPHYLAXIS, DKA, TLS } from './emergencyB';
import { HUS, TTP, ITP, STROKE, MI, ASTHMA, ACS } from './emergencyC';
import { PNEUMONIA, APPENDICITIS, UTI, NEPHROTIC, KAWASAKI, STREP, ALL } from './systemsA';
import { CONCUSSION, SCFE, T2DM, GRAVES, HMB, HASHIMOTO } from './systemsB';
import { TORSION, TESTICULAR_CANCER, PROSTATE, ECTOPIC, PREECLAMPSIA, OVARIAN_TORSION, PCOS, ENDOMETRIOSIS, PID, TURNER } from './repro';
import { SEQUESTRATION, SCD_STROKE, PRIAPISM, DEPRESSION, PANIC, PTSD, ADHD, SUICIDE_RISK } from './sickleMind';
import { SENTINEL, NEGLECT, BRONCHIOLITIS, CROUP, PYLORIC, INTUSSUSCEPTION, JAUNDICE, MENINGITIS, LEAD, CELIAC, SEPTIC_HIP, PE } from './protectPeds';
import { AMA } from './courses';
import { DARIUS_T1D, NIA_SCREEN, JALEN_OTITIS, SOPHIE_LYME, TYRESE_HEAT } from './anchorsA';
import { MATEO_BIKE, BABY_HEARING, KAYLA_CO, ETHAN_AML, MARCUS_RHABDO } from './anchorsB';
import { KWAME_MALARIA, LILY_MEASLES, ZOE_APAP, GRACE_SIADH, ANDRE_CRASH } from './anchorsC';
import { JORDAN_HCM, RILEY_FOREARM, NADIA_TUMOR, OKAFOR_SPACE, DESTINY_HEAT } from './anchorsD';
import { CAMILLE_CPP, OWEN_CDGP, BEN_GHD, TASHA_PRL, NEWBORN_CH } from './endoA';
import { MALIK_TGDC, RUBY_CUSHING, SAM_ADDISON, NEWBORN_CAH, LUIS_KLINEFELTER } from './endoB';
import { KOFI_ASD, BABY_VSD, PREEMIE_PDA, NEWBORN_COARCT, TET_SPELL } from './heartA';
import { BLUE_TGA, BABY_TRUNCUS, BABY_TAPVR, BABY_HLHS, BABY_TRICUSPID } from './heartB';
import { AISHA_SVT, DEVON_WPW, IMANI_LQTS, SAMUEL_ARF, ELENA_IE } from './heartC';
import { ROWAN_MYOCARDITIS, KENJI_PERICARDITIS, ISABEL_MURMUR, TERRENCE_HTN, JONAH_SYNCOPE } from './heartD';
import { ALEX_CF, TODDLER_FB, BABY_LARYNGOMALACIA, EPIGLOTTITIS, BABY_PERTUSSIS } from './lungsA';
import { GIDEON_PTX, RICARDO_TB, LAILA_MARFAN, BABY_WILLIAMS, OSCAR_NOONAN } from './lungsB';
import { FEBRILE_SEIZURE, DAYDREAM_ABSENCE, BABY_SPASMS, NOAH_ROLANDIC, JME_TEEN } from './neuroA';
import { CP_TODDLER, GBS_TEEN, INFANT_BOTULISM, BABY_SMA, MIGRAINE_TEEN } from './neuroB';
import { PSEUDOTUMOR, CEREBELLAR_ATAXIA, BELLS_PALSY, MYASTHENIA, DUCHENNE } from './neuroC';
import { TOURETTE, SYDENHAM, DYSTONIC, NF1_CASE, TUBEROUS } from './neuroD';
import { STURGE_WEBER, HYDROCEPHALUS, MYELOMENINGOCELE, AUTISM, SPEECH_DELAY } from './neuroE';
import { FRAGILE_X, NIGHT_TERRORS, TRANSVERSE_MYELITIS, RETT, HSV_ENCEPHALITIS } from './neuroF';
import { SICKLE_APLASTIC, ALPHA_THAL, BETA_THAL, G6PD, SPHEROCYTOSIS } from './bloodA';
import { HEMOPHILIA, VWD, IRON_DEF, B12, SCURVY } from './bloodB';
import { HODGKIN, BURKITT, NEUROBLASTOMA, WILMS, OSTEOSARCOMA } from './bloodC';
import { EWING, RHABDO_SARCOMA, RETINOBLASTOMA, LCH, FEBRILE_NEUTROPENIA } from './bloodD';
import { VIT_K, RH_DISEASE, NAIT, METHEMOGLOBIN, SICKLE_OSTEO } from './bloodE';

export { SYSTEMS } from './kit';

// The Case Library, in order. CASE-001 (Isaiah) lives in seasonOne.js.
export const CASE_LIBRARY = [
  HYPOGLYCEMIA, SEIZURE, NEONATAL, HYPOVOLEMIC, CARDIOGENIC,
  NEUROGENIC, SEPTIC, ANAPHYLAXIS, DKA, TLS,
  HUS, TTP, ITP, STROKE, MI, ASTHMA, ACS,
  PNEUMONIA, APPENDICITIS, UTI, NEPHROTIC, KAWASAKI, STREP, ALL,
  CONCUSSION, SCFE, T2DM, GRAVES, HMB, HASHIMOTO,
  TORSION, TESTICULAR_CANCER, PROSTATE, ECTOPIC, PREECLAMPSIA, OVARIAN_TORSION, PCOS, ENDOMETRIOSIS, PID, TURNER,
  SEQUESTRATION, SCD_STROKE, PRIAPISM, DEPRESSION, PANIC, PTSD, ADHD, SUICIDE_RISK,
  SENTINEL, NEGLECT, BRONCHIOLITIS, CROUP, PYLORIC, INTUSSUSCEPTION, JAUNDICE, MENINGITIS, LEAD, CELIAC, SEPTIC_HIP, PE,
  AMA,
  DARIUS_T1D, NIA_SCREEN, JALEN_OTITIS, SOPHIE_LYME, TYRESE_HEAT,
  MATEO_BIKE, BABY_HEARING, KAYLA_CO, ETHAN_AML, MARCUS_RHABDO,
  KWAME_MALARIA, LILY_MEASLES, ZOE_APAP, GRACE_SIADH, ANDRE_CRASH,
  JORDAN_HCM, RILEY_FOREARM, NADIA_TUMOR, OKAFOR_SPACE, DESTINY_HEAT,
  CAMILLE_CPP, OWEN_CDGP, BEN_GHD, TASHA_PRL, NEWBORN_CH,
  MALIK_TGDC, RUBY_CUSHING, SAM_ADDISON, NEWBORN_CAH, LUIS_KLINEFELTER,
  KOFI_ASD, BABY_VSD, PREEMIE_PDA, NEWBORN_COARCT, TET_SPELL,
  BLUE_TGA, BABY_TRUNCUS, BABY_TAPVR, BABY_HLHS, BABY_TRICUSPID,
  AISHA_SVT, DEVON_WPW, IMANI_LQTS, SAMUEL_ARF, ELENA_IE,
  ROWAN_MYOCARDITIS, KENJI_PERICARDITIS, ISABEL_MURMUR, TERRENCE_HTN, JONAH_SYNCOPE,
  ALEX_CF, TODDLER_FB, BABY_LARYNGOMALACIA, EPIGLOTTITIS, BABY_PERTUSSIS,
  GIDEON_PTX, RICARDO_TB, LAILA_MARFAN, BABY_WILLIAMS, OSCAR_NOONAN,
  FEBRILE_SEIZURE, DAYDREAM_ABSENCE, BABY_SPASMS, NOAH_ROLANDIC, JME_TEEN,
  CP_TODDLER, GBS_TEEN, INFANT_BOTULISM, BABY_SMA, MIGRAINE_TEEN,
  PSEUDOTUMOR, CEREBELLAR_ATAXIA, BELLS_PALSY, MYASTHENIA, DUCHENNE,
  TOURETTE, SYDENHAM, DYSTONIC, NF1_CASE, TUBEROUS,
  STURGE_WEBER, HYDROCEPHALUS, MYELOMENINGOCELE, AUTISM, SPEECH_DELAY,
  FRAGILE_X, NIGHT_TERRORS, TRANSVERSE_MYELITIS, RETT, HSV_ENCEPHALITIS,
  SICKLE_APLASTIC, ALPHA_THAL, BETA_THAL, G6PD, SPHEROCYTOSIS,
  HEMOPHILIA, VWD, IRON_DEF, B12, SCURVY,
  HODGKIN, BURKITT, NEUROBLASTOMA, WILMS, OSTEOSARCOMA,
  EWING, RHABDO_SARCOMA, RETINOBLASTOMA, LCH, FEBRILE_NEUTROPENIA,
  VIT_K, RH_DISEASE, NAIT, METHEMOGLOBIN, SICKLE_OSTEO,
];

// Seeds every library case into its room as an unapproved draft. Existing
// drafts refresh when a case's `rev` rises; approved cases are never touched.
let seeded = false;
export async function ensureCaseLibrary() {
  if (seeded) return;
  const rooms = [...new Set(CASE_LIBRARY.map((c) => c.room))];
  const progs = await sql`SELECT id, slug FROM programs WHERE slug = ANY(${rooms})`;
  const pid = Object.fromEntries(progs.map((p) => [p.slug, p.id]));
  const have = await sql`SELECT id, code, reviewed, COALESCE((data->>'rev')::int, 1) AS rev FROM program_steps WHERE code = ANY(${CASE_LIBRARY.map((c) => c.code)})`;
  const byCode = Object.fromEntries(have.map((h) => [h.code, h]));
  let order = 0;
  for (const c of CASE_LIBRARY) {
    order += 1;
    const programId = pid[c.room];
    if (!programId) continue;
    const h = byCode[c.code];
    if (h) {
      if (!h.reviewed && h.rev < c.data.rev) {
        await sql`UPDATE program_steps SET data = ${JSON.stringify(c.data)}::jsonb, title = ${c.title}, summary = ${c.summary},
          minutes = ${c.minutes}, founder_notes = ${c.founder_notes}, honor = ${c.honor} WHERE id = ${h.id}`;
      }
      continue;
    }
    await sql`INSERT INTO program_steps (program_id, sort_order, unit, kind, title, summary, body, data, minutes, reviewed, founder_notes, code, honor)
      VALUES (${programId}, ${100 + order}, ${c.unit}, 'case', ${c.title}, ${c.summary}, null, ${JSON.stringify(c.data)}::jsonb,
        ${c.minutes}, false, ${c.founder_notes}, ${c.code}, ${c.honor})`;
  }
  seeded = true;
}
