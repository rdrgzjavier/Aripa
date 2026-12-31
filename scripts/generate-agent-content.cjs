/* Build deterministic public agent representations from sitemap canonical HTML.
 * No network, dependencies, third-party content or private input. Only head metadata changes.
 * node scripts/generate-agent-content.cjs [--check]
 */
'use strict';
const ORIGIN='https://aripa.es', ORG=ORIGIN+'/#organization', PERSON=ORIGIN+'/#javier-rodriguez', SITE=ORIGIN+'/#website';
const organization={
  '@type':'Organization','@id':ORG,name:'Aripa',url:ORIGIN+'/',logo:ORIGIN+'/assets/aripa-logo.png',
  description:'Consultoría digital para pymes: webs, visibilidad orgánica, conversión y procesos digitales más sencillos.',
  areaServed:{'@type':'Country',name:'España'},knowsLanguage:'es',
  sameAs:['https://www.linkedin.com/company/aripa/'],founder:{'@id':PERSON},
  hasOfferCatalog:{'@id':ORIGIN+'/servicios#catalogo'}
};
const website={'@type':'WebSite','@id':SITE,name:'Aripa',url:ORIGIN+'/',inLanguage:'es',publisher:{'@id':ORG}};
const person={'@type':'Person','@id':PERSON,name:'Javier Rodríguez de la Orden',jobTitle:'Fundador y consultor de optimización digital, CRO y growth',
  worksFor:{'@id':ORG},url:ORIGIN+'/sobre-aripa',sameAs:['https://www.linkedin.com/in/jro1'],
  knowsAbout:['CRO','UX/UI','Analítica digital','Comportamiento del usuario','Growth','Producto digital']};
