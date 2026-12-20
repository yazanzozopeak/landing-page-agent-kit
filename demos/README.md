# Live-in-your-browser examples | تجارب تعمل محلياً

Two original interactive checklist demos inspired by Neon. No build step, accounts, or external requests. Download the repository ZIP, keep each HTML and its matching SVG together, and open the HTML locally. These are local previews, not deployed sites.

| Demo | Open locally | Copyable brief | Screenshots |
| --- | --- | --- | --- |
| Dark Sky Field Sheet (EN/LTR) | [HTML](dark-sky.html) | [JSON](dark-sky.intake.json) | [Mobile](dark-sky-mobile.jpg) · [Desktop](dark-sky-desktop.jpg) |
| معاينة الشقة (AR/RTL) | [HTML](apartment-ar.html) | [JSON](apartment-ar.intake.json) | [موبايل](apartment-ar-mobile.jpg) · [ديسكتوب](apartment-ar-desktop.jpg) |

Run from the repository root:

```sh
node intake-gate.mjs propose demos/dark-sky.intake.json
node intake-gate.mjs propose demos/apartment-ar.intake.json
node check-discoverability.mjs demos/dark-sky.html preview
node check-discoverability.mjs demos/apartment-ar.html preview
```

The brief describes two layouts, with A reflected by the example. For your own build, update the offer, CTA, assets and approval rather than carrying over the sample’s fields. The shipped JSON does not authorize builds. Both SVGs are original and bundled locally; the screenshots are actual Chromium captures.

[Browser results](browser-results.json): both pages tested at 320 × 640, 390 × 844, and 1280 × 900. Verify the first CTA with Tab and Enter, toggle a row with Space, check the live count, and reload to reset. The Arabic checklist starts from the right. No device, screen-reader, field-speed or search-index result is claimed.

**بالعربي:** نزّل ملفات الريبو وافتح صفحة HTML جنب صورة SVG تبعها. انسخ JSON وعدّل بيانات العرض والزر والألوان والترتيب. جرّب الزر بالكيبورد وعلّم على عنصر، وبعد التحديث شوف كيف بيرجع العدّاد للصفر.
