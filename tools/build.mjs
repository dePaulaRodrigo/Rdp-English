// Gera lessons/catalog.js a partir dos arquivos lessons/*.js e confere erros de conteúdo.
// Uso: node tools/build.mjs   (rodar sempre que uma lição for criada ou alterada)
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import crypto from "node:crypto";

const ROOT = path.join(path.dirname(new URL(import.meta.url).pathname), "..");
const DIR = path.join(ROOT, "lessons");
const AUDIO = path.join(ROOT, "audio");
// Áudios: audio/<id-da-lição>/<id-do-exercício>-<n>.mp3 (n = número do item ou da fala, a partir de 1).
const audioOf = (lid, eid) => {
  const d = path.join(AUDIO, lid); if (!fs.existsSync(d)) return [];
  return fs.readdirSync(d).map(f => f.match(new RegExp("^" + eid + "-(\\d+)\\.mp3$"))).filter(Boolean).map(m => +m[1]).sort((a, b) => a - b);
};
const script = [];   // roteiro de gravação (audio/_roteiro.md)
const files = fs.readdirSync(DIR).filter(f => f.endsWith(".js") && f !== "catalog.js" && !f.startsWith("_")).sort();
const PARTS = JSON.parse(fs.readFileSync(path.join(DIR, "_parts.json"), "utf8"));
// Áreas do Inglês Profissional (e especialidades). Lição de Inglês Cotidiano usa area:"Inglês Cotidiano".
const FIELDS = JSON.parse(fs.readFileSync(path.join(DIR, "_fields.json"), "utf8"));
const errors = [];
const err = (f, m) => errors.push(`${f}: ${m}`);
const catalog = [];
const LESSONS = {};   // lições carregadas, para os avisos depois das verificações
// Texto simples ou bilíngue {pt, en}: o bilíngue precisa das duas versões.
const textOk = v => typeof v === "string" ? v.trim() !== "" : !!(v && typeof v === "object" && v.pt && v.en);
// Palavras já conferidas das opções de resposta (regra do Rodrigo, 26/12/2026: toda palavra que o aluno vê nos exercícios existe).
const WORDS_FILE = path.join(ROOT, "tools", "palavras.txt");
const WORDS = new Set(fs.readFileSync(WORDS_FILE, "utf8").split(/\r?\n/).filter(w => w && !w.startsWith("#")));
const wordsOf = s => String(s).toLowerCase().replace(/’/g, "'").match(/\p{L}+(?:'\p{L}+)*/gu) || [];
const checkWords = (where, list) => list.forEach(o => wordsOf(o).forEach(w => {
  if (!WORDS.has(w)) err(where, `palavra nova nas opções: "${w}" (em "${o}"). Se ela existe, acrescente-a a tools/palavras.txt; se não existe, troque a opção`);
}));
const ids = new Set();
// Títulos das seções da explicação (<h3>), em todos os idiomas, para a busca do site.
// Os que se repetem em muitas lições ("Cuidado", "Quando usar") saem depois do laço: não ajudam a achar nada.
const headingsOf = expl => {
  const html = typeof expl === "string" ? expl : Object.values(expl || {}).join("\n");
  const out = [];
  for (const m of html.matchAll(/<h3[^>]*>([\s\S]*?)<\/h3>/g)) {
    const h = m[1].replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();
    if (h && !out.includes(h)) out.push(h);
  }
  return out;
};
const KW_MAX_LESSONS = 4;

for (const f of files) {
  const src = fs.readFileSync(path.join(DIR, f), "utf8");
  let L = null;
  try { vm.runInNewContext(src, { addLesson: o => { L = o; } }, { filename: f }); }
  catch (e) { err(f, "erro de sintaxe — " + e.message); continue; }
  if (!L) { err(f, "não chama addLesson(...)"); continue; }
  LESSONS[L.id] = L;
  if (L.id + ".js" !== f) err(f, `id "${L.id}" diferente do nome do arquivo`);
  if (!/^[a-z0-9-]+$/.test(L.id || "")) err(f, "id só pode ter letras minúsculas, números e hífens");
  if (ids.has(L.id)) err(f, `id repetido "${L.id}"`); ids.add(L.id);
  for (const k of ["title", "area", "level", "icon", "color"]) if (!L[k]) err(f, `falta o campo ${k}`);
  if (L.area !== "Inglês Cotidiano") {
    const fd = FIELDS.find(x => x.id === L.area);
    if (!fd) err(f, `area "${L.area}" não existe: use "Inglês Cotidiano" ou um id de _fields.json`);
    else if (L.sub && !fd.subs.some(x => x.id === L.sub)) err(f, `sub "${L.sub}" não existe na área ${L.area}`);
  } else if (L.sub) err(f, "sub só vale para o Inglês Profissional");
  if (!PARTS.some(p => p.n === L.part)) err(f, `part "${L.part}" não existe em _parts.json`);
  if (!(Number.isFinite(L.order) && L.order > 0)) err(f, "falta order (número do capítulo no ebook; capítulo curto 49A = 49.1)");
  if (!textOk(L.explanation)) err(f, "explanation vazia ou bilíngue sem pt/en");
  // Leitura do Inglês Profissional: um texto em várias versões (uma lição por nível, mesmo "set").
  if (L.kind !== undefined && L.kind !== "reading") err(f, `kind desconhecido "${L.kind}" (só "reading")`);
  if (L.kind === "reading") {
    if (L.area === "Inglês Cotidiano") err(f, "leitura (kind:\"reading\") só no Inglês Profissional");
    if (!/^[a-z0-9-]+$/.test(L.set || "")) err(f, "leitura precisa de set (id do texto, letras minúsculas e hífens)");
    if (!L.setTitle) err(f, "leitura precisa de setTitle (título do texto, igual nas versões)");
    if (!Number.isInteger(L.year) || L.year < -3000 || L.year > 2100) err(f, "leitura precisa de year (ano do fato central, inteiro; antes de Cristo, negativo)");
    if (typeof L.explanation !== "string") err(f, "na leitura, explanation é o texto em inglês (texto simples, não bilíngue)");
    if (!L.writing || !textOk(L.writing.task) || typeof L.writing.prompt !== "string" || !L.writing.prompt.trim()) err(f, "leitura precisa de writing {task, prompt}");
    if (!Array.isArray(L.sources) || !L.sources.length || L.sources.some(x => !x || !x.title || (x.url && !/^https:\/\//.test(x.url)))) err(f, "leitura precisa de sources [{title, url https}]");
  } else if (L.set || L.writing) err(f, "set e writing só valem para leituras (kind:\"reading\")");
  if (L.vocab !== undefined && !textOk(L.vocab)) err(f, "vocab vazio ou bilíngue sem pt/en");
  if (!Array.isArray(L.exercises) || !L.exercises.length) { err(f, "sem exercícios"); continue; }
  const exIds = new Set();
  L.exercises.forEach((ex, xi) => {
    const where = `${f} › exercício ${ex.id || xi + 1}`;
    if (!ex.id) err(where, "falta id"); else if (exIds.has(ex.id)) err(where, "id de exercício repetido"); exIds.add(ex.id);
    checkWords(where, [...(ex.items || []).flatMap(it => it.o || []), ...(ex.bank || []), ...Object.values(ex.opts || {}).flat()]);
    if (ex.type === "mc") {
      (ex.items || []).forEach((it, i) => {
        if (ex.listen && !it.say) err(where, `item ${i + 1}: exercício de áudio sem o texto falado (say)`);
        if (!it.q || !it.q.includes("___")) err(where, `item ${i + 1}: falta ___ na frase`);
        if (!Array.isArray(it.o) || it.o.length < 2) err(where, `item ${i + 1}: poucas opções`);
        else if (!(it.a >= 0 && it.a < it.o.length)) err(where, `item ${i + 1}: resposta "a" fora das opções`);
        else if (new Set(it.o).size !== it.o.length) err(where, `item ${i + 1}: opções repetidas`);
        if (it.part !== undefined && !textOk(it.part)) err(where, `item ${i + 1}: part (título do bloco) vazio ou sem pt/en`);
        if (!textOk(it.why)) err(where, `item ${i + 1}: falta explicação (why) ou falta pt/en`);
      });
      if (!ex.items || !ex.items.length) err(where, "sem itens");
    } else if (ex.type === "gap") {
      const LAYOUTS = ["dialogue", "list", "text", "transform"];
      if (ex.layout !== undefined && !LAYOUTS.includes(ex.layout)) err(where, `layout desconhecido "${ex.layout}"`);
      if (ex.layout === "transform") (ex.lines || []).forEach((it, i) => {
        if (!it || typeof it !== "object" || !it.src || !it.key || !it.text) err(where, `linha ${i + 1}: transform precisa de src, key e text`);
      });
      const lineText = l => ex.layout === "dialogue" ? (l || [])[1] : ex.layout === "transform" ? (l || {}).text : l;
      const text = (ex.lines || []).map(lineText).join(" ");
      if (ex.input !== undefined && ex.input !== "type") err(where, `input desconhecido "${ex.input}" (só "type")`);
      if (ex.input === "type") {
        if (ex.bank || ex.opts) err(where, "resposta digitada (input:\"type\") não usa bank nem opts");
        Object.entries(ex.answers || {}).forEach(([k, a]) => {
          if (!Array.isArray(a) || !a.length || a.some(x => typeof x !== "string" || !x.trim())) err(where, `lacuna ${k}: answers precisa de uma lista de respostas aceitas`);
          else if (a.some(x => x.length > 120)) err(where, `lacuna ${k}: resposta com mais de 120 caracteres`);
        });
      }
      if (ex.hint) Object.keys(ex.hint).forEach(k => { if (!(ex.answers || {})[k]) err(where, `hint ${k} sem lacuna`); });
      const blanks = [...text.matchAll(/\[\[(\d+)\]\]/g)].map(m => m[1]);
      const keys = Object.keys(ex.answers || {});
      if (new Set(blanks).size !== blanks.length) err(where, "lacuna com número repetido");
      blanks.forEach(b => { if (!keys.includes(b)) err(where, `lacuna ${b} sem resposta`); });
      keys.forEach(k => { if (!blanks.includes(k)) err(where, `resposta ${k} sem lacuna no texto`); });
      keys.forEach(k => { if (!textOk((ex.why || {})[k])) err(where, `lacuna ${k} sem explicação (why) ou falta pt/en`); });
      // Banco geral num diálogo: ou todas as lacunas têm pista entre parênteses, ou nenhuma (nunca misturado).
      if (ex.bank && ex.layout === "dialogue") {
        const cued = (ex.lines || []).reduce((n, l) => n + (l[1].match(/\]\][^[(]*\([^)]*\)/g) || []).length, 0);
        if (cued > 1 && cued < blanks.length) err(where, `${cued} de ${blanks.length} lacunas têm pista entre parênteses: dê pista a todas ou use opts por lacuna`);
      }
      if (ex.families) {
        const f = ex.families.flat();
        if (!ex.bank) err(where, "families só vale com bank");
        else if (f.some(w => !ex.bank.includes(w)) || new Set(f).size !== f.length) err(where, "families com palavra repetida ou fora do bank");
      }
      if (ex.bank && new Set(ex.bank).size !== ex.bank.length) err(where, "bank com opções repetidas");
      if (ex.opts) keys.forEach(k => {
        const o = ex.opts[k];
        if (!Array.isArray(o) || o.length < 2) err(where, `lacuna ${k}: opts precisa de pelo menos 2 opções`);
        else {
          if (!o.includes(ex.answers[k][0])) err(where, `lacuna ${k}: resposta principal não está nas opts`);
          if (new Set(o).size !== o.length) err(where, `lacuna ${k}: opts repetidas`);
        }
      });
      if (ex.bank) keys.forEach(k => { if (!ex.bank.includes(ex.answers[k][0])) err(where, `resposta da lacuna ${k} não está no bank`); });
    } else err(where, `tipo desconhecido "${ex.type}"`);
    if (!textOk(ex.instructions)) err(where, "falta instructions ou falta pt/en");
    // Roteiro: falas dos diálogos (com as respostas) e frases dos exercícios de áudio.
    const have = audioOf(L.id, ex.id);
    let rows = [];
    if (ex.type === "gap" && ex.layout === "dialogue")
      rows = ex.lines.map(([sp, line], i) => [i + 1, sp, line.replace(/\[\[(\d+)\]\]/g, (_, n) => ex.answers[n][0])]).filter(r => r[1]); // narração (sem personagem) não tem áudio
    else if (ex.listen) rows = ex.items.map((it, i) => [i + 1, "", it.say]);
    if (rows.length) script.push({ lesson: L.id, ex: ex.id, rows, have });
    ex._au = have;
    ex._ready = !ex.listen || (ex.items || []).every((_, i) => have.includes(i + 1));
  });
  catalog.push({
    id: L.id, title: L.title, area: L.area, ...(L.sub ? { sub: L.sub } : {}), icon: L.icon, color: L.color, level: L.level,
    part: L.part, order: L.order, tags: L.tags || [], kw: headingsOf(L.explanation),
    ...(L.kind ? { kind: L.kind, set: L.set, setTitle: L.setTitle, ...(L.setSub ? { setSub: L.setSub } : {}), ...(L.setSum ? { setSum: L.setSum } : {}), year: L.year } : {}),
    v: crypto.createHash("sha1").update(src).digest("hex").slice(0, 8),
    // Exercícios de áudio (listen) só entram no catálogo quando todos os áudios existem.
    exercises: L.exercises.filter(e => e._ready).map(e => ({ id: e.id, type: e.type, ...(e.reveal ? { reveal: e.reveal } : {}), ...(e.listen ? { listen: true } : {}),
      n: e.type === "mc" ? e.items.length : Object.keys(e.answers).length, ...(e._au.length ? { au: e._au } : {}) }))
  });
}

// Teste de nivelamento (lessons/_placement.js): cinco blocos A1–C1, oito itens cada, quatro opções, uma lição por item.
let PLACEMENT_V = "";
{
  const f = "_placement.js", src = fs.readFileSync(path.join(DIR, f), "utf8");
  let P = null;
  try { vm.runInNewContext(src, { addPlacement: o => { P = o; } }, { filename: f }); }
  catch (e) { err(f, "erro de sintaxe — " + e.message); }
  const LV = ["A1", "A2", "B1", "B2", "C1"];
  if (P) {
    if (!Array.isArray(P.blocks) || P.blocks.map(b => b.l).join() !== LV.join()) err(f, "os blocos precisam ser, nesta ordem: " + LV.join(", "));
    else P.blocks.forEach(b => {
      const where = `${f} › bloco ${b.l}`;
      if (!Array.isArray(b.items) || b.items.length !== 8) { err(where, "precisa de 8 itens"); return; }
      const seen = new Set();
      b.items.forEach((it, i) => {
        if (!it.q || !it.q.includes("___")) err(where, `item ${i + 1}: falta ___ na frase`);
        checkWords(`${where} › item ${i + 1}`, it.o || []);
        if (!Array.isArray(it.o) || it.o.length !== 4) err(where, `item ${i + 1}: precisa de 4 opções`);
        else if (new Set(it.o).size !== 4) err(where, `item ${i + 1}: opções repetidas`);
        if (!(Number.isInteger(it.a) && it.a >= 0 && it.a < 4)) err(where, `item ${i + 1}: resposta "a" fora das opções`);
        const m = catalog.find(l => l.id === it.lesson);
        if (!m) err(where, `item ${i + 1}: lição "${it.lesson}" não existe`);
        else if (m.level !== b.l || m.area !== "Inglês Cotidiano") err(where, `item ${i + 1}: lição "${it.lesson}" não é do Inglês Cotidiano ${b.l}`);
        if (seen.has(it.lesson)) err(where, `item ${i + 1}: lição "${it.lesson}" repetida no bloco`); seen.add(it.lesson);
      });
    });
  } else err(f, "não chama addPlacement(...)");
  PLACEMENT_V = crypto.createHash("sha1").update(src).digest("hex").slice(0, 8);
}

{ // leituras: as versões de um mesmo set têm níveis diferentes e o mesmo setTitle
  const sets = {};
  for (const c of catalog) if (c.set) (sets[c.set] = sets[c.set] || []).push(c);
  for (const [id, cs] of Object.entries(sets)) {
    if (new Set(cs.map(c => c.level)).size !== cs.length) err(id, "set com dois textos no mesmo nível");
    if (new Set(cs.map(c => c.setTitle)).size !== 1) err(id, "set com setTitle diferente entre as versões");
    if (new Set(cs.map(c => c.area + "/" + (c.sub || ""))).size !== 1) err(id, "set com versões em áreas diferentes");
  }
}
{ // busca: tira os títulos de seção comuns a muitas lições
  const key = h => h.toLowerCase();
  const freq = new Map();
  for (const c of catalog) for (const h of new Set(c.kw.map(key))) freq.set(h, (freq.get(h) || 0) + 1);
  for (const c of catalog) c.kw = c.kw.filter(h => freq.get(key(h)) < KW_MAX_LESSONS);
}
if (errors.length) { console.error("ERROS:\n- " + errors.join("\n- ")); process.exit(1); }
catalog.sort((a, b) => a.order - b.order || a.title.localeCompare(b.title));
// Resumo de cada texto (setSub, setSum) uma vez só, em SETS; o site copia de volta para cada versão ao carregar.
// Antes ele se repetia nas quatro versões e ocupava cerca de 40% do catálogo (16/12/2026).
const SETS = {};
for (const c of catalog) if (c.set) {
  const s = SETS[c.set] = SETS[c.set] || {};
  for (const k of ["setSub", "setSum"]) if (c[k]) { if (!s[k]) s[k] = c[k]; delete c[k]; }
}
fs.writeFileSync(path.join(DIR, "catalog.js"),
  "// Gerado por tools/build.mjs — não editar à mão.\nconst PARTS = " + JSON.stringify(PARTS) + ";\nconst FIELDS = " + JSON.stringify(FIELDS) + ";\nconst PLACEMENT_V = " + JSON.stringify(PLACEMENT_V) + ";\nconst SETS = " + JSON.stringify(SETS) + ";\nconst CATALOG = " + JSON.stringify(catalog).replace(/\},\{"id":/g, '},\n{"id":') + ";\nfor (const c of CATALOG) if (c.set && SETS[c.set]) Object.assign(c, SETS[c.set]);\n");
// Aviso (não bloqueia): múltipla escolha em que escolher sempre a opção mais longa já daria 70% ou mais.
// Pista involuntária: o aluno acerta sem ler. Lista para revisão dos distratores.
{
  const bias = [];
  for (const id of Object.keys(LESSONS)) for (const ex of LESSONS[id].exercises) if (ex.type === "mc" && ex.items.length >= 4) {
    // Conta o item quando a resposta certa é a mais longa (estritamente). Com 3 opções, o acaso daria cerca de 1/3.
    // 1ª revisão (17/12/2026): eliminou os casos em que a certa era visivelmente mais longa (25% e 4 caracteres a mais).
    const hit = ex.items.filter(it => { const n = it.o.map(o => o.length), c = n[it.a], other = Math.max(...n.filter((_, j) => j !== it.a)); return c > other; }).length;
    if (hit / ex.items.length >= 0.7) bias.push(`${id} › ${ex.id} (${hit}/${ex.items.length})`);
  }
  if (bias.length) {
    fs.writeFileSync(path.join(DIR, "..", "tools", "distratores-longos.txt"),
      "Gerado por tools/build.mjs. Exercícios de múltipla escolha em que a resposta certa é a opção mais longa em 70% ou mais dos itens (escolher sempre a mais longa já daria a conclusão).\n\n" + bias.join("\n") + "\n");
    console.log(`Aviso: ${bias.length} exercícios de múltipla escolha deixam a resposta certa como a opção mais longa (lista em tools/distratores-longos.txt).`);
  } else fs.rmSync(path.join(DIR, "..", "tools", "distratores-longos.txt"), { force: true });
}
let md = "# Roteiro de áudios\n\nGerado por tools/build.mjs — não editar à mão.\n\nSalve cada áudio em `audio/<lição>/<arquivo>` (mp3) e rode `node tools/build.mjs`. Os botões de áudio aparecem sozinhos.\n";
for (const g of script) {
  md += `\n## ${g.lesson} › ${g.ex}  (${g.rows.filter(r => g.have.includes(r[0])).length}/${g.rows.length})\n\n| Arquivo | Voz | Texto | Feito |\n| --- | --- | --- | --- |\n`;
  for (const [n, sp, text] of g.rows) md += `| ${g.ex}-${n}.mp3 | ${sp} | ${text.replace(/\|/g, "\\|")} | ${g.have.includes(n) ? "✓" : ""} |\n`;
}
fs.mkdirSync(AUDIO, { recursive: true });
fs.writeFileSync(path.join(AUDIO, "_roteiro.md"), md);
/* Versões dos arquivos do site em index.html (?v=hash): o navegador baixa de novo só o que mudou. */
{
  const ROOT = path.join(DIR, "..");
  let html = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
  for (const f of ["app.js", "app.css", "theme.js", "curated.js", "lessons/catalog.js"]) {
    const h = crypto.createHash("sha1").update(fs.readFileSync(path.join(ROOT, f))).digest("hex").slice(0, 8);
    const re = new RegExp(`(["'])${f.replace(/[./]/g, m => "\\" + m)}\\?v=[0-9a-z]+\\1`, "g");
    if (!html.match(re)) throw new Error(`index.html não referencia ${f}?v=`);
    html = html.replace(re, `$1${f}?v=${h}$1`);
  }
  fs.writeFileSync(path.join(ROOT, "index.html"), html);
}
console.log(`OK: ${catalog.length} lições, ${catalog.reduce((s, l) => s + l.exercises.length, 0)} exercícios.`);
