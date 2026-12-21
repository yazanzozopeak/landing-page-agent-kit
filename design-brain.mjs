#!/usr/bin/env node
/**
 * design-brain.mjs — Deterministic creative director helper for landing-page-agent-kit.
 * Gives any agent (even a small model) WCAG-verified visual archetypes, contrasting A/B
 * design directions, vetted design/media sources, and anti-slop copy audits.
 * Zero external dependencies.
 */
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

export function contrastRatio(hexA, hexB) {
  const lum = (hex) => hex
    .slice(1)
    .match(/../g)
    .map((p) => parseInt(p, 16) / 255)
    .map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
    .reduce((acc, v, i) => acc + v * [0.2126, 0.7152, 0.0722][i], 0);
  const [l1, l2] = [lum(hexA), lum(hexB)].sort((a, b) => a - b);
  return Number(((l2 + 0.05) / (l1 + 0.05)).toFixed(2));
}

export const ARCHETYPES = [
  {
    id: 'editorial-swiss',
    nameEn: 'Editorial Swiss',
    nameAr: 'تحريري سويسري',
    moods: ['light', 'editorial', 'clean', 'trust'],
    goals: ['download', 'service', 'registration', 'product'],
    palette: { surface: '#FBF9F5', ink: '#141619', accent: '#B83324', buttonText: '#FFFFFF' },
    fonts: {
      en: 'Instrument Serif (headings) + Inter (body)',
      ar: 'Readex Pro (عناوين) + IBM Plex Sans Arabic (نص)',
    },
    buttonTreatment: {
      en: 'Sharp 6px solid vermilion button with subtle lift and visible focus ring',
      ar: 'زر صلب بزوايا 6px ولون قرمزي واضح مع إطار تركيز ظاهر',
    },
    signature: 'Asymmetric 60/40 hero, 1px hairline rules, numbered steps, high negative space',
  },
  {
    id: 'obsidian-product',
    nameEn: 'Obsidian Product',
    nameAr: 'داكن تقني (Obsidian)',
    moods: ['dark', 'tech', 'modern', 'product'],
    goals: ['product', 'download', 'registration'],
    palette: { surface: '#0B0F17', ink: '#F1F5F9', accent: '#38BDF8', buttonText: '#0B0F17' },
    fonts: {
      en: 'Plus Jakarta Sans (headings) + JetBrains Mono (code/labels)',
      ar: 'Cairo (عناوين) + IBM Plex Sans Arabic (نص)',
    },
    buttonTreatment: {
      en: 'Rounded 10px electric-blue solid button with crisp 1px inner highlight',
      ar: 'زر أزرق تقني بزوايا 10px وإضاءة حدود خفيفة',
    },
    signature: 'Deep slate canvas, elevated #131A26 cards, crisp product screenshot frame first',
  },
  {
    id: 'bento-modular',
    nameEn: 'Bento Modular Grid',
    nameAr: 'شبكة بينتو (Bento)',
    moods: ['light', 'modern', 'product', 'tech'],
    goals: ['product', 'download', 'service'],
    palette: { surface: '#F4F5F7', ink: '#111827', accent: '#1D4ED8', buttonText: '#FFFFFF' },
    fonts: {
      en: 'Space Grotesk (headings) + Inter (body)',
      ar: 'Readex Pro (عناوين) + IBM Plex Sans Arabic (نص)',
    },
    buttonTreatment: {
      en: 'Pill-shaped solid cobalt button with clear verb and directional arrow',
      ar: 'زر كبسولي بلون أزرق كوبالت وفعل مباشر واضح',
    },
    signature: 'Compact hero followed by asymmetric Bento cards (proof + workflow + preview)',
  },
  {
    id: 'warm-craft',
    nameEn: 'Warm Craft',
    nameAr: 'دافئ وحرفي',
    moods: ['warm', 'light', 'calm', 'service'],
    goals: ['service', 'registration', 'download'],
    palette: { surface: '#F6F1E9', ink: '#1F2421', accent: '#1C4532', buttonText: '#FFFFFF' },
    fonts: {
      en: 'Fraunces (headings) + DM Sans (body)',
      ar: 'Cairo (عناوين) + Tajawal (نص)',
    },
    buttonTreatment: {
      en: 'Soft 12px forest-green solid button with generous 48px touch height',
      ar: 'زر أخضر داكن بزوايا ناعمة 12px وارتفاع لمس مريح 48px',
    },
    signature: 'Warm sand surface, rounded photography, calm trust rhythm and transparent steps',
  },
  {
    id: 'bold-creator',
    nameEn: 'Bold High-Contrast Creator',
    nameAr: 'جريء عالي التباين',
    moods: ['bold', 'light', 'creative'],
    goals: ['product', 'download', 'registration'],
    palette: { surface: '#FFFFFF', ink: '#0A0A0A', accent: '#111111', buttonText: '#D9F99D' },
    fonts: {
      en: 'Syne (headings) + Inter (body)',
      ar: 'Cairo Black (عناوين) + IBM Plex Sans Arabic (نص)',
    },
    buttonTreatment: {
      en: 'High-contrast ink button with lime text, 2px border and 4px offset shadow',
      ar: 'زر أسود بكتابة ليمونية عالية التباين وحد 2px وظل هندسي خفيف',
    },
    signature: 'Crisp 2px black framing, punchy 6-word H1, immediate visual example',
  },
  {
    id: 'clinical-precision',
    nameEn: 'Clinical Precision',
    nameAr: 'دقيق ومنهجي (SaaS/B2B)',
    moods: ['light', 'trust', 'clean', 'tech'],
    goals: ['product', 'service', 'download'],
    palette: { surface: '#F8FAFC', ink: '#0F172A', accent: '#047857', buttonText: '#FFFFFF' },
    fonts: {
      en: 'Inter (headings & body) + IBM Plex Mono (metrics)',
      ar: 'IBM Plex Sans Arabic (عناوين ونص)',
    },
    buttonTreatment: {
      en: 'Structured 8px emerald solid button with subtle hover darken',
      ar: 'زر زمردي بزوايا 8px وتباين واضح ومظهر احترافي هادئ',
    },
    signature: 'Clear Before/After comparison table, verified facts callout, restrained emerald accent',
  },
  {
    id: 'cinematic-split',
    nameEn: 'Cinematic Split-Hero',
    nameAr: 'شاشة مقسومة سينمائية',
    moods: ['dark', 'bold', 'warm', 'creative'],
    goals: ['registration', 'product', 'service'],
    palette: { surface: '#101216', ink: '#F8FAFC', accent: '#D97706', buttonText: '#0B0F17' },
    fonts: {
      en: 'Outfit (headings) + Inter (body)',
      ar: 'Readex Pro (عناوين) + Cairo (نص)',
    },
    buttonTreatment: {
      en: 'Warm amber solid button with dark ink text and strong focus outline',
      ar: 'زر عنبري دافئ بكتابة داكنة وتباين ممتاز وإطار تركيز واضح',
    },
    signature: '55/45 split hero with focal photograph and alternating light/dark contrast band',
  },
  {
    id: 'arabic-majlis',
    nameEn: 'Arabic-First Modern',
    nameAr: 'عربي حديث أصيل (RTL)',
    moods: ['arabic', 'light', 'warm', 'editorial', 'trust'],
    goals: ['service', 'download', 'registration', 'product'],
    palette: { surface: '#FAF7F2', ink: '#181A1F', accent: '#0F5132', buttonText: '#FFFFFF' },
    fonts: {
      en: 'Plus Jakarta Sans + Inter',
      ar: 'Readex Pro (عناوين) + IBM Plex Sans Arabic (نص بارتفاع سطر 1.75)',
    },
    buttonTreatment: {
      en: 'Logical-RTL 10px emerald button with 48px touch height and crisp focus ring',
      ar: 'زر أخضر أصيل بزوايا 10px مصمم أصلاً لـ RTL بارتفاع 48px',
    },
    signature: 'Native RTL logical CSS, generous 1.75 Arabic line-height, calm editorial spacing',
  },
];

