# Child Safety & Content Policy: Vì Sao Nhỉ? / Why Why Kids

> This policy governs all content, interactions, and features in the app. Safety is non-negotiable.

---

## 1. Guiding Principles

1. **Every feature must be safe for a child to use unsupervised.** If there's any doubt, the feature is excluded.
2. **Curated content only in MVP.** No user-generated content, no AI chat, no open-ended input from children.
3. **Parents must feel confident** handing their device to their child with this app open.
4. **Age-appropriate always.** Content for a 10-year-old must still be safe for a 4-year-old to encounter.
5. **No dark patterns.** No manipulative UI, no pressure to spend time, no "streak" anxiety.

---

## 2. Content Rules

### 2.1 Allowed Content

✅ Science explanations (physics, biology, chemistry — simplified)
✅ Nature and environment topics
✅ Animal facts and behaviors
✅ Space and astronomy basics
✅ Human body (age-appropriate anatomy and health)
✅ Emotions and social skills
✅ Daily life questions (why do we brush teeth, why is the sky dark at night)
✅ Food and nutrition basics
✅ Weather and seasons
✅ Simple inventions and technology

### 2.2 Prohibited Content

❌ **Violence:** No descriptions of violence, fighting, war, weapons, or harm to people/animals.
❌ **Death & trauma:** No detailed discussions of death, dying, disease, or traumatic events. Gentle mentions (e.g., "dinosaurs lived long ago and are not alive anymore") are acceptable.
❌ **Sexual content:** No sexual references whatsoever.
❌ **Substance references:** No mentions of alcohol, drugs, smoking, or vaping.
❌ **Horror & fear:** No ghosts, monsters, zombies, or anything designed to frighten. Exception: friendly cartoon-style characters are fine.
❌ **Religious/political content:** No religious teachings, political opinions, or ideological messaging. Cultural facts (e.g., "many people celebrate Tết") are acceptable.
❌ **Bias & discrimination:** No content that stereotypes by race, gender, ethnicity, body type, disability, or family structure.
❌ **Dangerous instructions:** No experiments involving fire, sharp objects, electricity, chemicals, or heights.
❌ **Medical advice:** No diagnosis, treatment, or medication recommendations. Health facts must be general (e.g., "sleep helps your body grow").
❌ **Personal information requests:** Never ask a child for their name, age, location, school, or any identifying information.

### 2.3 Sensitive Topics — Handle with Care

These topics may appear but require extra care:

| Topic | Guideline |
|-------|-----------|
| **Emotions (sadness, anger)** | Normalize emotions. Never say "don't cry" or "be brave." Say "It's okay to feel sad sometimes." |
| **Bodies** | Use correct anatomical terms for age-appropriate content (stomach, heart, lungs). Avoid anything below the waist unless it's about digestion or bones. |
| **Family structures** | Use inclusive language. "Families" not "mom and dad." Some children have one parent, grandparents, or other caregivers. |
| **Environmental issues** | Present facts without causing eco-anxiety. "We can help by recycling!" not "The planet is dying." |
| **Animal predation** | "Some animals eat other animals to survive" is fine. Graphic descriptions are not. |

---

## 3. Interaction Safety

### 3.1 No Open-Ended AI Chat (MVP)

- Children cannot type free-form messages to any AI system.
- No chatbot, no AI-generated responses to child input.
- All content is pre-written and reviewed by a human.
- Phase 8 allows AI-assisted content generation, but this is admin-only — never exposed to children.

### 3.2 No External Links

- The app must not link to any external website.
- No YouTube embeds, no social media links, no app store links.
- The "About" page may list the developer's contact for parents only.

### 3.3 No Social Features

- No comments, no chat, no messaging.
- No sharing to social media.
- No leaderboards or public profiles.
- No friend systems.

### 3.4 No Data Collection (MVP)

- No cookies, no analytics, no tracking.
- No account creation for children.
- Quiz results are stored in memory only — not persisted.
- `localStorage` is used only for language preference (no personal data).

### 3.5 No Advertisements

- No ads of any kind — banner, video, interstitial, or sponsored content.
- No affiliate links.
- No promotional content for products or services.

### 3.6 No In-App Purchases (MVP)

- No paywalls, no premium content locks, no "buy coins" mechanics.
- The entire MVP is free.

---

## 4. Experiment Safety Rules

All mini experiments must pass this checklist:

