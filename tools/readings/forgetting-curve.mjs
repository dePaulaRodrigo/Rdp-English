export default {
  set: "forgetting-curve", area: "educacao", icon: "🧠", order: 401, year: 1885,
  title: "The Man Who Memorized Nonsense",
  sub: { pt: "Ebbinghaus (1885), a curva do esquecimento e a revisão espaçada", en: "Ebbinghaus (1885), the forgetting curve and spaced repetition" },
  sum: { pt: "Entre 1880 e 1885, o psicólogo alemão Hermann Ebbinghaus decorou milhares de sílabas sem sentido e mediu quanto esquecia com o tempo. O resultado, a curva do esquecimento, mostra que perdemos muito logo depois de aprender — e que revisar em intervalos crescentes muda tudo. Um experimento de 1885, refeito com sucesso em 2015, que todo professor deveria conhecer.", en: "Between 1880 and 1885, the German psychologist Hermann Ebbinghaus memorized thousands of nonsense syllables and measured how much he forgot over time. The result, the forgetting curve, shows that we lose a lot soon after learning — and that reviewing at increasing intervals changes everything. An 1885 experiment, successfully repeated in 2015, that every teacher should know." },
  tags: ["education", "educação", "teaching", "ensino", "memory", "memória", "forgetting curve", "curva do esquecimento", "spaced repetition", "revisão espaçada", "Ebbinghaus", "psychology", "psicologia", "learning", "aprendizagem"],
  pro: "teacher",
  about: "about the forgetting curve and spaced repetition",
  vocabCheck: "Check my education vocabulary: tell me if any term would sound wrong or unusual to an English-speaking teacher, and suggest the standard term.",
  styleCheck: "Comment on register and style: point out phrases that sound unnatural, too informal or translated from Portuguese, and suggest how an education journal would phrase them.",
  sources: [
    ["Murre, J. M. J. & Dros, J. — Replication and Analysis of Ebbinghaus' Forgetting Curve (PLoS ONE, 2015)", "https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0120644"],
    ["Murre, J. M. J. & Chessa, A. G. — Why Ebbinghaus' savings method from 1885 is a very 'pure' measure of memory performance (Psychonomic Bulletin & Review, 2023)", "https://link.springer.com/article/10.3758/s13423-022-02172-3"],
    ["Ebbinghaus, H. — Memory: A Contribution to Experimental Psychology (1885; English translation 1913, public domain, Classics in the History of Psychology)", "https://psychclassics.yorku.ca/Ebbinghaus/index.htm"],
  ],
  levels: {
    A2: {
      text: `
<h2>How fast do we forget?</h2>
<p>In the 1880s, a German scientist called Hermann Ebbinghaus wanted to answer a simple question: how fast do people forget things? To find out, he did a strange experiment — on himself.</p>
<p>He created thousands of short "nonsense syllables", like WID or ZOF. They had no meaning, so he couldn't connect them to things he already knew. He learned lists of these syllables until he could say them perfectly. Then he waited — 20 minutes, one hour, one day, a month — and learned the same lists again. He measured how much time he saved the second time.</p>
<p>The results surprised many people. He forgot a lot very quickly: a big part was gone after only one day. After that, forgetting was slower. When he drew his results on a graph, it made a curve that goes down fast and then becomes flatter. We call it the "forgetting curve". He published his work in 1885.</p>
<p>Ebbinghaus also noticed something important: when he studied a list again on different days, he remembered it for longer. Today, many teachers and language apps use this idea. It is called "spaced repetition": you review new words after one day, then after a few days, then after a week, and so on.</p>`,
      vocab: [["scientist", "cientista"], ["to forget", "esquecer"], ["experiment", "experimento"], ["himself", "ele mesmo"], ["nonsense", "sem sentido"], ["syllable", "sílaba"], ["meaning", "significado"], ["list", "lista"], ["to measure", "medir"], ["to save (time)", "economizar (tempo)"], ["quickly", "rapidamente"], ["graph", "gráfico"], ["curve", "curva"], ["to notice", "perceber"], ["to review", "revisar"]],
      task: {
        pt: `<p>Escreva de 3 a 5 frases em inglês sobre o texto. Responda: o que Ebbinghaus fez no experimento? O que é a curva do esquecimento? Como você revisa o vocabulário novo de inglês? Vai mudar algo depois de ler o texto?</p><p>Use o passado simples para o experimento e o presente simples para os seus hábitos.</p>`,
        en: `<p>Write 3 to 5 sentences in English about the text. Answer: what did Ebbinghaus do in his experiment? What is the forgetting curve? How do you review new English vocabulary? Will you change anything after reading the text?</p><p>Use the past simple for the experiment and the present simple for your habits.</p>` },
      ex: [
        [
          ["Ebbinghaus did his experiment on ___.", ["himself", "his students", "animals"], "Nele mesmo.", "Himself."],
          ["He used nonsense syllables because ___.", ["they had no meaning", "they were easy", "they were English words"], "Não tinham significado.", "They had no meaning."],
          ["He measured ___.", ["how much time he saved the second time", "his heart rate", "how many books he read"], "Quanto tempo economizava na segunda vez.", "How much time he saved the second time."],
          ["Most forgetting happened ___.", ["very soon after learning", "after one year", "never"], "Logo depois de aprender.", "Soon after learning."],
          ["Spaced repetition means reviewing ___.", ["after one day, then a few days, then a week", "only once", "every hour for one day"], "Em intervalos crescentes.", "At growing intervals."]
        ],
        [
          ["A person who does research in science is a ___.", ["scientist", "teacher", "syllable"], "Scientist — cientista.", "Scientist."],
          ["A picture that shows numbers with lines is a ___.", ["graph", "list", "meaning"], "Graph — gráfico.", "Graph."],
          ["To study something again is to ___ it.", ["review", "forget", "measure"], "Review — revisar.", "Review."],
          ["To find the size or amount of something is to ___ it.", ["measure", "notice", "save"], "Measure — medir.", "Measure."],
          ["\"WID\" and \"ZOF\" are nonsense ___.", ["syllables", "sentences", "graphs"], "Syllables — sílabas.", "Syllables."]
        ],
        { lines: [
            "Ebbinghaus learned lists of [[1]] syllables.",
            "He discovered that we [[2]] a lot very quickly.",
            "His results made a [[3]] on a graph.",
            "When he studied a list on different days, he [[4]] it for longer. Today, teachers use spaced [[5]]: you [[6]] new words at growing intervals."
          ],
          bank: ["nonsense", "forget", "curve", "remembered", "repetition", "review", "famous", "sell", "line"],
          answers: { 1: "nonsense", 2: "forget", 3: "curve", 4: "remembered", 5: "repetition", 6: "review" },
          why: {
            1: ["Nonsense syllables — sílabas sem sentido.", "Nonsense syllables."],
            2: ["We forget — esquecemos.", "We forget."],
            3: ["Curve — curva.", "Curve."],
            4: ["Remembered — lembrou.", "Remembered."],
            5: ["Spaced repetition.", "Spaced repetition."],
            6: ["Review — revisar.", "Review."]
          } },
        { id: "time-expressions", title: "Time Expressions: After, For, Until",
          ipt: "Escolha a palavra correta. After = depois de; for = durante (duração); until = até (um momento).",
          ien: "Choose the correct word. After = following a point in time; for = duration; until = up to a point in time.",
          lines: [
            "He learned the list [[1]] he could say it perfectly.",
            "A big part was gone [[2]] only one day.",
            "He remembered the list [[3]] a long time.",
            "Review new words [[4]] one day, then [[5]] a week."
          ],
          opts: { 1: ["until", "for", "after"], 2: ["after", "for", "until"], 3: ["for", "until", "after"], 4: ["after", "for", "until"], 5: ["after", "for", "during"] },
          answers: { 1: "until", 2: "after", 3: "for", 4: "after", 5: "after" },
          why: {
            1: ["Until — até (o momento em que conseguiu).", "Until — up to that moment."],
            2: ["After one day — depois de um dia.", "After one day."],
            3: ["For a long time — durante muito tempo.", "For a long time."],
            4: ["After one day.", "After one day."],
            5: ["Then after a week.", "Then after a week."]
          } }
      ]
    },
    B1: {
      text: `
<h2>Ebbinghaus and the science of forgetting</h2>
<p>Before the 1880s, memory was a subject for philosophers, not for experiments. Hermann Ebbinghaus, a young German researcher, believed it could be measured. Between 1880 and 1885 he carried out a long series of tests using the only subject available to him all the time: himself.</p>
<p>To avoid the influence of meaning, Ebbinghaus invented "nonsense syllables" — combinations of consonant, vowel and consonant such as WID or ZOF. Real words, he thought, would trigger different associations and make the results unreliable. He memorized lists of these syllables until he could repeat them twice without error, and recorded exactly how long it took. Later, after intervals ranging from twenty minutes to a month, he relearned the same lists. If relearning took less time than the original learning, the difference — which he called "savings" — showed how much was still in memory.</p>
<p>His findings, published in 1885 in a book called <i>Über das Gedächtnis</i> ("On Memory"), revealed a clear pattern. Forgetting was fastest in the first hours after learning and then slowed down; a large part of the savings disappeared within a day, but what remained after a few days was lost much more slowly. Plotted on a graph, this produced the famous forgetting curve. He also found that spreading study sessions over several days was more efficient than repeating a list many times in one session.</p>
<p>Ebbinghaus's results were remarkably solid. In 2015, two researchers in Amsterdam repeated his experiment, with one person spending about 70 hours learning and relearning lists, and obtained a curve very similar to the original. Today his ideas are the foundation of spaced repetition, used in flashcard apps, language courses and exam preparation all over the world.</p>`,
      vocab: [["philosopher", "filósofo"], ["to carry out", "realizar"], ["subject", "sujeito (de pesquisa), participante"], ["influence", "influência"], ["consonant", "consoante"], ["vowel", "vogal"], ["to trigger", "provocar, desencadear"], ["association", "associação"], ["unreliable", "não confiável"], ["interval", "intervalo"], ["to relearn", "reaprender"], ["savings", "economia (de tempo)"], ["finding", "descoberta, resultado"], ["pattern", "padrão"], ["to plot", "marcar (num gráfico)"], ["to spread", "distribuir, espalhar"], ["flashcard", "cartão de memorização"]],
      task: {
        pt: `<p>Escreva um parágrafo de 80 a 120 palavras em inglês. Explique, com as suas palavras, como Ebbinghaus mediu a memória e o que a curva do esquecimento mostra. Depois proponha um plano simples de revisão espaçada para um aluno que aprendeu 20 palavras novas hoje.</p><p>Dica: use <i>first, then, after that, finally</i> para organizar o plano.</p>`,
        en: `<p>Write a paragraph of 80 to 120 words in English. Explain, in your own words, how Ebbinghaus measured memory and what the forgetting curve shows. Then suggest a simple spaced-repetition plan for a student who learned 20 new words today.</p><p>Tip: use <i>first, then, after that, finally</i> to organize the plan.</p>` },
      ex: [
        [
          ["Before the 1880s, memory was mainly studied by ___.", ["philosophers", "doctors", "engineers"], "Filósofos.", "Philosophers."],
          ["Ebbinghaus avoided real words because they would ___.", ["trigger different associations", "be too long", "be too easy to forget"], "Provocariam associações diferentes.", "They would trigger associations."],
          ["\"Savings\" measured ___.", ["the time saved when relearning", "money spent on books", "the number of lists"], "O tempo economizado ao reaprender.", "Time saved when relearning."],
          ["Forgetting was fastest ___.", ["in the first hours after learning", "after a month", "after a year"], "Nas primeiras horas.", "In the first hours."],
          ["The 2015 replication found ___.", ["a curve very similar to the original", "no forgetting at all", "a completely different curve"], "Curva muito parecida.", "A very similar curve."]
        ],
        { title: "Learning Science Vocabulary in Context",
          lines: [
            "Ebbinghaus [[1]] out a long series of tests.",
            "Real words would [[2]] different associations.",
            "He relearned the lists after different [[3]].",
            "His findings revealed a clear [[4]].",
            "He [[5]] the results on a graph.",
            "Many apps use [[6]] to help students review."
          ],
          bank: ["carried", "trigger", "intervals", "pattern", "plotted", "flashcards", "brought", "prevent", "recipes"],
          answers: { 1: "carried", 2: "trigger", 3: "intervals", 4: "pattern", 5: "plotted", 6: "flashcards" },
          why: {
            1: ["Carry out — realizar.", "Carry out."],
            2: ["Trigger — desencadear.", "Trigger."],
            3: ["Intervals — intervalos.", "Intervals."],
            4: ["Pattern — padrão.", "Pattern."],
            5: ["Plot — marcar no gráfico.", "Plot."],
            6: ["Flashcards — cartões.", "Flashcards."]
          } },
        { lines: [
            "Real words would make the results [[1]].",
            "Each [[2]] took a certain amount of time.",
            "His results were [[3]] solid.",
            "Spreading sessions was more [[4]].",
            "The 2015 study was a successful [[5]].",
            "His ideas are the [[6]] of spaced repetition."
          ],
          hint: { 1: "RELY", 2: "REPEAT", 3: "REMARKABLE", 4: "EFFICIENCY", 5: "REPLICATE", 6: "FOUND" },
          answers: { 1: "unreliable", 2: "repetition", 3: "remarkably", 4: "efficient", 5: "replication", 6: "foundation" },
          why: {
            1: ["Un- + rely + -able — unreliable.", "Un- + rely + -able — unreliable."],
            2: ["Substantivo de repeat — repetition.", "Noun from repeat — repetition."],
            3: ["Advérbio — remarkably.", "Adverb — remarkably."],
            4: ["Adjetivo de efficiency — efficient.", "Adjective from efficiency — efficient."],
            5: ["Substantivo de replicate — replication.", "Noun from replicate — replication."],
            6: ["Substantivo de found — foundation.", "Noun from found — foundation."]
          } },
        [
          ["Ebbinghaus tested himself probably because ___.", ["he was always available and consistent", "nobody else wanted money", "it was required by law"], "Ele estava sempre disponível.", "He was always available."],
          ["The forgetting curve suggests that teachers should ___.", ["review new material soon after teaching it", "never review", "teach only once a month"], "Revisar logo depois de ensinar.", "Review soon after teaching."],
          ["Cramming (studying a lot in one night) is less effective because ___.", ["spread-out sessions are more efficient", "it uses nonsense syllables", "the brain cannot learn at night"], "Sessões espaçadas são mais eficientes.", "Spaced sessions are more efficient."],
          ["The 2015 replication is important because it shows that ___.", ["Ebbinghaus's results were not just luck", "memory has changed since 1885", "apps are better than books"], "Os resultados não foram sorte.", "The results were not luck."]
        ]
      ]
    },
    B2: {
      text: `
<h2>The forgetting curve: a nineteenth-century experiment for twenty-first-century classrooms</h2>
<p>Hermann Ebbinghaus's <i>Über das Gedächtnis</i>, published in 1885, is often cited as the moment memory became a subject of experimental science. Its method was austere to the point of eccentricity. Working alone and serving as his own subject, Ebbinghaus spent years memorizing lists of nonsense syllables — consonant-vowel-consonant strings like WID and ZOF — chosen precisely because they lacked meaning and would therefore, he hoped, be equally unfamiliar. He learned each list until he could recite it flawlessly, then relearned it after intervals of between twenty minutes and a month.</p>
<p>Rather than asking how much he could recall, Ebbinghaus measured what he called "savings": the reduction in time needed to relearn a list compared with learning it the first time. This was an ingenious choice. Even when he could not consciously retrieve a single syllable, relearning was often faster, revealing traces of memory that a simple recall test would have missed.</p>
<p>The results traced a now-familiar shape. Forgetting was steep at first and then levelled off: much of what had been learned was lost within the first day, while what survived decayed far more gradually. Just as importantly for educators, Ebbinghaus found that distributing repetitions across several days produced more durable retention than massing the same number of repetitions into a single session — the earliest experimental evidence for what psychologists now call the spacing effect.</p>
<p>Single-subject studies are usually treated with suspicion, so it is notable how well Ebbinghaus's data have held up. A 2015 replication by Jaap Murre and Joeri Dros at the University of Amsterdam, in which one participant devoted some seventy hours to learning and relearning lists, produced a curve strikingly close to the original — with one intriguing difference, a small upward jump at the 24-hour point that the authors linked to sleep. For teachers, the practical implications are clear: new material should be revisited soon after it is introduced, reviews should be spaced at increasing intervals, and the habit of cramming before exams, however popular, works against long-term learning.</p>`,
      vocab: [["austere", "austero, rigoroso"], ["eccentricity", "excentricidade"], ["string", "sequência"], ["to recite", "recitar"], ["flawlessly", "sem falhas"], ["to recall", "lembrar, evocar"], ["ingenious", "engenhoso"], ["to retrieve", "recuperar (da memória)"], ["trace", "vestígio"], ["steep", "íngreme, acentuado"], ["to level off", "estabilizar"], ["to decay", "decair, deteriorar"], ["to distribute", "distribuir"], ["retention", "retenção"], ["to mass", "concentrar, agrupar"], ["spacing effect", "efeito do espaçamento"], ["to hold up", "manter-se válido"], ["intriguing", "intrigante"], ["to cram", "estudar tudo de última hora"]],
      task: {
        pt: `<p>Escreva de 150 a 200 palavras em inglês, em dois parágrafos.</p><ol><li>Explique por que medir a \"economia\" de tempo era mais engenhoso do que testar só a lembrança.</li><li>Como professor (ou aluno), como você aplicaria o efeito do espaçamento num curso de idiomas? Seja concreto.</li></ol>`,
        en: `<p>Write 150 to 200 words in English, in two paragraphs.</p><ol><li>Explain why measuring "savings" was more ingenious than simply testing recall.</li><li>As a teacher (or student), how would you apply the spacing effect in a language course? Be specific.</li></ol>` },
      ex: [
        [
          ["Nonsense syllables were chosen because they would be ___.", ["equally unfamiliar", "easy to pronounce", "fun to learn"], "Igualmente desconhecidas.", "Equally unfamiliar."],
          ["The savings method could detect memory even when Ebbinghaus ___.", ["could not consciously recall anything", "remembered everything", "used real words"], "Não lembrava nada conscientemente.", "Could not consciously recall."],
          ["Distributing repetitions across days produced ___.", ["more durable retention", "faster forgetting", "no difference"], "Retenção mais duradoura.", "More durable retention."],
          ["The 2015 replication found a small jump at 24 hours, linked to ___.", ["sleep", "coffee", "a computer error"], "Ao sono.", "Sleep."],
          ["According to the text, cramming ___.", ["works against long-term learning", "is the best strategy", "was recommended by Ebbinghaus"], "Prejudica o aprendizado de longo prazo.", "Works against long-term learning."]
        ],
        { lines: [
            "Its method was austere [[1]] the point of eccentricity.",
            "The syllables were chosen precisely because they lacked meaning and would [[2]], he hoped, be equally unfamiliar.",
            "[[3]] than asking how much he could recall, he measured savings.",
            "Relearning was compared [[4]] learning it the first time.",
            "Forgetting was steep at first and then levelled [[5]].",
            "It is notable how well his data have held [[6]].",
            "One participant devoted some seventy hours [[7]] learning lists.",
            "Cramming, [[8]] popular, works against long-term learning."
          ],
          answers: { 1: "to", 2: "therefore", 3: "Rather", 4: "with", 5: "off", 6: "up", 7: "to", 8: "however" },
          why: {
            1: ["To the point of — a ponto de.", "To the point of."],
            2: ["Therefore — portanto.", "Therefore."],
            3: ["Rather than + -ing.", "Rather than + -ing."],
            4: ["Compared with.", "Compared with."],
            5: ["Level off — estabilizar.", "Level off."],
            6: ["Hold up — manter-se válido.", "Hold up."],
            7: ["Devote time to + -ing.", "Devote time to + -ing."],
            8: ["However + adjetivo — por mais que.", "However + adjective."]
          } },
        { lines: [
            "His method bordered on [[1]].",
            "He could recite each list [[2]].",
            "Measuring savings was an [[3]] choice.",
            "Spacing produced more durable [[4]].",
            "The replication was [[5]] close to the original.",
            "The upward jump was an [[6]] difference."
          ],
          hint: { 1: "ECCENTRIC", 2: "FLAW", 3: "INGENUITY", 4: "RETAIN", 5: "STRIKE", 6: "INTRIGUE" },
          answers: { 1: "eccentricity", 2: "flawlessly", 3: "ingenious", 4: "retention", 5: "strikingly", 6: "intriguing" },
          why: {
            1: ["Substantivo de eccentric — eccentricity.", "Noun from eccentric — eccentricity."],
            2: ["Flaw + -less + -ly — flawlessly.", "Flaw + -less + -ly — flawlessly."],
            3: ["Adjetivo de ingenuity — ingenious.", "Adjective from ingenuity — ingenious."],
            4: ["Substantivo de retain — retention.", "Noun from retain — retention."],
            5: ["Advérbio de striking — strikingly.", "Adverb from striking — strikingly."],
            6: ["Adjetivo -ing: intriguing.", "-ing adjective: intriguing."]
          } },
        { lines: [
            ["He measured savings instead of asking how much he could recall.", "RATHER", "He measured savings [[1]] how much he could recall."],
            ["After a steep drop, forgetting became stable.", "LEVELLED", "After a steep drop, forgetting [[2]]."],
            ["Ebbinghaus's data have remained valid over time.", "HELD", "Ebbinghaus's data have [[3]] time."],
            ["One participant spent about seventy hours learning lists.", "DEVOTED", "One participant [[4]] learning lists."],
            ["Cramming is popular, but it works against long-term learning.", "HOWEVER", "Cramming, [[5]], works against long-term learning."]
          ],
          answers: {
            1: ["rather than asking"],
            2: ["levelled off", "leveled off"],
            3: ["held up over"],
            4: ["devoted about seventy hours to", "devoted some seventy hours to"],
            5: ["however popular it is", "however popular"]
          },
          why: {
            1: ["Rather than + -ing.", "Rather than + -ing."],
            2: ["Level off.", "Level off."],
            3: ["Hold up over time.", "Hold up over time."],
            4: ["Devote time to + -ing.", "Devote time to + -ing."],
            5: ["However + adjetivo.", "However + adjective."]
          } }
      ]
    },
    C1: {
      text: `
<h2>Measuring the unmeasurable: Ebbinghaus and the architecture of forgetting</h2>
<p>When Hermann Ebbinghaus set out, around 1880, to subject human memory to quantitative measurement, the prevailing view — inherited from philosophy — held that the higher mental processes were too fluid and too private to be studied experimentally. His response was to strip the problem down until it became tractable. He would be his own subject; the material would be some 2,300 nonsense syllables of the form consonant-vowel-consonant, selected to minimize the confounding effects of meaning and prior association; and the dependent measure would be time. Over several years, often running multiple sessions a day under tightly controlled conditions, he learned lists to a criterion of two error-free recitations and relearned them after delays ranging from twenty minutes to thirty-one days.</p>
<p>The crucial innovation was the savings method. Instead of relying on what he could consciously recall — a measure that registers nothing once an item falls below the threshold of retrieval — Ebbinghaus quantified the proportional reduction in the time required to relearn a list. Savings could persist long after recall had failed, exposing a residue of learning invisible to cruder tests. Recent analyses have argued that this makes the method an unusually "pure" index of memory, less contaminated by guessing and response strategies than recognition or recall.</p>
<p>From these data emerged the forgetting curve: a precipitous initial decline followed by an increasingly shallow tail, which Ebbinghaus fitted first to a power function and later to a logarithmic one. Equally consequential, though less often remembered, were his findings on repetition. Additional study continued to strengthen retention even beyond the point of perfect recitation, and repetitions distributed over days yielded markedly more durable learning than the same number crammed into a single sitting. In effect, he documented both overlearning and the spacing effect half a century before either became a staple of educational psychology.</p>
<p>The obvious objection — that a single, highly motivated scientist memorizing meaningless strings is a poor model for children learning history — has some force, and later research has shown that meaningful, well-organized material is forgotten more slowly. Yet the shape of the curve has proved remarkably robust. Murre and Dros's 2015 replication reproduced it closely, adding a modest rise at the one-day interval plausibly attributable to sleep-dependent consolidation. The pedagogical lesson is less that forgetting is inevitable than that it is predictable, and therefore manageable: curricula built around cumulative review, low-stakes retrieval and expanding intervals between encounters work with the architecture of memory rather than against it.</p>`,
      vocab: [["quantitative", "quantitativo"], ["prevailing", "predominante"], ["fluid", "fluido, instável"], ["to strip down", "reduzir ao essencial"], ["tractable", "tratável, manejável"], ["confounding", "de confusão (variável de confusão)"], ["dependent measure", "medida dependente"], ["criterion", "critério"], ["threshold", "limiar"], ["to quantify", "quantificar"], ["residue", "resíduo"], ["crude", "rudimentar, grosseiro"], ["contaminated", "contaminado"], ["precipitous", "abrupto, vertiginoso"], ["shallow", "suave, raso"], ["overlearning", "superaprendizagem"], ["staple", "elemento básico"], ["robust", "robusto"], ["consolidation", "consolidação"], ["cumulative review", "revisão cumulativa"], ["low-stakes", "de baixo risco, sem peso na nota"]],
      task: {
        pt: `<p>Escreva um ensaio curto, de 250 a 300 palavras, em inglês. Pergunta: \"O esquecimento não é inevitável, é previsível — e portanto administrável.\" Como isso deveria mudar o planejamento de um curso (de idiomas ou da sua área)?</p><p>Considere a objeção de que Ebbinghaus usou material sem sentido, discuta ao menos um contra-argumento e conclua com recomendações concretas. Use registro formal.</p>`,
        en: `<p>Write a short essay of 250 to 300 words in English. Question: "Forgetting is not inevitable but predictable — and therefore manageable." How should this change the way a course (in languages or in your field) is planned?</p><p>Consider the objection that Ebbinghaus used meaningless material, address at least one counterargument and end with concrete recommendations. Use a formal register.</p>` },
      about: "on how the predictability of forgetting should change course design",
      ex: [
        [
          ["The prevailing view before Ebbinghaus was that higher mental processes were ___.", ["too fluid and private for experiments", "easy to measure", "purely physical"], "Fluidos e privados demais.", "Too fluid and private."],
          ["Ebbinghaus's strategy was to ___.", ["strip the problem down until it was tractable", "study as many people as possible", "rely on philosophy"], "Reduzir o problema ao essencial.", "Strip the problem down."],
          ["The savings method is valuable because it ___.", ["detects learning even after recall has failed", "measures only recognition", "is faster than recall"], "Detecta aprendizado mesmo sem lembrança.", "It detects learning after recall fails."],
          ["The author says Ebbinghaus documented overlearning and spacing ___.", ["half a century before they became standard", "after modern psychologists", "by accident"], "Meio século antes de virarem padrão.", "Half a century early."],
          ["The main objection to Ebbinghaus's work concerns ___.", ["the use of a single subject and meaningless material", "his mathematics", "his nationality"], "Um só sujeito e material sem sentido.", "A single subject and meaningless material."],
          ["The pedagogical lesson is that forgetting is ___.", ["predictable and therefore manageable", "inevitable and hopeless", "caused by sleep"], "Previsível e administrável.", "Predictable and manageable."]
        ],
        { lines: [
            "He set [[1]] to subject memory to quantitative measurement.",
            "His response was to strip the problem down [[2]] it became tractable.",
            "He learned lists [[3]] a criterion of two error-free recitations.",
            "[[4]] of relying on conscious recall, he quantified savings.",
            "Savings could persist long [[5]] recall had failed.",
            "Additional study strengthened retention even beyond the point [[6]] perfect recitation.",
            "The objection has some [[7]].",
            "Such curricula work with the architecture of memory rather [[8]] against it."
          ],
          answers: { 1: "out", 2: "until", 3: "to", 4: "Instead", 5: "after", 6: "of", 7: "force", 8: "than" },
          why: {
            1: ["Set out to — propor-se a.", "Set out to."],
            2: ["Until — até que.", "Until."],
            3: ["To a criterion — até um critério.", "To a criterion."],
            4: ["Instead of + -ing.", "Instead of + -ing."],
            5: ["Long after.", "Long after."],
            6: ["The point of.", "The point of."],
            7: ["Have some force — ter certo peso.", "Have some force."],
            8: ["Rather than.", "Rather than."]
          } },
        { lines: [
            "He wanted a [[1]] measurement of memory.",
            "He made the problem [[2]] by simplifying it.",
            "Ebbinghaus [[3]] the reduction in relearning time.",
            "Savings revealed a [[4]] of learning.",
            "The initial decline was [[5]].",
            "The shape of the curve has proved [[6]] robust."
          ],
          hint: { 1: "QUANTITY", 2: "TRACT", 3: "QUANTITY", 4: "RESIDUAL", 5: "PRECIPICE", 6: "REMARK" },
          answers: { 1: "quantitative", 2: "tractable", 3: "quantified", 4: "residue", 5: "precipitous", 6: "remarkably" },
          why: {
            1: ["Adjetivo de quantity — quantitative.", "Adjective from quantity — quantitative."],
            2: ["Adjetivo — tractable.", "Adjective — tractable."],
            3: ["Verbo quantify, passado — quantified.", "Verb quantify, past — quantified."],
            4: ["Substantivo de residual — residue.", "Noun from residual — residue."],
            5: ["Adjetivo de precipice — precipitous.", "Adjective from precipice — precipitous."],
            6: ["Advérbio — remarkably.", "Adverb — remarkably."]
          } },
        { lines: [
            ["He simplified the problem until it could be managed.", "STRIPPED", "He [[1]] until it became tractable."],
            ["Instead of relying on recall, he measured savings.", "RATHER", "He measured savings [[2]] on recall."],
            ["Savings continued to exist long after recall had failed.", "PERSIST", "Savings could [[3]] recall had failed."],
            ["The objection is partly valid.", "FORCE", "The objection [[4]]."],
            ["These curricula cooperate with how memory works instead of opposing it.", "AGAINST", "These curricula work with memory [[5]] it."]
          ],
          answers: {
            1: ["stripped the problem down", "stripped down the problem"],
            2: ["rather than relying"],
            3: ["persist long after"],
            4: ["has some force"],
            5: ["rather than against"]
          },
          why: {
            1: ["Strip something down.", "Strip something down."],
            2: ["Rather than + -ing.", "Rather than + -ing."],
            3: ["Persist long after.", "Persist long after."],
            4: ["Have some force.", "Have some force."],
            5: ["Rather than against.", "Rather than against."]
          } }
      ]
    }
  }
};
