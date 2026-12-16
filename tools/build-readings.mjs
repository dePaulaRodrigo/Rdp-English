// Gera as quatro versões (A2, B1, B2, C1) de cada leitura do Inglês por Tema
// a partir de tools/readings/<set>.mjs, em lessons/<set>-a2.js ... lessons/<set>-c1.js.
// Uso: node tools/build-readings.mjs [set ...]   (sem argumentos: todos)   e depois node tools/build.mjs
//
// O arquivo-fonte tem só o conteúdo; instruções, títulos dos exercícios, crédito e prompt de escrita
// saem daqui, iguais em todas as leituras. Formato do arquivo-fonte: ver tools/readings/README.md.
// Não edite os lessons/<set>-*.js gerados: edite a fonte e rode de novo.
import fs from "node:fs";
import path from "node:path";

const ROOT = path.join(path.dirname(new URL(import.meta.url).pathname), "..");
const SRC = path.join(ROOT, "tools", "readings");
const OUT = path.join(ROOT, "lessons");
const FIELDS = JSON.parse(fs.readFileSync(path.join(OUT, "_fields.json"), "utf8"));

/* ---------- Instruções padrão ---------- */
const I = {
  comp: { pt: "Escolha a opção certa de acordo com o texto.", en: "Choose the correct option according to the text." },
  compEnd: { pt: "Escolha a opção certa de acordo com o texto. A correção aparece no final.", en: "Choose the correct option according to the text. You will see the answers at the end." },
  vmc: { pt: "Escolha a palavra que completa a frase. A correção aparece no final.", en: "Choose the word that completes the sentence. You will see the answers at the end." },
  summary: { pt: "Complete o resumo com as palavras do banco. Algumas palavras não se usam.", en: "Complete the summary with the words in the bank. Some words are not used." },
  vbank: { pt: "Complete o texto com as palavras do banco. Algumas palavras não se usam.", en: "Complete the text with the words in the bank. Some words are not used." },
  infer: { pt: "Estas perguntas pedem conclusões a partir do texto. A correção aparece no final.", en: "These questions ask you to draw conclusions from the text. You will see the answers at the end." },
  cloze: {
    pt: "Leia o texto e pense na palavra que melhor completa cada lacuna. Digite uma só palavra em cada lacuna; não há opções para escolher.\nAs palavras que faltam costumam ser palavras gramaticais curtas (preposições, artigos, pronomes, verbos auxiliares, conectivos) ou parte de uma expressão fixa. Leia a frase inteira antes de responder: as palavras depois da lacuna muitas vezes decidem a resposta.\n\nExemplo: The court ruled ___ favor of the company.\nResposta: in",
    en: "Read the text and think of the word that best fits each gap. Type one word only in each gap; there are no options to choose from.\nThe missing words are usually short grammar words (prepositions, articles, pronouns, auxiliary verbs, linking words) or part of a fixed expression. Read the whole sentence before you answer: the words after the gap often decide the answer.\n\nExample: The court ruled ___ favor of the company.\nAnswer: in" },
  wf: {
    pt: "Leia o texto. Ao lado de cada lacuna há uma palavra em maiúsculas. Transforme essa palavra para que ela caiba na lacuna e digite a forma nova.\nPode ser preciso mudar a classe da palavra (substantivo, verbo, adjetivo ou advérbio), acrescentar um prefixo (un-, in-, dis-, mis-), acrescentar um sufixo (-tion, -ment, -ful, -ly) ou passá-la para o plural. Confira se a frase pede um sentido positivo ou negativo. Digite uma só palavra.\n\nExemplo: Many lawyers thought the new rule was ___. (FAIR)\nResposta: unfair",
    en: "Read the text. Next to each gap there is a word in capitals. Change that word so that it fits the gap, and type the new form.\nYou may need to change the word class (noun, verb, adjective or adverb), add a prefix (un-, in-, dis-, mis-), add a suffix (-tion, -ment, -ful, -ly) or make it plural. Check whether the sentence needs a positive or a negative meaning. Type one word only.\n\nExample: Many lawyers thought the new rule was ___. (FAIR)\nAnswer: unfair" },
  kwt: (a, b, a2, b2) => ({
    pt: `Complete a segunda frase para que ela tenha sentido semelhante ao da primeira, usando a palavra dada em maiúsculas.\nNão altere a palavra dada. Digite de ${a2} a ${b2} palavras, contando a palavra dada. Formas contraídas contam como duas palavras (don't = do not).\n\nExemplo: The court did not accept the appeal. (REJECTED)\nThe appeal ___ the court.\nResposta: was rejected by`,
    en: `Complete the second sentence so that it has a similar meaning to the first sentence, using the word given in capitals.\nDo not change the word given. Type between ${a} and ${b} words, including the word given. Contractions count as two words (don't = do not).\n\nExample: The court did not accept the appeal. (REJECTED)\nThe appeal ___ the court.\nAnswer: was rejected by` }),
};

