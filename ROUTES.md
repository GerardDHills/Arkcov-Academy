# Arkcov Academy — Route & File Map

Quick reference for every page, API endpoint, and component in the app.
Use this to find any file instantly.

---

## PAGES (what users see)

| URL | File | Description | Access |
|-----|------|-------------|--------|
| `/` | `src/app/page.js` | Marketing homepage / landing page | Public |
| `/store` | `src/app/store/page.js` (catalog in `src/lib/products.js`) | Academy store: journal PDF, merch; Stripe one-time checkout via `/api/store/checkout` | Public |
| `/store/success` | `src/app/store/success/page.js` | Order confirmation and PDF download (`/api/store/download`, checks Stripe payment) | Public |
| `/admin/store` | `src/app/(admin)/admin/store/page.js` | Upload the PDFs sold in the store to Vercel Blob (`/api/admin/store-files`) | Admin |
| `/campus` | `public/campus/index.html` (rewrite in `next.config.js`) | Virtual campus at BodyWorld: aerial map, building pages (`/campus#learning-hall` etc.), uniforms, houses, roadmap | Public |
| `/walkthrough` | `src/app/walkthrough/page.js` → `src/components/walkthrough/Walkthrough.js` (script, map positions and guides in `src/lib/walkthrough.js`) | Guided campus walkthrough: Nazareth walks the aerial map building by building; doors open each building's classrooms. `?guide=` picks the guide | Public (classrooms need login) |
| `/login` | `src/app/login/page.js` | Login form | Public |
| `/signup` | `src/app/signup/page.js` | Create account form | Public |
| `/pricing` | `src/app/pricing/page.js` | Plan comparison + Stripe checkout | Public |
| `/pricing/success` | `src/app/pricing/success/page.js` | Post-payment celebration | Public |
| `/courses` | `src/app/(rooms)/courses/page.js` | Courses home: Junior and Senior Cadet Programs (curriculum in `src/lib/curriculum.js`) | Logged in |
| `/courses/[program]` | `src/app/(rooms)/courses/[program]/page.js` | A program's units in order | Logged in |
| `/courses/[program]/[unit]` | `src/app/(rooms)/courses/[program]/[unit]/page.js` | A unit: anchor patient, standards, 9 sessions by week | Logged in |
| `/courses/[program]/[unit]/[session]` | `src/app/(rooms)/courses/[program]/[unit]/[session]/page.js` | A session's activities; progress via `/api/courses/progress` | Logged in |
| `/cases/code/[code]` | `src/app/(rooms)/cases/code/[code]/page.js` | Stable link to a case by code (redirects to its room) | Logged in |
| `/dashboard` | `src/app/(member)/dashboard/page.js` | Member home — stats, progress, quick links | Logged in |
| `/explore` | `src/app/(member)/explore/page.js` | Browse all content (Netflix-style) | Logged in |
| `/explore?type=movie` | Same file, filtered | Filter by content type | Logged in |
| `/course/[id]` | `src/app/(member)/course/[id]/page.js` | Course viewer with video + progress tracking | Logged in |
| `/journal` | `src/components/journal/Home.js` | Journal: classes, notes and files. Notes use the Study Hall editor (`study_notes.area = 'journal'`) | Logged in |
| `/journal/notes/[id]` | `src/components/study/NotePage.js` | A class note | Logged in |
| `/journal/files/[id]` | `src/components/journal/FilePage.js` | An uploaded PDF or PowerPoint, with AI flashcards | Logged in |
| `/journal/healers` | `src/components/journal/Healers.js` | Healer's Journal: every reflection from lessons, cases and courses | Logged in |
| `/study` | `src/app/(rooms)/study/page.js` → `src/components/study/Today.js` | Study Hall: cards ready, topics to study first, logged scores, goals | Logged in |
| `/study/notes/[id]` | `src/components/study/NotePage.js`, `Editor.js`, `useOutline.js` | Outline editor with live flashcards | Logged in |
| `/study/review` | `src/components/study/Review.js` | Spaced repetition session (`?topic=`, `?note=`, `?all=1`) | Logged in |
| `/study/checkup` | `src/components/study/Checkup.js` | 10 questions that lean toward weak topics | Logged in |
| `/admin` | `src/app/(admin)/admin/page.js` | Admin dashboard — action cards + stats | Admin only |
| `/admin/content` | `src/app/(admin)/admin/content/page.js` | Content manager — CRUD for all content | Admin only |
| `/admin/users` | `src/app/(admin)/admin/users/page.js` | User list with role badges + stats | Admin only |

---

## API ROUTES (backend endpoints)

### Auth
| Method | URL | File | What it does |
|--------|-----|------|-------------|
| POST | `/api/auth/signup` | `src/app/api/auth/signup/route.js` | Create account, set JWT cookie |
| POST | `/api/auth/login` | `src/app/api/auth/login/route.js` | Verify password, set JWT cookie |
| POST | `/api/auth/logout` | `src/app/api/auth/logout/route.js` | Clear JWT cookie |
| GET | `/api/auth/me` | `src/app/api/auth/me/route.js` | Get current logged-in user |

### Guide voice
| Method | URL | File | What it does |
|--------|-----|------|-------------|
| GET | `/api/guide/voice/[guide]/[key]` | `src/app/api/guide/voice/[guide]/[key]/route.js` | Speaks one walkthrough script line in the guide's ElevenLabs voice; generated once, cached in Vercel Blob, then redirected to |

