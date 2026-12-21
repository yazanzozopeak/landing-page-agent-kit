# Design Recipes & Anti-Slop Playbook | وصفات التصميم ومنع التصاميم النمطية

This playbook turns **any** coding agent — even a small or low-capability model — into a deliberate creative director. Never default to generic white boxes, purple-blue AI gradients, or vague "Submit" buttons. Pick a concrete archetype below (or run `node design-brain.mjs recommend ...`), adapt it to the user's brief, and verify every contrast ratio (`>= 4.5:1`).

---

## 1 · Eight Curated Visual Archetypes (WCAG-Verified)

| ID | Archetype / الأسلوب | Best For | Surface / Text / Accent / Button Text | Typography (EN / AR) | Signature Layout & Rhythm |
| --- | --- | --- | --- | --- | --- |
| `editorial-swiss` | **Editorial Swiss** · تحريري سويسري | Guides, courses, agencies, high-trust offers | `#FBF9F5` / `#141619` / `#B83324` / `#FFFFFF` | Instrument Serif + Inter / IBM Plex Sans Arabic | Asymmetric 60/40 hero, 1px hairline rules, generous negative space, crisp numbered steps. |
| `obsidian-product` | **Obsidian Product** · داكن تقني | Dev tools, SaaS, AI apps, interactive demos | `#0B0F17` / `#F1F5F9` / `#38BDF8` / `#0B0F17` | Plus Jakarta Sans + JetBrains Mono / Cairo + IBM Plex Sans Arabic | Deep slate canvas, elevated `#131A26` surface with `1px solid rgba(255,255,255,0.08)`, product frame first. |
| `bento-modular` | **Bento Modular** · شبكة بينتو | Feature-rich tools, kits, multi-benefit packs | `#F4F5F7` / `#111827` / `#1D4ED8` / `#FFFFFF` | Space Grotesk + Inter / Readex Pro | Compact hero + asymmetric 12-column Bento grid (wide proof tile + metric tile + visual tile), scannable in 5 seconds. |
| `warm-craft` | **Warm Craft** · دافئ وحرفي | Local services, coaching, workshops, artisanal brands | `#F6F1E9` / `#1F2421` / `#1C4532` / `#FFFFFF` | Fraunces + DM Sans / Tajawal + Cairo | Warm sand canvas, rounded photography (`16px`), calm editorial pacing, transparent "what happens next" block. |
| `bold-creator` | **Bold Creator** · جريء عالي التباين | Creators, templates, indie launches, drops | `#FFFFFF` / `#0A0A0A` / `#111111` / `#D9F99D` | Syne + Inter / Cairo Black + IBM Plex Sans Arabic | Crisp `2px solid #0A0A0A` borders, subtle `4px 4px 0 #0A0A0A` offset shadow, punchy 6-word H1, zero fluff. |
| `clinical-precision` | **Clinical Precision** · دقيق ومنهجي | B2B SaaS, fintech, compliance, analytics | `#F8FAFC` / `#0F172A` / `#047857` / `#FFFFFF` | Inter + IBM Plex Mono / IBM Plex Sans Arabic | Structured trust bar, clear Before/After comparison table, verified facts box, restrained emerald accent. |
| `cinematic-split` | **Cinematic Split** · شاشة مقسومة سينمائية | Apps, visual products, events, cohorts | `#101216` / `#F8FAFC` / `#D97706` / `#0B0F17` | Outfit + Inter / Readex Pro + Cairo | 55/45 split hero with focal photograph, alternating light/dark contrast band to spotlight the core workflow. |
| `arabic-majlis` | **Arabic-First Modern** · عربي حديث أصيل | Arabic-native products, education, regional services | `#FAF7F2` / `#181A1F` / `#0F5132` / `#FFFFFF` | Readex Pro + IBM Plex Sans Arabic | Built natively for `dir="rtl"`, `line-height: 1.75` for body, `padding-inline`/`margin-inline`, zero clipped diacritics, logical icon mirroring. |

> **Mix-and-Match Rule:** Always offer the user **two structurally distinct directions (A & B)** — not just two color swaps! Let the user combine them (e.g., "Palette from A + Section order from B").

