# Agent photo workflow | الصور الفوتوغرافية

This is the **agent's** job. Ask the user about creative choices and permission; do the sourcing, generation, preparation, integration and QA yourself. Do not ask them to convert or upload a file when you already have an authorized way to produce it.

## ASK → PROPOSE

1. Ask one concrete question in the user's language: **“What should the main photo show, and do you prefer an openly licensed real photo or a photorealistic generated image? Any subjects, products, or imagery to avoid?”** Only ask for missing details. Ask about placement or framing if it changes the decision. Don't imply a generated picture is photographic evidence.
2. Include the image route, suggested subject, slot and rough dimensions in each option. Preserve the user's accepted choice. Do not download unverified assets, generate images, or edit the project in the read-only interview/proposal stage. If the user delegates the choice, record the route you choose.
3. Before accepting a source, confirm rights that cover intended reuse and editing. Check the **individual file's** license, not only the search engine or gallery. Look for a permitted creator, source URL and attribution requirements. For generation, use the approved tool and permitted inputs; record its usage terms, generator and a short approved prompt summary. Do not pay for credits or share private reference images without authorization.

## BUILD → VERIFY

4. **The agent executes:** obtain the approved photo or generate the selected image, inspect it, crop to the slot without stretching or upscaling, fit the intended width, strip incidental metadata, and export an optimized, local **PNG**. Produce a smaller width when needed and declare responsive sources accurately. Compare byte size to the agreed asset budget; if too large, reduce dimensions or choose a simpler image before removing meaningful detail. Don't just rename a JPEG with a .png suffix. For example, an available ImageMagick CLI can prepare a locally obtained image with `magick input.jpg -auto-orient -resize '768x768>' -strip -define png:compression-level=9 hero.png`. This only resizes; crop deliberately when the slot requires it.
5. Integrate at least one such photo as a local HTML `<img>` with meaningful alt text, actual width/height, and required visible credits. An SVG can support the design, but never count as this photo. First-view images should load eagerly. For generated imagery, label it appropriately if visitors might mistake it for a real product, person, place, or evidence.
6. Run `node check-photo.mjs path/to/page.html path/to/photo-sources.json`, then run the existing discovery checks. In a real browser confirm the PNG decodes, expected crop and mobile layout, no missing files or unsolicited network calls, and that alt text and required credits remain clear. Capture the preview and report test results. A manifest and header check are not proof of the image's rights, visual quality, or browser decoding. If permissions, credits, or tools are missing, state the blocker; don't report an SVG, remote placeholder, or unverified image as done.

Copy [photo-sources.example.json](photo-sources.example.json); its `example.org` values are placeholders. Record each used PNG variant separately if it is a separate file. The execution gate checks at least one recorded primary `<img>` file, not every `srcset` candidate; verify those in the browser. See [design sources](DESIGN-SOURCES.md) for discovery providers.

## بالعربي

الإيجنت بيسأل المستخدم: **شو بدك الصورة تفرجي؟ منستخدم صورة حقيقية برخصة مفتوحة، أو منولّد صورة واقعية؟ وفي شي لازم نتجنّبه؟** بعد الاختيار، الإيجنت هو اللي بيتحقق من رخصة الصورة أو بيولّدها، وبيقصّها وبيضبط مقاسها وبيحوّلها فعلياً لـPNG محلي. بعدين بيضيفها للصفحة مع وصف بديل وحقوق الصورة، وبيفتح المعاينة على الموبايل والديسكتوب وبيفحصها. الـSVG لحاله ما بيكفي. إذا المصدر أو الأداة مو متاحة، بيحكي شو الناقص بدل ما يسلّم صورة وهمية.
