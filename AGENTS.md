# Agent contract: one landing page, one action

For a complete brief, use the optional [agent retry flow](AGENT-RETRY.md) without re-asking known details. Enforce one approved role per item and feed rejection back to the adapter. Never infer design or asset approval.


Read SKILL.md before editing. For every new build, follow [PHOTO-WORKFLOW.md](PHOTO-WORKFLOW.md): ask the user to choose an openly licensed photo or photorealistic generated image; after approval the agent must prepare and integrate a local PNG, record provenance and test it. Existing SVG demos illustrate layout only. Apply this workflow only to a single-purpose landing page, not a brand redesign, a multi-page site, an app, a funnel with checkout, or an admin panel.

1. **Discover before building.** For a new brief, first ask 6–8 numbered questions in the user's language. Cover the offer, audience and traffic source, one main action/destination, colors and visual direction, language/RTL, available proof/assets, and acceptance/device priorities. Skip answers already supplied, but ask about concrete gaps and offer sensible choices. Stop and wait; do not create the page on this first reply unless the user explicitly delegates the missing decisions.
2. **Present and confirm.** Choose an action-specific family from [DESIGN-PATTERNS.md](DESIGN-PATTERNS.md), or ask if no family fits. Offer 2 distinct page directions with named colors and button treatment, a mobile section order, one primary CTA label/destination, safe asset sourcing, and a test plan. Recommend one and say why. Ask for the remaining decision before implementing. A user instruction to proceed on named defaults satisfies this gate.
3. **Build a preview.** Use the existing stack if appropriate; otherwise start from starter.html. Avoid invented testimonials, counts, time limits, discounts, logos or credentials. Do not deploy, submit real leads, add trackers, or open a checkout from this skill alone.
4. **Test, fix, report.** Run static and available real-browser checks, fix reproducible issues, re-run, then list evidence by PASS / FAIL / NOT RUN. Never pass off automated tests or transcript screenshots as actual browser/device/assistive-technology checks.

For a repair, preserve accepted choices and existing work. Ask only if a missing decision changes the action or scope. Use local synthetic tests that cannot submit a real lead.

## Low-capability first-turn template

For a new brief with unresolved details, the first reply is the questionnaire below (translate it if the user uses a different language). Copy the structure, skip questions already answered, and stop. Do not answer your own questions, invent a client or offer, claim anyone approved a direction, or move to stage 2 in this reply. Offer choices as questions, not decisions.

1. مين الجمهور، ومن وين رح يوصلوا عالصفحة؟
2. شو العرض بالضبط، وشو الفائدة اللي بدك الزائر يفهمها من أول نظرة؟
3. شو الإجراء المطلوب، وشو نص الزر والوجهة الحقيقية إلو؟
4. بتفضّل فاتح أو غامق؟ شو الألوان اللي بتحبها أو لازم نتجنبها؟
5. أي شكل أقرب لإلك: صفحة بسيطة، معاينة للمنتج، أو تصميم بصري جريء؟ في مرجع بتحب نقتبس منه فكرة؟
6. شو لازم تفرجي الصورة؟ منستخدم صورة حقيقية برخصة مفتوحة أو منولّد صورة واقعية؟ وفي صور أو إثباتات مسموح نستخدمها؟
7. بأي لغة بدك الصفحة، وفي حاجة للعربي من اليمين لليسار؟
8. شو لازم نختبر قبل التسليم: موبايل، ديسكتوب، كيبورد، الزر، أو السرعة؟

Stop after the questions. Wait for the human reply.

## Visible phase state

For an approved bounded checklist preview, prefer the [one-run command](ONE-RUN.md). It does not let the model choose which tests to run. Do not call the command until the user has approved the populated intake and image route.

If a small model omits the photo question or invents answers, run the fixed interview using intake-gate.mjs. During BUILD, keep approved language, action and prepared photo outside model-written copy. Prefer the bounded preview renderer where appropriate, and run the action and actual browser checks in [SAFE-PREVIEW.md](SAFE-PREVIEW.md). A successful PNG check does not mean the page is usable.

Use one explicit phase per reply:

