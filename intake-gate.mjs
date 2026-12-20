import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { isDeepStrictEqual } from 'node:util';

const required=['offer','audience','trafficSource','language','goal','ctaLabel','ctaHref','assetPlan','styleA','styleB'];
const paletteKeys=['surface','accent','buttonText'];
const validHex=x=>typeof x==='string'&&/^#[0-9a-f]{6}$/i.test(x);
const validOrder=x=>Array.isArray(x)&&x.length>=2&&x.every(textOk)&&new Set(x.map(v=>v.trim().toLowerCase())).size===x.length;
const contrast=(a,b)=>{
 const f=x=>x.match(/../g).map(p=>parseInt(p,16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4).reduce((s,v,i)=>s+v*[.2126,.7152,.0722][i],0);
 const p=[f(a.slice(1)),f(b.slice(1))].sort((x,y)=>x-y);
 return (p[1]+.05)/(p[0]+.05);
};
function textOk(s){return typeof s==='string'&&s.trim().length>0&&s.trim().length<=350&&!/^(tbd|todo|lorem ipsum|unknown|n\/a|غير معروف)$/i.test(s.trim())}
function destinationOk(s){
 if(typeof s!=='string'||s!==s.trim())return false;
 if(/^#[A-Za-z][\w-]*$/.test(s))return true;
 try{const u=new URL(s);return u.protocol==='https:'&&!u.username&&!u.password&&!!u.hostname}catch{return false}
}
export function validateIntake(d, phase='propose'){
 const errors=[];
 if(!['propose','build'].includes(phase))return ['unknown phase'];
 if(!d||typeof d!=='object'||Array.isArray(d))return ['intake must be a JSON object'];
 for(const k of required)if(!textOk(d[k]))errors.push(k+' is missing or not usable');
 if(!destinationOk(d.ctaHref))errors.push('CTA must be an explicit local fragment or an HTTPS URL without credentials');
 if(!['ltr','rtl'].includes(d.direction))errors.push('direction must be ltr or rtl');
 if(!Array.isArray(d.tests)||!d.tests.length||!d.tests.every(textOk))errors.push('provide one or more requested tests');
 for(const k of ['A','B']){
  if(!textOk(d['buttonTreatment'+k]))errors.push('buttonTreatment'+k+' is missing or not usable');
  if(!validOrder(d['mobileOrder'+k]))errors.push('mobileOrder'+k+' needs at least two distinct sections');
 }
 if(validOrder(d.mobileOrderA)&&validOrder(d.mobileOrderB)&&isDeepStrictEqual(d.mobileOrderA.map(s=>s.trim().toLowerCase()),d.mobileOrderB.map(s=>s.trim().toLowerCase())))errors.push('mobile section orders must differ');
 if(typeof d.styleA==='string'&&typeof d.styleB==='string'&&d.styleA.trim().toLowerCase()===d.styleB.trim().toLowerCase())errors.push('styles must differ');
 for(const k of ['paletteA','paletteB']){
  const p=d[k];
  if(!p||!paletteKeys.every(x=>validHex(p[x]))){errors.push(k+' needs three full hex colors');continue}
  if(contrast(p.accent,p.buttonText)<4.5)errors.push(k+' primary button text contrast is below 4.5:1');
 }
 if(phase==='build'){
   if(!['A','B'].includes(d.selectedDirection))errors.push('select A or B before building');
   if(d.userApprovedPreview!==true)errors.push('human approval for preview is required before building');
 }
 return errors;
}
export function createProposals(d){
 const errors=validateIntake(d,'propose');if(errors.length)throw new Error(errors.join('; '));
 return ['A','B'].map(k=>({id:k,style:d['style'+k],colors:Object.fromEntries(paletteKeys.map(x=>[x,d['palette'+k][x]])),buttonTreatment:d['buttonTreatment'+k],mobileOrder:d['mobileOrder'+k],assetPlan:d.assetPlan,cta:{label:d.ctaLabel,href:d.ctaHref},direction:d.direction,tests:d.tests}));
}
export const interviewQuestions={
  en:[
   'Who is your audience, and where will visitors arrive from?',
   'What are you offering, and what verifiable benefit should a visitor understand first?',
   'What is the one action, the exact button label, and its destination?',
   'Do you want a light or dark page, and which colors should we use or avoid?',
   'Which visual style or reference should guide the layout without copying it?',
   'What should the main photo show? Do you want an openly licensed real photo or a photorealistic generated image, and what must we avoid?',
   'Which page language, market and direction should we use?',
   'Which device, keyboard, CTA, search intent and performance checks matter for delivery?'
  ],
  ar:[
   'مين الجمهور ومن وين الزوار رح يوصلوا؟','شو العرض وشو الفائدة الفعلية؟',
   'شو الإجراء المطلوب ونص الزر ووين بيروح؟','بتفضّل فاتح أو غامق؟ شو الألوان المطلوبة أو الممنوعة؟',
   'شو الستايل أو المرجع البصري؟','شو بدك الصورة الرئيسية تفرجي؟ منستخدم صورة حقيقية برخصة مفتوحة أو منولّد صورة واقعية؟ وشو لازم نتجنّب؟',
   'شو لغة الصفحة والسوق؟ لازم تكون من اليمين لليسار؟','شو لازم نفحص: الأجهزة، الكيبورد، الزر، نية البحث أو السرعة؟'
  ]
};
export function checkModelProposal(candidate,intake){
  // The typed proposal is intentionally constrained; original copy can be reviewed separately.
  return isDeepStrictEqual(candidate,createProposals(intake));
}
function execute(){
 const [phase,path,candidatePath]=process.argv.slice(2);
 if(phase==='ask'){
   const q=interviewQuestions[path]; if(!q||!Array.isArray(q)){console.error('Usage: node intake-gate.mjs ask en|ar');process.exitCode=2;return}
   console.log(q.map((x,i)=>(i+1)+'. '+x).join('\n'));return;
 }
 if(!path){console.error('Usage: node intake-gate.mjs propose|build intake.json');process.exitCode=2;return}
 try{
  const s=JSON.parse(readFileSync(path,'utf8'));
  if(phase==='check-proposal'){
   if(!candidatePath||!checkModelProposal(JSON.parse(readFileSync(candidatePath,'utf8')),s)){console.error('Reject model output; use the validated proposal generated by propose.');process.exitCode=1;return}
   console.log('Proposal matches the confirmed answers and schema.');return;
  }
  const errors=validateIntake(s,phase);
  if(errors.length){console.error(errors.join('\n'));process.exitCode=1;return}
  console.log(phase==='propose'?JSON.stringify(createProposals(s),null,2):'Intake shape checked. The calling human/host must independently confirm approval and control write access.');
 }catch(e){console.error(e.message);process.exitCode=1}
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url)execute();
