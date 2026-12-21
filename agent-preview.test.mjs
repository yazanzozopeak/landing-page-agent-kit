import assert from 'node:assert/strict';
import {test} from 'node:test';
import {mkdtempSync,writeFileSync,readFileSync,existsSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {agentPreview} from './agent-preview.mjs';
import {checkCopyCoverage} from './copy-coverage.mjs';
const rules=[{id:'choose',anyOf:['choose a genre','pick a category']},{id:'sample',anyOf:['read the first page','sample a chapter']},{id:'borrow',anyOf:['check it out','borrow the book']}];
const good={items:['Choose a genre you enjoy.','Read the first page slowly.','Check it out at the desk.']};
const bad={items:['Choose a genre you enjoy.','Pick a category you enjoy.','Read the first page slowly.']};
test('English: reject paraphrased repeat and missing borrowing; accept ordered alternatives',()=>{
 const result=checkCopyCoverage(bad,rules);
 assert.ok(result.includes('duplicate_item: 1 and 2'));
 assert.ok(result.includes('missing_concept: borrow in item 3'));
 assert.deepEqual(checkCopyCoverage(good,rules),[]);
});
test('Arabic: accept diacritics and articles, reject swapping required steps',()=>{
 const ar=[{id:'pick',anyOf:['اختر نوع','حدد التصنيف']},{id:'read',anyOf:['اقرا الصفحة الاولى','تصفح فصل']},{id:'borrow',anyOf:['استعر الكتاب','سجل الاعارة']}];
 const selected=['اختر النوع المناسب','اقرأ الصفحة الأولى','استعر الكِتاب من المكتبة'];
 assert.deepEqual(checkCopyCoverage({items:selected},ar),[]);
 assert.ok(checkCopyCoverage({items:[selected[0],selected[2],selected[1]]},ar).some(s=>s.includes('borrow')));
});
test('malformed rules cannot broaden approval',()=>assert.match(checkCopyCoverage(good,[rules[0],rules[0],rules[0]])[0],/invalid_copy_rules/));
function fixture(t){const d=mkdtempSync(join(tmpdir(),'agent-preview-'));t.after(()=>rmSync(d,{force:true,recursive:true}));const job=JSON.parse(readFileSync(new URL('./approved-job.example.json',import.meta.url)));job.intake.userApprovedPreview=true;job.intake.selectedDirection='A';job.copyRules=rules;return {d,job,path:join(d,'job.json'),out:join(d,'out')};}
test('embedded approval alone neither calls model nor writes output',async t=>{
 const f=fixture(t);writeFileSync(f.path,JSON.stringify(f.job));
 const v=await agentPreview(f.path,f.out,{generate:()=>assert.fail('unexpected generator')});
 assert.equal(v.result,'NEEDS_APPROVAL');assert.equal(v.proposals.length,2);assert.equal(existsSync(f.out),false);
});
test('unapproved asset stops despite external ref and delegated design',async t=>{
 const f=fixture(t);delete f.job.asset;f.job.intake.selectedDirection=null;writeFileSync(f.path,JSON.stringify(f.job));
 const v=await agentPreview(f.path,f.out,{approval:'test',delegateDesign:true,generate:()=>assert.fail('unexpected generator')});
 assert.equal(v.result,'NEEDS_APPROVAL');assert.equal(existsSync(f.out),false);
});
test('failed copy feeds precise feedback and stops at retry cap without building',async t=>{
 const f=fixture(t);writeFileSync(f.path,JSON.stringify(f.job));
 const v=await agentPreview(f.path,f.out,{approval:'test',generate:input=>{
  if(input.attempt>1)assert.ok(input.errors.includes('missing_concept: borrow in item 3'));
  return {...f.job.copy,...bad,theme:'ink',userApprovedPreview:false};
 }});
 assert.equal(v.result,'COPY_BLOCKED');assert.equal(v.attempts.length,3);assert.equal(existsSync(f.out),false);
});
