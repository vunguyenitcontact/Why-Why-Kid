# Content Style Guide: Vì Sao Nhỉ? / Why Why Kids

> This guide defines how to write bilingual Vietnamese-English educational content for children aged 4–10.

---

## 1. Core Principles

1. **Accuracy first.** All scientific explanations must be factually correct, even when simplified.
2. **Age-appropriate simplification.** Reduce complexity without introducing inaccuracy. Say "the Moon reflects light from the Sun" not "the Moon makes its own light."
3. **Bilingual equality.** Vietnamese and English content are both originals — neither is a translation of the other. Each version should feel natural in its language.
4. **Wonder and curiosity.** Every question should make a child think "wow!" or "I didn't know that!"
5. **Safety.** No frightening content, no dangerous instructions, no bias. See `child-safety-content-policy.md`.

---

## 2. Writing for Age Groups

### Ages 4–6 (Pre-readers / Early readers)
- Sentences: 5–10 words maximum.
- Vocabulary: Use the 500 most common words in each language.
- Tone: Warm, gentle, enthusiastic. Like a kind teacher talking to a child.
- Explanations: 2–3 sentences maximum.
- Use "you" directly: "Bạn có biết..." / "Did you know..."
- Avoid abstract concepts. Use concrete, visible examples.

### Ages 7–10 (Independent readers)
- Sentences: 8–15 words.
- Vocabulary: Can introduce new words, but define them immediately.
- Tone: Curious, encouraging, slightly more detailed.
- Explanations: 4–6 sentences.
- Can introduce cause-and-effect reasoning.
- Can use simple analogies.

### Default target: Write for ages 6–8 as the middle ground. Use the `ageRange` field in data to tag content.

---

## 3. Question Format

### Structure

Every question follows this format:

```
1. Question (vi + en)
2. Short Explanation (vi + en, 50–100 words)
3. Story / Analogy (vi + en, relatable scenario)
4. Vocabulary (3–5 words, vi + en definitions)
5. Mini Experiment (optional, safe at-home activity)
6. Fun Fact (vi + en, one surprising detail)
7. Quiz (3–4 multiple choice, vi + en)
```

### Question Style

**Good questions:**
- Tại sao bầu trời có màu xanh? / Why is the sky blue?
- Vì sao chúng ta phải ngáp? / Why do we yawn?
- Tại sao cầu vồng có nhiều màu sắc? / Why does a rainbow have so many colors?

**Bad questions (avoid):**
- ❌ What is quantum mechanics? (too advanced)
- ❌ Why do people die? (too sensitive for MVP)
- ❌ How does cryptocurrency work? (not relevant to audience)

---

## 4. Vietnamese Writing Rules

### Tone
- Use "bạn" (you) or "các bạn nhỏ" (little friends) to address the child.
- Use "chúng ta" (we/us) to include the child in the learning.
- Avoid formal "quý vị" or "anh/chị."

### Vocabulary
- Prefer common Vietnamese words over Sino-Vietnamese (Hán Việt) when possible.
  - ✅ "nước" instead of "thủy" (water)
  - ✅ "lửa" instead of "hỏa" (fire)
  - Exception: Use Sino-Vietnamese when it's the standard term (e.g., "không khí" for air).

### Grammar
- Use short sentences. One idea per sentence.
- Use active voice: "Mặt Trời chiếu sáng Mặt Trăng" ✅ not "Mặt Trăng được chiếu sáng bởi Mặt Trời" ❌
- Vietnamese diacritics must always be correct. Double-check tones.

### Common Patterns
```
"Bạn có biết vì sao [topic]? Hãy cùng tìm hiểu nhé!"
(Did you know why [topic]? Let's find out together!)

"Thật thú vị phải không nào?"
(Isn't that interesting?)

"Bạn có muốn thử không?"
(Would you like to try?)
```

---

## 5. English Writing Rules

### Tone
- Use "you" to address the child directly.
- Use "we" to include the child: "Let's find out!"
- Avoid condescending language. Don't say "It's easy!" — say "Here's how it works."

### Vocabulary
- Use Flesch-Kincaid Grade Level 2–4.
- Define any word a 6-year-old might not know.
- Avoid idioms that don't translate to Vietnamese.

### Grammar
- Simple present tense preferred.
- Active voice always.
- Short paragraphs (2–3 sentences per paragraph).

### Common Patterns
```
"Have you ever wondered why [topic]?"
"Let's find out together!"
"Here's a fun fact:"
"Wow! Did you know that [fact]?"
"Now it's your turn to try!"
```

---

## 6. Bilingual Display Rules

### When displaying both languages:

```
[Vietnamese text]
[English text in slightly different style/color]
```

- Vietnamese appears first (primary language for the target audience).
- English appears second, visually differentiated (lighter color, italic, or smaller size).
- In bilingual mode, both texts are always visible — no hover or click to reveal.

### When displaying single language:
- Show only the selected language.
- No empty spaces or placeholders for the hidden language.

---

## 7. Vocabulary Entries

### Format per Word

```typescript
{
  word: { vi: "quang hợp", en: "photosynthesis" },
  definition: {
    vi: "Quá trình cây xanh dùng ánh sáng mặt trời để tạo thức ăn.",
    en: "The process plants use to turn sunlight into food."
  },
  example: {
    vi: "Cây xanh cần ánh sáng để quang hợp.",
    en: "Plants need sunlight for photosynthesis."
  },
  pronunciation: {
    vi: "kwang hợp",
    en: "foh-toh-SIN-thuh-sis"
  }
}
```

