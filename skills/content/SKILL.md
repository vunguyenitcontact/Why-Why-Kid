# Skill: Content Writing — Vì Sao Nhỉ? / Why Why Kids

> Use this skill when writing bilingual Vietnamese-English educational question content for children aged 4–10.

---

## When to Use This Skill

- Writing new question entries for `src/data/questions/*.ts`.
- Writing vocabulary definitions and example sentences.
- Writing experiment instructions.
- Writing quiz questions and answer options.
- Writing stories and analogies for question pages.
- Writing fun facts.
- Reviewing existing content for quality and natural language.
- Writing UI copy (button labels, empty states, encouragement messages).

---

## Project-Specific Rules

### 1. Bilingual Content Structure

Every piece of user-facing text uses the `BilingualText` shape:

```typescript
{
  vi: "Vietnamese text here",
  en: "English text here"
}
```

**Critical:** Vietnamese and English are both originals. Do not write in English first and translate. Write both versions simultaneously, ensuring each feels natural in its own language.

### 2. Question Entry Anatomy

Every question in `src/data/questions/*.ts` must include:

```typescript
{
  id: "q-{topic}-{001}",           // Unique ID
  topicSlug: "{topic}",             // Matches a topic slug
  question: { vi: "...", en: "..." },
  explanation: { vi: "...", en: "..." },  // 50–100 words per language
  story: { vi: "...", en: "..." },        // Relatable analogy, <80 words
  funFact: { vi: "...", en: "..." },      // 1–2 sentences, surprising
  vocabulary: [ /* 3–5 VocabularyEntry objects */ ],
  experiment: { /* optional, see safety rules */ },
  illustration: { src: "...", alt: { vi: "...", en: "..." }, width: 600, height: 400 },
  ageRange: { min: 4, max: 10 },
  difficulty: "easy" | "medium" | "hard",
  tags: ["keyword1", "keyword2"],
  relatedQuestionIds: ["q-topic-002"],
  status: "published",
  order: 1
}
```

### 3. Age-Appropriate Language

| Audience | Sentence Length | Word Complexity | Explanation Length |
|----------|----------------|-----------------|-------------------|
| Ages 4–6 | 5–10 words | 500 most common words | 2–3 sentences |
| Ages 7–10 | 8–15 words | Can introduce new terms (defined immediately) | 4–6 sentences |
| Default target | 6–12 words | Common words + 3–5 vocab words per question | 3–5 sentences |

### 4. Vietnamese-Specific Rules

| Rule | Example |
|------|---------|
| Address the child as "bạn" or "các bạn nhỏ" | "Bạn có biết vì sao..." |
| Use "chúng ta" (we) for inclusive language | "Hãy cùng tìm hiểu nhé!" |
| Prefer native words over Sino-Vietnamese | "nước" ✅ not "thủy" ❌ (unless standard) |
| Use active voice | "Mặt Trời chiếu sáng..." ✅ |
| Diacritics must be 100% correct | Every tone mark matters — wrong tones = wrong meaning |
| Use Northern Vietnamese as the standard | Consistent with broadcast pronunciation |

### 5. English-Specific Rules

| Rule | Example |
|------|---------|
| Address the child as "you" | "Have you ever wondered..." |
| Use "we" and "let's" for inclusion | "Let's find out together!" |
| Flesch-Kincaid Grade Level 2–4 | Simple present tense, active voice |
| Avoid idioms that don't translate to Vietnamese | "It's raining cats and dogs" ❌ |
| Define new words immediately | "Photosynthesis — that's how plants make food from sunlight!" |

---

## Do and Don't Rules

### Do

- ✅ Make every question start with "Tại sao" / "Vì sao" / "Why" / "How."
- ✅ End explanations with a sense of wonder: "Thật kỳ diệu phải không?" / "Isn't that amazing?"
- ✅ Use concrete, visible examples a child can picture.
- ✅ Verify facts against 2+ reliable sources (encyclopedias, educational sites).
- ✅ Include exactly 3–5 vocabulary words per question.
- ✅ Make stories relatable: family, school, pets, playground, nature.
- ✅ Write fun facts that make a child say "Wow!"
- ✅ Tag questions with relevant keywords for search.
- ✅ Set `difficulty` based on language complexity and concept abstractness.

