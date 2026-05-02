# Skill: Product Decisions — Vì Sao Nhỉ? / Why Why Kids

> Use this skill when making product decisions: feature scope, prioritization, trade-offs, user experience direction, and MVP boundaries.

---

## When to Use This Skill

- Deciding whether a feature belongs in MVP or is deferred.
- Evaluating a user request that might conflict with the product vision.
- Choosing between two implementation approaches based on user impact.
- Assessing whether a new content topic fits the app.
- Making UI/UX trade-offs (simplicity vs. functionality).
- Deciding on language/localization behavior.

---

## Project-Specific Rules

### 1. The User is a Child (Age 4–10)

Every product decision must pass this test: **"Would a 6-year-old understand this without help?"**

- If the answer is no, simplify.
- If the answer is "maybe with a parent," that's acceptable for ages 4–6.
- If the answer is "only an adult would understand," it belongs in the parent dashboard, not the child-facing UI.

### 2. MVP Boundary is Sacred

These features are **IN** the MVP:
- Topic browsing, question pages, language toggle, daily question, search, quiz, audio narration (Web Speech API), placeholder illustrations, mock parent dashboard, mobile-first design, PWA.

These features are **OUT** of the MVP:
- User accounts, AI chat, paid APIs, user-generated content, ads, in-app purchases, video content, social features, gamification beyond quizzes, dark mode.

**Do not add features from the "out" list unless the project owner explicitly requests it.** If you think a feature should move from "out" to "in," propose it with a rationale and wait for approval.

### 3. Bilingual is the Core Value Proposition

- Vietnamese and English are equals. Neither is a "translation."
- The default display mode is bilingual (both languages visible).
- Every feature must work in all three modes: vi, en, bilingual.
- If a feature works only in one language, it is incomplete.

### 4. Follow the Phased Roadmap

- Do not build Phase 3 features while in Phase 1.
- Do not add "nice to have" features that aren't in the current phase.
- If a feature feels like it should exist but isn't in the roadmap, add it to the decision log in `docs/development-roadmap.md` and flag it for discussion.

### 5. Safety Overrides Features

If a feature creates a child-safety concern, it is rejected regardless of its value. Examples:
- ❌ "Let kids type their own questions" → Open-ended input is Phase 8 (admin-only).
- ❌ "Add a chat mascot that answers questions" → AI chat is not in MVP.
- ❌ "Link to Wikipedia for more info" → No external links.

---

## Do and Don't Rules

### Do

- ✅ Prioritize mobile experience (375px) over desktop.
- ✅ Default to the simpler implementation.
- ✅ Include both Vietnamese and English in every user-facing feature.
- ✅ Consider the parent perspective (safety, trust, educational value).
- ✅ Refer to `docs/product-brief.md` Section 4 (MVP Scope) before adding features.
- ✅ Log product decisions in the roadmap's Decision Log.
- ✅ Think about what a child does when they're bored — make it easy to explore.

### Don't

- ❌ Add features that require a backend in Phases 1–6.
- ❌ Add features that require paid APIs.
- ❌ Add dark mode, themes, or personalization in MVP.
- ❌ Add social sharing, comments, or messaging.
- ❌ Make the parent dashboard the primary experience — it's secondary.
- ❌ Over-engineer. Build the simplest correct version first.
- ❌ Create features that pressure children to spend more time (streaks, FOMO, timers).

---

## Implementation Checklist

When making a product decision, answer these questions:

- [ ] Does this feature serve children aged 4–10 or their parents?
- [ ] Is this feature in the current phase of the roadmap?
- [ ] Does it work in all three language modes (vi, en, bilingual)?
- [ ] Does it pass the child-safety policy?
- [ ] Can it be built with local data (no backend, no paid APIs)?
- [ ] Does it work on mobile (375px viewport)?
- [ ] Is it the simplest correct implementation?
- [ ] Does the project owner need to approve this before building?

---

## Example Scenarios

### Scenario 1: "Should we add a favorites/bookmarks feature?"

**Analysis:**
- Serves children (saves questions they like) ✅
- Not in MVP roadmap (it's in Phase 7 with Supabase) ❌
- Would need persistent storage (localStorage could work for MVP, but Supabase is planned) ⚠️

**Decision:** Defer to Phase 7. Add to backlog. If the project owner asks, a `localStorage`-only version could be a lightweight addition in Phase 4.

### Scenario 2: "Should we add difficulty filtering on topic pages?"

**Analysis:**
- Serves children (find easier/harder questions) ✅
- Difficulty field exists in the data model ✅
- Simple to implement (filter on existing data) ✅
- Not explicitly in the roadmap but doesn't conflict ⚠️

**Decision:** Can be added as a small enhancement in Phase 2 or 3 without disrupting the plan. Propose to project owner.

### Scenario 3: "Should we add a chatbot that answers follow-up questions?"

**Analysis:**
- Would serve children (deeper learning) ✅
- Violates child-safety policy (no AI chat in MVP) ❌
- Requires paid API ❌

**Decision:** Rejected for MVP. Flagged for Phase 8 as admin-only AI tool.

---

## Common Mistakes to Avoid

1. **Building features for adults and calling them "for kids."** If it requires reading a paragraph of instructions, it's not for a 4-year-old.

2. **Treating Vietnamese as secondary.** Don't write English content first and "translate" it. Write both simultaneously as equals.

3. **Scope creep via "quick additions."** A "quick" feature still needs to work in 3 language modes, on mobile, and pass safety review. Nothing is truly quick.

4. **Ignoring the parent.** Parents decide whether a child uses this app. The app must feel trustworthy at a glance — no ads, no dark patterns, no data collection notices.

5. **Optimizing for engagement over education.** This is not a game. Quizzes are for learning reinforcement, not scores and leaderboards. Never pressure a child to "do more."

6. **Forgetting offline.** Phase 6 adds PWA support, but even before that, the app should be fast and lightweight because local data requires no network.
