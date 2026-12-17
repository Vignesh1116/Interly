# JobReady Pro

**JobReady Pro** is a full-stack Walk-in Interview & English Communication Preparation Platform built for learners preparing for Non-IT and Healthcare Operations walk-in interviews (AR Caller, US Healthcare/RCM, Voice Process, Non-Voice Process, Customer Support, Technical Support, Telecaller, BPO, Email & Chat Support).

It supports **two independent learner profiles** (`Me` and `My Friend`) under one workspace with completely isolated progress, speaking history, quiz accuracy, mock interviews, 7-day intensive programme status, and weekly walk-in interview planners.

---

## Tech Stack

- **Frontend:** React 18, Vite, TypeScript, Tailwind CSS, React Router, Recharts, Lucide Icons
- **Backend:** Python FastAPI, Pydantic v2, SQLAlchemy 2, Alembic migrations, PyJWT, SQLite (default local dev) / PostgreSQL-ready
- **Speech & Audio:** Browser `MediaRecorder` API (private local audio storage) + Web Speech API (`SpeechRecognition` / `speechSynthesis`) with full text/transcript fallbacks

---

## Key Features Implemented

1. **English Communication Mastery**
   - **Think in English Training (Levels 1–4):** Words, Simple Sentences, Workplace Situations, and Spontaneous Speaking with Tanglish coaching, useful English phrases, corrections, and retry loop.
   - **Own Topic Speaking Practice:** 26+ Beginner/Intermediate/Advanced topics, random generator, 10s prep timer, 30s/1m/2m speaking challenges, voice recording + live transcript + text input.
   - **How to Speak on Any Topic (IMREC Framework):** 5-step structure (Intro, Main Point, Reason, Example, Conclusion), starters, mid-speech recovery phrases, and guided practice.
   - **Fluency & Confidence Builder:** Timed 1m/2m challenges, Picture Description SVG scenes, Storytelling, Shadowing & Read Aloud, WPM, filler words, and vocabulary variety tracking.
2. **Structured English Grammar (21 Topics):** Parts of speech through Conditionals & Common Regional Mistakes — each with Tanglish explanation, English rule, correct vs incorrect comparisons, and 10 graded practice questions.
3. **Sentence Formation Lab:** Meaning-based Tamil-to-English patterns (no literal word-by-word translation), interactive Sentence Rearrangement, Error Correction, and Basic-to-Professional Expansion.
4. **Listening & Pronunciation Practice:** Workplace, Customer Service, and HR audio dialogues (`speechSynthesis` + transcript fallback), Listen & Repeat, Confused Words, and Word/Sentence Stress.
5. **Walk-in Role Tracks (9 Roles):** AR Caller, US Healthcare/RCM, Voice Process, Non-Voice, Customer Support, Technical Support, Telecaller, BPO, Email & Chat Support — each with overview, responsibilities, vocabulary, scenarios, sample calls, and graded assessment.
6. **HR Interview Master (20 Questions):** Expectations, Tanglish structure, hideable benchmark example, own written/voice response, grammar upgrade, and blind retry.
7. **Aptitude & Recruitment Assessment:** Timed Verbal Ability, Quantitative Aptitude, and Logical Reasoning tests across Easy/Medium/Hard with explanations and weak-topic detection.
8. **Typing & Email Lab:** 1m/3m/5m live WPM & accuracy typing tests + Workplace Email evaluator (tone, clarity, grammar, structure).
9. **Group Discussion Training:** 10 GD topics + 7-stage phrase bank + timed speaking practice.
10. **Mock Interview Simulator:** 8 interview tracks asking one question at a time with dynamic follow-up questions and post-session rubric scoring.
11. **7-Day Intensive Preparation Programme:** Communication-first daily schedule with deep links, revision notes, daily assessment scores, and repeatable days (no artificial locks).
12. **Walk-in Interview Readiness Planner:** Default 2 weekly slots (customizable), full company/role/shift/JD tracking, 8-point pre-interview checklist, and post-interview reflection.
13. **Dashboard & Analytics:** Real metrics calculated directly from database activity (no hardcoded demo charts).

---

## Setup & Run Instructions

### 1. Backend (FastAPI + SQLite/PostgreSQL)

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\pip install -r requirements.txt

# Optional: copy .env.example to .env and customize SECRET_KEY / DATABASE_URL / AI_PROVIDER
Copy-Item .env.example .env

# Run Alembic database migrations
.\.venv\Scripts\alembic upgrade head

# Start backend server (auto-seeds default learners & curriculum on startup)
.\.venv\Scripts\uvicorn app.main:app --reload --port 8000
```

API interactive docs are available at `http://127.0.0.1:8000/docs`.

### 2. Frontend (React + Vite)

```powershell
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173` in Chrome or Edge (recommended for Web Speech API live transcription).

### 3. Running Tests

```powershell
cd backend
.\.venv\Scripts\pytest -v
```

```powershell
cd frontend
npm run build
```

---

## Environment Variables (`backend/.env`)

- `DATABASE_URL`: Defaults to `sqlite:///./jobready_pro.db`. For PostgreSQL, set `postgresql+psycopg://user:password@host:5432/jobready_pro`.
- `SECRET_KEY`: JWT signing secret (replace in production).
- `AI_PROVIDER`: `rule_based` (default, works out of the box with zero external API keys) or `openai` (optional server-side integration with `OPENAI_API_KEY`).

---

## Honest Notes on Speech & AI Evaluation

- **Rule-Based Linguistic Analysis:** By default, grammar corrections, filler-word counts, WPM, email scoring, and HR/mock interview rubric feedback run via deterministic server-side rules (`evaluation_source: "rule_based"`). No fabricated AI claims are shown.
- **Browser Speech Compatibility:** Live voice transcription uses the browser Web Speech API (`SpeechRecognition` / `webkitSpeechRecognition`, best in Chrome/Edge). When unavailable, `MediaRecorder` audio capture and direct text input remain fully functional.
- **Pronunciation Accuracy:** Word/sentence stress lessons and TTS playback are included, while phonetic pronunciation accuracy is explicitly not scored unless an external phonetic speech engine is integrated.