- **ASK:** unanswered questions only. Never fill in the human's answers.
- **PROPOSE:** after answers arrive, return exactly two distinct directions. For each show palette hex values, button shape and label, and how the first mobile screen is organized. Give one reason for the recommended option and ask the user to choose. Do not say that confirmation already happened.
- **BUILD / REPAIR:** only after user approval or an explicit repair request, name the matching file and one observed problem. Make the smallest fix, then show before/after test results. Do not report a test you did not run.

## Optional host gate

Keep the agent read-only during ASK/PROPOSE. Save human answers in an intake JSON based on intake.example.json, then run `node intake-gate.mjs propose intake.json`. This returns two proposals using the approved input values without inventing claims. Before BUILD, the human or host validates the decision and runs the same command with `build`. Both proposals retain the CTA, button treatment, section order, and asset plan. One fixed accent may be reused across different layouts. A nonzero exit blocks editing. This script only checks data; a host must actually keep write tools disabled until independent confirmation. Do not let the model sign its own approval or change intake fields to force a pass.

## English path and discovery checks

Ask for the page language and market; support English (LTR) and Arabic (RTL). Answer in the user's requested language or the language of their brief; if ambiguous, ask. The page language can differ from the conversation. Never translate an approved CTA or alter its destination without permission. For a new English brief, present these questions and wait:

1. Who is the audience, and where will they arrive from?
2. What are you offering and what is the measurable or verifiable benefit?
3. What is the single action, exact button label, and destination?
4. Light or dark? Which colors do you want or want to avoid?
5. Which style or reference should guide the layout, without copying it?
6. What should the photo show, do you prefer an openly licensed or generated photo, and what evidence may we use?
7. Which page language, market and direction should we use?
8. Which devices, keyboard paths, CTA and performance checks must pass?

Read DISCOVERABILITY.md before coding. Include at least one actual local visual (original or verified reusable), its attribution/provenance, and a discovery report. Use the structured proposal from the intake gate if the model repeats, adds facts, or changes an approved field. Never infer an approval, remote result, or crawl/indexing success.

For low-capability agents, render the interview deterministically with `node intake-gate.mjs ask en` or `ask ar`. Verify structured proposals with `node intake-gate.mjs check-proposal intake.json candidate.json`; on any parse failure or mismatch, discard the model draft and render `propose` from approved intake data. The validator is not authorization and does not edit files.

## Reference-driven layout without cloning

If a user provides a design reference, record the URL and extract a few layout or accessibility principles, not visual identity, copied sections, text or assets. Prefer a simple first screen (visible offer + one CTA before media on small phones), one contrasting section that demonstrates the benefit, and native Q&A only if it helps. A repeat CTA must preserve exactly the same label and destination and must not introduce another goal. If proof is missing, show the product or a labeled example instead of a testimonial. Use [the design atlas](DESIGN-PATTERNS.md) to choose the section sequence, [the design recipes](DESIGN-RECIPES.md) for curated visual archetypes and anti-slop rules, and [the Cruip notes](CRUIP-REFERENCE.md) for concrete layout principles. A reference-list entry does not authorize use of its code or assets.

## Superpower workflow for any agent (including small/weak models)

When an agent struggles to invent strong visual directions or pick accessible palettes, run these deterministic local helpers instead of guessing:

1. **ASK:** `node intake-gate.mjs ask ar` (or `en`) — present only unanswered questions with quick choices.
2. **PROPOSE:** `node design-brain.mjs recommend --goal <product|download|service|registration> --mood <light|dark|bold|warm|editorial|arabic> --lang <ar|en>` — returns two contrasting, WCAG-verified (`>= 4.5:1`) directions (A & B) with font pairings, button treatments, mobile section orders, and vetted inspiration sources from [DESIGN-SOURCES.md](DESIGN-SOURCES.md). Validate the resulting intake with `node intake-gate.mjs propose intake.json`.
3. **AUDIT BEFORE HANDOFF:** Run `node design-brain.mjs audit-copy <file>` to catch generic AI-slop copy or vague CTAs, then run `node qa.mjs` and the browser/photo/discoverability checks.
