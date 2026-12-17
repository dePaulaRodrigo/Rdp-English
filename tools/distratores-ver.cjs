// Mostra o texto e os itens de múltipla escolha marcados em tools/distratores-longos.txt para um texto. Uso: node tools/distratores-ver.cjs <set> [caracteres do texto]. * = certa é visivelmente a mais longa.
// node dump.js <set-prefix> [maxTextChars]
const fs=require("fs"),path=require("path").join(__dirname,"..")+"/";const L={};global.addLesson=o=>L[o.id]=o;
const set=process.argv[2], max=+process.argv[3]||2500;
const list=fs.readFileSync(path+"tools/distratores-longos.txt","utf8").split("\n").filter(l=>l.startsWith(set+"-")&&l.includes("›"));
const byLesson={}; for(const line of list){const [id,rest]=line.split(" › "); (byLesson[id]=byLesson[id]||[]).push(rest.split(" (")[0]);}
for(const id of Object.keys(byLesson)){ eval(fs.readFileSync(path+"lessons/"+id+".js","utf8")); const l=L[id];
 const t=(typeof l.explanation==="string"?l.explanation:(l.explanation.en||l.explanation.pt)).replace(/<[^>]+>/g," ").replace(/\s+/g," ").trim();
 console.log(`\n##### ${id} TEXT: ${t.slice(0,max)}`);
 for(const exid of byLesson[id]){ const ex=l.exercises.find(e=>e.id===exid); console.log(`== ${id} › ${exid}`);
  ex.items.forEach((it,i)=>{ const n=it.o.map(o=>o.length),c=n[it.a],ot=Math.max(...n.filter((_,j)=>j!==it.a)); const lg=c>=ot*1.25&&c-ot>=4; console.log(`${i}${lg?"*":" "} ${it.q} || ${it.o.map((o,j)=>(j===it.a?"✓":"")+o).join(" | ")}`); }); } }
