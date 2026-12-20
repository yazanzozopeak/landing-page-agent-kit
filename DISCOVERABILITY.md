# Discovery checks for a single landing page

## SEO: help the right page be found
- Agree on one visitor intent, market and language. Write one descriptive title, a distinct factual description, and one visible H1. Use crawlable links with meaningful labels, not fabricated locations or keyword lists.
- Render the offer, answer and proof in the initial HTML. Use the requested html lang/dir. Add deliberate links to a real supporting page only if it helps; if both translated versions are actually live, verify reciprocal hreflang and self-canonical on each after approval.
- Draft/preview: keep `noindex` and do not publish or add to a sitemap. A confidential preview still requires real access control; noindex is not privacy. Live only after approval: confirm HTTPS status 200, effective robots directives (HTTP and HTML), authorized absolute self-canonical, suitable link/sitemap and release page allowability. Do not submit indexing or edit robots from this skill alone. For share cards, provide title, description and a real absolute social-image URL only when verified.
- Use real local image assets in the markup, width and height, appropriate alt, factual surrounding caption/context and an original or properly licensed source. Use modern compressed formats for photos and reserve image space to avoid shifts. For an above-fold LCP image, avoid lazy loading and test priority rather than claiming speed.

## AEO: answer the visitor’s first question
- Put the direct answer in the first lines, near an explicit descriptive heading. Say who the tool is for, what it does, and the practical constraint.
- Use concise steps, actual units and factual limits. Only add a question section if visitors actually need it. A visible FAQ is not a promise of a rich result.
- If schema is justified, match it to the visible facts and an eligible type and validate its syntax and meaning. No fake ratings, reviews, entities or pricing. No special AI schema.

## GEO: make the page easy to cite accurately
- Give evidence-backed claims, links to authoritative sources or genuine first-hand examples, and dates where they matter. Separate observed facts, synthetic demos and opinions.
- Make important definitions, caveats and source scope explicit. Do not add hidden prompts, requests for bots to cite you, auto-generated doorway pages, invented metrics or keyword dumps.
- Technical eligibility and a useful page do not guarantee an AI citation. Measure actual search visibility or citations only after release and only with authorized reporting access. Log the platform, query, date, answer source and limitations; do not turn an unindexed preview into a passing result.

## Checks and first-party references
- `node check-discoverability.mjs starter.html preview` runs a source-level fixture check; it is not a crawler, browser, accessibility audit or SEO scoring tool.
- `node check-discoverability.mjs index.html release https://example.com/approved-page` checks the file against a provided canonical URL. Run live HTTP/header/crawl checks separately after authorized deployment.
- [Google Search: SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)
- [Google Search: image SEO](https://developers.google.com/search/docs/appearance/google-images)
- [Google Search: generative AI optimization guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)
- [Bing Webmaster Guidelines](https://www.bing.com/webmasters/help/webmaster-guidelines-30fba23a)
- [Bing Webmaster Tools: AI Performance](https://www.bing.com/webmasters/help/ai-performance-9f8e7d6c)
