// The virtual campus walkthrough: a guide walks the cadet across the aerial
// campus map, building by building, and opens the doors to each classroom.
//
// Guides are pluggable. To add a second guide (Mercy), add her to GUIDES with
// her portrait, face and ElevenLabs voice, and give her a script in SCRIPTS
// with the same keys as Nazareth's. Any line she lacks falls back to his text.
//
// Narration is pre-recorded in each guide's ElevenLabs voice and stored as
// static files in public/guide/voice/<guide>/<key>.mp3. Captions always show.
// Recordings use ElevenLabs v4 with emotion tags (excited, in awe, warmly) and
// "Arkcov" spoken as "Ark-cove" (IPA /ˈɑɹk.koʊv/).
// After editing a line, re-record it (tools/guide-voice-lines.mjs lists them).

import { BUILDINGS, ROOMS, HEALERS_ART } from '@/lib/rooms';

export const GUIDES = {
  nazareth: {
    id: 'nazareth',
    name: 'Nazareth',
    role: 'Upperclassman Scholar',
    portrait: '/guide/nazareth.jpg',
    face: '/guide/nazareth-face.jpg?v=2',
    voiceId: 'GVfcKWMXswNsJKRVadGO', // ElevenLabs "Kam"
  },
  // Mercy is a graduating senior cadet, headed to her top BS-MD fast-track
  // program on a full-ride scholarship. She always appears in the Arkcov Academy
  // uniform (navy crest sweater, white collar).
  mercy: {
    id: 'mercy',
    name: 'Mercy',
    role: 'Upperclassman Scholar',
    bio: 'Graduating senior cadet, headed to her top BS-MD fast-track program on a full-ride scholarship.',
    portrait: '/guide/mercy.jpg',
    face: '/guide/mercy-face.jpg',
    voiceId: 'lYPaUE7rffKKdtyld0Y2', // ElevenLabs "Warriors Thrive - Krystal" (same voice as Krystal)
  },
};
export const DEFAULT_GUIDE = 'nazareth';

// The HD map is the original art upscaled 2.5x (text panels kept word-for-word).
export const MAP = { src: '/campus/img/campus-map-hd.jpg', w: 1448, h: 1086 };

// Where each building sits on the aerial map (percent of width / height).
// `photo` is a concept rendering shown on arrival; `photos` is a slideshow
// shown instead. Buildings without either are shown up close on the map.
export const PLACES = {
  'welcome-gate': { x: 48, y: 76, photo: '/campus/img/junior-1.jpg' },
  'learning-hall': { x: 48, y: 42, photo: '/campus/img/learning-hall.jpg' },
  'middle-school': { x: 21, y: 42, photo: '/campus/img/junior-2.jpg' },
  'sports-complex': { x: 20, y: 26, photos: [
    '/campus/img/team-basketball.jpg', '/campus/img/team-girls-basketball.jpg', '/campus/img/team-football.jpg',
    '/campus/img/team-track.jpg', '/campus/img/team-boxing.jpg',
  ] },
  'conference-hall': { x: 52, y: 20, photo: '/campus/img/conference-hall.jpg' },
  bodyworld: { x: 70, y: 11, photo: '/campus/img/bodyworld-plaza.jpg' },
  'teaching-hospital': { x: 77, y: 23 },
  'high-school': { x: 79, y: 42 },
  // Sleeping quarters: boys/men and girls/women live in separate houses.
  'residence-quad': { x: 50, y: 62, photos: [
    '/campus/img/quarters-junior-boys.jpg', '/campus/img/quarters-junior-girls.jpg',
    '/campus/img/quarters-senior-men.jpg', '/campus/img/quarters-senior-women.jpg',
  ] },
  'junior-boys-house': { x: 13, y: 62, photo: '/campus/img/quarters-junior-boys.jpg' },
  'junior-girls-house': { x: 32, y: 62, photo: '/campus/img/quarters-junior-girls.jpg' },
  'senior-mens-house': { x: 68, y: 62, photo: '/campus/img/quarters-senior-men.jpg' },
  'senior-womens-house': { x: 87, y: 62, photo: '/campus/img/quarters-senior-women.jpg' },
};