const SCRIPT=/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;
const ENTITY={'amp':'&','lt':'<','gt':'>','quot':'"','apos':"'",'nbsp':' ','aacute':'á','eacute':'é','iacute':'í','oacute':'ó','uacute':'ú','Aacute':'Á','Eacute':'É','Iacute':'Í','Oacute':'Ó','Uacute':'Ú','ntilde':'ñ','Ntilde':'Ñ','uuml':'ü','Uuml':'Ü','iexcl':'¡','iquest':'¿','mdash':'—','ndash':'–','hellip':'…','copy':'©','rsquo':'’','lsquo':'‘','rdquo':'”','ldquo':'“'};
function decode(value){return String(value||'').replace(/&(#x[0-9a-f]+|#\d+|[A-Za-z]+);/gi,(all,key)=>{if(key[0]==='#'){let p=key[1].toLowerCase()==='x'?parseInt(key.slice(2),16):parseInt(key.slice(1),10);return p>0&&p<=0x10ffff?String.fromCodePoint(p):all;}return ENTITY[key]??all;});}
const tidy=s=>s.replace(/[ \t\r\n]+/g,' ').trim();
const inlineText=s=>tidy(s.replace(/(?:^|\n)\s*#{1,6}\s+([^\n]+)\n*/g,' $1: ').replace(/:\s*$/,''));
const attr=(s,k)=>{let v=s.match(new RegExp('\\b'+k+'\\s*=\\s*(?:"([^"]*)"|\\x27([^\\x27]*)\\x27|([^\\s>]+))','i'));return v?decode(v[1]??v[2]??v[3]):'';};
function absolute(h,canonical){
  h=decode(h).trim(); if(!h)return '';if(/^https?:\/\//i.test(h))return h.replace(/ /g,'%20');
  if(h.startsWith('//'))return 'https:'+h.replace(/ /g,'%20');
  if(/^[a-z][a-z0-9+.-]*:/i.test(h))return '';
  if(h.startsWith('#')||h.startsWith('?'))return canonical+h;
  let p=h.startsWith('/')?h:canonical.slice(ORIGIN.length).replace(/[^/]*$/,'')+h;
  let parts=[];for(const x of p.split('/')) {if(x==='..')parts.pop();else if(x!=='.')parts.push(x);}
  return ORIGIN+parts.join('/').replace(/ /g,'%20');
}
function pathFor(url){
 if(!url.startsWith(ORIGIN+'/')||/[?#]/.test(url))throw Error('Noncanonical sitemap URL: '+url);
 const p=url.slice(ORIGIN.length+1);if(p.split('/').some(s=>s==='.'||s==='..')||!/^[-a-z0-9/]*$/.test(p))throw Error('Invalid sitemap URL: '+url);
 return p===''?'index.html':p.endsWith('/')?p+'index.html':p+'.html';
}
function parsePage(html){
 const canonical=[...html.matchAll(/<link\b[^>]*>/gi)].filter(m=>attr(m[0],'rel')==='canonical').map(m=>attr(m[0],'href'));
 const desc=[...html.matchAll(/<meta\b[^>]*>/gi)].find(m=>attr(m[0],'name')==='description');
 const title=html.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i);
 const main=html.match(/<main\b[^>]*>[\s\S]*?<\/main>/i);
 const robots=[...html.matchAll(/<meta\b[^>]*>/gi)].find(m=>attr(m[0],'name')==='robots');
 if(canonical.length!==1||!title||!desc||!main||/noindex/i.test(attr(robots?.[0]||'','content')))throw Error('Missing/invalid canonical metadata/main/title');
 return {canonical:canonical[0],title:tidy(decode(title[1])),description:attr(desc[0],'content'),main:main[0]};
}
const VOID=new Set(['area','base','br','col','embed','hr','img','input','link','meta','param','source','track','wbr']);
const OMIT=new Set(['script','style','svg','canvas','noscript','template','iframe','video','audio','picture','form','input','textarea','select','option','dialog']);
function parseMarkup(s) {
  const root={tag:'root',attrs:'',children:[]}, stack=[root];
  const clean=s.replace(/<!--[\s\S]*?-->/g,'').replace(/<(?:script|style|svg|canvas|noscript|template|iframe|video|audio|picture|form|textarea|select|dialog)\b[^>]*>[\s\S]*?<\/(?:script|style|svg|canvas|noscript|template|iframe|video|audio|picture|form|textarea|select|dialog)>/gi,'');
  for(const token of clean.match(/<\/?[A-Za-z][^>]*>|[^<]+|</g)||[]){
    const m=token.match(/^<(\/?)([A-Za-z][\w:-]*)\b([^>]*)>/);
    if(!m){stack[stack.length-1].children.push(decode(token));continue;}
    const tag=m[2].toLowerCase();
    if(m[1]){for(let i=stack.length-1;i>0;i--)if(stack[i].tag===tag){stack.length=i;break;}continue;}
    const node={tag,attrs:m[3],children:[]};stack[stack.length-1].children.push(node);
    if(!VOID.has(tag)&&!m[3].endsWith('/'))stack.push(node);
  }
  return root;
}
const block=new Set(['main','section','article','div','aside','p','header','footer','address','figure','figcaption','details','dd','dt','dl','nav']);
function render(n,canonical){
  if(typeof n==='string')return n.replace(/\s+/g,' ');
  const {tag,attrs,children}=n, klass=attr(attrs,'class');
  if(OMIT.has(tag)||attr(attrs,'aria-hidden')==='true'||/(?:^|\s)(?:hidden|sr-only|material-symbols-outlined|material-icons)(?:\s|$)/.test(klass)||/(?:^|\s)hidden(?:\s|=|$)/.test(attrs)||tag==='nav'&&/ruta de navegación/i.test(attr(attrs,'aria-label')))return '';
  const c=()=>children.map(x=>render(x,canonical)).join('');
  if(/^h[1-6]$/.test(tag))return '\n\n'+'#'.repeat(Number(tag[1]))+' '+tidy(c())+'\n\n';
  if(tag==='summary')return '\n\n**'+tidy(c())+'**\n\n';
  if(tag==='a'){
    const raw=c(), label=inlineText(raw).replace(/\[/g,'\\[').replace(/\]/g,'\\]'), link=absolute(attr(attrs,'href'),canonical);const rendered=label&&link?'['+label+']('+link.replace(/\)/g,'%29')+')':label;return /(?:^|\n)\s*#{1,6}\s/.test(raw)?'\n\n'+rendered+'\n\n':rendered;
  }
  if(tag==='button'){const label=tidy(c());return label&&/solicitar análisis|hablemos|contact/i.test(label)?'['+label+']('+ORIGIN+'/#contacto)':'';}
  if(tag==='br')return ' ';
  if(tag==='hr')return '\n\n---\n\n';
  if(tag==='strong'||tag==='b')return '**'+tidy(c())+'**';
  if(tag==='em'||tag==='i')return '*'+tidy(c())+'*';
  if(tag==='code')return '\x60'+tidy(c()).replace(/\x60/g,"'")+'\x60';
  if(tag==='blockquote')return '\n\n> '+tidy(c())+'\n\n';
  if(tag==='img')return attr(attrs,'alt')?'\n\nImagen: '+attr(attrs,'alt')+'\n\n':'';
  if(tag==='li')return '\n- '+inlineText(c())+'\n';
  if(tag==='ul'||tag==='ol')return '\n'+c().trim()+'\n';
  if(tag==='table'){
    const rows=[]; function visit(a){if(typeof a==='string')return;if(a.tag==='tr'){let cells=a.children.filter(x=>typeof x!=='string'&&['td','th'].includes(x.tag));if(cells.length)rows.push(cells.map(x=>tidy(render(x,canonical)).replace(/\|/g,'\\|')));}else a.children.forEach(visit);}
    visit(n);const cols=Math.max(0,...rows.map(r=>r.length));if(!cols)return c();const line=r=>'| '+Array.from({length:cols},(_,i)=>r[i]||'').join(' | ')+' |';return '\n\n'+[line(rows[0]),line(Array(cols).fill('---')),...rows.slice(1).map(line)].join('\n')+'\n\n';
  }
  if(block.has(tag))return '\n\n'+c().trim()+'\n\n';
  return c();
}
function toMarkdown(main,canonical){
  const body=render(parseMarkup(main),canonical).replace(/[ \t]+\n/g,'\n').replace(/\n[ \t]+/g,'\n').replace(/\)\[/g,') [').replace(/\n{3,}/g,'\n\n').trim();
  if(!body||!/^\s*# /m.test(body))throw Error('No public H1 in '+canonical);
  return 'Fuente HTML canónica: '+canonical+'\n\n'+body+'\n';
}
function ownEntity(o){
 if(!o||typeof o!=='object')return false;
 return o['@id']===ORG||o['@id']===PERSON||o['@id']===SITE||
  o['@type']==='Organization'&&/^Aripa(?: Consulting)?$/i.test(o.name||'')||
  o['@type']==='WebSite'&&/^Aripa$/i.test(o.name||'')||
  o['@type']==='Person'&&/^Javier Rodríguez de la Orden$/i.test(o.name||'');
}
function cleanRefs(v){
 if(Array.isArray(v))return v.map(cleanRefs);
 if(!v||typeof v!=='object')return v;
 if(ownEntity(v)){
   if(v['@id']===PERSON||v['@type']==='Person')return {'@id':PERSON};
   if(v['@id']===SITE||v['@type']==='WebSite')return {'@id':SITE};
   return {'@id':ORG};
 }
 let o={};for(const [k,val] of Object.entries(v))o[k]=cleanRefs(val);
 if(o['@type']==='Article'){if(o.publisher)o.publisher={'@id':ORG};if(!o.isPartOf)o.isPartOf={'@id':SITE};}
 if(o['@type']==='Service'){o.areaServed=organization.areaServed;if(o.provider)o.provider={'@id':ORG};}
 return o;
}
function jsonScript(o){return '<script type="application/ld+json">\n'+JSON.stringify(o,null,2).replace(/</g,'\\u003c')+'\n</script>';}
const additionalServices=[
 ['diagnostico-conversion','Diagnóstico de conversión','Revisión del activo digital, principales frenos y oportunidades priorizadas.'],
 ['optimizacion-landing','Creación y mejora de webs','Diseño o mejora de páginas para facilitar consultas y ventas.'],
 ['auditoria-medicion','Auditoría de medición','Revisión de la instrumentación, eventos y datos para decidir con fiabilidad.'],
 ['sprint-optimizacion','Sprint de optimización','Implementación de mejoras concretas de negocio acordadas en alcance.']
];
function normalizeHead(html,canonical,mdUrl){
 let cut=html.indexOf('</head>');if(cut<0)throw Error('Missing head');
 const suffix=html.slice(cut);let head=html.slice(0,cut);
 head=head.replace(/<!-- aripa:agent-content:start -->[\s\S]*?<!-- aripa:agent-content:end -->\n?/g,'');
 const services=[];
 head=head.replace(SCRIPT,(all,source)=>{
   const x=JSON.parse(source);
   if(x['@graph']){
     let changed=false,items=[];
     for(const n of x['@graph']){if(ownEntity(n)||n['@id']===ORIGIN+'/servicios#catalogo'||additionalServices.some(s=>n['@id']===ORIGIN+'/servicios#'+s[0])){changed=true;continue;}
       const cooked=cleanRefs(n);if(JSON.stringify(n)!==JSON.stringify(cooked))changed=true;items.push(cooked);if(canonical===ORIGIN+'/servicios'&&cooked['@type']==='Service')services.push(cooked);}
     if(!items.length)return '';
     return changed?jsonScript({...x,'@graph':items}):all;
   }
   if(ownEntity(x))return '';
   const y=cleanRefs(x);if(canonical===ORIGIN+'/servicios'&&y['@type']==='Service')services.push(y);
   return JSON.stringify(x)===JSON.stringify(y)?all:jsonScript(y);
 });
 const graph=[organization,website,person];
 if(canonical===ORIGIN+'/servicios'){
   const extra=additionalServices.filter(([id])=>new RegExp('\\bid=["\\x27]'+id+'["\\x27]').test(suffix)).map(([id,name,description])=>({'@type':'Service','@id':ORIGIN+'/servicios#'+id,name,description,provider:{'@id':ORG},areaServed:organization.areaServed}));
   graph.push(...extra,{'@type':'OfferCatalog','@id':ORIGIN+'/servicios#catalogo',name:'Servicios de Aripa',itemListElement:[...services,...extra].map(s=>({'@type':'Offer',itemOffered:{'@id':s['@id']}}))});
 }
 // Normalize only whitespace adjacent to the managed block, never body or other inline scripts.
 head=head.trimEnd()+'\n<!-- aripa:agent-content:start -->\n'+jsonScript({'@context':'https://schema.org','@graph':graph})+'\n<link rel="alternate" type="text/markdown" href="'+mdUrl+'">\n<link rel="describedby" type="text/plain" href="'+ORIGIN+'/llms.txt">\n<!-- aripa:agent-content:end -->\n';
 return head+suffix;
}
function generate(files){
 const urls=[...files['sitemap.xml'].matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>decode(m[1]));
 if(!urls.length||new Set(urls).size!==urls.length)throw Error('Missing or duplicate sitemap URLs');
 const result={},rows=[];
 for(const canonical of urls){
   const path=pathFor(canonical), html=files[path]; if(!html)throw Error('Missing '+path);
   const p=parsePage(html);if(p.canonical!==canonical)throw Error('Canonical mismatch '+path);
   const mdPath=path.replace(/\.html$/,'.md'),mdUrl=ORIGIN+'/'+mdPath;
   let out=normalizeHead(html,canonical,mdUrl);
   if(out.slice(out.indexOf('</head>'))!==html.slice(html.indexOf('</head>')))throw Error('Body modified: '+path);
   result[path]=out;
   result[mdPath]=toMarkdown(p.main,canonical);
   rows.push({...p,path,mdPath,mdUrl});
 }
 const llmsBase=files['llms.txt'].split('\n## Alternativas Markdown (generadas desde el sitemap)\n')[0].trimEnd();
 result['llms.txt']=llmsBase+'\n\n## Alternativas Markdown (generadas desde el sitemap)\n- [Contenido completo]('+ORIGIN+'/llms-full.txt): representación textual de las páginas indexables.\n'+rows.map(p=>'- ['+p.title.replace(/[\[\]]/g,'')+']('+p.mdUrl+'): equivalente de '+p.canonical).join('\n')+'\n';
 result['llms-full.txt']='# Aripa | Contenido público consolidado\n\nFuente principal: '+ORIGIN+'/\nÍndice: '+ORIGIN+'/llms.txt\n\n'+rows.map(p=>result[p.mdPath].trimEnd()).join('\n\n---\n\n')+'\n';
 const managedStart='\n# BEGIN generated agent headers';
 const headersBase=files['_headers'].split(managedStart)[0].trimEnd();
 result['_headers']=headersBase+managedStart+'\n# Rebuild with node scripts/generate-agent-content.cjs; noindex applies ONLY to alternate files.\n'+rows.map(p=>'/'+p.mdPath+'\n  Content-Type: text/markdown; charset=utf-8\n  X-Robots-Tag: noindex, follow\n  Link: <'+p.canonical+'>; rel="canonical"').join('\n\n')+'\n\n/llms-full.txt\n  Content-Type: text/plain; charset=utf-8\n  X-Robots-Tag: noindex, follow\n# END generated agent headers\n';
 if(result['_headers'].split('\n').filter(l=>l.startsWith('/')).length>100)throw Error('Cloudflare Pages header rule limit; review patterns before release');
 result['robots.txt']=files['robots.txt'].includes('User-agent: OAI-SearchBot\n')?files['robots.txt']:files['robots.txt'].replace('User-agent: ChatGPT-User','User-agent: OAI-SearchBot\nAllow: /\nUser-agent: ChatGPT-User');
 return result;
}
module.exports={generate,pathFor,parsePage,toMarkdown};
if(typeof require!=='undefined'&&require.main===module){
 const fs=require('node:fs'),path=require('node:path');
 const root=path.resolve(__dirname,'..'),files={};
 for(const n of ['sitemap.xml','llms.txt','_headers','robots.txt'])files[n]=fs.readFileSync(path.join(root,n),'utf8');
 for(const m of files['sitemap.xml'].matchAll(/<loc>(.*?)<\/loc>/g)){const p=pathFor(decode(m[1]));files[p]=fs.readFileSync(path.join(root,p),'utf8');}
 const output=generate(files);
 const priorHeaders=files['_headers'].split('\n# BEGIN generated agent headers')[1]||'';
 const stale=[...priorHeaders.matchAll(/^\/([-a-z0-9/]+\.md)$/gm)].map(m=>m[1]).filter(p=>!Object.prototype.hasOwnProperty.call(output,p)&&fs.existsSync(path.join(root,p)));
 for(const p of stale){const old=fs.readFileSync(path.join(root,p),'utf8');const canonical=ORIGIN+'/'+p.replace(/(?:\/)?index\.md$|\.md$/,match=>match==='index.md'?'':match==='/index.md'?'/':'');if(!old.startsWith('Fuente HTML canónica: '+canonical+'\n'))throw Error('Stale Markdown not recognized: '+p);}
 const changed=Object.entries(output).filter(([p,v])=>!fs.existsSync(path.join(root,p))||fs.readFileSync(path.join(root,p),'utf8')!==v);
 if(process.argv.includes('--check')){if(changed.length||stale.length){console.error('Regenerate: '+[...changed.map(x=>x[0]),...stale.map(p=>'retire '+p)].join(', '));process.exitCode=1;}}
 else {for(const [p,v] of changed)fs.writeFileSync(path.join(root,p),v,'utf8');for(const p of stale)fs.unlinkSync(path.join(root,p));}
 console.log('Agent content: '+Object.keys(output).filter(k=>k.endsWith('.md')).length+' pages; '+changed.length+' files changed.');
}
