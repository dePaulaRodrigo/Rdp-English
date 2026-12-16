export default {
  set: "ai-mammography", area: "medicina", icon: "🩻", order: 681, year: 2023,
  title: "A Second Pair of Eyes",
  sub: { pt: "O estudo sueco MASAI e a inteligência artificial no rastreamento do câncer de mama (2023–2026)", en: "Sweden's MASAI trial and artificial intelligence in breast cancer screening (2023–2026)" },
  sum: { pt: "Na Europa, cada mamografia de rastreamento costuma ser lida por dois radiologistas. O estudo MASAI, com mais de 100 mil mulheres na Suécia, testou se a inteligência artificial poderia assumir parte desse trabalho. Os resultados, publicados entre 2023 e 2026, mostraram menos carga de leitura, mais cânceres detectados e menos casos que escapam entre um exame e outro. O texto explica o desenho do estudo, os números e as perguntas que ainda ficam.", en: "In Europe, each screening mammogram is usually read by two radiologists. The MASAI trial, with more than 100,000 women in Sweden, tested whether artificial intelligence could take on part of that work. The results, published between 2023 and 2026, showed a lighter reading workload, more cancers detected and fewer cases missed between one exam and the next. The text explains the trial design, the numbers and the questions that remain." },
  tags: ["medicine", "medicina", "radiology", "radiologia", "mammography", "mamografia", "breast cancer", "câncer de mama", "screening", "rastreamento", "artificial intelligence", "inteligência artificial", "clinical trial", "estudo clínico"],
  pro: "doctor",
  about: "about the use of artificial intelligence in breast cancer screening",
  vocabCheck: "Check my medical vocabulary: tell me if any term would sound wrong or unusual to an English-speaking radiologist, and suggest the standard term.",
  styleCheck: "Comment on register and style: point out phrases that sound unnatural, too informal or translated from Portuguese, and suggest how a medical journal commentary would phrase them.",
  sources: [
    ["Lund University — AI support in breast cancer screening: fewer missed cancer cases (2026)", "https://www.lunduniversity.lu.se/article/ai-support-breast-cancer-screening-fewer-missed-cancer-cases"],
    ["EurekAlert! / The Lancet — First full results of a randomised trial of AI-supported mammography (2026)", "https://www.eurekalert.org/news-releases/1114399"],
    ["Lång et al. — Screening performance and characteristics of breast cancer detected in the MASAI trial, The Lancet Digital Health (2025)", "https://pubmed.ncbi.nlm.nih.gov/39904652/"],
    ["The ASCO Post — Randomized Trial Shows AI-Supported Mammography Improves Sensitivity and Lowers Interval Cancer Rate (2026)", "https://ascopost.com/articles/2026/02-february/randomized-trial-shows-ai-supported-mammography-improves-sensitivity-and-lowers-interval-cancer-rate/"],
  ],
  levels: {
    A2: {
      text: `
<h2>Can a computer help doctors find cancer?</h2>
<p>A mammogram is an X-ray picture of the breast. Doctors use it to find breast cancer early, when it is small and easier to treat. In many countries in Europe, two doctors called radiologists look at every mammogram. This is safe, but it takes a lot of time, and there are not enough radiologists.</p>
<p>In Sweden, scientists did a big study called MASAI. More than 100,000 women took part between 2021 and 2022. For half of the women, two radiologists looked at the pictures as usual. For the other half, a computer program with artificial intelligence (AI) looked at the pictures first. It gave each mammogram a number for risk. Pictures with low risk went to one radiologist. Pictures with high risk went to two.</p>
<p>The results were good. With AI, radiologists had 44% less work. They also found 29% more cancers, but they did not call back more healthy women for extra tests. In 2026, the final results showed that fewer cancers appeared between two exams.</p>
<p>The AI did not replace the doctors. A radiologist always made the final decision.</p>`,
      vocab: [["X-ray", "raio X"], ["breast", "mama, seio"], ["early", "cedo, precocemente"], ["to treat", "tratar"], ["radiologist", "radiologista"], ["safe", "seguro"], ["study", "estudo"], ["to take part", "participar"], ["half", "metade"], ["risk", "risco"], ["result", "resultado"], ["to call back", "chamar de volta"], ["extra test", "exame adicional"], ["to replace", "substituir"], ["final decision", "decisão final"]],
      task: {
        pt: `<p>Escreva de 3 a 5 frases em inglês sobre o texto. Responda: como a IA ajudou os radiologistas no estudo MASAI? Quais foram os resultados? Você confiaria num exame lido com a ajuda de IA?</p><p>Use comparativos: <i>less work, more cancers, fewer…</i></p>`,
        en: `<p>Write 3 to 5 sentences in English about the text. Answer: how did AI help radiologists in the MASAI study? What were the results? Would you trust an exam read with the help of AI?</p><p>Use comparatives: <i>less work, more cancers, fewer…</i></p>` },
      ex: [
        [
          ["A mammogram is an X-ray picture of the ___.", ["breast", "lungs", "teeth"], "Raio X da mama.", "An X-ray of the breast."],
          ["In many European countries, every mammogram is read by ___.", ["two radiologists", "one nurse", "a computer only"], "Dois radiologistas.", "Two radiologists."],
          ["In the AI group, pictures with high risk went to ___.", ["two radiologists", "one radiologist", "no doctor"], "Alto risco: dois radiologistas.", "High risk: two radiologists."],
          ["With AI, radiologists found ___ cancers.", ["29% more", "29% fewer", "the same number of"], "29% mais cânceres.", "29% more cancers."],
          ["In the study, the final decision was made by ___.", ["a radiologist", "the AI", "the patient"], "Sempre um radiologista.", "Always a radiologist."]
        ],
        [
          ["A doctor who reads X-ray pictures is a ___.", ["radiologist", "surgeon", "dentist"], "Radiologist — radiologista.", "Radiologist."],
          ["To be in a study or game is to take ___.", ["part", "risk", "half"], "Take part — participar.", "Take part."],
          ["50% of something is ___.", ["half", "early", "extra"], "Half — metade.", "Half."],
          ["To take the place of someone is to ___ them.", ["replace", "treat", "call"], "Replace — substituir.", "Replace."],
          ["Before the usual time is ___.", ["early", "safe", "late"], "Early — cedo.", "Early."]
        ],
        { lines: [
            "Doctors use mammograms to find breast cancer [[1]].",
            "In Sweden, more than 100,000 women took [[2]] in a study called MASAI.",
            "An AI program gave each picture a number for [[3]].",
            "With AI, radiologists had 44% less [[4]] and found more cancers.",
            "The AI did not [[5]] the doctors: a radiologist made the final [[6]]."
          ],
          bank: ["early", "part", "risk", "work", "replace", "decision", "late", "money", "sleep"],
          answers: { 1: "early", 2: "part", 3: "risk", 4: "work", 5: "replace", 6: "decision" },
          why: {
            1: ["Early — precocemente.", "Early."],
            2: ["Take part — participar.", "Take part."],
            3: ["Risk — risco.", "Risk."],
            4: ["Less work — menos trabalho.", "Less work."],
            5: ["Replace — substituir.", "Replace."],
            6: ["Final decision — decisão final.", "Final decision."]
          } },
        { id: "comparatives", title: "More, Less or Fewer?",
          ipt: "Escolha a palavra certa: more (mais), less (menos, com incontáveis) ou fewer (menos, com contáveis no plural).",
          ien: "Choose the correct word: more, less (with uncountable nouns) or fewer (with plural countable nouns).",
          lines: [
            "With AI, radiologists had [[1]] work.",
            "They found [[2]] cancers than in the normal group.",
            "[[3]] cancers appeared between two exams.",
            "The radiologists spent [[4]] time on low-risk pictures.",
            "Europe needs [[5]] radiologists."
          ],
          opts: { 1: ["less", "fewer", "more fewer"], 2: ["more", "less", "fewer more"], 3: ["Fewer", "Less", "Few more"], 4: ["less", "fewer", "few"], 5: ["more", "much", "less more"] },
          answers: { 1: "less", 2: "more", 3: "Fewer", 4: "less", 5: "more" },
          why: {
            1: ["Work é incontável — less.", "Work is uncountable — less."],
            2: ["Mais cânceres — more.", "More cancers."],
            3: ["Cancers é contável no plural — fewer.", "Cancers is a plural countable noun — fewer."],
            4: ["Time é incontável — less.", "Time is uncountable — less."],
            5: ["Mais radiologistas — more.", "More radiologists."]
          } }
      ]
    },
    B1: {
      text: `
<h2>The largest trial of AI in cancer screening</h2>
<p>In most European screening programs, every mammogram is examined by two radiologists, a system called double reading. It catches more cancers than a single reading, but it doubles the work at a time when many countries face a shortage of breast radiologists. Researchers at Lund University in Sweden wanted to know whether artificial intelligence could share the load without putting women at risk.</p>
<p>Their trial, called MASAI, included more than 100,000 women aged 40 to 74 who attended routine screening at four sites in Sweden between April 2021 and December 2022. Half were randomly assigned to standard double reading. In the other half, a commercial AI system first analyzed each exam and gave it a risk score from 1 to 10. Exams with the highest score were read by two radiologists; all the others were read by one. The AI also marked suspicious areas on the images to help the doctors.</p>
<p>The first results, published in 2023, showed that the AI group needed 44% fewer readings by radiologists. A later analysis found that 29% more cancers were detected in that group, without an increase in false positives — that is, healthy women called back for further tests. Many of the extra cancers were small and had not spread to the lymph nodes.</p>
<p>The most important question was whether finding more cancers would really make a difference. In early 2026, the final results in The Lancet showed a 12% reduction in "interval cancers," those diagnosed between one screening and the next, and fewer aggressive cancers. The researchers say AI can make screening both more efficient and more effective, but they stress that it supports radiologists rather than replacing them.</p>`,
      vocab: [["screening program", "programa de rastreamento"], ["double reading", "dupla leitura"], ["to catch", "detectar, pegar"], ["shortage", "falta, escassez"], ["load", "carga"], ["to attend", "comparecer"], ["routine", "de rotina"], ["randomly assigned", "distribuído aleatoriamente"], ["risk score", "pontuação de risco"], ["suspicious", "suspeito"], ["false positive", "falso positivo"], ["further tests", "exames adicionais"], ["to spread", "espalhar-se"], ["lymph node", "linfonodo"], ["interval cancer", "câncer de intervalo"], ["aggressive", "agressivo"], ["efficient", "eficiente"], ["effective", "eficaz"]],
      task: {
        pt: `<p>Escreva um parágrafo de 80 a 120 palavras em inglês. Explique, com as suas palavras, como o estudo MASAI foi organizado e quais foram os três principais resultados. Termine com a sua opinião: o Brasil, onde faltam radiologistas em muitas regiões, deveria usar IA no rastreamento?</p><p>Dica: use conectores como <i>first, then, as a result, however</i>.</p>`,
        en: `<p>Write a paragraph of 80 to 120 words in English. Explain, in your own words, how the MASAI trial was organized and what its three main results were. End with your opinion: should Brazil, where many regions lack radiologists, use AI in screening?</p><p>Tip: use linking words such as <i>first, then, as a result, however</i>.</p>` },
      ex: [
        [
          ["Double reading is a problem because ___.", ["there are not enough radiologists", "it misses many cancers", "patients do not like it"], "Dobra o trabalho num cenário de falta de radiologistas.", "It doubles the work amid a shortage of radiologists."],
          ["In the AI group, exams with the highest score were read by ___.", ["two radiologists", "one radiologist", "the AI alone"], "Pontuação máxima: dois radiologistas.", "Highest score: two radiologists."],
          ["The AI group had ___ readings by radiologists.", ["44% fewer", "44% more", "29% fewer"], "44% menos leituras.", "44% fewer readings."],
          ["A false positive is when ___.", ["a healthy woman is called back for tests", "a cancer is missed", "the AI breaks down"], "Mulher saudável chamada para mais exames.", "A healthy woman is called back for tests."],
          ["The final results showed ___ interval cancers.", ["12% fewer", "12% more", "29% more"], "Redução de 12%.", "A 12% reduction."]
        ],
        { title: "Medical Vocabulary in Context",
          lines: [
            "Many countries face a [[1]] of breast radiologists.",
            "Women were randomly [[2]] to one of two groups.",
            "The AI gave each exam a risk [[3]] from 1 to 10.",
            "It also marked [[4]] areas on the images.",
            "Many extra cancers had not spread to the lymph [[5]].",
            "Cancers diagnosed between two screenings are called [[6]] cancers."
          ],
          bank: ["shortage", "assigned", "score", "suspicious", "nodes", "interval", "surplus", "price", "friendly"],
          answers: { 1: "shortage", 2: "assigned", 3: "score", 4: "suspicious", 5: "nodes", 6: "interval" },
          why: {
            1: ["Shortage — escassez.", "Shortage."],
            2: ["Randomly assigned — distribuído aleatoriamente.", "Randomly assigned."],
            3: ["Risk score — pontuação de risco.", "Risk score."],
            4: ["Suspicious — suspeito.", "Suspicious."],
            5: ["Lymph nodes — linfonodos.", "Lymph nodes."],
            6: ["Interval cancers — cânceres de intervalo.", "Interval cancers."]
          } },
        { lines: [
            "Double reading is very [[1]], but slow.",
            "The trial tested a [[2]] AI system.",
            "The women were chosen [[3]] for each group.",
            "AI led to the [[4]] of more small cancers.",
            "Some cancers are more [[5]] than others.",
            "AI made screening more [[6]]."
          ],
          hint: { 1: "RELY", 2: "COMMERCE", 3: "RANDOM", 4: "DETECT", 5: "AGGRESSION", 6: "EFFICIENCY" },
          answers: { 1: "reliable", 2: "commercial", 3: "randomly", 4: "detection", 5: "aggressive", 6: "efficient" },
          why: {
            1: ["Rely + -able — reliable.", "Rely + -able — reliable."],
            2: ["Adjetivo de commerce — commercial.", "Adjective from commerce — commercial."],
            3: ["Advérbio — randomly.", "Adverb — randomly."],
            4: ["Substantivo de detect: -ION — detection.", "Noun from detect: -ION — detection."],
            5: ["Adjetivo de aggression — aggressive.", "Adjective from aggression — aggressive."],
            6: ["Adjetivo de efficiency — efficient.", "Adjective from efficiency — efficient."]
          } },
        [
          ["The researchers' main worry at the start was whether AI could ___.", ["reduce work without harming women", "replace all radiologists", "make mammograms cheaper"], "Dividir a carga sem pôr as mulheres em risco.", "Share the load without putting women at risk."],
          ["Detecting more cancers is good only if ___.", ["it changes outcomes for women", "it costs less", "the AI is fast"], "Só importa se fizer diferença.", "It only matters if it makes a difference."],
          ["The fall in interval cancers suggests that AI ___.", ["helped catch cancers that would otherwise appear later", "caused fewer cancers", "made women healthier"], "Detectou cedo o que apareceria depois.", "It caught early what would appear later."],
          ["The researchers insist that AI ___.", ["supports radiologists", "should work alone", "is not useful"], "Apoia, não substitui.", "It supports rather than replaces."]
        ]
      ]
    },
    B2: {
      text: `
<h2>Evidence, not hype: the MASAI trial</h2>
<p>Few areas of medicine have attracted as much enthusiasm about artificial intelligence as image interpretation, and few have been as short of rigorous evidence. Retrospective studies showing that algorithms could match radiologists on curated datasets were plentiful; randomized trials in real screening programs were not. The Mammography Screening with Artificial Intelligence (MASAI) trial, led by Kristina Lång at Lund University, set out to fill that gap.</p>
<p>Between April 2021 and December 2022, more than 105,000 women attending population-based screening at four sites in southwest Sweden were randomly allocated to either standard double reading or an AI-supported pathway. In the intervention arm, a commercially available system, Transpara, assigned each examination a malignancy risk score from 1 to 10. Examinations scoring 10 were double read, the remainder single read, and the software flagged suspicious findings to assist readers. Radiologists retained full responsibility for recall decisions.</p>
<p>The trial was designed to test, first, whether AI support was safe — that it did not lead to more false positives or missed cancers — and then whether it improved outcomes. The interim safety analysis, published in The Lancet Oncology in 2023, reported a 44% reduction in screen-reading workload. A subsequent analysis in The Lancet Digital Health found a 29% increase in cancer detection with no rise in false-positive recalls; much of the additional yield consisted of small, node-negative invasive cancers and higher-grade in situ lesions.</p>
<p>Increased detection, however, can signal overdiagnosis as easily as benefit. The decisive endpoint was therefore the interval cancer rate — cancers that surface clinically between screening rounds, typically because they were missed or grew rapidly. The final results, published in The Lancet in early 2026, showed a 12% reduction in interval cancers and fewer aggressive and advanced tumors in the AI arm. The authors argue that this justifies implementation, particularly amid workforce shortages, while acknowledging limits: a single screening round, one AI product and one healthcare system with its own reading culture.</p>`,
      vocab: [["image interpretation", "interpretação de imagens"], ["rigorous evidence", "evidência rigorosa"], ["retrospective study", "estudo retrospectivo"], ["curated dataset", "conjunto de dados selecionado"], ["population-based screening", "rastreamento populacional"], ["to allocate", "alocar, distribuir"], ["intervention arm", "braço de intervenção"], ["malignancy", "malignidade"], ["to flag", "sinalizar"], ["recall decision", "decisão de reconvocação"], ["interim analysis", "análise interina"], ["yield", "rendimento, número de achados"], ["node-negative", "sem comprometimento linfonodal"], ["in situ lesion", "lesão in situ"], ["overdiagnosis", "sobrediagnóstico"], ["endpoint", "desfecho"], ["to surface", "surgir, vir à tona"], ["screening round", "rodada de rastreamento"], ["workforce shortage", "falta de profissionais"]],
      task: {
        pt: `<p>Escreva de 150 a 200 palavras em inglês, em dois parágrafos.</p><ol><li>Resuma, como para uma reunião clínica, o desenho e os principais resultados do estudo MASAI.</li><li>Explique por que a taxa de câncer de intervalo é um desfecho mais importante do que o simples aumento da detecção, e diga se os resultados justificam adotar IA no seu serviço.</li></ol>`,
        en: `<p>Write 150 to 200 words in English, in two paragraphs.</p><ol><li>Summarize, as for a clinical meeting, the design and main results of the MASAI trial.</li><li>Explain why the interval cancer rate is a more important endpoint than a simple increase in detection, and say whether the results justify adopting AI in your service.</li></ol>` },
      ex: [
        [
          ["The first paragraph contrasts enthusiasm about AI with ___.", ["the lack of randomized trials", "the high cost of algorithms", "radiologists' resistance"], "Muito entusiasmo, pouca evidência rigorosa.", "Much enthusiasm, little rigorous evidence."],
          ["In the AI arm, recall decisions were made by ___.", ["radiologists", "the software", "the patients"], "Os radiologistas mantiveram a responsabilidade.", "Radiologists retained responsibility."],
          ["The trial first had to show that AI support was ___.", ["safe", "cheaper", "faster than humans"], "Primeiro, segurança.", "Safety first."],
          ["The author warns that higher detection could also mean ___.", ["overdiagnosis", "fewer false positives", "lower costs"], "Pode sinalizar sobrediagnóstico.", "It can signal overdiagnosis."],
          ["One limitation mentioned is that the trial ___.", ["tested only one AI product", "included too few women", "ignored interval cancers"], "Um único produto de IA.", "A single AI product."]
        ],
        { lines: [
            "Few areas have attracted [[1]] much enthusiasm about AI as image interpretation.",
            "Retrospective studies were plentiful; randomized trials were [[2]].",
            "The trial set out [[3]] fill that gap.",
            "Women were randomly allocated to [[4]] double reading or an AI-supported pathway.",
            "Examinations scoring 10 were double read, the remainder single [[5]].",
            "Increased detection can signal overdiagnosis as easily [[6]] benefit.",
            "Interval cancers surface clinically [[7]] screening rounds.",
            "The results justify implementation, particularly [[8]] workforce shortages."
          ],
          answers: { 1: "as", 2: "not", 3: "to", 4: "either", 5: "read", 6: "as", 7: "between", 8: ["amid", "amidst", "given", "during"] },
          why: {
            1: ["As much… as — tanto quanto.", "As much… as."],
            2: ["Elipse: randomized trials were not (plentiful).", "Ellipsis: were not (plentiful)."],
            3: ["Set out to — propor-se a.", "Set out to."],
            4: ["Either… or — ou… ou.", "Either… or."],
            5: ["Single read — lidos uma vez (particípio).", "Single read (participle)."],
            6: ["As easily as — tão facilmente quanto.", "As easily as."],
            7: ["Between rounds — entre rodadas.", "Between rounds."],
            8: ["Amid — em meio a.", "Amid — in the middle of."]
          } },
        { lines: [
            "Algorithms could match radiologists in [[1]] studies.",
            "The software assigned a [[2]] risk score.",
            "The trial first assessed the [[3]] of AI support.",
            "AI support led to a 44% [[4]] in workload.",
            "Higher detection can lead to [[5]].",
            "The authors acknowledged several [[6]]."
          ],
          hint: { 1: "RETROSPECT", 2: "MALIGNANT", 3: "SAFE", 4: "REDUCE", 5: "DIAGNOSE", 6: "LIMIT" },
          answers: { 1: "retrospective", 2: "malignancy", 3: "safety", 4: "reduction", 5: "overdiagnosis", 6: "limitations" },
          why: {
            1: ["Adjetivo — retrospective.", "Adjective — retrospective."],
            2: ["Substantivo usado como adjetivo — malignancy (risk score).", "Noun used as modifier — malignancy."],
            3: ["Substantivo de safe — safety.", "Noun from safe — safety."],
            4: ["Substantivo de reduce: -TION — reduction.", "Noun from reduce: -TION — reduction."],
            5: ["Over- + diagnosis — overdiagnosis.", "Over- + diagnosis — overdiagnosis."],
            6: ["Substantivo plural de limit — limitations.", "Plural noun from limit — limitations."]
          } },
        { lines: [
            ["There were not many randomized trials in real screening programs.", "SHORT", "The field was [[1]] randomized trials in real screening programs."],
            ["The trial aimed to fill that gap.", "SET", "The trial [[2]] fill that gap."],
            ["Radiologists remained fully responsible for recall decisions.", "RETAINED", "Radiologists [[3]] for recall decisions."],
            ["False-positive recalls did not increase.", "RISE", "There was [[4]] false-positive recalls."],
            ["The authors admit the study has limits.", "ACKNOWLEDGE", "The authors [[5]] the study has limits."]
          ],
          answers: {
            1: ["short of"],
            2: ["set out to"],
            3: ["retained full responsibility", "retained responsibility"],
            4: ["no rise in"],
            5: ["acknowledge that"]
          },
          why: {
            1: ["Be short of — ter falta de.", "Be short of."],
            2: ["Set out to — propor-se a.", "Set out to."],
            3: ["Retain responsibility — manter a responsabilidade.", "Retain responsibility."],
            4: ["No rise in — nenhum aumento de.", "No rise in."],
            5: ["Acknowledge that — reconhecer que.", "Acknowledge that."]
          } }
      ]
    },
    C1: {
      text: `
<h2>What MASAI settles, and what it leaves open</h2>
<p>The debate about artificial intelligence in mammography screening has long been conducted on unequal evidential terms. On one side stood an expanding literature of retrospective reader studies, many of them using enriched datasets and favorable comparators; on the other, the reasonable objection that diagnostic accuracy in silico says little about patient outcomes in a functioning program. The Swedish MASAI trial is significant precisely because it moved the question from the former terrain to the latter.</p>
<p>Its design was pragmatic. More than 105,000 women attending routine population screening between 2021 and 2022 were randomized to standard double reading or to an AI-supported strategy in which the Transpara system triaged examinations by malignancy risk: the highest-risk decile went to double reading, the rest to single reading, with algorithmic marks available as decision support. Crucially, the question was not whether AI could read mammograms autonomously, but whether integrating it into an established workflow could preserve safety while redistributing scarce expertise.</p>
<p>The findings have accumulated in stages. A 44% reduction in screen-reading workload, reported in 2023, addressed the operational case. A 29% relative increase in cancer detection without additional false-positive recalls, reported in 2025, was encouraging but ambiguous, since some of the extra yield comprised in situ disease, whose natural history is variable and whose detection is the classic substrate of overdiagnosis. The final analysis, published in The Lancet in 2026, therefore carried the greatest weight: a 12% reduction in interval cancers, with fewer aggressive and advanced tumors, suggests that at least part of the additional detection represents clinically meaningful disease found earlier.</p>
<p>Several questions remain. The trial evaluated one screening round, one commercial product and one national system characterized by experienced readers and high participation; transferability to settings with different workforce structures, equipment or population risk profiles cannot be assumed. Whether interval cancer reductions translate into lower mortality will take years to establish. And the redistribution of reading responsibility raises questions of automation bias and accountability that no trial of this kind is designed to answer. MASAI does not end the debate; it gives it, for the first time, a credible empirical foundation.</p>`,
      vocab: [["evidential", "probatório, relativo à evidência"], ["reader study", "estudo de leitores"], ["enriched dataset", "conjunto de dados enriquecido"], ["comparator", "comparador"], ["in silico", "em computador, por simulação"], ["terrain", "terreno"], ["pragmatic", "pragmático"], ["to triage", "triar"], ["decile", "decil"], ["decision support", "apoio à decisão"], ["workflow", "fluxo de trabalho"], ["scarce expertise", "conhecimento especializado escasso"], ["operational case", "argumento operacional"], ["natural history", "história natural (da doença)"], ["substrate", "substrato, base"], ["clinically meaningful", "clinicamente relevante"], ["transferability", "transferibilidade"], ["risk profile", "perfil de risco"], ["mortality", "mortalidade"], ["automation bias", "viés de automação"], ["empirical foundation", "base empírica"]],
      task: {
        pt: `<p>Escreva um ensaio curto, de 250 a 300 palavras, em inglês. Pergunta: com base no estudo MASAI, sistemas públicos de saúde deveriam adotar a IA no rastreamento do câncer de mama agora, ou esperar mais evidências?</p><p>Apresente os dois lados, use exemplos do texto, considere ao menos um contra-argumento e conclua com uma recomendação clara. Use registro formal.</p>`,
        en: `<p>Write a short essay of 250 to 300 words in English. Question: based on the MASAI trial, should public health systems adopt AI in breast cancer screening now, or wait for more evidence?</p><p>Present both sides, use examples from the text, address at least one counterargument and end with a clear recommendation. Use a formal register.</p>` },
      about: "on whether public health systems should adopt AI in breast cancer screening now",
      ex: [
        [
          ["The first paragraph suggests that earlier evidence was weak because it ___.", ["came mostly from retrospective studies", "was produced in Sweden", "ignored radiologists"], "Vinha sobretudo de estudos retrospectivos.", "It came mostly from retrospective studies."],
          ["MASAI tested whether AI could ___.", ["support an existing workflow safely", "read mammograms with no humans", "replace screening programs"], "Integrar-se ao fluxo de trabalho com segurança.", "Integrate into the workflow safely."],
          ["The 2025 result is described as ambiguous because ___.", ["some extra cancers might be overdiagnosed", "it showed more false positives", "it was not randomized"], "Parte dos achados era doença in situ.", "Part of the yield was in situ disease."],
          ["The 2026 result carried the greatest weight because it ___.", ["addressed clinically meaningful disease", "showed lower costs", "proved lower mortality"], "Indica doença relevante detectada antes.", "It points to meaningful disease found earlier."],
          ["Concerning mortality, the author says ___.", ["it will take years to know", "it has already fallen", "it is irrelevant"], "Levará anos para estabelecer.", "It will take years to establish."],
          ["The last sentence presents MASAI as ___.", ["a credible basis for the debate", "the end of the debate", "a failed experiment"], "Base empírica crível.", "A credible empirical foundation."]
        ],
        { lines: [
            "The debate has long been conducted [[1]] unequal evidential terms.",
            "Accuracy in silico says little [[2]] patient outcomes.",
            "The trial moved the question from the former terrain [[3]] the latter.",
            "The highest-risk decile went to double reading, the rest [[4]] single reading.",
            "The question was not whether AI could read autonomously, [[5]] whether it could preserve safety.",
            "Some of the extra yield comprised in situ disease, [[6]] natural history is variable.",
            "At least part of the detection represents disease found [[7]].",
            "Transferability to other settings cannot [[8]] assumed."
          ],
          answers: { 1: "on", 2: "about", 3: "to", 4: "to", 5: "but", 6: "whose", 7: "earlier", 8: "be" },
          why: {
            1: ["On terms — em termos.", "On terms."],
            2: ["Say little about — dizer pouco sobre.", "Say little about."],
            3: ["From X to Y.", "From X to Y."],
            4: ["Elipse: the rest (went) to.", "Ellipsis: the rest (went) to."],
            5: ["Not X but Y.", "Not X but Y."],
            6: ["Whose — cujo.", "Whose."],
            7: ["Found earlier — encontrado mais cedo.", "Found earlier."],
            8: ["Passiva com modal — cannot be assumed.", "Modal passive — cannot be assumed."]
          } },
        { lines: [
            "Many earlier studies used [[1]] datasets.",
            "The design of the trial was [[2]].",
            "AI was used to [[3]] examinations by risk.",
            "The extra detection was [[4]] at first.",
            "The result suggests clinically [[5]] disease was found earlier.",
            "The [[6]] of the results to other countries is uncertain."
          ],
          hint: { 1: "RICH", 2: "PRAGMATISM", 3: "TRIAGE", 4: "AMBIGUITY", 5: "MEANING", 6: "TRANSFER" },
          answers: { 1: "enriched", 2: "pragmatic", 3: "triage", 4: "ambiguous", 5: "meaningful", 6: "transferability" },
          why: {
            1: ["En- + rich, no particípio — enriched.", "En- + rich, participle — enriched."],
            2: ["Adjetivo de pragmatism — pragmatic.", "Adjective from pragmatism — pragmatic."],
            3: ["Verbo — triage.", "Verb — triage."],
            4: ["Adjetivo de ambiguity — ambiguous.", "Adjective from ambiguity — ambiguous."],
            5: ["Meaning + -ful — meaningful.", "Meaning + -ful — meaningful."],
            6: ["Transfer + -ability — transferability.", "Transfer + -ability — transferability."]
          } },
        { lines: [
            ["Accuracy in a computer tells us little about outcomes for patients.", "SAYS", "Accuracy in silico [[1]] patient outcomes."],
            ["The trial asked whether AI could preserve safety, not whether it could read alone.", "BUT", "The question was not whether AI could read alone, [[2]] could preserve safety."],
            ["The final analysis was the most important.", "WEIGHT", "The final analysis carried [[3]]."],
            ["We cannot assume the results apply elsewhere.", "ASSUMED", "Transferability to other settings [[4]]."],
            ["Establishing an effect on mortality will take years.", "TAKE", "It [[5]] establish an effect on mortality."]
          ],
          answers: {
            1: ["says little about", "says very little about"],
            2: ["but whether it"],
            3: ["the greatest weight", "the most weight"],
            4: ["cannot be assumed", "can't be assumed"],
            5: ["will take years to"]
          },
          why: {
            1: ["Say little about — dizer pouco sobre.", "Say little about."],
            2: ["Not X but Y.", "Not X but Y."],
            3: ["Carry weight — ter peso.", "Carry weight."],
            4: ["Passiva com modal.", "Modal passive."],
            5: ["It will take + tempo + to.", "It will take + time + to."]
          } }
      ]
    }
  }
};
