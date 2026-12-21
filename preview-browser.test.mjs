import assert from 'node:assert/strict';
import {test} from 'node:test';
import {mkdtemp,rm,writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {renderPreview} from './render-preview.mjs';
import {verifyInBrowser} from './preview-browser.mjs';

// Synthetic 1×1 PNG, sufficient here because these tests target hero geometry.
const png=Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jGO4AAAAASUVORK5CYII=','base64');
const fixtures={
  en:{title:'Inspect the apartment',ctaLabel:'Open the checklist',eyebrow:'Quick guide',lead:'Check the water pressure, windows and any signs of damp.',alt:'Example image',sectionTitle:'Checklist',items:['Test the water','Open the window','Look for damp']},
  ar:{title:'عاين الشقة قبل ما توقّع',ctaLabel:'افتح قائمة المعاينة',eyebrow:'دليل سريع',lead:'راجع ضغط المي والتهوية وآثار الرطوبة بالشقة قبل ما توقّع العقد.',alt:'صورة توضيحية',sectionTitle:'قائمة المعاينة',items:['جرّب ضغط المي','افتح الشباك','تفقّد أثر الرطوبة']},
};
const wanted={headingUnclipped:true,ctaLabelUnclipped:true,overlaps:[]};
async function withPreview(language,css,run){
  const dir=await mkdtemp(join(tmpdir(),'landing-preview-browser-'));
  const copy=fixtures[language];
  const brief={userApprovedPreview:true,language,theme:'sage',title:copy.title,ctaLabel:copy.ctaLabel,ctaHref:'#inspection',photo:{file:'hero.png',width:1,height:1,credit:'Synthetic fixture',creditUrl:'https://example.org/',license:'CC0 1.0',licenseUrl:'https://creativecommons.org/publicdomain/zero/1.0/'}};
  try{
    const html=renderPreview(brief,copy).replace('</style>','@media(max-width:320px){'+css+'}</style>');
    await Promise.all([writeFile(join(dir,'index.html'),html),writeFile(join(dir,'hero.png'),png)]);
    await run(dir,brief);
  }finally{await rm(dir,{recursive:true,force:true});}
}
for(const lang of ['en','ar']){
  test(lang+' unclipped h1 and CTA at 320px in Chromium',()=>withPreview(lang,'',async(dir,brief)=>{
    const report=await verifyInBrowser(dir,brief);
    assert.deepEqual(report.results[0].viewport,[320,640]);
    assert.deepEqual(report.results[0].mobileLayout,wanted);
  }));
  for(const [name,css,diagnostic] of [
    ['h1 clipped without page overflow','h1{max-block-size:18px;overflow:hidden}',/320×640 failed: h1 text is hidden or clipped/],
    ['CTA text clipped without page overflow','.cta{inline-size:75px;overflow:hidden;white-space:nowrap}',/320×640 failed: primary CTA label is hidden or clipped/],
    ['CTA overlaps lead','.cta{transform:translateY(-42px)}',/320×640 failed: hero elements overlap:.*CTA \/ lead/],
  ]){
    test(lang+' rejects '+name,()=>withPreview(lang,css,async(dir,brief)=>{
      await assert.rejects(verifyInBrowser(dir,brief),diagnostic);
    }));
  }
}
