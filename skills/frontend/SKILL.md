# Skill: Frontend Development — Vì Sao Nhỉ? / Why Why Kids

> Use this skill when building UI components, pages, responsive layouts, and child-friendly interactions.

---

## When to Use This Skill

- Creating new React components or pages.
- Styling with Tailwind CSS.
- Implementing responsive layouts (mobile-first).
- Adding hover effects, transitions, or animations.
- Building interactive elements (buttons, toggles, cards).
- Setting up Next.js App Router pages or layouts.
- Working on accessibility (ARIA labels, keyboard navigation, focus states).

---

## Project-Specific Rules

### 1. Next.js App Router Conventions

- All pages live in `src/app/` using the App Router file convention.
- Default to **server components**. Add `"use client"` only when the component needs:
  - `useState`, `useEffect`, `useReducer`
  - Event handlers (`onClick`, `onChange`)
  - Browser APIs (`window`, `localStorage`, `speechSynthesis`)
  - Context consumers (`useLanguage`, `useAudio`)
- Use `generateStaticParams()` for dynamic routes (`[slug]`, `[id]`).
- All pages are statically generated (SSG) in MVP — no `fetch()`, no API routes.

### 2. Component Organization

```
src/components/
├── layout/       # Header, Footer, MobileNav, PageContainer
├── topic/        # TopicCard, TopicGrid, TopicBanner
├── question/     # QuestionCard, QuestionDetail, ExplanationBlock, etc.
├── quiz/         # QuizCard, QuizProgress, QuizResult
├── audio/        # NarrationButton, AudioPlayer
├── language/     # LanguageToggle, BilingualText, LanguageBadge
└── ui/           # Button, Card, Badge, SearchInput, LoadingSpinner
```

- One component per file.
- File name matches component name: `TopicCard.tsx` exports `TopicCard`.
- Keep components focused — if a component exceeds 150 lines, split it.

### 3. Mobile-First Design

- **Primary viewport:** 375px (iPhone SE).
- Write mobile styles first, then add `sm:`, `md:`, `lg:` breakpoints for larger screens.
- Touch targets: minimum **44x44px** for all interactive elements (buttons, cards, links).
- Bottom navigation bar on mobile, hidden on desktop.
- No hover-dependent interactions — hover is an enhancement, not a requirement.

### 4. Tailwind CSS Theme

Use the custom theme from `tailwind.config.ts`. Never hardcode colors or fonts.

```
Fonts:        font-display (Quicksand)    font-body (Nunito)
Colors:       primary-*    secondary-*    accent-*    topic-*
Border:       rounded-kid (1rem)    rounded-kid-lg (1.5rem)
Font sizes:   text-kid-sm    text-kid-base    text-kid-lg    text-kid-xl    text-kid-2xl
```

Topic-specific colors (use for backgrounds, borders, badges):
```
topic-animals: #F78C6B     topic-space: #6366F1
topic-body: #EC4899        topic-nature: #10B981
topic-weather: #06B6D4     topic-food: #F97316
topic-emotions: #8B5CF6    topic-daily: #14B8A6
```

### 5. Child-Friendly Interaction Patterns

- **Large, clear buttons** — not subtle text links.
- **Visual feedback** on every interaction (hover scale, active press, focus ring).
- **No long scrolling forms** — children lose interest.
- **Progress indicators** for multi-step flows (quizzes).
- **Encouraging language** in all feedback ("Great job!" never "Wrong!").
- **No modals or popups** — children don't understand dismissing overlays. Use inline content.
- **No infinite scroll** — paginated or finite lists only.

---

## Do and Don't Rules

### Do

- ✅ Use semantic HTML: `<main>`, `<nav>`, `<article>`, `<section>`, `<button>`.
- ✅ Add `aria-label` to all icon-only buttons and interactive elements.
- ✅ Add `alt` text to all `<Image>` components using the bilingual alt from data.
- ✅ Use `next/image` for all images (automatic optimization).
- ✅ Use `next/font` for Quicksand and Nunito (no layout shift).
- ✅ Use `next/link` for all internal navigation.
- ✅ Add `:focus-visible` styles to all interactive elements.
- ✅ Test every component at 375px width.
- ✅ Use `gap-*` for spacing in flex/grid layouts (not margin hacks).
- ✅ Add `prefers-reduced-motion` checks for animations.
- ✅ Use CSS `transition` for hover/interaction effects (not JS animations).

### Don't

