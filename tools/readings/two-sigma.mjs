export default {
  set: "two-sigma", area: "educacao", icon: "🎯", order: 421, year: 1984,
  title: "The Two Sigma Problem",
  sub: { pt: "Benjamin Bloom (1984), aulas particulares e o sonho do tutor para todos", en: "Benjamin Bloom (1984), one-to-one tutoring and the dream of a tutor for everyone" },
  sum: { pt: "Em 1984, o psicólogo Benjamin Bloom relatou que alunos com aulas individuais ficaram, em média, acima de 98% dos colegas de uma turma comum. O problema: não há professores para todos. O desafio de Bloom — encontrar formas de ensino em grupo tão eficazes quanto a aula particular — inspirou décadas de pesquisa e, hoje, a promessa dos tutores com inteligência artificial. O texto também mostra por que o número famoso merece cautela.", en: "In 1984, the psychologist Benjamin Bloom reported that students who received one-to-one tutoring performed, on average, better than 98% of their peers in a regular class. The problem: there are not enough teachers for everyone. Bloom's challenge — to find group methods as effective as tutoring — inspired decades of research and, today, the promise of AI tutors. The text also shows why the famous figure deserves caution." },
  tags: ["education", "educação", "teaching", "ensino", "tutoring", "aula particular", "Bloom", "two sigma", "2 sigma", "mastery learning", "aprendizagem para o domínio", "effect size", "tamanho de efeito", "AI tutor", "tutor com IA"],
  pro: "teacher",
  about: "about Bloom's two sigma problem and one-to-one tutoring",
  vocabCheck: "Check my education vocabulary: tell me if any term would sound wrong or unusual to an English-speaking teacher or education researcher, and suggest the standard term.",
  styleCheck: "Comment on register and style: point out phrases that sound unnatural, too informal or translated from Portuguese, and suggest how an education journal would phrase them.",
  sources: [
    ["Bloom, B. S. — The 2 Sigma Problem: The Search for Methods of Group Instruction as Effective as One-to-One Tutoring (Educational Researcher, 1984)", "https://www.gwern.net/doc/psychology/1984-bloom.pdf"],
    ["Two-Sigma Tutoring: Separating Science Fiction from Science Fact (Education Next)", "https://www.educationnext.org/two-sigma-tutoring-separating-science-fiction-from-science-fact/"],
    ["In Pursuit of the Holy Grail — review of Bloom's article (Lumen Learning)", "https://lumenlearning.com/holy-grail/"],
  ],
  levels: {
    A2: {
      text: `
<h2>One teacher, one student</h2>
<p>Is it better to learn in a big class or with a private teacher? Most people think a private teacher is better. But how much better? In 1984, an American education researcher, Benjamin Bloom, wrote a famous article about this question.</p>
<p>Bloom described studies with three groups of students. The first group studied in a normal class with about 30 students and one teacher. The second group also studied in a class, but the teacher gave frequent tests and extra help before moving to the next topic. The third group had a tutor — one teacher for one student, or for two or three students.</p>
<p>The results were impressive. The average student with a tutor did better than 98% of the students in the normal class. In statistics, this difference is called "two sigma". But there was a problem: private teachers are expensive, and no country can give every child a tutor. So Bloom asked: can we find ways to teach groups that work as well as a tutor? He called this the "two sigma problem".</p>
<p>Today, some people believe computers and artificial intelligence can be tutors for everyone. Other researchers say we must be careful: the 1984 results were special, and most new teaching methods have much smaller effects.</p>`,
      vocab: [["private teacher", "professor particular"], ["researcher", "pesquisador"], ["article", "artigo"], ["group", "grupo"], ["frequent", "frequente"], ["extra help", "ajuda extra"], ["topic", "tópico, assunto"], ["tutor", "tutor, professor particular"], ["impressive", "impressionante"], ["average", "médio"], ["statistics", "estatística"], ["expensive", "caro"], ["to work (well)", "funcionar (bem)"], ["artificial intelligence", "inteligência artificial"], ["careful", "cuidadoso"]],
      task: {
        pt: `<p>Escreva de 3 a 5 frases em inglês sobre o texto. Responda: quais eram os três grupos? O que é o \"two sigma problem\"? Você prefere estudar inglês numa turma, com um professor particular ou com um aplicativo? Por quê?</p><p>Use <i>better than</i> e <i>more ... than</i> para comparar.</p>`,
        en: `<p>Write 3 to 5 sentences in English about the text. Answer: what were the three groups? What is the "two sigma problem"? Do you prefer to study English in a class, with a private teacher or with an app? Why?</p><p>Use <i>better than</i> and <i>more ... than</i> to compare.</p>` },
      ex: [
        [
          ["Bloom's article was published in ___.", ["1984", "1948", "2004"], "1984.", "1984."],
          ["The normal class had about ___ students.", ["30", "3", "300"], "Cerca de 30.", "About 30."],
          ["The second group's teacher gave ___.", ["frequent tests and extra help", "no tests", "only homework"], "Testes frequentes e ajuda extra.", "Frequent tests and extra help."],
          ["The average tutored student did better than ___ of the normal class.", ["98%", "50%", "2%"], "98%.", "98%."],
          ["The \"two sigma problem\" is how to ___.", ["make group teaching as good as a tutor", "pay tutors less", "give more tests"], "Fazer o ensino em grupo tão bom quanto um tutor.", "Make group teaching as good as tutoring."]
        ],
        [
          ["A teacher for one student is a ___.", ["tutor", "researcher", "group"], "Tutor.", "Tutor."],
          ["Something that happens often is ___.", ["frequent", "expensive", "careful"], "Frequent — frequente.", "Frequent."],
          ["Something that costs a lot is ___.", ["expensive", "average", "impressive"], "Expensive — caro.", "Expensive."],
          ["A subject in a lesson is a ___.", ["topic", "tutor", "statistic"], "Topic — tópico.", "Topic."],
          ["A person who studies a subject scientifically is a ___.", ["researcher", "student", "tutor"], "Researcher — pesquisador.", "Researcher."]
        ],
        { lines: [
            "Bloom compared a normal class, a class with frequent tests, and students with a [[1]].",
            "Tutored students did much [[2]] than students in the normal class.",
            "But tutors are [[3]], so Bloom looked for group methods that [[4]] as well.",
            "Some people think [[5]] intelligence can help. Others say we must be [[6]]."
          ],
          bank: ["tutor", "better", "expensive", "work", "artificial", "careful", "cheap", "worse", "natural"],
          answers: { 1: "tutor", 2: "better", 3: "expensive", 4: "work", 5: "artificial", 6: "careful" },
          why: {
            1: ["Tutor — professor particular.", "Tutor."],
            2: ["Much better than.", "Much better than."],
            3: ["Expensive — caros.", "Expensive."],
            4: ["Work as well — funcionar tão bem.", "Work as well."],
            5: ["Artificial intelligence.", "Artificial intelligence."],
            6: ["Careful — cuidadosos.", "Careful."]
          } },
        { id: "as-as", title: "Comparing: as ... as, not as ... as",
          ipt: "Escolha a forma correta. As + adjetivo/advérbio + as = tão... quanto. Not as ... as = não tão... quanto.",
          ien: "Choose the correct form. As + adjective/adverb + as = equally. Not as ... as = less.",
          lines: [
            "Can group teaching be as effective [[1]] a tutor?",
            "Big classes are not as [[2]] as private lessons.",
            "Tutors are not as cheap [[3]] apps.",
            "Some apps work almost as [[4]] as a human tutor.",
            "New methods are not [[5]] powerful as Bloom's results."
          ],
          opts: { 1: ["as", "than", "like"], 2: ["effective", "more effective", "effectiver"], 3: ["as", "than", "so"], 4: ["well", "good", "better"], 5: ["as", "so much", "more"] },
          answers: { 1: "as", 2: "effective", 3: "as", 4: "well", 5: "as" },
          why: {
            1: ["As effective as.", "As effective as."],
            2: ["Not as + adjetivo base + as.", "Not as + base adjective + as."],
            3: ["Not as cheap as.", "Not as cheap as."],
            4: ["Advérbio: work as well as.", "Adverb: work as well as."],
            5: ["Not as powerful as.", "Not as powerful as."]
          } }
      ]
    },
    B1: {
      text: `
<h2>Bloom's challenge: making groups as good as tutors</h2>
<p>In 1984, the educational psychologist Benjamin Bloom, already famous for a classification of learning objectives known as "Bloom's taxonomy", published an article with an unusual title: "The 2 Sigma Problem". It summarized doctoral research carried out by two of his students at the University of Chicago, who had compared three ways of teaching the same course.</p>
<p>In the conventional condition, about thirty students learned with one teacher, and tests were given periodically for grading. In the "mastery learning" condition, the class was the same size, but after each unit students took a short formative test; those who had not mastered the material received corrective help before the class moved on. In the tutoring condition, students worked with a tutor alone or in groups of two or three, also with formative tests and correction.</p>
<p>The differences were striking. The average student under mastery learning scored about one standard deviation above the average of the conventional class. The average tutored student scored about two standard deviations higher — better than 98% of the students taught conventionally. Bloom concluded that most students are capable of far more than they usually achieve. But one-to-one tutoring, he noted, is "too costly for most societies to bear on a large scale". The challenge, therefore, was to find methods of group instruction that could come close to the same results.</p>
<p>Bloom's article became one of the most cited in education. In recent years, it has been used to promote AI tutoring software. However, researchers have pointed out that the original studies were small and short, that they combined tutoring with mastery learning, and that their results have never been fully replicated. Most educational interventions produce much smaller effects — which makes Bloom's question all the more interesting.</p>`,
      vocab: [["educational psychologist", "psicólogo educacional"], ["learning objective", "objetivo de aprendizagem"], ["taxonomy", "taxonomia"], ["doctoral research", "pesquisa de doutorado"], ["condition", "condição (de um experimento)"], ["grading", "atribuição de notas"], ["mastery learning", "aprendizagem para o domínio"], ["unit", "unidade"], ["formative test", "avaliação formativa"], ["to master", "dominar"], ["corrective", "corretivo"], ["standard deviation", "desvio-padrão"], ["costly", "caro, custoso"], ["on a large scale", "em larga escala"], ["to replicate", "replicar"], ["intervention", "intervenção"]],
      task: {
        pt: `<p>Escreva um parágrafo de 80 a 120 palavras em inglês. Explique, com as suas palavras, a diferença entre as três condições do estudo e o que Bloom chamou de \"two sigma problem\". Depois dê a sua opinião: tutores de IA podem resolver esse problema? Por quê (ou por que não)?</p><p>Dica: use conectores como <i>while, whereas, however, therefore</i>.</p>`,
        en: `<p>Write a paragraph of 80 to 120 words in English. Explain, in your own words, the difference between the three conditions in the study and what Bloom called the "two sigma problem". Then give your opinion: can AI tutors solve this problem? Why (or why not)?</p><p>Tip: use linking words such as <i>while, whereas, however, therefore</i>.</p>` },
      ex: [
        [
          ["Bloom's article summarized research by ___.", ["two of his doctoral students", "a team of AI engineers", "the US government"], "Dois alunos de doutorado.", "Two of his doctoral students."],
          ["In mastery learning, students who had not mastered a unit ___.", ["received corrective help before moving on", "failed the course", "changed teachers"], "Recebiam ajuda corretiva antes de seguir.", "Got corrective help first."],
          ["Mastery learning students scored about ___ above the conventional class.", ["one standard deviation", "two standard deviations", "ten points"], "Um desvio-padrão.", "One standard deviation."],
          ["Bloom said one-to-one tutoring is ___.", ["too costly on a large scale", "easy to provide", "less effective than lectures"], "Caro demais em larga escala.", "Too costly at scale."],
          ["Researchers warn that the original studies ___.", ["were small and never fully replicated", "used millions of students", "tested only adults"], "Eram pequenos e não replicados.", "Were small and not replicated."]
        ],
        { title: "Education Research Vocabulary in Context",
          lines: [
            "Bloom is famous for a [[1]] of learning objectives.",
            "The study compared three [[2]]: conventional, mastery learning and tutoring.",
            "After each unit, students took a short [[3]] test.",
            "Students who had not [[4]] the material received help.",
            "Results were measured in standard [[5]].",
            "Most educational [[6]] produce small effects."
          ],
          bank: ["taxonomy", "conditions", "formative", "mastered", "deviations", "interventions", "recipe", "colors", "forgotten"],
          answers: { 1: "taxonomy", 2: "conditions", 3: "formative", 4: "mastered", 5: "deviations", 6: "interventions" },
          why: {
            1: ["Taxonomy — taxonomia.", "Taxonomy."],
            2: ["Conditions — condições.", "Conditions."],
            3: ["Formative test — avaliação formativa.", "Formative test."],
            4: ["Mastered — dominado.", "Mastered."],
            5: ["Standard deviations — desvios-padrão.", "Standard deviations."],
            6: ["Interventions — intervenções.", "Interventions."]
          } },
        { lines: [
            "The title of the article was [[1]].",
            "Tests were given [[2]].",
            "The differences were [[3]].",
            "Most students are [[4]] of far more.",
            "Tutoring is too [[5]] for most societies.",
            "The results have never been fully [[6]]."
          ],
          hint: { 1: "USUAL", 2: "PERIOD", 3: "STRIKE", 4: "CAPABILITY", 5: "COST", 6: "REPLICATION" },
          answers: { 1: "unusual", 2: "periodically", 3: "striking", 4: "capable", 5: "costly", 6: "replicated" },
          why: {
            1: ["Un- + usual — unusual.", "Un- + usual — unusual."],
            2: ["Advérbio de periodic — periodically.", "Adverb — periodically."],
            3: ["Adjetivo -ing: striking.", "-ing adjective: striking."],
            4: ["Adjetivo de capability — capable.", "Adjective — capable."],
            5: ["Cost + -ly (adjetivo) — costly.", "Cost + -ly (adjective) — costly."],
            6: ["Verbo replicate, particípio — replicated.", "Verb replicate, participle — replicated."]
          } },
        [
          ["The difference between mastery learning and tutoring results suggests that ___.", ["individual attention adds even more", "tests are useless", "big classes are better"], "A atenção individual acrescenta ainda mais.", "Individual attention adds more."],
          ["Bloom believed low results in normal classes were mainly due to ___.", ["the teaching conditions, not students' ability", "students' laziness", "bad textbooks only"], "Às condições de ensino.", "Teaching conditions."],
          ["AI companies like Bloom's article because ___.", ["it promises huge gains from personal tutoring", "it criticizes technology", "it is short"], "Promete grandes ganhos com tutoria individual.", "It promises big gains from tutoring."],
          ["The last sentence suggests Bloom's question is interesting because ___.", ["his results are much bigger than usual", "it has been solved", "nobody reads it"], "Os resultados são muito maiores que o normal.", "His results are unusually large."]
        ]
      ]
    },
    B2: {
      text: `
<h2>Two sigmas: the most famous number in education research</h2>
<p>Few graphs in education are as recognizable as the hand-drawn figure at the start of Benjamin Bloom's 1984 essay "The 2 Sigma Problem". It shows three overlapping bell curves. The leftmost represents students taught conventionally, in classes of about thirty; the middle one, students taught through "mastery learning", in which short formative tests after each unit identify those who need corrective work before the class moves on; and the rightmost, students who received one-to-one or small-group tutoring combined with the same feedback-correction cycle. The tutored group's average lies two standard deviations — two "sigmas" — to the right of the conventional group's.</p>
<p>Bloom translated the statistic into memorable terms: the average tutored student outperformed 98% of the conventionally taught students. Moreover, around 90% of the tutored students reached a level attained by only the top 20% of the control class. For Bloom, these findings suggested that differences in achievement reflected the conditions of learning far more than any fixed differences in ability. The difficulty was economic. Since few societies could afford a tutor for every child, he set researchers and teachers a challenge: to devise methods of group instruction that would approach the effectiveness of tutoring, perhaps by combining several smaller improvements in teaching, materials, home support and students' learning habits.</p>
<p>The essay's influence has been immense. It has been cited thousands of times and continues to inspire innovators — from the designers of "cognitive tutors" in the 1980s and 1990s to the founders of AI tutoring platforms today, some of whom explicitly present their products as a "two sigma solution". Yet the evidence behind the number is thinner than its fame suggests. The original comparisons came from two doctoral dissertations involving small samples and short courses; the tutoring condition also incorporated mastery learning, so the effect of tutoring alone was never isolated; and the outcome tests were closely aligned with what had been taught.</p>
<p>Later research has tempered expectations. A widely cited review by the economist Matthew Kraft found that most educational interventions produce effects of around a tenth of a standard deviation or less, and well-designed tutoring programs, while among the most effective interventions known, typically achieve gains far below two sigmas. None of this diminishes Bloom's central question. If anything, it sharpens it: the gap between what students could learn and what they typically learn remains large, and the search for affordable ways to narrow it is as urgent as ever.</p>`,
      vocab: [["overlapping", "sobrepostas"], ["bell curve", "curva em sino"], ["feedback-correction cycle", "ciclo de retorno e correção"], ["to outperform", "superar"], ["to attain", "atingir"], ["control class", "turma de controle"], ["achievement", "desempenho, rendimento"], ["to afford", "ter condições de pagar"], ["to devise", "conceber"], ["cognitive tutor", "tutor cognitivo (software)"], ["dissertation", "tese, dissertação"], ["sample", "amostra"], ["to isolate", "isolar"], ["aligned with", "alinhado com"], ["to temper", "moderar"], ["effect size", "tamanho de efeito"], ["to diminish", "diminuir"], ["to narrow (a gap)", "reduzir (uma diferença)"]],
      task: {
        pt: `<p>Escreva de 150 a 200 palavras em inglês, em dois parágrafos.</p><ol><li>Resuma o que Bloom encontrou e quais são as principais limitações das evidências.</li><li>Uma empresa anuncia que seu tutor de IA é a \"solução dos dois sigmas\". Que perguntas você faria antes de acreditar? Justifique.</li></ol>`,
        en: `<p>Write 150 to 200 words in English, in two paragraphs.</p><ol><li>Summarize what Bloom found and the main limitations of the evidence.</li><li>A company advertises its AI tutor as "the two sigma solution". What questions would you ask before believing it? Explain.</li></ol>` },
      ex: [
        [
          ["In Bloom's figure, the rightmost curve represents ___.", ["tutored students", "conventional students", "mastery learning students"], "Alunos com tutoria.", "Tutored students."],
          ["About 90% of tutored students reached a level attained by ___ of the control class.", ["only the top 20%", "the bottom 20%", "everyone"], "Só os 20% melhores.", "Only the top 20%."],
          ["Bloom suggested that group instruction might approach tutoring by ___.", ["combining several smaller improvements", "eliminating tests", "increasing class size"], "Combinando várias melhorias menores.", "Combining smaller improvements."],
          ["One limitation is that the tutoring condition ___.", ["also included mastery learning", "had no tests", "used AI"], "Também incluía mastery learning.", "Also included mastery learning."],
          ["Kraft's review found that most interventions produce effects of ___.", ["around 0.1 standard deviation or less", "about two standard deviations", "zero"], "Cerca de 0,1 desvio-padrão ou menos.", "Around 0.1 SD or less."]
        ],
        { lines: [
            "Few graphs are [[1]] recognizable as Bloom's figure.",
            "Short tests identify those who need corrective work before the class moves [[2]].",
            "The average tutored student outperformed 98% of the conventionally taught students. [[3]], 90% reached the top level.",
            "Few societies could afford a tutor [[4]] every child.",
            "He set researchers [[5]] challenge.",
            "The evidence is thinner [[6]] its fame suggests.",
            "The tests were closely aligned [[7]] what had been taught.",
            "None of this diminishes Bloom's question. If [[8]], it sharpens it."
          ],
          answers: { 1: "as", 2: "on", 3: ["Moreover", "Furthermore", "Additionally"], 4: "for", 5: "a", 6: "than", 7: "with", 8: "anything" },
          why: {
            1: ["As + adjetivo + as.", "As + adjective + as."],
            2: ["Move on — seguir adiante.", "Move on."],
            3: ["Moreover — além disso.", "Moreover."],
            4: ["A tutor for every child.", "A tutor for every child."],
            5: ["Set someone a challenge.", "Set someone a challenge."],
            6: ["Thinner than.", "Thinner than."],
            7: ["Aligned with.", "Aligned with."],
            8: ["If anything — se é que algo muda.", "If anything."]
          } },
        { lines: [
            "The figure is instantly [[1]].",
            "Differences in [[2]] reflected learning conditions.",
            "Bloom wanted methods that approach the [[3]] of tutoring.",
            "The essay's influence has been [[4]].",
            "Later research has [[5]] expectations.",
            "We need [[6]] ways to narrow the gap."
          ],
          hint: { 1: "RECOGNIZE", 2: "ACHIEVE", 3: "EFFECTIVE", 4: "IMMENSITY", 5: "TEMPERATE", 6: "AFFORD" },
          answers: { 1: "recognizable", 2: "achievement", 3: "effectiveness", 4: "immense", 5: "tempered", 6: "affordable" },
          why: {
            1: ["Recognize + -able — recognizable.", "Recognize + -able — recognizable."],
            2: ["Substantivo de achieve — achievement.", "Noun from achieve — achievement."],
            3: ["Substantivo de effective — effectiveness.", "Noun from effective — effectiveness."],
            4: ["Adjetivo de immensity — immense.", "Adjective — immense."],
            5: ["Verbo temper, particípio — tempered.", "Verb temper, participle — tempered."],
            6: ["Afford + -able — affordable.", "Afford + -able — affordable."]
          } },
        { lines: [
            ["Few societies had enough money to give every child a tutor.", "AFFORD", "Few societies [[1]] tutor for every child."],
            ["Bloom challenged researchers and teachers.", "SET", "Bloom [[2]] a challenge."],
            ["The evidence is weaker than its fame suggests.", "THINNER", "The evidence [[3]] its fame suggests."],
            ["Later research has made expectations more moderate.", "TEMPERED", "Later research [[4]]."],
            ["This doesn't make Bloom's question less important; it sharpens it.", "ANYTHING", "This doesn't diminish Bloom's question; [[5]] sharpens it."]
          ],
          answers: {
            1: ["could afford a"],
            2: ["set researchers and teachers"],
            3: ["is thinner than"],
            4: ["has tempered expectations"],
            5: ["if anything, it", "if anything it"]
          },
          why: {
            1: ["Could afford a.", "Could afford a."],
            2: ["Set someone a challenge.", "Set someone a challenge."],
            3: ["Is thinner than.", "Is thinner than."],
            4: ["Temper expectations.", "Temper expectations."],
            5: ["If anything — pelo contrário.", "If anything."]
          } }
      ]
    },
    C1: {
      text: `
<h2>Two sigmas and the economics of attention</h2>
<p>Benjamin Bloom's "The 2 Sigma Problem", published in <i>Educational Researcher</i> in 1984, owes its longevity to a rare combination of a striking empirical claim and an irresistible normative challenge. The claim, drawn from dissertations by two of his doctoral students at the University of Chicago, was that students tutored individually or in very small groups, with regular formative assessment and corrective feedback, outperformed conventionally taught peers by about two standard deviations: the average tutored student surpassed 98% of the control class. Students in "mastery learning" classrooms — conventional in size but organized around the same cycle of formative testing and correction — gained roughly one standard deviation. The challenge followed from the economics. One-to-one tutoring, Bloom acknowledged, was "too costly for most societies to bear on a large scale"; the task was to discover forms of group instruction that could match it.</p>
<p>Bloom's own interpretation was as much philosophical as statistical. If the same students could achieve so much more under favourable conditions, then the familiar distribution of achievement — a few excelling, most middling, some failing — was not a natural law but an artefact of instruction. He proposed attacking the problem through combinations of "alterable variables": improving students' prerequisite knowledge, enhancing instructional materials, enlisting the home environment and refining teachers' questioning and feedback, in the hope that several moderate effects might sum to something approaching two sigmas.</p>
<p>The essay's subsequent career has been remarkable, and not entirely to its credit. Cited thousands of times, it has been invoked by successive waves of educational technologists, from the developers of computer-based "cognitive tutors" to contemporary AI start-ups, often as if the two-sigma figure were an established constant rather than a single, contingent result. Closer scrutiny counsels caution. The underlying studies were small, brief and conducted under unusually controlled conditions; the tutoring condition bundled individual attention with mastery learning, making it impossible to attribute the effect to tutoring per se; and outcomes were measured with tests closely matched to the material taught, which tend to inflate effect sizes. Subsequent meta-analyses of tutoring report substantial but considerably smaller gains, and Matthew Kraft's influential review suggests that effects of a tenth of a standard deviation should be considered meaningful in field settings — a benchmark against which Bloom's figure looks less like a target than an outlier.</p>
<p>To recognize this is not to dismiss Bloom. His deeper insight concerns attention: what makes tutoring effective is the tight loop between a learner's error and a timely, specific response, a loop that conventional classrooms can sustain only intermittently. Technology may well extend that loop to many more learners, but whether it does so is an empirical question to be settled by rigorous evaluation, not by rhetorical appeal to a forty-year-old graph. The two sigma problem remains unsolved — and, properly understood, it remains among the most productive questions education has.</p>`,
      vocab: [["longevity", "longevidade"], ["normative", "normativo"], ["peer", "colega, par"], ["to surpass", "superar"], ["favourable", "favorável"], ["middling", "mediano"], ["artefact", "artefato, produto artificial"], ["alterable variable", "variável modificável"], ["prerequisite", "pré-requisito"], ["to enlist", "recrutar, mobilizar"], ["to invoke", "invocar"], ["contingent", "contingente, dependente das circunstâncias"], ["scrutiny", "escrutínio"], ["to counsel", "aconselhar"], ["to bundle", "agrupar, juntar"], ["per se", "em si"], ["to inflate", "inflar"], ["meta-analysis", "meta-análise"], ["benchmark", "parâmetro de referência"], ["outlier", "ponto fora da curva"], ["intermittently", "intermitentemente"], ["rhetorical", "retórico"]],
      task: {
        pt: `<p>Escreva um ensaio curto, de 250 a 300 palavras, em inglês. Pergunta: a tecnologia (incluindo a IA) pode resolver o \"problema dos dois sigmas\"? Use a ideia do texto de que a força da tutoria está no ciclo curto entre erro e resposta.</p><p>Considere as limitações das evidências de Bloom, discuta ao menos um contra-argumento e conclua com critérios para avaliar uma ferramenta educacional. Use registro formal.</p>`,
        en: `<p>Write a short essay of 250 to 300 words in English. Question: can technology (including AI) solve the "two sigma problem"? Use the text's idea that tutoring's strength lies in the tight loop between error and response.</p><p>Consider the limitations of Bloom's evidence, address at least one counterargument and end with criteria for evaluating an educational tool. Use a formal register.</p>` },
      about: "on whether technology can solve the two sigma problem",
      ex: [
        [
          ["The essay's longevity comes from ___.", ["a striking claim combined with a normative challenge", "its length", "government support"], "Afirmação impactante e desafio normativo.", "A striking claim plus a challenge."],
          ["Bloom argued that the usual distribution of achievement is ___.", ["an artefact of instruction", "a natural law", "caused by genetics"], "Um artefato do ensino.", "An artefact of instruction."],
          ["\"Alterable variables\" were factors that ___.", ["could be improved and combined", "could never change", "only affected tutors"], "Podiam ser melhorados e combinados.", "Could be improved and combined."],
          ["The author criticizes technologists for treating the figure as ___.", ["an established constant", "a minor detail", "an error"], "Uma constante estabelecida.", "An established constant."],
          ["Tests closely matched to the material ___.", ["tend to inflate effect sizes", "reduce effect sizes", "are always unfair"], "Tendem a inflar efeitos.", "Tend to inflate effects."],
          ["According to the author, the key to tutoring's effectiveness is ___.", ["a tight loop between error and response", "the tutor's personality", "longer lessons"], "Ciclo curto entre erro e resposta.", "A tight error–response loop."]
        ],
        { lines: [
            "The essay owes its longevity [[1]] a rare combination.",
            "The average tutored student surpassed 98% [[2]] the control class.",
            "Bloom's interpretation was as much philosophical [[3]] statistical.",
            "Several moderate effects might sum [[4]] something approaching two sigmas.",
            "Its career has been remarkable, and not entirely [[5]] its credit.",
            "The figure was invoked [[6]] if it were an established constant.",
            "It was impossible to attribute the effect to tutoring per [[7]].",
            "Technology may [[8]] extend that loop to many more learners."
          ],
          answers: { 1: "to", 2: "of", 3: "as", 4: "to", 5: "to", 6: "as", 7: "se", 8: "well" },
          why: {
            1: ["Owe X to Y.", "Owe X to Y."],
            2: ["98% of.", "98% of."],
            3: ["As much X as Y.", "As much X as Y."],
            4: ["Sum to — somar.", "Sum to."],
            5: ["To its credit — a seu favor.", "To its credit."],
            6: ["As if.", "As if."],
            7: ["Per se — em si.", "Per se."],
            8: ["May well — pode muito bem.", "May well."]
          } },
        { lines: [
            "Bloom's essay posed an [[1]] challenge.",
            "Achievement under [[2]] conditions was much higher.",
            "The figure is a single, [[3]] result.",
            "Closer [[4]] counsels caution.",
            "Bloom's figure looks more like an [[5]].",
            "Classrooms sustain the loop only [[6]]."
          ],
          hint: { 1: "RESIST", 2: "FAVOUR", 3: "CONTINGENCY", 4: "SCRUTINIZE", 5: "LIE", 6: "INTERMITTENT" },
          answers: { 1: "irresistible", 2: ["favourable", "favorable"], 3: "contingent", 4: "scrutiny", 5: "outlier", 6: "intermittently" },
          why: {
            1: ["Ir- + resist + -ible — irresistible.", "Ir- + resist + -ible — irresistible."],
            2: ["Favour + -able — favourable (ou favorable).", "Favour + -able — favourable/favorable."],
            3: ["Adjetivo de contingency — contingent.", "Adjective from contingency — contingent."],
            4: ["Substantivo de scrutinize — scrutiny.", "Noun from scrutinize — scrutiny."],
            5: ["Out- + lie + -er — outlier.", "Out- + lie + -er — outlier."],
            6: ["Advérbio de intermittent — intermittently.", "Adverb — intermittently."]
          } },
        { lines: [
            ["The essay has lasted so long because of a rare combination.", "OWES", "The essay [[1]] a rare combination."],
            ["The essay's later history has not been entirely positive for it.", "CREDIT", "The essay's later history has not been [[2]]."],
            ["The tutoring condition combined individual attention with mastery learning.", "BUNDLED", "The tutoring condition [[3]] with mastery learning."],
            ["The effect could not be attributed to tutoring itself.", "SE", "The effect could not be attributed [[4]]."],
            ["It is quite possible that technology will extend the loop.", "WELL", "Technology [[5]] the loop."]
          ],
          answers: {
            1: ["owes its longevity to"],
            2: ["entirely to its credit"],
            3: ["bundled individual attention"],
            4: ["to tutoring per se"],
            5: ["may well extend", "might well extend", "could well extend"]
          },
          why: {
            1: ["Owe its longevity to.", "Owe its longevity to."],
            2: ["To its credit.", "To its credit."],
            3: ["Bundle X with Y.", "Bundle X with Y."],
            4: ["Per se.", "Per se."],
            5: ["May well + verbo.", "May well + verb."]
          } }
      ]
    }
  }
};
