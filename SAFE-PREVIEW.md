# Bounded local preview | معاينة بقالب ثابت

The image validator answers one question: “Is the photo declared correctly?” A first-pass local model test passed that check while omitting RTL and the CTA destination. Do not ship based on one static check. For a checklist-style, anchor-only preview, use `render-preview.mjs` to make geometry and the approved action predictable. Other page types should keep their own templates and run the same action checks where applicable.

1. Ask and propose before writing. If the model cannot reliably ask about the photo, render the question with `node intake-gate.mjs ask ar` or `ask en`. Wait for real approval; the JSON field alone does not grant permission.
2. The agent prepares the photo and records its origin following [PHOTO-WORKFLOW.md](PHOTO-WORKFLOW.md). The human/host pins the approved language, CTA and theme (`sage` or `ink`), and the path, dimensions and credit of that photo. Do not let the model change those values to satisfy a check.
3. The agent writes only `eyebrow`, `lead`, `alt`, `sectionTitle`, and three distinct checklist `items`. The renderer escapes those strings and creates the HTML, one real first-screen CTA before the photo, and a matching target. A physical browser still decides whether it works.

```sh
node render-preview.mjs approved-brief.json copy.json preview.html
node check-action.mjs preview.html approved-brief.json
node check-photo.mjs preview.html photo-sources.json
node check-discoverability.mjs preview.html preview
node --test preview-contract.test.mjs
```

`approved-brief.json` needs `userApprovedPreview`, `language`, `title`, `ctaLabel`, `ctaHref` (one local fragment), `theme`, and a `photo` object with `file`, `width`, `height`, `credit`, `creditUrl`, `license`, and `licenseUrl`. The renderer refuses to overwrite an existing output file. This is not a parser for arbitrary HTML, approval system, sanitizer for custom markup, or a general backend.

## Browser sign-off

At 320/390 mobile widths and a desktop width, confirm the CTA is above the fold (or record when approved long copy prevents it) and at least 44 CSS pixels tall. Tab to it, check visible focus, press Enter, and verify that the target exists and actually receives focus or scrolls into view. A URL hash alone is insufficient. The static check rejects a target in inactive template content or on/inside an element marked hidden or inert. It cannot detect CSS or JavaScript hiding a valid target; verify that in the browser. Decode the local image, inspect the crop and attribution, confirm direction and no horizontal overflow, and test keyboard navigation beyond the CTA. Separate actual observations from tests you could not run.

## بالعربي

إذا المودل ما بيعرف يسأل عن الصورة، خلّي أمر الأسئلة الثابت يسأل أولاً. بعد الموافقة، الإيجنت بيحضّر الـPNG وبيكتب النص، والقالب بيثبّت اتجاه العربي والزر ووجهته. افحص الصورة والزر كل واحد لحاله، وافتح الصفحة فعلياً بالمتصفح: لازم Enter يوصل لقسم موجود، مو بس يغيّر الرابط.
