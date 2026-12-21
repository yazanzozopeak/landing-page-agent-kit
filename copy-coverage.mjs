// User/host-owned requirements. These checks are editorial heuristics, not semantic proof.
const terms=s=>s.normalize('NFKC').toLowerCase().replace(/[\u0640\p{M}]/gu,'').replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').match(/[\p{L}\p{N}]+/gu)??[];
const phrase=(words,pattern)=>pattern.length>0&&words.some((_,i)=>pattern.every((p,j)=>words[i+j]===p||(/^[\u0600-\u06ff]/.test(p)&&['ال','و','وال','لل','بال'].some(prefix=>words[i+j]===prefix+p))));
const schema=rules=>Array.isArray(rules)&&rules.length===3&&rules.every(r=>r&&typeof r.id==='string'&&/^[a-z][a-z0-9_-]{0,31}$/.test(r.id)&&Array.isArray(r.anyOf)&&r.anyOf.length>=2&&r.anyOf.length<=12&&r.anyOf.every(p=>typeof p==='string'&&p.length<=90&&terms(p).length>0)&&new Set(r.anyOf.map(p=>terms(p).join(' '))).size===r.anyOf.length)&&new Set(rules.map(r=>r.id)).size===3;
export const validCopyRules=schema;
export function checkCopyCoverage(copy,rules){
  if(!schema(rules))return ['invalid_copy_rules: provide three ordered roles with distinct IDs and at least two distinct approved phrases each'];
  if(!Array.isArray(copy?.items)||copy.items.length!==3||copy.items.some(v=>typeof v!=='string'))return ['invalid_items: provide exactly three text entries'];
  const tokens=copy.items.map(terms), patterns=rules.map(r=>r.anyOf.map(terms));
  const matches=tokens.map(words=>patterns.map(ps=>ps.some(p=>phrase(words,p))));
  const failures=[];
  for(let i=0;i<3;i++){
    if(!matches[i][i])failures.push('missing_concept: '+rules[i].id+' in item '+(i+1));
    for(let j=0;j<i;j++){
      const a=new Set(tokens[i]), b=new Set(tokens[j]);
      const union=new Set([...a,...b]).size, overlap=[...a].filter(x=>b.has(x)).length;
      // Catch a repeated earlier role in a later row missing its own required role.
      if((union&&overlap/union>=0.65)||(matches[i][j]&&matches[j][j]&&!matches[i][i]))
        failures.push('duplicate_item: '+(j+1)+' and '+(i+1));
    }
  }
  return failures;
}
