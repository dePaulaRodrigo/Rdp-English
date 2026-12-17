// Aplica opções novas a partir de um JSON {"lição":{"exercício":{"item":[opções]}}}; confere que a certa não mudou e soma 1 ao rev. Uso: node tools/distratores-aplicar.cjs arquivo.json
// node apply.js file.json  — {"lesson":{"exid":{"itemIndex":[opts...]}}} ; correct answer must stay at same index a
const fs=require("fs"),path=require("path").join(__dirname,"..","lessons")+"/";const L={};global.addLesson=o=>L[o.id]=o;
const R=JSON.parse(fs.readFileSync(process.argv[2],"utf8")); let n=0;
for(const id in R){ let src=fs.readFileSync(path+id+".js","utf8"); eval(src); const l=L[id];
 for(const exid in R[id]){ const ex=l.exercises.find(e=>e.id===exid); if(!ex) throw id+" no ex "+exid;
  for(const k in R[id][exid]){ const it=ex.items[+k], nu=R[id][exid][k];
   if(nu.length!==it.o.length) throw `${id} ${exid} ${k}: option count`;
   if(nu[it.a]!==it.o[it.a]) throw `${id} ${exid} ${k}: correct option changed: ${nu[it.a]} vs ${it.o[it.a]}`;
   const old="o:"+JSON.stringify(it.o);
   if(src.split(old).length===2) src=src.replace(old,"o:"+JSON.stringify(nu));
   else { // whitespace-tolerant
     const esc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"); const re=new RegExp("o:\\s*\\[\\s*"+it.o.map(o=>esc(JSON.stringify(o))).join("\\s*,\\s*")+"\\s*\\]");
     const m=src.match(re); if(!m) throw `${id} ${exid} ${k}: source not found`; src=src.replace(re,"o:"+JSON.stringify(nu)); }
   n++; }
  // rev bump
  const hre=new RegExp(`(\\{\\s*id:"${exid}",)([^\\n]*)`); const m=src.match(hre); if(!m) throw id+" header "+exid;
  if(/rev:\d+/.test(m[2])) src=src.replace(hre,(a,b,c)=>b+c.replace(/rev:(\d+)/,(x,d)=>"rev:"+(+d+1)));
  else src=src.replace(hre,(a,b,c)=>b+" rev:"+((ex.rev||0)+1)+","+c);
 }
 fs.writeFileSync(path+id+".js",src); }
console.log("items changed",n);
