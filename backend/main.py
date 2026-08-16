"""
FastAPI backend for Avijit Patra's portfolio.

Responsibilities:
1. POST /api/contact -> sends an email using the Brevo HTTPS API.
2. POST /api/chat    -> keyword-based AI assistant using portfolio.json.
"""

import json
import os
import re
from pathlib import Path
from typing import List

import requests
from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, EmailStr, Field


# ============================= Configuration =================================

load_dotenv()

BASE_DIR = Path(__file__).resolve().parent
DATA_PATH = BASE_DIR / "data" / "portfolio.json"

with open(DATA_PATH, "r", encoding="utf-8") as f:
    PORTFOLIO = json.load(f)


app = FastAPI(
    title="Avijit Patra Portfolio API",
    version="1.0.0"
)


# ============================= CORS ===========================================

ALLOWED_ORIGINS = os.getenv(
    "ALLOWED_ORIGINS",
    "https://portfolio2-brown-sigma.vercel.app"
).split(",")

ALLOWED_ORIGINS = [origin.strip() for origin in ALLOWED_ORIGINS if origin.strip()]

app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOWED_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ============================= Brevo Configuration ============================

# These values must be added in Render Environment Variables.
BREVO_API_KEY = os.getenv("BREVO_API_KEY")
MAIL_FROM = os.getenv("MAIL_FROM")
MAIL_TO = os.getenv("MAIL_TO")


# ============================= Models =========================================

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


# ============================= Contact endpoint ===============================

@app.post("/api/contact", response_model=ContactResponse)
def send_contact_message(payload: ContactRequest):

    # Check Brevo API configuration
    if not BREVO_API_KEY:
        raise HTTPException(
            status_code=500,
            detail="BREVO_API_KEY is not configured on the server."
        )

    if not MAIL_FROM:
        raise HTTPException(
            status_code=500,
            detail="MAIL_FROM is not configured on the server."
        )

    if not MAIL_TO:
        raise HTTPException(
            status_code=500,
            detail="MAIL_TO is not configured on the server."
        )

    # Email content
    email_data = {
        "sender": {
            "name": "Avijit Patra Portfolio",
            "email": MAIL_FROM
        },
        "to": [
            {
                "email": MAIL_TO,
                "name": "Avijit Patra"
            }
        ],
        "replyTo": {
            "email": str(payload.email),
            "name": payload.name
        },
        "subject": f"[Portfolio Contact] {payload.subject}",
        "textContent": (
            "New message from portfolio contact form\n\n"
            f"Name: {payload.name}\n"
            f"Email: {payload.email}\n"
            f"Subject: {payload.subject}\n\n"
            f"Message:\n{payload.message}\n"
        )
    }

    # Brevo HTTPS API headers
    headers = {
        "accept": "application/json",
        "api-key": BREVO_API_KEY,
        "content-type": "application/json"
    }

    try:
        # Send email using HTTPS instead of SMTP
        response = requests.post(
            "https://api.brevo.com/v3/smtp/email",
            headers=headers,
            json=email_data,
            timeout=20
        )

        # Successful Brevo response
        if response.status_code in (200, 201):

            print("Brevo email sent successfully.")
            print("Brevo response:", response.text)

            return ContactResponse(
                success=True,
                detail="Message sent successfully."
            )

        # Brevo returned an error
        print("Brevo API error")
        print("Status:", response.status_code)
        print("Response:", response.text)

        raise HTTPException(
            status_code=502,
            detail="Brevo failed to send the email."
        )

    except requests.RequestException as exc:

        print("Brevo connection error:", str(exc))

        raise HTTPException(
            status_code=502,
            detail="Could not connect to Brevo email service."
        ) from exc


# ============================= Chatbot ========================================

