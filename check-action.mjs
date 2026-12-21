import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';

const attr=(tag,key)=>new RegExp('(?:^|\\s)'+key+'\\s*=\\s*(["\x27])([^"\x27]*)\\1','i').exec(tag)?.[2];
const plain=s=>s.replace(/<[^>]*>/g,'').replace(/&quot;/g,'"').replace(/&#39;|&apos;/g,"'").replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&').trim();
export function checkAction(html, expected){
  const s=html.replace(/<!--[\s\S]*?-->|<(script|style)\b[^>]*>[\s\S]*?<\/\1\s*>/gi,'');
  const error=[];
  if(!['ar','en'].includes(expected?.language)||typeof expected?.ctaLabel!=='string'||!expected.ctaLabel.trim()||
     typeof expected?.ctaHref!=='string'||(!/^#[a-z][a-z0-9_-]*$/i.test(expected.ctaHref)&&!/^https:\/\//i.test(expected.ctaHref)))return ['Provide approved language, CTA text, and destination'];
  const root=s.match(/<html\b[^>]*>/i)?.[0]??'';
  if(attr(root,'lang')?.toLowerCase().split('-')[0]!==expected.language||attr(root,'dir')!==(expected.language==='ar'?'rtl':'ltr'))error.push('Page language or text direction does not match the brief');
  const links=[...s.matchAll(/(<a\b[^>]*>)([\s\S]*?)<\/a\s*>/gi)];
  const primary=links.filter(m=>attr(m[1],'data-primary-cta')==='true');
  if(!primary.length)error.push('Add one real primary link marked data-primary-cta="true"');
  if(primary.some(m=>attr(m[1],'href')!==expected.ctaHref||plain(m[2])!==expected.ctaLabel))error.push('Primary and repeated CTA must keep the approved text and destination');
  if(expected.ctaHref.startsWith('#')){
    const tags=s.match(/<[a-z][\w:-]*\b[^>]*>/gi)??[];
    const targets=tags.filter(t=>attr(t,'id')===expected.ctaHref.slice(1));
    if(targets.length!==1)error.push('Local CTA must point to exactly one existing element');
  }
  return error;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
 try{
  const [page,approval]=process.argv.slice(2);
  if(!page||!approval)throw Error('Usage: node check-action.mjs page.html approved-brief.json');
  const errors=checkAction(readFileSync(page,'utf8'),JSON.parse(readFileSync(approval,'utf8')));
  if(errors.length)throw Error(errors.join('\n'));
  console.log('PASS HTML direction, approved CTA, and unique local target. Browser keyboard/viewport checks are still required.');
 }catch(e){console.error(e.message);process.exitCode=1}
}
