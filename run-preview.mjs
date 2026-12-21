import {execFile} from 'node:child_process';
import {promisify} from 'node:util';
import {existsSync,mkdtempSync,readFileSync,realpathSync,renameSync,rmSync,statSync,writeFileSync} from 'node:fs';
import {dirname,isAbsolute,join,relative,resolve,sep} from 'node:path';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {createWriteStream} from 'node:fs';
import {Readable,Transform} from 'node:stream';
import {pipeline} from 'node:stream/promises';
import {validateIntake} from './intake-gate.mjs';
import {renderPreview} from './render-preview.mjs';
import {checkAction} from './check-action.mjs';
import {checkPhoto} from './check-photo.mjs';
import {verifyInBrowser} from './preview-browser.mjs';
import {checkCopyCoverage} from './copy-coverage.mjs';

const run=promisify(execFile), here=dirname(fileURLToPath(import.meta.url));
const budget=10*1024*1024;
const palettes={sage:['#F5F1E5','#205842','#FFFFFF'],ink:['#F4F6FB','#264877','#FFFFFF']};
export const themeForPalette=p=>Object.keys(palettes).find(k=>palettes[k].every((v,i)=>String(p?.[['surface','accent','buttonText'][i]]??'').toUpperCase()===v));
const text=(v,n=350)=>typeof v==='string'&&v.trim().length>0&&v.length<=n&&!/^replace\b/i.test(v);
const link=v=>{try{const u=new URL(v);return u.protocol==='https:'&&!u.username&&!u.password&&u.hostname.includes('.');}catch{return false;}};
function approvedBrief(job){
  const i=job.intake,a=job.asset;
  return {userApprovedPreview:true,language:i.language,title:job.title,ctaLabel:i.ctaLabel,ctaHref:i.ctaHref,theme:job.theme,photo:{file:'hero.png',width:a.width,height:a.height,credit:a.credit,creditUrl:a.sourceUrl,license:a.license,licenseUrl:a.licenseUrl,generated:a.kind==='ai-generated'}};
}
export function validateJob(job,{beforeCopy=false}={}){
  const i=job?.intake;
  const errors=validateIntake(i,'build');
  if(errors.length)return errors;
  const a=job?.asset, p=i['palette'+i.selectedDirection];
  const expected=palettes[job.theme];
  if(!expected||themeForPalette(p)!==job.theme)errors.push('Selected palette must match the supported preview theme');
  if(!['ar','en'].includes(i.language)||i.direction!==(i.language==='ar'?'rtl':'ltr'))errors.push('Use Arabic RTL or English LTR consistently');
  if(!/^#[a-z][a-z0-9_-]*$/i.test(i.ctaHref)||!text(job.title,100))errors.push('Preview needs an approved title and local CTA fragment');
  if(!a||!['licensed-photo','ai-generated'].includes(a.kind)||!text(a.credit,160)||!link(a.sourceUrl)||!link(a.licenseUrl)||!text(a.license,60)||!/^\d{4}-\d{2}-\d{2}$/.test(a.checkedOn??''))errors.push('Photo source, kind and rights record required');
  if(a?.kind==='ai-generated'&&(!a.localFile||!text(a.generator)||!text(a.promptSummary)||!link(a.usageTermsUrl)))errors.push('Generated image requires a local export, generator, prompt summary and terms URL');
  if(!a||Boolean(a.localFile)===Boolean(a.downloadUrl))errors.push('Supply one approved asset: a local file OR a direct public image URL');
  if(a?.downloadUrl){
    if(a.kind!=='licensed-photo'||!link(a.downloadUrl))errors.push('Remote asset must be an approved licensed HTTPS photo');
    else {const u=new URL(a.downloadUrl);if(u.hostname!=='upload.wikimedia.org'||!u.pathname.startsWith('/wikipedia/')||u.search||u.hash||u.port)errors.push('Remote fetch supports direct Wikimedia image files only');}
  }
  if(![640,768].includes(a?.width)||![400,480].includes(a?.height))errors.push('Choose a supported photo width and height');
  if(beforeCopy)return errors;
  if(!job?.copy||typeof job.copy.sectionTitle!=='string')errors.push('Agent copy with section title required');
  if(typeof job?.copy?.sectionTitle==='string'&&typeof job?.title==='string'&&job.copy.sectionTitle.toLowerCase().trim()===job.title.toLowerCase().trim())errors.push('Checklist title must differ from the main title');
  if(typeof job?.copy?.lead==='string'&&typeof job?.title==='string'&&job.copy.lead.toLowerCase().trim()===job.title.toLowerCase().trim())errors.push('Lead sentence must not repeat the main title');
  if(job.copyRules!==undefined)errors.push(...checkCopyCoverage(job.copy,job.copyRules));
  if(!errors.length){try{renderPreview(approvedBrief(job),job.copy);}catch(e){errors.push(e.message);}}
  return errors;
}
async function inputPhoto(a,parent,stage){
  if(a.localFile){
    const real=realpathSync(resolve(parent,a.localFile)), path=relative(parent,real);
    if(!path||path==='..'||path.startsWith('..'+sep)||isAbsolute(path)||!statSync(real).isFile()||statSync(real).size>budget)throw Error('Use an approved local image inside the job folder under 10 MiB');
    return real;
  }
  const r=await fetch(a.downloadUrl,{redirect:'error',signal:AbortSignal.timeout(45000),headers:{'User-Agent':'LandingPageAgentKit/1.0 (local noncommercial preview)'}});
  if(!r.ok||!/^image\/(jpeg|png)(?:;|$)/i.test(r.headers.get('content-type')??'')||Number(r.headers.get('content-length'))>budget||!r.body)throw Error('Approved photo download failed size or image check');
  let size=0;
  const limit=new Transform({transform(chunk,_e,cb){size+=chunk.length;cb(size>budget?Error('Image exceeds 10 MiB'):null,chunk);}});
  const local=join(stage,'source-image');
  await pipeline(Readable.fromWeb(r.body),limit,createWriteStream(local,{flags:'wx'}));
  return local;
}
const json=(p,v)=>writeFileSync(p,JSON.stringify(v,null,2)+'\n',{flag:'wx'});
export async function executePreview(jobFile,output){
  return executePreviewJob(JSON.parse(readFileSync(jobFile,'utf8')),dirname(resolve(jobFile)),output);
}
export async function executePreviewJob(job,jobFolder,output){
  const errs=validateJob(job);
  if(errs.length)throw Error(errs.join('\n'));
  const dest=resolve(output);
  if(existsSync(dest))throw Error('Choose a new output directory; nothing will be overwritten');
  const parent=realpathSync(jobFolder), stage=mkdtempSync(join(dirname(dest),'.preview-'));
  try{
    const a=job.asset, source=await inputPhoto(a,parent,stage);
    const sig=readFileSync(source).subarray(0,8).toString('hex');
    if(!sig.startsWith('ffd8ff')&&sig!=='89504e470d0a1a0a')throw Error('Photo bytes must be JPEG or PNG');
    const convert=process.env.IMAGE_MAGICK_EXE||'magick';
    const limits=['-limit','memory','192MiB','-limit','map','256MiB','-limit','area','64MP','-limit','disk','256MiB','-limit','thread','2'];
    const {stdout}=await run(convert,[...limits,source+'[0]','-auto-orient','-format','%w %h','info:'],{timeout:18000});
    const [w,h]=stdout.trim().split(/\s+/).map(Number);
    if(!(w>=a.width&&h>=a.height))throw Error('Approved photo is too small; PNG would be upscaled');
    const image=join(stage,'hero.png');
    await run(convert,[...limits,source+'[0]','-auto-orient','-resize',`${a.width}x${a.height}^`,'-gravity','center','-extent',`${a.width}x${a.height}`,'-strip','-define','png:compression-level=9',image],{timeout:20000});
    if(statSync(image).size>600*1024)throw Error('Prepared PNG exceeds the 600 KiB preview image budget');
    if(a.downloadUrl)rmSync(source);
    const brief=approvedBrief(job);
    const record={photos:[{file:'hero.png',kind:a.kind,creator:a.credit,sourceUrl:a.sourceUrl,license:a.license,licenseUrl:a.licenseUrl,checkedOn:a.checkedOn,changes:`Center crop to ${a.width}×${a.height}, stripped metadata, optimized PNG`,...(a.kind==='ai-generated'?{generator:a.generator,promptSummary:a.promptSummary,usageTermsUrl:a.usageTermsUrl}:{})}]};
    const page=join(stage,'index.html'), html=renderPreview(brief,job.copy);
    writeFileSync(page,html,{flag:'wx'});
    json(join(stage,'photo-sources.json'),record);
    json(join(stage,'approved-brief.json'),brief);
    const staticErrors=[...checkAction(html,brief),...checkPhoto(page,record)];
    if(staticErrors.length)throw Error(staticErrors.join('\n'));
    const {stdout:discovery}=await run(process.execPath,[join(here,'check-discoverability.mjs'),page,'preview'],{timeout:20000});
    const browser=await verifyInBrowser(stage,brief);
    const report={result:'PREVIEW_READY',checks:{action:'PASS',photo:'PASS',copyCoverage:job.copyRules?'PASS':'NOT_REQUESTED',discoverability:discovery.trim().split('\n'),browser}};
    json(join(stage,'report.json'),report);
    if(existsSync(dest))throw Error('Output path appeared during run; refusing to overwrite it');
    renameSync(stage,dest);
    return report;
  }catch(e){rmSync(stage,{recursive:true,force:true});throw e;}
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [job,out]=process.argv.slice(2);
  try{
    if(!job||!out)throw Error('Usage: node run-preview.mjs approved-job.json new-output-dir');
    const report=await executePreview(job,out);
    console.log(JSON.stringify(report,null,2));
  }catch(e){console.error('PREVIEW_BLOCKED: '+(e.stderr||e.message));process.exitCode=1;}
}
