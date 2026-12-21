---
name: build-single-purpose-landing-page
description: Interview the user, propose two design directions, build one conversion-focused landing page, and verify it with responsive, accessible, local acceptance checks. Not for rebrands, multi-page sites, production deployment, or live lead collection.
---

For approved checklist jobs, the optional [agent retry flow](AGENT-RETRY.md) fixes rejected draft copy before building and keeps the asset and design approval gates.


# Build a single-purpose landing page

## 1 · Interview in the user's language

Ask unanswered questions before building. Offer short choices and a recommendation when the person has no preference. Split any large list into two batches; do not force the user to choose trivia. Collect these fields:

- What is offered, to whom, in which language/market, and from which traffic source? What doubt does that visitor bring?
- What's the one desired action: try, read, download, join, contact, or buy? Give the exact destination and approved label. If unavailable, ask; use a clearly labeled local demo anchor only in a preview, never a false success screen.
- What visual result fits: light editorial, polished dark, practical product demo, or another reference? Ask for preferred and forbidden colors, light/dark preference, spacing density, and a reference to borrow a principle from. Do not request a logo or brand guide as a requirement.
- Which CTA style? Ask about label verb, corner shape, optional icon and position. Recommend a solid primary button with a clear verb, not a vague “Submit” or two rival actions.
- What headline facts, images, product screenshots, or social proof are verified and authorized? If missing, choose original illustration or show actual process; don't invent trust.
- What sections and locale requirements matter? Ask whether Arabic/RTL is needed, and what can be removed.
- Which tests decide delivery: priority phone/desktop browsers, keyboard, RTL, form or download flow, performance budget? Explain what local automation can check versus a live site.

Confirm with a one-line contract: audience, outcome, destination, palette, visual direction, proof source, devices and test plan. Provide two real directions with concrete color values, a proposed CTA, and a sketch of mobile ordering; choose one recommendation. If the user explicitly delegates decisions, record defaults and continue. If authorization for a real service or asset is unresolved, build only a labeled local preview.

## 2 · Source design without copying

Follow [PHOTO-WORKFLOW.md](PHOTO-WORKFLOW.md). Ask about the image subject and the licensed-photo or photorealistic generation route before building. After approval, the agent obtains or generates the image, optimizes and exports local PNG, documents provenance, integrates it, and verifies browser rendering. An SVG alone is not acceptance.

Read [DESIGN-SOURCES.md](DESIGN-SOURCES.md) and [DESIGN-PATTERNS.md](DESIGN-PATTERNS.md). Use the visitor action to choose a family, then propose the two different section sequences before choosing a preview layout. Use up to two references: write down a principle from each (hierarchy, spacing, form errors), then create original copy, layout, and styling. For every media file record source URL, creator, license/version, allowed use, attribution, edits, and retrieval date. If rights are unclear, don't use it. Choose local assets and size them; never hotlink by default. Section order should serve the offer, not a template quota.

## 3 · Build the smallest page that earns the click

Use semantic landmarks, one visible H1, specific benefit before features, a real example or verified proof when available, and one clear next action. Suggested mobile order: offer + primary CTA, one useful illustration/demo, how it works, relevant objections, repeated identical CTA only if useful. Omit any unsupported claim. Use layout rhythm and strong contrast, not effects as a substitute for visual hierarchy.

**Button specification.** Use `<a href>` for navigation and `<button type>` for actions. Use one solid accent for the primary action; keep secondary controls visibly quieter. Default target at least 44×44 CSS px as a kit design budget; keep visible keyboard focus, hover feedback, and a clear disabled/busy state if there is async work. Keep the label descriptive, preserve focus after errors, and suppress duplicate submissions. Use logical CSS for RTL. Don't make clickable divs, empty # links, or fake confirmations.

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
