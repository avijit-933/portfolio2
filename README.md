# Avijit Patra — AI Engineer Portfolio

A premium, 3D-animated portfolio built with **React + Vite + Tailwind CSS + Framer Motion + React Three Fiber**, backed by a **FastAPI** service that sends contact-form emails over SMTP and powers a floating AI assistant answering questions from a local JSON knowledge base.

```
avijit-portfolio/
├── frontend/     React + Vite site (UI, 3D hero, all sections, AI assistant widget)
└── backend/      FastAPI service (SMTP contact form + JSON-based chatbot)
```

## 1. Run the backend

```bash
cd backend
python -m venv venv
source venv/bin/activate        # Windows: venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env
```

Edit `.env` and fill in your SMTP credentials (Gmail example: create an
[App Password](https://myaccount.google.com/apppasswords) — do not use your real password).

```bash
uvicorn main:app --reload --port 8000
```

Endpoints:
- `POST /api/contact` — sends an email for the contact form
- `POST /api/chat` — the JSON-based AI assistant (`{"message": "..."}` → `{"reply": "...", "suggestions": [...]}`)
- `GET  /docs` — interactive Swagger UI

The chatbot answers **only** from `backend/data/portfolio.json` using keyword matching —
no external LLM API calls, no cost, and it always stays accurate to your resume data.
Edit that JSON file to update what the assistant (and the site) says about you.

## 2. Run the frontend

```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:5173. The site talks to the backend at `http://localhost:8000`
by default. To point at a different backend (e.g. in production), create
`frontend/.env` with:

```
VITE_API_URL=https://your-backend-domain.com
```

## 3. Customize content

- All resume-style content (education, internships, skills, certifications,
  projects, hackathons, contact links) lives in **one file**:
  `frontend/src/data/portfolio.json` (mirrored at `backend/data/portfolio.json`
  for the chatbot). Edit it in both places, or wire the backend to serve it so
  there's a single source of truth.
- Drop your resume PDF at `frontend/public/resume/Avijit_Patra_Resume.pdf`
  (the Hero and Contact "Download Resume" buttons already point there).
- Certificate images / screenshots: add real images and swap the placeholder
  icon blocks in `Certifications.jsx` and `Projects.jsx` for `<img>` tags.

## 4. Build for production

```bash
cd frontend
npm run build      # outputs static site to frontend/dist
```

Deploy `frontend/dist` to any static host (Vercel, Netlify, Cloudflare Pages).
Deploy `backend/` to any Python host (Render, Railway, Fly.io) and set the
`ALLOWED_ORIGINS` env var to your deployed frontend URL.

## Notes on scope

This build covers the full site structure from the brief (hero with 3D neural
globe + particle field, about, education, internships timeline, skills with
animated bars, certifications with a detail modal, projects, hackathon
achievement, contact form, floating AI assistant, dark/light theme, custom
cursor, scroll progress bar, glassmorphism styling). A few things are left as
clearly-marked placeholders for you to fill in with real assets: the profile
photo, certificate screenshots, resume PDF, and live project/demo URLs.
