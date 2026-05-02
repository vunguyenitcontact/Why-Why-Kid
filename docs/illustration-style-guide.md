# Illustration Style Guide: Vì Sao Nhỉ? / Why Why Kids

> This guide defines the visual style for all illustrations in the app, including placeholders, AI-generated images, review rules, and file naming.

---

## 1. Art Style Definition

### Overall Aesthetic

- **Style:** Flat illustration with soft gradients, rounded shapes, and warm lighting.
- **Mood:** Friendly, curious, warm, wonder-filled.
- **Complexity:** Simple enough for a 4-year-old to understand, detailed enough to engage a 10-year-old.
- **Color palette:** Bright but not neon. Soft pastels with occasional vibrant accents.
- **Linework:** Soft rounded lines, no sharp edges. Consistent 2-3px stroke weight or no outlines (flat style).

### Visual References

The illustration style should feel like a blend of:
- **Kurzgesagt** — clean, geometric, colorful science illustrations
- **Headspace** — warm, rounded, friendly characters
- **Khan Academy Kids** — playful, inclusive, educational
- **Studio Ghibli backgrounds** (simplified) — warm lighting, nature scenes

### Character Design

- **Human characters:** Rounded proportions, large heads, small bodies. Diverse skin tones, hair types, and clothing. No specific ethnicity should dominate.
- **Animal characters:** Cute, slightly stylized. Anatomically recognizable but not realistic. Expressive eyes.
- **Objects:** Rounded, slightly oversized. Friendly appearance (e.g., a smiling sun, a curious telescope).

---

## 2. Color Palette

### Primary Colors (App UI + Illustrations)

| Name | Hex | Usage |
|------|-----|-------|
| Sunshine Yellow | `#FFD166` | Primary accent, warmth |
| Sky Blue | `#118AB2` | Science, space, water |
| Coral Pink | `#EF476F` | Emotions, hearts, highlights |
| Leaf Green | `#06D6A0` | Nature, plants, health |
| Soft Purple | `#7B68EE` | Space, imagination, creativity |
| Warm Orange | `#F78C6B` | Energy, food, animals |

### Background Colors

| Name | Hex | Usage |
|------|-----|-------|
| Cream | `#FFF8F0` | Default light background |
| Light Sky | `#E8F4FD` | Space/weather topic backgrounds |
| Light Green | `#E8FAF0` | Nature topic backgrounds |
| Light Pink | `#FFF0F3` | Emotions topic backgrounds |
| Light Purple | `#F0EDFF` | Body/science topic backgrounds |

### Topic-Specific Color Mapping

| Topic | Primary Color | Background |
|-------|--------------|------------|
| 🐾 Animals | `#F78C6B` | `#FFF3ED` |
| 🌌 Space | `#7B68EE` | `#F0EDFF` |
| 🧬 Human Body | `#EF476F` | `#FFF0F3` |
| 🌿 Nature | `#06D6A0` | `#E8FAF0` |
| ⛅ Weather | `#118AB2` | `#E8F4FD` |
| 🍎 Food | `#FFD166` | `#FFF8E8` |
| 💛 Emotions | `#EF476F` | `#FFF0F3` |
| 🏠 Daily Life | `#F78C6B` | `#FFF3ED` |

---

## 3. Illustration Types

### 3.1 Topic Icons (used in TopicCard, navigation)

- **Size:** 120x120px (display), 240x240px (source for retina)
- **Style:** Single object or scene representing the topic.
- **Background:** Transparent or solid circle matching topic color.
- **Format:** SVG (preferred for scalability) or PNG.

Examples:
- Animals → A friendly cat and dog together
- Space → Earth with stars and a smiling moon
- Human Body → A cartoon child with a visible heart outline
- Nature → A tree with colorful leaves

### 3.2 Question Illustrations (used in QuestionDetail)

- **Size:** 600x400px (display), 1200x800px (source)
- **Style:** Scene illustrating the question's concept.
- **Background:** Soft gradient matching topic color.
- **Format:** PNG or WebP.

Examples:
- "Why is the sky blue?" → Child looking up at blue sky with light rays splitting into colors
- "Why do cats purr?" → Cozy cat on a pillow with visible vibration lines and hearts
- "Why do we yawn?" → Child yawning in bed with sleepy stars around

