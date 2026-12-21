# One-run preview after approval | تشغيل تلقائي بعد الموافقة

For jobs with an approved structured brief and a model adapter, see [agent self-repair](AGENT-RETRY.md). It checks copy coverage and retries upstream of this command.


The agent asks, proposes, and waits for one explicit human selection. Once the inputs and source are approved, the agent runs **one command** and does not stop between the photo, preview, and tests:

```sh
node run-preview.mjs approved-job.json new-preview-folder
```

The command creates the local image, renders the existing checklist layout unchanged, and always runs action, photo, discovery, and actual Chromium checks at 320, 390 and 1280 px. The model cannot pick a subset of checks. It creates the output folder only on success, with two screenshots and `report.json`. If something fails it exits nonzero with `PREVIEW_BLOCKED`; inspect the failing field or step and retry reversible fixes without asking the user to do the technical work. A different asset, higher permissions, payment or publication are outside this command.

## Inputs

Copy [approved-job.example.json](approved-job.example.json) to start from a data example. It deliberately has no selected design and no approval; use real choices for a real preview, not the sample values.

- `intake` is the full schema used by [intake-gate.mjs](intake-gate.mjs). Collect facts; use `ask en|ar` when needed. Generate known-safe options with `propose` from complete, user-backed inputs instead of asking a weak model to invent two variants. A human chooses one; record that choice and confirmation outside model-controlled data. A JSON flag is **not** authentication or permission.
- `title`, `theme` and `copy` match [SAFE-PREVIEW.md](SAFE-PREVIEW.md). This command targets the bounded checklist preview only. Theme `sage` uses `#F5F1E5 / #205842 / #FFFFFF`; `ink` uses `#F4F6FB / #264877 / #FFFFFF`. The three entries are surface / accent / button text respectively, and must match the accepted palette. The checklist heading must not repeat the main title.
- `asset` has `kind` (`licensed-photo` or `ai-generated`), `credit`, `sourceUrl`, `license`, `licenseUrl`, `checkedOn` (ISO date), `width` (640 or 768) and `height` (400 or 480). Include either an approved direct Wikimedia HTTPS `downloadUrl` or an approved JPEG/PNG `localFile` relative to the job directory. Check reuse and editing rights on the individual source before running. For `ai-generated`, the agent first generates the image with its authorized tool, then passes the local export plus `generator`, `promptSummary` and `usageTermsUrl`. The command does not invent a photo or generate one on its own.
- [PHOTO-WORKFLOW.md](PHOTO-WORKFLOW.md) explains authorization, attribution, and what PNG/header checks cannot prove.

## Runtime and final status

Install Node.js 20+, ImageMagick, and Playwright with local Chromium in the agent environment. The default ImageMagick command is `magick`; for an existing ImageMagick 6 install set `IMAGE_MAGICK_EXE=convert`. For browsers, either install `playwright` and its Chromium, or use `playwright-core` with an installed Chromium path in `CHROMIUM_EXECUTABLE`. An existing `playwright-core` + `@sparticuz/chromium` runtime is also supported. Do not replace a missing browser with a static pass.

`PREVIEW_READY` means only a tested local page. Manual visual quality review, a screen reader, live indexing and deployment are outside this command. Do not upload or overwrite a real site.

## بالعربي

المستخدم بيختار تصميم مرة. بعد الموافقة، الإيجنت يضبط بيانات المشروع ومصدر الصورة ويشغّل الأمر. الأمر بيحضّر PNG، وبيبني المعاينة، وبيفحص الزر والصورة والكيبورد على ٣ مقاسات، وبيطلع لقطات وتقرير من دون وقفة إضافية. إذا فشل شي ما بيسلّم نسخة على إنها جاهزة، وإذا في قرار جديد أو تكلفة بيرجع للمستخدم.
