export default {
  set: "hawthorne", area: "vida-corporativa", icon: "💡", order: 311, year: 1924,
  title: "The Lights at Hawthorne",
  sub: { pt: "Os estudos de Hawthorne (1924–1932) e o nascimento das relações humanas no trabalho", en: "The Hawthorne studies (1924–1932) and the birth of human relations at work" },
  sum: { pt: "Numa fábrica perto de Chicago, pesquisadores mudaram a iluminação para ver se os operários produziam mais. A produção subiu até quando a luz piorou. Os estudos de Hawthorne mudaram a gestão de pessoas e deram nome a um efeito famoso — que, segundo reanálises recentes, talvez nem tenha sido tão forte. O texto conta os experimentos e o que eles ensinam ao RH de hoje.", en: "At a factory near Chicago, researchers changed the lighting to see whether workers would produce more. Output rose even when the light got worse. The Hawthorne studies changed people management and gave their name to a famous effect — one that, according to recent reanalyses, may not have been so strong. The text tells the story of the experiments and what they teach HR today." },
  tags: ["corporate life", "vida corporativa", "HR", "RH", "human resources", "recursos humanos", "Hawthorne effect", "efeito Hawthorne", "management", "gestão", "motivation", "motivação", "productivity", "produtividade"],
  pro: "HR professional",
  about: "about the Hawthorne studies",
  vocabCheck: "Check my HR and management vocabulary: tell me if any term would sound wrong or unusual to an English-speaking HR professional, and suggest the standard term.",
  styleCheck: "Comment on register and style: point out phrases that sound unnatural, too informal or translated from Portuguese, and suggest how a management journal would phrase them.",
  sources: [
    ["Harvard Business School, Baker Library — The Hawthorne Studies (historical collection)", "https://www.library.hbs.edu/hc/hawthorne/"],
    ["Levitt, S.; List, J. — Was There Really a Hawthorne Effect at the Hawthorne Plant? (American Economic Journal: Applied Economics, 2011)", "https://doi.org/10.1257/app.3.1.224"],
  ],
  levels: {
    A2: {
      text: `
<h2>More light, more work?</h2>
<p>About a hundred years ago, the Western Electric company had a big factory called Hawthorne Works, near Chicago. Thousands of people worked there, making telephone equipment.</p>
<p>In 1924, researchers wanted to answer a simple question: do workers produce more with better light? They made the light brighter for one group of workers. Production went up. But production also went up in another group where the light did not change. Then they made the light darker, and production still went up. The researchers were confused.</p>
<p>Later, a team from Harvard University continued the studies with a small group of women who assembled telephone parts. The researchers changed their breaks, their hours and their pay. In many cases, the women worked faster. The researchers thought that the reason was not the light or the breaks: it was the attention. The women felt important because people were interested in their work, and they worked well as a team.</p>
<p>This idea became famous as the "Hawthorne effect": people change their behavior when they know someone is watching them. The studies helped companies understand that feelings, teamwork and good managers are important at work.</p>`,
      vocab: [["company", "empresa"], ["factory", "fábrica"], ["equipment", "equipamento"], ["researcher", "pesquisador"], ["bright", "claro, luminoso"], ["production", "produção"], ["to go up", "subir"], ["dark", "escuro"], ["confused", "confuso"], ["to assemble", "montar"], ["break", "intervalo, pausa"], ["pay", "pagamento, salário"], ["attention", "atenção"], ["behavior", "comportamento"]],
      task: {
        pt: `<p>Escreva de 3 a 5 frases em inglês sobre o texto. Responda: o que os pesquisadores queriam descobrir? O que aconteceu com a produção? O que é o \"efeito Hawthorne\"?</p><p>Use o passado: <i>wanted, made, went up, felt</i>.</p>`,
        en: `<p>Write 3 to 5 sentences in English about the text. Answer: what did the researchers want to find out? What happened to production? What is the "Hawthorne effect"?</p><p>Use the past: <i>wanted, made, went up, felt</i>.</p>` },
      ex: [
        [
          ["The Hawthorne Works made ___ equipment.", ["telephone", "car", "computer"], "Equipamento telefônico.", "Telephone equipment."],
          ["In 1924, the researchers changed the ___.", ["light", "salary", "machines"], "A iluminação.", "The lighting."],
          ["When the light was darker, production ___.", ["still went up", "went down a lot", "stopped"], "Continuou subindo.", "It still went up."],
          ["The Harvard team studied a small group of ___.", ["women", "managers", "engineers"], "Um pequeno grupo de mulheres.", "A small group of women."],
          ["The researchers thought the main reason was ___.", ["attention", "light", "money"], "A atenção recebida.", "The attention they received."]
        ],
        [
          ["A person who studies something to learn new facts is a ___.", ["researcher", "manager", "worker"], "Researcher — pesquisador.", "Researcher."],
          ["A short time when you stop working to rest is a ___.", ["break", "shift", "team"], "Break — intervalo.", "Break."],
          ["To put parts together to make something is to ___.", ["assemble", "watch", "change"], "Assemble — montar.", "Assemble."],
          ["The way a person acts is his or her ___.", ["behavior", "equipment", "production"], "Behavior — comportamento.", "Behavior."],
          ["When you do not understand something, you feel ___.", ["confused", "bright", "important"], "Confused — confuso.", "Confused."]
        ],
        { lines: [
            "In the 1920s, [[1]] at the Hawthorne factory changed the light to see if workers produced more.",
            "Production went [[2]] even when the light was darker.",
            "Later, they changed the women's [[3]], hours and pay. The women felt important because people paid [[4]] to them.",
            "The \"Hawthorne effect\" means that people change their [[5]] when someone is [[6]] them."
          ],
          bank: ["researchers", "up", "breaks", "attention", "behavior", "watching", "down", "money", "paying"],
          answers: { 1: "researchers", 2: "up", 3: "breaks", 4: "attention", 5: "behavior", 6: "watching" },
          why: {
            1: ["Researchers — pesquisadores.", "Researchers."],
            2: ["Go up — subir.", "Go up."],
            3: ["Breaks — intervalos.", "Breaks."],
            4: ["Pay attention to — prestar atenção em.", "Pay attention to."],
            5: ["Behavior — comportamento.", "Behavior."],
            6: ["Watch — observar.", "Watch."]
          } },
        { id: "comparatives-adverbs", title: "Faster, Harder, Better",
          ipt: "Escolha a forma certa do comparativo em cada lacuna.",
          ien: "Choose the correct comparative form in each blank.",
          lines: [
            "With brighter light, the workers produced [[1]] than before.",
            "The women worked [[2]] when they felt important.",
            "The light was [[3]] than in the first test.",
            "The team worked [[4]] together than other groups.",
            "Some managers became [[5]] at listening to workers."
          ],
          opts: { 1: ["more", "much", "most"], 2: ["faster", "more fast", "fastly"], 3: ["darker", "more dark", "darkest"], 4: ["better", "gooder", "more well"], 5: ["better", "best", "more good"] },
          answers: { 1: "more", 2: "faster", 3: "darker", 4: "better", 5: "better" },
          why: {
            1: ["Comparativo de much — more.", "Comparative of much — more."],
            2: ["Fast é curto: faster.", "Fast is short: faster."],
            3: ["Dark é curto: darker.", "Dark is short: darker."],
            4: ["Comparativo de well — better.", "Comparative of well — better."],
            5: ["Comparativo de good — better.", "Comparative of good — better."]
          } }
      ]
    },
    B1: {
      text: `
<h2>What happened at Hawthorne?</h2>
<p>In the 1920s, Western Electric's Hawthorne Works, near Chicago, employed tens of thousands of people. At the time, most managers followed "scientific management", which treated workers almost like machines: if you found the best physical conditions and the most efficient movements, productivity would rise.</p>
<p>The first experiments, which began in 1924, tested the effect of lighting. Researchers increased the light for a test group and compared its output with a control group. Strangely, productivity rose in both groups. When the light in the test group was reduced, output still did not fall as expected. Lighting, it seemed, was not the main factor.</p>
<p>From 1927, a team linked to Harvard University, including the Australian researcher Elton Mayo, studied six women who assembled telephone relays in a separate room. Over several years, the researchers changed their rest breaks, working hours and payment system, and recorded their output carefully. In general, productivity increased. The researchers concluded that the women's attitudes mattered more than physical conditions. They had been chosen for a special study, they were consulted about the changes, and they had formed a close, friendly group with a supportive supervisor.</p>
<p>Later studies at Hawthorne included thousands of interviews with employees and observation of a group of men whose informal rules limited how much each person produced. Together, the results helped create the "human relations" movement in management, which emphasized motivation, communication and the social side of work.</p>
<p>In 1958, the sociologist Henry Landsberger used the term "Hawthorne effect" for the idea that people change their behavior when they know they are being studied. Today, however, some researchers believe the original data were weaker than the famous story suggests.</p>`,
      vocab: [["to employ", "empregar"], ["scientific management", "administração científica"], ["efficient", "eficiente"], ["productivity", "produtividade"], ["test group", "grupo de teste"], ["control group", "grupo de controle"], ["output", "produção"], ["relay", "relé"], ["rest break", "pausa para descanso"], ["payment system", "sistema de remuneração"], ["attitude", "atitude"], ["to consult", "consultar"], ["supportive", "que dá apoio"], ["supervisor", "supervisor"], ["informal rules", "regras informais"], ["human relations", "relações humanas"]],
      task: {
        pt: `<p>Escreva um parágrafo de 80 a 120 palavras em inglês. Explique, com as suas palavras, por que os resultados dos testes de iluminação surpreenderam os pesquisadores e o que eles concluíram sobre o grupo de mulheres. Termine com a sua opinião: o que motiva mais as pessoas no trabalho — o salário ou o ambiente?</p><p>Dica: use conectores como <i>because, so, however, as a result</i>.</p>`,
        en: `<p>Write a paragraph of 80 to 120 words in English. Explain, in your own words, why the lighting results surprised the researchers and what they concluded about the group of women. End with your opinion: what motivates people more at work — pay or the environment?</p><p>Tip: use linking words such as <i>because, so, however, as a result</i>.</p>` },
      ex: [
        [
          ["Scientific management treated workers ___.", ["almost like machines", "as friends", "as researchers"], "Quase como máquinas.", "Almost like machines."],
          ["In the lighting experiments, productivity rose ___.", ["in both the test group and the control group", "only in the test group", "only when the light was brighter"], "Nos dois grupos.", "In both groups."],
          ["The relay assembly group had ___ women.", ["six", "sixty", "six hundred"], "Seis mulheres.", "Six women."],
          ["The women were ___ about the changes.", ["consulted", "never told", "punished"], "Eram consultadas.", "They were consulted."],
          ["The term \"Hawthorne effect\" was created in ___.", ["1958", "1924", "1927"], "Por Landsberger, em 1958.", "By Landsberger, in 1958."]
        ],
        { title: "Management Vocabulary in Context",
          lines: [
            "Researchers compared a test group with a [[1]] group.",
            "The output of both groups increased, so lighting was not the main [[2]].",
            "The women's [[3]] seemed to matter more than physical conditions.",
            "They had a friendly and supportive [[4]].",
            "A group of men followed [[5]] rules that limited production.",
            "The studies led to the human [[6]] movement."
          ],
          bank: ["control", "factor", "attitudes", "supervisor", "informal", "relations", "salary", "official", "machines"],
          answers: { 1: "control", 2: "factor", 3: "attitudes", 4: "supervisor", 5: "informal", 6: "relations" },
          why: {
            1: ["Control group — grupo de controle.", "Control group."],
            2: ["Factor — fator.", "Factor."],
            3: ["Attitudes — atitudes.", "Attitudes."],
            4: ["Supervisor — supervisor.", "Supervisor."],
            5: ["Informal rules — regras informais.", "Informal rules."],
            6: ["Human relations — relações humanas.", "Human relations."]
          } },
        { lines: [
            "Scientific management focused on [[1]] movements.",
            "The results were [[2]] for the researchers.",
            "The researchers recorded the women's output [[3]].",
            "The women formed a close, [[4]] group.",
            "The human relations movement emphasized [[5]].",
            "Some researchers are [[6]] about the original data."
          ],
          hint: { 1: "EFFICIENCY", 2: "SURPRISE", 3: "CARE", 4: "FRIEND", 5: "MOTIVATE", 6: "SCEPTIC" },
          answers: { 1: "efficient", 2: "surprising", 3: "carefully", 4: "friendly", 5: "motivation", 6: ["sceptical", "skeptical"] },
          why: {
            1: ["Adjetivo de efficiency — efficient.", "Adjective from efficiency — efficient."],
            2: ["Adjetivo em -ING — surprising (que surpreende).", "Adjective in -ING — surprising."],
            3: ["Care + -ful + -ly — carefully.", "Care + -ful + -ly — carefully."],
            4: ["Friend + -ly — friendly (adjetivo).", "Friend + -ly — friendly (adjective)."],
            5: ["Substantivo de motivate — motivation.", "Noun from motivate — motivation."],
            6: ["Adjetivo — sceptical/skeptical (cético).", "Adjective — sceptical/skeptical."]
          } },
        [
          ["The fact that productivity rose in the control group suggests that ___.", ["something other than light was influencing workers", "the light was the only factor", "the control group was lazy"], "Outro fator influenciava.", "Something else was influencing them."],
          ["The women may have worked harder because ___.", ["they felt special and part of a team", "they were afraid of losing their jobs", "the light was perfect"], "Sentiam-se especiais e unidas.", "They felt special and united."],
          ["The group of men with informal rules shows that ___.", ["groups can also limit productivity", "men always work less", "rules were written by managers"], "Grupos também podem limitar a produção.", "Groups can also limit output."],
          ["The last sentence suggests that the famous story ___.", ["may be exaggerated", "is completely false", "has been proven by new data"], "Pode ser exagerada.", "It may be exaggerated."]
        ]
      ]
    },
    B2: {
      text: `
<h2>The Hawthorne studies: myth, method and management</h2>
<p>Few research projects have shaped management thinking as profoundly as the studies conducted between 1924 and 1932 at Western Electric's Hawthorne Works outside Chicago. They began as a modest exercise in industrial engineering, firmly within the tradition of scientific management, and ended by helping to found an entirely different school of thought.</p>
<p>The first phase, the illumination experiments, sought to establish how lighting levels affected output. The results were puzzling. Productivity rose in groups whose lighting was increased, but also in control groups whose lighting remained constant, and it did not fall as expected when light was dimmed. The engineers concluded that too many uncontrolled variables were at work.</p>
<p>In 1927, researchers associated with Harvard, notably Elton Mayo and Fritz Roethlisberger, began the relay assembly test room experiments. Six women were moved into a separate room where their output could be measured precisely while rest periods, hours and incentive schemes were varied over several years. Output generally trended upwards. The researchers attributed this less to the specific changes than to the social situation: the women had been singled out, were consulted rather than ordered, developed strong group cohesion and enjoyed a relaxed, attentive form of supervision. Subsequent interviews with over 20,000 employees and observation of the bank wiring room, where a group of men enforced informal production norms, reinforced the conclusion that work is a social activity governed by group dynamics as much as by formal rules and pay.</p>
<p>These findings underpinned the human relations movement and encouraged managers to take employee morale, communication and leadership seriously. The label "Hawthorne effect" — the notion that being observed itself alters behavior — was coined only in 1958 and has since become a staple of textbooks and research design.</p>
<p>Yet the evidence is shakier than its fame suggests. The test room involved only a handful of workers, two of whom were replaced during the study, and changes in pay and in the economic climate complicate interpretation. When the economists Steven Levitt and John List reanalyzed surviving data from the illumination experiments in 2011, they found little support for the dramatic effects described in later accounts.</p>`,
      vocab: [["profoundly", "profundamente"], ["industrial engineering", "engenharia de produção"], ["school of thought", "escola de pensamento"], ["puzzling", "intrigante"], ["to dim", "diminuir (a luz)"], ["uncontrolled variable", "variável não controlada"], ["incentive scheme", "sistema de incentivos"], ["to trend upwards", "tender a subir"], ["to single out", "escolher, destacar"], ["group cohesion", "coesão do grupo"], ["supervision", "supervisão"], ["to enforce", "impor"], ["production norms", "normas de produção"], ["group dynamics", "dinâmica de grupo"], ["to underpin", "embasar, sustentar"], ["morale", "moral, ânimo"], ["staple", "item básico"], ["shaky", "frágil, pouco sólido"], ["to reanalyze", "reanalisar"]],
      task: {
        pt: `<p>Escreva de 150 a 200 palavras em inglês, em dois parágrafos.</p><ol><li>Resuma as principais conclusões dos estudos de Hawthorne e as críticas recentes.</li><li>Dê a sua opinião: em avaliações de desempenho ou pesquisas de clima na sua empresa, o \"efeito Hawthorne\" pode distorcer os resultados? Como evitar isso?</li></ol>`,
        en: `<p>Write 150 to 200 words in English, in two paragraphs.</p><ol><li>Summarize the main conclusions of the Hawthorne studies and the recent criticisms.</li><li>Give your opinion: in performance reviews or employee surveys at your company, could the "Hawthorne effect" distort the results? How could this be avoided?</li></ol>` },
      ex: [
        [
          ["The Hawthorne studies began as ___.", ["an industrial engineering exercise", "a psychology experiment", "a government project"], "Um exercício de engenharia de produção.", "An industrial engineering exercise."],
          ["The engineers concluded that the lighting results were affected by ___.", ["too many uncontrolled variables", "bad equipment", "lazy workers"], "Variáveis demais sem controle.", "Too many uncontrolled variables."],
          ["The researchers attributed the women's productivity mainly to ___.", ["the social situation", "the specific changes in hours", "higher pay alone"], "À situação social.", "To the social situation."],
          ["The bank wiring room showed that ___.", ["groups can enforce their own production norms", "men worked faster than women", "pay was the only motivator"], "Grupos impõem normas próprias.", "Groups enforce their own norms."],
          ["Levitt and List found that the original data ___.", ["gave little support to the dramatic claims", "confirmed the effect strongly", "had been lost"], "Pouco apoio às afirmações dramáticas.", "Little support for the dramatic claims."]
        ],
        { lines: [
            "Few research projects have shaped management thinking [[1]] profoundly as the Hawthorne studies.",
            "They began firmly [[2]] the tradition of scientific management.",
            "Productivity did not fall as expected when light [[3]] dimmed.",
            "Output could be measured precisely [[4]] rest periods and hours were varied.",
            "The researchers attributed this less to the specific changes [[5]] to the social situation.",
            "The women were consulted rather [[6]] ordered.",
            "The label was coined only in 1958 and has [[7]] become a staple of textbooks.",
            "The test room involved only a handful of workers, two of [[8]] were replaced."
          ],
          answers: { 1: "as", 2: "within", 3: "was", 4: ["while", "as"], 5: "than", 6: "than", 7: "since", 8: "whom" },
          why: {
            1: ["As... as.", "As... as."],
            2: ["Within a tradition — dentro de uma tradição.", "Within a tradition."],
            3: ["Passiva — was dimmed.", "Passive — was dimmed."],
            4: ["While — enquanto.", "While."],
            5: ["Less X than Y.", "Less X than Y."],
            6: ["Rather than.", "Rather than."],
            7: ["Has since + particípio.", "Has since + participle."],
            8: ["Two of whom — dois dos quais.", "Two of whom."]
          } },
        { lines: [
            "The illumination results were [[1]].",
            "Researchers studied the effect of [[2]] on output.",
            "The women developed strong group [[3]].",
            "The findings encouraged managers to take employee [[4]] seriously.",
            "The [[5]] of the results is complicated by changes in pay.",
            "The evidence is less [[6]] than its fame suggests."
          ],
          hint: { 1: "PUZZLE", 2: "ILLUMINATE", 3: "COHESIVE", 4: "MORAL", 5: "INTERPRET", 6: "CONVINCE" },
          answers: { 1: "puzzling", 2: "illumination", 3: "cohesion", 4: "morale", 5: "interpretation", 6: "convincing" },
          why: {
            1: ["Adjetivo em -ING — puzzling.", "Adjective in -ING — puzzling."],
            2: ["Substantivo de illuminate — illumination.", "Noun from illuminate — illumination."],
            3: ["Substantivo de cohesive — cohesion.", "Noun from cohesive — cohesion."],
            4: ["Morale (ânimo), diferente de moral (ética).", "Morale (spirit), different from moral (ethics)."],
            5: ["Substantivo de interpret — interpretation.", "Noun from interpret — interpretation."],
            6: ["Adjetivo em -ING — convincing.", "Adjective in -ING — convincing."]
          } },
        { lines: [
            ["The studies helped to create a completely new school of thought.", "FOUND", "The studies helped [[1]] new school of thought."],
            ["The women had been chosen especially for the study.", "SINGLED", "The women had been [[2]] the study."],
            ["The term was not invented until 1958.", "COINED", "The term was [[3]] 1958."],
            ["The evidence is weaker than its fame suggests.", "SHAKIER", "The evidence is [[4]] fame suggests."],
            ["The reanalysis did not support the dramatic claims much.", "LITTLE", "The reanalysis found [[5]] the dramatic claims."]
          ],
          answers: {
            1: ["to found an entirely", "found an entirely", "to found a completely", "found a completely"],
            2: ["singled out for"],
            3: ["only coined in", "not coined until"],
            4: ["shakier than its"],
            5: ["little support for"]
          },
          why: {
            1: ["Help (to) found — ajudar a fundar.", "Help (to) found."],
            2: ["Single out for — escolher para.", "Single out for."],
            3: ["Only... in / not... until.", "Only... in / not... until."],
            4: ["Comparativo — shakier than.", "Comparative — shakier than."],
            5: ["Little support for — pouco apoio a.", "Little support for."]
          } }
      ]
    },
    C1: {
      text: `
<h2>Hawthorne revisited: the enduring power of a contested finding</h2>
<p>Management education has its founding myths, and the Hawthorne studies are among the most durable. Conducted between 1924 and 1932 at Western Electric's vast Hawthorne Works near Chicago, they are usually summarized in a single, appealing proposition: workers become more productive when they feel that someone is paying attention to them. The proposition has been invaluable to the human relations tradition and, later, to an entire HR profession. Whether the studies actually demonstrated it is a more complicated matter.</p>
<p>The research unfolded in phases that reflected a shift in intellectual framing. The early illumination experiments were conceived within scientific management, as an attempt to quantify the effect of lighting on output; their inconclusive results — productivity rising in experimental and control groups alike — were attributed by the engineers to confounding variables. The relay assembly test room, begun in 1927 and interpreted by Elton Mayo and Fritz Roethlisberger, recast the problem in social terms. Six women, isolated in a dedicated room, experienced a succession of changes in rest pauses, hours and incentive pay while their output was meticulously logged. Productivity broadly rose, and the researchers famously attributed the rise less to any specific intervention than to altered social relations: the workers' sense of being singled out, the consultative style of their supervisor and the cohesion of the group. A mass interviewing programme and the bank wiring observation room, in which men collectively restricted output to an informally agreed norm, extended the argument that the informal organization could matter as much as the formal one.</p>
<p>Subsequent scrutiny has been unkind to the canonical interpretation. Critics have pointed out that two of the original test-room workers, regarded as uncooperative, were replaced partway through; that a change to a small-group incentive scheme coincided with significant output gains; and that the Great Depression transformed the economic stakes of keeping one's job. The term "Hawthorne effect" itself was coined only in 1958, by Henry Landsberger, long after the events. When Steven Levitt and John List located and reanalyzed the illumination data in 2011, they found that the original evidence for an observation effect was considerably weaker than the textbook narrative implied.</p>
<p>Paradoxically, the studies' lasting importance may lie less in their specific findings than in the questions they forced onto the agenda. They established that productivity cannot be understood purely as a function of physical conditions and pay, that informal group norms can either reinforce or resist managerial goals, and that observation itself can alter what is observed — a methodological caution that remains relevant to every engagement survey and pilot program. The lesson for HR practitioners is double-edged: the human factors Hawthorne highlighted are real, but so is the risk of building practice on stories that have hardened into received wisdom.</p>`,
      vocab: [["founding myth", "mito fundador"], ["durable", "duradouro"], ["appealing", "atraente"], ["proposition", "proposição"], ["to unfold", "desenrolar-se"], ["framing", "enquadramento"], ["inconclusive", "inconclusivo"], ["confounding variable", "variável de confusão"], ["to recast", "reformular"], ["meticulously", "meticulosamente"], ["to log", "registrar"], ["consultative style", "estilo consultivo"], ["informal organization", "organização informal"], ["scrutiny", "escrutínio"], ["canonical", "canônico, consagrado"], ["partway through", "no meio do caminho"], ["to coincide with", "coincidir com"], ["stakes", "o que está em jogo"], ["engagement survey", "pesquisa de engajamento"], ["received wisdom", "saber estabelecido"]],
      task: {
        pt: `<p>Escreva um ensaio curto, de 250 a 300 palavras, em inglês. Pergunta: o RH deve continuar usando histórias clássicas como a de Hawthorne em treinamentos, mesmo quando as evidências são fracas?</p><p>Considere o valor didático dessas histórias e o risco de criar práticas sem base sólida; apresente ao menos um contra-argumento e conclua com uma posição clara. Use registro formal.</p>`,
        en: `<p>Write a short essay of 250 to 300 words in English. Question: should HR keep using classic stories like Hawthorne in training, even when the evidence is weak?</p><p>Consider the teaching value of such stories and the risk of building practices on weak foundations; address at least one counterargument and end with a clear position. Use a formal register.</p>` },
      about: "on whether HR should keep using classic stories like the Hawthorne studies in training even when the evidence is weak",
      ex: [
        [
          ["The author describes the Hawthorne studies as ___.", ["a durable founding myth of management", "a recent discovery", "an unknown experiment"], "Um dos mitos fundadores mais duradouros.", "One of the most durable founding myths."],
          ["The shift between phases reflects a change from ___.", ["engineering to social explanations", "social to engineering explanations", "theory to practice"], "Da engenharia para explicações sociais.", "From engineering to social explanations."],
          ["The bank wiring room extended the argument that ___.", ["informal groups can matter as much as formal rules", "pay is the only motivator", "lighting is decisive"], "A organização informal importa tanto quanto a formal.", "Informal organization matters as much as formal."],
          ["Critics note that the output gains coincided with ___.", ["a change to group incentive pay", "better lighting", "longer breaks only"], "Mudança para incentivo por pequeno grupo.", "A change to a small-group incentive scheme."],
          ["The Great Depression is mentioned because it ___.", ["changed how much workers had to lose", "closed the factory", "ended the studies early"], "Mudou o que estava em jogo para manter o emprego.", "It changed the stakes of keeping a job."],
          ["The author's conclusion for HR is that ___.", ["human factors are real, but stories should not replace evidence", "the studies should be forgotten", "observation never affects behavior"], "Fatores humanos reais, mas cuidado com histórias consagradas.", "Real human factors, but beware of received stories."]
        ],
        { lines: [
            "Whether the studies actually demonstrated it is a more complicated [[1]].",
            "Productivity rose in experimental and control groups [[2]].",
            "The researchers attributed the rise less to any specific intervention [[3]] to altered social relations.",
            "The men collectively restricted output to an informally agreed [[4]].",
            "Subsequent scrutiny has been unkind [[5]] the canonical interpretation.",
            "Two workers were replaced [[6]] through the study.",
            "The importance of the studies may lie less in their findings than in the questions they forced [[7]] the agenda.",
            "Informal norms can [[8]] reinforce or resist managerial goals."
          ],
          answers: { 1: "matter", 2: "alike", 3: "than", 4: "norm", 5: "to", 6: "partway", 7: "onto", 8: "either" },
          why: {
            1: ["A complicated matter — uma questão complicada.", "A complicated matter."],
            2: ["Alike — igualmente.", "Alike — equally."],
            3: ["Less X than Y.", "Less X than Y."],
            4: ["Norm — norma.", "Norm."],
            5: ["Unkind to — pouco favorável a.", "Unkind to."],
            6: ["Partway through — no meio de.", "Partway through."],
            7: ["Force onto the agenda — impor à pauta.", "Force onto the agenda."],
            8: ["Either... or.", "Either... or."]
          } },
        { lines: [
            "The findings proved [[1]] to the HR profession.",
            "The early results were [[2]].",
            "Output was [[3]] logged.",
            "The supervisor had a [[4]] style.",
            "Two workers were regarded as [[5]].",
            "Observation can [[6]] what is observed."
          ],
          hint: { 1: "VALUE", 2: "CONCLUDE", 3: "METICULOUS", 4: "CONSULT", 5: "COOPERATE", 6: "ALTERATION" },
          answers: { 1: "invaluable", 2: "inconclusive", 3: "meticulously", 4: "consultative", 5: "uncooperative", 6: "alter" },
          why: {
            1: ["In- + value + -able — invaluable.", "In- + value + -able — invaluable."],
            2: ["In- + conclusive — inconclusive.", "In- + conclusive — inconclusive."],
            3: ["Advérbio de meticulous — meticulously.", "Adverb from meticulous — meticulously."],
            4: ["Adjetivo de consult — consultative.", "Adjective from consult — consultative."],
            5: ["Un- + cooperative — uncooperative.", "Un- + cooperative — uncooperative."],
            6: ["Verbo de alteration — alter.", "Verb from alteration — alter."]
          } },
        { lines: [
            ["It is not clear whether the studies really proved this.", "MATTER", "Whether the studies actually proved this is [[1]]."],
            ["Productivity rose in both the experimental and the control groups.", "ALIKE", "Productivity rose in experimental [[2]]."],
            ["Later examination has not been kind to the usual interpretation.", "UNKIND", "Subsequent scrutiny [[3]] the usual interpretation."],
            ["The term was invented long after the events.", "COINED", "The term [[4]] after the events."],
            ["The studies made people discuss new questions.", "AGENDA", "The studies forced new questions [[5]]."]
          ],
          answers: {
            1: ["a complicated matter", "a more complicated matter"],
            2: ["and control groups alike"],
            3: ["has been unkind to"],
            4: ["was coined long", "was only coined long"],
            5: ["onto the agenda"]
          },
          why: {
            1: ["A complicated matter.", "A complicated matter."],
            2: ["X and Y alike — tanto X quanto Y.", "X and Y alike."],
            3: ["Be unkind to — ser pouco favorável a.", "Be unkind to."],
            4: ["Passiva — was coined.", "Passive — was coined."],
            5: ["Onto the agenda — à pauta.", "Onto the agenda."]
          } }
      ]
    }
  }
};
