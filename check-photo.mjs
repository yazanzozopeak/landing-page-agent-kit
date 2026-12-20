import {readFileSync,realpathSync,statSync} from 'node:fs';
import {dirname,isAbsolute,relative,resolve,sep} from 'node:path';
import {pathToFileURL} from 'node:url';

const pngMagic=Buffer.from([137,80,78,71,13,10,26,10]);
const text=x=>typeof x==='string'&&x.trim().length>0&&!/^replace\b/i.test(x.trim());
const date=x=>{
  if(typeof x!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(x))return false;
  const parsed=new Date(x);
  return Number.isFinite(+parsed)&&parsed.toISOString().startsWith(x);
};
function secureLink(value){
  if(!text(value))return false;
  try{const u=new URL(value);return u.protocol==='https:'&&!u.username&&!u.password&&!/(^|\.)example\.(org|com|net)$/.test(u.hostname)&&u.hostname.includes('.')}catch{return false}
}
const attr=(tag,key)=>new RegExp('(?:^|\\s)'+key+'\\s*=\\s*["\x27]([^"\x27]*)["\x27]','i').exec(tag)?.[1];
function inspectPng(file,root){
  const target=realpathSync(resolve(root,file)), inside=relative(root,target);
  if(!inside||inside==='..'||inside.startsWith('..'+sep)||isAbsolute(inside)||!statSync(target).isFile())throw Error('PNG path is outside the page folder or is not a file');
  const b=readFileSync(target);
  if(b.length<33||!b.subarray(0,8).equals(pngMagic)||b.readUInt32BE(8)!==13||b.toString('ascii',12,16)!=='IHDR')throw Error('not a PNG header');
  const width=b.readUInt32BE(16),height=b.readUInt32BE(20);
  if(!width||!height)throw Error('invalid PNG dimensions');
  return {width,height};
}
export function checkPhoto(page,manifest){
  const html=readFileSync(page,'utf8'), root=realpathSync(dirname(resolve(page)));
  const tags=[...html.matchAll(/<img\b[^>]*>/gi)].map(m=>m[0]);
  const errors=[];
  if(!Array.isArray(manifest?.photos)||!manifest.photos.length)return ['manifest must record a photo'];
  let primaryCount=0;
  for(const row of manifest.photos){
    const file=row?.file;
    if(typeof file!=='string'||!/^(?:[\w-]+\/)*[\w-]+\.png$/i.test(file)){
      errors.push('photo must be a local relative .png path');continue;
    }
    if(!text(row.changes)||!date(row.checkedOn))errors.push(file+': record edits and a valid date');
    if(row.kind==='licensed-photo'){
      if(!text(row.creator)||!text(row.license)||!secureLink(row.sourceUrl)||!secureLink(row.licenseUrl))errors.push(file+': record photographer, real source, and license');
    }else if(row.kind==='ai-generated'){
      if(!text(row.generator)||!text(row.promptSummary)||!secureLink(row.usageTermsUrl))errors.push(file+': record generator, approved prompt summary, and usage terms');
    }else errors.push(file+': choose licensed-photo or ai-generated');
    try {
      const {width,height}=inspectPng(file,root);
      for(const tag of tags.filter(x=>attr(x,'src')===file)){
        primaryCount++;
        if(!text(attr(tag,'alt')))errors.push(file+': add meaningful alt text');
        if(attr(tag,'width')!==String(width)||attr(tag,'height')!==String(height))errors.push(file+': HTML dimensions must match the PNG');
      }
    }catch(e){errors.push(file+': '+e.message)}
  }
  if(!primaryCount)errors.push('no recorded PNG is used as an HTML img src');
  return errors;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [page,manifestFile]=process.argv.slice(2);
  try{
    if(!page||!manifestFile)throw Error('Usage: node check-photo.mjs path/to/page.html path/to/photo-sources.json');
    const errors=checkPhoto(page,JSON.parse(readFileSync(manifestFile,'utf8')));
    if(errors.length)throw Error(errors.join('\n'));
    console.log('PASS listed PNG header, primary img markup and photo record; verify browser decode and rights separately.');
  }catch(e){console.error(e.message);process.exitCode=1}
}
