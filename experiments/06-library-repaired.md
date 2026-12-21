# Library checklist: the agent repairs a real failed draft | الإيجنت يصلح مسودة المكتبة

[Mobile screenshot](06-library-repaired-mobile.png) · [Desktop screenshot](06-library-repaired-desktop.png) · [Download the interactive local preview, inputs and receipts](06-library-repaired.zip). Extract the ZIP and open `index.html`. No server, account or form submission.

## Simulated user
> I want a one-page guide helping people choose one book from the library. The steps are to choose a genre, sample a page, and borrow the book. Use the blue style and the approved CC0 library photo. Let the button open the checklist.

The synthetic client had already approved the design and exact local photo. Without the separate host approval signal, the same command returned `NEEDS_APPROVAL` and wrote no preview. With approval, attempt 1 deliberately replayed the original public failed draft from experiment 05. The gate rejected the repeated genre item and missing sample/borrowing roles. An actual local CPU run of Qwen2.5-Coder 1.5B produced the subsequent text without manual HTML or copy edits. The adapter fed the rejection back. Attempt 2 omitted a required copy field; attempt 3 passed and built the attached preview automatically.

Chromium 158 ran at 320, 390, and 1280 px: the CTA was visible, keyboard focus reached the list and could toggle a box, and the local photo decoded. At 320 px the new checks found no internal title or button-label clipping and no checked-element overlap. The standalone tests also include intentional failures in Arabic RTL and English LTR. The check mark in the full-page screenshot is the end of the keyboard test, not a preselected default.

The approved content roles are now covered, but the small model still uses generic phrasing and sometimes puts a synonym pair within one item. This fixture does not prove arbitrary meaning or Arabic copy quality. The extra receipts show variants of the same simulated trial; no second website was deployed. Source photograph: Raysonho @ Open Grid Scheduler / Grid Engine, CC0, with attribution in the preview and the ZIP.

## بالعربي

الطلب المحاكى: «بدي صفحة تساعد الزائر يختار كتاب: يختار النوع، يقرأ عيّنة، وبعدين يستعير الكتاب. خلي التصميم أزرق واستخدم صورة المكتبة اللي وافقت عليها». الإيجنت ما طلب المعلومات مرة ثانية. قبل الموافقة المسجّلة ما بنى شي. بعدها رجّعنا المسودة القديمة نفسها كاختبار: الفحص رفض التكرار ونقص الخطوات. النموذج المحلي جرّب يصلّحها، وأول تصحيح نقص فيه حقل؛ بالمحاولة الثالثة اكتملت القائمة، وانبنت الصفحة تلقائيًا. ما حرّرنا النص ولا الـHTML بإيدنا. جرّب الزر عندك بعد تنزيل الملف وفك الضغط.
