import assert from 'node:assert/strict';
import {test} from 'node:test';
import {checkAction} from './check-action.mjs';
import {renderPreview} from './render-preview.mjs';

const brief={userApprovedPreview:true,language:'ar',theme:'sage',title:'عاين الشقة قبل ما توقّع',ctaLabel:'افتح قائمة المعاينة',ctaHref:'#inspection',photo:{file:'hero.png',width:640,height:480,credit:'Fixture photographer',creditUrl:'https://commons.wikimedia.org/',license:'CC0 1.0',licenseUrl:'https://creativecommons.org/publicdomain/zero/1.0/'}};
const copy={eyebrow:'دليل سريع',lead:'راجع ضغط المي والتهوية وآثار الرطوبة بالشقة قبل ما توقّع العقد.',alt:'مطبخ أبيض في شقة فارغة',sectionTitle:'قائمة المعاينة',items:['جرّب ضغط المي','افتح الشباك','تفقّد أثر الرطوبة']};
const rendered=renderPreview(brief,copy);
test('approved Arabic layout uses RTL and a real local list',()=>{assert.deepEqual(checkAction(rendered,brief),[]);assert.match(rendered,/<html lang="ar" dir="rtl">/);assert.ok(rendered.indexOf('data-primary-cta')<rendered.indexOf('<img'));assert.match(rendered,/id="inspection" tabindex="-1"/)});
test('old model output fails direction and missing target',()=>{
 const old='<html lang="ar-AR"><h1>عنوان</h1><img src="hero.png"><a href="#inspection">افتح قائمة المعاينة</a>';
 assert.deepEqual(checkAction(old,brief),['Page language or text direction does not match the brief','Add one real primary link marked data-primary-cta="true"','Local CTA must point to exactly one existing element']);
});
test('duplicate and commented-out targets are rejected',()=>{
 assert.ok(checkAction(rendered.replace('id="inspection"','id="missing"')+'<!-- <section id="inspection"> -->',brief).length);
 assert.ok(checkAction(rendered+'<section id="inspection"></section>',brief).length);
});
test('mutated CTA or a different repeated destination is rejected',()=>{
 for(const x of [rendered.replace('افتح قائمة المعاينة','افتح القائمة'),rendered+'<a data-primary-cta="true" href="#other">افتح قائمة المعاينة</a>'])assert.ok(checkAction(x,brief).some(e=>e.includes('approved')));
});
test('unapproved render or an invalid palette fails before output',()=>{
 assert.throws(()=>renderPreview({...brief,userApprovedPreview:false},copy),/approved/);
 assert.throws(()=>renderPreview({...brief,theme:'unspecified'},copy),/approved/);
});
test('model copy is plain escaped text, cannot override layout or the action',()=>{
 const page=renderPreview(brief,{...copy,items:['<b>ضغط المي</b>',...copy.items.slice(1)]});
 assert.match(page,/&lt;b&gt;/);assert.deepEqual(checkAction(page,brief),[]);
});
test('English preview stays LTR and still works with one action',()=>{
 const en={...brief,language:'en',title:'Inspect the apartment',ctaLabel:'Open checklist'};
 assert.match(renderPreview(en,copy),/<html lang="en" dir="ltr">/);
 assert.deepEqual(checkAction(renderPreview(en,copy),en),[]);
});
test('inactive template content cannot satisfy the local CTA',()=>{
 const shell=rendered.replace('id="inspection"','id="other"');
 const extras=['<template><section id="inspection">Hidden template content</section></template>','<template><template><p>inner template</p></template><section id="inspection">nested</section></template>'];
 for(const extra of extras)assert.ok(checkAction(shell+extra,brief).some(e=>e.includes('exactly one existing element')));
 assert.deepEqual(checkAction(rendered+extras[0],brief),[]);
});
test('hidden/inert local targets and ancestors do not satisfy the CTA',()=>{
 for(const [from,to] of [['id="inspection"','id="inspection" hidden'],['id="inspection"','id="inspection" inert'],['<main>','<main hidden>'],['<main>','<main inert>'],['<main>','<main hidden="false">']]){
   assert.ok(checkAction(rendered.replace(from,to),brief).some(e=>e.includes('hidden, inert')));
 }
 assert.deepEqual(checkAction(rendered.replace('<main>','<main data-note="inert hidden">'),brief),[]);
});