/* ---------- Helpers ---------- */
const arr = v => Array.isArray(v) ? v : [v];
const answersOf = a => Object.fromEntries(Object.entries(a).map(([k, v]) => [k, arr(v)]));
const whyOf = w => Object.fromEntries(Object.entries(w).map(([k, v]) => [k, { pt: v[0], en: v[1] }]));
const mcItems = items => items.map(([q, o, pt, en]) => ({ q, o, a: 0, why: { pt, en } }));

function exercises(lv, ex) {
  const [e1, e2, e3, e4] = ex;
  if (lv === "A2") return [
    { id: "comprehension", title: "Understanding the Text", type: "mc", instructions: I.comp, items: mcItems(e1) },
    { id: "vocabulary", title: "Words from the Text", type: "mc", reveal: "end", instructions: I.vmc, items: mcItems(e2) },
    { id: "summary", title: e3.title || "Summary", type: "gap", layout: "text", instructions: I.summary,
      lines: e3.lines, bank: e3.bank, answers: answersOf(e3.answers), why: whyOf(e3.why) },
    { id: e4.id || "grammar", title: e4.title, type: "gap", layout: "text", instructions: { pt: e4.ipt, en: e4.ien },
      lines: e4.lines, opts: e4.opts, answers: answersOf(e4.answers), why: whyOf(e4.why) },
  ];
  if (lv === "B1") return [
    { id: "comprehension", title: "Understanding the Text", type: "mc", instructions: I.comp, items: mcItems(e1) },
    { id: "vocabulary", title: e2.title || "Vocabulary in Context", type: "gap", layout: "text", instructions: I.vbank,
      lines: e2.lines, bank: e2.bank, answers: answersOf(e2.answers), why: whyOf(e2.why) },
    { id: "word-forms", title: "Word Formation", type: "gap", layout: "list", input: "type", instructions: I.wf,
      lines: e3.lines, hint: e3.hint, answers: answersOf(e3.answers), why: whyOf(e3.why) },
    { id: "inference", title: "Reading Between the Lines", type: "mc", reveal: "end", instructions: I.infer, items: mcItems(e4) },
  ];
  const kw = lv === "B2" ? I.kwt("two", "five", "duas", "cinco") : I.kwt("three", "six", "três", "seis");
  return [
    { id: "comprehension", title: "Close Reading", type: "mc", reveal: "end", instructions: I.compEnd, items: mcItems(e1) },
    { id: "open-cloze", title: "Open Cloze", type: "gap", layout: "text", input: "type", instructions: I.cloze,
      lines: e2.lines, answers: answersOf(e2.answers), why: whyOf(e2.why) },
    { id: "word-formation", title: "Word Formation", type: "gap", layout: "text", input: "type", instructions: I.wf,
      lines: e3.lines, hint: e3.hint, answers: answersOf(e3.answers), why: whyOf(e3.why) },
    { id: "transformation", title: "Key Word Transformation", type: "gap", layout: "transform", input: "type", instructions: kw,
      lines: e4.lines.map(([src, key, text]) => ({ src, key, text })), answers: answersOf(e4.answers), why: whyOf(e4.why) },
  ];
}

/* Prompt de escrita: o aluno copia e cola numa IA, com o texto dele no fim. */
function prompt(lv, R, L) {
  const pro = (lv === "B2" || lv === "C1") && R.pro ? `a Brazilian ${R.pro} learning English, at level ${lv} (CEFR)` : `a Brazilian learner of English at level ${lv} (CEFR)`;
  const what = L.writeKind || { A2: "a short text", B1: "a paragraph", B2: "a short text", C1: "a short essay" }[lv];
  const steps = ["Correct my mistakes, but do not rewrite my text. For each mistake, show what I wrote and the correct version."];
  steps.push(lv === "A2" || lv === "B1" ? "Explain each mistake in one short sentence, in Brazilian Portuguese." : "Explain each mistake briefly, in English.");
  if (lv === "B1") steps.push("Point out one or two places where a more natural word or linking word would help, and explain why.");
  if (lv === "B2") steps.push(R.vocabCheck || "Point out words or phrases that sound unnatural or translated from Portuguese, and suggest more natural ones.");
  if (lv === "C1") steps.push(R.styleCheck || "Comment on register and style: point out phrases that sound unnatural, too informal or translated from Portuguese, and suggest how a fluent writer would phrase them.");
  steps.push("Tell me my three most frequent types of mistakes.");
  steps.push("Estimate my CEFR level based on this text.");
  if (lv === "A2") steps.push("Suggest one more sentence I could add, in simple English.");
  const keep = lv === "A2" ? "Do not change my ideas." : "Do not change my ideas or my opinion, and do not add arguments of your own.";
  return `I am ${pro}. Below is ${what} I wrote in English ${L.about || R.about}.

Please:
${steps.map((s, i) => `${i + 1}. ${s}`).join("\n")}

${keep} My text:

`;
}

