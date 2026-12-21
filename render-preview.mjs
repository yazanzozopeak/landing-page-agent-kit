import {readFileSync,writeFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {checkAction} from './check-action.mjs';

const t=(v,n)=>typeof v==='string'&&v.trim()===v&&v.length>0&&v.length<=n;
const escape=v=>v.replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
const secure=s=>{
  try{const x=new URL(s);return x.protocol==='https:'&&!x.username&&!x.password}catch{return false}
};
const themes={sage:['#f5f1e5','#173229','#42594d','#205842','#fffdf7','#d5dfd2'],ink:['#f4f6fb','#172438','#3b4b64','#264877','#ffffff','#dce4f0']};
export function renderPreview(brief,copy){
 if(!brief||brief.userApprovedPreview!==true||!['en','ar'].includes(brief.language)||!t(brief.title,100)||!t(brief.ctaLabel,65)||!/^#[a-z][a-z0-9_-]*$/i.test(brief.ctaHref??'')||!Object.hasOwn(themes,brief.theme??''))throw Error('This local renderer requires an approved language, theme, title and local CTA');
 if(!copy||!t(copy.eyebrow,55)||!t(copy.lead,200)||copy.lead.length<26||!t(copy.alt,120)||!t(copy.sectionTitle,80)||!Array.isArray(copy.items)||copy.items.length!==3||!copy.items.every(x=>t(x,110))||new Set(copy.items).size!==3)throw Error('Provide text-only copy: eyebrow, lead, alt, sectionTitle and three distinct items');
 const p=brief.photo;
 if(!p||!t(p.file,120)||!/^(?:[\w-]+\/)*[\w-]+\.png$/i.test(p.file)||!Number.isSafeInteger(p.width)||!Number.isSafeInteger(p.height)||p.width<1||p.height<1||!t(p.credit,160)||!secure(p.creditUrl)||!secure(p.licenseUrl)||!t(p.license,60))throw Error('Use a prepared local PNG with dimensions and credit/terms record');
 const E=escape, ar=brief.language==='ar', [bg,ink,sub,accent,panel,line]=themes[brief.theme], cta=E(brief.ctaLabel), href=E(brief.ctaHref);
 const items=copy.items.map(x=>'<li><label><input type="checkbox"><span>'+E(x)+'</span></label></li>').join('\n');
 const html=`<!doctype html>
<html lang="${brief.language}" dir="${ar?'rtl':'ltr'}">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex">
<title>${E(brief.title)}</title><meta name="description" content="${E(copy.lead)}"><meta property="og:title" content="${E(brief.title)}"><meta property="og:description" content="${E(copy.lead)}">
<style>
:root{--bg:${bg};--ink:${ink};--sub:${sub};--accent:${accent};--panel:${panel};--line:${line}}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.65 system-ui,sans-serif}header,main,footer{max-inline-size:70rem;margin-inline:auto;padding-inline:clamp(18px,5vw,56px)}header{border-block-end:1px solid var(--line);min-block-size:58px;display:flex;align-items:center;justify-content:space-between;gap:12px;font-size:.84rem;font-weight:800}.badge{padding:4px 10px;border:1px solid var(--line);border-radius:999px}.hero{display:grid;gap:23px;align-items:center;padding-block:clamp(24px,5vw,58px)}h1,h2,p{margin-block-start:0}h1{font-size:clamp(2.55rem,6.2vw,5rem);line-height:1.13;margin-block-end:15px}h2{font-size:clamp(1.55rem,3.6vw,2.4rem);line-height:1.3;margin-block-end:.35em}.lead{font-size:clamp(1rem,2.2vw,1.23rem);color:var(--sub);max-inline-size:34em;margin-block-end:19px}.cta{display:inline-flex;align-items:center;justify-content:center;min-block-size:48px;min-inline-size:44px;padding:9px 18px;background:var(--accent);color:white;text-decoration:none;font-weight:800;border-radius:12px}.cta:hover{filter:brightness(1.12)}:focus-visible{outline:3px solid var(--accent);outline-offset:4px}figure{margin:0;min-inline-size:0}img{display:block;inline-size:100%;block-size:auto;border-radius:16px;border:1px solid var(--line)}figcaption,footer{color:var(--sub);font-size:.82rem}figcaption{padding-block-start:6px}figcaption a{color:inherit;text-underline-offset:.16em}.checklist{background:var(--panel);border:1px solid var(--line);border-radius:20px;padding:clamp(17px,4vw,30px);scroll-margin-block-start:10px}ul{list-style:none;margin:0;padding:0}li+li{border-block-start:1px solid var(--line)}label{display:flex;gap:11px;align-items:center;min-block-size:47px}input{inline-size:20px;block-size:20px;flex:none;accent-color:var(--accent)}footer{padding-block:17px 22px}@media(min-width:760px){.hero{grid-template-columns:1fr .86fr;gap:clamp(27px,5vw,72px)}}
</style></head>
<body><header><span>${E(copy.eyebrow)}</span><span class="badge">${ar?'دليل عملي':'Field guide'}</span></header>
<main><section class="hero"><div><h1>${E(brief.title)}</h1><p class="lead" data-direct-answer>${E(copy.lead)}</p><a class="cta" data-primary-cta="true" href="${href}">${cta}</a></div>
<figure><img src="${E(p.file)}" alt="${E(copy.alt)}" width="${p.width}" height="${p.height}" decoding="async"><figcaption><a href="${E(p.creditUrl)}">${E(p.credit)}</a> · <a href="${E(p.licenseUrl)}">${E(p.license)}</a>${p.generated?(ar?' · صورة مولّدة':' · generated image'):''}</figcaption></figure></section>
<section class="checklist" id="${href.slice(1)}" tabindex="-1" aria-labelledby="checklist-title"><h2 id="checklist-title">${E(copy.sectionTitle)}</h2><ul>${items}</ul></section></main>
<footer>${ar?'معاينة محلية · ما بينرسل شي':'Local preview · no data sent'}</footer></body></html>
`;
 const errors=checkAction(html,brief);
 if(errors.length)throw Error(errors.join('\n'));
 return html;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
 try{
  const [brief,copy,output]=process.argv.slice(2);
  if(!brief||!copy||!output)throw Error('Usage: node render-preview.mjs approved-brief.json copy.json output.html');
  writeFileSync(output,renderPreview(JSON.parse(readFileSync(brief,'utf8')),JSON.parse(readFileSync(copy,'utf8'))),{flag:'wx'});
 }catch(e){console.error(e.message);process.exitCode=1}
}