### 3.3 Quiz Result Illustrations

- **Size:** 300x300px
- **Correct answer:** Happy character celebrating (stars, confetti)
- **Incorrect answer:** Character scratching head, thinking (encouraging, not sad)
- **Quiz complete:** Character with trophy/medal

### 3.4 Empty State / Loading Illustrations

- **Size:** 400x300px
- **Style:** Character exploring, looking through magnifying glass, reading a book
- **Used for:** Search no results, loading states, coming soon pages

---

## 4. Placeholder System (MVP)

### SVG Placeholders

During MVP, use simple SVG illustrations as placeholders:

```svg
<!-- Example: Generic science placeholder -->
<svg viewBox="0 0 600 400" xmlns="http://www.w3.org/2000/svg">
  <rect width="600" height="400" rx="16" fill="#E8F4FD"/>
  <circle cx="300" cy="180" r="80" fill="#118AB2" opacity="0.2"/>
  <text x="300" y="180" text-anchor="middle" font-family="Quicksand" 
        font-size="60" fill="#118AB2">🔬</text>
  <text x="300" y="280" text-anchor="middle" font-family="Nunito" 
        font-size="18" fill="#666">Illustration coming soon!</text>
</svg>
```

### Placeholder Strategy

1. Create one placeholder SVG per topic (8–10 total).
2. Each uses the topic's emoji and color scheme.
3. Stored in `public/images/placeholders/`.
4. Question data references placeholders until real illustrations are ready.

### Placeholder File Naming

```
public/images/placeholders/
├── placeholder-animals.svg
├── placeholder-space.svg
├── placeholder-human-body.svg
├── placeholder-nature.svg
├── placeholder-weather.svg
├── placeholder-food.svg
├── placeholder-emotions.svg
└── placeholder-daily-life.svg
```

---

## 5. AI-Generated Image Workflow

### When to Use AI-Generated Images

- After the placeholder phase, when specific question illustrations are needed.
- For topic banners and decorative elements.
- Never for realistic photos of children or real people.

### Prompt Template

Use this template for all AI image generation:

```
A children's educational illustration of [SUBJECT].

Style: flat illustration, soft gradients, rounded shapes, warm colors,
child-friendly, Kurzgesagt-inspired, no text in image, clean composition,
simple background, educational, whimsical.

Color palette: [TOPIC COLORS from Section 2].

Mood: curious, friendly, wonder-filled.

Aspect ratio: [3:2 for question illustrations, 1:1 for topic icons].
```

### Prompt Examples

**"Why is the sky blue?"**
```
A children's educational illustration of sunlight splitting into colors 
as it enters Earth's atmosphere. A child stands on a green hill looking up 
at a bright blue sky. Light rays shown as colorful lines (red, yellow, blue). 
The blue rays scatter across the sky.

Style: flat illustration, soft gradients, rounded shapes, warm colors,
child-friendly, Kurzgesagt-inspired, no text in image, clean composition.

Color palette: sky blue (#118AB2), sunshine yellow (#FFD166), 
soft green (#06D6A0), cream background (#FFF8F0).

Mood: curious, friendly, wonder-filled.
Aspect ratio: 3:2.
```

**"Why do cats purr?"**
```
A children's educational illustration of a happy cat curled up on a soft 
cushion, purring. Small vibration lines emanate from the cat's throat. 
Hearts float around the cat. A child gently pets the cat.

Style: flat illustration, soft gradients, rounded shapes, warm colors,
child-friendly, no text in image, clean composition.

Color palette: warm orange (#F78C6B), coral pink (#EF476F), 
cream background (#FFF3ED).

Mood: warm, cozy, friendly.
Aspect ratio: 3:2.
```

### Negative Prompts (Always Include)

```
Negative: realistic, photographic, scary, violent, dark, gloomy, 
sharp edges, text, words, letters, watermark, signature, 
adult content, weapons, blood, grotesque, horror, 
realistic human faces, uncanny valley, 3D render
```

---

## 6. Image Review Checklist

Every illustration (AI-generated or hand-made) must pass this review:

### Safety Review
- [ ] No scary or frightening elements
- [ ] No violence or weapons
- [ ] No inappropriate content
- [ ] No stereotypical depictions
- [ ] No text embedded in the image (text must be in the app, not the image)
- [ ] No realistic depictions of real people

