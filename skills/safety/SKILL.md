# Skill: Child Safety Review — Vì Sao Nhỉ? / Why Why Kids

> Use this skill when reviewing any child-facing content, feature, or interaction for safety.

---

## When to Use This Skill

- Reviewing new question content before adding to data files.
- Reviewing experiment instructions for physical safety.
- Evaluating a proposed feature for child-safety implications.
- Reviewing AI-generated illustrations before inclusion.
- Checking UI copy for appropriate language.
- Auditing existing content after a safety concern is raised.
- Reviewing any change that touches child-facing surfaces.

---

## Project-Specific Rules

### 1. The Gold Standard Test

For every piece of content or feature, ask:

> **"If a 4-year-old encountered this alone, with no parent present, would every possible outcome be safe and appropriate?"**

If the answer is anything other than "yes, absolutely," the content or feature must be modified or rejected.

### 2. Content Categories

#### ✅ ALWAYS SAFE (Green Light)

- Science explanations using age-appropriate language.
- Animal facts about behavior, habitats, appearances.
- Space facts about planets, stars, the Moon, the Sun.
- Human body facts about digestion, sleep, senses (above the waist).
- Weather phenomena (rain, snow, rainbows, clouds).
- Food and nutrition basics.
- Positive emotions (happiness, curiosity, excitement, pride).
- Daily routines (brushing teeth, sleeping, eating, playing).

#### ⚠️ HANDLE WITH CARE (Yellow Light)

Must include but requires careful wording:

| Topic | Safe Version | Unsafe Version |
|-------|-------------|----------------|
| Sadness | "It's okay to feel sad sometimes. Talking to someone you trust can help." | "Sometimes people feel so sad they can't stop crying." |
| Anger | "Everyone feels angry sometimes. Taking deep breaths can help." | "When people get really angry, they might hurt someone." |
| Animal predation | "Some animals eat other animals to get energy." | "The lion ripped the zebra apart with its teeth." |
| Dinosaur extinction | "Dinosaurs lived long ago but they're not alive anymore." | "A giant asteroid killed all the dinosaurs in a fiery explosion." |
| Environmental issues | "We can help nature by recycling and planting trees!" | "The planet is dying because of pollution." |
| Bodies | "Your heart pumps blood to every part of your body." | Anything involving reproductive anatomy. |
| Family | "Families come in many shapes — some have one parent, some have grandparents." | Assumptions about "mom and dad" specifically. |

#### ❌ NEVER ALLOWED (Red Light)

Immediate rejection. No exceptions. No rewording can save these:

- Violence, weapons, fighting, war, harm to people or animals.
- Death described graphically or as a concept to dwell on.
- Sexual content of any kind.
- Alcohol, drugs, smoking, substances.
- Horror, ghosts, monsters intended to frighten.
- Religious or political ideology.
- Bias, stereotypes, or discrimination.
- Dangerous instructions (fire, sharp objects, chemicals, electricity).
- Medical advice or diagnosis.
- Requests for personal information.
- External links.
- Ads or promotional content.

### 3. Interaction Safety Rules

| Rule | Rationale |
|------|-----------|
| No open-ended text input for children (MVP) | Prevents exposure to unmoderated content |
| No AI-generated responses shown to children | AI can hallucinate inappropriate content |
| No external links | Cannot guarantee destination safety |
| No social features | Prevents contact with strangers |
| No data collection | Privacy protection, COPPA compliance |
| No ads | Removes commercial exploitation |
| No in-app purchases | Prevents unauthorized spending |
| No autoplay audio/video | Prevents startling; requires user gesture |
| No dark patterns | No FOMO, streaks, or pressure to engage |

---

## Do and Don't Rules

### Do