### Don't

- ❌ Write robotic translations. "The sky is blue because of Rayleigh scattering" → "Bầu trời có màu xanh vì tán xạ Rayleigh" is NOT child-friendly.
- ❌ Use passive voice in either language.
- ❌ Write explanations longer than 100 words per language.
- ❌ Include content that fails the child-safety policy (violence, fear, substances, etc.).
- ❌ Write stories with gendered assumptions. Use "they" in English, alternate genders.
- ❌ Use technical jargon without defining it.
- ❌ Write quiz distractors that are confusing or ambiguously correct.
- ❌ Write experiments that involve heat, sharp objects, chemicals, or electricity.
- ❌ Reference specific brands, TV shows, or pop culture that may date quickly.
- ❌ Write fun facts that are unverifiable urban myths.

---

## Implementation Checklist

Before adding any content to the data files:

- [ ] Question is genuinely interesting to a 6-year-old.
- [ ] Explanation is factually accurate (checked against 2+ sources).
- [ ] Explanation is 50–100 words per language.
- [ ] Vietnamese diacritics are correct (every tone mark verified).
- [ ] Vietnamese reads naturally (not machine-translated).
- [ ] English reads naturally at Grade 2–4 level.
- [ ] Story/analogy uses a relatable scenario (family, school, animals, nature).
- [ ] Story is under 80 words per language.
- [ ] Fun fact is surprising, verifiable, and 1–2 sentences.
- [ ] 3–5 vocabulary words included with word, definition, example, pronunciation.
- [ ] Experiment (if included) passes the safety checklist in `docs/child-safety-content-policy.md`.
- [ ] Quiz has 3 options: 1 correct, 2 plausible distractors.
- [ ] Quiz feedback is encouraging (never says "Wrong!" or "Sai!").
- [ ] ID follows the pattern `q-{topic}-{three-digit-number}`.
- [ ] `relatedQuestionIds` reference real question IDs.
- [ ] Content passes the full child-safety content policy.

---

## Content Templates

### Question Template

```typescript
{
  id: "q-animals-001",
  topicSlug: "animals",
  question: {
    vi: "Tại sao mèo kêu gừ gừ?",
    en: "Why do cats purr?"
  },
  explanation: {
    vi: "Khi mèo cảm thấy vui vẻ và thoải mái, chúng sẽ kêu gừ gừ. Âm thanh này đến từ các cơ ở cổ họng mèo rung rất nhanh. Thật kỳ diệu là tiếng gừ gừ còn giúp mèo tự chữa lành khi bị đau nữa đấy!",
    en: "When cats feel happy and comfortable, they purr. This sound comes from muscles in their throat vibrating very quickly. The amazing thing is that purring can even help cats heal when they're hurt!"
  },
  story: {
    vi: "Hãy tưởng tượng bạn ôm một chú mèo mềm mại trên đùi. Khi bạn nhẹ nhàng vuốt ve, chú mèo bắt đầu kêu gừ gừ. Đó là cách mèo nói 'Mình rất vui khi ở bên bạn!'",
    en: "Imagine holding a soft, fluffy cat on your lap. As you gently pet it, the cat starts to purr. That's the cat's way of saying 'I'm so happy to be with you!'"
  },
  funFact: {
    vi: "Mèo có thể kêu gừ gừ khoảng 26 lần mỗi giây! Nhanh hơn cả cánh quạt!",
    en: "Cats can purr about 26 times per second! That's faster than a fan spinning!"
  },
  vocabulary: [
    {
      id: "vocab-purr",
      word: { vi: "gừ gừ (kêu)", en: "purr" },
      definition: {
        vi: "Âm thanh nhẹ nhàng mèo tạo ra khi vui.",
        en: "A soft, rumbling sound cats make when they're happy."
      },
      example: {
        vi: "Chú mèo kêu gừ gừ khi được vuốt ve.",
        en: "The cat purred when it was petted."
      },
      pronunciation: { vi: "gừ gừ", en: "purr" }
    },
    // 2–4 more vocabulary entries...
  ],
  illustration: {
    src: "/images/placeholders/placeholder-animals.svg",
    alt: { vi: "Mèo kêu gừ gừ trên gối", en: "A cat purring on a cushion" },
    width: 600,
    height: 400
  },
  ageRange: { min: 4, max: 10 },
  difficulty: "easy",
  tags: ["cat", "mèo", "sound", "âm thanh", "animal behavior"],
  relatedQuestionIds: ["q-animals-002", "q-animals-003"],
  status: "published",
  order: 1
}
```