def _flatten_knowledge() -> dict:
    """Build quick-lookup text blobs from portfolio.json."""

    p = PORTFOLIO

    blobs = {
        "about": p["profile"]["summary"],

        "skills": "; ".join(
            f"{k}: {', '.join(v)}"
            for k, v in p["skills"].items()
        ),

        "education": " | ".join(
            f"{e['degree']} at {e['institute']} "
            f"({e['detail']}, {e['year']})"
            for e in p["education"]
        ),

        "internships": " | ".join(
            f"{i['organization']} ({i['duration']}) - "
            f"tech: {', '.join(i['technologies'])}"
            + (
                "; projects: "
                + ", ".join(pr["name"] for pr in i["projects"])
                if i["projects"]
                else ""
            )
            for i in p["internships"]
        ),

        "projects": " | ".join(
            f"{pr['name']}: {pr['description']} "
            f"Features: {', '.join(pr['features'])}"
            for pr in p["projects"]
        ),

        "certifications": " | ".join(
            f"{c['name']} ({c['issuer']}, {c['date']})"
            for c in p["certifications"]
        ),

        "hackathons": " | ".join(
            f"{h['event']} - {h['achievement']}"
            for h in p["hackathons"]
        ),

        "contact": (
            f"Email: {p['profile']['email']} | "
            f"LinkedIn: {p['profile']['linkedin']} | "
            f"GitHub: {p['profile']['github']}"
        ),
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


# ============================= Chatbot Keywords ===============================

CATEGORY_KEYWORDS = {
    "projects": [
        "project",
        "built",
        "build",
        "made",
        "developed",
        "portfolio project",
        "interview platform",
        "attendance",
        "rag chatbot",
        "app",
        "system"
    ],

    "internships": [
        "intern",
        "ocac",
        "experience",
        "worked",
        "work experience",
        "job"
    ],

    "certifications": [
        "certificat",
        "credential",
        "nptel",
        "coursera",
        "udemy",
        "anthropic",
        "course"
    ],

    "skills": [
        "skill",
        "technolog",
        "tech stack",
        "know",
        "language",
        "tool",
        "programming",
        "framework",
        "proficient",
        "good at"
    ],

    "education": [
        "educat",
        "college",
        "school",
        "cgpa",
        "degree",
        "study",
        "gift autonomous",
        "university",
        "grade"
    ],

    "hackathons": [
        "hackathon",
        "award",
        "achievement",
        "win",
        "won",
        "trophy",
        "giet hackfest",
        "competition"
    ],

    "contact": [
        "contact",
        "email",
        "reach",
        "linkedin",
        "github",
        "hire",
        "connect",
        "phone"
    ],

    "about": [
        "who is avijit",
        "about avijit",
        "tell me about",
        "who are you",
        "introduce",
        "who is he",
        "background",
        "bio"
    ],
}


GREETINGS = [
    "hi",
    "hello",
    "hey",
    "yo",
    "good morning",
    "good evening",
    "good afternoon"
]

THANKS = [
    "thank",
    "thanks",
    "thx",
    "appreciate"
]


SUGGESTIONS = [
    "Tell me about Avijit",
    "What projects has he built?",
    "What technologies does he know?",
    "Show internship experience",
    "What certifications does he have?",
    "How can I contact him?",
]


# ============================= Chatbot Functions ==============================

def _score_categories(text: str) -> list[tuple[str, int]]:
    scores = []

    for key, keywords in CATEGORY_KEYWORDS.items():

        score = sum(
            1
            for kw in keywords
            if kw in text
        )

        if score:
            scores.append((key, score))

    scores.sort(
        key=lambda x: x[1],
        reverse=True
    )

    return scores


def _find_entity_answer(text: str) -> str | None:

    p = PORTFOLIO

    # Projects
    for pr in p["projects"]:

        name_words = [
            w.lower()
            for w in pr["name"].split()
            if len(w) > 3
        ]

        if (
            pr["name"].lower() in text
            or any(w in text for w in name_words)
        ):

            stack = "; ".join(
                f"{k}: {', '.join(v)}"
                for k, v in pr["stack"].items()
            )

            return (
                f"{pr['name']}: {pr['description']} "
                f"Tech stack — {stack}. "
                f"Features: {', '.join(pr['features'])}."
            )

    # Certifications
    for c in p["certifications"]:

        name_words = [
            w.lower()
            for w in c["name"].split()
            if len(w) > 3
        ]

        if (
            c["name"].lower() in text
            or (
                name_words
                and all(
                    w in text
                    for w in name_words[:2]
                )
            )
        ):

            return (
                f"{c['name']} — issued by "
                f"{c['issuer']} in {c['date']} "
                f"(Credential ID: {c['credentialId']})."
            )

    # Hackathons
    for h in p["hackathons"]:

        if (
            h["event"].lower() in text
            or "hackfest" in text
        ):

            return (
                f"{h['event']}: "
                f"{h['achievement']}. "
                f"You can see the announcement on LinkedIn."
            )

    # Skills
    for skill_list in p["skills"].values():

        for s in skill_list:

            if (
                s.lower() in text
                and len(s) > 2
            ):

                category = next(
                    cat
                    for cat, items in p["skills"].items()
                    if s in items
                )

                return (
                    f"Yes — {s} is one of "
                    f"{p['profile']['name']}'s "
                    f"{category} skills."
                )

    # Internship
    for i in p["internships"]:

        if (
            "ocac" in text
            and i["duration"] in text
        ):

            techs = ", ".join(
                i["technologies"]
            )

            return (
                f"Internship at {i['organization']} "
                f"({i['duration']}): "
                f"worked with {techs}."
            )

    return None


def _match_intent(
    message: str
) -> tuple[str, str | None]:

    text = message.lower().strip()

    # Greetings
    if any(
        text == g
        or text.startswith(g + " ")
        or text.startswith(g + ",")
        for g in GREETINGS
    ):
        return "greeting", None

    # Thanks
    if any(
        t in text
        for t in THANKS
    ):
        return "thanks", None

    # Specific entity
    entity_answer = _find_entity_answer(text)

    if entity_answer:
        return "entity", entity_answer

    # Category
    scores = _score_categories(text)

    if scores:
        return scores[0][0], None

    return "fallback", None


# ============================= Chat endpoint ==================================

@app.post("/api/chat", response_model=ChatResponse)
def chat(payload: ChatRequest):

    kind, entity_reply = _match_intent(
        payload.message
    )

    name = PORTFOLIO["profile"]["name"]

    if kind == "greeting":

        reply = (
            f"Hey! I'm here to answer questions about "
            f"{name} — his projects, skills, internships, "
            f"certifications, or how to reach him. "
            f"What would you like to know?"
        )

    elif kind == "thanks":

        reply = (
            "You're welcome! Let me know if you'd "
            "like to know anything else about Avijit."
        )

    elif kind == "entity":

        reply = entity_reply

    elif kind == "fallback":

        reply = (
            f"I'm not totally sure I understood that. "
            f"I can tell you about {name}'s projects, "
            f"internships, skills, education, certifications, "
            f"hackathon achievement, or contact details — "
            f"try asking about one of those!"
        )

    else:

        fact = KNOWLEDGE.get(
            kind,
            KNOWLEDGE["about"]
        )

        reply = (
            f"{INTROS.get(kind, '')}"
            f"{fact}"
        )

    return ChatResponse(
        reply=reply,
        suggestions=SUGGESTIONS
    )


# ============================= Health =========================================

@app.get("/api/health")
def health():

    return {
        "status": "ok"
    }


# ============================= Root ===========================================

@app.get("/")
def root():

    return {
        "message": (
            "Avijit Patra portfolio API. "
            "See /docs for endpoints."
        )
    }