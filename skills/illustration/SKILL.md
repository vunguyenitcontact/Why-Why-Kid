# Skill: Illustrations — Vì Sao Nhỉ? / Why Why Kids

> Use this skill when creating illustration placeholders, generating image prompts, writing alt text, and reviewing images for inclusion.

---

## When to Use This Skill

- Creating SVG placeholder illustrations for topics.
- Writing AI image generation prompts.
- Writing `alt` text for images in data files.
- Reviewing AI-generated images against the safety and quality checklists.
- Naming and organizing image files.
- Optimizing images for web performance.
- Using `next/image` in components.

---

## Project-Specific Rules

### 1. MVP Uses Placeholders

Phases 1–4 use simple SVG placeholders. Real illustrations (AI-generated, then reviewed) come in Phase 5.

Each placeholder:
- Uses the topic's emoji and color palette.
- Has a solid or gradient background matching the topic color.
- Includes a simple text label ("Illustration coming soon!").
- Is stored in `public/images/placeholders/`.

### 2. Art Style (When Creating Real Illustrations)

- **Style:** Flat illustration, soft gradients, rounded shapes, warm lighting.
- **Mood:** Friendly, curious, warm, wonder-filled.
- **Complexity:** Understandable by a 4-year-old, engaging for a 10-year-old.
- **Colors:** Bright but not neon. Soft pastels with vibrant accents.
- **Linework:** Soft, rounded. No sharp edges.
- **References:** Kurzgesagt + Headspace + Khan Academy Kids.

### 3. Image Types & Sizes

| Type | Dimensions (display) | Source (retina) | Format | Location |
|------|---------------------|-----------------|--------|----------|
| Topic icon | 120×120px | 240×240px | SVG or PNG | `public/images/topics/` |
| Question illustration | 600×400px | 1200×800px | WebP/PNG | `public/images/questions/` |
| Quiz result | 300×300px | 600×600px | SVG | `public/images/quiz/` |
| Placeholder | 600×400px | — | SVG | `public/images/placeholders/` |
| UI elements (logo, mascot) | varies | — | SVG | `public/images/ui/` |

### 4. File Naming Convention

Pattern: `{type}-{topic}-{identifier}.{format}`

```
topic-icon-animals.svg
topic-icon-space.svg
question-animals-001.webp
question-space-003.webp
quiz-result-correct.svg
quiz-result-incorrect.svg
placeholder-animals.svg
placeholder-space.svg
ui-logo.svg
ui-mascot-default.svg
```

### 5. All Images Must Be Reviewed

No image goes into the app without passing the safety and quality checklists. This includes AI-generated images, hand-drawn images, and stock illustrations.

---

## Do and Don't Rules

### Do

- ✅ Use the topic-specific color palette from `docs/illustration-style-guide.md`.
- ✅ Always include negative prompts when generating AI images.
- ✅ Write `alt` text in both Vietnamese and English using the `BilingualText` shape.
- ✅ Use `next/image` for all images in components (automatic optimization).
- ✅ Set explicit `width` and `height` on all images (prevents layout shift).
- ✅ Use `loading="lazy"` for below-the-fold images.
- ✅ Use `priority={true}` only for the hero/above-the-fold image on each page.
- ✅ Optimize images to under 200KB for PNGs, under 100KB for SVGs.
- ✅ Make illustrations show diversity when human characters are present.
- ✅ Store images in the correct directory per the naming convention.

### Don't

- ❌ Use `<img>` tags — always use `next/image`.
- ❌ Use images with text burned in — all text must be in the app UI layer.
- ❌ Use realistic photos — this is an illustrated app.
- ❌ Use images of real people (children or adults).
- ❌ Use images that are scary, violent, or inappropriate (see safety checklist).
- ❌ Use images without `alt` text.
- ❌ Hardcode image paths in components — reference the `illustration` field from the data model.
- ❌ Skip the review process — even "cute" images can have problems.
- ❌ Use external image URLs (Unsplash, Pexels, etc.) — all images must be local.
- ❌ Use GIFs or animated images in MVP.

---

## Implementation Checklist

### Placeholder Creation (Phase 1–4)

- [ ] Created one SVG placeholder per topic (8 files).
- [ ] Each placeholder uses the correct topic emoji and colors.
- [ ] Stored in `public/images/placeholders/`.
- [ ] Named correctly: `placeholder-{topic}.svg`.
- [ ] Referenced in topic and question data files.

