# Morning Syllabus Check — Cursor Automation

> **One-time setup, then zero human in the loop.**

## Create the automation (2 minutes)

1. Open **[cursor.com/automations/new](https://cursor.com/automations/new)**
2. Configure exactly as below
3. Save & activate — done forever

---

## Automation config

| Field | Value |
|-------|-------|
| **Name** | `AI Mastery Academy — Morning Syllabus Check` |
| **Trigger** | Scheduled → `0 6 * * *` (daily 6:00 AM UTC) |
| **Repository** | `vamshiganesh98/LeetCode` |
| **Branch** | `main` (or your default branch) |
| **Model** | Composer 2.5 or GPT-5.5 High |
| **Tools** | Open PR (optional), MCP cursor-cloud |

---

## Prompt (copy-paste)

```
Run morning syllabus check for AI Mastery Academy — fully automated, no human approval needed.

## Steps
1. Run: `node scripts/morning-check/run.mjs`
   - If OPENAI_API_KEY is available in secrets, the script uses AI to write the brief
   - Otherwise it uses the template engine (still works)

2. If the script updated files, commit and push:
   - ai-mastery-academy/src/data/updates/auto.json
   - scripts/morning-check/state.json
   - Commit message: `chore(academy): morning syllabus check YYYY-MM-DD`

3. If nothing new was found, exit cleanly — do NOT create empty commits.

4. Optionally scan for major spec/framework changes (MCP, LangGraph, OpenAI API)
   and update affected lesson files in ai-mastery-academy/src/data/ if warranted.

## Rules
- Never ask the user for confirmation
- Never skip the check — always run the script
- Only commit when files actually changed
- Keep briefs factual, no hype
- Max 1 brief per day (script enforces this)

## Output
Post a one-line summary as a commit message. No PR needed if pushing to main.
```

---

## GitHub Actions (already in repo — primary automation)

The repo includes `.github/workflows/morning-syllabus-check.yml` which runs the **same script** daily at 6 AM UTC with zero Cursor involvement.

**To activate:** merge to `main`. GitHub Actions runs automatically.

**Optional:** Add `OPENAI_API_KEY` to repo Secrets → Settings → Secrets → Actions for smarter AI-written briefs.

---

## Manual test

```bash
node scripts/morning-check/run.mjs
FORCE_MORNING_CHECK=1 node scripts/morning-check/run.mjs
```

---

## What gets updated automatically

| File | Purpose |
|------|---------|
| `ai-mastery-academy/src/data/updates/auto.json` | New morning briefs (shown in Updates page) |
| `scripts/morning-check/state.json` | Tracks seen articles (prevents duplicates) |

Students see new content on the **Updates** page with an amber notification dot.
