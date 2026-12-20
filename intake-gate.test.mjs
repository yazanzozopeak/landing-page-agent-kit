import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {validateIntake,createProposals} from './intake-gate.mjs';
const sample=JSON.parse(readFileSync(new URL('./intake.example.json',import.meta.url),'utf8'));
test('full intake can produce two proposals while unapproved build fails',()=>{assert.deepEqual(validateIntake(sample),[]);assert.equal(createProposals(sample).length,2);assert.equal(validateIntake(sample,'build').length,2)});
test('hard block for missing facts and placeholder',()=>assert.equal(validateIntake({...sample,audience:'TBD',goal:''}).length,2));
test('reject unsafe, ambiguous or credential-containing CTA targets',()=>{for(const ctaHref of ['javascript:alert(1)','#','//example.org','https://u:p@example.org/a','data:text/html,hello'])assert.ok(validateIntake({...sample,ctaHref}).some(x=>x.startsWith('CTA')))});
test('affirmative direct human decision is required, not string coercion',()=>{assert.ok(validateIntake({...sample,selectedDirection:'A',userApprovedPreview:'true'},'build').length);assert.deepEqual(validateIntake({...sample,selectedDirection:'A',userApprovedPreview:true},'build'),[])});
test('proposal preserves exact CTA and does not invent claims or testimonials',()=>{for(const p of createProposals(sample)){assert.equal(p.cta.label,sample.ctaLabel);assert.equal(p.cta.href,'#plan');assert.equal(p.direction,'rtl');assert.equal('proof' in p,false)}});
test('low contrast and identical directions fail',()=>assert.ok(validateIntake({...sample,styleB:sample.styleA,paletteB:{surface:'#FFFFFF',accent:'#EEEEEE',buttonText:'#FFFFFF'}}).length>=2));
test('reject bad direction and empty tests',()=>assert.equal(validateIntake({...sample,direction:'auto',tests:[]}).length,2));
test('malformed field objects fail without throwing',()=>assert.ok(validateIntake({...sample,styleA:{trim:true},paletteA:{accent:{toLowerCase:true}}}).length>=2));
test('both interview languages have eight distinct nonempty questions',async()=>{const {interviewQuestions}=await import('./intake-gate.mjs');for(const locale of ['en','ar'])assert.equal(new Set(interviewQuestions[locale]).size,8);assert.match(interviewQuestions.en[2],/destination/);assert.match(interviewQuestions.ar[5],/الصور/)});
test('model output is rejected for invented proof, duplicate prose or wrong destination',async()=>{const {checkModelProposal}=await import('./intake-gate.mjs');const expected=createProposals(sample);assert.ok(checkModelProposal(expected,sample));assert.equal(checkModelProposal('I recommend A. I recommend A.',sample),false);assert.equal(checkModelProposal([{...expected[0],proof:'verified by 500 people'},expected[1]],sample),false);assert.equal(checkModelProposal([{...expected[0],cta:{...expected[0].cta,href:'#invented'}},expected[1]],sample),false)});
test('proposal carries the approved treatment, mobile order and asset plan',async()=>{
 const {checkModelProposal}=await import('./intake-gate.mjs');
 const expected=createProposals(sample);
 assert.deepEqual(expected[0].mobileOrder,sample.mobileOrderA);
 assert.equal(expected[1].buttonTreatment,sample.buttonTreatmentB);
 assert.equal(expected[0].assetPlan,sample.assetPlan);
 assert.equal(checkModelProposal([{...expected[0],mobileOrder:['Invented order']},expected[1]],sample),false);
});
test('one fixed accent is accepted for distinct section sequences',()=>{
 const d={...sample,paletteB:{...sample.paletteB,accent:sample.paletteA.accent}};
 assert.deepEqual(validateIntake(d),[]);
 assert.ok(validateIntake({...d,mobileOrderB:d.mobileOrderA.map(s=>' '+s.toLowerCase()+' ')}).includes('mobile section orders must differ'));
});
test('invalid color types are rejected before contrast calculation',()=>{
 assert.ok(validateIntake({...sample,paletteA:{...sample.paletteA,accent:[sample.paletteA.accent]}}).some(e=>e.includes('full hex')));
});
test('button and mobile order must not be silently dropped',()=>{
 const d={...sample,buttonTreatmentA:'',mobileOrderB:['One','one']};
 assert.deepEqual(validateIntake(d),['buttonTreatmentA is missing or not usable','mobileOrderB needs at least two distinct sections']);
});
