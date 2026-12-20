import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const required=['offer','audience','trafficSource','language','goal','ctaLabel','ctaHref','assetPlan','styleA','styleB'];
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
 if(typeof d.styleA==='string'&&typeof d.styleB==='string'&&d.styleA.trim().toLowerCase()===d.styleB.trim().toLowerCase())errors.push('styles must differ');
 for(const k of ['paletteA','paletteB']){
  const p=d[k];
  if(!p||!['surface','accent','buttonText'].every(x=>/^#[\da-f]{6}$/i.test(p[x]??''))){errors.push(k+' needs three full hex colors');continue}
  if(contrast(p.accent,p.buttonText)<4.5)errors.push(k+' primary button text contrast is below 4.5:1');
 }
 if(typeof d.paletteA?.accent==='string'&&typeof d.paletteB?.accent==='string'&&d.paletteA.accent.toLowerCase()===d.paletteB.accent.toLowerCase())errors.push('accent colors must differ');
 if(phase==='build'){
   if(!['A','B'].includes(d.selectedDirection))errors.push('select A or B before building');
   if(d.userApprovedPreview!==true)errors.push('human approval for preview is required before building');
 }
 return errors;
}
export function createProposals(d){
 const errors=validateIntake(d,'propose');if(errors.length)throw new Error(errors.join('; '));
 return ['A','B'].map(k=>({id:k,style:d['style'+k],colors:d['palette'+k],cta:{label:d.ctaLabel,href:d.ctaHref},direction:d.direction,tests:d.tests}));
}
function execute(){
 const [phase,path]=process.argv.slice(2);
 if(!path){console.error('Usage: node intake-gate.mjs propose|build intake.json');process.exitCode=2;return}
 try{
  const s=JSON.parse(readFileSync(path,'utf8')); const errors=validateIntake(s,phase);
  if(errors.length){console.error(errors.join('\n'));process.exitCode=1;return}
  console.log(phase==='propose'?JSON.stringify(createProposals(s),null,2):'Intake shape checked. The calling human/host must independently confirm approval and control write access.');
 }catch(e){console.error(e.message);process.exitCode=1}
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url)execute();