export const SECTION_SEQUENCES = {
  product: {
    A: ['Hero: Offer + Primary CTA', 'Product screenshot / interactive demo', 'Contrasting 3-step walkthrough', 'Objection-crushing Q&A + Repeated CTA'],
    B: ['Hero: Offer + Primary CTA', 'Labeled Before/After proof band', 'Bento capability highlights', 'Transparent limits & Q&A + Repeated CTA'],
  },
  download: {
    A: ['Hero: Offer + Primary CTA', 'Real file/page preview visual', 'Inside the resource (exact contents)', 'File details & FAQ + Repeated CTA'],
    B: ['Hero: Offer + Primary CTA', 'Concrete outcome example', 'Sample excerpt band', 'Quick objections & license + Repeated CTA'],
  },
  service: {
    A: ['Hero: Offer + Primary CTA', 'Visual service workflow diagram', '3-step transparent process', 'Fit, scope & what happens next + Repeated CTA'],
    B: ['Hero: Offer + Primary CTA', 'Example deliverable showcase', 'Who it is for / not for', 'Availability & FAQ + Repeated CTA'],
  },
  registration: {
    A: ['Hero: Offer + Primary CTA', 'Event/session visual & date/timezone', 'Focused agenda highlights', 'Logistics & eligibility + Repeated CTA'],
    B: ['Hero: Offer + Primary CTA', 'Attendee tangible outcome', 'Brief program breakdown', 'Host credibility & FAQ + Repeated CTA'],
  },
};

