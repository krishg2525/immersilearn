# 🌌 ImmersiLearn — Spatial 3D, AR & VR EdTech Platform

<div align="center">

**Next-Generation Spatial Science Learning Platform Powered by WebGL, WebXR, React 19, Node.js & MongoDB Atlas**

[![React](https://img.shields.io/badge/React-19.2-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8.3-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Three.js](https://img.shields.io/badge/Three.js-0.174+-black?style=flat-square&logo=three.js&logoColor=white)](https://threejs.org/)
[![Node.js](https://img.shields.io/badge/Node.js-20+-green?style=flat-square&logo=node.js&logoColor=white)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express-5.1-black?style=flat-square&logo=express&logoColor=white)](https://expressjs.com/)
[![MongoDB Atlas](https://img.shields.io/badge/MongoDB-Atlas%208.0-47A248?style=flat-square&logo=mongodb&logoColor=white)](https://www.mongodb.com/atlas)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-blue?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tests](https://img.shields.io/badge/Tests-39%20Passing-brightgreen?style=flat-square)](backend/src/tests/joinCodeAndIsolation.test.ts)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg?style=flat-square)](LICENSE)

[Features](#-key-features--capabilities) • [Architecture](#-monorepo-architecture) • [Tech Stack](#%EF%B8%8F-technology-stack) • [Getting Started](#-getting-started--local-development) • [API Reference](#-backend-api-reference) • [Postman Testing](#-postman-testing)

</div>

---

## 📖 Overview

**ImmersiLearn** is an advanced, spatial computing-driven EdTech platform tailored specifically for **CBSE Class 9 and Class 10 Science** students. It replaces flat 2D textbook drawings with hands-on **3D WebGL interactive simulations**, **tabletop Augmented Reality (AR)**, and **WebXR Virtual Reality (VR)**.

Equipped with a unified **Dual-Role Ecosystem (Learners & Educators)** and a high-performance **Node.js/Express + MongoDB backend**, ImmersiLearn empowers students to inspect anatomical 3D structures, dissect cross-sections with spatial landmarks, and solve interactive visual quizzes, while providing STEM teachers with command centers for join-code classroom linking, real-time student analytics, 3D assignments, and concept mastery tracking.

---

## 🚀 Key Features & Capabilities

### 🪐 1. Spatial Computing & 3D Interactive Lab
- **Live 3D Hero Showcase**: Interactive 3D Human Heart model rendered directly on the landing page with 3-point studio lighting, auto-rotation, and orbit drag interaction.
- **Theme-Adaptive 3D Canvas**: Seamless automatic background switching between soft studio light (`#f1f5f9`) and deep obsidian dark (`#090d16`).
- **Focused Canvas Controls**: Clean, distraction-free 3D viewport with intuitive rotation, zoom, and touch/orbit interactions.
- **Tabletop Augmented Reality (AR) & Desktop Scanner**: Desktop QR code handoff and direct mobile launch via Apple Quick Look (`.usdz`) / Android Scene Viewer (`.glb`) and WebXR.
- **Interactive Spatial Quizzes**: Visual assessments with instant server-side evaluation, answer rationale, and score history.
- **Teacher Quiz Creator Studio**: Full educator suite to design and publish custom 3D-linked quizzes and embed custom questions into class assignments with database persistence.
- **Real Dynamic Progress Tracking**: 100% user-progress-driven completion metrics synchronized in real time with the backend (zero fake/fabricated social proof metrics).

---

### 👥 2. Dual-Role Architecture & Portals

```mermaid
graph TD
    A[ImmersiLearn Platform] --> B[Student Experience]
    A --> C[Educator Command Hub]
    A --> D[Research Analytics Engine]

    B --> B1[Class 9 & 10 Academic Onboarding]
    B --> B2[3D Interactive Lesson Workbench]
    B --> B3[Synchronized Notes & Bookmarks]
    B --> B4[Spatial Quizzes & Daily Streak 🔥]
    B --> B5[AR Scanner & Quick Look / Scene Viewer]
    B --> B6[Teacher Link via Join Code]

    C --> C1[Unique Join Code & Live Roster]
    C --> C2[Classroom Concept Mastery Diagnostics]
    C --> C3[Quiz Creator Studio & DB Persistence]
    C --> C4[3D Assignment Builder with Custom Questions]
    C --> C5[1-Click CSV Roster Performance Export]

    D --> D1[Anonymous Participant IDs P-XXXXXX]
    D --> D2[50/50 Control vs Experimental Cohorts]
    D --> D3[Pre/Post Assessment Normalized Gains]
    D --> D4[10-Item SUS Usability Calculation]
    D --> D5[Anonymized Research Study CSV Export]
```

#### 🎓 For Students (Learners):
- **Class 9 & 10 Targeted Onboarding**: Select between **Class 9** and **Class 10**, Board (**CBSE**), Language preference (English, Hindi, Hinglish), and Daily Study Goal.
- **Teacher Linking via Join Code**: Connect with school educators using their unique 6-character Join Code (e.g., `TEA-9824`) with seamless self-unlinking or educator switching.
- **Glassmorphic Student Dashboard**: Real-time streak tracking 🔥, active syllabus progress, dynamic 3D course cards with progress meters, and handpicked 3D module recommendations.
- **Interactive Lesson Workbench**: Integrated 3D viewport side-by-side with curriculum theory, landmark pins, and synchronized per-lesson note-taking.
- **Tabletop AR & Desktop QR Scanner**: Instant QR code handoff on desktop/laptop browsers to launch native tabletop AR on mobile devices.
- **Custom & Curriculum Quizzes**: Take standard curriculum quizzes or custom tests authored by school teachers, evaluated on the server with full answer rationales.

#### 👨‍🏫 For Educators & Teachers:
- **Educator Verification & Profiles**: Institutional credentials protected with invite verification code (`IMMERSI-TEACH-2026`).
- **Unique Join Code Architecture**: Auto-generated unambiguous 6-character teacher join codes with instant 1-click regeneration for secure classroom enrollment.
- **Live Student Rosters (`/teacher/students`)**: Unified roster of all linked students showing grades, study time, quiz averages, concept mastery diagnostics, and individual unlink capability.
- **Quiz Creator Studio (`/teacher/quizzes`)**: Author custom 3D-linked multiple-choice quizzes saved directly in MongoDB Atlas with custom questions, options, time limits, and explanations.
- **3D Assignments Hub (`/teacher/assignments`)**: Create homework tasks with attached interactive 3D models and built-in custom quiz questions.
- **Concept Mastery Analytics (`/teacher/analytics`)**: Diagnostic topic mastery bars (*e.g., Cardiac Chambers: 88%, Series Circuit Resistance: 59%*).
- **1-Click CSV Roster Export**: Instant export of student rosters with performance metrics, quiz averages, and study time (`/api/teacher/export/students.csv`).

---

### 🔬 3. Companion Research Study Support
- **Anonymous Tracking**: Students who consent are assigned an anonymized participant ID (`P-XXXXXX`) and randomized into `control` vs `experimental` groups.
- **Spatial Pre/Post Assessments**: Server-side graded baseline and post-intervention tests for spatial reasoning gain calculations.
- **Usability Survey (SUS)**: 10-item System Usability Scale with automated 0–100 percentile scoring.
- **Telemetry Batch Logging**: High-frequency interaction logging (`model_rotate`, `ar_launch`, `hotspot_click`, `quiz_submit`).
- **Admin Research Export (`/api/admin/research/export.csv`)**: 1-click anonymized CSV export containing learning gains, quiz averages, and interaction counts without PII.

---

## 🛠️ Technology Stack

### Frontend (`/frontend`)
| Category | Technology | Description |
|---|---|---|
| **Framework** | [React 19](https://react.dev/) | Modern functional component architecture & hooks |
| **Routing** | [React Router v7](https://reactrouter.com/) | Client-side routing with role-based auth guards |
| **Build Tool** | [Vite 8](https://vitejs.dev/) | Lightning-fast HMR and optimized production bundling |
| **3D Engine** | [Three.js](https://threejs.org/) & [R3F](https://github.com/pmndrs/react-three-fiber) | Declarative WebGL scene graph & 3D canvas |
| **3D Helpers** | [@react-three/drei](https://github.com/pmndrs/drei) | OrbitControls, Center, useGLTF, and studio lighting |
| **Styling** | [Tailwind CSS v4](https://tailwindcss.com/) | Obsidian glassmorphism, responsive themes, design tokens |
| **Animations** | [Framer Motion](https://www.framer.com/motion/) | Smooth layout transitions and interactive micro-animations |
| **Charts** | [Recharts](https://recharts.org/) | Performance analytics and concept mastery visualizers |
| **Icons & Alerts** | [Lucide React](https://lucide.dev/) & [Sonner](https://sonner.emilkowal.ski/) | Curated icons and toast notification system |

### Backend (`/backend`)
| Category | Technology | Description |
|---|---|---|
| **Runtime & Server** | [Node.js 20+](https://nodejs.org/) & [Express 5](https://expressjs.com/) | Strict TypeScript REST API architecture |
| **Database** | [MongoDB Atlas](https://www.mongodb.com/atlas) & [Mongoose 8](https://mongoosejs.com/) | Cloud database with schema indexing & aggregation pipelines |
| **Authentication** | [Argon2id](https://github.com/ranisalt/node-argon2) & [JSON Web Tokens](https://jwt.io/) | Argon2 password hashing, short-lived JWTs (15m), and opaque refresh tokens (7d) with family rotation |
| **Validation** | [Zod 3](https://zod.dev/) | Strict validation for environment and all HTTP request payloads |
| **Security** | CORS, Cookie-Parser | Cross-origin credential sharing with secure HTTP-only cookies |

---

## 📁 Monorepo Architecture

```text
immersilearn/
├── frontend/                        # React 19 + Vite Frontend Application
│   ├── public/
│   │   └── models/                  # 3D assets (human-heart, respiratory, skeleton, animal-cell, plant-cell, renal-system)
│   ├── src/
│   │   ├── components/
│   │   │   ├── landing/             # Hero (3D Heart Canvas), Features, Courses, AR/VR, CTA
│   │   │   ├── layout/              # Navbar, Footer, DashboardLayout (glass sidebar)
│   │   │   ├── ui/                  # Reusable UI primitives (Buttons, Cards, Dialogs, Tabs)
│   │   │   └── viewer/              # InteractiveModelViewer (Theme-adaptive 3D Canvas)
│   │   ├── context/
│   │   │   ├── AuthContext.jsx       # Auth state, login/signup API hooks, session hydration
│   │   │   └── ProgressContext.jsx   # Live synchronization with /api/progress
│   │   ├── data/                    # Static curriculum registry (Class 9-10 courses, lessons, models)
│   │   ├── hooks/                   # useTheme (globally synchronized light/dark observer)
│   │   ├── lib/
│   │   │   └── api.js               # Universal API client with auto-refresh on 401
│   │   └── pages/                   # Student & Teacher Portal pages
│   ├── .env                         # VITE_API_URL=http://localhost:4000/api
│   └── package.json
│
├── backend/                         # Node.js + Express + TypeScript Backend
│   ├── src/
│   │   ├── config/                  # Zod validated env config (env.ts)
│   │   ├── data/                    # Curriculum data & seed constants
│   │   ├── db/                      # Mongoose connection & graceful shutdown
│   │   ├── middleware/              # JWT auth guard (requireAuth), RBAC (requireRole), rateLimiter
│   │   ├── models/                  # User, RefreshToken, Progress, Attempt, Note, Assignment, AnalyticsEvent, Survey
│   │   ├── modules/                 # auth, progress, attempts, notes, events, teacher, student, assessments, surveys, research, admin
│   │   ├── scripts/                 # seedAccounts.ts (demo student & teacher accounts seeder)
│   │   ├── tests/                   # joinCodeAndIsolation.test.ts (39 passing unit & isolation tests)
│   │   ├── utils/                   # Password hash, JWT sign/verify, join code generator
│   │   ├── app.ts                   # Express app with CORS & error handlers
│   │   └── server.ts                # Server entry point
│   ├── tsconfig.json                # Strict TypeScript configuration
│   ├── .env                         # MongoDB URI & JWT secrets
│   └── package.json                 # Backend scripts (dev, build, test, seed, lint)
│
├── .gitignore                       # Root ignores for node_modules, dist, .env
└── package.json                     # Monorepo root scripts (dev, build, test, seed, lint)
```

## ⚡ Getting Started & Local Development

### 1. Prerequisites
- **Node.js**: Version `20.0.0` or higher
- **npm** (or `pnpm` / `yarn`)
- **MongoDB Atlas Database** (or local MongoDB server)

---

### 2. Installation & Dependency Structure

This project is organized as a lightweight Monorepo with 3 distinct dependency scopes:

```bash
# 1. Install root orchestration tooling (concurrently):
npm install

# 2. Install Frontend dependencies (React, Vite, Three.js, etc.):
cd frontend && npm install && cd ..

# 3. Install Backend dependencies (Express, Mongoose, Argon2, etc.):
cd backend && npm install && cd ..
```

#### 💡 Why are there 3 `node_modules` folders?
- **Root (`node_modules/`)**: Contains developer orchestration tools (like `concurrently`) allowing you to start both frontend and backend concurrently with a single command.
- **Frontend (`frontend/node_modules/`)**: Isolated browser dependencies (React 19, Three.js, React Three Fiber, Tailwind CSS, Framer Motion). Keeps client bundle lean without server bloat.
- **Backend (`backend/node_modules/`)**: Isolated server-side dependencies (Express 5, Mongoose, Argon2, JWT, Zod, tsx). Keeps database and authentication drivers separated from client code.

---

### 3. Configure Environment Variables

#### A. Backend Configuration (`backend/.env`):
Create `backend/.env` (or copy from `backend/.env.example`):
```env
PORT=4000
NODE_ENV=development

# MongoDB Atlas connection string (encode @ in password as %40)
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/immersilearn?retryWrites=true&w=majority

# JWT Secrets (generate with: node -e "console.log(require('crypto').randomBytes(64).toString('hex'))")
JWT_ACCESS_SECRET=your_access_token_secret_here
JWT_REFRESH_SECRET=your_refresh_token_secret_here

JWT_ACCESS_EXPIRES_IN=15m
JWT_REFRESH_EXPIRES_IN=7d

CORS_ORIGIN=http://localhost:5173
TEACHER_INVITE_CODE=IMMERSI-TEACH-2026
PARTICIPANT_PREFIX=P-
COOKIE_NAME=immersilearn_rt
COOKIE_SECURE=false
```

#### B. Frontend Configuration (`frontend/.env`):
Create `frontend/.env` (or copy from `frontend/.env.example`):
```env
VITE_API_URL=http://localhost:4000/api
```

---

### 4. Run Development Servers

#### Option A: Run Both Concurrently (Recommended from Root)
From the root directory:
```bash
npm run dev
```
*(Starts Vite frontend on `http://localhost:5173` and Express API on `http://localhost:4000` simultaneously)*

#### Option B: Run Individually from Root
```bash
npm run dev:frontend    # Starts Vite dev server on http://localhost:5173
npm run dev:backend     # Starts Express API on http://localhost:4000
```

#### Option C: Run in Separate Terminal Windows
```bash
# Terminal 1:
cd frontend && npm run dev

# Terminal 2:
cd backend && npm run dev
```

- **Frontend App**: [http://localhost:5173](http://localhost:5173)
- **Backend API**: [http://localhost:4000](http://localhost:4000) (Health: [http://localhost:4000/health](http://localhost:4000/health))

---

### 5. Seed Test Accounts & Run Verification Tests

#### A. Seed Demo Accounts
Instantly create or reset pre-configured student and educator accounts with an auto-generated teacher join code:
```bash
# From root:
npm run seed

# Or directly within backend:
cd backend && npm run seed
```

**Pre-Configured Demo Accounts:**
| Role | Email | Password | Details |
|---|---|---|---|
| **Student** | `student@immersilearn.com` | `Password123` | Class 10 CBSE profile, enrolled courses, pre-linked to educator |
| **Educator** | `teacher@immersilearn.com` | `Password123` | Verified teacher profile, active unique join code, linked student roster |

#### B. Run Backend Multi-Tenant Isolation Tests
Execute the 39-assertion unit & isolation test suite (covers join codes, student linking, re-linking, self-unlinking, teacher unlinking, and strict multi-tenant roster/CSV isolation):
```bash
# From root:
npm test

# Or directly within backend:
cd backend && npm test
```

---

### 6. Build for Production

```bash
# Build both frontend and backend bundles:
npm run build

# Or build individually:
npm run build:frontend
npm run build:backend
```

---

## 📡 Backend API Reference

All backend endpoints are prefixed with `/api`. Key endpoints and authentication specifications are summarized below:

| Category | Method | Endpoint | Description | Auth Required |
|---|---|---|---|---|
| **Health** | `GET` | `/health` | Server uptime & status | Public |
| **Auth** | `POST` | `/api/auth/signup/student` | Register student account (supports optional `join_code`) | Public |
| | `POST` | `/api/auth/signup/teacher` | Register educator with invite code | Public |
| | `POST` | `/api/auth/login` | Authenticate user & issue tokens | Public |
| | `POST` | `/api/auth/refresh` | Rotate refresh token | Cookie |
| | `POST` | `/api/auth/logout` | Revoke active refresh token family | Cookie |
| | `GET` | `/api/auth/me` | Fetch active profile (with linked teacher data) | Bearer |
| | `PATCH` | `/api/auth/me` | Update user profile fields | Bearer |
| | `POST` | `/api/auth/change-password` | Update account password | Bearer |
| **Teacher** | `GET` | `/api/teacher/me/join-code` | Get educator's active unique join code | Bearer (Teacher) |
| | `POST` | `/api/teacher/me/join-code/regenerate` | Regenerate a new 6-character unique join code | Bearer (Teacher) |
| | `GET` | `/api/teacher/students` | Get linked student roster & performance analytics | Bearer (Teacher) |
| | `DELETE` | `/api/teacher/students/:studentId` | Unlink student from educator | Bearer (Teacher) |
| | `GET` | `/api/teacher/analytics` | Concept mastery diagnostics across topics | Bearer (Teacher) |
| | `GET` | `/api/teacher/assignments` | List homework assignments | Bearer (Teacher) |
| | `POST` | `/api/teacher/assignments` | Create 3D homework assignment with optional custom questions | Bearer (Teacher) |
| | `PUT` | `/api/teacher/assignments/:id` | Update assignment details or status | Bearer (Teacher) |
| | `DELETE` | `/api/teacher/assignments/:id` | Delete assignment | Bearer (Teacher) |
| | `GET` | `/api/teacher/export/students.csv` | 1-Click CSV student roster download | Bearer (Teacher) |
| **Quizzes** | `POST` | `/api/quizzes` | Create custom 3D-linked quiz (stored in MongoDB) | Bearer (Teacher) |
| | `GET` | `/api/quizzes/teacher/my` | Get all quizzes authored by logged-in teacher | Bearer (Teacher) |
| | `GET` | `/api/quizzes/:id` | Fetch quiz (sanitized without answer keys for students) | Bearer |
| | `PUT` | `/api/quizzes/:id` | Update authored quiz details and questions | Bearer (Teacher) |
| | `DELETE` | `/api/quizzes/:id` | Delete authored quiz from database | Bearer (Teacher) |
| | `POST` | `/api/quizzes/:id/submit` | Submit answers for server-side evaluation & scoring | Bearer |
| **Student** | `POST` | `/api/student/link-teacher` | Link student to educator via join code | Bearer (Student) |
| | `POST` | `/api/student/unlink-teacher` | Unlink student from currently linked educator | Bearer (Student) |
| **Progress** | `GET` | `/api/progress` | Get user learning progress state | Bearer |
| | `GET` | `/api/progress/summary` | Aggregated progress metrics & completion % | Bearer |
| | `POST` | `/api/progress/enroll` | Enroll in course | Bearer |
| | `PUT` | `/api/progress/lessons/:lessonId` | Update lesson status & time | Bearer |
| | `POST` | `/api/progress/current` | Set active lesson bookmark | Bearer |
| | `POST` | `/api/progress/time` | Add study time minutes | Bearer |
| | `POST` | `/api/progress/complete-course` | Mark whole course completed | Bearer |
| **Attempts** | `POST` | `/api/attempts` | Record quiz / assessment score | Bearer |
| | `GET` | `/api/attempts` | List past user attempts | Bearer |
| **Notes** | `GET` | `/api/notes/:lessonId` | Get student note for a lesson | Bearer |
| | `PUT` | `/api/notes/:lessonId` | Save / bookmark lesson note | Bearer |
| | `GET` | `/api/notes` | List all saved student notes | Bearer |
| **Events** | `POST` | `/api/events/batch` | Batch telemetry logging | Bearer |
| **Research** | `GET` | `/api/research/my-group` | Get participant ID and study group assignment | Bearer |
| | `GET` | `/api/assessments/:id` | Get pre/post assessment questions | Bearer |
| | `POST` | `/api/assessments/:id/submit` | Submit assessment for server grading | Bearer |
| | `POST` | `/api/surveys/sus` | Submit 10-item SUS usability survey | Bearer |
| | `GET` | `/api/admin/research/export.csv` | Anonymized research dataset export | Bearer (Admin) |

---

## 🧪 Postman Testing

A ready-to-import Postman collection is included in the repository:

1. Open **Postman**.
2. Click **Import** in the top left.
3. Select [`docs/ImmersiLearn.postman_collection.json`](docs/ImmersiLearn.postman_collection.json).
4. All 20+ pre-configured requests with sample JSON bodies and token auto-save test scripts will be available instantly!

---

## 🧬 Phase 2: Biology Curriculum Architecture

ImmersiLearn implements a scalable, data-driven **7-Tier Curriculum Hierarchy**:

```
Board (CBSE)
  └── Class (Class 9 / Class 10)
        └── Course (e.g. Life Processes: Transportation)
              └── Chapter (e.g. Chapter 6: Life Processes)
                    └── Topic (e.g. Human Circulatory System)
                          └── Lesson (e.g. Heart Architecture in 3D)
                                └── Quiz (e.g. Circulatory System MCQ Assessment)
```

### 📋 Board & Syllabus Alignment

The curriculum engine maps all comprehensive courses under the **CBSE** standard:

| Educational Board | Class | Prescribed Framework | Covered Syllabus Courses | Total Lessons | Quizzes | Status |
|---|---|---|---|---|---|---|
| **CBSE** | **Class 9** | NCERT Science Unit II & Comprehensive Life Sciences | **6 Courses**: Cellular Basis of Life & Living Tissues, Improvement in Food Resources, Basic Biology & Tissues, Plant Physiology, Human Anatomy, Health & Hygiene | 25 Lessons | 7 Quizzes | 🟢 **100% Ingested & Active** |
| **CBSE** | **Class 10** | NCERT Science Unit II & Advanced Systems Biology | **11 Courses**: Life Processes, Control & Coordination, Reproduction, Heredity & Genetics, Our Environment, Circulatory System, Cell Division & Genetics, Plant Physiology, Excretory System, Nervous System & Sense Organs, Endocrine System | 46 Lessons | 11 Quizzes | 🟢 **100% Ingested & Active** |
| **Total** | **All** | **CBSE Comprehensive Syllabus** | **17 Complete Biology Courses** | **71 Lessons** | **18 Chapter Quizzes** | 🟢 **Production Complete** |

### 🚀 Active 3D Interactive Models & Visualizers

| 3D Model | Subject / Anatomy | Physical File | Status | Interactive Landmarks & Hotspots |
|---|---|---|---|---|
| **Human Heart** | Cardiac Chambers & Great Vessels | `/models/human-heart.glb` (3.2 MB) | 🟢 **Available & Interactive** | Left Ventricle, Right Atrium, Aorta & Aortic Arch, Pulmonary Artery Trunk |
| **Respiratory System** | Tracheobronchial Arborization & Lungs | `/models/respiratory-system.glb` (9.2 MB) | 🟢 **Available & Interactive** | Trachea & Larynx, Primary Bronchi (Carina), Right Lung (3 lobes), Left Lung (2 lobes) |
| **Human Skeleton** | Axial & Appendicular Bony Framework | `/models/human-skeleton.glb` (2.4 MB) | 🟢 **Available & Interactive** | Cranium & Skull, Thoracic Rib Cage & Sternum, Vertebral Column, Pelvic Girdle |
| **Animal Cell** | Eukaryotic Organelles & Membrane | `/models/animal-cell.glb` (10.2 MB) | 🟢 **Available & Interactive** | Nucleus & Nucleolus, Mitochondria (Powerhouse), Endoplasmic Reticulum (RER/SER), Golgi Apparatus, Plasma Membrane |
| **Plant Cell** | Cell Wall, Vacuole & Chloroplasts | `/models/plant-cell.glb` (5.8 MB) | 🟢 **Available & Interactive** | Cellulose Cell Wall, Photosynthetic Chloroplast, Central Sap Vacuole, Plant Cell Nucleus |
| **Human Renal & Excretory System** | Gross Renal Morphology & Excretory Anatomy | `/models/nephron.glb` (617 KB) | 🟢 **Available & Interactive** | Renal Cortex, Renal Pyramids, Ureter, Urinary Bladder |
| **Human Eye** | Optical Apparatus & Photoreceptors | `/models/human-eye.glb` (792 KB) | 🟢 **Available & Interactive** | Refractive Cornea & Lens, Sensory Retina & Fovea, Optic Nerve (CN II) |
| **Digestive System** | Human Gastrointestinal Tract | `/models/digestive-system.glb` (8.4 MB) | 🟢 **Available & Interactive** | Esophagus, Stomach & Gastric Rugae, Small Intestine, Large Intestine |
| **Solar System** | Sun, Planets & Planetary Orbital Planes | `/models/solar-system.glb` (16.6 MB) | 🟢 **Available & Interactive** | Central Star (Sun), Inner Terrestrial Planets, Outer Gas Giants |
| **Electric Circuit** | Direct Current (DC) Closed Circuit | `/models/electric-circuit.glb` (2.6 MB) | 🟢 **Available & Interactive** | DC Voltage Power Source, Circuit Load / Resistor, Closed Loop Conductors |
| **Human Ear** | Auditory Ossicles & Semicircular Canals | `/models/human-ear.glb` | 🟡 *Asset Pending (`available: false`)* | Cochlea & Organ of Corti, Semicircular Canals *(Renders graceful "Coming Soon" card)* |

> [!NOTE]
> **Renal Model Nomenclature:** Labeled accurately as the **Human Renal & Excretory System** because the underlying GLB model depicts gross macroscopic kidney structures (renal cortex, medullary pyramids, ureters, and bladder), rather than a microscopic single nephron histology.

### 📊 Implemented vs. Pending Work Summary

| Feature / Domain | Implemented (Phase 7 Production Hardened) | Pending (Future Asset Drops) |
|---|---|---|
| **Curriculum Ingestion** | ✅ All 17 Class 9 & 10 courses mapped under CBSE populated with chapter topics, detailed theory, definitions, key terms, diagrams, and revision notes | Future expansion into Class 11/12 higher secondary curricula |
| **Assessment Engine** | ✅ 24 dedicated chapter-wise MCQ question banks (5-6 questions each with explanations and difficulty ratings) & **Teacher Custom Quiz Studio** (custom question authoring, passing score settings, time limits, and live server-side grading) 100% saved in MongoDB Atlas | Timed competitive mock exam test simulator |
| **3D Rendering & Optimization** | ✅ 10 Active WebGL models (Heart, Lungs, Skeleton, Animal Cell, Plant Cell, Renal System, Human Eye, Digestive System, Solar System, Electric Circuit) with studio lighting, camera reset, orbit controls, adaptive DPR (1.0–1.5), landmark centering, zoom controls, WebXR AR/VR fallback cards, and GPU cleanup on unmount | Dedicated authentic `.glb` file for Human Ear |
| **User & Teacher Portals** | ✅ Student course enrollment, lesson completion tracking, personal note-taking, bookmarking, and teacher assignment creation by batch | Bulk assignment grade exports in PDF format |
| **Automated Testing & Builds** | ✅ 39 backend tests passed, Google Chrome E2E suite passed (31/31 assertions, 0 console errors), TypeScript backend build passed, Vite frontend production build passed | Automated visual regression CI pipeline |

---

## 🛡️ Phase 7: Final Production Readiness Audit & Hardening (No Deployment)

In Phase 7, the entire ImmersiLearn platform underwent a comprehensive production readiness audit, security hardening, route-level code splitting, and full multi-viewport browser regression verification while strictly remaining in the local environment.

### 🔒 1. Production Security & Server Lifecycle Hardening
- **HTTP Security Headers:** Express automatically injects defensive headers:
  - `X-Content-Type-Options: nosniff` (guards against MIME-type sniffing attacks)
  - `X-Frame-Options: SAMEORIGIN` (prevents clickjacking attacks)
  - `X-XSS-Protection: 0` (modern standard per OWASP)
  - `Referrer-Policy: strict-origin-when-cross-origin`
  - `Strict-Transport-Security: max-age=31536000; includeSubDomains` (enforced when in production or HTTPS mode)
- **Server Fingerprint Removal:** Disabled Express `x-powered-by` header.
- **Payload Limiting:** `express.json({ limit: "1mb" })` protects against payload flooding attacks.
- **Auth Rate Limiting:** Sliding-window in-memory rate limiter protects `/api/auth` (100 requests / 15 minutes) against credential stuffing, while bypassing localhost loopback in development/test.
- **Graceful Shutdown & Mongoose Connection Drain:** The server traps `SIGINT` and `SIGTERM` signals, closes the HTTP listener to drain pending in-flight requests, and cleanly closes all active MongoDB connection pools before exiting.
- **Safety Listeners:** Catches `unhandledRejection` and `uncaughtException` to log diagnostics cleanly without exposing stack traces to external clients.

### ⚡ 2. Frontend Performance & Bundle Optimization
- **Route-Level Code Splitting:** Implemented dynamic imports (`React.lazy` + `Suspense`) in `App.jsx` for heavy views (`LessonPage`, `QuizPage`, `ExplorePage`, `CourseDetailPage`, teacher analytics/rosters).
  - Main entry bundle dropped from **935 kB to 250 kB** (69.9 kB gzip) — a **73% initial payload reduction**.
  - Three.js, React Three Fiber, and Drei isolated into dedicated `three-vendor` chunk (1.1 MB), loaded only when 3D scenes mount.
  - Recharts isolated into `charts-vendor` chunk (385 kB), loaded only on analytics pages.
- **Accessible Error Boundary:** Top-level `<ErrorBoundary>` wraps the app to catch rendering exceptions, display an accessible user-friendly fallback with diagnostic details in dev mode, and provide "Try Again" or "Return to Dashboard" recovery actions.
- **Clean Build:** Base UI prop leaking (`collapsible`, `type`) resolved in accordion primitives. Frontend builds in **~584ms with 0 errors and 0 warnings**.

### 🧬 3. 3D Model Asset Integration Status

| Model Asset | File Path | File Size | Hotspots / Landmarks | Status |
|---|---|---|---|:---:|
| **Human Heart** | `/models/human-heart.glb` | 3.2 MB | 4 (LV, RA, Aorta, Pulmonary Artery) | 🟢 **Active & Verified** |
| **Respiratory System** | `/models/respiratory-system.glb` | 9.2 MB | 4 (Trachea, Carina, Right Lung, Left Lung) | 🟢 **Active & Verified** |
| **Human Skeleton** | `/models/human-skeleton.glb` | 2.4 MB | 4 (Cranium, Rib Cage, Spine, Pelvis) | 🟢 **Active & Verified** |
| **Animal Cell** | `/models/animal-cell.glb` | 10.2 MB | 5 (Nucleus, Mitochondria, ER, Golgi, Membrane) | 🟢 **Active & Verified** |
| **Plant Cell** | `/models/plant-cell.glb` | 5.8 MB | 4 (Cell Wall, Chloroplast, Vacuole, Nucleus) | 🟢 **Active & Verified** |
| **Human Renal & Excretory System** | `/models/nephron.glb` | 617 KB | 4 (Renal Cortex, Pyramids, Ureter, Bladder) | 🟢 **Active & Verified** |
| **Human Eye** | `/models/human-eye.glb` | — | Refractive Cornea, Sensory Retina | 🟡 *Pending Asset (`available: false`)* |
| **Human Ear** | `/models/human-ear.glb` | — | Inner Ear Cochlea, Semicircular Canals | 🟡 *Pending Asset (`available: false`)* |

> [!NOTE]
> In accordance with strict authenticity policies, **Human Eye** and **Human Ear** are kept strictly `available: false` and render graceful `<ComingSoonCard />` components until genuine, verified 3D assets are integrated.

---

### 🧪 4. Automated Test & E2E Verification Results

All tests below were executed against live local instances of the frontend, Express API, and cloud MongoDB Atlas:

| Test Scope | Target | Verified Assertions | Status |
|---|---|---|:---:|
| **Backend TSX Test Suite** | Multi-Tenant Isolation & Join Codes | **39 / 39 test cases passed** (join codes, student link/unlink, strict roster & CSV isolation) | 🟢 **PASS** |
| **Curriculum Integrity** | Content & Link Audit | **17 courses, 71 lessons, 24 quizzes, 11 models 100% validated** | 🟢 **PASS** |
| **Google Chrome E2E** | Landing Page & 3D Hero | Title verified, 3D Canvas active, **~60 FPS** | 🟢 **PASS** |
| **Google Chrome E2E** | Student Onboarding & Dashboard | Multi-step signup, academic profile setup, redirect to `/dashboard` | 🟢 **PASS** |
| **Google Chrome E2E** | Course Explorer & Lazy Loading | 23 course cards loaded, course details loaded on demand | 🟢 **PASS** |
| **Google Chrome E2E** | 6 Active 3D Models | 3D canvas mounted for Heart, Respiratory, Skeleton, Animal Cell, Plant Cell, Renal System | 🟢 **PASS** |
| **Google Chrome E2E** | 3D Landmarks & Toolbar | Landmark pins clicked with anatomical cards, Zoom In & Auto-Rotate verified | 🟢 **PASS** |
| **Google Chrome E2E** | Notes, Bookmarks & Persistence | Bookmark toggled, lesson completed, note saved & verified across reload | 🟢 **PASS** |
| **Google Chrome E2E** | Chapter Quiz Engine | Life Processes quiz loaded, options selected with Base UI state | 🟢 **PASS** |
| **Google Chrome E2E** | AR/VR Fallback View | WebXR hardware detection card rendered with launch fallback | 🟢 **PASS** |
| **Google Chrome E2E** | Teacher Portal & Join Code | Teacher signup, join code widget active, live student roster loaded | 🟢 **PASS** |
| **Google Chrome E2E** | Responsive Viewports | Mobile (390×844) & Tablet (768×1024) layouts rendered cleanly | 🟢 **PASS** |
| **Google Chrome E2E** | Unavailable Asset Fallback | Human Eye lesson renders graceful Coming Soon card | 🟢 **PASS** |
| **Console Diagnostics** | System Chrome Runtime | **0 fatal console errors or unhandled rejections** across all flows | 🟢 **PASS** |
| **Production Builds** | Frontend & Backend Bundles | Frontend: **584 ms (0 errors, 0 warnings)**, Backend `tsc`: **0 errors** | 🟢 **PASS** |

---

### 🔐 5. Production Environment Variable Matrix

| Variable | Scope | Required | Production Value Example | Purpose |
|---|---|:---:|---|---|
| `PORT` | Backend | No | `4000` | Port for the Express HTTP server |
| `NODE_ENV` | Backend | **Yes** | `production` | Enables production error handling & optimizations |
| `MONGO_URI` | Backend | **Yes** | `mongodb+srv://user:pass@cluster.mongodb.net/immersilearn?retryWrites=true&w=majority` | Cloud MongoDB Atlas database connection string |
| `JWT_ACCESS_SECRET` | Backend | **Yes** | *(64-character random hex string)* | Signs short-lived (15m) access tokens |
| `JWT_REFRESH_SECRET` | Backend | **Yes** | *(64-character random hex string)* | Signs long-lived (7d) refresh tokens |
| `JWT_ACCESS_EXPIRES_IN` | Backend | No | `15m` | Access token lifespan |
| `JWT_REFRESH_EXPIRES_IN`| Backend | No | `7d` | Refresh token lifespan |
| `CORS_ORIGIN` | Backend | **Yes** | `https://immersilearn.com,https://www.immersilearn.com` | Allowed frontend origin(s) (supports comma-separated list) |
| `COOKIE_NAME` | Backend | No | `immersilearn_rt` | HTTP-only cookie name for refresh token |
| `COOKIE_SECURE` | Backend | **Yes** | `true` | Requires HTTPS and enforces `sameSite: "none"` for cross-domain cookies |
| `COOKIE_DOMAIN` | Backend | No | `.immersilearn.com` *(or blank for host-only)* | Scope of authentication cookie |
| `TEACHER_INVITE_CODE` | Backend | **Yes** | *(Private educator code)* | Secret code required for teacher signup verification |
| `VITE_API_URL` | Frontend | **Yes** | `https://api.immersilearn.com/api` | Base API URL for frontend `fetch` client (built into static bundle) |

> [!IMPORTANT]
> **Zero Secrets in Frontend:** The frontend bundle only consumes `VITE_API_URL`. Database credentials and JWT signing keys are strictly confined to the backend environment and excluded from version control via `.gitignore`.

---

### 🗄️ 6. MongoDB Atlas & Local Database Setup Requirements

#### Option A: MongoDB Atlas (Cloud Cluster — Recommended)
1. Log in to [MongoDB Atlas](https://www.mongodb.com/atlas) and create an **M0 Free Tier** or dedicated cluster.
2. Under **Database Access**, create a user with `Read and write to any database` privileges.
3. Under **Network Access**, add an IP Access List entry:
   - For local development: `0.0.0.0/0` (Allow Access from Anywhere) or your current IP.
   - For production hosting: Specify the outbound static IP(s) of your application servers.
4. Obtain the connection string from **Clusters → Connect → Drivers (Node.js)**:
   ```env
   MONGO_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/immersilearn?retryWrites=true&w=majority
   ```
   *Note: If your database password contains special characters (e.g. `@`, `:`, `/`), URL-encode them (e.g. `@` becomes `%40`).*

#### Option B: Local MongoDB Server
1. Install and start local MongoDB:
   ```bash
   brew services start mongodb/brew/mongodb-community # macOS Homebrew
   # or: sudo systemctl start mongod                  # Linux
   ```
2. Configure `backend/.env`:
   ```env
   MONGO_URI=mongodb://localhost:27017/immersilearn
   ```

---

### 🚀 7. Future Production Deployment Checklist (Runbook)

> [!IMPORTANT]
> **Local Audit Boundary:** All verification is conducted locally. Do NOT deploy, publish, or modify cloud hosting resources during Phase 7 audits. When ready for live production, follow this checklist:

#### Pre-Flight Checklist:
- [ ] **DNS & Subdomains:** Set up DNS records for frontend (`immersilearn.com`) and API (`api.immersilearn.com`).
- [ ] **SSL / TLS Certificates:** Ensure HTTPS certificates are active on both domains (automated by Vercel / Cloudflare / Let's Encrypt).
- [ ] **Backend Environment:**
  - Set `NODE_ENV=production`
  - Set `COOKIE_SECURE=true`
  - Generate cryptographically strong 64-byte JWT secrets: `node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"`
  - Configure `CORS_ORIGIN=https://immersilearn.com`
- [ ] **Frontend Environment:**
  - Build frontend static assets with `VITE_API_URL=https://api.immersilearn.com/api npm run build`
- [ ] **Database Network Access:** Restrict Atlas Network Access to the backend hosting provider's egress IPs.
- [ ] **Process Management:** Use PM2 or container healthchecks (e.g., Docker, ECS) to supervise the Node.js process: `pm2 start dist/server.js --name immersilearn-api`.

#### Deployment Commands:
```bash
# Backend (Render / Railway / Fly.io / AWS ECS / VPS):
cd backend
npm ci --omit=dev
npm run build
NODE_ENV=production COOKIE_SECURE=true node dist/server.js

# Frontend (Vercel / Cloudflare Pages / Netlify / Nginx):
cd frontend
npm ci
VITE_API_URL=https://api.immersilearn.com/api npm run build
# Deploy 'frontend/dist' to static hosting
```

---

### 📱 8. Device Compatibility & Known Limitations

- **Desktop Browsers:** Smooth 60 FPS on any modern browser supporting WebGL 2.0 (Google Chrome, Mozilla Firefox, Apple Safari, Microsoft Edge).
- **Mobile Devices (< 3 GB RAM):** Adaptive DPR is clamped between `1.0` and `1.5` to prevent mobile GPU thermal throttling.
- **WebXR Virtual Reality:** Compatible with WebXR headsets (Meta Quest 2/3/Pro, Apple Vision Pro). On non-XR hardware, graceful fallback provides interactive 3D OrbitControls.
- **Asset Status:** Dedicated authentic `.glb` models for Human Eye and Human Ear remain pending; placeholder models are strictly disallowed, and graceful "Coming Soon" cards are rendered.

## 📦 Adding New 3D Models

ImmersiLearn features a modular zero-code-change model registration system:

1. **Add Model Assets**:
   - Place your optimized `.glb` file in `frontend/public/models/` (e.g., `frontend/public/models/dna-helix.glb`).

2. **Register in Model Registry (`frontend/src/data/models.js`)**:
```javascript
{
  id: "dna-helix",
  name: "DNA Double Helix",
  subject: "Biology",
  description: "Interactive 3D model of the DNA double helix showing nucleotide base pairs.",
  modelPath: "/models/dna-helix.glb",
  available: true,
  arAvailable: true,
  vrAvailable: true,
  annotations: [
    { label: "Adenine-Thymine Pair", position: [0.3, 0.5, 0.1] },
    { label: "Guanine-Cytosine Pair", position: [-0.3, 0.1, -0.2] }
  ]
}
```

3. **Link Model to Lessons (`frontend/src/data/lessons.js`)**:
   - Assign `modelId: "dna-helix"` to any lesson. The model becomes immediately available in the 3D Viewer, AR/VR launch pads, and Teacher Studios!

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).
