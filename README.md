# Samarth Rajendra — Portfolio

> An editorial portfolio site with an AI assistant tucked into the corner. Ask it
> anything about my experience, research, and projects.

![Built with](https://img.shields.io/badge/Built%20with-React%20%2B%20Vite-61dafb?style=flat-square)
![LLM](https://img.shields.io/badge/LLM-Ollama%20%7C%20Groq-54A59F?style=flat-square)
![Deployed on](https://img.shields.io/badge/Deployed%20on-Vercel-black?style=flat-square)

## The site

A scrolling portfolio — work, projects, publications, and life outside the
terminal — in a print-inspired design language: Fraunces and Outfit, a black
canvas with beige ink and a turquoise accent, hairline rules instead of cards,
and a light mode that flips it to beige paper.

The chat assistant lives behind the small **Ask AI** button in the bottom-right
corner. It streams from the same `/api/chat` endpoint as before.

## Quick start

```bash
# 1. Install Ollama + pull a model (local LLM for the assistant)
ollama pull llama3.2

# 2. Install dependencies
npm run install:all

# 3. Start both servers (in two terminals)
ollama serve
npm run dev
```

Visit `http://localhost:5173`. The page renders without the backend — only the
assistant needs it.

## Editing the content

| What                                          | Where                                      |
| --------------------------------------------- | ------------------------------------------ |
| Bio, experience, projects, publications, links | `frontend/src/data/profile.js`             |
| What the AI assistant knows                    | `frontend/src/data/profileData.js`          |
| Photos                                         | `frontend/public/images/` (see its README) |
| Colors, type, spacing                          | `frontend/src/styles/theme.css`            |
| Résumé PDF                                     | `frontend/public/resume.pdf`               |
| Where the contact form sends                   | `CONTACT_TO` env var, defaults to my email |

Photos are optional — any missing file renders as a labelled placeholder frame,
so the layout is never broken while you gather them.

The contact form needs `RESEND_API_KEY` to actually send email; see
[DEPLOYMENT.md](./DEPLOYMENT.md). Without it the form falls back to a pre-filled
`mailto:` link, so a note is never silently dropped.

## Structure

```
frontend/src/
├── components/
│   ├── editorial.jsx   # Design primitives: Meta, Display, Hairline, Reveal, Marquee…
│   ├── ChatWidget.jsx  # The corner assistant (SSE streaming)
│   └── Photo.jsx       # Image frame with placeholder fallback
├── sections/           # One file per page section
├── data/               # profile.js (site) + profileData.js (assistant)
└── styles/             # theme.css (tokens) · sections.css · chat.css
```

## Full deployment guide

See [DEPLOYMENT.md](./DEPLOYMENT.md) for local setup, Vercel deployment, custom
domain, and the self-hosted VPS option.

## Tech stack

React · Vite · Express · Ollama · Groq · Vercel Edge Functions

---

_Built by Samarth Rajendra — AI/ML Engineer @ USC_
