# Landing page skill experiments | سجل تجارب السكل

These are public **test artifacts**, not live sites. For a working preview, download its ZIP, extract it, then open `index.html`. Keep the PNG next to it. The briefs used simulated user answers and approval; none changes a production site.

| Experiment | Result and scope | Evidence |
| --- | --- | --- |
| 01 · Apartment, unrestricted Qwen2.5-Coder 1.5B | **Failed**. PNG rendered, but the Arabic interview, RTL layout and local CTA destination did not pass. Original incomplete output kept as evidence. | [Mobile](01-apartment-before.png) · [ZIP](01-apartment-baseline.zip) |
| 02 · Apartment, guarded Qwen3-4B | **Passed browser checks at three widths** after using a fixed RTL template and bounded copy. The model alone still did not reliably interview/propose. | [Mobile](02-apartment-after.png) · [ZIP with measurements](02-apartment-guarded.zip) |
| 03 · Coffee tasting, first agent trial | **Passed browser checks at three widths**, but duplicated style proposals/check requests needed fallback and a checkpoint dispatch. The checklist heading still repeated the title. | [Mobile](03-coffee-first.png) · [ZIP with measurements](03-coffee-agent-trial.zip) |
| 04 · Coffee tasting, one-command run | **Passed** from synthetic approval through image, page, and mandatory tests without an intermediate manual step. Same design, distinct checklist heading. | [Mobile](04-coffee-one-run.png) · [ZIP with report](04-coffee-one-run.zip) |
| 05 · Library book-picking checklist, fresh one-command run | **Browser pass; editorial review needed.** The first copy attempt was blocked (oversized/misdirected alt). A bounded second run passed with a different brief, blue palette and photo; the raw list repeats the genre idea and omits a final borrowing step. The fixed interview and proposal commands ran first. The local model supplied bounded copy; the executor downloaded and prepared the approved PNG, rendered the page and ran all required checks. | [Mobile](05-library-mobile.png) · [Desktop](05-library-desktop.png) · [ZIP with report and brief](05-library-one-run.zip) |

For the one-command experiments, Chromium tested 320×640, 390×844 and 1280×900. The CTA met the 44 CSS px design minimum (48 at 390 and 1280), was visible in the first screen, visibly focusable, and Enter moved focus to the real list. Space toggled a checkbox. The pages had no horizontal overflow or automatic external requests in these tests. This is not a claim of search ranking, screen-reader compliance, deployment, or unrestricted model autonomy.

Earlier experiments with SVG artwork are still in the [demos folder](../demos/README.md). Earlier small-model failures, prompt limits and functional evidence are documented in the [field-test log](../FIELD-TEST.md). [Run the current workflow](../ONE-RUN.md).

**Photo credits:** Apartment: [SmashingIt99](https://commons.wikimedia.org/wiki/File:Empty_apartment_in_Berlin_with_fitted_kitchen_and_chair.jpg). Coffee: [Toni Cuenca](https://commons.wikimedia.org/wiki/File:Coffee_cup_on_coffee_beans.jpg). Library: [Raysonho @ Open Grid Scheduler / Grid Engine](https://commons.wikimedia.org/wiki/File:LibraryReadingRoom4.jpg). The photos are CC0 and were cropped/resized and exported as PNG. Individual source records accompany their previews.

## بالعربي

هون سجلّ التجارب الفعلية، الناجحة والفاشلة. أول تجربة للشقّة طلّعت الصورة بس الزر واتجاه العربي ما اشتغلوا. النسخة المضبوطة نجحت بالقالب. أول تجربة للقهوة احتاجت مسار احتياطي. بالإصدار الجديد، القهوة والمكتبة كملوا بعد موافقة تجريبية واحدة: الإيجنت جهّز المدخلات، والأمر نفسه حضّر الصورة وبنى المعاينة وفحصها وطلّع اللقطات. بتجربة المكتبة ما ساوينا تنقيح للنص بعد التشغيل: الفحوص نجحت، بس القائمة كرّرت فكرة النوع وما ختمت بخطوة الاستعارة. الروابط فوق للتحميل والتجربة محليًا؛ ما في مواقع منشورة.

## 06 · Library self-repair | تصحيح تجربة المكتبة

[View the before/after explanation, mobile and desktop screenshots, and runnable preview](06-library-repaired.md) · [الشرح العربي ونتيجة تجربة المستخدم](06-library-repaired.md#بالعربي).

## 07 · Windowsill basil RTL | ريحان الشباك

[See the actual Arabic trial, screenshots, failure case and runnable preview](07-basil-rtl.md).
