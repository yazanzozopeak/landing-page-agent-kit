# Design reference: Cruip Simple Light

Reference reviewed: [public upstream snapshot](https://github.com/cruip/tailwind-landing-page-template/tree/909e38e3249ac575017864a202188b48ef016c9c). The actual reference was cloned into a separate, unmodified local checkout. Its home page is composed from a hero, categories, a feature section, a testimonial and a closing CTA. Its README describes GPL terms and also asks readers not to redistribute the template. We took **ideas only**: no upstream source, images, logos, copy, design files, fonts, dependencies or mock testimonials are included here.

| Reference principle | Our original implementation | Acceptance |
| --- | --- | --- |
| Visual hero, short action | Offer, short paragraph and CTA come before the hero illustration on narrow phones; existing original SVG retained | CTA fits within the first 640 CSS px at 320 and 390 wide, is keyboard reachable, and goes to the real local target |
| Contrasting feature surface | One dark, restrained band demonstrates the actual 5/15/5 plan; HTML text and the original local timeline remain visible | All sample steps are in semantic HTML; both images decode locally; text contrast checked and no narrow overflow |
| Conversion-oriented close | Native Q&A and optional repeated exact CTA; no proof claims not supported by evidence | Enter/Space work on the disclosures, and both CTAs use the same label and destination |

Neon suggested visual preview early, a contrast band, and native disclosures. We kept the SEO and agent intake tooling in the repository rather than putting internal checklists on a visitor-facing page. This example uses actual workflow proof in place of a simulated endorsement. Performance metrics still require an actual lab/field run.