export const DESIGN_SOURCES = [
  { category: 'layout', name: 'Land-book', url: 'https://land-book.com/', take: 'Hero composition, whitespace rhythm, section pacing', avoid: 'Copying brand identity, screenshots, or copy' },
  { category: 'layout', name: 'Lapa Ninja', url: 'https://www.lapa.ninja/', take: 'Offer framing, CTA placement, objection sections', avoid: 'Copying logos, testimonials, or HTML/CSS' },
  { category: 'layout', name: 'One Page Love', url: 'https://onepagelove.com/', take: 'Compact single-purpose flow and anchor structure', avoid: 'Using templates without verifying licenses' },
  { category: 'layout', name: 'Godly', url: 'https://godly.website/', take: 'Bold typography scale and deliberate contrast bands', avoid: 'Heavy scroll-jacking that harms mobile speed' },
  { category: 'layout', name: 'SaaS Landing Page', url: 'https://saaslandingpage.com/', take: 'Product framing and clear feature comparison', avoid: 'Fake metrics or borrowed customer logos' },
  { category: 'components', name: 'shadcn/ui', url: 'https://ui.shadcn.com/', take: 'Clean borders, accessible tabs/accordions, neutral elevation', avoid: 'Shipping heavy JS bundles for static pages' },
  { category: 'components', name: 'USWDS Forms', url: 'https://designsystem.digital.gov/components/form/', take: 'Accessible label order, helper text, inline errors', avoid: 'Government marks or copy' },
  { category: 'components', name: 'GOV.UK Design System', url: 'https://design-system.service.gov.uk/components/', take: 'Action hierarchy, focus outlines, plain language', avoid: 'Agency branding' },
  { category: 'fonts', name: 'Google Fonts (Latin)', url: 'https://fonts.google.com/', take: 'Instrument Serif, Plus Jakarta Sans, Space Grotesk, Inter', avoid: 'Loading more than 2 families or unused weights' },
  { category: 'arabic', name: 'Google Fonts (Arabic)', url: 'https://fonts.google.com/?subset=arabic', take: 'Readex Pro, IBM Plex Sans Arabic, Cairo, Tajawal', avoid: 'Tight line-height (<1.6) or letter-spacing on Arabic' },
  { category: 'fonts', name: 'Fontshare', url: 'https://www.fontshare.com/', take: 'Satoshi, Cabinet Grotesk, General Sans', avoid: 'Skipping license check on download page' },
  { category: 'photos', name: 'Openverse', url: 'https://openverse.org/', take: 'CC0, public domain, and verified CC BY images', avoid: 'Assuming search filters equal legal clearance' },
  { category: 'photos', name: 'Pexels / Unsplash', url: 'https://www.pexels.com/license/', take: 'Real editorial photos saved and optimized locally as PNG', avoid: 'Hotlinking remote URLs or trademarked scenes' },
  { category: 'icons', name: 'Lucide Icons', url: 'https://lucide.dev/', take: 'Consistent inline SVG icons with MIT/ISC-style attribution', avoid: 'Mixing multiple icon stroke weights' },
];

const SLOP_PATTERNS = [
  { id: 'vague-cta', regex: /\b(?:submit|click here|learn more)\b/i, message: 'Replace vague CTA ("Submit"/"Click here"/"Learn more") with a specific action verb + outcome.' },
  { id: 'ai-hype-en', regex: /\b(?:unlock your potential|revolutionize|game[- ]changing|elevate your workflow|next[- ]gen|seamless experience)\b/i, message: 'Remove generic AI hype phrasing; state a concrete, verifiable benefit.' },
  { id: 'ai-hype-ar', regex: /(?:ارتقِ بتجربتك|الحل السحري|ثورة حقيقية|اضغط هنا)/u, message: 'تجنّب العبارات الإعلانية الفضفاضة أو زر "اضغط هنا"؛ اكتب فائدة ملموسة وفعل واضح.' },
  { id: 'placeholder-text', regex: /\b(?:lorem ipsum|tbd|todo|coming soon)\b/i, message: 'Remove placeholder text before previewing.' },
];