const CREDIT = { pt: "Texto escrito pelo Claude (IA) para o Four Words, a partir das fontes abaixo.", en: "Text written by Claude (AI) for Four Words, based on the sources below." };

function vocabHtml(rows) {
  return `\n    <h3>Glossary</h3>\n    <table>\n      <tr><th>English</th><th>Português</th></tr>\n${rows.map(([e, p]) => `      <tr><td>${e}</td><td>${p}</td></tr>`).join("\n")}\n    </table>`;
}
function taskHtml(t) {
  return { pt: `<h3>Sua vez</h3>${t.pt}`, en: `<h3>Your turn</h3>${t.en}` };
}

/* ---------- Saída legível: textos com HTML ou várias linhas viram template literals ---------- */
function ser(v, ind = "  ") {
  const nx = ind + "  ";
  if (typeof v === "string") {
    if (/[<\n]/.test(v) && !/[`]|\$\{/.test(v)) return "`" + v.replace(/\\/g, "\\\\") + "`";
    return JSON.stringify(v);
  }
  if (typeof v === "number" || typeof v === "boolean") return String(v);
  if (Array.isArray(v)) {
    if (v.every(x => typeof x !== "object") && JSON.stringify(v).length < 110) return "[" + v.map(x => ser(x)).join(",") + "]";
    return "[\n" + v.map(x => nx + ser(x, nx)).join(",\n") + "\n" + ind + "]";
  }
  const ks = Object.keys(v);
  const flat = ks.every(k => typeof v[k] !== "object" || v[k] === null) && JSON.stringify(v).length < 140;
  const key = k => /^[A-Za-z_$][\w$]*$/.test(k) ? k : JSON.stringify(k);
  if (flat) return "{" + ks.map(k => key(k) + ":" + ser(v[k])).join(", ") + "}";
  return "{\n" + ks.map(k => nx + key(k) + ":" + ser(v[k], nx)).join(",\n") + "\n" + ind + "}";
}

/* ---------- Geração ---------- */
const LV = ["A2", "B1", "B2", "C1"];
const only = process.argv.slice(2);
const files = fs.readdirSync(SRC).filter(f => f.endsWith(".mjs") && (!only.length || only.includes(f.replace(/\.mjs$/, ""))));
let n = 0;
for (const f of files) {
  const R = (await import(path.join(SRC, f) + "?t=" + Date.now())).default;
  if (R.set + ".mjs" !== f) throw new Error(`${f}: set "${R.set}" diferente do nome do arquivo`);
  const fd = FIELDS.find(x => x.id === R.area);
  if (!fd) throw new Error(`${f}: área "${R.area}" não existe em _fields.json`);
  if (!Number.isInteger(R.year)) throw new Error(`${f}: falta year (ano do fato central)`);
  LV.forEach((lv, i) => {
    const L = R.levels[lv];
    if (!L) throw new Error(`${f}: falta o nível ${lv}`);
    const lesson = {
      id: `${R.set}-${lv.toLowerCase()}`,
      title: R.title, kind: "reading", set: R.set, setTitle: R.title, setSub: R.sub, setSum: R.sum, year: R.year,
      area: R.area, icon: R.icon, color: fd.color, level: lv, part: 1, order: R.order + i,
      tags: [...new Set([...(R.tags || []), ...(L.tags || [])])],
      explanation: "\n" + L.text.trim().split("\n").map(s => "    " + s.trim()).join("\n"),
      credit: R.credit || CREDIT,
      sources: R.sources.map(([title, url]) => ({ title, url })),
      vocab: vocabHtml(L.vocab),
      writing: { task: taskHtml(L.task), prompt: prompt(lv, R, L) },
      exercises: exercises(lv, L.ex),
    };
    fs.writeFileSync(path.join(OUT, lesson.id + ".js"),
      `// Gerado por tools/build-readings.mjs a partir de tools/readings/${f}. Não edite aqui: edite a fonte.\naddLesson(${ser(lesson, "")});\n`);
    n++;
  });
}
console.log(`${n} lições de leitura geradas.`);
