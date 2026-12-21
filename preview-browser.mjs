import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {join} from 'node:path';

async function browserInstance(){
  if(process.env.CHROMIUM_EXECUTABLE){
    const {chromium}=await import('playwright-core');
    return chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE,headless:true});
  }
  let launchError;
  try{
    const {chromium}=await import('playwright');
    return await chromium.launch({headless:true});
  }catch(e){launchError=e;}
  try{
    const [{chromium},{default:bundle}]=await Promise.all([import('playwright-core'),import('@sparticuz/chromium')]);
    return await chromium.launch({executablePath:await bundle.executablePath(),args:bundle.args,headless:true});
  }catch{
    throw Error('Browser required: install Playwright with Chromium, or configure the documented local Chromium backend.',{cause:launchError});
  }
}

export async function verifyInBrowser(dir,brief){
  const browser=await browserInstance();
  const results=[];
  try{
    for(const [width,height] of [[320,640],[390,844],[1280,900]]){
      const page=await browser.newPage({viewport:{width,height},deviceScaleFactor:1});
      const exterior=[],errors=[];
      await page.route(/^https?:\/\//,r=>{exterior.push(r.request().url());return r.abort();});
      page.on('pageerror',e=>errors.push(String(e)));
      try{
        await page.goto(pathToFileURL(join(dir,'index.html')).href,{timeout:15000});
        const result=await page.evaluate(async({anchor})=>{
          const image=document.querySelector('img'), action=document.querySelector('[data-primary-cta=true]');
          const target=document.getElementById(anchor.slice(1));
          await image.decode();
          await document.fonts.ready;
          const heading=document.querySelector('h1');
          const epsilon=0.75;
          const textRects=element=>{
            const range=document.createRange();
            range.selectNodeContents(element);
            return [...range.getClientRects()].filter(r=>r.width>epsilon&&r.height>epsilon);
          };
          const fit=(rects,element)=>{
            if(!rects.length||!element.checkVisibility({opacityProperty:true,visibilityProperty:true}))return false;
            let left=0,top=0,right=innerWidth,bottom=innerHeight;
            for(let parent=element;parent&&parent!==document.documentElement;parent=parent.parentElement){
              const style=getComputedStyle(parent);
              const bounds=parent.getBoundingClientRect();
              if(style.overflowX!=='visible'){
                left=Math.max(left,bounds.left+parent.clientLeft);
                right=Math.min(right,bounds.left+parent.clientLeft+parent.clientWidth);
              }
              if(style.overflowY!=='visible'){
                top=Math.max(top,bounds.top+parent.clientTop);
                bottom=Math.min(bottom,bounds.top+parent.clientTop+parent.clientHeight);
              }
            }
            return rects.every(r=>r.left>=left-epsilon&&r.right<=right+epsilon&&r.top>=top-epsilon&&r.bottom<=bottom+epsilon);
          };
          const intersects=(a,b)=>Math.min(a.right,b.right)-Math.max(a.left,b.left)>epsilon&&Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)>epsilon;
          const headingLines=heading?textRects(heading):[], actionLines=textRects(action);
          const ctaBox=action.getBoundingClientRect();
          const lead=heading?.parentElement.querySelector('.lead');
          const neighbours=[['lead',lead?textRects(lead):[]],['hero photo',[image.getBoundingClientRect()]]];
          const mobileLayout=innerWidth===320?{
            headingUnclipped:!!heading&&fit(headingLines,heading),
            ctaLabelUnclipped:fit(actionLines,action),
            overlaps:[
              ...neighbours.flatMap(([label,rects])=>[
                ...(headingLines.some(a=>rects.some(b=>intersects(a,b)))?['h1 / '+label]:[]),
                ...(rects.some(b=>intersects(ctaBox,b))?['CTA / '+label]:[]),
              ]),
              ...(headingLines.some(a=>intersects(a,ctaBox))?['h1 / CTA']:[]),
            ],
          }:null;
          const a=action.getBoundingClientRect();
          return {lang:document.documentElement.lang,dir:document.documentElement.dir,ctaLabel:action.textContent.trim(),ctaHeight:a.height,ctaInFirstScreen:a.top>=0&&a.bottom<=innerHeight&&a.left>=0&&a.right<=innerWidth,overflow:document.documentElement.scrollWidth>innerWidth,mobileLayout,photo:[image.naturalWidth,image.naturalHeight],hasTarget:!!target,checkboxes:target?.querySelectorAll('input[type=checkbox]').length??0};
        },{anchor:brief.ctaHref});
        await page.keyboard.press('Tab');
        const visibleFocus=await page.evaluate(()=>document.activeElement.matches('[data-primary-cta=true]')&&getComputedStyle(document.activeElement).outlineStyle!=='none');
        await page.keyboard.press('Enter');
        const reachesTarget=await page.evaluate(anchor=>document.activeElement.id===anchor.slice(1)&&location.hash===anchor,brief.ctaHref);
        await page.keyboard.press('Tab');
        await page.keyboard.press('Space');
        const togglesItem=await page.locator('section input:checked').count()===1;
        assert.deepEqual([result.lang,result.dir],[brief.language,brief.language==='ar'?'rtl':'ltr']);
        assert.equal(result.ctaLabel,brief.ctaLabel);assert.ok(result.ctaHeight>=44);
        if(result.mobileLayout){
          const {headingUnclipped,ctaLabelUnclipped,overlaps}=result.mobileLayout;
          assert.ok(headingUnclipped,'h1 text is hidden or clipped');
          assert.ok(ctaLabelUnclipped,'primary CTA label is hidden or clipped');
          assert.deepEqual(overlaps,[],'hero elements overlap: '+overlaps.join(', '));
        }
        assert.ok(result.ctaInFirstScreen&&!result.overflow&&result.hasTarget);
        assert.deepEqual(result.photo,[brief.photo.width,brief.photo.height]);
        assert.equal(result.checkboxes,3);assert.ok(visibleFocus&&reachesTarget&&togglesItem);
        assert.equal(errors.length,0);assert.equal(exterior.length,0);
        if(width!==320)await page.screenshot({path:join(dir,`preview-${width}.png`),fullPage:true,timeout:10000});
        results.push({viewport:[width,height],...result,visibleFocus,reachesTarget,togglesItem,outbound:exterior.length,errors:errors.length});
      }catch(error){throw Error(`Chromium viewport ${width}×${height} failed: ${error.message}`);}
      finally{await page.close();}
    }
    return {version:browser.version(),results};
  }finally{await browser.close();}
}