- ❌ Use `<div>` for clickable elements — use `<button>` or `<Link>`.
- ❌ Use `any` in TypeScript — all props must be typed.
- ❌ Use inline styles — use Tailwind classes.
- ❌ Use `px` units for font sizes — use Tailwind's `text-*` utilities (rem-based).
- ❌ Add `cursor-pointer` to `<button>` elements (it's the default).
- ❌ Create components that only work on desktop.
- ❌ Use `position: fixed` for anything except the mobile bottom nav.
- ❌ Import external CSS libraries — Tailwind only.
- ❌ Use `dangerouslySetInnerHTML` — no raw HTML rendering.
- ❌ Create layout components that aren't responsive.

---

## Implementation Checklist

Before submitting any UI component:

- [ ] Component renders correctly at 375px viewport width.
- [ ] Component renders correctly at 768px and 1024px.
- [ ] All interactive elements have minimum 44x44px touch targets.
- [ ] All images use `next/image` with `width`, `height`, and `alt`.
- [ ] All text uses `BilingualText` component or `useLanguage` hook.
- [ ] Colors come from the Tailwind theme, not hardcoded hex values.
- [ ] Fonts use `font-display` or `font-body` classes.
- [ ] Hover effects use `transition` and are subtle (no jarring changes).
- [ ] Focus states are visible (ring or outline).
- [ ] No `any` types in props or state.
- [ ] No unused imports or dead code.
- [ ] Component is in the correct directory per the component organization.

---

## Component Patterns

### Card Pattern

Every card in the app follows this structure:

```tsx
<div className="bg-white rounded-kid-lg shadow-md p-4 
                transition-transform duration-200 hover:scale-[1.02]
                active:scale-[0.98]">
  {/* Content */}
</div>
```

- Rounded corners: `rounded-kid-lg` (1.5rem).
- Shadow: `shadow-md`.
- Hover: subtle scale up.
- Active: subtle scale down (press feedback).
- Padding: `p-4` minimum.

### Page Layout Pattern

```tsx
export default function TopicPage() {
  return (
    <main className="min-h-screen bg-cream">
      {/* Page-specific banner/header */}
      <section className="px-4 py-6 max-w-4xl mx-auto">
        {/* Page content */}
      </section>
    </main>
  );
}
```

- Always use `<main>` as the root.
- Max width: `max-w-4xl` (896px) for content areas.
- Horizontal padding: `px-4` (16px) on mobile.
- Background: light/cream, never stark white.

### Button Pattern

```tsx
<button
  className="bg-primary-500 text-white font-display font-bold
             px-6 py-3 rounded-kid text-kid-base
             transition-all duration-200
             hover:bg-primary-600 hover:shadow-lg
             active:scale-95
             focus-visible:ring-2 focus-visible:ring-primary-300
             disabled:opacity-50 disabled:cursor-not-allowed"
  aria-label="Read aloud"
>
  🔊 Nghe / Listen
</button>
```

- Font: `font-display` (Quicksand) for buttons.
- Size: `text-kid-base` minimum.
- Padding: `px-6 py-3` minimum for primary buttons.
- Rounded: `rounded-kid`.
- Always include `aria-label`.
- Always include `disabled` styles.

### Bilingual Text Pattern

```tsx
// Using the BilingualText component
<BilingualText
  content={{ vi: "Động vật", en: "Animals" }}
  className="text-kid-xl font-display font-bold"
/>

// In bilingual mode, renders:
<div>
  <span className="block text-kid-xl font-bold text-gray-900">Động vật</span>
  <span className="block text-kid-base text-gray-500">Animals</span>
</div>

// In single language mode, renders only the selected language.
```

---

## Responsive Breakpoint Guide

| Viewport | Width | Layout |
|----------|-------|--------|
| Mobile (default) | < 640px | Single column, bottom nav, stacked cards |
| Small tablet (sm) | ≥ 640px | 2-column grids for cards |
| Tablet (md) | ≥ 768px | Side navigation possible, 3-column grids |
| Desktop (lg) | ≥ 1024px | Max-width container, 4-column topic grid |

### Grid patterns

```tsx
// Topic grid
<div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">

// Question list
<div className="flex flex-col gap-3 max-w-2xl mx-auto">

// Vocabulary cards
<div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
```

---

## Animation Guidelines

### Allowed Animations

| Element | Animation | Duration |
|---------|-----------|----------|
| Card hover | `scale(1.02)` | 200ms |
| Card press | `scale(0.98)` | 100ms |
| Page transition | `opacity: 0 → 1` | 300ms |
| Quiz answer correct | `scale(1.05)` + green glow | 400ms |
| Quiz answer incorrect | subtle shake (2px horizontal) | 300ms |
| Button hover | `background-color` shift | 150ms |
| Progress bar | `width` transition | 500ms |

### Forbidden Animations

- ❌ Flashing or blinking elements.
- ❌ Auto-playing animations that loop continuously.
- ❌ Animations longer than 500ms.
- ❌ Animations that block interaction (no spinner overlays).
- ❌ Parallax scrolling.
- ❌ 3D transforms.

### Reduced Motion

```tsx
// Always wrap decorative animations
<div className="transition-transform duration-200 
                hover:scale-[1.02]
                motion-reduce:transition-none motion-reduce:hover:scale-100">
```

---

## Common Mistakes to Avoid

1. **Forgetting mobile.** Build mobile first. If you write `lg:grid-cols-4` without a base `grid-cols-2`, mobile is broken.

2. **Text too small for children.** Body text must be `text-kid-base` (1.1rem) minimum. Never use `text-sm` or `text-xs` for child-facing content.

3. **Buttons too small to tap.** Minimum 44x44px. A `px-2 py-1` button is unusable on a phone for a child.

4. **Hardcoded strings.** Every visible string must go through `BilingualText` or `useLanguage`. If you hardcode "Animals," the Vietnamese user sees English.

5. **Using `<a>` instead of `<Link>`.** Always use `next/link` for internal navigation. Raw `<a>` tags cause full page reloads.

6. **Forgetting `alt` text.** Every `<Image>` needs `alt`. Use the bilingual `alt` from the data model. Never use `alt=""` unless the image is purely decorative.

7. **No loading states.** Even with local data, components should handle the case where data might be undefined (question not found, topic slug invalid).

8. **Inconsistent spacing.** Use the Tailwind spacing scale consistently. Don't mix `p-3` and `p-[14px]`.
