# Design Intelligence & Openly Licensed Media Directory | مصادر الإلهام والتصميم والوسائط

Use this directory to **source inspiration, layout rhythms, component patterns, typography, icons, and licensed visuals** without ever cloning another site's brand, copy, or proprietary code. You can also query this directory programmatically via `node design-brain.mjs sources`.

---

## 1 · Landing Page & Layout Inspiration Galleries (Extract Principles Only)

| Source | Category | What to extract | What NEVER to take |
| --- | --- | --- | --- |
| [Land-book](https://land-book.com/) | Curated landing pages | Hero composition, whitespace rhythm, section pacing | Brand identity, screenshots, copy, or assets |
| [Lapa Ninja](https://www.lapa.ninja/) | Conversion landing pages | Offer framing, CTA placement, objection sections | Logos, testimonials, or full HTML/CSS clones |
| [One Page Love](https://onepagelove.com/) | Single-purpose pages | Compact one-page structure, anchor navigation | Upstream templates without verifying their license |
| [Godly](https://godly.website/) | Creative & editorial web | Bold typography scale, contrast bands, creative grids | Heavy WebGL/scroll-jacking that hurts mobile speed |
| [SaaS Landing Page](https://saaslandingpage.com/) | SaaS & dev tools | Product showcase framing, feature comparison, pricing clarity | Fake metrics, customer logos, or proprietary graphics |
| [Refero](https://refero.design/) / [Mobbin](https://mobbin.com/) | Real product & mobile UX | Mobile-first fold ordering, onboarding clarity, form states | Proprietary app screens or trademarked UI |
| [Awesome Landing Page (pinned)](https://github.com/nordicgiant2/awesome-landing-page/tree/d98ff2a3e26e99004baf3e035d970c4c4ac3f191) | Curated directory | Organizing references by visitor intent | Assuming a directory link grants a reuse license |

---

## 2 · UI Component & Accessibility Pattern Systems

| Source | Category | What to extract | What NEVER to take |
| --- | --- | --- | --- |
| [Cruip pattern transfer](CRUIP-REFERENCE.md) | Landing-page rhythm | First-screen hierarchy, dark/light contrast band, FAQ cadence | Upstream assets or unreviewed template code |
| [shadcn/ui](https://ui.shadcn.com/) & [Radix Primitives](https://www.radix-ui.com/primitives) | Accessible UI patterns | Accessible tabs, accordions, dialogs, clean neutral borders | Unnecessary JS bundles on a static single-page preview |
| [USWDS form guidance](https://designsystem.digital.gov/components/form/) | Accessible forms | Label order, helper text, inline error states | Government marks, names, or copy |
| [GOV.UK Design System](https://design-system.service.gov.uk/components/) | Action hierarchy | High-contrast buttons, focus states, clear prose | Agency branding or full page layouts |
| [W3C WCAG 2.2](https://www.w3.org/TR/WCAG22/) | Accessibility standard | Contrast (`>= 4.5:1`), reflow (`320px`), visible focus | Conformance claims without a real audit |
| [Core Web Vitals](https://web.dev/articles/vitals) | Performance targets | LCP/CLS budgets and lab-vs-field distinction | Invented scores or reporting lab as field INP |

---

## 3 · Typography & Arabic / RTL Font Pairings

| Source | Category | Recommended Pairings | Notes |
| --- | --- | --- | --- |
| [Google Fonts — Arabic](https://fonts.google.com/?subset=arabic) | Arabic / Bilingual | **Readex Pro** + **IBM Plex Sans Arabic** (editorial/tech); **Cairo** + **Tajawal** (bold/modern) | Use `line-height: 1.75` for Arabic body; avoid cramped tracking (`letter-spacing: 0`). |
| [Google Fonts — Latin](https://fonts.google.com/) | English / Latin | **Instrument Serif** + **Inter** (editorial); **Plus Jakarta Sans** + **JetBrains Mono** (SaaS); **Space Grotesk** + **Inter** (bento) | Load max 2 families and 2–3 weights (`400`, `600`, `700`) with `font-display: swap`. |
| [Fontshare](https://www.fontshare.com/) | Free editorial fonts | **Cabinet Grotesk**, **Satoshi**, **General Sans**, **Zodiak** | Free for personal & commercial use; verify license on download page. |

---

## 4 · Openly Licensed Photos, Illustrations & Icons

| Source | Category | What to take | What NEVER to take |
| --- | --- | --- | --- |
| [Openverse](https://openverse.org/) | CC0 / CC BY photos | Verified CC0, public-domain, or CC BY images (check original page) | Assuming a search filter equals a verified license |
| [Wikimedia Commons](https://commons.wikimedia.org/wiki/Commons:Licensing) | Public domain & CC media | Creator, exact license, and required attribution | Assuming "on Commons" clears trademark/personality rights |
| [Pexels](https://www.pexels.com/license/) / [Unsplash](https://unsplash.com/license) | High-res editorial photos | Real photography downloaded locally and optimized to PNG | Hotlinking remote URLs or images with identifiable trademarks/faces without care |
| [unDraw](https://undraw.co/license) | Open SVG illustrations | Customizable flat vector illustrations (supplemental only) | Using SVG alone when a real PNG photo is required |
| [Lucide](https://github.com/lucide-icons/lucide/blob/main/LICENSE) / [Phosphor](https://phosphoricons.com/) / [Tabler Icons](https://tabler.io/icons) | Open-source icons | Clean inline SVG icons (`18–24px`) with consistent stroke weight | Mixing 3 different icon styles on one page |

---

## 5 · Color, Contrast & Provenance Rules

- **Color tools:** [WebAIM Contrast Checker](https://webaim.org/resources/contrastchecker/), [Realtime Colors](https://www.realtimecolors.com/), and the built-in WCAG checker in `node design-brain.mjs`.
- **Asset record (required for every external file):** `file | source page | creator | license/version | attribution and placement | edits | date checked`.
- **License safety:** Never ship `NC` (non-commercial) assets for commercial pages, edited `ND` assets, or `SA` assets without meeting share-alike obligations.
- **Starter provenance:** Original `session-hero.svg` and `session-steps.svg` authored for this demo, plus synthetic copy; no imported assets, fonts, icons, logo, reviews, or customer data.

## بالعربي

استخدم هذه القائمة لتختار **مرجع تصميم واحد أو اثنين** وتستخرج منهما **مبدأً بصرياً محدداً** (مثل: توزيع أول شاشة، إيقاع المسافات، التباين بين الأقسام، أو تنسيق الخطوط العربية) بدون نسخ الكود أو العلامة التجارية. كل صورة أو أيقونة تُحفظ محلياً مع توثيق مصدرها ورخصتها. يمكنك استعراض المصادر مباشرة عبر: `node design-brain.mjs sources`.