- ✅ Read the full content before approving — don't skim.
- ✅ Check Vietnamese AND English versions separately — a translation error could introduce unsafe content.
- ✅ Verify experiment safety against the full checklist (Section on Experiments below).
- ✅ Check illustrations against the image safety checklist.
- ✅ Consider the worst-case interpretation — if a sentence COULD be misunderstood as scary, rewrite it.
- ✅ Use positive framing. "Sleep helps you grow!" not "If you don't sleep, bad things happen."
- ✅ Include the safety note on every experiment: "Ask a grown-up to help!"
- ✅ Test content by imagining reading it aloud to a 4-year-old.

### Don't

- ❌ Approve content that "mostly" passes — 100% pass or reject.
- ❌ Assume Vietnamese content is safe just because the English version is — check both.
- ❌ Allow "educational" justification for unsafe content. "But kids need to learn about death" — not in this app, not in this way.
- ❌ Allow subtle fear. "The deep ocean is very dark and has strange creatures with big teeth" — reframe as wonder, not fear.
- ❌ Allow gendered or stereotyped language. "Girls like dolls and boys like trucks" — no.
- ❌ Allow urgency or pressure language. "Hurry! Answer before time runs out!" — no timers, no pressure.

---

## Implementation Checklist

### Content Safety Review (per question)

- [ ] **No prohibited topics** — checked against the Red Light list.
- [ ] **Yellow Light topics handled carefully** — checked against the safe version column.
- [ ] **Language is positive** — no fear, no pressure, no negativity.
- [ ] **Inclusive language** — no gendered assumptions, diverse family structures.
- [ ] **Vietnamese diacritics correct** — wrong tones could change meaning to something inappropriate.
- [ ] **No external references** — no URLs, no "search Google for," no "watch on YouTube."
- [ ] **Experiment is safe** — see Experiment Safety Checklist below.
- [ ] **Quiz feedback is encouraging** — never "Wrong!" always "Almost! Try again!"
- [ ] **Illustration is appropriate** — see Image Safety Checklist below.
- [ ] **Alt text is appropriate** — doesn't describe anything unsafe.

### Experiment Safety Checklist

- [ ] Uses only common household items (paper, water, cups, rubber bands).
- [ ] Does NOT involve fire, flames, matches, or lighters.
- [ ] Does NOT involve sharp objects (scissors, knives, needles, pins).
- [ ] Does NOT involve electricity (outlets, batteries, wires).
- [ ] Does NOT involve chemicals (bleach, vinegar+baking soda reactions, cleaning products).
- [ ] Does NOT involve dangerous locations (rooftops, streets, bodies of water).
- [ ] Does NOT involve ingesting anything.
- [ ] Takes less than 10 minutes.
- [ ] Includes "Ask a grown-up to help!" in both languages.
- [ ] Has a visible, satisfying result.
- [ ] Risk is limited to acceptable mess (water spills, paper scraps).

### Image Safety Checklist

- [ ] No scary or frightening elements (dark shadows, sharp teeth, menacing eyes).
- [ ] No violence or weapons.
- [ ] No stereotypical depictions of any group.
- [ ] No text embedded in the image (text must be in the app, not burned into images).
- [ ] No realistic depictions of real people.
- [ ] Characters show diversity (if human characters are present).
- [ ] No gendered assumptions in illustrations.
- [ ] Color-blind accessible (meaning not conveyed by color alone).

### Feature Safety Checklist (for new features)

- [ ] Feature works without any user data collection.
- [ ] Feature has no open-ended input from children.
- [ ] Feature has no external links or embeds.
- [ ] Feature has no AI-generated content shown to children.
- [ ] Feature has no social/sharing capabilities.
- [ ] Feature cannot be used to contact strangers.
- [ ] Feature has no dark patterns or pressure mechanics.
- [ ] Feature works offline (no unexpected failures if connectivity drops).
- [ ] Feature is usable by a 4-year-old (or by a 4-year-old with a parent).

---

## Review Process

### Step-by-Step Review