### Real Illustration Generation (Phase 5+)

- [ ] AI prompt follows the template from this skill.
- [ ] Negative prompts included.
- [ ] Generated image reviewed against safety checklist.
- [ ] Generated image reviewed against quality checklist.
- [ ] Generated image reviewed against inclusivity checklist.
- [ ] Image saved in correct format (WebP for questions, SVG for icons/UI).
- [ ] Image saved in correct directory with correct name.
- [ ] Image dimensions match the specification.
- [ ] File size under limits (200KB PNG, 100KB SVG).
- [ ] `alt` text written in both languages.
- [ ] Data file updated to reference the new image path.

### Component Usage

- [ ] Using `next/image` with `width`, `height`, `alt`, and `loading` props.
- [ ] Using `sizes` prop for responsive images.
- [ ] Above-the-fold images have `priority={true}`.
- [ ] Image `src` comes from the data model, not hardcoded.

---

## AI Image Prompt Template

### Base Template

```
A children's educational illustration of [SUBJECT DESCRIPTION].

Style: flat illustration, soft gradients, rounded shapes, warm colors,
child-friendly, Kurzgesagt-inspired, no text in image, clean composition,
simple background, educational, whimsical.

Color palette: [TOPIC PRIMARY COLOR], [TOPIC SECONDARY COLOR],
[BACKGROUND COLOR from illustration style guide].

Mood: curious, friendly, wonder-filled.

Aspect ratio: [3:2 for questions | 1:1 for topic icons].
```

### Negative Prompts (Always Include)

```
Negative: realistic, photographic, scary, violent, dark, gloomy,
sharp edges, text, words, letters, watermark, signature,
adult content, weapons, blood, grotesque, horror,
realistic human faces, uncanny valley, 3D render,
busy background, cluttered, noisy
```

### Prompt Examples

**Topic: Animals — "Why do cats purr?"**
```
A children's educational illustration of a happy orange cat curled up
on a soft blue cushion. Small wavy vibration lines emanate from the
cat's throat area. Pink hearts float around the cat. A child's hand
gently pets the cat.

Style: flat illustration, soft gradients, rounded shapes, warm colors,
child-friendly, Kurzgesagt-inspired, no text in image, clean composition.

Color palette: #F78C6B (warm orange), #EF476F (coral pink),
#FFF3ED (cream background).

Mood: warm, cozy, friendly.
Aspect ratio: 3:2.

Negative: realistic, photographic, scary, violent, dark, gloomy,
sharp edges, text, words, letters, watermark, signature.
```

**Topic: Space — "Why is the sky blue?"**
```
A children's educational illustration of a child standing on a green
hill looking up at a bright blue sky. Sunlight rays enter the
atmosphere shown as a thin arc. The light splits into visible colors
(tiny rainbow lines), with blue scattering across the sky. Small
white clouds dot the background.

Style: flat illustration, soft gradients, rounded shapes, warm colors,
child-friendly, Kurzgesagt-inspired, no text in image.

Color palette: #6366F1 (indigo), #118AB2 (sky blue),
#FFD166 (sunshine yellow), #E8F4FD (light sky background).

Mood: curious, bright, wonder-filled.
Aspect ratio: 3:2.

Negative: realistic, photographic, scary, dark, gloomy, text, words,
watermark, 3D render, busy background.
```

---

## Alt Text Guidelines

### Rules

1. Describe what's visible in the image, not the concept.
2. Keep to 1–2 sentences.
3. Include the main subject and its action.
4. Don't start with "A picture of" or "An image of" — start with the subject.
5. Write in both Vietnamese and English.

### Examples

| Image | Vietnamese Alt | English Alt |
|-------|---------------|-------------|
| Cat purring | "Mèo cam nằm trên gối, kêu gừ gừ với trái tim bay xung quanh" | "Orange cat lying on a cushion, purring with hearts floating around" |
| Sky blue | "Trẻ em đứng trên đồi nhìn bầu trời xanh với tia sáng mặt trời" | "Child standing on a hill looking at the blue sky with sunlight rays" |
| Moon phases | "Mặt Trăng hiện nhiều hình dạng khác nhau trên bầu trời đêm" | "The Moon shown in different shapes across the night sky" |

### In Data Files

```typescript
illustration: {
  src: "/images/questions/question-animals-001.webp",
  alt: {
    vi: "Mèo cam nằm trên gối, kêu gừ gừ với trái tim bay xung quanh",
    en: "Orange cat lying on a cushion, purring with hearts floating around"
  },
  width: 600,
  height: 400
}
```