const HOUSES = ['junior-boys-house', 'junior-girls-house', 'senior-mens-house', 'senior-womens-house'];

// The guided route, in walking order. The residence quad is one stop whose
// "doors" are the four houses.
export const ROUTE = [
  'welcome-gate', 'learning-hall', 'middle-school', 'sports-complex', 'conference-hall',
  'bodyworld', 'teaching-hospital', 'high-school', 'residence-quad',
];

export function placeName(slug) {
  if (slug === 'residence-quad') return 'Residence Quad';
  return BUILDINGS.find((b) => b.slug === slug)?.name || slug;
}
export function placeKind(slug) {
  if (slug === 'residence-quad') return 'Cadet Houses';
  return BUILDINGS.find((b) => b.slug === slug)?.kind || '';
}

// Where a room's "Enter" button goes.
const HREF = {
  'simulation-center': '/sim',
  'superpower-studio': '/superpower',
};

// The doors inside a place: rooms for a building, houses for the quad.
export function doorsFor(slug) {
  if (slug === 'residence-quad') {
    return HOUSES.map((h) => ({
      slug: h, kind: 'Residence', room: placeName(h), house: true,
      art: PLACES[h].photo || ROOMS.find((r) => r.building === h)?.art,
      text: h.startsWith('junior') ? 'Middle school residence, grades 6–8.' : 'High school residence, grades 9–12.',
    }));
  }
  const rooms = ROOMS.filter((r) => r.building === slug).map((r) => ({
    ...r, href: HREF[r.slug] || `/classroom/${r.slug}`,
  }));
  if (slug === 'learning-hall') {
    rooms.unshift({ slug: 'inspiring-healers', room: 'Inspiring Healers Studio', kind: 'Live classes', art: HEALERS_ART,
      text: 'Live classes, simulations and evaluations from the Inspiring Healers Program.', href: '/classroom/inspiring-healers' });
  }
  return rooms;
}

