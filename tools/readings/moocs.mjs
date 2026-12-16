export default {
  set: "moocs", area: "educacao", icon: "🎓", order: 961, year: 2012,
  title: "The Year of the MOOC",
  sub: { pt: "Cursos on-line abertos e massivos: a promessa de 2012 e o que veio depois", en: "Massive open online courses: the promise of 2012 and what came next" },
  sum: { pt: "Em 2012, Coursera, edX e Udacity prometiam levar aulas das melhores universidades do mundo a qualquer pessoa, de graça. O jornal The New York Times chamou aquele ano de \"o ano do MOOC\". Milhões se inscreveram, mas poucos terminaram os cursos, e a maioria dos alunos já tinha diploma universitário. O texto explica a promessa, os números que a desafiaram e como os MOOCs mudaram de rumo.", en: "In 2012, Coursera, edX and Udacity promised to bring classes from the world's best universities to anyone, for free. The New York Times called that year \"the year of the MOOC\". Millions signed up, but few finished the courses, and most learners already had a university degree. The text explains the promise, the numbers that challenged it and how MOOCs changed direction." },
  tags: ["education", "educação", "MOOC", "online learning", "ensino a distância", "Coursera", "edX", "Udacity", "university", "universidade", "completion rates", "evasão", "edtech", "lifelong learning", "credentials"],
  pro: "teacher",
  about: "about MOOCs and online learning",
  vocabCheck: "Check my education vocabulary: tell me if any term would sound wrong or unusual to an English-speaking teacher or education researcher, and suggest the standard term.",
  styleCheck: "Comment on register and style: point out phrases that sound unnatural, too informal or translated from Portuguese, and suggest how an education publication would phrase them.",
  sources: [
    ["Times Higher Education — Online university courses for the masses fail to materialise (2019)", "https://www.timeshighereducation.com/news/online-university-courses-masses-fail-materialise"],
    ["Harvard Magazine — Will future online education become limited to professional degrees? (2019)", "https://www.harvardmagazine.com/2019/01/mooc"],
    ["Reich & Ruipérez-Valiente — The MOOC Pivot, Science (2019), post-print", "https://webs.um.es/jruiperez/papers/journals/2019_Science_MOOCPivot_postprint.pdf"],
    ["Harvard Gazette — Massive study on MOOCs", "https://news.harvard.edu/gazette/?p=168045"],
  ],
  levels: {
    A2: {
      text: `
<h2>Free classes for everyone?</h2>
<p>A MOOC is a "massive open online course": a free course on the internet that anyone can take. In 2012, three new websites — Coursera, edX and Udacity — started offering courses from famous universities like Stanford, Harvard and MIT. Anyone with an internet connection could watch the videos, do the exercises and take the tests.</p>
<p>People were very excited. Some courses had more than 100,000 students! Newspapers wrote that MOOCs would change education forever. The New York Times called 2012 "the year of the MOOC".</p>
<p>But after a few years, researchers looked at the numbers. Millions of people signed up, but very few finished the courses. Many people watched one or two videos and then stopped. Also, most students already had a university degree and lived in rich countries. The poorest people, who needed free education most, did not use MOOCs very much.</p>
<p>Today, MOOCs still exist, but they changed. Many now sell certificates and online degrees for professionals. They did not replace universities, but they are a good option for people who want to keep learning.</p>`,
      vocab: [["massive", "enorme, em massa"], ["online", "on-line"], ["course", "curso"], ["to take a course", "fazer um curso"], ["internet connection", "conexão à internet"], ["exercise", "exercício"], ["test", "prova"], ["excited", "animado, empolgado"], ["forever", "para sempre"], ["researcher", "pesquisador"], ["to sign up", "inscrever-se"], ["to finish", "terminar"], ["degree", "diploma"], ["certificate", "certificado"], ["professional", "profissional"], ["option", "opção"]],
      task: {
        pt: `<p>Escreva de 3 a 5 frases em inglês sobre o texto. Explique o que é um MOOC e qual foi o principal problema. Diga se você já fez (ou faria) um curso on-line e por quê.</p><p>Use o passado ou o presente perfeito: <i>I took, I have taken, I finished</i>.</p>`,
        en: `<p>Write 3 to 5 sentences in English about the text. Explain what a MOOC is and what the main problem was. Say if you have ever taken (or would take) an online course and why.</p><p>Use the past or the present perfect: <i>I took, I have taken, I finished</i>.</p>` },
      ex: [
        [
          ["A MOOC is ___.", ["a free online course", "a university building", "a type of exam"], "Um curso on-line gratuito.", "A free online course."],
          ["In 2012, Coursera, edX and Udacity offered courses from ___.", ["famous universities", "primary schools", "companies only"], "Universidades famosas.", "Famous universities."],
          ["Some courses had more than ___ students.", ["100,000", "1,000", "100"], "Mais de 100 mil.", "More than 100,000."],
          ["The main problem was that ___.", ["very few people finished the courses", "the courses were too expensive", "nobody signed up"], "Pouquíssimos terminavam os cursos.", "Very few people finished."],
          ["Most MOOC students ___.", ["already had a degree", "were children", "had no internet"], "Já tinham diploma.", "Already had a degree."]
        ],
        [
          ["To register for a course is to ___.", ["sign up", "finish", "stop"], "Sign up — inscrever-se.", "Sign up."],
          ["A document that shows you completed a course is a ___.", ["certificate", "video", "connection"], "Certificate — certificado.", "Certificate."],
          ["The qualification you get from a university is a ___.", ["degree", "test", "website"], "Degree — diploma.", "Degree."],
          ["Very happy and enthusiastic is ___.", ["excited", "massive", "poor"], "Excited — empolgado.", "Excited."],
          ["A person who studies something scientifically is a ___.", ["researcher", "student", "teacher"], "Researcher — pesquisador.", "Researcher."]
        ],
        { lines: [
            "Anyone with an internet [[1]] could take a MOOC.",
            "People were very [[2]] about MOOCs.",
            "Millions of people [[3]] up for courses.",
            "Very few people [[4]] the courses.",
            "Most students already had a university [[5]].",
            "Today, many MOOCs sell [[6]]."
          ],
          bank: ["connection", "excited", "signed", "finished", "degree", "certificates", "bored", "started", "houses"],
          answers: { 1: "connection", 2: "excited", 3: "signed", 4: "finished", 5: "degree", 6: "certificates" },
          why: {
            1: ["Internet connection — conexão.", "Internet connection."],
            2: ["Excited — empolgadas.", "Excited."],
            3: ["Sign up — inscrever-se.", "Sign up."],
            4: ["Finished — terminaram.", "Finished."],
            5: ["Degree — diploma.", "Degree."],
            6: ["Certificates — certificados.", "Certificates."]
          } },
        { id: "few-little", title: "Many, Much, Few, Little",
          ipt: "Escolha a forma certa: many/few (contáveis) ou much/little (incontáveis).",
          ien: "Choose the correct form: many/few (countable) or much/little (uncountable).",
          lines: [
            "[[1]] people signed up for MOOCs.",
            "Very [[2]] students finished the courses.",
            "Poor people did not use MOOCs very [[3]].",
            "Some students had very [[4]] free time.",
            "How [[5]] courses did you take last year?"
          ],
          opts: { 1: ["Many", "Much", "Little"], 2: ["few", "little", "much"], 3: ["much", "many", "few"], 4: ["little", "few", "many"], 5: ["many", "much", "little"] },
          answers: { 1: "Many", 2: "few", 3: "much", 4: "little", 5: "many" },
          why: {
            1: ["People — contável — many.", "People — countable — many."],
            2: ["Students — contável — few.", "Students — countable — few."],
            3: ["Not very much — expressão.", "Not very much — set phrase."],
            4: ["Time — incontável — little.", "Time — uncountable — little."],
            5: ["Courses — contável — many.", "Courses — countable — many."]
          } }
      ]
    },
    B1: {
      text: `
<h2>What happened to the MOOC revolution?</h2>
<p>In the autumn of 2011, a free online course on artificial intelligence taught by two Stanford professors attracted around 160,000 students from all over the world. The response was so enormous that it started a movement. In 2012, three major platforms appeared: Udacity and Coursera, started by Stanford professors, and edX, created by Harvard and MIT. They offered "massive open online courses", or MOOCs, from top universities to anyone with an internet connection, usually for free. The New York Times declared 2012 "the year of the MOOC".</p>
<p>The excitement was huge. Supporters said MOOCs would make elite education available to everyone, especially in poor countries, and some even predicted that many traditional universities would disappear. Millions of people registered for courses in subjects from computer science to philosophy.</p>
<p>The data soon told a more complicated story. Completion rates were very low: in many courses, fewer than one in ten registered students finished. A large study published in the journal Science in 2019 analyzed MOOCs offered by Harvard and MIT on edX between 2012 and 2018 — millions of registrations by more than five million learners. It found that low completion rates had not improved, that most learners never returned after their first year and that more than 80% came from countries with high levels of human development. Many already had university degrees. In other words, MOOCs were mainly helping people who were already educated.</p>
<p>The platforms adapted. Instead of focusing only on free courses, they began selling certificates, professional programs and complete online master's degrees, often in partnership with universities and companies. The researchers concluded that MOOCs would not transform higher education, but would not disappear either. Today they are an important tool for professionals who want to learn new skills, even if they did not become the revolution that was promised in 2012.</p>`,
      vocab: [["artificial intelligence", "inteligência artificial"], ["to attract", "atrair"], ["movement", "movimento"], ["platform", "plataforma"], ["to declare", "declarar"], ["supporter", "defensor"], ["elite education", "educação de elite"], ["to predict", "prever"], ["to register", "inscrever-se"], ["completion rate", "taxa de conclusão"], ["journal", "revista científica"], ["to analyze", "analisar"], ["human development", "desenvolvimento humano"], ["educated", "instruído"], ["to adapt", "adaptar-se"], ["professional program", "programa profissionalizante"], ["master's degree", "mestrado"], ["partnership", "parceria"], ["higher education", "ensino superior"], ["skill", "habilidade"]],
      task: {
        pt: `<p>Escreva um parágrafo de 80 a 120 palavras em inglês. Explique, com as suas palavras, o que se esperava dos MOOCs em 2012 e o que as pesquisas mostraram depois. Termine com a sua opinião: por que você acha que tão poucas pessoas terminam cursos on-line gratuitos?</p><p>Dica: use conectores como <i>however, in other words, because, as a result</i>.</p>`,
        en: `<p>Write a paragraph of 80 to 120 words in English. Explain, in your own words, what people expected from MOOCs in 2012 and what research showed later. End with your opinion: why do you think so few people finish free online courses?</p><p>Tip: use linking words such as <i>however, in other words, because, as a result</i>.</p>` },
      ex: [
        [
          ["The 2011 Stanford AI course attracted about ___.", ["160,000 students", "16,000 students", "1.6 million students"], "Cerca de 160 mil.", "About 160,000."],
          ["edX was created by ___.", ["Harvard and MIT", "Stanford professors", "The New York Times"], "Harvard e MIT.", "Harvard and MIT."],
          ["Some supporters predicted that ___.", ["traditional universities would disappear", "MOOCs would be expensive", "nobody would sign up"], "Universidades tradicionais desapareceriam.", "Traditional universities would disappear."],
          ["The 2019 study found that most MOOC learners came from ___.", ["countries with high human development", "the poorest countries", "only the United States"], "Países com alto desenvolvimento humano.", "Countries with high human development."],
          ["To adapt, the platforms began to ___.", ["sell certificates and degrees", "close", "stop using video"], "Vender certificados e diplomas.", "Sell certificates and degrees."]
        ],
        { title: "Education Vocabulary in Context",
          lines: [
            "The AI course [[1]] students from around the world.",
            "Supporters said MOOCs would offer [[2]] education to everyone.",
            "Completion [[3]] were very low.",
            "Many learners were already well [[4]].",
            "Platforms started to offer online [[5]] degrees.",
            "MOOCs did not transform higher [[6]]."
          ],
          bank: ["attracted", "elite", "rates", "educated", "master's", "education", "lost", "cheap", "prices"],
          answers: { 1: "attracted", 2: "elite", 3: "rates", 4: "educated", 5: "master's", 6: "education" },
          why: {
            1: ["Attracted — atraiu.", "Attracted."],
            2: ["Elite education — educação de elite.", "Elite education."],
            3: ["Completion rates — taxas de conclusão.", "Completion rates."],
            4: ["Well educated — instruídos.", "Well educated."],
            5: ["Master's degrees — mestrados.", "Master's degrees."],
            6: ["Higher education — ensino superior.", "Higher education."]
          } },
        { lines: [
            "The public's [[1]] about MOOCs was enormous.",
            "Very few students reached [[2]] of their courses.",
            "The study included millions of [[3]].",
            "The results were [[4]] for supporters.",
            "Platforms formed [[5]] with companies.",
            "MOOCs are useful for [[6]] development."
          ],
          hint: { 1: "EXCITE", 2: "COMPLETE", 3: "REGISTER", 4: "DISAPPOINT", 5: "PARTNER", 6: "PROFESSION" },
          answers: { 1: "excitement", 2: "completion", 3: "registrations", 4: "disappointing", 5: "partnerships", 6: "professional" },
          why: {
            1: ["Substantivo — excitement.", "Noun — excitement."],
            2: ["Substantivo — completion.", "Noun — completion."],
            3: ["Substantivo plural — registrations.", "Plural noun — registrations."],
            4: ["Adjetivo -ing — disappointing.", "-ing adjective — disappointing."],
            5: ["Substantivo plural — partnerships.", "Plural noun — partnerships."],
            6: ["Adjetivo — professional.", "Adjective — professional."]
          } },
        [
          ["The huge response to the 2011 course showed that ___.", ["there was strong interest in free online learning", "Stanford needed money", "AI was unpopular"], "Havia grande interesse por ensino on-line gratuito.", "There was strong interest in free online learning."],
          ["The fact that most learners already had degrees suggests that MOOCs ___.", ["did not reach the people who needed them most", "were too easy", "were only for children"], "Não alcançaram quem mais precisava.", "They did not reach those who needed them most."],
          ["Selling certificates suggests that people are more willing to pay for ___.", ["proof of learning", "free videos", "longer courses"], "Comprovação do aprendizado.", "Proof of learning."],
          ["The text's final view of MOOCs is ___.", ["useful but not revolutionary", "a complete failure", "a total revolution"], "Úteis, mas não revolucionários.", "Useful but not revolutionary."]
        ]
      ]
    },
    B2: {
      text: `
<h2>The MOOC promise, revisited</h2>
<p>Few educational trends have risen as fast, or been reassessed as thoroughly, as massive open online courses. The spark came in 2011, when a free Stanford course on artificial intelligence drew roughly 160,000 registrants. Within months, Udacity and Coursera had been founded by Stanford faculty, and Harvard and MIT had launched the non-profit edX. By the end of 2012 — dubbed "the year of the MOOC" by The New York Times — courses from elite universities were available to anyone with a connection, and commentators were predicting that a wave of disruption would sweep through higher education.</p>
<p>The promise rested on a seductive premise: if the best lectures could be recorded once and watched by millions, the cost of a world-class education would approach zero, and talented students in poor regions would finally gain access to it. Enrolment figures seemed to confirm the vision. Individual courses regularly attracted tens of thousands of learners.</p>
<p>The evidence that accumulated over the following years was sobering. Completion rates were stubbornly low, often in single digits. A 2019 analysis in Science by Justin Reich and José Ruipérez-Valiente, drawing on millions of registrations in Harvard and MIT courses on edX between 2012 and 2018, found that completion had not improved, that the vast majority of learners never returned after their first year and that more than 80% came from countries rated highly on the UN's Human Development Index. Rather than levelling the playing field, MOOCs disproportionately served people who were already well educated and well connected.</p>
<p>The industry responded by pivoting. Platforms increasingly charged for verified certificates, assembled sequences of courses into professional credentials and partnered with universities to deliver online master's degrees, particularly in fields such as computing and business. The researchers argued that MOOCs would neither transform higher education nor vanish, but would settle into a more conventional role. Their lasting contribution may be less the democratization once promised than the normalization of online study among working adults — a shift that proved invaluable when the pandemic forced universities online in 2020.</p>`,
      vocab: [["to reassess", "reavaliar"], ["thoroughly", "completamente"], ["spark", "faísca, estopim"], ["registrant", "inscrito"], ["faculty", "corpo docente"], ["to dub", "apelidar"], ["disruption", "disrupção"], ["to sweep through", "varrer, espalhar-se por"], ["seductive", "sedutor"], ["premise", "premissa"], ["enrolment", "matrícula"], ["sobering", "que faz refletir"], ["single digits", "um dígito (abaixo de 10%)"], ["to draw on", "basear-se em"], ["to level the playing field", "nivelar o jogo"], ["disproportionately", "desproporcionalmente"], ["to pivot", "mudar de rumo"], ["verified certificate", "certificado verificado"], ["credential", "credencial, qualificação"], ["to vanish", "desaparecer"], ["invaluable", "inestimável"]],
      task: {
        pt: `<p>Escreva de 150 a 200 palavras em inglês, em dois parágrafos.</p><ol><li>Compare, como num artigo de opinião, a promessa dos MOOCs em 2012 com os resultados que as pesquisas mostraram.</li><li>Proponha duas mudanças que poderiam fazer os cursos on-line gratuitos chegarem a quem mais precisa deles.</li></ol>`,
        en: `<p>Write 150 to 200 words in English, in two paragraphs.</p><ol><li>Compare, as in an opinion article, the promise of MOOCs in 2012 with the results research later showed.</li><li>Propose two changes that could help free online courses reach the people who need them most.</li></ol>` },
      ex: [
        [
          ["The MOOC boom was sparked by ___.", ["a free Stanford AI course", "a government programme", "the pandemic"], "Um curso gratuito de IA de Stanford.", "A free Stanford AI course."],
          ["The MOOC promise rested on the idea that ___.", ["recorded lectures could make elite education almost free", "universities would raise fees", "teachers were unnecessary"], "Aulas gravadas tornariam a educação de elite quase gratuita.", "Recorded lectures could make elite education almost free."],
          ["The 2019 study found that completion rates ___.", ["had not improved", "had doubled", "were above 80%"], "Não tinham melhorado.", "Had not improved."],
          ["\"Rather than levelling the playing field\" means that MOOCs ___.", ["did not reduce inequality", "made education equal", "were only for athletes"], "Não reduziram a desigualdade.", "They did not reduce inequality."],
          ["The author suggests MOOCs' lasting contribution may be ___.", ["normalizing online study among adults", "replacing universities", "ending tuition fees"], "Normalizar o estudo on-line entre adultos.", "Normalizing online study among adults."]
        ],
        { lines: [
            "Few trends have risen [[1]] fast as MOOCs.",
            "Udacity and Coursera had been founded [[2]] Stanford faculty.",
            "2012 was dubbed \"the year of the MOOC\" [[3]] The New York Times.",
            "The cost of education would approach [[4]].",
            "Completion rates were often [[5]] single digits.",
            "Most learners never returned [[6]] their first year.",
            "MOOCs would neither transform higher education [[7]] vanish.",
            "The shift proved invaluable when the pandemic forced universities [[8]]."
          ],
          answers: { 1: "as", 2: "by", 3: "by", 4: "zero", 5: "in", 6: "after", 7: "nor", 8: "online" },
          why: {
            1: ["As ... as.", "As ... as."],
            2: ["Passiva — by.", "Passive — by."],
            3: ["Passiva — by.", "Passive — by."],
            4: ["Approach zero — aproximar-se de zero.", "Approach zero."],
            5: ["In single digits.", "In single digits."],
            6: ["After.", "After."],
            7: ["Neither ... nor.", "Neither ... nor."],
            8: ["Forced online.", "Forced online."]
          } },
        { lines: [
            "MOOCs have been [[1]] by researchers.",
            "The promise of free elite education was [[2]].",
            "The findings were [[3]] for MOOC supporters.",
            "MOOCs served educated people [[4]].",
            "Platforms began selling [[5]] certificates.",
            "Online study became [[6]] for working adults."
          ],
          hint: { 1: "ASSESS", 2: "SEDUCE", 3: "SOBER", 4: "PROPORTION", 5: "VERIFY", 6: "NORMALIZE" },
          answers: { 1: "reassessed", 2: "seductive", 3: "sobering", 4: "disproportionately", 5: "verified", 6: "normal" },
          why: {
            1: ["Re- + assessed — reassessed.", "Re- + assessed."],
            2: ["Adjetivo — seductive.", "Adjective — seductive."],
            3: ["Adjetivo -ing — sobering.", "-ing adjective — sobering."],
            4: ["Dis- + proportionately.", "Dis- + proportionately."],
            5: ["Particípio — verified.", "Past participle — verified."],
            6: ["Adjetivo — normal.", "Adjective — normal."]
          } },
        { lines: [
            ["The New York Times called 2012 \"the year of the MOOC\".", "DUBBED", "2012 [[1]] the year of the MOOC by The New York Times."],
            ["The analysis was based on millions of registrations.", "DRAWING", "The analysis, [[2]] millions of registrations, was published in 2019."],
            ["MOOCs did not reduce inequality in education.", "LEVEL", "MOOCs did not [[3]] field in education."],
            ["Platforms started charging for verified certificates.", "INCREASINGLY", "Platforms [[4]] for verified certificates."],
            ["MOOCs will not transform higher education, and they will not vanish.", "NEITHER", "MOOCs will [[5]] higher education nor vanish."]
          ],
          answers: {
            1: ["was dubbed"],
            2: ["drawing on"],
            3: ["level the playing"],
            4: ["increasingly charged"],
            5: ["neither transform"]
          },
          why: {
            1: ["Passiva — was dubbed.", "Passive — was dubbed."],
            2: ["Draw on — basear-se em.", "Draw on."],
            3: ["Level the playing field.", "Level the playing field."],
            4: ["Advérbio + verbo.", "Adverb + verb."],
            5: ["Neither ... nor.", "Neither ... nor."]
          } }
      ]
    },
    C1: {
      text: `
<h2>MOOCs and the limits of technological optimism</h2>
<p>The history of massive open online courses illustrates a recurring pattern in educational technology: an innovation is greeted as a revolution, its early metrics are read as confirmation, and only later does rigorous evidence reveal a more modest reality. The catalyst was a free Stanford course on artificial intelligence in 2011, which attracted some 160,000 registrants. Within a year, Udacity and Coursera had emerged from Stanford, Harvard and MIT had founded edX, and The New York Times had proclaimed 2012 "the year of the MOOC". Commentators confidently forecast that residential universities would be disrupted much as newspapers had been.</p>
<p>The underlying thesis was economically elegant. Instruction, it was argued, is a good with near-zero marginal cost once recorded; distributing the lectures of elite institutions globally would therefore decouple educational quality from geography and wealth. Enrolment statistics in the tens of thousands per course appeared to vindicate the argument, and early discussion focused almost exclusively on reach.</p>
<p>Subsequent research shifted attention from enrolment to outcomes, with deflating results. In a widely cited 2019 analysis in Science, Justin Reich and José Ruipérez-Valiente examined data from millions of registrations in Harvard and MIT courses on edX between 2012 and 2018. They found that low completion rates had not improved over six years, that the vast majority of learners did not return after their first year, and that over 80% of participants came from countries rated high or very high on the Human Development Index. The populations the movement had promised to reach — first-generation and disadvantaged learners — were precisely those least able to benefit from a format that presupposes self-discipline, reliable connectivity and prior academic preparation. Far from levelling the field, open access risked widening existing gaps.</p>
<p>The sector's response was a pivot towards revenue: verified certificates, stackable professional credentials and online master's degrees delivered in partnership with universities. Reich and Ruipérez-Valiente concluded that MOOCs would neither transform higher education nor disappear, but would converge on an older business model of outsourced professional education. This is not a story of simple failure. The infrastructure and habits that MOOCs created proved valuable when the pandemic abruptly pushed teaching online in 2020. The more enduring lesson, however, concerns method: claims about educational transformation should be judged not by how many people a technology reaches, but by who learns, how much and at what cost.</p>`,
      vocab: [["to greet", "receber, saudar"], ["metric", "métrica"], ["catalyst", "catalisador"], ["to proclaim", "proclamar"], ["to forecast", "prever"], ["residential university", "universidade presencial"], ["marginal cost", "custo marginal"], ["to decouple", "desvincular"], ["to vindicate", "dar razão a"], ["deflating", "desanimador"], ["first-generation learner", "aluno de primeira geração (na universidade)"], ["disadvantaged", "desfavorecido"], ["to presuppose", "pressupor"], ["self-discipline", "autodisciplina"], ["connectivity", "conectividade"], ["prior", "prévio"], ["stackable credential", "certificação cumulativa"], ["to converge on", "convergir para"], ["outsourced", "terceirizado"], ["abruptly", "abruptamente"], ["enduring", "duradouro"]],
      task: {
        pt: `<p>Escreva um ensaio curto, de 250 a 300 palavras, em inglês. Pergunta: a tecnologia pode democratizar a educação, ou ela tende a beneficiar principalmente quem já tem vantagens? Use os MOOCs como exemplo principal.</p><p>Apresente os dois lados, use exemplos do texto, considere ao menos um contra-argumento e conclua com uma posição clara. Use registro formal.</p>`,
        en: `<p>Write a short essay of 250 to 300 words in English. Question: can technology democratize education, or does it tend to benefit mainly those who already have advantages? Use MOOCs as your main example.</p><p>Present both sides, use examples from the text, address at least one counterargument and end with a clear position. Use a formal register.</p>` },
      about: "on whether technology can democratize education",
      ex: [
        [
          ["The author describes a recurring pattern in which innovations are ___.", ["first hailed as revolutions, then found more modest", "immediately rejected", "never studied"], "Primeiro aclamadas, depois vistas como modestas.", "First hailed, then found modest."],
          ["The MOOC thesis held that instruction has ___.", ["near-zero marginal cost once recorded", "very high fixed costs", "no value online"], "Custo marginal quase zero depois de gravada.", "Near-zero marginal cost once recorded."],
          ["Research shifted attention from enrolment to ___.", ["outcomes", "marketing", "video quality"], "Resultados.", "Outcomes."],
          ["The format worked poorly for disadvantaged learners because it presupposes ___.", ["self-discipline, connectivity and preparation", "high fees", "physical attendance"], "Autodisciplina, conectividade e preparo.", "Self-discipline, connectivity and preparation."],
          ["The researchers expected MOOCs to converge on ___.", ["outsourced professional education", "free primary schooling", "replacing universities"], "Educação profissional terceirizada.", "Outsourced professional education."],
          ["The author's methodological lesson is to judge technologies by ___.", ["who learns, how much and at what cost", "how many people they reach", "how famous they become"], "Quem aprende, quanto e a que custo.", "Who learns, how much and at what cost."]
        ],
        { lines: [
            "Early metrics are read [[1]] confirmation.",
            "Udacity and Coursera emerged [[2]] Stanford.",
            "Universities would be disrupted much [[3]] newspapers had been.",
            "Distributing lectures would decouple quality [[4]] geography.",
            "Research shifted attention from enrolment [[5]] outcomes.",
            "Over 80% came from countries rated high [[6]] the index.",
            "Far [[7]] levelling the field, open access risked widening gaps.",
            "Claims should be judged not by reach but [[8]] who learns."
          ],
          answers: { 1: "as", 2: "from", 3: "as", 4: "from", 5: "to", 6: "on", 7: "from", 8: "by" },
          why: {
            1: ["Read as.", "Read as."],
            2: ["Emerge from.", "Emerge from."],
            3: ["Much as — assim como.", "Much as."],
            4: ["Decouple X from Y.", "Decouple X from Y."],
            5: ["From X to Y.", "From X to Y."],
            6: ["Rated on.", "Rated on."],
            7: ["Far from + -ing.", "Far from + -ing."],
            8: ["Not by X but by Y.", "Not by X but by Y."]
          } },
        { lines: [
            "MOOCs were met with great technological [[1]].",
            "Early statistics seemed to [[2]] the argument.",
            "The results of later research were [[3]].",
            "The format presupposes strong [[4]].",
            "Learners need reliable [[5]].",
            "Platforms offered [[6]] professional credentials."
          ],
          hint: { 1: "OPTIMIST", 2: "VINDICATION", 3: "DEFLATE", 4: "DISCIPLINE", 5: "CONNECT", 6: "STACK" },
          answers: { 1: "optimism", 2: "vindicate", 3: "deflating", 4: "self-discipline", 5: "connectivity", 6: "stackable" },
          why: {
            1: ["Substantivo — optimism.", "Noun — optimism."],
            2: ["Verbo — vindicate.", "Verb — vindicate."],
            3: ["Adjetivo -ing — deflating.", "-ing adjective — deflating."],
            4: ["Self- + discipline.", "Self- + discipline."],
            5: ["Substantivo — connectivity.", "Noun — connectivity."],
            6: ["Stack + -able — stackable.", "Stack + -able."]
          } },
        { lines: [
            ["Universities would be disrupted in the same way as newspapers.", "MUCH", "Universities would be disrupted [[1]] had been."],
            ["Distributing lectures would separate quality from geography.", "DECOUPLE", "Distributing lectures would [[2]] geography."],
            ["Instead of levelling the field, open access risked widening gaps.", "FAR", "[[3]] the field, open access risked widening gaps."],
            ["MOOCs would end up adopting an older business model.", "CONVERGE", "MOOCs would [[4]] older business model."],
            ["Technologies should be judged by who learns, not by how many they reach.", "JUDGED", "Technologies [[5]] by who learns, not by reach."]
          ],
          answers: {
            1: ["much as newspapers"],
            2: ["decouple quality from"],
            3: ["Far from levelling"],
            4: ["converge on an"],
            5: ["should be judged"]
          },
          why: {
            1: ["Much as — assim como.", "Much as."],
            2: ["Decouple X from Y.", "Decouple X from Y."],
            3: ["Far from + -ing.", "Far from + -ing."],
            4: ["Converge on.", "Converge on."],
            5: ["Passiva com modal.", "Modal passive."]
          } }
      ]
    }
  }
};
