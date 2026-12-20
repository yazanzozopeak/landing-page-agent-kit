# OpenCode field test · synthetic data only

- **Runtime:** OpenCode 2.6.6, local Qwen2.5-Coder 1.5B Instruct (Q4_K_M), running on cloud CPU without external inference. Two hosted free attempts returned quota errors and were not counted.
- **Unassisted interview:** FAIL. The model echoed questions in English and fabricated answers such as a trial and a testimonial. It also claimed a choice had been confirmed. Full multi-turn proposal and repair attempts also failed.
- **Focused interview retest:** PASS. Added a ready-to-use first-turn template and gave a focused retest; the model asked eight Arabic questions and stopped without answering them. This is not an unassisted end-to-end pass.
- **Focused proposal retest:** FAIL. It mixed phases, repeated itself, and ignored the requested palette details. Added a deterministic proposal builder that returns two styles and palettes only from supplied answers; no fabricated proof.
- **Focused CTA repair:** PASS. The model supplied an anchor pointing to the existing `#plan` and used the approved Arabic label. On a separate fixture, the static tests failed before the repair and passed after it. No live submissions and no real deployment.
- **Static checks:** starter 14/14; input gate 8/8. **Chromium 158:** four scenarios (320, 390, 1280 LTR plus 390 RTL layout with English demo copy). No horizontal overflow, 48 CSS px primary action, visible focus, Enter reached the correct target, no page errors or HTTP requests.
- **NOT RUN:** Arabic localization review on the full starter, screen-reader verification, Lighthouse or field performance, and a real lead flow (there is no form). Do not label the pack as a fully autonomous production website builder.
- **Neon:** recommended strict write-stage separation and proposals grounded solely in user-confirmed answers. The host still needs to enforce tool permissions; the optional gate is not a sandbox.

## Follow-up: English, images and discoverability
- **Focused English interview:** local OpenCode/Qwen returned the eight English questions verbatim and stopped. Arabic remains available. The CLI now provides both questionnaires deterministically instead of relying on the model.
- **Proposal guard:** the checked English proposal uses the exact CTA and user-provided colors; the validator rejects malformed/repeated prose, extra unsupported fields, and altered destinations. This doesn't certify unrestricted agent behavior.
- **SEO/AEO/GEO:** source checks 10/10 on the protected preview. Synthetic regressions: missing image, empty answer, and trying to release a noindex preview failed as intended; a preconfigured synthetic release file passed source checks only.
- **Images:** two original SVGs decoded at all four Chromium widths/direction scenarios, with supplied alt and dimensions; no horizontal overflow or outbound HTTP requests. Links, focus and local CTA still work. No real indexing, AI-citation, ranking, production lead, or accessibility-conformance result is claimed.
- **Focused English proposal serialization:** actual local Qwen output parsed as JSON and exactly matched both supplied deterministic options, including hex values, CTA label, and same-page target. This tested faithful serialization of a known structure, not free-form design quality.
