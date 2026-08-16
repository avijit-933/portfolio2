"""
FastAPI backend for Avijit Patra's portfolio.

Two responsibilities:
1. POST /api/contact  -> sends an email via SMTP when someone submits the contact form.
2. POST /api/chat     -> a lightweight keyword-matching "AI assistant" that answers
                         questions about Avijit using ONLY the local portfolio.json file
                         (no external LLM API calls, as requested).

Run locally:
    cd backend
    python -m venv venv && source venv/bin/activate   (Windows: venv\\Scripts\\activate)
    pip install -r requirements.txt
    cp .env.example .env   # then fill in your SMTP credentials
    uvicorn main:app --reload --port 8000
"""

import json
import os
import re
import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
from pathlib import Path
from typing import List

from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, EmailStr, Field

load_dotenv()

BASE_DIR = Path(__file__).resolve().parent
DATA_PATH = BASE_DIR / "data" / "portfolio.json"

with open(DATA_PATH, "r", encoding="utf-8") as f:
    PORTFOLIO = json.load(f)

app = FastAPI(title="Avijit Patra Portfolio API", version="1.0.0")

# --- CORS -------------------------------------------------------------------
# In production, replace "*" with your actual frontend origin(s).
ALLOWED_ORIGINS = os.getenv("ALLOWED_ORIGINS", "https://portfolio2-brown-sigma.vercel.app/").split(",")

app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOWED_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- SMTP config --------------------------------------------------------------
SMTP_HOST = os.getenv("SMTP_HOST", "smtp.gmail.com")
SMTP_PORT = int(os.getenv("SMTP_PORT", "587"))
SMTP_USER = os.getenv("SMTP_USER")          # your sending email address
SMTP_PASSWORD = os.getenv("SMTP_PASSWORD")  # SMTP app password (never a raw account password)
CONTACT_RECEIVER = os.getenv("CONTACT_RECEIVER", SMTP_USER)


# ============================= Models ========================================

class ContactRequest(BaseModel):
    name: str = Field(..., min_length=1, max_length=100)
    email: EmailStr
    subject: str = Field(..., min_length=1, max_length=150)
    message: str = Field(..., min_length=1, max_length=5000)


class ContactResponse(BaseModel):
    success: bool
    detail: str


class ChatRequest(BaseModel):
    message: str = Field(..., min_length=1, max_length=1000)


class ChatResponse(BaseModel):
    reply: str
    suggestions: List[str] = []


# ============================= Contact endpoint ==============================

@app.post("/api/contact", response_model=ContactResponse)
def send_contact_message(payload: ContactRequest):
    if not SMTP_USER or not SMTP_PASSWORD:
        raise HTTPException(
            status_code=500,
            detail="Email is not configured on the server. Set SMTP_USER and SMTP_PASSWORD.",
        )

    msg = MIMEMultipart()
    msg["From"] = SMTP_USER
    msg["To"] = CONTACT_RECEIVER
    msg["Reply-To"] = payload.email
    msg["Subject"] = f"[Portfolio Contact] {payload.subject}"

    body = (
        f"New message from portfolio contact form\n\n"
        f"Name: {payload.name}\n"
        f"Email: {payload.email}\n"
        f"Subject: {payload.subject}\n\n"
        f"Message:\n{payload.message}\n"
    )
    msg.attach(MIMEText(body, "plain"))

    try:
        with smtplib.SMTP(SMTP_HOST, SMTP_PORT) as server:
            server.starttls()
            server.login(SMTP_USER, SMTP_PASSWORD)
            server.sendmail(SMTP_USER, [CONTACT_RECEIVER], msg.as_string())
    except smtplib.SMTPException as exc:
        raise HTTPException(status_code=502, detail=f"Failed to send email: {exc}") from exc

    return ContactResponse(success=True, detail="Message sent successfully.")


# ============================= Chatbot (JSON-based) ==========================

def _flatten_knowledge() -> dict:
    """Build a set of quick-lookup text blobs from portfolio.json for keyword matching."""
    p = PORTFOLIO
    blobs = {
        "about": p["profile"]["summary"],
        "skills": "; ".join(f"{k}: {', '.join(v)}" for k, v in p["skills"].items()),
        "education": " | ".join(
            f"{e['degree']} at {e['institute']} ({e['detail']}, {e['year']})" for e in p["education"]
        ),
        "internships": " | ".join(
            f"{i['organization']} ({i['duration']}) - tech: {', '.join(i['technologies'])}"
            + (
                "; projects: " + ", ".join(pr["name"] for pr in i["projects"])
                if i["projects"]
                else ""
            )
            for i in p["internships"]
        ),
        "projects": " | ".join(
            f"{pr['name']}: {pr['description']} Features: {', '.join(pr['features'])}"
            for pr in p["projects"]
        ),
        "certifications": " | ".join(
            f"{c['name']} ({c['issuer']}, {c['date']})" for c in p["certifications"]
        ),
        "hackathons": " | ".join(
            f"{h['event']} - {h['achievement']}" for h in p["hackathons"]
        ),
        "contact": f"Email: {p['profile']['email']} | LinkedIn: {p['profile']['linkedin']} | GitHub: {p['profile']['github']}",
    }
    return blobs


KNOWLEDGE = _flatten_knowledge()

