# CLAUDE.md — Vì Sao Nhỉ? / Why Why Kids

> Read this file first. Read other files only when needed for your task.

## Product Summary

Bilingual Vietnamese-English educational web app for children aged 4–10. Kids explore curated science/nature questions with explanations, stories, vocabulary, experiments, quizzes, audio narration, and illustrations. Inspired by "Mười Vạn Câu Hỏi Vì Sao" (A Million Whys).

**Current Phase:** 0 — Project Setup & Documentation. See `docs/development-roadmap.md`.

## Non-Negotiable Rules

1. **Child safety first.** No AI chat for children. No external links. No ads. No user-generated content. No data collection in MVP.
2. **Bilingual always.** Every user-facing string: `{ vi: "...", en: "..." }`. Three modes: vi, en, bilingual (default).
3. **Follow the roadmap.** Complete one phase before starting the next. No skipping ahead.
4. **No paid APIs in MVP.** Web Speech API for TTS. Placeholder SVGs for illustrations. No Supabase until Phase 7.
5. **Local data only (MVP).** All content in `src/data/` as typed TypeScript exports. No API calls, no database.
6. **No `any` types.** TypeScript strict mode everywhere.

## Tech Stack

| Concern | Choice |
|---------|--------|
| Framework | Next.js 14+ App Router |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS |
| Data (MVP) | Local `.ts` files in `src/data/` |
| Audio (MVP) | Web Speech API |
| Images (MVP) | Placeholder SVGs |
| Database | None → Supabase (Phase 7) |
| Deploy | Vercel |
| Package manager | pnpm |

## Read Only What Is Needed

**Do not read every document for every task.** Load only the files relevant to your current task. Use the context map below.

## Task-Specific Context Map

| If your task involves… | Read these files |
|------------------------|-----------------|
| **Product decisions, feature scope, MVP boundaries** | `docs/product-brief.md`, `skills/product/SKILL.md` |
| **Building UI components, pages, layouts** | `docs/technical-architecture.md`, `skills/frontend/SKILL.md` |
| **Writing question/quiz/vocabulary content** | `skills/content/SKILL.md`, `docs/content-style-guide.md` |
| **Reviewing content for child safety** | `skills/safety/SKILL.md`, `docs/child-safety-content-policy.md` |
| **Audio narration, TTS, Web Speech API** | `skills/audio/SKILL.md`, `docs/audio-narration-guide.md` |
| **Illustrations, image prompts, alt text** | `skills/illustration/SKILL.md`, `docs/illustration-style-guide.md` |
| **Data models, types, seed data, Supabase plan** | `skills/data/SKILL.md`, `docs/data-model.md` |
| **Checking current phase and task list** | `docs/development-roadmap.md` |
| **Running a specific development phase** | `docs/claude-prompts.md`, `docs/development-roadmap.md` |

**Start with the `skills/` file** — it has the do/don't rules and checklists. Read the `docs/` file only if you need deeper reference detail.

## Development Workflow

1. Check `docs/development-roadmap.md` for the current phase.
2. Read only the skill/doc files relevant to your task (see context map).
3. Build incrementally — simplest correct version first.
4. Data first, then UI. Create content in `src/data/`, then build components to display it.
5. Test at 375px mobile viewport as primary.

## Coding Style

- **Components:** `PascalCase.tsx` in `src/components/{feature}/`. One component per file.
- **Data files:** `kebab-case.ts` in `src/data/`. Export named typed arrays.
- **Types:** `kebab-case.ts` in `src/types/`. Export named interfaces.
- **Utilities:** `camelCase.ts` in `src/lib/`.
- **Pages:** Next.js App Router convention (`page.tsx`, `layout.tsx`).
- **Data access:** All queries go through `src/lib/content.ts`. Components never import data files directly.
- **Fonts:** Quicksand (headings) + Nunito (body) via `next/font`.
- **Images:** Always `next/image` with `width`, `height`, `alt`.
- **Mobile-first:** Base styles for 375px, then `sm:`, `md:`, `lg:` breakpoints.
- **Touch targets:** Minimum 44×44px for all interactive elements.
- **Server components by default.** Add `"use client"` only for interactivity, browser APIs, or context consumers.

## Safety Quick-Check

Before committing any content or feature, verify:

- [ ] No prohibited content (violence, fear, substances, personal data requests)
- [ ] Experiments use household items only — no fire, sharp objects, chemicals
- [ ] Quiz feedback never says "Wrong!" — use "Almost! Try again!"
- [ ] Images reviewed: no scary elements, no stereotypes, no embedded text
- [ ] All text bilingual, Vietnamese diacritics correct

Full checklist → `skills/safety/SKILL.md`

## What Not To Do

- ❌ Read all docs at session start — read only what your task needs.
- ❌ Build features from a future phase.
- ❌ Use paid APIs, external services, or database in MVP.
- ❌ Add AI chat, social features, ads, or in-app purchases.
- ❌ Hardcode strings — use `BilingualText` shape.
- ❌ Import data files directly in components — use `src/lib/content.ts`.
- ❌ Use `any`, `as` type assertions, or `dangerouslySetInnerHTML`.
- ❌ Create desktop-only layouts — mobile-first always.
- ❌ Skip the safety checklist for "simple" content.
- ❌ Over-engineer. No premature abstractions.
