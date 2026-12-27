# AI Engineering Academy

An interactive single-file HTML training platform covering AI engineering from foundations to production deployment.

## Quick Start

```bash
# Clone and open — no install required
git clone https://github.com/btaira/ai-academy.git
cd ai-academy
open src/ai-academy.html        # macOS
start src/ai-academy.html       # Windows
xdg-open src/ai-academy.html    # Linux
```

## What's Inside

12 courses, 175 modules of hands-on AI engineering training. Course order
follows the learner journey: model fundamentals → communicating with it →
managing its inputs → grounding it in data → practical synthesis →
connecting tools → autonomous agents → applying AI to software engineering
practice → a specialized vertical.

| # | Course | Modules | Topics |
|---|--------|---------|--------|
| 1 | LLM Fundamentals | 16 | Tokens, attention, sampling, quantization, local models |
| 2 | Prompt Engineering | 14 | Zero-shot, few-shot, CoT, system prompts, optimization |
| 3 | Context Engineering | 14 | Token budget, ordering, compression, memory, failure modes |
| 4 | RAG Deep Dive | 14 | Embeddings, vector DBs, chunking, reranking, evaluation |
| 5 | AI Skills Training | 17 | Prompting, evaluation, tool design, automation, ethics |
| 6 | Model Context Protocol | 16 | Architecture, protocol, web, mobile, CLI, vendors |
| 7 | Agentic AI Systems | 16 | Reasoning, memory, planning, tools, multi-agent, safety |
| 8 | Managing Vibe-Coded Projects | 15 | Structure, CLAUDE.md, anti-bloat, git hygiene, refactoring |
| 9 | QA Stack & GitHub Actions | 14 | Unit tests, integration, E2E, GitHub Actions, AI test gen |
| 10 | Docker with AI | 13 | Dockerfile, Compose, images, scripts, AI prompts |
| 11 | AI for Hardware Engineers | 13 | Compliance, schematic review, BOM, test data, documentation |
| 12 | Video Library | 13 | Curated AI engineering videos and related learning resources |

Every course ends with a Go Deeper resource list, a scored Knowledge Check
quiz, and a printable Quick Reference cheatsheet.

## Architecture

The core training application lives in `src/ai-academy.html` — one file, no build step, no application dependencies. The separate research papers library is in `src/papers/`; linked online resources and optional AI features may require network access.

The platform is **data-driven**: adding a course means adding an entry to the `COURSES` array and corresponding panels to the `PANEL_CONTENT` object. The sidebar, navigation, quiz engine, and progress tracking all build themselves from those structures.

See `docs/architecture.md` for the full technical walkthrough.
See `docs/adding-a-course.md` to add new courses.

Some panels link out to supplementary content stored alongside the app
rather than inlined in the HTML:
- `docs/sources/` — source notes backing a panel's external "Pro Tip" links
- `docs/notebooks/` — runnable Jupyter notebooks for hands-on exercises (e.g. `attention-hands-on.ipynb`, also openable with one click in [Try Jupyter](https://jupyter.org/try-jupyter/lab/), no install required)

These are linked with absolute `github.com/.../blob/...` URLs, not relative
paths — the app is viewed both as a local file and via GitHub Pages, and
relative paths resolve differently (and break) between the two.

## Browser & Device Support

The core training app uses plain HTML/CSS/JS without storage APIs and includes a `viewport` meta tag — it
runs in any modern browser with no install. Verified responsive down to
tablet width (768px). Below that there's a single breakpoint
(`@media (max-width: 740px)`) that narrows the sidebar to 210px rather
than collapsing it into a menu, so on narrow phone screens (≤~430px
portrait) the content column gets cramped. Landscape phone widths and
anything tablet-sized or larger look as intended.

## Development with Claude Code

```bash
# Validate after any edit
node scripts/validate.js

# See stats
node scripts/build-stats.js

# Refresh the generated course registry after catalog changes
node scripts/build-stats.js --write-registry
```

To see a change rendered without a real browser (e.g. in this
container), use the `run-ai-academy` skill — drives the file headlessly
via Playwright and takes screenshots. See
`.claude/skills/run-ai-academy/SKILL.md`.

Read `CLAUDE.md` before starting any session — it's the AI's briefing document.

## Contributing

See `docs/adding-a-course.md` for the process. The prompt templates in `prompts/` are the fastest path to high-quality new content.

## Versions

The row at the top of the page shows the version, when the courses were last updated, and the next refresh. Its text is in `src/ai-academy.html`, so an old cached script cannot leave it empty. Update the version there and in the footer on every change.

- **Minor (v1.0 → v1.1):** a content refresh, a fix, or a small change.
- **Major (v1.x → v2.0):** a redesign, or a section added or removed.

The [commit history](https://github.com/btaira/ai-academy/commits/master/) is the changelog: one commit per version, titled `v1.1: what changed`. The header links to all sites and to this repository, and its Light / Dark / Auto choice is shared by every btaira.github.io page.
