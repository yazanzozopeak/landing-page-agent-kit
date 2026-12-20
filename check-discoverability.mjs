import assert from 'node:assert/strict';
import { existsSync,readFileSync,statSync } from 'node:fs';
import { dirname,resolve,relative } from 'node:path';
const [path='starter.html',mode='preview',expected]=process.argv.slice(2);
if(!['preview','release'].includes(mode)){console.error('Usage: node check-discoverability.mjs file.html preview|release [canonical]');process.exit(2)}
const html=readFileSync(path,'utf8');
const tags=(tag)=>[...html.matchAll(new RegExp('<'+tag+'\\b[^>]*>','gi'))].map(m=>m[0]);
const attr=(tag,key)=>new RegExp('(?:^|\\s)'+key+'\\s*=\\s*["\']([^"\']*)["\']','i').exec(tag)?.[1];
const meta=(key)=>tags('meta').filter(t=>(attr(t,'name')||attr(t,'property')||'').toLowerCase()===key).map(t=>attr(t,'content')||'');
const controls=meta('robots').concat(meta('googlebot'),meta('bingbot'));
const canon=tags('link').filter(t=>(attr(t,'rel')||'').toLowerCase().split(/\s+/).includes('canonical')).map(t=>attr(t,'href'));
const imgs=tags('img'), root=dirname(resolve(path));
const local=(src)=>{
 if(!src||/^[A-Za-z][A-Za-z0-9+.-]*:|^\/|[?#\\]/.test(src))return false;
 const file=resolve(root,src), rel=relative(root,file);
 return !!rel&&!rel.startsWith('..')&&existsSync(file)&&statSync(file).isFile();
};
function check(label,f){try{assert.ok(f());console.log('PASS '+label)}catch{console.error('FAIL '+label);process.exitCode=1}}
check('declared language and text direction',()=>!!attr(tags('html')[0]||'','lang')&&['ltr','rtl'].includes(attr(tags('html')[0]||'','dir')));
check('exactly one document title',()=>[...html.matchAll(/<title>\s*([^<]+)<\/title>/gi)].length===1);
check('exactly one nonempty description',()=>meta('description').length===1&&!!meta('description')[0].trim());
check('exactly one main heading inside the static document',()=>tags('h1').length===1&&tags('main').length===1);
check('actual direct answer in the visible static page',()=>/<p\b[^>]*\bdata-direct-answer(?:=["'][^"']*["'])?\s*>\s*[^<]{25,}<\/p>/.test(html));
check('at least one meaningful, existing, locally resolved image',()=>imgs.some(t=>local(attr(t,'src'))&&!!attr(t,'alt')?.trim()));
check('every bundled image has valid source and intrinsic dimensions',()=>imgs.every(t=>local(attr(t,'src'))&&/^[1-9]\d*$/.test(attr(t,'width')||'')&&/^[1-9]\d*$/.test(attr(t,'height')||'')&&attr(t,'alt')!==undefined));
check('first actual image is not lazy-loaded',()=>imgs.length>0&&attr(imgs[0],'loading')!=='lazy');
check('link-preview title and description are supplied',()=>['og:title','og:description'].every(k=>meta(k).length===1&&!!meta(k)[0].trim()));
if(mode==='preview')check('preview remains noindex and has no invented canonical',()=>controls.some(s=>/\bnoindex\b/i.test(s))&&canon.length===0);
else {
  check('release file has no HTML noindex directive',()=>!controls.some(s=>/\b(?:noindex|none)\b/i.test(s)));
  check('one self-canonical matching the provided HTTPS release URL',()=>{if(!expected||canon.length!==1)return false;const u=new URL(expected);return u.protocol==='https:'&&!u.username&&!u.password&&!u.hash&&u.href===expected&&canon[0]===u.href});
  check('release share image uses a real-form HTTPS URL (availability checked separately)',()=>{const i=meta('og:image');return i.length===1&&new URL(i[0]).protocol==='https:'});
}
console.log('Static checks only. Does not prove indexing, visibility in AI answers, ranking, or live HTTP headers.');
