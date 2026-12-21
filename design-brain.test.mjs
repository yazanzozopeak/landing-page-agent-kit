import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import {
  ARCHETYPES,
  DESIGN_SOURCES,
  auditCopy,
  contrastRatio,
  recommendDirections,
} from './design-brain.mjs';
import { validateIntake } from './intake-gate.mjs';

const root = dirname(fileURLToPath(import.meta.url));

test('every visual archetype passes strict WCAG button (>=4.5) and body text (>=7.0) contrast', () => {
  assert.ok(ARCHETYPES.length >= 8);
  for (const a of ARCHETYPES) {
    const btn = contrastRatio(a.palette.accent, a.palette.buttonText);
    const txt = contrastRatio(a.palette.surface, a.palette.ink);
    assert.ok(btn >= 4.5, `${a.id} button contrast ${btn} < 4.5`);
    assert.ok(txt >= 7.0, `${a.id} text contrast ${txt} < 7.0`);
  }
});

test('recommendDirections produces two distinct options compatible with intake-gate.mjs', () => {
  for (const [goal, mood, lang] of [
    ['product', 'dark', 'en'],
    ['download', 'arabic', 'ar'],
    ['service', 'warm', 'ar'],
    ['registration', 'bold', 'en'],
  ]) {
    const rec = recommendDirections({ goal, mood, lang });
    assert.equal(rec.directions.length, 2);
    const [A, B] = rec.directions;
    assert.notEqual(A.archetypeId, B.archetypeId);
    assert.notEqual(A.style, B.style);
    assert.notDeepEqual(A.mobileOrder, B.mobileOrder);
    assert.ok(A.contrast.buttonRatio >= 4.5);
    assert.ok(B.contrast.buttonRatio >= 4.5);
    assert.ok(rec.suggestedSources.length >= 4);

    // Plug directly into intake-gate.mjs validateIntake
    const intake = {
      offer: 'Local invoice checklist',
      audience: 'Freelance designers',
      trafficSource: 'Organic search',
      language: lang,
      direction: lang === 'ar' ? 'rtl' : 'ltr',
      goal,
      ctaLabel: lang === 'ar' ? 'نزّل القائمة الآن' : 'Download the checklist',
      ctaHref: '#checklist',
      assetPlan: 'Local optimized PNG preview',
      styleA: A.style,
      styleB: B.style,
      paletteA: A.palette,
      paletteB: B.palette,
      buttonTreatmentA: A.buttonTreatment,
      buttonTreatmentB: B.buttonTreatment,
      mobileOrderA: A.mobileOrder,
      mobileOrderB: B.mobileOrder,
      tests: ['320px mobile overflow', 'keyboard focus'],
    };
    assert.deepEqual(validateIntake(intake, 'propose'), []);
  }
});

test('auditCopy catches English and Arabic AI slop and passes concrete conversion copy', () => {
  const enSlop = auditCopy('Unlock your potential with our game-changing tool. Click here to Submit.');
  assert.ok(enSlop.some((f) => f.id === 'ai-hype-en'));
  assert.ok(enSlop.some((f) => f.id === 'vague-cta'));

  const arSlop = auditCopy('ارتقِ بتجربتك إلى المستوى التالي مع الحل السحري. اضغط هنا.');
  assert.ok(arSlop.some((f) => f.id === 'ai-hype-ar'));

  const clean = auditCopy('Compare two Search Console CSV exports locally in 5 seconds. Download the Python tool.');
  assert.deepEqual(clean, []);
});

test('CLI commands list, recommend, and sources return valid output', () => {
  const listOut = execFileSync(process.execPath, [join(root, 'design-brain.mjs'), 'list'], { encoding: 'utf8' });
  assert.match(listOut, /editorial-swiss/);
  assert.match(listOut, /arabic-majlis/);

  const recOut = JSON.parse(
    execFileSync(process.execPath, [join(root, 'design-brain.mjs'), 'recommend', '--goal', 'product', '--mood', 'dark', '--lang', 'ar'], { encoding: 'utf8' })
  );
  assert.equal(recOut.directions.length, 2);
  assert.equal(recOut.lang, 'ar');

  const srcOut = JSON.parse(
    execFileSync(process.execPath, [join(root, 'design-brain.mjs'), 'sources', '--category', 'layout'], { encoding: 'utf8' })
  );
  assert.ok(srcOut.length >= 4);
  assert.ok(DESIGN_SOURCES.some((s) => s.category === 'arabic'));
});