---

## SVG Placeholder Template

Use this template for creating topic placeholders:

```svg
<svg viewBox="0 0 600 400" xmlns="http://www.w3.org/2000/svg">
  <!-- Background with topic color -->
  <rect width="600" height="400" rx="24" fill="[TOPIC_BG_COLOR]"/>

  <!-- Decorative circle -->
  <circle cx="300" cy="160" r="100" fill="[TOPIC_COLOR]" opacity="0.15"/>

  <!-- Topic emoji (large, centered) -->
  <text x="300" y="175" text-anchor="middle" font-size="80">[EMOJI]</text>

  <!-- Topic name -->
  <text x="300" y="270" text-anchor="middle"
        font-family="Quicksand, sans-serif" font-weight="700"
        font-size="22" fill="[TOPIC_COLOR]">[TOPIC_NAME_VI]</text>

  <text x="300" y="300" text-anchor="middle"
        font-family="Nunito, sans-serif" font-size="16"
        fill="[TOPIC_COLOR]" opacity="0.7">[TOPIC_NAME_EN]</text>

  <!-- "Coming soon" indicator -->
  <text x="300" y="350" text-anchor="middle"
        font-family="Nunito, sans-serif" font-size="13"
        fill="#999">✨ Illustration coming soon!</text>
</svg>
```

### Topic Color Map for Placeholders

| Topic | Emoji | Color | Background |
|-------|-------|-------|------------|
| Animals | 🐾 | `#F78C6B` | `#FFF3ED` |
| Space | 🌌 | `#6366F1` | `#F0EDFF` |
| Human Body | 🧬 | `#EC4899` | `#FFF0F3` |
| Nature | 🌿 | `#10B981` | `#E8FAF0` |
| Weather | ⛅ | `#06B6D4` | `#E8F4FD` |
| Food | 🍎 | `#F97316` | `#FFF8E8` |
| Emotions | 💛 | `#8B5CF6` | `#F5F0FF` |
| Daily Life | 🏠 | `#14B8A6` | `#E8FAF0` |

---

## Image Review Checklists

### Safety Review

- [ ] No scary elements (dark shadows, menacing expressions, sharp teeth).
- [ ] No violence, weapons, or harm depicted.
- [ ] No stereotypical representations.
- [ ] No text embedded in the image.
- [ ] No realistic people (cartoon style only).
- [ ] Nothing that could be misinterpreted as inappropriate.

### Quality Review

- [ ] Matches the flat/rounded/warm art style definition.
- [ ] Uses the correct topic color palette.
- [ ] Clear composition — main subject is immediately identifiable.
- [ ] Appropriate visual complexity for ages 4–10.
- [ ] No visual clutter or overwhelming detail.
- [ ] Correct aspect ratio for intended use.

### Technical Review

- [ ] Correct dimensions (display size and retina source).
- [ ] File size within limits (WebP/PNG < 200KB, SVG < 100KB).
- [ ] Correct file name per naming convention.
- [ ] Stored in correct directory.
- [ ] WebP format used for raster illustrations.

### Inclusivity Review

- [ ] Human characters show diverse skin tones (if present).
- [ ] No gendered assumptions (not only boys doing science).
- [ ] No cultural stereotypes.
- [ ] Meaning not conveyed by color alone (colorblind accessible).

---

## Common Mistakes to Avoid

1. **Using `<img>` instead of `next/image`.** Loses automatic optimization, responsive sizing, and lazy loading.

2. **Missing `width` and `height`.** Causes Cumulative Layout Shift (CLS). Always set explicit dimensions.

3. **Not using `sizes` for responsive images.** Without `sizes`, Next.js may serve oversized images on mobile.

4. **Alt text that describes the concept, not the image.** "Photosynthesis process" is not alt text — "A green plant absorbing sunlight with yellow rays and producing food" is.

5. **AI-generated images with embedded text.** TTS can't read text in images. Search can't find it. Translation can't handle it. Always reject images with text.

6. **Skipping the review.** "It looks cute" is not a review. Run every checklist.

7. **Wrong file format.** SVG for icons and UI elements (scalable), WebP for raster illustrations (compressed). Don't use PNG when WebP works.

8. **Images too large.** A 2MB illustration destroys mobile page load. Target <200KB always.

9. **Not updating data references.** Generating a new image but forgetting to update the `src` in the question data means the old placeholder still shows.
