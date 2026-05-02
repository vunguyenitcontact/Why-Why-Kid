# Product Brief: Vì Sao Nhỉ? / Why Why Kids

---

## 1. Product Overview

**Vì Sao Nhỉ? / Why Why Kids** is a bilingual Vietnamese-English educational web app for children aged 4–10. It transforms the classic "A Million Whys" (Mười Vạn Câu Hỏi Vì Sao) concept into an interactive, mobile-first web experience.

Children explore curated questions across science, nature, animals, space, the human body, emotions, and daily life. Each question includes a short child-friendly explanation, a story or analogy, vocabulary words, an optional mini experiment, a quiz, audio narration, and an illustration.

The app is designed for:
- **Children (4–10):** To explore, learn, and have fun.
- **Parents:** To feel confident their child is using a safe, educational, ad-free app.
- **Vietnamese families abroad:** To help children maintain Vietnamese language skills while learning in English.

---

## 2. Problem Statement

1. **Limited bilingual Vietnamese-English educational content** exists for young children in app form.
2. **"A Million Whys"** is a beloved concept but exists mostly as static books — not interactive, not audio-enabled, not bilingual.
3. **Parents worry** about screen time quality — most children's apps have ads, in-app purchases, or unmoderated content.
4. **Vietnamese diaspora families** struggle to find digital educational tools that support Vietnamese language exposure alongside English.

---

## 3. Target Users

### Primary: Children aged 4–10
- **4–6 years old:** Listen to narration, look at illustrations, explore with a parent. Simpler vocabulary.
- **7–10 years old:** Read independently, take quizzes, explore topics, learn vocabulary.

### Secondary: Parents & Caregivers
- Want a safe, educational alternative to YouTube/games.
- Value bilingual exposure (especially Vietnamese).
- Want to see what their child is learning (parent dashboard).

### Tertiary: Vietnamese language teachers
- Can use the app as supplementary classroom material.

---

## 4. MVP Scope (Phases 1–6)

### What's IN the MVP

| Feature | Description |
|---------|-------------|
| **Topic browsing** | 8–10 curated topics with icons (Animals, Space, Human Body, Nature, Weather, Food, Emotions, Daily Life, Ocean, Inventions) |
| **Question pages** | 5–8 questions per topic, each with explanation, story, vocabulary, experiment, quiz |
| **Language toggle** | Switch between Vietnamese, English, or bilingual display |
| **Daily question** | One featured question per day on the homepage |
| **Search** | Simple text search across all questions |
| **Quiz** | 3–4 multiple-choice questions per topic |
| **Audio narration** | Web Speech API read-aloud for question text |
| **Illustrations** | Placeholder SVGs/illustrations for each question |
| **Parent dashboard** | Static mock showing "what your child explored today" |
| **Mobile-first design** | Optimized for phone and tablet screens |
| **PWA support** | Installable, works offline for cached content |

### What's NOT in the MVP

| Excluded | Reason |
|----------|--------|
| User accounts / login | Deferred to Phase 7 (Supabase) |
| AI chat for children | Safety concern — no open-ended AI in MVP |
| Paid APIs | Cost — use free/local alternatives |
| User-generated content | Safety — curated only |
| Ads | Child safety policy |
| In-app purchases | Not appropriate for MVP |
| Video content | Scope — keep to text, audio, images |
| Social features | Safety — no sharing, commenting, or messaging |
| Gamification beyond quizzes | Scope — keep simple |

---

## 5. Content Strategy

### Topic Categories (MVP)

1. 🐾 **Động vật / Animals** — Why do cats purr? Why do fish have scales?
2. 🌌 **Vũ trụ / Space** — Why does the Moon change shape? Why is the sky blue?
3. 🧬 **Cơ thể người / Human Body** — Why do we yawn? Why does our tummy growl?
4. 🌿 **Thiên nhiên / Nature** — Why do leaves change color? Why does it rain?
5. ⛅ **Thời tiết / Weather** — Why is there thunder? What makes a rainbow?
6. 🍎 **Thức ăn / Food & Nutrition** — Why is sugar sweet? Why do onions make us cry?
7. 💛 **Cảm xúc / Emotions** — Why do we cry when sad? Why do we laugh?
8. 🏠 **Cuộc sống hàng ngày / Daily Life** — Why do we brush our teeth? Why is the sky dark at night?

