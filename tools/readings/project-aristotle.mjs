export default {
  set: "project-aristotle", area: "vida-corporativa", icon: "🤝", order: 851, year: 2015,
  title: "What Makes a Team Work",
  sub: { pt: "Projeto Aristóteles: o estudo do Google sobre equipes eficazes (2015)", en: "Project Aristotle: Google's study of effective teams (2015)" },
  sum: { pt: "Em 2012, o Google começou a estudar mais de 180 de suas equipes para descobrir por que algumas funcionam melhor que outras. A empresa esperava encontrar a combinação ideal de pessoas, mas descobriu que o mais importante era a forma como a equipe trabalha junto. O fator principal recebeu um nome: segurança psicológica. O texto explica o estudo, publicado em 2015, e por que ele mudou a gestão de equipes em muitas empresas.", en: "In 2012, Google started studying more than 180 of its teams to find out why some work better than others. The company expected to find the ideal mix of people, but discovered that what mattered most was how the team works together. The main factor got a name: psychological safety. The text explains the study, published in 2015, and why it changed team management in many companies." },
  tags: ["corporate life", "vida corporativa", "teamwork", "trabalho em equipe", "Google", "psychological safety", "segurança psicológica", "management", "gestão", "leadership", "liderança", "people analytics", "HR", "RH", "team effectiveness"],
  pro: "corporate professional",
  about: "about Google's Project Aristotle",
  vocabCheck: "Check my workplace and management vocabulary: tell me if any term would sound wrong or unusual to an English-speaking manager or HR professional, and suggest the standard term.",
  styleCheck: "Comment on register and style: point out phrases that sound unnatural, too informal or translated from Portuguese, and suggest how a business publication would phrase them.",
  sources: [
    ["Google re:Work — Guide: Understand team effectiveness", "https://rework.withgoogle.com/en/guides/understanding-team-effectiveness"],
    ["Inc. — Google Spent 2 Years Studying 180 Teams. The Most Successful Ones Shared These 5 Traits", "https://www.inc.com/michael-schneider/google-thought-they-knew-how-to-create-the-perfect.html"],
    ["World Economic Forum — Google's surprising discovery about effective teams (2015)", "https://weforum.org/stories/2015/12/googles-surprising-discovery-about-effective-teams"],
    ["LinkedIn Learning — Google: This is the most important trait for building a great team", "https://learning.linkedin.com/blog/learning-tips/google--this-is-the-most-important-trait-for-building-a-great-te"],
  ],
  levels: {
    A2: {
      text: `
<h2>The secret of good teams</h2>
<p>At Google, most work is done in teams. But some teams are excellent, and others are not. Why? In 2012, Google decided to find the answer. The project was called Project Aristotle.</p>
<p>For two years, researchers studied more than 180 teams. They talked to more than 200 employees and looked at more than 250 different things about each team. At first, they thought the best teams had the smartest people or people with the same interests. They were wrong. Who was on the team was not very important. How the team worked together was much more important.</p>
<p>In 2015, Google shared the results. The most important thing was "psychological safety". On these teams, people feel safe. They can ask questions, share new ideas and say "I made a mistake" without feeling stupid or afraid.</p>
<p>The researchers also found four other things: good teams finish work on time, have clear goals and roles, do work that is important to them and believe their work makes a difference. Today, many companies around the world use these ideas.</p>`,
      vocab: [["team", "equipe"], ["excellent", "excelente"], ["to decide", "decidir"], ["answer", "resposta"], ["researcher", "pesquisador"], ["employee", "funcionário"], ["at first", "no início"], ["smart", "inteligente"], ["interest", "interesse"], ["wrong", "errado"], ["result", "resultado"], ["safe", "seguro"], ["mistake", "erro"], ["afraid", "com medo"], ["goal", "objetivo, meta"], ["role", "papel, função"], ["to make a difference", "fazer diferença"]],
      task: {
        pt: `<p>Escreva de 3 a 5 frases em inglês sobre o texto. Responda: o que o Google queria descobrir? O que os pesquisadores pensavam no início? Qual foi o resultado mais importante?</p><p>Use o passado: <i>wanted, studied, thought, found</i>.</p>`,
        en: `<p>Write 3 to 5 sentences in English about the text. Answer: what did Google want to find out? What did the researchers think at first? What was the most important result?</p><p>Use the past: <i>wanted, studied, thought, found</i>.</p>` },
      ex: [
        [
          ["Project Aristotle wanted to know ___.", ["why some teams are better than others", "how to hire smart people", "how to make new products"], "Por que algumas equipes são melhores.", "Why some teams are better."],
          ["The researchers studied ___.", ["more than 180 teams", "18 teams", "2,000 teams"], "Mais de 180 equipes.", "More than 180 teams."],
          ["At first, the researchers thought that ___.", ["the smartest people made the best teams", "safety was most important", "teams were not important"], "Os mais inteligentes formavam as melhores equipes.", "The smartest people made the best teams."],
          ["On teams with psychological safety, people ___.", ["can admit mistakes without fear", "never make mistakes", "work alone"], "Podem admitir erros sem medo.", "They can admit mistakes without fear."],
          ["Google shared the results in ___.", ["2015", "2012", "2010"], "Em 2015.", "In 2015."]
        ],
        [
          ["A person who studies something carefully is a ___.", ["researcher", "customer", "player"], "Researcher — pesquisador.", "Researcher."],
          ["Something you did wrong is a ___.", ["mistake", "goal", "role"], "Mistake — erro.", "Mistake."],
          ["When you have fear, you are ___.", ["afraid", "safe", "excellent"], "Afraid — com medo.", "Afraid."],
          ["Your function in a team is your ___.", ["role", "answer", "interest"], "Role — papel.", "Role."],
          ["Something you want to achieve is a ___.", ["goal", "mistake", "result"], "Goal — objetivo.", "Goal."]
        ],
        { lines: [
            "Google wanted to find the [[1]] to a question.",
            "The [[2]] studied more than 180 teams.",
            "At [[3]], they thought the smartest people were the key.",
            "They were [[4]].",
            "On good teams, people feel [[5]].",
            "They can say \"I made a [[6]]\" without fear."
          ],
          bank: ["answer", "researchers", "first", "wrong", "safe", "mistake", "last", "right", "customers"],
          answers: { 1: "answer", 2: "researchers", 3: "first", 4: "wrong", 5: "safe", 6: "mistake" },
          why: {
            1: ["The answer to — a resposta para.", "The answer to."],
            2: ["Researchers — pesquisadores.", "Researchers."],
            3: ["At first — no início.", "At first."],
            4: ["Wrong — errados.", "Wrong."],
            5: ["Feel safe — sentir-se seguro.", "Feel safe."],
            6: ["Make a mistake — cometer um erro.", "Make a mistake."]
          } },
        { id: "should", title: "Should, Shouldn't",
          ipt: "Escolha should (é uma boa ideia) ou shouldn't (não é uma boa ideia) para dar conselhos sobre equipes.",
          ien: "Choose should (it is a good idea) or shouldn't (it is not a good idea) to give advice about teams.",
          lines: [
            "A good manager [[1]] listen to everyone.",
            "People [[2]] laugh at a colleague's mistake.",
            "Team members [[3]] feel afraid to ask questions.",
            "Every team [[4]] have clear goals.",
            "You [[5]] say when you don't understand something."
          ],
          opts: { 1: ["should", "shouldn't", "shoulds"], 2: ["shouldn't", "should", "don't should"], 3: ["shouldn't", "should", "shouldn't to"], 4: ["should", "shouldn't", "should to"], 5: ["should", "shouldn't", "should to"] },
          answers: { 1: "should", 2: "shouldn't", 3: "shouldn't", 4: "should", 5: "should" },
          why: {
            1: ["Bom conselho — should.", "Good advice — should."],
            2: ["Má ideia — shouldn't.", "Bad idea — shouldn't."],
            3: ["Má situação — shouldn't.", "Bad situation — shouldn't."],
            4: ["Bom conselho — should.", "Good advice — should."],
            5: ["Bom conselho — should.", "Good advice — should."]
          } }
      ]
    },
    B1: {
      text: `
<h2>Google's search for the perfect team</h2>
<p>Google is famous for using data to make decisions, so in 2012 its People Analytics team asked a simple question: what makes a team effective? The research, called Project Aristotle after the philosopher's idea that the whole can be greater than the sum of its parts, lasted about two years. Researchers studied more than 180 teams — 115 in engineering and 65 in sales — conducted over 200 interviews and analyzed more than 250 characteristics of the teams.</p>
<p>The team expected to find the perfect combination of people: perhaps a mix of personalities, similar education or friends who also socialized outside work. To their surprise, none of these factors predicted success. Who was on a team mattered much less than how the members interacted, organized their work and saw their contributions.</p>
<p>When Google published the results in November 2015, it listed five key dynamics. The most important by far was psychological safety: the belief that you will not be punished or embarrassed for asking a question, admitting a mistake or suggesting a new idea. The other four were dependability (members finish quality work on time), structure and clarity (goals and roles are clear), meaning (the work is personally important to members) and impact (members believe their work makes a difference).</p>
<p>The concept of psychological safety was not new — Harvard professor Amy Edmondson had described it in 1999 — but Google's study made it popular in offices around the world. According to Google, people on teams with high psychological safety were less likely to leave the company and more likely to use their colleagues' ideas. The lesson for managers is practical: encourage questions, react calmly to mistakes and make sure everyone has a chance to speak.</p>`,
      vocab: [["data", "dados"], ["effective", "eficaz"], ["the whole", "o todo"], ["sum", "soma"], ["to conduct", "conduzir, realizar"], ["characteristic", "característica"], ["personality", "personalidade"], ["to socialize", "socializar, conviver"], ["to predict", "prever"], ["to interact", "interagir"], ["contribution", "contribuição"], ["dynamic", "dinâmica"], ["by far", "de longe"], ["belief", "crença"], ["to punish", "punir"], ["embarrassed", "envergonhado"], ["to admit", "admitir"], ["dependability", "confiabilidade"], ["clarity", "clareza"], ["calmly", "com calma"]],
      task: {
        pt: `<p>Escreva um parágrafo de 80 a 120 palavras em inglês. Explique, com as suas palavras, o que é segurança psicológica e por que ela é importante. Termine com um exemplo da sua experiência: você já trabalhou ou estudou num grupo em que se sentia seguro (ou inseguro) para falar? Como isso afetou o resultado?</p><p>Dica: use conectores como <i>because, for example, however, as a result</i>.</p>`,
        en: `<p>Write a paragraph of 80 to 120 words in English. Explain, in your own words, what psychological safety is and why it matters. End with an example from your experience: have you ever worked or studied in a group where you felt safe (or unsafe) to speak? How did it affect the result?</p><p>Tip: use linking words such as <i>because, for example, however, as a result</i>.</p>` },
      ex: [
        [
          ["The project was named after Aristotle because of the idea that ___.", ["the whole can be greater than its parts", "data is always right", "philosophy is useful at work"], "O todo pode ser maior que a soma das partes.", "The whole can be greater than its parts."],
          ["The researchers expected success to depend on ___.", ["the combination of people", "psychological safety", "salaries"], "A combinação de pessoas.", "The combination of people."],
          ["The study found that ___ mattered most.", ["how members worked together", "who was on the team", "how old members were"], "Como os membros trabalhavam juntos.", "How members worked together."],
          ["Psychological safety means people are not afraid to ___.", ["admit mistakes or ask questions", "leave early", "earn more"], "Admitir erros ou fazer perguntas.", "Admit mistakes or ask questions."],
          ["The concept of psychological safety ___.", ["existed before Google's study", "was invented by Google", "appeared in 2015"], "Já existia antes.", "It existed before the study."]
        ],
        { title: "Workplace Vocabulary in Context",
          lines: [
            "Google likes to use [[1]] to make decisions.",
            "Researchers [[2]] more than 200 interviews.",
            "None of the factors could [[3]] success.",
            "Psychological safety was by [[4]] the most important dynamic.",
            "On safe teams, people are not [[5]] for mistakes.",
            "Managers should react [[6]] to mistakes."
          ],
          bank: ["data", "conducted", "predict", "far", "punished", "calmly", "guesses", "angrily", "rewarded"],
          answers: { 1: "data", 2: "conducted", 3: "predict", 4: "far", 5: "punished", 6: "calmly" },
          why: {
            1: ["Data — dados.", "Data."],
            2: ["Conduct an interview — realizar uma entrevista.", "Conduct interviews."],
            3: ["Predict — prever.", "Predict."],
            4: ["By far — de longe.", "By far."],
            5: ["Punished — punido.", "Punished."],
            6: ["Calmly — com calma.", "Calmly."]
          } },
        { lines: [
            "Google wanted to know what makes a team [[1]].",
            "The team studied 250 [[2]] of each group.",
            "The results were a big [[3]] for the researchers.",
            "Finishing quality work on time shows [[4]].",
            "Goals and roles need [[5]].",
            "Psychological safety became [[6]] popular after 2015."
          ],
          hint: { 1: "EFFECT", 2: "CHARACTER", 3: "SURPRISING", 4: "DEPEND", 5: "CLEAR", 6: "EXTREME" },
          answers: { 1: "effective", 2: "characteristics", 3: "surprise", 4: "dependability", 5: "clarity", 6: "extremely" },
          why: {
            1: ["Adjetivo — effective.", "Adjective — effective."],
            2: ["Substantivo plural — characteristics.", "Plural noun — characteristics."],
            3: ["Substantivo — surprise.", "Noun — surprise."],
            4: ["Depend → dependable → dependability.", "Depend → dependable → dependability."],
            5: ["Substantivo de clear — clarity.", "Noun from clear — clarity."],
            6: ["Advérbio — extremely.", "Adverb — extremely."]
          } },
        [
          ["The researchers' expectations suggest they believed success came from ___.", ["individual talent", "team habits", "luck"], "Talento individual.", "Individual talent."],
          ["A team where nobody admits mistakes probably ___.", ["learns more slowly", "is very safe", "never fails"], "Aprende mais devagar.", "It learns more slowly."],
          ["The text suggests that Google's main contribution was to ___.", ["make an existing idea popular", "invent a new theory", "end teamwork"], "Popularizar uma ideia existente.", "Make an existing idea popular."],
          ["The final advice shows that psychological safety depends a lot on ___.", ["the manager's behavior", "the office design", "salaries"], "O comportamento do gestor.", "The manager's behavior."]
        ]
      ]
    },
    B2: {
      text: `
<h2>It's not who, it's how</h2>
<p>When Google's People Analytics group set out in 2012 to discover what distinguishes effective teams, its researchers were confident they knew roughly what they would find. Google hires aggressively for talent, and the working assumption was that great teams were essentially collections of great individuals with the right blend of skills, personalities and backgrounds. Project Aristotle — named for the notion that the whole can exceed the sum of its parts — set out to identify that blend.</p>
<p>Over roughly two years the team examined more than 180 teams across engineering and sales, conducted over 200 interviews and tested more than 250 attributes, from seniority and team size to whether members socialized outside the office. The data stubbornly refused to cooperate. No combination of individual traits reliably predicted which teams would excel. What did make a difference were group norms: the unwritten rules governing how members interact, structure their work and perceive its value.</p>
<p>The findings, published in November 2015, identified five dynamics. Dependability, structure and clarity, meaning and impact each mattered, but psychological safety underpinned the rest. The term, coined by Harvard Business School professor Amy Edmondson in a 1999 study, describes a shared belief that the team is safe for interpersonal risk-taking — that a member who asks a naive question, admits an error or challenges a decision will not be humiliated or penalized. Google reported that people on teams with high psychological safety were less likely to leave, more likely to draw on colleagues' ideas and more often rated as effective by executives.</p>
<p>The study's popularity has occasionally led to misreadings. Psychological safety is not the same as comfort or lowered standards; teams can be safe and still demanding, and Edmondson has argued that the combination of high safety and high accountability is what produces learning. Nor is it achieved by declaration. It is built through repeated small behaviors — how a leader responds to bad news, whether quieter members are invited to speak, whether failure is treated as information rather than as grounds for blame.</p>`,
      vocab: [["to set out", "propor-se, começar"], ["to distinguish", "distinguir"], ["working assumption", "hipótese de trabalho"], ["blend", "combinação, mistura"], ["to exceed", "exceder"], ["attribute", "atributo"], ["seniority", "senioridade, tempo de casa"], ["stubbornly", "obstinadamente"], ["trait", "traço"], ["to excel", "destacar-se"], ["group norm", "norma do grupo"], ["unwritten rule", "regra não escrita"], ["to underpin", "sustentar, embasar"], ["to coin (a term)", "cunhar (um termo)"], ["interpersonal", "interpessoal"], ["naive", "ingênuo"], ["to penalize", "penalizar"], ["to draw on", "recorrer a, aproveitar"], ["accountability", "responsabilização"], ["grounds for blame", "motivo para culpar"]],
      task: {
        pt: `<p>Escreva de 150 a 200 palavras em inglês, em dois parágrafos.</p><ol><li>Explique, como num relatório para gestores, o que o Projeto Aristóteles descobriu e por que o resultado foi surpreendente.</li><li>Proponha três ações concretas que um líder pode tomar para aumentar a segurança psicológica sem baixar o nível de exigência.</li></ol>`,
        en: `<p>Write 150 to 200 words in English, in two paragraphs.</p><ol><li>Explain, as in a report for managers, what Project Aristotle found and why the result was surprising.</li><li>Propose three concrete actions a leader can take to increase psychological safety without lowering standards.</li></ol>` },
      ex: [
        [
          ["Google's initial assumption was that great teams were ___.", ["collections of great individuals", "teams with strong norms", "small teams"], "Coleções de grandes indivíduos.", "Collections of great individuals."],
          ["\"The data stubbornly refused to cooperate\" means that ___.", ["the expected patterns did not appear", "the data was lost", "employees refused interviews"], "Os padrões esperados não apareceram.", "The expected patterns did not appear."],
          ["Group norms are described as ___.", ["unwritten rules of interaction", "official company policies", "salary rules"], "Regras não escritas de interação.", "Unwritten rules of interaction."],
          ["According to the text, psychological safety ___ the other four dynamics.", ["supported", "replaced", "contradicted"], "Sustentava as outras quatro.", "It underpinned the other four."],
          ["The author warns that psychological safety is not ___.", ["the same as lowered standards", "important", "measurable"], "O mesmo que padrões mais baixos.", "The same as lowered standards."]
        ],
        { lines: [
            "Its researchers were confident they knew roughly what they [[1]] find.",
            "Great teams were thought to be collections [[2]] great individuals.",
            "The team tested attributes, from seniority [[3]] team size.",
            "No combination of traits reliably predicted which teams [[4]] excel.",
            "Psychological safety underpinned the [[5]].",
            "Members were less likely to leave and more likely to draw [[6]] colleagues' ideas.",
            "Teams can be safe and [[7]] demanding.",
            "Failure should be treated as information rather [[8]] as grounds for blame."
          ],
          answers: { 1: "would", 2: "of", 3: "to", 4: "would", 5: "rest", 6: "on", 7: "still", 8: "than" },
          why: {
            1: ["Futuro no passado — would.", "Future in the past — would."],
            2: ["Collections of.", "Collections of."],
            3: ["From X to Y.", "From X to Y."],
            4: ["Futuro no passado — would.", "Future in the past — would."],
            5: ["The rest — o resto.", "The rest."],
            6: ["Draw on — recorrer a.", "Draw on."],
            7: ["Still — ainda assim.", "Still."],
            8: ["Rather than.", "Rather than."]
          } },
        { lines: [
            "The study aimed to find what [[1]] effective teams.",
            "The researchers made a working [[2]] about talent.",
            "The data [[3]] refused to show a pattern.",
            "Edmondson studied [[4]] risk-taking.",
            "A member who admits an error should not be [[5]].",
            "High safety must be combined with high [[6]]."
          ],
          hint: { 1: "DISTINCT", 2: "ASSUME", 3: "STUBBORN", 4: "PERSON", 5: "HUMILIATION", 6: "ACCOUNTABLE" },
          answers: { 1: "distinguishes", 2: "assumption", 3: "stubbornly", 4: "interpersonal", 5: "humiliated", 6: "accountability" },
          why: {
            1: ["Verbo, 3ª pessoa — distinguishes.", "Verb, third person — distinguishes."],
            2: ["Substantivo de assume — assumption.", "Noun from assume — assumption."],
            3: ["Advérbio — stubbornly.", "Adverb — stubbornly."],
            4: ["Inter- + personal — interpersonal.", "Inter- + personal — interpersonal."],
            5: ["Particípio de humiliate — humiliated.", "Past participle — humiliated."],
            6: ["Substantivo — accountability.", "Noun — accountability."]
          } },
        { lines: [
            ["Google's researchers began the project in 2012.", "SET", "Google's researchers [[1]] in 2012 to study teams."],
            ["The whole can be greater than the sum of its parts.", "EXCEED", "The whole can [[2]] of its parts."],
            ["Psychological safety was the basis of the other dynamics.", "UNDERPINNED", "Psychological safety [[3]]."],
            ["Edmondson created the term in 1999.", "COINED", "The term [[4]] Edmondson in 1999."],
            ["Members were more likely to use their colleagues' ideas.", "DRAW", "Members were more likely to [[5]] ideas."]
          ],
          answers: {
            1: ["set out"],
            2: ["exceed the sum"],
            3: ["underpinned the rest", "underpinned the others", "underpinned the other dynamics"],
            4: ["was coined by"],
            5: ["draw on colleagues'", "draw on their colleagues'"]
          },
          why: {
            1: ["Set out — começar, propor-se.", "Set out."],
            2: ["Exceed — exceder.", "Exceed."],
            3: ["Underpin — sustentar.", "Underpin."],
            4: ["Passiva — was coined by.", "Passive — was coined by."],
            5: ["Draw on — recorrer a.", "Draw on."]
          } }
      ]
    },
    C1: {
      text: `
<h2>Project Aristotle and the limits of talent</h2>
<p>Organizations that pride themselves on hiring exceptional individuals tend to assume, often implicitly, that team performance is an aggregate of individual quality. Google's Project Aristotle, launched by its People Analytics function in 2012 and made public in November 2015, is instructive precisely because it set out to confirm that assumption and largely failed to do so. Its conclusions shifted attention from the composition of teams to the norms that govern them.</p>
<p>The methodology was characteristically data-intensive. Researchers studied more than 180 teams, drawn from engineering and sales and spanning high and low performers, conducted over 200 interviews and examined more than 250 variables, ranging from tenure and team size to members' educational backgrounds and the extent of their social ties outside work. The expectation was that some configuration of these inputs would predict effectiveness. None did with any consistency. What emerged instead was the importance of group norms — the tacit conventions that determine how members speak to one another, distribute work and interpret the significance of what they do.</p>
<p>Of the five dynamics the study identified — psychological safety, dependability, structure and clarity, meaning and impact — the first proved foundational. The construct, developed by Amy Edmondson of Harvard Business School in the late 1990s, denotes a shared belief that a team is safe for interpersonal risk-taking: that admitting ignorance, reporting an error or dissenting from a consensus will not invite ridicule or reprisal. Its relevance to performance is not mysterious. In complex, interdependent work, the information needed to avoid failure is often held by someone with an incentive to stay silent; a team that suppresses such information forfeits the very knowledge it most needs.</p>
<p>The study's influence has, however, been accompanied by a degree of dilution. Psychological safety is sometimes conflated with niceness or the avoidance of conflict, whereas Edmondson distinguishes it sharply from comfort: the most productive environments, she argues, combine high safety with high standards, so that candor is expected rather than merely tolerated. Nor can it be mandated. It is cultivated, or eroded, through accumulated micro-interactions — above all through how those with authority respond when someone brings them unwelcome news. Project Aristotle's enduring contribution, then, is less a formula than a reorientation: from asking whom to put on a team to asking what it is like to be on one.</p>`,
      vocab: [["to pride oneself on", "orgulhar-se de"], ["implicitly", "implicitamente"], ["aggregate", "agregado, soma"], ["composition", "composição"], ["data-intensive", "intensivo em dados"], ["tenure", "tempo de casa"], ["social ties", "laços sociais"], ["configuration", "configuração"], ["tacit convention", "convenção tácita"], ["foundational", "fundamental, de base"], ["construct", "construto"], ["to denote", "denotar"], ["to dissent", "discordar"], ["reprisal", "represália"], ["interdependent", "interdependente"], ["to forfeit", "abrir mão de, perder"], ["dilution", "diluição"], ["to conflate", "confundir, misturar"], ["candor", "franqueza"], ["to mandate", "impor por ordem"], ["reorientation", "reorientação"]],
      task: {
        pt: `<p>Escreva um ensaio curto, de 250 a 300 palavras, em inglês. Pergunta: empresas que contratam "os melhores talentos" podem ignorar a cultura da equipe? Até que ponto o Projeto Aristóteles muda a forma de contratar e de liderar?</p><p>Apresente os dois lados, use exemplos do texto, considere ao menos um contra-argumento e conclua com uma posição clara. Use registro formal.</p>`,
        en: `<p>Write a short essay of 250 to 300 words in English. Question: can companies that hire "the best talent" ignore team culture? To what extent does Project Aristotle change the way companies should hire and lead?</p><p>Present both sides, use examples from the text, address at least one counterargument and end with a clear position. Use a formal register.</p>` },
      about: "on whether hiring talent matters more than team culture",
      ex: [
        [
          ["The author finds the study instructive because it ___.", ["failed to confirm its own starting assumption", "proved talent is all that matters", "used very little data"], "Não confirmou a própria premissa.", "It failed to confirm its starting assumption."],
          ["The variables studied included ___.", ["tenure and social ties", "salaries only", "office locations only"], "Tempo de casa e laços sociais.", "Tenure and social ties."],
          ["\"Group norms\" are defined as ___.", ["tacit conventions governing behavior", "written company rules", "performance targets"], "Convenções tácitas.", "Tacit conventions."],
          ["The author explains psychological safety's importance by noting that ___.", ["key information is often held by people who stay silent", "managers know everything", "teams rarely make errors"], "Informações-chave ficam com quem se cala.", "Key information is held by people who stay silent."],
          ["According to Edmondson, productive environments combine ___.", ["high safety with high standards", "comfort with low pressure", "conflict with fear"], "Alta segurança com altos padrões.", "High safety with high standards."],
          ["The study's \"enduring contribution\" is described as ___.", ["a reorientation of the question", "a precise formula", "a hiring test"], "Uma reorientação da pergunta.", "A reorientation of the question."]
        ],
        { lines: [
            "Organizations pride themselves [[1]] hiring exceptional individuals.",
            "It set out to confirm that assumption and largely failed to do [[2]].",
            "Variables ranged [[3]] tenure to educational background.",
            "None did [[4]] any consistency.",
            "Of the five dynamics, the first proved [[5]].",
            "Dissenting will not invite ridicule [[6]] reprisal.",
            "Psychological safety is sometimes conflated [[7]] niceness.",
            "Candor is expected rather than merely [[8]]."
          ],
          answers: { 1: "on", 2: "so", 3: "from", 4: "with", 5: "foundational", 6: "or", 7: "with", 8: "tolerated" },
          why: {
            1: ["Pride oneself on.", "Pride oneself on."],
            2: ["Do so — fazê-lo.", "Do so."],
            3: ["Range from X to Y.", "Range from X to Y."],
            4: ["With consistency.", "With consistency."],
            5: ["Prove + adjetivo.", "Prove + adjective."],
            6: ["X or Y.", "X or Y."],
            7: ["Conflate X with Y.", "Conflate X with Y."],
            8: ["Expected rather than tolerated.", "Expected rather than tolerated."]
          } },
        { lines: [
            "Many firms assume, [[1]], that talent explains performance.",
            "The study's method was characteristically data-[[2]].",
            "The first dynamic proved [[3]] to the others.",
            "Complex work is often highly [[4]]: members need one another.",
            "The concept has suffered some [[5]].",
            "Safety is [[6]] through small interactions."
          ],
          hint: { 1: "IMPLICIT", 2: "INTENSE", 3: "FOUNDATION", 4: "DEPEND", 5: "DILUTE", 6: "CULTIVATE" },
          answers: { 1: "implicitly", 2: "intensive", 3: "foundational", 4: "interdependent", 5: "dilution", 6: "cultivated" },
          why: {
            1: ["Advérbio — implicitly.", "Adverb — implicitly."],
            2: ["Data-intensive — intensivo em dados.", "Data-intensive."],
            3: ["Adjetivo — foundational.", "Adjective — foundational."],
            4: ["Inter- + dependent — interdependent.", "Inter- + dependent."],
            5: ["Substantivo de dilute — dilution.", "Noun from dilute — dilution."],
            6: ["Particípio — cultivated.", "Past participle — cultivated."]
          } },
        { lines: [
            ["Google is proud of hiring exceptional individuals.", "PRIDES", "Google [[1]] hiring exceptional individuals."],
            ["The study tried to confirm the assumption but mostly could not.", "FAILED", "The study set out to confirm the assumption and [[2]] so."],
            ["People sometimes confuse psychological safety with niceness.", "CONFLATED", "Psychological safety is [[3]] niceness."],
            ["Nobody can impose psychological safety by order.", "MANDATED", "Psychological safety [[4]]."],
            ["The contribution is not so much a formula as a reorientation.", "LESS", "The contribution is [[5]] than a reorientation."]
          ],
          answers: {
            1: ["prides itself on"],
            2: ["largely failed to do", "mostly failed to do"],
            3: ["sometimes conflated with"],
            4: ["cannot be mandated"],
            5: ["less a formula"]
          },
          why: {
            1: ["Pride oneself on.", "Pride oneself on."],
            2: ["Fail to do so.", "Fail to do so."],
            3: ["Conflate X with Y (passiva).", "Conflate X with Y (passive)."],
            4: ["Passiva com modal — cannot be mandated.", "Modal passive — cannot be mandated."],
            5: ["Less X than Y.", "Less X than Y."]
          } }
      ]
    }
  }
};