---

## 2 · Conversion Copywriting Formulas (Never Write Generic AI Copy)

Pick one formula based on the visitor's awareness level:

1. **PAS (Problem → Agitate → Solve):** Best for cold traffic from social media or ads.
   - *Headline:* Name the specific outcome + time/effort saved.
   - *Subheadline:* Acknowledge the exact frustration the visitor arrived with, then state how the offer solves it in one sentence.
2. **Before → After → Bridge:** Best for tools, templates, and downloads.
   - *Before:* Concrete pain state (no exaggeration).
   - *After:* Concrete, verifiable result after using the offer.
   - *Bridge:* Your offer + the single primary CTA.
3. **Specificity + Objection Crushing:** Best for high-consideration services and bookings.
   - Answer the top 3 unspoken doubts right below the demo/process (price/time/requirements/privacy).

### Banned "AI Slop" Phrases (Reject Immediately)
Never output empty hype words unless backed by verifiable proof:
- English: *"Unlock your potential"*, *"Revolutionize"*, *"Game-changing"*, *"Elevate your workflow"*, *"Next-gen"*, *"Seamless experience"*, *"Submit"*, *"Click here"*, *"Learn more"* (as the primary CTA).
- Arabic: *"ارتقِ بتجربتك إلى المستوى التالي"*, *"الحل السحري"*, *"ثورة حقيقية"*, *"أرسل"* أو *"اضغط هنا"* (كزر رئيسي).

Replace with **verb + tangible outcome** (e.g., *"Download the 1-page checklist"*, *"جرّب الأداة الآن مجاناً"*, *"احجز جلسة المراجعة"*).

---

## 3 · The 12-Point Anti-Slop Design Law

Every landing page built by this skill MUST obey these 12 non-negotiable rules:

1. **Above-the-Fold Clarity:** On `390×844` mobile and `1280×800` desktop, the H1, value proposition, and primary CTA must be immediately visible and scannable without scrolling past giant filler graphics.
2. **One Dominant Visual Anchor:** Include one real, relevant, locally stored visual (licensed photo or generated PNG with provenance), never a wall of decorative stock clichés or empty colored boxes.
3. **Strict Typographic Scale:** H1 `clamp(2rem, 5vw, 3.75rem)` with tight `line-height: 1.1` (or `1.25` for Arabic); body `16px–18px` with `line-height: 1.6` (`1.75` for Arabic); max line length `60–70ch`.
4. **60-30-10 Color Discipline:** 60% calm canvas, 30% secondary surface/cards, 10% single high-contrast primary accent. Never use rainbow gradients or competing CTA colors.
5. **Contrast Rhythm:** Alternate calm surfaces with at most one deliberate contrasting demonstration band so the eye flows naturally down the page.
6. **Zero Fake Proof:** Never invent star ratings, logos, user counts, countdown timers, or testimonials. If proof is missing, show a real product walkthrough, sample output, or transparent process.
7. **One Action, One Destination:** Every repeated CTA button on the page must use the exact same approved label and destination. Secondary links stay visually quiet.
8. **Touch & Keyboard Ergonomics:** Minimum `44×44 CSS px` tap targets, clear `:focus-visible` ring, semantic `<header>`, `<main>`, `<section>`, `<footer>`, native `<button>`/`<a href>`.
9. **True RTL Engineering (for Arabic):** Use `dir="rtl"` and `lang="ar"`, CSS logical properties (`margin-inline`, `padding-inline`, `text-align: start`, `inset-inline-start`), Arabic-ready font stack, and never reverse numbers/URLs/code blocks.
10. **Deliberate Whitespace:** Section vertical padding `clamp(3.5rem, 8vw, 6.5rem)`; card internal padding `>= 24px`. Crowded pages look cheap.
11. **Zero Layout Shift & Fast Paint:** Explicit `width`/`height` on images, `loading="eager"` on hero media, `loading="lazy"` below the fold, no blocking third-party scripts.
12. **Honest Evidence Over Claims:** Run `node design-brain.mjs audit-copy`, `node qa.mjs`, and browser checks; report `PASS / FAIL / NOT RUN` honestly.
