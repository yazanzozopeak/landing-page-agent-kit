import assert from 'node:assert/strict';
import {mkdtempSync,rmSync,writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {test} from 'node:test';
import {checkPhoto} from './check-photo.mjs';
const smallPng=Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+a45sAAAAASUVORK5CYII=','base64');
const base={kind:'licensed-photo',file:'photo.png',creator:'Fixture photographer',license:'CC BY 4.0',licenseUrl:'https://creativecommons.org/licenses/by/4.0/',sourceUrl:'https://commons.wikimedia.org/wiki/File:Fixture-only.png',changes:'Resized for fixture',checkedOn:'2026-12-20'};
function run(row=base,tag='<img src="photo.png" alt="Fixture photo" width="1" height="1">',image=smallPng){
  const folder=mkdtempSync(join(tmpdir(),'photo-kit-'));
  try{const page=join(folder,'page.html');writeFileSync(page,tag);writeFileSync(join(folder,'photo.png'),image);return checkPhoto(page,{photos:[row]})}
  finally{rmSync(folder,{recursive:true,force:true})}
}
test('accepts documented primary licensed PNG',()=>assert.deepEqual(run(),[]));
test('accepts generated route with generator and terms',()=>assert.deepEqual(run({...base,kind:'ai-generated',generator:'Fixture generator',promptSummary:'Example skyline without people',usageTermsUrl:'https://creativecommons.org/publicdomain/zero/1.0/'}),[]));
test('missing generation terms or a placeholder license is not accepted',()=>{
 assert.ok(run({...base,kind:'ai-generated'}).some(x=>x.includes('usage terms')));
 assert.ok(run({...base,licenseUrl:'https://example.org/license'}).some(x=>x.includes('real source')));
});
test('file extension alone and SVG-only markup do not pass',()=>{
 assert.ok(run(base,undefined,Buffer.from('not an image')).some(x=>x.includes('not a PNG')));
 assert.ok(run(base,'<img src="drawing.svg" width="1" height="1" alt="Drawing">').some(x=>x.includes('no recorded PNG')));
});
test('rejects missing alt text or inaccurate dimensions',()=>{
 const errors=run(base,'<img src="photo.png" width="5" height="1" alt="">');
 assert.ok(errors.some(x=>x.includes('alt text')));
 assert.ok(errors.some(x=>x.includes('dimensions')));
});