INTROS = {
    "about": f"{PORTFOLIO['profile']['name']} is {PORTFOLIO['profile']['role']}. ",
    "skills": "Here's a breakdown of his skills: ",
    "education": "His education history: ",
    "internships": "His internship experience: ",
    "projects": "Here are some projects he's built: ",
    "certifications": "His certifications: ",
    "hackathons": "Hackathon achievements: ",
    "contact": "You can reach him here: ",
}

# Category-level keywords, used for scoring (not first-match) so mixed or
# noisy phrasing still lands on the best category.
CATEGORY_KEYWORDS = {
    "projects": ["project", "built", "build", "made", "developed", "portfolio project", "interview platform", "attendance", "rag chatbot", "app", "system"],
    "internships": ["intern", "ocac", "experience", "worked", "work experience", "job"],
    "certifications": ["certificat", "credential", "nptel", "coursera", "udemy", "anthropic", "course"],
    "skills": ["skill", "technolog", "tech stack", "know", "language", "tool", "programming", "framework", "proficient", "good at"],
    "education": ["educat", "college", "school", "cgpa", "degree", "study", "gift autonomous", "university", "grade"],
    "hackathons": ["hackathon", "award", "achievement", "win", "won", "trophy", "giet hackfest", "competition"],
    "contact": ["contact", "email", "reach", "linkedin", "github", "hire", "connect", "phone"],
    "about": ["who is avijit", "about avijit", "tell me about", "who are you", "introduce", "who is he", "background", "bio"],
}

GREETINGS = ["hi", "hello", "hey", "yo", "good morning", "good evening", "good afternoon"]
THANKS = ["thank", "thanks", "thx", "appreciate"]

SUGGESTIONS = [
    "Tell me about Avijit",
    "What projects has he built?",
    "What technologies does he know?",
    "Show internship experience",
    "What certifications does he have?",
    "How can I contact him?",
]


def _score_categories(text: str) -> list[tuple[str, int]]:
    scores = []
    for key, keywords in CATEGORY_KEYWORDS.items():
        score = sum(1 for kw in keywords if kw in text)
        if score:
            scores.append((key, score))
    scores.sort(key=lambda x: x[1], reverse=True)
    return scores


def _find_entity_answer(text: str) -> str | None:
    """Look for a specific named project, skill, certification, or hackathon
    in the message and answer about that single item precisely, instead of
    dumping the whole category. Returns None if nothing specific matched."""
    p = PORTFOLIO

    for pr in p["projects"]:
        # match on the project name or any distinctive word in it (4+ chars)
        name_words = [w.lower() for w in pr["name"].split() if len(w) > 3]
        if pr["name"].lower() in text or any(w in text for w in name_words):
            stack = "; ".join(f"{k}: {', '.join(v)}" for k, v in pr["stack"].items())
            return (
                f"{pr['name']}: {pr['description']} "
                f"Tech stack — {stack}. Features: {', '.join(pr['features'])}."
            )

    for c in p["certifications"]:
        name_words = [w.lower() for w in c["name"].split() if len(w) > 3]
        if c["name"].lower() in text or (name_words and all(w in text for w in name_words[:2])):
            return f"{c['name']} — issued by {c['issuer']} in {c['date']} (Credential ID: {c['credentialId']})."

    for h in p["hackathons"]:
        if h["event"].lower() in text or "hackfest" in text:
            return f"{h['event']}: {h['achievement']}. You can see the announcement on LinkedIn."

    for skill_list in p["skills"].values():
        for s in skill_list:
            if s.lower() in text and len(s) > 2:
                # find which category this skill belongs to
                category = next(cat for cat, items in p["skills"].items() if s in items)
                return f"Yes — {s} is one of {p['profile']['name']}'s {category} skills."

    for i in p["internships"]:
        if "ocac" in text and i["duration"] in text:
            techs = ", ".join(i["technologies"])
            return f"Internship at {i['organization']} ({i['duration']}): worked with {techs}."

    return None


def _match_intent(message: str) -> tuple[str, str | None]:
    text = message.lower().strip()

    if any(text == g or text.startswith(g + " ") or text.startswith(g + ",") for g in GREETINGS):
        return "greeting", None
    if any(t in text for t in THANKS):
        return "thanks", None

    entity_answer = _find_entity_answer(text)
    if entity_answer:
        return "entity", entity_answer

    scores = _score_categories(text)
    if scores:
        return scores[0][0], None

    return "fallback", None


@app.post("/api/chat", response_model=ChatResponse)
def chat(payload: ChatRequest):
    kind, entity_reply = _match_intent(payload.message)
    name = PORTFOLIO["profile"]["name"]

    if kind == "greeting":
        reply = f"Hey! I'm here to answer questions about {name} — his projects, skills, internships, certifications, or how to reach him. What would you like to know?"
    elif kind == "thanks":
        reply = "You're welcome! Let me know if you'd like to know anything else about Avijit."
    elif kind == "entity":
        reply = entity_reply
    elif kind == "fallback":
        reply = (
            f"I'm not totally sure I understood that. I can tell you about {name}'s projects, "
            "internships, skills, education, certifications, hackathon achievement, or contact details — "
            "try asking about one of those!"
        )
    else:
        fact = KNOWLEDGE.get(kind, KNOWLEDGE["about"])
        reply = f"{INTROS.get(kind, '')}{fact}"

    return ChatResponse(reply=reply, suggestions=SUGGESTIONS)


@app.get("/api/health")
def health():
    return {"status": "ok"}


@app.get("/")
def root():
    return {"message": "Avijit Patra portfolio API. See /docs for endpoints."}