### Study Hall
All under `/api/study/*` (`src/app/api/study/`): `notes`, `notes/[id]`, `review`, `cards`, `checkup`, `missed`, `evidence`, `settings`, `suggest`, `search`, `academy`, `today`. Tables are created on first use.

| File | What it does |
|------|-------------|
| `src/lib/study/cards.js` | Outline text to flashcards (used by the browser and the server) |
| `src/lib/study/mastery.js` | How scores become topic mastery and how often cards return. Weights are at the top |
| `src/lib/study/schedule.js` | FSRS spaced repetition (`ts-fsrs`) |
| `src/lib/study/topics.js` | The medical topics; body systems match the Case Library |
| `src/lib/study/service.js` | Tables, queue, and evidence from cases, daily questions, lessons and simulations |
| `tools/check-study.mjs` | Tests: `NODE_NO_WARNINGS=1 node --import ./tools/ext-loader.mjs tools/check-study.mjs` |

AI card suggestions use `ANTHROPIC_API_KEY` (already used by the Simulation Center), for paid members and faculty, 10 a day. Optional: `STUDY_CARD_MODEL`.

### Journal
| URL | What it does |
|-----|-------------|
| `/api/journal/upload` | One-time token for a direct upload to Vercel Blob (`BLOB_READ_WRITE_TOKEN`) |
| `/api/journal/files`, `/files/[id]`, `/files/[id]/cards` | Read an uploaded file, open it, suggest and save AI flashcards |
| `/api/journal/healers` | Healer's Journal entries |

Files are encrypted in the student's browser (`src/components/journal/upload.js`) because Blob addresses are public; keys stay in the `study_files` table. `src/lib/journal/files.js` reads PDF and .pptx text. AI card writing for notes and files lives in `src/lib/study/ai.js`.

### Content
| Method | URL | File | What it does |
|--------|-----|------|-------------|
| GET | `/api/content` | `src/app/api/content/route.js` | Public — get published content by type/access |

### Admin
| Method | URL | File | What it does |
|--------|-----|------|-------------|
| GET | `/api/admin/content` | `src/app/api/admin/content/route.js` | List all content (admin view) |
| POST | `/api/admin/content` | Same file | Create new content |
| GET | `/api/admin/content/[id]` | `src/app/api/admin/content/[id]/route.js` | Get single content item |
| PUT | `/api/admin/content/[id]` | Same file | Update content |
| DELETE | `/api/admin/content/[id]` | Same file | Delete content |
| GET | `/api/admin/users` | `src/app/api/admin/users/route.js` | List all users + stats |
| POST | `/api/admin/init-db` | `src/app/api/admin/init-db/route.js` | Initialize database tables (run once) |

### Stripe
| Method | URL | File | What it does |
|--------|-----|------|-------------|
| POST | `/api/stripe/checkout` | `src/app/api/stripe/checkout/route.js` | Create Stripe Checkout session |
| POST | `/api/stripe/webhook` | `src/app/api/stripe/webhook/route.js` | Handle subscription events |
| POST | `/api/stripe/portal` | `src/app/api/stripe/portal/route.js` | Open billing management portal |

### Progress
| Method | URL | File | What it does |
|--------|-----|------|-------------|
| GET | `/api/progress` | `src/app/api/progress/route.js` | Get user's progress + stats |
| POST | `/api/progress` | Same file | Save/update progress |

---

## COMPONENTS (reusable UI pieces)

| File | Used by | What it does |
|------|---------|-------------|
| `src/components/AuthProvider.js` | Root layout | Auth state context (login/signup/logout functions) |
| `src/components/Navbar.js` | All pages | Top navigation — adapts for public/member/admin |
| `src/components/Sidebar.js` | Member & Admin layouts | Collapsible sidebar with role-aware links |
| `src/components/LandingPage.js` | Homepage | Marketing content (hero, explore, programs, pricing) |

---

## LAYOUTS (page wrappers)

| File | Wraps | What it adds |
|------|-------|-------------|
| `src/app/layout.js` | Everything | Global CSS, AuthProvider, HTML shell |
| `src/app/(member)/layout.js` | `/dashboard`, `/explore`, `/course/*` | Navbar + Sidebar |
| `src/app/(admin)/layout.js` | `/admin/*` | Navbar + Sidebar (admin mode) |

---

## CORE LIBRARIES

| File | What it does |
|------|-------------|
| `src/lib/db.js` | Vercel Postgres connection + table schemas |
| `src/lib/auth.js` | JWT tokens, password hashing, role checks |
| `src/lib/stripe.js` | Stripe config, price IDs, role mapping |
| `src/middleware.js` | Route protection — redirects unauthenticated users |

---

## STYLES

Every page has its own `.module.css` file sitting next to its `page.js`.
Global styles are in `src/app/globals.css`.

---

## FOLDER EXPLANATION

```
src/app/(member)/    ← Parentheses = "route group" — doesn't affect the URL
                       Just means these pages share the member layout (Navbar + Sidebar)
                       
src/app/(admin)/     ← Same idea — admin pages share the admin layout

src/app/api/         ← Backend API endpoints (serverless functions on Vercel)
```

The `(member)` and `(admin)` folders do NOT appear in the URL.
`/dashboard` maps to `src/app/(member)/dashboard/page.js`
`/admin` maps to `src/app/(admin)/admin/page.js`
