---
name: build-single-purpose-landing-page
description: Interview the user, propose two design directions, build one conversion-focused landing page, and verify it with responsive, accessible, local acceptance checks. Not for rebrands, multi-page sites, production deployment, or live lead collection.
---

For approved checklist jobs, the optional [agent retry flow](AGENT-RETRY.md) fixes rejected draft copy before building and keeps the asset and design approval gates.


# Build a single-purpose landing page (Superpower Creative Director Skill)

> **Core rule for every agent (small or large):** Never produce generic AI-slop pages (plain white boxes, purple-blue gradients, vague "Submit" buttons, or unasked guesses). Act as a **Creative Director**: ask smart multiple-choice questions, draw real principles from vetted design galleries, propose two genuinely distinct visual & structural directions, and verify every constraint locally.

## 1 · Smart Creative-Director Interview (in the user's language)

Ask only unanswered questions before building. **Always offer 2–3 concrete choices + a bold recommendation** so the user can reply in seconds instead of facing a blank wall of text. Split large lists into two short batches. Collect these fields:

- **Offer, audience & traffic source:** What is offered, to whom, in which language/market, and where do visitors arrive from (search, social, Telegram, ad)? What main doubt do they bring?
- **Single desired action:** Try, read, download, join, contact, or buy — with exact destination and approved action verb label (never "Submit" or "Learn more"). Use a clearly labeled local demo anchor only in a preview, never a false success screen.
- **Visual direction & archetype:** Offer 2–3 contrasting archetypes from [DESIGN-RECIPES.md](DESIGN-RECIPES.md) (or run `node design-brain.mjs recommend --goal <goal> --mood <mood> --lang <en|ar>`): e.g., *Editorial Swiss*, *Obsidian Product (Dark)*, *Bento Modular*, *Warm Craft*, *Bold Creator*, *Clinical Precision*, *Cinematic Split*, or *Arabic-First Modern (RTL)*. Ask for preferred/forbidden colors and any reference URL to extract a principle from.
- **CTA & visual proof:** Confirm button shape/verb, and what real proof/visual is available (screenshot, licensed photo, or photorealistic generated PNG). Never invent testimonials, logos, or counts.
- **Locale & acceptance:** Confirm Arabic/RTL needs (`dir="rtl"`, logical CSS, Arabic font stack) and priority checks (320/390/1280 widths, keyboard, CTA, speed).

Confirm with a concise contract and **two structurally distinct directions (A & B)** — each with exact WCAG-verified hex colors (`>= 4.5:1`), font pairing, button treatment, mobile section order, and named inspiration sources from [DESIGN-SOURCES.md](DESIGN-SOURCES.md). Recommend one and allow mix-and-match (e.g., *"Palette from A + section order from B"*). Stop and wait for approval unless the user explicitly delegated defaults.

## 2 · Source design intelligence without copying

Follow [PHOTO-WORKFLOW.md](PHOTO-WORKFLOW.md). Ask about the image subject and the licensed-photo or photorealistic generation route before building. After approval, obtain or generate the image, optimize and export local PNG, document provenance, integrate it, and verify browser rendering. An SVG alone is not acceptance.

Read [DESIGN-RECIPES.md](DESIGN-RECIPES.md), [DESIGN-SOURCES.md](DESIGN-SOURCES.md), and [DESIGN-PATTERNS.md](DESIGN-PATTERNS.md) — or query them deterministically with `node design-brain.mjs list`, `node design-brain.mjs recommend`, and `node design-brain.mjs sources`.
- Pick up to **two** inspiration sources (e.g., Land-book, Lapa Ninja, Godly, SaaS Landing Page, shadcn/ui, Cruip) and explicitly write down **one concrete principle** borrowed from each (hero rhythm, typographic contrast, Bento grid, dark contrast band) and **what was NOT copied**.
- Record full provenance for every media file: `source URL | creator | license/version | allowed use | attribution | edits | date checked`. Download and size locally; never hotlink.

## 3 · Build a high-craft, anti-slop page that earns the click

Apply the **12-Point Anti-Slop Design Law** and **Conversion Copywriting Formulas** (PAS / Before-After-Bridge / Objection Crushing) from [DESIGN-RECIPES.md](DESIGN-RECIPES.md), and run `node design-brain.mjs audit-copy <file>` to catch vague CTAs or empty AI hype before handoff.

