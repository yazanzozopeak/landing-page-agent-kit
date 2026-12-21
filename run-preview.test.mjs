import assert from 'node:assert/strict';
import {test} from 'node:test';
import {mkdtempSync,writeFileSync,existsSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {executePreview,validateJob} from './run-preview.mjs';

const sample={theme:'sage',title:'Taste your next cup',intake:{
 offer:'Offline tasting checklist',audience:'New home coffee drinkers',trafficSource:'Friend shares a link',language:'en',goal:'Use the checklist locally',ctaLabel:'Open the tasting checklist',ctaHref:'#tasting',assetPlan:'An approved Wikimedia photograph',
 direction:'ltr',styleA:'Warm editorial',styleB:'Cool checklist-first',buttonTreatmentA:'Solid green button',buttonTreatmentB:'Solid blue button',mobileOrderA:['Offer','Photo','Checklist'],mobileOrderB:['Offer','Checklist','Photo'],selectedDirection:'A',userApprovedPreview:true,tests:['Keyboard','Phone'],
 paletteA:{surface:'#F5F1E5',accent:'#205842',buttonText:'#FFFFFF'},paletteB:{surface:'#F4F6FB',accent:'#264877',buttonText:'#FFFFFF'}},
 asset:{kind:'licensed-photo',credit:'Example photographer',sourceUrl:'https://commons.wikimedia.org/wiki/File:Coffee_cup_on_coffee_beans.jpg',license:'CC0 1.0',licenseUrl:'https://creativecommons.org/publicdomain/zero/1.0/',checkedOn:'2026-12-21',downloadUrl:'https://upload.wikimedia.org/wikipedia/commons/c/c5/Coffee_cup_on_coffee_beans.jpg',width:768,height:480},
 copy:{sectionTitle:'Three things to notice',eyebrow:'Tasting notes',lead:'Use this quick tasting checklist before your cup cools.',alt:'Coffee in a white cup',items:['Notice the aroma','Taste when comfortable','Compare the cooler sip']}
};
test('valid job does not expose a selectable checklist of tests',()=>assert.deepEqual(validateJob({...sample,checks:[]}),[]));
test('no approval or wrong theme blocks publishing the preview',()=>{
 assert.ok(validateJob({...sample,intake:{...sample.intake,userApprovedPreview:false}}).some(x=>x.includes('approval')));
 assert.ok(validateJob({...sample,theme:'ink'}).some(x=>x.includes('palette')));
});
test('outside source and an incomplete generated record are blocked',()=>{
 const remote={...sample,asset:{...sample.asset,downloadUrl:'https://example.org/coffee.jpg'}};
 assert.ok(validateJob(remote).some(x=>x.includes('Wikimedia')));
 assert.ok(validateJob({...sample,asset:{...sample.asset,kind:'ai-generated'}}).some(x=>x.includes('generator')));
});
test('repeated heading stops before building',()=>assert.ok(validateJob({...sample,copy:{...sample.copy,sectionTitle:'taste YOUR next cup'}}).some(x=>x.includes('differ'))));
test('unapproved intake leaves no output or staging files',async()=>{
 const parent=mkdtempSync(join(tmpdir(),'landing-run-'));
 try{const job=join(parent,'job.json'), out=join(parent,'output');writeFileSync(job,JSON.stringify({...sample,intake:{...sample.intake,userApprovedPreview:false}}));await assert.rejects(executePreview(job,out),/approval/);assert.equal(existsSync(out),false);}
 finally{rmSync(parent,{recursive:true,force:true});}
});
test('existing output blocks before image download or processing',async()=>{
 const parent=mkdtempSync(join(tmpdir(),'landing-run-'));
 try{const job=join(parent,'job.json'), out=join(parent,'existing.html');writeFileSync(job,JSON.stringify(sample));writeFileSync(out,'keep');await assert.rejects(executePreview(job,out),/overwritten/);}
 finally{rmSync(parent,{recursive:true,force:true});}
});
test('oversized model copy is rejected before any image or browser work',()=>{
 const block=validateJob({...sample,copy:{...sample.copy,eyebrow:'x'.repeat(80)}});
 assert.ok(block.some(x=>x.includes('eyebrow')));
});

test('repeated lead sentence is blocked',()=>assert.ok(validateJob({...sample,copy:{...sample.copy,lead:sample.title}}).some(x=>x.includes('Lead sentence'))));