// Script keys:
//   intro, outro
//   arrive.<place>   said on arrival outside
//   inside.<place>   said on stepping inside, with the doors in view
//   room.<room>      said in a room; house rooms use room.house-<key>
const NAZARETH = {
  intro: 'Welcome to Arkcov Academy at BodyWorld. I’m Nazareth, an upperclassman scholar here. Walk with me and I’ll show you every building on campus, and the classrooms inside them. We’ll start at the Welcome Gate.',
  outro: 'That’s the whole campus. Now it’s yours to explore. Tap any building on the map to walk back in, or head to your Academy Home. I’m glad you’re here, cadet.',

  'arrive.welcome-gate': 'This is the Welcome Gate. Every cadet’s journey starts right here, under the three arches. It’s where you get oriented, meet your superpower, and bring your family in.',
  'inside.welcome-gate': 'Inside the gate there are three rooms. Pick one and I’ll take you in.',
  'arrive.learning-hall': 'And this is the Main Learning Hall, the academic heart of the Academy. Under that dome is where cadets study the human body and the art of caring for people.',
  'inside.learning-hall': 'Most of your learning happens in here. There’s a live studio, a skills lab, study tables and the library. Which door do you want?',
  'arrive.middle-school': 'Over here is the Middle School Building, home of the Junior Cadets in grades six through eight. This is where the foundations get built.',
  'inside.middle-school': 'Junior Cadets have their own classrooms, a discovery lab, a homework hub, and a gallery where you meet people from every healthcare career.',
  'arrive.sports-complex': 'This is the Sports Complex: the stadium, the track, the arena and the pool. Here you learn how the body performs, gets hurt, and heals, by training it.',
  'inside.sports-complex': 'Inside, there’s a movement lab, a sports medicine clinic and the team rooms.',
  'arrive.conference-hall': 'Up the main walk is the Conference Hall and Auditorium. Guest healers speak here, cadets present their work, and this is where we graduate.',
  'inside.conference-hall': 'Three rooms in here: the main auditorium, the town hall and the cadet showcase.',
  'arrive.bodyworld': 'And this is BodyWorld, the human experience park right next to campus. You don’t just read about the body here. You walk through it.',
  'inside.bodyworld': 'Every pavilion is an experience. There’s the body walk, the heart dome, the brain pavilion, the Gaming Hall and the Channel Theater.',
  'arrive.teaching-hospital': 'This is the Arkcov Teaching Hospital. It’s where you meet patients, from newborns to adults, and learn to think like a healer.',
  'inside.teaching-hospital': 'Each unit holds its own patient cases: the emergency department, the newborn nursery, the clinics, the mind and wellness center, and the Simulation Center.',
  'arrive.high-school': 'This is the High School Building, home of the Senior Cadets in grades nine through twelve. Advanced science, research, leadership and getting ready for college.',
  'inside.high-school': 'Senior Cadets have seminar classrooms, a real research lab, the college and career center, and the leadership studio.',
  'arrive.residence-quad': 'Last stop, the Residence Quad. These four houses are where cadets belong. Junior Cadets live on the left, Senior Cadets on the right, and every house has its own family.',
  'arrive.house': 'This is one of the four cadet houses. Your house is your home base on campus, the people you study with, celebrate with, and look out for.',
  'inside.house': 'Every house has the same four rooms: the commons, a study lounge, mentor hours and a wellness corner. Have a look around.',
  'inside.residence-quad':'There are four houses: boys and girls for the Junior Cadets, men and women for the Senior Cadets. Choose one to look inside.',

  'room.orientation-hall': 'The Orientation Hall. New cadets and families start here with a first walk through everything the Academy offers.',
  'room.superpower-studio': 'The Superpower Studio. Every great healer has a social superpower. Take the assessment here and find out yours.',
  'room.family-lounge': 'The Family Lounge. Parents and guardians come here for information sessions and to get their questions answered.',
  'room.inspiring-healers': 'The Inspiring Healers Studio. This is where live classes happen, with simulations and evaluations, and a certificate when you finish.',
  'room.clinical-skills-lab': 'The Anatomy and Clinical Skills Lab. Explore the organs, take vital signs, and practice the hands-on skills healers use every day.',
  'room.study-tables': 'The Study Group Tables. Join a study group by course or by grade, or start your own.',
  'room.healers-library': 'The Healers Library. Readings, films and your medicine bullet journal all live here.',
  'room.main-auditorium': 'The Main Auditorium. Symposia, guest healer talks, and the day you graduate.',
  'room.town-hall': 'The Town Hall. When the whole Academy gathers for announcements, it happens here.',
  'room.cadet-showcase': 'The Cadet Showcase. Cadets present their projects and research to the whole Academy. One day that’ll be you up there.',
  'room.human-body-experience': 'The Human Body Experience. Travel through the body at the size of a single cell.',
  'room.heart-dome': 'The Heart and Circulation Dome. Ride the bloodstream and watch the heart do its work.',
  'room.brain-pavilion': 'The Brain and Mind Pavilion. Explore how we think, feel and learn.',
  'room.gaming-hall': 'The Arkcov Gaming Hall. Games are sorted by medical specialty, starting with the Warriors Thrive games for sickle cell disease.',
  'room.channel-theater': 'The Channel Theater. Watch the Arkcov Academy shows together with other cadets.',
  'room.movement-lab': 'The Movement Lab. Learn how muscles, bones and the heart respond when you train.',
  'room.sports-medicine-clinic': 'The Sports Medicine Clinic. Sprains, concussions, recovery and getting back in the game.',
  'room.team-rooms': 'The Team Rooms. Meet up with your teammates and start a club.',
  'room.junior-classrooms': 'The Junior Cadet Classrooms. Body foundations and careers in healthcare, for grades six through eight.',
  'room.discovery-lab': 'The Discovery Lab. Your first experiments, models and simulations.',
  'room.homework-hub': 'The Homework Hub. Study groups and peer help, subject by subject.',
  'room.career-explorers': 'Career Explorers. Meet nurses, doctors, therapists, technicians and more, and see what they really do.',
  'room.senior-classrooms': 'The Senior Cadet Classrooms. Advanced science and clinical reasoning for grades nine through twelve.',
  'room.research-lab': 'The Research Lab. Real research projects, working alongside real mentors.',
  'room.college-career-center': 'The College and Career Center. Applications, test prep, essays and your pathway into healthcare.',
  'room.leadership-studio': 'The Leadership Studio. Lead teams, plan service projects, and mentor the Junior Cadets coming up behind you.',
  'room.emergency-department': 'The Emergency Department. Shock, seizures, allergic reactions, strokes. Here you act first, then reason it through.',
  'room.newborn-nursery': 'The Newborn Nursery and Delivery Suite. These cases start with a baby’s very first breath.',
  'room.childrens-clinic': 'The Children’s Clinic. Clinic cases for children and teens, across every body system.',
  'room.adult-clinic': 'The Adult Medicine Clinic. Cases like diabetes and thyroid disease, the conditions adults live with every day.',
  'room.reproductive-health-clinic': 'The Reproductive Health Clinic. Respectful, careful cases about health from puberty to pregnancy and beyond.',
  'room.simulation-center': 'The Simulation Center, my favorite room. You talk out loud with a simulated patient and their family, figure out what’s going on, and get scored at the end.',
  'room.behavioral-health-center': 'The Mind and Wellness Center. Mental health cases, like depression, anxiety and ADHD, and how healers help people stay safe.',

  'room.house-commons': 'The House Commons. Hang out with your housemates, play games and plan house events.',
  'room.house-study-lounge': 'The Study Lounge. Quiet tables, shared notes and timers to keep you on track.',
  'room.house-mentor-hours': 'House Mentor Hours. Drop in with an upperclass cadet or a healthcare mentor during open hours.',
  'room.house-wellness': 'The Wellness Corner. Check-ins, sleep, stress, and building healthy routines.',
};

