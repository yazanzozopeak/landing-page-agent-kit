# Landing Page Agent Kit

[Agent self-repair and one-message intake](AGENT-RETRY.md): optional local model adapter, checklist coverage, and approval-safe retries.


[العربية](README.ar.md)

Build **one landing page for one audience and one action**. This kit gives a coding agent an interview, a design atlas, an original static starter, and checks to run before handoff. It does not build a brand, deploy a website, or collect leads.

## Quick start

1. Give the agent [AGENTS.md](AGENTS.md) and [SKILL.md](SKILL.md). State the offer, target audience, and desired action; the agent asks only for missing details.
2. Ask for two layouts from the [design atlas](DESIGN-PATTERNS.md), then approve one. Agree on the exact button label and destination before building.
3. Open [starter.html](starter.html) locally as a reference. Keep the two bundled SVGs beside it. The demo is English, runs without dependencies, and sends nothing.
4. Test the actual output in a browser, including keyboard and the supported languages. Use [the handoff checklist](EVIDENCE.md) to distinguish pass, fail, and not run.

## Local checks

Agents can [build and test the approved preview in one run](ONE-RUN.md), with mandatory actual Chromium checks.

For a small model, try [the bounded preview workflow](SAFE-PREVIEW.md): editable copy and a real photo without allowing the model to replace layout, language, or the approved CTA.

With Node.js 20 or later, from the repository root:

```sh
node intake-gate.mjs ask en
node intake-gate.mjs propose intake.en.example.json
node --test intake-gate.test.mjs
node qa.mjs
node check-discoverability.mjs starter.html preview
```

Use `ask ar` for the Arabic interview and [intake.example.json](intake.example.json) for its sample answers. The samples deliberately do not approve building. The gate checks required fields, reportable design choices, CTA contrast, and exact proposal values, not permission: a human or host independently confirms and controls writes. The checks do not replace a browser, an accessibility audit, or a live indexing check. See [field-test boundaries](FIELD-TEST.md).

## Design, images and discovery

For new pages, the agent [asks about, produces and integrates a local PNG photo](PHOTO-WORKFLOW.md). Bundled SVG demos are layout examples, not proof of completing the photo workflow.

- [Design atlas](DESIGN-PATTERNS.md): product preview, resource download, service booking, or registration, with two section orders each.
- [Reference notes](CRUIP-REFERENCE.md) and [image sourcing](DESIGN-SOURCES.md): borrow layout principles, verify each external asset’s rights, and keep the image relevant and available locally.
- [SEO, AEO and GEO](DISCOVERABILITY.md): answer the visitor’s main question in visible HTML, use honest evidence and metadata, and keep preview and release separate. No ranking or citation is promised.

## Try the examples

[Browse the interactive demos, copy the JSON briefs, and see the actual Chromium screenshots](demos/README.md). The examples are local previews, one English LTR and one Arabic RTL.

[Public experiment log and reproducible previews](experiments/README.md): see the original failed output, the guarded versions, and the newest one-command trials.

## Related ZoZoPeak projects | مشاريع ZoZoPeak المرتبطة

- [Agent Skills Lab — evidence and QA skills](https://github.com/yazanzozopeak/agent-skills-lab)
- [Button Evolution — button and website design gallery](https://github.com/yazanzozopeak/button-evolution)
- [Public project directory | دليل جميع المشاريع العامة](https://github.com/yazanzozopeak/zozopeak-tools-showcase/blob/main/PROJECTS.md)