### Quality Review
- [ ] Matches the defined art style (flat, rounded, warm)
- [ ] Uses the correct topic color palette
- [ ] Clear composition — main subject is obvious
- [ ] Appropriate for ages 4–10
- [ ] No visual clutter or overwhelming detail
- [ ] Correct aspect ratio for its use case

### Technical Review
- [ ] Correct resolution (see Section 3 for sizes)
- [ ] File size under 200KB for PNGs, under 100KB for SVGs
- [ ] Proper file naming (see Section 7)
- [ ] WebP version available for performance
- [ ] Has appropriate alt text written in data file

### Inclusivity Review
- [ ] Human characters show diversity (if present)
- [ ] No gendered assumptions (e.g., only boys doing science)
- [ ] No cultural stereotypes
- [ ] Accessible to colorblind users (don't rely on color alone for meaning)

---

## 7. File Naming Convention

### Pattern

```
{type}-{topic}-{identifier}.{format}
```

### Types
- `topic-icon` — Topic card icons
- `question` — Question illustrations
- `quiz-result` — Quiz feedback illustrations
- `ui` — App UI elements (logo, mascot, backgrounds)
- `placeholder` — Placeholder illustrations
- `banner` — Topic page banners

### Examples

```
public/images/
├── topics/
│   ├── topic-icon-animals.svg
│   ├── topic-icon-space.svg
│   ├── topic-icon-human-body.svg
│   └── ...
├── questions/
│   ├── question-animals-001.webp
│   ├── question-animals-002.webp
│   ├── question-space-001.webp
│   └── ...
├── quiz/
│   ├── quiz-result-correct.svg
│   ├── quiz-result-incorrect.svg
│   └── quiz-result-complete.svg
├── placeholders/
│   ├── placeholder-animals.svg
│   ├── placeholder-space.svg
│   └── ...
└── ui/
    ├── ui-logo.svg
    ├── ui-logo-full.svg
    ├── ui-mascot-default.svg
    ├── ui-mascot-thinking.svg
    ├── ui-mascot-celebrating.svg
    └── ui-background-pattern.svg
```

---

## 8. Mascot Character (Optional)

### Concept

A friendly mascot character that appears throughout the app:

- **Name:** Consider "Sao" (Star in Vietnamese) — a small, curious star character.
- **Appearance:** Small star shape with a friendly face, arms, and legs. Rounded, soft design.
- **Expressions:**
  - Default — curious, looking around
  - Thinking — hand on chin, question mark above head
  - Celebrating — jumping with confetti
  - Reading — holding a small book
  - Sleeping — used for "coming soon" pages

### Usage
- Homepage welcome
- Loading states
- Empty states
- Quiz encouragement
- 404 page

### File Naming for Mascot
```
ui-mascot-default.svg
ui-mascot-thinking.svg
ui-mascot-celebrating.svg
ui-mascot-reading.svg
ui-mascot-sleeping.svg
```

---

## 9. Next.js Image Optimization

### Implementation

```typescript
// Always use Next.js Image component
import Image from "next/image";

<Image
  src="/images/questions/question-animals-001.webp"
  alt="A happy cat purring on a cushion"
  width={600}
  height={400}
  className="rounded-kid-lg"
  priority={false}  // Only true for above-the-fold images
  loading="lazy"    // Default for below-the-fold
/>
```

### Image Formats Priority
1. **SVG** for icons, placeholders, UI elements (scalable, tiny file size)
2. **WebP** for question illustrations (best compression, wide support)
3. **PNG** as fallback only if WebP is not available

### Responsive Images

```typescript
// For question illustrations that change size based on viewport
<Image
  src="/images/questions/question-space-001.webp"
  alt="A child looking up at the stars"
  width={1200}
  height={800}
  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 80vw, 600px"
  className="w-full h-auto rounded-kid-lg"
/>
```

---

## 10. Illustration Roadmap

| Phase | Illustrations |
|-------|--------------|
| Phase 1–2 | SVG placeholders per topic (8–10 files) |
| Phase 3–4 | Topic icons designed (custom or AI-generated, reviewed) |
| Phase 5 | First batch of question illustrations (AI-generated, reviewed) |
| Phase 6+ | Full illustration coverage for all questions |
| Future | Animated illustrations (Lottie), mascot animations |