export function recommendDirections({ goal = 'product', mood = 'light', lang = 'en' } = {}) {
  const safeGoal = SECTION_SEQUENCES[goal] ? goal : 'product';
  const safeLang = lang === 'ar' ? 'ar' : 'en';
  const moodKey = String(mood || 'light').toLowerCase();

  const score = (a) => {
    let s = 0;
    if (a.goals.includes(safeGoal)) s += 2;
    if (a.moods.includes(moodKey)) s += 4;
    if (safeLang === 'ar' && a.id === 'arabic-majlis') s += 3;
    return s;
  };

  const ranked = [...ARCHETYPES].sort((a, b) => score(b) - score(a));
  const primary = ranked[0];
  // Pick a structurally & chromatically contrasting second option (different surface polarity if possible)
  const primaryIsDark = contrastRatio(primary.palette.surface, '#000000') < 4;
  const secondary = ranked.find((a) => {
    if (a.id === primary.id) return false;
    const isDark = contrastRatio(a.palette.surface, '#000000') < 4;
    return isDark !== primaryIsDark;
  }) || ranked[1];

  const buildOption = (id, archetype, seq) => ({
    id,
    archetypeId: archetype.id,
    style: safeLang === 'ar' ? `${archetype.nameAr} (${archetype.nameEn})` : archetype.nameEn,
    palette: {
      surface: archetype.palette.surface,
      accent: archetype.palette.accent,
      buttonText: archetype.palette.buttonText,
    },
    ink: archetype.palette.ink,
    contrast: {
      buttonRatio: contrastRatio(archetype.palette.accent, archetype.palette.buttonText),
      textRatio: contrastRatio(archetype.palette.surface, archetype.palette.ink),
    },
    fonts: archetype.fonts[safeLang],
    buttonTreatment: archetype.buttonTreatment[safeLang],
    mobileOrder: seq,
    signature: archetype.signature,
  });

  const directions = [
    buildOption('A', primary, SECTION_SEQUENCES[safeGoal].A),
    buildOption('B', secondary, SECTION_SEQUENCES[safeGoal].B),
  ];

  const relevantSources = DESIGN_SOURCES.filter((s) =>
    s.category === 'layout' || s.category === 'photos' || s.category === (safeLang === 'ar' ? 'arabic' : 'fonts')
  ).slice(0, 6);

  return {
    goal: safeGoal,
    mood: moodKey,
    lang: safeLang,
    recommended: 'A',
    directions,
    suggestedSources: relevantSources,
  };
}

export function auditCopy(text) {
  if (typeof text !== 'string') return [{ id: 'invalid-input', message: 'Copy must be a string.' }];
  const findings = [];
  for (const rule of SLOP_PATTERNS) {
    const m = text.match(rule.regex);
    if (m) findings.push({ id: rule.id, match: m[0], message: rule.message });
  }
  return findings;
}

function parseFlags(argv) {
  const out = {};
  for (let i = 0; i < argv.length; i++) {
    if (argv[i].startsWith('--') && i + 1 < argv.length) {
      out[argv[i].slice(2)] = argv[i + 1];
      i++;
    }
  }
  return out;
}

function cli() {
  const [cmd, ...rest] = process.argv.slice(2);
  if (cmd === 'list') {
    for (const a of ARCHETYPES) {
      const ratio = contrastRatio(a.palette.accent, a.palette.buttonText);
      console.log(`${a.id} — ${a.nameEn} | ${a.nameAr} (${a.palette.surface} / ${a.palette.accent}, CTA ${ratio}:1)`);
    }
    return;
  }
  if (cmd === 'recommend') {
    const flags = parseFlags(rest);
    console.log(JSON.stringify(recommendDirections(flags), null, 2));
    return;
  }
  if (cmd === 'sources') {
    const flags = parseFlags(rest);
    const items = flags.category
      ? DESIGN_SOURCES.filter((s) => s.category === flags.category)
      : DESIGN_SOURCES;
    console.log(JSON.stringify(items, null, 2));
    return;
  }
  if (cmd === 'audit-copy') {
    const filePath = rest[0];
    if (!filePath) {
      console.error('Usage: node design-brain.mjs audit-copy <file>');
      process.exitCode = 2;
      return;
    }
    const text = readFileSync(filePath, 'utf8');
    const findings = auditCopy(text);
    if (findings.length) {
      console.error(JSON.stringify(findings, null, 2));
      process.exitCode = 1;
      return;
    }
    console.log('Copy passed anti-slop checks.');
    return;
  }
  console.error('Usage: node design-brain.mjs <list|recommend|sources|audit-copy> [options]');
  process.exitCode = 2;
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) cli();