### Rules
- Define words in the simplest terms possible.
- Always include an example sentence.
- Pronunciation guide uses phonetic approximation (not IPA for children).
- 3–5 vocabulary words per question maximum.

---

## 8. Mini Experiments

### Safety Rules
- Must be doable with household items only.
- Must not involve fire, sharp objects, or chemicals.
- Must be supervised by an adult (always state this).
- Must take under 10 minutes.
- Must have a visible, satisfying result.

### Format

```typescript
{
  title: { vi: "Thí nghiệm: Làm cầu vồng", en: "Experiment: Make a Rainbow" },
  materials: {
    vi: ["Một ly nước", "Một tờ giấy trắng", "Ánh sáng mặt trời"],
    en: ["A glass of water", "A white piece of paper", "Sunlight"]
  },
  steps: {
    vi: [
      "Đặt ly nước gần cửa sổ có ánh sáng mặt trời.",
      "Đặt tờ giấy trắng phía sau ly nước.",
      "Quan sát cầu vồng hiện lên trên giấy!"
    ],
    en: [
      "Place the glass of water near a sunny window.",
      "Put the white paper behind the glass.",
      "Watch the rainbow appear on the paper!"
    ]
  },
  safetyNote: {
    vi: "Nhờ bố mẹ giúp bạn nhé!",
    en: "Ask a grown-up to help you!"
  },
  whatHappens: {
    vi: "Ánh sáng mặt trời đi qua nước và tách ra thành nhiều màu, giống như cầu vồng!",
    en: "Sunlight passes through the water and splits into colors, just like a rainbow!"
  }
}
```

---

## 9. Quiz Questions

### Rules
- 3–4 multiple choice questions per topic quiz.
- One correct answer, 2–3 distractors.
- Distractors should be plausible but clearly wrong to a child who read the explanation.
- No trick questions.
- Positive feedback for correct answers: "Giỏi lắm! / Great job!"
- Encouraging feedback for wrong answers: "Gần đúng rồi! Thử lại nhé! / Almost! Try again!"
- Never say "Wrong!" — say "Not quite!" or "Let's try again!"

### Format

```typescript
{
  question: {
    vi: "Tại sao bầu trời có màu xanh?",
    en: "Why is the sky blue?"
  },
  options: [
    { vi: "Vì ánh sáng mặt trời bị tán xạ", en: "Because sunlight is scattered", isCorrect: true },
    { vi: "Vì nước biển phản chiếu", en: "Because the ocean reflects up", isCorrect: false },
    { vi: "Vì ai đó sơn nó màu xanh", en: "Because someone painted it blue", isCorrect: false },
  ],
  explanation: {
    vi: "Ánh sáng mặt trời có nhiều màu. Khi đi qua bầu khí quyển, màu xanh bị tán xạ nhiều nhất!",
    en: "Sunlight has many colors. When it passes through the atmosphere, blue gets scattered the most!"
  }
}
```

---

## 10. Story / Analogy Section

### Purpose
Make abstract concepts relatable through familiar scenarios.

### Guidelines
- Use characters or scenarios a child can relate to (family, school, pets, playground).
- Keep stories under 80 words per language.
- End with a connection back to the science.
- Avoid gendered assumptions. Use "they" in English, or alternate genders.

### Example

**Question:** Why do we get goosebumps?

**Story (EN):**
> Imagine you're a little kitten on a chilly day. When you feel cold, your fur puffs up to trap warm air close to your skin. Humans used to have thick body hair long ago. Even though we don't have much hair now, our skin still remembers! That's why you see tiny bumps on your arms when you're cold or excited.

**Story (VI):**
> Hãy tưởng tượng bạn là một chú mèo con trong ngày lạnh. Khi bạn thấy lạnh, lông của bạn sẽ dựng lên để giữ hơi ấm gần da. Ngày xưa, con người cũng có nhiều lông trên cơ thể. Dù bây giờ chúng ta không còn nhiều lông nữa, nhưng da của chúng ta vẫn nhớ! Đó là lý do bạn thấy những nốt nhỏ trên tay khi bị lạnh hoặc hồi hộp.

---

## 11. Fun Facts

### Rules
- One fun fact per question.
- Must be surprising and memorable.
- Must be verifiable (cite source in content data if possible).
- Keep to 1–2 sentences.

### Examples
- 🐙 "Bạch tuộc có 3 trái tim! / An octopus has 3 hearts!"
- 🌩️ "Sét nóng hơn bề mặt Mặt Trời 5 lần! / Lightning is 5 times hotter than the surface of the Sun!"
- 🦴 "Em bé có hơn 300 xương, nhưng người lớn chỉ có 206! / Babies have over 300 bones, but adults only have 206!"

---

## 12. Content Review Checklist

Before adding any content to the app, verify:

- [ ] Factually accurate (checked against 2+ reliable sources)
- [ ] Age-appropriate language (Flesch-Kincaid Grade 2–4 for English)
- [ ] Vietnamese diacritics are correct
- [ ] Both languages sound natural (not robotic translations)
- [ ] No frightening, violent, or inappropriate content
- [ ] Mini experiment is safe (no fire, sharp objects, chemicals)
- [ ] Quiz answers are unambiguous
- [ ] Vocabulary definitions are simple enough for a 6-year-old
- [ ] Story/analogy is relatable and inclusive
- [ ] Fun fact is verifiable