```
1. READ the content in full (both Vietnamese and English).
   ↓
2. CHECK against the Red Light list.
   → If any match: REJECT immediately. Stop here.
   ↓
3. CHECK against the Yellow Light list.
   → If any match: verify the wording follows the safe version pattern.
   → If not safe: REVISE to match safe wording, then re-check.
   ↓
4. RUN the Content Safety Checklist.
   → All items must be checked.
   ↓
5. RUN the Experiment Safety Checklist (if experiment exists).
   → All items must be checked.
   ↓
6. RUN the Image Safety Checklist (if illustration exists).
   → All items must be checked.
   ↓
7. APPROVE or REJECT with specific reasons.
```

### Rejection Format

When rejecting content, specify:

```
❌ REJECTED

Reason: [specific safety concern]
Location: [which field — explanation, story, experiment, etc.]
Language: [vi, en, or both]
Severity: [Red Light — must remove | Yellow Light — must rewrite]
Suggested fix: [how to fix it]
```

### Example Rejections

**Example 1:**
```
❌ REJECTED
Reason: Experiment involves cutting paper with scissors.
Location: experiment.materials (en: "A pair of scissors")
Language: both
Severity: Red Light — scissors are sharp objects
Suggested fix: Replace with tearing paper by hand, or use pre-cut shapes.
```

**Example 2:**
```
❌ REJECTED
Reason: Story uses fear language — "the dark, scary deep ocean."
Location: story.en
Language: en (vi version is fine)
Severity: Yellow Light — must rewrite
Suggested fix: "the deep, mysterious ocean full of amazing creatures."
```

**Example 3:**
```
❌ REJECTED
Reason: Quiz feedback says "Wrong answer!" for incorrect option.
Location: quiz feedback text
Language: en
Severity: Yellow Light — must rewrite
Suggested fix: "Not quite! Let's try again! 💪"
```

---

## Edge Cases

### "Is This Too Scary?"

**Test:** Read it aloud in a slightly dramatic voice. If a nervous 4-year-old would feel uncomfortable, it's too scary.

| Content | Verdict | Why |
|---------|---------|-----|
| "Sharks have very sharp teeth." | ⚠️ Rewrite | "Sharp teeth" could frighten. → "Sharks have lots of teeth — some have thousands!" |
| "Lightning can strike trees." | ⚠️ Rewrite | Implies danger. → "Lightning is very bright and powerful! It travels super fast." |
| "Volcanoes can destroy cities." | ❌ Reject | Destruction imagery. → "Volcanoes are mountains that can shoot hot melted rock into the sky!" |
| "Some spiders are venomous." | ❌ Reject | Fear of spiders + venom. → "Spiders are amazing builders — they spin webs to catch their food!" |

### "Is This Biased?"

| Content | Verdict | Fix |
|---------|---------|-----|
| "Ask your mom to help." | ⚠️ Biased | "Ask a grown-up to help." |
| "Boys love dinosaurs!" | ❌ Biased | "Many kids love dinosaurs!" |
| A science illustration showing only male scientists. | ❌ Biased | Include diverse scientists. |
| "In America, we celebrate..." | ⚠️ Cultural bias | "Many people around the world celebrate..." |

---

## Common Mistakes to Avoid

1. **Approving without reading Vietnamese.** The Vietnamese version might contain a translation error that introduces unsafe content. Always read both.

2. **Underestimating child sensitivity.** Adults often think "this is fine" because they're desensitized. A 4-year-old hearing about lightning striking things has never experienced that — it's terrifying.

3. **Assuming experiments are safe because they seem simple.** "Mix vinegar and baking soda" sounds harmless, but the reaction can splash into eyes. Rejected.

4. **Allowing "educational violence."** "Lions hunt zebras" is a fact, but describing the hunt graphically is not appropriate. Stick to "Lions eat meat to get energy."

5. **Forgetting the parent perspective.** A parent scanning the screen should never see a word that makes them uncomfortable. No "death," "kill," "blood," "weapon," even in an educational context.

6. **Inconsistent standards across topics.** If animals-topic content is carefully reviewed but emotions-topic content is not, a safety gap exists. Apply the same standard to every topic.

7. **Not reviewing quiz answer explanations.** The wrong-answer explanation might accidentally contain unsafe phrasing. Review all text, not just the question.
