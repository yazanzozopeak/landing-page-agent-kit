// The host supplies the permission decision over a trusted channel, not via model output.
import {readFileSync,existsSync} from 'node:fs';
import {dirname,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {validateIntake,createProposals} from './intake-gate.mjs';
import {validateJob,executePreviewJob,themeForPalette} from './run-preview.mjs';
import {validCopyRules} from './copy-coverage.mjs';
const clone=v=>structuredClone(v);
const fields=['eyebrow','lead','alt','sectionTitle','items'];
function safeCopy(value){
 return Object.fromEntries(fields.filter(k=>Object.hasOwn(value??{},k)).map(k=>[k,clone(value[k])]));
}
export async function agentPreview(jobPath,out,{approval,delegateDesign=false,generate,maxAttempts=3}={}){
 const full=resolve(jobPath), job=JSON.parse(readFileSync(full,'utf8'));
 delete job.copy;
 if(!job.intake||!validCopyRules(job.copyRules))throw Error('Complete the intake and approve three ordered copy roles first');
 const gap=validateIntake(job.intake,'propose');
 if(gap.length)throw Error(gap.join('; '));
 if(delegateDesign===true&&job.intake.selectedDirection==null){job.intake.selectedDirection='A';job.theme=themeForPalette(job.intake.paletteA);}
 const chosen=job.intake.selectedDirection;
 // --approved-ref is the operator signal. An embedded approval flag alone is not enough.
 if(typeof approval!=='string'||!approval.trim()||approval.length>200||job.intake.userApprovedPreview!==true||
   !['A','B'].includes(chosen)||!job.asset||Boolean(job.asset.localFile)===Boolean(job.asset.downloadUrl))
   return {result:'NEEDS_APPROVAL',proposals:createProposals(job.intake),requires:['Design selection','Exact asset and source approval'],wrotePreview:false};
 const fixedErrors=validateJob(job,{beforeCopy:true});
 if(fixedErrors.length)throw Error(fixedErrors.join('; '));
 if(typeof generate!=='function')throw Error('Supply a trusted model adapter');
 if(!Number.isInteger(maxAttempts)||maxAttempts<1||maxAttempts>3)throw Error('Use 1–3 attempts');
 const dest=resolve(out);
 if(existsSync(dest))throw Error('Choose a new output directory; nothing will be overwritten');
 const attempts=[];
 let errors=[];
 for(let n=1;n<=maxAttempts;n++){
   let copy;
   try{
     copy=safeCopy(await generate({attempt:n,language:job.intake.language,offer:job.intake.offer,audience:job.intake.audience,
       goal:job.intake.goal,title:job.title,photoDescription:job.intake.assetPlan,rules:clone(job.copyRules),errors:[...errors]}));
   }catch{
     errors=['invalid_model_output: return one JSON object with the requested fields'];
     attempts.push({attempt:n,status:'REJECTED',errors:[...errors]});continue;
   }
   errors=validateJob({...job,copy});
   if(errors.length){attempts.push({attempt:n,status:'REJECTED',errors:[...errors]});continue;}
   const report=await executePreviewJob({...job,copy},dirname(full),dest);
   attempts.push({attempt:n,status:'ACCEPTED'});
   return {result:report.result,attempts,copy,checks:report.checks};
 }
 return {result:'COPY_BLOCKED',attempts,wrotePreview:false};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
 try {
  const [job,out,...args]=process.argv.slice(2), allowed=new Set(['--model','--approved-ref','--delegate-design']), options={};
  if(!job||!out||args.length%2!==0)throw Error('Usage: node agent-preview.mjs job.json new-output [--model adapter.mjs --approved-ref reference --delegate-design yes]');
  for(let i=0;i<args.length;i+=2){const k=args[i];if(!allowed.has(k)||Object.hasOwn(options,k)||!args[i+1])throw Error('Invalid option '+k);options[k]=args[i+1];}
  if(options['--delegate-design']&&options['--delegate-design']!=='yes')throw Error('--delegate-design expects yes');
  let adapter;
  const result=await agentPreview(job,out,{approval:options['--approved-ref'],delegateDesign:options['--delegate-design']==='yes',generate:options['--model']?async request=>{
    adapter??=await import(pathToFileURL(resolve(options['--model'])).href);
    return adapter.generate(request);
  }:undefined});
  console.log(JSON.stringify(result,null,2));
  if(result.result!=='PREVIEW_READY')process.exitCode=result.result==='NEEDS_APPROVAL'?2:1;
 }catch(e){console.error('PREVIEW_BLOCKED: '+(e.stderr||e.message));process.exitCode=1;}
}
