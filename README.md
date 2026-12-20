# Landing Page Agent Kit

[العربية](#العربية)

A practical, agent-readable workflow for one landing page, one audience, and one action. Not a branding kit or deployment tool.

1. Give your coding agent [AGENTS.md](AGENTS.md) and [SKILL.md](SKILL.md).
2. It should interview you before building and recommend one of two visual options.
3. Inspect [starter.html](starter.html) in a browser, read [design and media sources](DESIGN-SOURCES.md), and use [the evidence checklist](EVIDENCE.md).
4. Run `node qa.mjs`. These are static checks, not proof that browser, print, keyboard, or accessibility tests passed.

Starter uses a local anchor, no analytics, no login, and no lead form. Do not deploy without an explicit release decision.

## العربية

ريبو خاص بمهمة واحدة: خلي الإيجنت يسألك عن العرض والجمهور، اللون والستايل، نص الزر ووجهته، وموبايل/عربي/اختبارات التسليم **قبل** ما يبني الصفحة. بعد جوابك بيعطيك اتجاهين وبيوصي بواحد، وبعد موافقتك بينفّذ ويصلّح الأخطاء ويرجع يفحص.

- [تعليمات الإيجنت](AGENTS.md) و[خطوات المهارة](SKILL.md)
- [مراجع التصميم والصور المرخّصة](DESIGN-SOURCES.md)
- [مثال الصفحة](starter.html): نزّله وافتحه محلياً؛ ما في تسجيل أو إرسال بيانات.
- [سجل فحوص التسليم](EVIDENCE.md): ينفصل المنفّذ عن الفحص اللي ما انعمل.

## Guided QA for weaker models

Run `node intake-gate.mjs propose intake.example.json` for two input-backed design directions. Run `node --test intake-gate.test.mjs` for the validator tests. The `build` mode refuses incomplete records and unapproved design choices; the host, not the model, controls whether write tools are enabled. The example is intentionally unapproved. [Field test](FIELD-TEST.md) records what the local model actually did.

## SEO, AEO and GEO

Read [the discoverability and image checks](DISCOVERABILITY.md). The starter is an English preview with two local illustrations. For an Arabic build, set language and direction properly and rewrite copy and alt text in Arabic; do not just flip layout. Run `node check-discoverability.mjs starter.html preview` before handoff. For a model-independent interview, run `node intake-gate.mjs ask en` (or `ask ar`).

Use [the English sample intake](intake.en.example.json) or [the Arabic sample intake](intake.example.json) to see the required answers. Both are synthetic and intentionally unapproved.

See [how the starter adapts three Cruip principles without copying code or media](CRUIP-REFERENCE.md).