### Content per Question

Each question entry includes:
- **Question** (vi + en)
- **Short explanation** (vi + en, 50–100 words, age-appropriate)
- **Story/analogy** (vi + en, relatable scenario)
- **Vocabulary** (3–5 key words with definitions in both languages)
- **Mini experiment** (optional, safe at-home activity)
- **Quiz** (3–4 multiple choice questions)
- **Illustration** (placeholder in MVP)
- **Audio narration** (Web Speech API in MVP)

---

## 6. Long-Term Vision (Post-MVP)

### Phase 7: Backend & User Accounts
- Supabase for auth, database, storage.
- User progress tracking (questions read, quizzes taken).
- Parent dashboard with real data.
- Favorites and bookmarks.

### Phase 8: AI-Assisted Admin Tools
- AI helps draft new question content (admin-only, never child-facing).
- Bulk content generation with human review.
- Translation assistance.

### Future Features (Backlog)
- **Adaptive difficulty** — adjust language complexity based on child's age setting.
- **Achievement badges** — motivational rewards for exploration.
- **Themed collections** — "Space Week," "Ocean Explorer" bundles.
- **Classroom mode** — teacher dashboard, assignment creation.
- **Pre-recorded audio** — professional Vietnamese/English narration (MP3s).
- **Animated illustrations** — subtle animations (Lottie).
- **Print worksheets** — downloadable activity sheets.
- **Parental controls** — time limits, content filtering.
- **Multi-child profiles** — track progress per child.

---

## 7. Monetization Possibilities (Future)

| Model | Details |
|-------|---------|
| **Freemium** | Free: 2–3 topics. Premium: all topics + future features. |
| **One-time purchase** | Unlock all content for a flat fee. |
| **Subscription** | Monthly/annual for new content drops. |
| **Institutional licensing** | Sell to Vietnamese language schools. |
| **Sponsored content** | Partner with children's publishers (no ads). |
| **Print-on-demand** | Generate printable worksheets or mini-books. |

**MVP is 100% free.** Monetization decisions will be made after user feedback.

---

## 8. Design Principles

1. **Safe first.** Every design decision must pass the child-safety test.
2. **Playful but clean.** Bright colors, rounded corners, large touch targets — but not cluttered.
3. **Mobile-first.** Design for 375px width, then scale up.
4. **Bilingual native.** Vietnamese and English are equals — neither is a translation of the other.
5. **Parent-friendly.** Parents should feel comfortable handing the device to their child.
6. **Accessible.** Large text, high contrast, screen reader support, keyboard navigation.
7. **Offline-capable.** Core content works without internet (PWA Phase 6).

---

## 9. Success Metrics (Post-Launch)

| Metric | Target |
|--------|--------|
| Questions curated | 50+ at launch |
| Topics covered | 8–10 |
| Page load time | < 2 seconds on 3G |
| Mobile usability score | 90+ (Lighthouse) |
| Parent satisfaction | Qualitative feedback |
| Child engagement | Average 3+ questions per session |
| Language toggle usage | Track which mode is most popular |

---

## 10. Competitive Landscape

| App | Strengths | Weaknesses vs. Us |
|-----|-----------|-------------------|
| Khan Academy Kids | Excellent content, free | English only, no Vietnamese |
| Duolingo ABC | Polished UI | Language learning focus, no science |
| BrainPOP Jr | Good explanations | Subscription, no Vietnamese |
| Vietnamese books | Native language | Not interactive, not digital |

**Our unique position:** Bilingual Vietnamese-English + curated science/nature questions + child-safe + free MVP.