// Mercy's own lines; every other line falls back to Nazareth's script.
const MERCY = {
  intro: 'Welcome to Arkcov Academy at BodyWorld. I’m Mercy, a senior cadet. I graduate this spring, and I’m heading to my dream BS-MD program on a full scholarship, so trust me, this campus works. Walk with me and I’ll show you every building, and the classrooms inside them. We’ll start at the Welcome Gate.',
  outro: 'That’s the whole campus, and now it’s yours to explore. Tap any building on the map to walk back in, or head to your Academy Home. A few years ago I was exactly where you are. We’re so glad you’re here, cadet.',
  'room.simulation-center': 'The Simulation Center. You talk out loud with a simulated patient and their family, figure out what’s going on, and get scored at the end. Cadets love this room.',
};

export const SCRIPTS = { nazareth: NAZARETH, mercy: MERCY };

// House rooms share lines across the four houses.
export function roomKey(roomSlug) {
  for (const h of HOUSES) {
    if (roomSlug.startsWith(`${h}-`)) return `room.house-${roomSlug.slice(h.length + 1)}`;
  }
  return `room.${roomSlug}`;
}

export function lineFor(guideId, key) {
  return SCRIPTS[guideId]?.[key] ?? SCRIPTS[DEFAULT_GUIDE][key] ?? '';
}

export const voiceUrl = (guideId, key) => `/guide/voice/${guideId}/${key}.mp3`;