- [ ] Can be done with common household items only
- [ ] Does NOT involve fire, flames, matches, or lighters
- [ ] Does NOT involve sharp objects (scissors, knives, needles)
- [ ] Does NOT involve electricity or batteries
- [ ] Does NOT involve chemicals (bleach, vinegar + baking soda explosions, etc.)
- [ ] Does NOT require going to dangerous places (rooftops, streets, water bodies)
- [ ] Does NOT involve ingesting anything
- [ ] Takes less than 10 minutes
- [ ] Explicitly states "Ask a grown-up to help you!" / "Nhờ bố mẹ giúp bạn nhé!"
- [ ] Has a visible, satisfying result
- [ ] Risk of mess is acceptable (water spills, paper scraps) but stated upfront

### Approved Experiment Types
- Light and shadow experiments (flashlight + paper)
- Water and color mixing (food coloring + water)
- Plant observation (watch a seed grow)
- Sound experiments (rubber band guitar)
- Static electricity (balloon + hair)
- Weather observation (cloud watching, rain gauge)

### Prohibited Experiment Types
- Anything involving heat sources
- Anything involving sharp tools
- Anything involving mixing chemicals
- Anything requiring adult-only materials
- Anything that could cause injury if done without supervision

---

## 5. Illustration Safety Rules

### Allowed Illustrations
- Cartoon-style animals, plants, space objects, and nature scenes.
- Friendly human characters of diverse appearances.
- Scientific diagrams simplified for children.
- Abstract colorful patterns and shapes.

### Prohibited Illustrations
- Realistic depictions of violence or injury.
- Scary, grotesque, or disturbing imagery.
- Stereotypical depictions of any group.
- Overly realistic human anatomy (cartoon style only).
- Images with text that isn't part of the reviewed content.

### AI-Generated Image Rules
- All AI-generated images must be reviewed by a human before inclusion.
- AI image prompts must include negative prompts for safety (see `illustration-style-guide.md`).
- No AI-generated images of real people.
- No AI-generated images depicting violence, fear, or inappropriate content.

---

## 6. Audio Safety Rules

- Audio narration reads only pre-approved content.
- No AI-generated conversational responses via audio.
- Volume must be controllable by the user.
- No sudden loud sounds or startling audio effects.
- Background music (if any) must be calm, not distracting, and user-controllable.

---

## 7. Parent Dashboard Safety

- The parent dashboard is a separate section of the app.
- In MVP, it shows mock/static data only.
- In future phases with real data:
  - Parent access should require a simple age gate (e.g., "solve this math problem" or "hold this button for 3 seconds").
  - Parent dashboard should NOT be accessible by young children accidentally.
  - Parent dashboard may show: questions explored, quiz scores, time spent, favorite topics.
  - Parent dashboard must NOT show: child's typed input (there is none in MVP), location data, or any personally identifying information.

---

## 8. Compliance Considerations

### COPPA (Children's Online Privacy Protection Act)
- MVP collects no personal data, so COPPA is not triggered.
- Before Phase 7 (user accounts), conduct a COPPA compliance review.
- If accounts are created, they must be parent-created, not child-created.
- Obtain verifiable parental consent before collecting any child data.

### GDPR-K (General Data Protection Regulation — Children)
- Same principle: no data collection in MVP means no GDPR-K obligations.
- Phase 7+ must include privacy policy, data processing transparency, and deletion rights.

### Vietnamese Cybersecurity Law
- If deploying in Vietnam, review Law on Cybersecurity (2018) for child protection requirements.
- No content that violates Vietnamese cultural norms or laws.

---

## 9. Content Review Process

### Before Any Content is Added

1. **Author writes content** following `content-style-guide.md`.
2. **Safety review** using this policy document:
   - Check against all prohibited content categories.
   - Verify experiment safety checklist.
   - Verify age-appropriateness.
3. **Accuracy review**: Verify facts against 2+ reliable sources.
4. **Language review**: Check Vietnamese diacritics, English grammar, natural phrasing.
5. **Inclusion review**: Check for bias, stereotypes, or exclusionary language.
6. **Final approval**: Content is added to the data files.

### Red Flag Triggers (Immediate Rejection)

If any of these are found, content is rejected immediately:
- Any mention of violence, weapons, or physical harm
- Any sexual reference
- Any substance reference
- Any request for personal information
- Any external link
- Any content designed to frighten
- Any dangerous experiment instruction
- Any discriminatory language or imagery

---

## 10. Incident Response

If a safety issue is discovered in published content:

1. **Immediately remove** the content from the data files.
2. **Deploy a fix** to production as soon as possible.
3. **Document** the issue: what happened, how it got through review, how to prevent it.
4. **Update this policy** if the review process has a gap.
