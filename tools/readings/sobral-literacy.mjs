export default {
  set: "sobral-literacy", area: "educacao", icon: "📖", order: 941, year: 2017,
  title: "From 1,366th to First",
  sub: { pt: "Sobral: como uma cidade do Ceará chegou ao topo do IDEB (2017)", en: "Sobral: how a city in Ceará reached the top of Brazil's school rankings (2017)" },
  sum: { pt: "Em 2000, quase metade das crianças do segundo ano em Sobral, no Ceará, não sabia ler. A prefeitura decidiu fazer da alfabetização na idade certa a sua prioridade número um: avaliações frequentes, formação de professores, material estruturado e escolha técnica de diretores. Em 2017, Sobral ficou em primeiro lugar entre os mais de 5.500 municípios do Brasil no IDEB. O texto explica as medidas e o que outras redes aprenderam com elas.", en: "In 2000, almost half of second-graders in Sobral, Ceará, could not read. The city government decided to make literacy at the right age its number one priority: frequent assessments, teacher training, structured materials and the technical selection of principals. In 2017, Sobral ranked first among Brazil's more than 5,500 municipalities on the IDEB index. The text explains the measures and what other school systems learned from them." },
  tags: ["education", "educação", "literacy", "alfabetização", "Sobral", "Ceará", "Brazil", "Brasil", "public schools", "escola pública", "IDEB", "assessment", "avaliação", "teacher training", "formação de professores"],
  pro: "teacher",
  about: "about Sobral's education reform",
  vocabCheck: "Check my education vocabulary: tell me if any term would sound wrong or unusual to an English-speaking teacher or education researcher, and suggest the standard term.",
  styleCheck: "Comment on register and style: point out phrases that sound unnatural, too informal or translated from Portuguese, and suggest how an education report would phrase them.",
  sources: [
    ["World Bank — Achieving World-Class Education in Adverse Socioeconomic Conditions: The Case of Sobral in Brazil (2020)", "https://documents1.worldbank.org/curated/en/143291593675433703/pdf/%E2%80%8BAchieving-World-Class-Education-in-Adverse-Socioeconomic-Conditions-The-Case-of-Sobral-in-Brazil.pdf"],
    ["Harvard Kennedy School, Building State Capability — A Problem-Driven Approach to Education Reform in Sobral (2022)", "https://bsc.hks.harvard.edu/wp-content/uploads/2023/04/3.2022-Sobral.pdf"],
    ["World Bank Blogs — When an assessment system works to improve learning: the case of Sobral", "https://blogs.worldbank.org/en/education/when-an-assessment-system-works-to-improve-learning--the-case-of"],
  ],
  levels: {
    A2: {
      text: `
<h2>A city that learned to read</h2>
<p>Sobral is a city in the state of Ceará, in the northeast of Brazil. It is not a rich city. In the year 2000, the city tested its children and found a big problem: almost half of the children in the second year of school could not read.</p>
<p>The city government made a decision: every child must learn to read by the end of the second year. To do this, they made many changes. Teachers got training and clear lesson plans. Schools tested children often, so teachers knew which children needed help. School principals were chosen for their skills, not for political reasons. And good results were celebrated.</p>
<p>The changes took time, but they worked. In 2005, Brazil started a national school ranking called IDEB. That year, Sobral was number 1,366 in the country. In 2017, Sobral was number one, out of more than 5,500 cities! Its results were even better than many private schools.</p>
<p>Today, teachers and governments from other places visit Sobral to learn from it. Its lesson is simple: focus on one clear goal and check progress all the time.</p>`,
      vocab: [["state", "estado"], ["rich", "rico"], ["to test", "avaliar, testar"], ["to find", "descobrir, encontrar"], ["city government", "prefeitura"], ["decision", "decisão"], ["training", "formação, treinamento"], ["lesson plan", "plano de aula"], ["often", "com frequência"], ["school principal", "diretor de escola"], ["skill", "competência, habilidade"], ["to celebrate", "comemorar"], ["ranking", "ranking"], ["private school", "escola particular"], ["goal", "meta, objetivo"], ["progress", "progresso"]],
      task: {
        pt: `<p>Escreva de 3 a 5 frases em inglês sobre o texto. Explique qual era o problema de Sobral, o que a cidade fez e qual foi o resultado. Diga qual mudança você acha mais importante.</p><p>Use o passado: <i>found, made, got, was</i>.</p>`,
        en: `<p>Write 3 to 5 sentences in English about the text. Explain what Sobral's problem was, what the city did and what the result was. Say which change you think is most important.</p><p>Use the past: <i>found, made, got, was</i>.</p>` },
      ex: [
        [
          ["Sobral is in the state of ___.", ["Ceará", "São Paulo", "Bahia"], "Ceará.", "Ceará."],
          ["In 2000, almost half of second-year children ___.", ["could not read", "could not write numbers", "did not go to school"], "Não sabiam ler.", "Could not read."],
          ["The city's goal was that every child ___.", ["learns to read by the end of the second year", "goes to university", "speaks English"], "Aprenda a ler até o fim do segundo ano.", "Learns to read by the end of year two."],
          ["Principals were chosen ___.", ["for their skills", "for political reasons", "by the students"], "Pelas suas competências.", "For their skills."],
          ["In 2017, Sobral was ___ in the IDEB ranking.", ["number one", "number 1,366", "number 500"], "Primeira colocada.", "Number one."]
        ],
        [
          ["A person who leads a school is a ___.", ["principal", "student", "mayor"], "Principal — diretor.", "Principal."],
          ["Something you want to achieve is a ___.", ["goal", "ranking", "state"], "Goal — meta.", "Goal."],
          ["Courses that help you do your job better are ___.", ["training", "decisions", "progress"], "Training — formação.", "Training."],
          ["Many times is ___.", ["often", "never", "rich"], "Often — com frequência.", "Often."],
          ["A school that families pay for is a ___ school.", ["private", "public", "state"], "Private school — escola particular.", "Private school."]
        ],
        { lines: [
            "In 2000, Sobral [[1]] its children.",
            "The city government made an important [[2]].",
            "Teachers got [[3]] and clear lesson plans.",
            "Principals were chosen for their [[4]].",
            "Sobral was number one in the national [[5]].",
            "Its lesson is to focus on one clear [[6]]."
          ],
          bank: ["tested", "decision", "training", "skills", "ranking", "goal", "forgot", "holiday", "money"],
          answers: { 1: "tested", 2: "decision", 3: "training", 4: "skills", 5: "ranking", 6: "goal" },
          why: {
            1: ["Tested — avaliou.", "Tested."],
            2: ["Make a decision — tomar uma decisão.", "Make a decision."],
            3: ["Training — formação.", "Training."],
            4: ["Skills — competências.", "Skills."],
            5: ["Ranking.", "Ranking."],
            6: ["Goal — meta.", "Goal."]
          } },
        { id: "must-have-to", title: "Must, Mustn't, Don't Have To",
          ipt: "Escolha a forma certa: must (é obrigatório), mustn't (é proibido) ou don't have to (não é necessário).",
          ien: "Choose the correct form: must (it is necessary), mustn't (it is not allowed) or don't have to (it is not necessary).",
          lines: [
            "Every child [[1]] learn to read by the end of the second year.",
            "Teachers [[2]] ignore children who need help.",
            "Students [[3]] pay to study in public schools.",
            "Principals [[4]] know how to lead a school.",
            "Families [[5]] buy the lesson materials: the school gives them."
          ],
          opts: { 1: ["must", "mustn't", "doesn't have to"], 2: ["mustn't", "must", "don't have"], 3: ["don't have to", "must", "mustn't to"], 4: ["must", "mustn't", "don't have to"], 5: ["don't have to", "mustn't", "must"] },
          answers: { 1: "must", 2: "mustn't", 3: "don't have to", 4: "must", 5: "don't have to" },
          why: {
            1: ["Obrigação — must.", "Obligation — must."],
            2: ["Proibição — mustn't.", "Prohibition — mustn't."],
            3: ["Não é necessário — don't have to.", "Not necessary — don't have to."],
            4: ["Obrigação — must.", "Obligation — must."],
            5: ["Não é necessário — don't have to.", "Not necessary — don't have to."]
          } }
      ]
    },
    B1: {
      text: `
<h2>The Sobral model</h2>
<p>For a long time, people believed that good public education in Brazil was only possible in rich places. Sobral, a medium-sized city in the semi-arid interior of Ceará, has shown that this is not true. In 2017, its municipal schools ranked first among Brazil's 5,570 municipalities in the national education index, IDEB, for both the early and the later years of primary school.</p>
<p>The story began with bad news. In the late 1990s, the city had increased the number of children in school, but many were not learning. An assessment in 2000 showed that 48% of second-year students could not read at all. In 2001, the city government set a clear and ambitious goal: all children should be able to read by the end of their second year of school, and no student should be left behind.</p>
<p>To reach that goal, Sobral changed how its schools were managed. Children were assessed regularly by external evaluators, so teachers and managers knew exactly which pupils were struggling. Teachers received continuous training and structured teaching materials, with detailed plans for each lesson. School principals were selected through a technical process based on their skills rather than political connections, and they had more autonomy but also more responsibility for results. Schools that improved were recognized and rewarded. Above all, the policy was kept for many years, even when the people in charge changed.</p>
<p>The results were impressive. When IDEB was first measured in 2005, 1,365 municipalities had better results than Sobral in the early years of primary school; twelve years later, none did. The approach inspired a state literacy program in Ceará in 2007, and many other states have since created similar programs. Researchers note that Sobral's success did not depend on a single magic idea, but on clear goals, good data, support for teachers and a long-term commitment.</p>`,
      vocab: [["medium-sized", "de porte médio"], ["semi-arid", "semiárido"], ["interior", "interior"], ["municipal school", "escola municipal"], ["early years", "anos iniciais"], ["assessment", "avaliação"], ["ambitious", "ambicioso"], ["to be left behind", "ficar para trás"], ["to manage", "administrar, gerir"], ["external evaluator", "avaliador externo"], ["pupil", "aluno"], ["to struggle", "ter dificuldade"], ["continuous", "contínuo"], ["structured", "estruturado"], ["political connections", "indicação política"], ["autonomy", "autonomia"], ["to reward", "recompensar"], ["in charge", "no comando"], ["to inspire", "inspirar"], ["commitment", "compromisso"]],
      task: {
        pt: `<p>Escreva um parágrafo de 80 a 120 palavras em inglês. Explique, com as suas palavras, como Sobral melhorou a alfabetização das crianças. Termine com a sua opinião: qual das medidas você aplicaria primeiro numa escola que você conhece? Por quê?</p><p>Dica: use conectores como <i>first, also, above all, as a result</i>.</p>`,
        en: `<p>Write a paragraph of 80 to 120 words in English. Explain, in your own words, how Sobral improved children's literacy. End with your opinion: which measure would you apply first in a school you know? Why?</p><p>Tip: use linking words such as <i>first, also, above all, as a result</i>.</p>` },
      ex: [
        [
          ["Sobral's story shows that good public education ___.", ["is possible in poor places too", "needs a rich economy", "only works in capitals"], "É possível também em lugares pobres.", "It is possible in poor places too."],
          ["The 2000 assessment showed that ___.", ["48% of second-year students could not read", "all children could read", "schools were empty"], "48% não sabiam ler.", "48% could not read."],
          ["External evaluations helped because teachers ___.", ["knew which pupils were struggling", "could skip lessons", "got higher salaries"], "Sabiam quais alunos tinham dificuldade.", "They knew which pupils were struggling."],
          ["Principals were selected based on ___.", ["their skills", "political connections", "their age"], "Suas competências.", "Their skills."],
          ["According to researchers, the key to success was ___.", ["a combination of measures and long-term commitment", "one magic idea", "more money only"], "Uma combinação de medidas e compromisso de longo prazo.", "A combination of measures and long-term commitment."]
        ],
        { title: "Education Vocabulary in Context",
          lines: [
            "The 2000 [[1]] revealed a serious problem.",
            "The city set an [[2]] goal.",
            "Teachers received [[3]] teaching materials.",
            "Principals had more [[4]] and responsibility.",
            "No student should be left [[5]].",
            "Success required a long-term [[6]]."
          ],
          bank: ["assessment", "ambitious", "structured", "autonomy", "behind", "commitment", "holiday", "lazy", "ahead"],
          answers: { 1: "assessment", 2: "ambitious", 3: "structured", 4: "autonomy", 5: "behind", 6: "commitment" },
          why: {
            1: ["Assessment — avaliação.", "Assessment."],
            2: ["Ambitious — ambicioso.", "Ambitious."],
            3: ["Structured — estruturado.", "Structured."],
            4: ["Autonomy — autonomia.", "Autonomy."],
            5: ["Left behind — ficar para trás.", "Left behind."],
            6: ["Commitment — compromisso.", "Commitment."]
          } },
        { lines: [
            "Students were assessed [[1]].",
            "Teachers received [[2]] training.",
            "Principals were chosen for their technical [[3]].",
            "Good schools received [[4]].",
            "Sobral's results were very [[5]].",
            "The city showed strong [[6]] to the policy."
          ],
          hint: { 1: "REGULAR", 2: "CONTINUE", 3: "COMPETENT", 4: "RECOGNIZE", 5: "IMPRESS", 6: "COMMIT" },
          answers: { 1: "regularly", 2: "continuous", 3: "competence", 4: "recognition", 5: "impressive", 6: "commitment" },
          why: {
            1: ["Advérbio — regularly.", "Adverb — regularly."],
            2: ["Adjetivo — continuous.", "Adjective — continuous."],
            3: ["Substantivo — competence.", "Noun — competence."],
            4: ["Substantivo — recognition.", "Noun — recognition."],
            5: ["Adjetivo — impressive.", "Adjective — impressive."],
            6: ["Substantivo — commitment.", "Noun — commitment."]
          } },
        [
          ["Increasing enrollment without improving learning suggests that ___.", ["being in school is not the same as learning", "schools were too small", "children did not want to study"], "Estar na escola não é o mesmo que aprender.", "Being in school is not the same as learning."],
          ["Keeping the policy when leaders changed was important because ___.", ["results take years to appear", "laws required it", "teachers wanted change"], "Os resultados levam anos.", "Results take years to appear."],
          ["Choosing principals technically probably ___.", ["improved school management", "reduced teacher training", "made schools private"], "Melhorou a gestão escolar.", "It improved school management."],
          ["The spread of similar programs to other states suggests that the model ___.", ["can be adapted elsewhere", "only works in Sobral", "failed"], "Pode ser adaptado em outros lugares.", "It can be adapted elsewhere."]
        ]
      ]
    },
    B2: {
      text: `
<h2>What Sobral got right</h2>
<p>Education reform is often discussed as if it required either large budgets or radical innovation. The experience of Sobral, a city of some 200,000 people in the semi-arid interior of Ceará, suggests that neither is essential. In 2017, its municipal school system ranked first among Brazil's 5,570 municipalities in IDEB, the federal index that combines test scores and progression rates, in both the early and later years of primary education — outperforming even the average of private schools in São Paulo.</p>
<p>The turning point came from an uncomfortable diagnosis. By the late 1990s, the city had succeeded in getting almost every child into school, but a reading assessment carried out in 2000 revealed that 48% of second-graders could not read. Rather than dismiss the finding, the local administration made it the centre of policy, setting in 2001 the goal that every child would be literate by the end of the second year.</p>
<p>What followed was less a single programme than a system built around that objective. Literacy was measured regularly through external assessments, and the results were used not to punish but to identify which pupils, classes and schools needed support. Teachers received continuous, practical training and structured materials, including detailed lesson plans, which reduced the variation in quality between classrooms. Principals were appointed through a merit-based process rather than political patronage and were given greater autonomy, matched by clear accountability for results. Strong performance was publicly recognized, and, crucially, the policy survived successive changes in leadership over two decades.</p>
<p>The influence of the model has extended well beyond the city. It shaped Ceará's state literacy programme, launched in 2007, which combined technical support for municipalities with financial incentives tied to learning outcomes, and many other states have since adopted similar approaches. Researchers caution against treating Sobral as a recipe to be copied mechanically: its success depended on local leadership and sustained focus. Its central lesson, however, travels well — clear goals, reliable data and serious support for teachers can transform learning even where resources are limited.</p>`,
      vocab: [["budget", "orçamento"], ["radical", "radical"], ["progression rate", "taxa de aprovação"], ["to outperform", "superar"], ["turning point", "ponto de virada"], ["diagnosis", "diagnóstico"], ["second-grader", "aluno do segundo ano"], ["to dismiss", "descartar, ignorar"], ["literate", "alfabetizado"], ["objective", "objetivo"], ["variation", "variação"], ["to appoint", "nomear"], ["merit-based", "baseado em mérito"], ["political patronage", "apadrinhamento político"], ["accountability", "responsabilização"], ["successive", "sucessivo"], ["financial incentive", "incentivo financeiro"], ["learning outcomes", "resultados de aprendizagem"], ["to caution against", "advertir contra"], ["sustained", "sustentado, contínuo"]],
      task: {
        pt: `<p>Escreva de 150 a 200 palavras em inglês, em dois parágrafos.</p><ol><li>Explique, como num relatório para uma secretaria de educação, os principais elementos da reforma de Sobral.</li><li>Discuta quais desses elementos seriam mais fáceis e quais seriam mais difíceis de aplicar na sua cidade, e por quê.</li></ol>`,
        en: `<p>Write 150 to 200 words in English, in two paragraphs.</p><ol><li>Explain, as in a report for a local education department, the main elements of Sobral's reform.</li><li>Discuss which of these elements would be easier and which would be harder to apply in your city, and why.</li></ol>` },
      ex: [
        [
          ["The author suggests that education reform does not necessarily require ___.", ["large budgets or radical innovation", "teachers", "assessment"], "Grandes orçamentos ou inovação radical.", "Large budgets or radical innovation."],
          ["By the late 1990s, Sobral had solved the problem of ___.", ["getting children into school", "teaching all children to read", "paying teachers"], "Colocar as crianças na escola.", "Getting children into school."],
          ["Assessment results were used mainly to ___.", ["identify who needed support", "punish teachers", "close schools"], "Identificar quem precisava de apoio.", "Identify who needed support."],
          ["Structured materials helped by ___.", ["reducing variation between classrooms", "replacing teachers", "making lessons longer"], "Reduzindo a variação entre salas.", "Reducing variation between classrooms."],
          ["Researchers warn that Sobral should not be ___.", ["copied mechanically", "studied", "admired"], "Copiado mecanicamente.", "Copied mechanically."]
        ],
        { lines: [
            "Reform is often discussed as [[1]] it required large budgets.",
            "Sobral outperformed even the average [[2]] private schools in São Paulo.",
            "Rather than dismiss the finding, the administration made it the centre [[3]] policy.",
            "What followed was less a single programme [[4]] a system.",
            "Results were used not to punish [[5]] to identify needs.",
            "Principals were appointed through a merit-based process rather than political [[6]].",
            "Autonomy was matched [[7]] clear accountability.",
            "Researchers caution [[8]] treating Sobral as a recipe."
          ],
          answers: { 1: "if", 2: "of", 3: "of", 4: "than", 5: "but", 6: "patronage", 7: "by", 8: "against" },
          why: {
            1: ["As if — como se.", "As if."],
            2: ["The average of.", "The average of."],
            3: ["The centre of.", "The centre of."],
            4: ["Less X than Y.", "Less X than Y."],
            5: ["Not X but Y.", "Not X but Y."],
            6: ["Political patronage — apadrinhamento.", "Political patronage."],
            7: ["Matched by.", "Matched by."],
            8: ["Caution against.", "Caution against."]
          } },
        { lines: [
            "Sobral [[1]] many richer cities.",
            "The 2000 assessment was an uncomfortable [[2]].",
            "The goal was for every child to be [[3]] by age seven or eight.",
            "Principals were selected on the basis of [[4]].",
            "Principals had clear [[5]] for results.",
            "The policy required [[6]] focus over many years."
          ],
          hint: { 1: "PERFORM", 2: "DIAGNOSE", 3: "LITERACY", 4: "MERIT", 5: "ACCOUNTABLE", 6: "SUSTAIN" },
          answers: { 1: "outperformed", 2: "diagnosis", 3: "literate", 4: "merit", 5: "accountability", 6: "sustained" },
          why: {
            1: ["Out- + performed — outperformed.", "Out- + performed."],
            2: ["Substantivo — diagnosis.", "Noun — diagnosis."],
            3: ["Adjetivo — literate.", "Adjective — literate."],
            4: ["Substantivo — merit.", "Noun — merit."],
            5: ["Substantivo — accountability.", "Noun — accountability."],
            6: ["Particípio — sustained.", "Past participle — sustained."]
          } },
        { lines: [
            ["Sobral did better than the average private school in São Paulo.", "OUTPERFORMED", "Sobral [[1]] of private schools in São Paulo."],
            ["The administration did not ignore the finding.", "DISMISS", "The administration did [[2]] the finding."],
            ["It was more a system than a single programme.", "LESS", "It was [[3]] programme than a system."],
            ["Principals were not chosen through political patronage.", "RATHER", "Principals were chosen on merit [[4]] political patronage."],
            ["Researchers warn people not to treat Sobral as a recipe.", "CAUTION", "Researchers [[5]] treating Sobral as a recipe."]
          ],
          answers: {
            1: ["outperformed the average"],
            2: ["not dismiss"],
            3: ["less a single"],
            4: ["rather than through", "rather than"],
            5: ["caution against"]
          },
          why: {
            1: ["Outperform the average.", "Outperform the average."],
            2: ["Did not + verbo.", "Did not + verb."],
            3: ["Less X than Y.", "Less X than Y."],
            4: ["Rather than.", "Rather than."],
            5: ["Caution against + -ing.", "Caution against + -ing."]
          } }
      ]
    },
    C1: {
      text: `
<h2>Sobral and the politics of learning</h2>
<p>International debates on education reform tend to gravitate towards high-income systems — Finland, Singapore, Ontario — as if lessons could only flow from the wealthy to the less wealthy. Sobral, a municipality of roughly 200,000 inhabitants in the semi-arid hinterland of Ceará, complicates that assumption. In 2017, its municipal network ranked first among Brazil's 5,570 municipalities on IDEB, the federal index combining standardized test results with progression rates, at both primary and lower secondary levels; in 2005, the first year the index was calculated, 1,365 municipalities had outscored it in the early grades.</p>
<p>The trajectory began with a refusal to accept a comfortable narrative. By the late 1990s, Sobral, like much of Brazil, had achieved near-universal enrolment, a genuine accomplishment that could easily have been presented as success. A diagnostic assessment in 2000, however, found that 48% of second-graders could not read. The administration treated this not as an embarrassment to be managed but as the defining problem of policy, and in 2001 adopted the goal of universal literacy by the end of the second year of schooling.</p>
<p>The reform that followed is notable less for any single instrument than for its coherence. Frequent external assessments supplied granular data on which pupils and classrooms were falling behind, and those data were explicitly tied to support rather than sanction. Teachers received sustained, practice-oriented training and structured materials — including scripted lesson plans that more ambitious teachers could adapt — narrowing the gap between the strongest and weakest classrooms. The selection of school principals was insulated from political patronage through a merit-based process, while their expanded autonomy was counterbalanced by clear responsibility for outcomes. Underpinning all of this was a rare form of institutional continuity: the priority on early literacy survived successive administrations for two decades.</p>
<p>Sobral's influence subsequently scaled. Ceará's state literacy programme, launched in 2007, translated elements of the model into a system of technical assistance and results-based fiscal incentives for municipalities, and the state's performance rose markedly. Analysts caution, nonetheless, against reducing the case to a transferable toolkit. Scripted materials and frequent testing can be implemented anywhere; the political willingness to measure uncomfortable truths, and to persist when results are slow, cannot simply be imported. Sobral's achievement, in the end, was as much about governance as about pedagogy.</p>`,
      vocab: [["to gravitate towards", "tender para"], ["inhabitant", "habitante"], ["hinterland", "interior, sertão"], ["standardized test", "prova padronizada"], ["to outscore", "obter nota maior que"], ["near-universal", "quase universal"], ["enrolment", "matrícula"], ["defining problem", "problema central"], ["coherence", "coerência"], ["granular", "detalhado, granular"], ["sanction", "sanção, punição"], ["practice-oriented", "voltado à prática"], ["scripted lesson plan", "plano de aula roteirizado"], ["to insulate from", "proteger de, isolar de"], ["to counterbalance", "contrabalançar"], ["institutional continuity", "continuidade institucional"], ["results-based", "baseado em resultados"], ["fiscal incentive", "incentivo fiscal"], ["markedly", "acentuadamente"], ["toolkit", "conjunto de ferramentas"], ["governance", "governança"]],
      task: {
        pt: `<p>Escreva um ensaio curto, de 250 a 300 palavras, em inglês. Pergunta: o sucesso de Sobral depende mais de técnicas pedagógicas (avaliação, material estruturado, formação) ou de fatores políticos (continuidade, escolha técnica de diretores, disposição para medir problemas)? O modelo pode ser replicado?</p><p>Apresente os dois lados, use exemplos do texto, considere ao menos um contra-argumento e conclua com uma posição clara. Use registro formal.</p>`,
        en: `<p>Write a short essay of 250 to 300 words in English. Question: does Sobral's success depend more on teaching techniques (assessment, structured materials, training) or on political factors (continuity, technical selection of principals, willingness to measure problems)? Can the model be replicated?</p><p>Present both sides, use examples from the text, address at least one counterargument and end with a clear position. Use a formal register.</p>` },
      about: "on whether Sobral's success depends more on pedagogy or on governance",
      ex: [
        [
          ["The author says Sobral complicates the assumption that ___.", ["lessons only flow from rich to poor systems", "Finland has good schools", "IDEB is reliable"], "Lições só fluem de sistemas ricos para pobres.", "Lessons only flow from rich to poor systems."],
          ["Near-universal enrolment is described as ___.", ["a real achievement that could hide the problem", "a failure", "irrelevant"], "Uma conquista real que poderia esconder o problema.", "A real achievement that could hide the problem."],
          ["Assessment data in Sobral were tied to ___.", ["support rather than sanction", "teacher dismissals", "school closures"], "Apoio, não punição.", "Support rather than sanction."],
          ["Scripted lesson plans helped mainly by ___.", ["narrowing the gap between classrooms", "replacing teacher training", "making tests easier"], "Reduzindo a diferença entre salas.", "Narrowing the gap between classrooms."],
          ["\"Institutional continuity\" refers to ___.", ["the policy surviving changes of administration", "schools never changing buildings", "teachers staying in one school"], "A política sobreviver a mudanças de gestão.", "The policy surviving changes of administration."],
          ["The author concludes that Sobral's achievement was ___.", ["as much about governance as pedagogy", "only about pedagogy", "only about money"], "Tanto de governança quanto de pedagogia.", "As much about governance as pedagogy."]
        ],
        { lines: [
            "Debates tend to gravitate [[1]] high-income systems.",
            "1,365 municipalities had outscored it [[2]] the early grades.",
            "The administration treated this not [[3]] an embarrassment but as the defining problem.",
            "The reform is notable less for any single instrument [[4]] for its coherence.",
            "Data were tied to support rather [[5]] sanction.",
            "Selection was insulated [[6]] political patronage.",
            "Autonomy was counterbalanced [[7]] clear responsibility.",
            "Political willingness cannot simply [[8]] imported."
          ],
          answers: { 1: "towards", 2: "in", 3: "as", 4: "than", 5: "than", 6: "from", 7: "by", 8: "be" },
          why: {
            1: ["Gravitate towards.", "Gravitate towards."],
            2: ["In the early grades.", "In the early grades."],
            3: ["Treat X as Y.", "Treat X as Y."],
            4: ["Less X than Y.", "Less X than Y."],
            5: ["Rather than.", "Rather than."],
            6: ["Insulated from.", "Insulated from."],
            7: ["Counterbalanced by.", "Counterbalanced by."],
            8: ["Passiva com modal — cannot be imported.", "Modal passive."]
          } },
        { lines: [
            "Sobral had achieved near-universal [[1]].",
            "The reform was remarkable for its [[2]].",
            "Assessments provided [[3]] data on each pupil.",
            "Principals' autonomy was [[4]] by responsibility.",
            "Ceará's results improved [[5]].",
            "The case is a lesson in [[6]]."
          ],
          hint: { 1: "ENROL", 2: "COHERENT", 3: "GRAIN", 4: "BALANCE", 5: "MARKED", 6: "GOVERN" },
          answers: { 1: "enrolment", 2: "coherence", 3: "granular", 4: "counterbalanced", 5: "markedly", 6: "governance" },
          why: {
            1: ["Substantivo — enrolment.", "Noun — enrolment."],
            2: ["Substantivo — coherence.", "Noun — coherence."],
            3: ["Adjetivo — granular.", "Adjective — granular."],
            4: ["Counter- + balanced.", "Counter- + balanced."],
            5: ["Advérbio — markedly.", "Adverb — markedly."],
            6: ["Substantivo — governance.", "Noun — governance."]
          } },
        { lines: [
            ["Debates usually focus on high-income systems.", "GRAVITATE", "Debates tend [[1]] high-income systems."],
            ["The administration saw the result as the central problem, not as an embarrassment.", "TREATED", "The administration [[2]] the defining problem, not an embarrassment."],
            ["The reform stands out for its coherence more than for any single tool.", "NOTABLE", "The reform [[3]] for its coherence than for any single tool."],
            ["The selection of principals was protected from political patronage.", "INSULATED", "The selection of principals [[4]] political patronage."],
            ["Political willingness is not something that can just be imported.", "SIMPLY", "Political willingness [[5]] imported."]
          ],
          answers: {
            1: ["to gravitate towards"],
            2: ["treated it as"],
            3: ["is more notable"],
            4: ["was insulated from"],
            5: ["cannot simply be", "can't simply be"]
          },
          why: {
            1: ["Tend to gravitate towards.", "Tend to gravitate towards."],
            2: ["Treat X as Y.", "Treat X as Y."],
            3: ["Comparativo — more notable.", "Comparative — more notable."],
            4: ["Passiva — be insulated from.", "Passive — be insulated from."],
            5: ["Cannot simply be + particípio.", "Cannot simply be + past participle."]
          } }
      ]
    }
  }
};
