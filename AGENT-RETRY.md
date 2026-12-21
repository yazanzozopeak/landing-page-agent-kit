# Agent self-repair for checklist previews | تصحيح الإيجنت للمعاينة

The regular interview remains the default. If a user gives complete instructions in one message, don't ask them to repeat known information. Convert the brief into structured intake and prepare two proposals. The agent can proceed directly only with host-recorded approval of the exact asset and, separately, an explicit choice or permission to choose. With delegated design and no choice, this bounded runner selects supported direction A. It never swaps an explicit A/B selection. It does not upload a site.

## One local command after authorization

```sh
node agent-preview.mjs job.json new-preview-folder --model ./trusted-adapter.mjs --approved-ref recorded-decision
# If permission to pick the design was also explicit, add:
# --delegate-design yes
```

The operator/host supplies `--approved-ref` only after verifying an approval for this job's exact scope. It is a trace reference, not authentication or something an agent should invent. The job also needs approval recorded in its intake, an A/B choice (or explicit design delegation), and the approved photo record. If those are absent, the command returns `NEEDS_APPROVAL` with proposals and makes no preview. If intake data is still missing, collect only the missing essentials.

Start with [approved-job.example.json](approved-job.example.json). Add `copyRules`: exactly three ordered roles, each with an ID and at least two distinct phrases in the page language. Use concrete action phrases, never a generic noun such as “book.” The host prepares those rules from the approved brief; the generator cannot edit them:

```json
[
  {"id":"choose","anyOf":["choose a genre","pick a category"]},
  {"id":"sample","anyOf":["read the first page","sample a chapter"]},
  {"id":"borrow","anyOf":["borrow the book","check it out"]}
]
```

A trusted local ESM adapter exports `async function generate(request)` and returns an object with only `eyebrow`, `lead`, `alt`, `sectionTitle`, and `items`. The request includes the selected language, offer, audience, goal, title, photo description, rules, and prior errors. Never run generated shell, markup, or file paths. The same bounded preview pipeline runs when copy passes. The runner tries at most three times and writes no output on `COPY_BLOCKED`. Keep the JSON receipt from stdout if you need a record of retries. An authored alternative layout or a different image still needs its own checks; this is a single checklist template, not a generic site generator.

Phrase coverage and token overlap reject some omissions and duplicate paraphrases. They don't prove correctness, natural language quality, translations, or general semantic equivalence. `PREVIEW_READY` still means a local tested preview, not publication or an editorial verdict. Existing `run-preview.mjs` jobs without `copyRules` are supported and report `NOT_REQUESTED` for coverage.

## بالعربي

إذا رسالة المستخدم فيها البريف كامل، الإيجنت ما بيرجع يسأل نفس الأسئلة. بيتأكد من موافقة المستخدم على الصورة بالذات ومن اختيار التصميم أو تفويضه. بعدها الإيجنت بيولّد النص وبيفحص إن كل بند عم يعمل وظيفة مختلفة. مثلاً: «اختر النوع»، «اقرأ الصفحة الأولى»، «استعر الكتاب». إذا تكرّرت فكرة أو سقطت خطوة، بيحاول يصلّحها بنفسه لحد ٣ محاولات، وإلّا ما بيسلّم معاينة ناقصة كأنها جاهزة. لما يمر النص، الإيجنت بيطلع الصفحة واللقطات وتقرير المتصفح. الفحص مو بديل عن مراجعة المعنى، وما بينشر شي.