Use semantic landmarks, one visible H1, specific benefit before features, a real example or verified proof when available, and one clear next action. Suggested mobile order: offer + primary CTA above the fold, one dominant local visual/demo, structured how-it-works or Bento proof, objection-crushing Q&A, repeated identical CTA only if useful. Omit any unsupported claim. Use typographic scale, generous whitespace, and 60-30-10 color contrast — never decorative effects as a substitute for hierarchy.

**Button specification.** Use `<a href>` for navigation and `<button type>` for actions. Use one solid high-contrast accent (`>= 4.5:1`) for the primary action; keep secondary controls visibly quieter. Target at least `44×44 CSS px`; keep visible `:focus-visible`, hover feedback, and a clear disabled/busy state for async work. Use logical CSS (`margin-inline`, `padding-inline`, `text-align: start`) for true RTL. Don't make clickable divs, empty `#` links, or fake confirmations.

No analytics, cookies, remote form posts, or deployment unless independently approved. For mock forms, reject invalid input without sending, accept a valid synthetic submission exactly once, preserve input on failure, and never hit a real service.

## 4 · Verify, correct, hand over

For the bounded checklist preview, run the [one-run workflow](ONE-RUN.md) after explicit approval instead of asking the user to convert a photo, render the preview, or launch checks. A blocked result is not a successful delivery.

For a small model or after any missing/double CTA, wrong direction, or unapproved palette, use [SAFE-PREVIEW.md](SAFE-PREVIEW.md) to lock the approved layout, action and source. Run the action check independently of photo/discovery checks. Test first-screen CTA visibility and keyboard activation to a real target, not just a changed URL hash.

Run `node qa.mjs` for the bundled no-backend example. For real browser checks, use the authorized preview: 320/390/1280 widths, and actual Arabic RTL if applicable; check no horizontal overflow, visible primary action, readable text, and keyboard navigation and focus. Inspect WCAG 2.2 criteria relevant to the page and check contrast; no conformance claim from a short checklist. Check screenshots at each target viewport; validate link destinations, real success/error states only in isolated fixtures, and no unexpected network/console errors. Record the chosen family/direction and exact observations in EVIDENCE.md. Test any family-specific action locally where possible; otherwise mark it not run. If available, measure three cold mobile lab runs and report median LCP/CLS and the test setup; don't report field INP from lab data. Failed or unrun required checks mean "preview, not ready for release", not a fake pass.

## 5 · Discovery and images are required

Before implementation, agree on page language, market, one search intent, the first question the visitor wants answered, evidence for claims, and the exact release URL if available. Use DISCOVERABILITY.md for separate SEO, AEO, and GEO checks; build the relevant pieces into the actual page, not only a handoff checklist.

Every page must include at least one real, relevant image or original illustration in an HTML image element (not a blank or decorative background alone), with recorded source/rights, dimensions, and appropriate alt text. Keep first-view images eager, not lazy; lazy-load below-fold images as appropriate. Deliver at least one of the requested local PNG photos and pass the photo check; add WebP/AVIF derivatives only if useful and approved, and use SVG only for supplemental vector artwork. Keep crucial facts in real HTML, not baked solely into an image.

Keep preview and launch separate: preview stays noindex; only after explicit launch authorization, verify final HTTPS URL, intended indexing, self-canonical and metadata, and eligibility for search inspection. Do not simulate indexing, add misleading schema or promise AI citations. A requirement for images is not permission to copy a competitor's visual or fetch personal assets.

## Reference integration pattern

For optional contrast rhythm, use a light/neutral offer section, one contrasting demonstration surface, then a calmer Q&A or closing section. Make the contrast band explain the product, not internal SEO or QA. On small phones, keep the main CTA ahead of heavy artwork; check it in the first 640 CSS px when the accepted copy allows. Keep one **distinct action**, even when repeating the CTA lower on the page. A repeat must use the same meaningful label and destination. If there is no verifiable proof, substitute a useful demo or omit the proof block. Reference provenance does not grant permission to copy. See CRUIP-REFERENCE.md for a tested example.
