# AI Mastery Academy

A beautiful, interactive 30-day web app to learn AI engineering from zero to production-ready.

## Features

- **30 comprehensive lessons** across 4 weeks (Foundations → LLMs → Agents → Production)
- **Embedded video lessons** from top educators (3Blue1Brown, Andrej Karpathy, etc.)
- **Code examples** with copy-to-clipboard for every concept
- **Interactive quizzes** with explanations after each lesson
- **4 capstone projects** (chatbot, RAG Q&A, research agent, final project)
- **35+ glossary terms** with search and category filters
- **Progress tracking** with achievements, skills tracker, and notes (saved in localStorage)
- **Beautiful dark UI** with animations, gradients, and responsive design

## Living Syllabus (Automated)

The curriculum updates itself daily via GitHub Actions — **no human in the loop**.

- **Schedule:** Every day at 6:00 AM UTC
- **Workflow:** `.github/workflows/morning-syllabus-check.yml`
- **Script:** `scripts/morning-check/run.mjs`
- **Output:** Morning briefs appear on the Updates page

### Optional: smarter briefs

Add `OPENAI_API_KEY` to GitHub repo Secrets → Settings → Secrets → Actions.
The bot will use GPT-4o-mini to write teacher-quality summaries.

### Manual test

```bash
node scripts/morning-check/run.mjs
FORCE_MORNING_CHECK=1 node scripts/morning-check/run.mjs
```

See `.cursor/automations/morning-syllabus-check.md` for Cursor Automation setup (backup).

## Quick Start

```bash
cd ai-mastery-academy
npm install
npm run dev
```

Open http://localhost:5173

## Build

```bash
npm run build
npm run preview
```

## Curriculum Overview

| Week | Topic | Days |
|------|-------|------|
| 1 | Foundations (AI, ML, LLMs, Prompts, APIs) | 1-7 |
| 2 | Building with LLMs (RAG, Vector DBs, Tools) | 8-14 |
| 3 | Agents (ReAct, LangGraph, MCP, Safety) | 15-21 |
| 4 | Production (Deploy, Fine-tune, Testing) | 22-30 |

## Tech Stack

- React 19 + TypeScript
- Vite
- Tailwind CSS v4
- Framer Motion
- React Router
- Lucide Icons
