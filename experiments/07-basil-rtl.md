# ريحان الشباك: تجربة عربية جديدة | Windowsill basil RTL trial

[لقطة الموبايل](07-basil-rtl-mobile.png) · [لقطة الكمبيوتر](07-basil-rtl-desktop.png) · [لقطة المحاولة التي نجحت تقنيًا وفشلت لغويًا](07-basil-free-copy-mobile.png) · [نزّل الصفحة وملفات التجربة](07-basil-rtl.zip). فك الضغط وافتح `index.html` لتجرّب القائمة. ما في نشر موقع أو تسجيل أو بيانات.

**طلب المستخدم المحاكى:** صفحة عربية لمبتدئ عنده شباك مضيء، بثلاث خطوات: تجهيز أصيص بتصريف، اختيار الضوء، وفحص التربة قبل الري. فوّض الإيجنت يختار التصميم الأول، ووافق على الصورة المحدّدة. بدون إشارة الموافقة من المشغّل أعادت الأداة `NEEDS_APPROVAL` وما كتبت معاينة.

| التجربة | النتيجة |
| --- | --- |
| Qwen2.5-Coder 1.5B المحلي يكتب النص من الصفر بتعليمات عربية | ٣ محاولات مرفوضة: غابت عبارات التصريف والضوء الصحيحة من موضعها. |
| نفس النموذج، تعليمات إنكليزية لخروج عربي | اجتازت بوابات الكود، لكن النص غير صالح للتسليم: خلط بين الريحان و«النبض». هذا مثال مباشر على أن فحص العبارات لا يثبت المعنى. |
| نفس النموذج يختار بين صيغ عربية مُراجَعة مسبقًا | اختار B/A/B. السكل أخذ اختياراته، جلب الصورة، وحوّلها إلى PNG وبنى الصفحة. ما عدّلنا HTML بعد التشغيل. هذا اختبار اختيار وتنفيذ آلي، وليس تأليفًا عربيًا مستقلًا. |

النسخة القابلة للتجربة نجحت على Chromium بعروض ٣٢٠ و٣٩٠ و١٢٨٠ بكسل: اتجاه RTL، لا قص للعنوان أو نص الزر عند ٣٢٠، والتنقّل بالكيبورد شغّل الزر ووصل للقائمة وغيّر أول مربع. علامة الصح باللقطة ظهرت من اختبار الكيبورد؛ ليست مفعلة عند فتح الصفحة لأول مرة.

الصورة: [Jon Eben Field](https://commons.wikimedia.org/wiki/File:Pot_of_basil_sprouts_(Ocimum_basilicum)_-_20050422.jpg)، [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/)، قُصّت من الوسط وحُوّلت إلى PNG بحجم ٦٤٠×٤٠٠.

## English

The one-message synthetic brief delegated the supported design and approved one exact photo. Without host approval there was no preview. Free Arabic generation failed content review, even when technical checks passed. The same CPU-only model selected reviewed Arabic variants for the deliverable; the kit handled the photo and rendered/tested the page on three Chromium widths. The ZIP includes the approved brief, original failure responses, model choices, and browser report.