### Vocabulary Entry Template

```typescript
{
  id: "vocab-{kebab-case-word}",
  word: { vi: "từ tiếng Việt", en: "English word" },
  definition: {
    vi: "Định nghĩa đơn giản bằng tiếng Việt.",
    en: "Simple definition in English."
  },
  example: {
    vi: "Câu ví dụ sử dụng từ này.",
    en: "An example sentence using this word."
  },
  pronunciation: { vi: "phiên âm", en: "foh-NEH-tik" }
}
```

### Quiz Question Template

```typescript
{
  id: "qq-animals-001",
  question: {
    vi: "Tại sao mèo kêu gừ gừ?",
    en: "Why do cats purr?"
  },
  options: [
    { text: { vi: "Vì chúng vui và thoải mái", en: "Because they are happy and comfortable" }, isCorrect: true },
    { text: { vi: "Vì chúng đang đói", en: "Because they are hungry" }, isCorrect: false },
    { text: { vi: "Vì chúng đang giận", en: "Because they are angry" }, isCorrect: false },
  ],
  explanation: {
    vi: "Đúng rồi! Mèo kêu gừ gừ khi chúng cảm thấy vui vẻ và an toàn.",
    en: "That's right! Cats purr when they feel happy and safe."
  },
  sourceQuestionId: "q-animals-001"
}
```

---

## Tone Cheat Sheet

### Vietnamese Tone Words

| Situation | Vietnamese | English |
|-----------|-----------|---------|
| Opening | "Bạn có biết vì sao..." | "Have you ever wondered why..." |
| Encouraging | "Hãy cùng tìm hiểu nhé!" | "Let's find out together!" |
| Wonder | "Thật kỳ diệu phải không?" | "Isn't that amazing?" |
| Fun fact intro | "Bạn biết không?" | "Did you know?" |
| Experiment invite | "Bạn có muốn thử không?" | "Would you like to try?" |
| Quiz correct | "Giỏi lắm! 🎉" | "Great job! 🎉" |
| Quiz incorrect | "Gần đúng rồi! Thử lại nhé! 💪" | "Almost! Try again! 💪" |
| Safety note | "Nhờ bố mẹ giúp bạn nhé!" | "Ask a grown-up to help!" |
| Closing | "Thật thú vị phải không nào?" | "Isn't that interesting?" |

---

## Common Mistakes to Avoid

1. **Machine-translated Vietnamese.** "Quá trình quang hợp xảy ra khi thực vật hấp thụ photon..." — no child talks like this. Say "Cây xanh dùng ánh sáng mặt trời để tạo thức ăn!"

2. **English too advanced.** "The phenomenon of bioluminescence occurs in deep-sea organisms" — Grade 2 cannot parse this. Say "Some sea creatures can glow in the dark!"

3. **Explanation too long.** Over 100 words and a child stops reading. Trim ruthlessly.

4. **Fun facts that aren't fun.** "Water boils at 100°C" — that's a fact, not a FUN fact. "A shrimp's heart is in its head!" — THAT is fun.

5. **Stories that don't connect.** The story must make the science relatable. If the story is about a random character in a random situation, the child won't link it to the concept.

6. **Vocabulary words already known.** Don't list "cat" or "mèo" as vocabulary. Choose words the child is learning for the first time.

7. **Quiz options that are obviously wrong.** "Why is the sky blue? A) Rayleigh scattering B) Because it's made of cheese C) Because fish swim" — Option B and C are jokes, not learning opportunities. Make distractors plausible.

8. **Missing diacritics.** "Tai sao" instead of "Tại sao" — this is a completely different word. Always double-check.

9. **Inconsistent difficulty tagging.** A question about quantum tunneling tagged as "easy" confuses the system. Match difficulty to the language complexity and concept abstractness.

10. **Forgetting the experiment safety note.** Every experiment must include "Nhờ bố mẹ giúp bạn nhé!" / "Ask a grown-up to help!" — no exceptions.
