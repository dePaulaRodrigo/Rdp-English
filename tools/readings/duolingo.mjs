export default {
  set: "duolingo", area: "educacao", icon: "🦉", order: 951, year: 2012,
  title: "The Owl That Wants You Back",
  sub: { pt: "Duolingo: aprender idiomas como um jogo (lançado em 2012)", en: "Duolingo: learning languages like a game (launched in 2012)" },
  sum: { pt: "Criado por um professor guatemalteco e seu aluno nos Estados Unidos, o Duolingo foi lançado ao público em 2012 com uma promessa: ensinar idiomas de graça. Com lições curtas, pontos, ligas e as famosas \"sequências\" de dias seguidos, virou o aplicativo de educação mais baixado do mundo. O texto explica como a gamificação mantém milhões de pessoas estudando todos os dias e o que ela pode e não pode fazer pelo aprendizado.", en: "Created by a Guatemalan professor and his student in the United States, Duolingo was released to the public in 2012 with a promise: to teach languages for free. With short lessons, points, leagues and its famous \"streaks\" of consecutive days, it became the most downloaded education app in the world. The text explains how gamification keeps millions of people studying every day and what it can and cannot do for learning." },
  tags: ["education", "educação", "Duolingo", "language learning", "aprendizado de idiomas", "gamification", "gamificação", "app", "aplicativo", "edtech", "motivation", "motivação", "habits", "hábitos", "freemium"],
  pro: "teacher",
  about: "about Duolingo and gamification",
  vocabCheck: "Check my education and technology vocabulary: tell me if any term would sound wrong or unusual to an English-speaking teacher or edtech professional, and suggest the standard term.",
  styleCheck: "Comment on register and style: point out phrases that sound unnatural, too informal or translated from Portuguese, and suggest how an education publication would phrase them.",
  sources: [
    ["Fast Company — Duolingo: Most Innovative Companies 2025", "https://www.fastcompany.com/91271109/duolingo-most-innovative-companies-2025"],
    ["Stanford Graduate School of Business — Duolingo's Luis von Ahn on his vision for AI and educating the world (2025)", "https://gsb.stanford.edu/insights/duolingos-luis-von-ahn-his-vision-ai-educating-world"],
    ["Inc. — Duolingo is valued at $4 billion. Here's how it became an overnight success, according to its CEO (2021)", "https://www.inc.com/kevin-j-ryan/duolingo-ceo-luis-von-ahn-app-fast-success-neurips.html"],
    ["Duolingo Investor Relations — Company strategy overview", "https://duolingo.gcs-web.com/company-strategy-overview-0"],
  ],
  levels: {
    A2: {
      text: `
<h2>Learning with a green owl</h2>
<p>Luis von Ahn grew up in Guatemala. He saw that many people wanted to learn English to get better jobs, but English courses were very expensive. Later, he became a professor at Carnegie Mellon University in the United States. With his student Severin Hacker, he decided to create a free way to learn languages.</p>
<p>Their app, Duolingo, opened to everyone in June 2012. The lessons are short — just a few minutes — and they feel like a game. You win points when you answer correctly, you lose "hearts" when you make mistakes, and you compete with other users in weekly leagues. The app's mascot is a green owl called Duo.</p>
<p>The most famous feature is the "streak": the number of days in a row you practice. People don't want to lose their streak, so they open the app every day. Some users have streaks of many years!</p>
<p>Duolingo is free, but people can pay for extra features without ads. In 2025, almost 50 million people used it every day. Teachers say it is a good way to practice, but you also need to speak with real people to learn a language well.</p>`,
      vocab: [["to grow up", "crescer"], ["better job", "emprego melhor"], ["expensive", "caro"], ["professor", "professor universitário"], ["free", "grátis"], ["to open to everyone", "abrir para todos"], ["to win", "ganhar"], ["point", "ponto"], ["to lose", "perder"], ["mistake", "erro"], ["to compete", "competir"], ["weekly", "semanal"], ["mascot", "mascote"], ["owl", "coruja"], ["in a row", "seguidos"], ["ad", "anúncio"]],
      task: {
        pt: `<p>Escreva de 3 a 5 frases em inglês sobre o texto. Explique por que o Duolingo foi criado e como ele parece um jogo. Diga se você usa (ou usaria) o aplicativo e por quê.</p><p>Use o presente simples: <i>I use, I practice, it helps</i>.</p>`,
        en: `<p>Write 3 to 5 sentences in English about the text. Explain why Duolingo was created and how it feels like a game. Say if you use (or would use) the app and why.</p><p>Use the present simple: <i>I use, I practice, it helps</i>.</p>` },
      ex: [
        [
          ["Luis von Ahn saw that English courses in Guatemala were ___.", ["very expensive", "free", "only online"], "Muito caros.", "Very expensive."],
          ["Duolingo opened to everyone in ___.", ["June 2012", "June 2002", "June 2022"], "Junho de 2012.", "June 2012."],
          ["When you make mistakes in Duolingo, you lose ___.", ["hearts", "money", "friends"], "Corações.", "Hearts."],
          ["A \"streak\" is ___.", ["the number of days in a row you practice", "a type of lesson", "a weekly league"], "O número de dias seguidos de prática.", "The number of days in a row you practice."],
          ["Teachers say that to learn a language well you also need to ___.", ["speak with real people", "play more games", "use more apps"], "Falar com pessoas reais.", "Speak with real people."]
        ],
        [
          ["A bird that is active at night is an ___.", ["owl", "app", "ad"], "Owl — coruja.", "Owl."],
          ["Something that costs nothing is ___.", ["free", "expensive", "weekly"], "Free — grátis.", "Free."],
          ["One after another, without stopping, is in a ___.", ["row", "point", "league"], "In a row — seguidos.", "In a row."],
          ["An animal or character that represents a brand is a ___.", ["mascot", "professor", "mistake"], "Mascot — mascote.", "Mascot."],
          ["Every week is ___.", ["weekly", "daily", "yearly"], "Weekly — semanal.", "Weekly."]
        ],
        { lines: [
            "English courses in Guatemala were very [[1]].",
            "Duolingo's lessons are short and feel like a [[2]].",
            "You [[3]] points for correct answers.",
            "Users [[4]] in weekly leagues.",
            "The app's mascot is a green [[5]].",
            "People don't want to lose their [[6]]."
          ],
          bank: ["expensive", "game", "win", "compete", "owl", "streak", "cheap", "book", "lose"],
          answers: { 1: "expensive", 2: "game", 3: "win", 4: "compete", 5: "owl", 6: "streak" },
          why: {
            1: ["Expensive — caro.", "Expensive."],
            2: ["Game — jogo.", "Game."],
            3: ["Win points — ganhar pontos.", "Win points."],
            4: ["Compete — competir.", "Compete."],
            5: ["Owl — coruja.", "Owl."],
            6: ["Streak — sequência.", "Streak."]
          } },
        { id: "adverbs-frequency", title: "Always, Usually, Sometimes, Never",
          ipt: "Escolha o advérbio de frequência que faz sentido: always, usually, sometimes ou never.",
          ien: "Choose the adverb of frequency that makes sense: always, usually, sometimes or never.",
          lines: [
            "People with a long streak [[1]] practice every day.",
            "Duolingo lessons [[2]] take more than an hour.",
            "I [[3]] make mistakes, but not often.",
            "The owl [[4]] sends a reminder in the evening.",
            "A free app [[5]] costs money to download."
          ],
          opts: { 1: ["always", "never", "rarely"], 2: ["never", "always", "usually"], 3: ["sometimes", "always", "never"], 4: ["usually", "never", "rarely"], 5: ["never", "always", "usually"] },
          answers: { 1: "always", 2: "never", 3: "sometimes", 4: "usually", 5: "never" },
          why: {
            1: ["Todos os dias — always.", "Every day — always."],
            2: ["As lições são curtas — never.", "Lessons are short — never."],
            3: ["Às vezes, mas não com frequência — sometimes.", "Not often — sometimes."],
            4: ["Normalmente — usually.", "Normally — usually."],
            5: ["Grátis — never.", "Free — never."]
          } }
      ]
    },
    B1: {
      text: `
<h2>How Duolingo made studying addictive</h2>
<p>Luis von Ahn, a computer scientist from Guatemala, had already sold two inventions to Google, including the reCAPTCHA system, when he started his next project. He remembered how expensive it had been for people in his home country to learn English, and he wanted to offer high-quality language education for free. Together with his graduate student Severin Hacker, he founded Duolingo in Pittsburgh in 2011. After a test period with hundreds of thousands of users, the app was released to the public in June 2012.</p>
<p>Duolingo's big idea was to make learning feel like a game. Lessons take only a few minutes and give immediate feedback. Learners earn points, unlock new levels, compete in weekly leagues and receive rewards. The most powerful tool is the "streak", which counts how many days in a row a person has practiced. Breaking a streak feels like a loss, so many people open the app every day just to keep it alive. The company's mascot, a green owl named Duo, sends reminders that have become famous — and the subject of many internet jokes.</p>
<p>The business model is "freemium": most people use Duolingo for free and see advertisements, while a smaller group pays for a subscription with extra features. The company went public in July 2021, and in 2025 it reported almost 47 million daily active users and more than 130 million monthly users. It also offers an English proficiency test accepted by many universities.</p>
<p>Not everyone is convinced. Some teachers say the app is excellent for building vocabulary and habits but weaker for developing real conversation skills. Others worry that the game elements can become more important than the learning itself, with users chasing points instead of progress. Von Ahn agrees that motivation is the main challenge in education: in his view, the hardest part of learning a language is not difficulty but persistence, and that is the problem Duolingo was designed to solve.</p>`,
      vocab: [["computer scientist", "cientista da computação"], ["invention", "invenção"], ["graduate student", "aluno de pós-graduação"], ["test period", "período de testes"], ["to release", "lançar"], ["immediate feedback", "retorno imediato"], ["to unlock", "desbloquear"], ["reward", "recompensa"], ["to break a streak", "quebrar uma sequência"], ["to keep alive", "manter viva"], ["reminder", "lembrete"], ["subscription", "assinatura"], ["to go public", "abrir capital"], ["daily active user", "usuário ativo diário"], ["proficiency test", "teste de proficiência"], ["convinced", "convencido"], ["habit", "hábito"], ["to chase", "perseguir, correr atrás de"], ["motivation", "motivação"], ["persistence", "persistência"]],
      task: {
        pt: `<p>Escreva um parágrafo de 80 a 120 palavras em inglês. Explique, com as suas palavras, como o Duolingo usa elementos de jogos para motivar os alunos. Termine com a sua opinião: um aplicativo pode substituir um professor? Por quê?</p><p>Dica: use conectores como <i>because, however, for example, on the other hand</i>.</p>`,
        en: `<p>Write a paragraph of 80 to 120 words in English. Explain, in your own words, how Duolingo uses game elements to motivate learners. End with your opinion: can an app replace a teacher? Why?</p><p>Tip: use linking words such as <i>because, however, for example, on the other hand</i>.</p>` },
      ex: [
        [
          ["Before Duolingo, von Ahn had ___.", ["sold two inventions to Google", "worked as an English teacher", "founded a university"], "Vendido duas invenções ao Google.", "Sold two inventions to Google."],
          ["Von Ahn wanted to create Duolingo because ___.", ["learning English was expensive in his country", "he needed money", "Google asked him"], "Aprender inglês era caro no seu país.", "Learning English was expensive in his country."],
          ["The streak works because ___.", ["breaking it feels like a loss", "it gives free money", "it is required by schools"], "Quebrá-la parece uma perda.", "Breaking it feels like a loss."],
          ["In a freemium model, ___.", ["most users pay nothing", "all users pay", "only teachers pay"], "A maioria não paga nada.", "Most users pay nothing."],
          ["Von Ahn believes the hardest part of learning a language is ___.", ["persistence", "grammar", "pronunciation"], "Persistência.", "Persistence."]
        ],
        { title: "Education and Tech Vocabulary in Context",
          lines: [
            "Lessons give [[1]] feedback.",
            "Learners [[2]] new levels as they progress.",
            "Duo sends famous [[3]] to users.",
            "Some users pay for a [[4]] with extra features.",
            "The app is good for building vocabulary and [[5]].",
            "Some users [[6]] points instead of progress."
          ],
          bank: ["immediate", "unlock", "reminders", "subscription", "habits", "chase", "late", "close", "salaries"],
          answers: { 1: "immediate", 2: "unlock", 3: "reminders", 4: "subscription", 5: "habits", 6: "chase" },
          why: {
            1: ["Immediate feedback — retorno imediato.", "Immediate feedback."],
            2: ["Unlock — desbloquear.", "Unlock."],
            3: ["Reminders — lembretes.", "Reminders."],
            4: ["Subscription — assinatura.", "Subscription."],
            5: ["Habits — hábitos.", "Habits."],
            6: ["Chase — perseguir.", "Chase."]
          } },
        { lines: [
            "Duolingo offers language education [[1]] of charge.",
            "Many users find the app very [[2]].",
            "Breaking a streak feels like a big [[3]].",
            "The company has millions of paying [[4]].",
            "The app offers an English [[5]] test.",
            "The main challenge is keeping learners [[6]]."
          ],
          hint: { 1: "FREEDOM", 2: "ADDICT", 3: "LOSE", 4: "SUBSCRIBE", 5: "PROFICIENT", 6: "MOTIVATION" },
          answers: { 1: "free", 2: "addictive", 3: "loss", 4: "subscribers", 5: "proficiency", 6: "motivated" },
          why: {
            1: ["Free of charge — gratuitamente.", "Free of charge."],
            2: ["Adjetivo — addictive.", "Adjective — addictive."],
            3: ["Substantivo — loss.", "Noun — loss."],
            4: ["Pessoas — subscribers.", "People — subscribers."],
            5: ["Substantivo — proficiency.", "Noun — proficiency."],
            6: ["Particípio — motivated.", "Past participle — motivated."]
          } },
        [
          ["Von Ahn's experience in Guatemala suggests that Duolingo's mission was partly ___.", ["social", "military", "political"], "Social.", "Social."],
          ["The internet jokes about Duo's reminders show that ___.", ["the reminders are very well known", "nobody uses the app", "the owl is unpopular"], "Os lembretes são muito conhecidos.", "The reminders are very well known."],
          ["The teachers' criticism suggests the app is weaker at ___.", ["developing real conversation", "teaching vocabulary", "building habits"], "Desenvolver conversação real.", "Developing real conversation."],
          ["According to von Ahn, Duolingo mainly tries to solve the problem of ___.", ["people giving up", "expensive books", "bad teachers"], "Pessoas desistirem.", "People giving up."]
        ]
      ]
    },
    B2: {
      text: `
<h2>Gamifying the hardest part of learning</h2>
<p>Ask language teachers why most adults fail to learn a new language and few will blame a lack of intelligence. The more common culprit is attrition: learners start with enthusiasm and quietly give up within weeks. Duolingo, released to the public in June 2012 by Carnegie Mellon professor Luis von Ahn and his graduate student Severin Hacker, was built around that insight. Von Ahn, who grew up in Guatemala and had seen how costly English classes were there, wanted to make language education free — but he also recognized that free content is worthless if nobody sticks with it.</p>
<p>The company's answer was to borrow heavily from game design. Lessons are short enough to fit into a bus ride; feedback is immediate; progress is visualized through points, levels and leagues in which users are ranked against strangers each week. The signature mechanic is the streak, a running count of consecutive days of practice that exploits our aversion to losing something we have accumulated. Push notifications from Duo, the app's insistent green owl, have become a meme in their own right. Behind the playful surface, Duolingo runs constant experiments on its vast user base, testing which tweaks keep people coming back.</p>
<p>The strategy has been commercially successful. Duolingo's original plan — financing free lessons by having learners translate real web content — was abandoned in favour of a freemium model in which a minority of users pay for an ad-free subscription. The company listed on the Nasdaq in 2021 and by 2025 reported more than 130 million monthly active users and almost 47 million daily ones. It has also launched an English proficiency test accepted by thousands of institutions and expanded into maths and music.</p>
<p>Whether this engagement translates into proficiency is a more contested question. Studies have found measurable gains in reading and vocabulary, but critics argue that the app does little to develop spontaneous speaking, and that gamification can shift users' attention from learning to maintaining streaks and climbing leaderboards. Duolingo itself has increasingly presented the app as one tool among several. Its achievement may be less that it has solved language learning than that it has made daily practice a habit for tens of millions of people who would otherwise have stopped.</p>`,
      vocab: [["culprit", "culpado"], ["attrition", "desgaste, evasão"], ["insight", "percepção"], ["to stick with", "persistir em"], ["to borrow from", "tomar emprestado de"], ["to visualize", "visualizar"], ["signature mechanic", "mecânica característica"], ["running count", "contagem contínua"], ["consecutive", "consecutivo"], ["aversion", "aversão"], ["push notification", "notificação push"], ["insistent", "insistente"], ["meme", "meme"], ["in their own right", "por si só"], ["tweak", "ajuste"], ["in favour of", "em favor de"], ["to list (on a stock exchange)", "abrir capital (na bolsa)"], ["engagement", "engajamento"], ["contested", "controverso"], ["leaderboard", "ranking (de jogadores)"]],
      task: {
        pt: `<p>Escreva de 150 a 200 palavras em inglês, em dois parágrafos.</p><ol><li>Explique, como num artigo para professores, como o Duolingo usa a gamificação para combater a desistência.</li><li>Dê a sua avaliação: como um professor de idiomas pode usar o Duolingo a seu favor, e quais são os limites do aplicativo?</li></ol>`,
        en: `<p>Write 150 to 200 words in English, in two paragraphs.</p><ol><li>Explain, as in an article for teachers, how Duolingo uses gamification to fight attrition.</li><li>Give your assessment: how can a language teacher use Duolingo to their advantage, and what are the app's limits?</li></ol>` },
      ex: [
        [
          ["According to the text, most adults fail to learn languages because of ___.", ["attrition", "low intelligence", "bad books"], "Evasão (desistência).", "Attrition."],
          ["Von Ahn recognized that free content ___.", ["is useless if people do not continue", "is always effective", "attracts no users"], "É inútil se as pessoas não continuam.", "It is useless if people do not continue."],
          ["The streak exploits our ___.", ["aversion to losing what we have accumulated", "love of reading", "fear of owls"], "Aversão a perder o que acumulamos.", "Our aversion to losing what we have accumulated."],
          ["Duolingo's original business plan involved ___.", ["learners translating web content", "selling books", "charging all users"], "Alunos traduzindo conteúdo da web.", "Learners translating web content."],
          ["The author suggests Duolingo's real achievement may be ___.", ["making daily practice a habit", "solving language learning", "replacing schools"], "Tornar a prática diária um hábito.", "Making daily practice a habit."]
        ],
        { lines: [
            "Few teachers will blame a lack [[1]] intelligence.",
            "Learners give up [[2]] weeks.",
            "Free content is worthless if nobody sticks [[3]] it.",
            "Lessons are short enough to fit [[4]] a bus ride.",
            "Users are ranked [[5]] strangers each week.",
            "Duo's notifications have become a meme in their own [[6]].",
            "The plan was abandoned in favour [[7]] a freemium model.",
            "Its achievement may be less that it solved learning [[8]] that it built habits."
          ],
          answers: { 1: "of", 2: "within", 3: "with", 4: "into", 5: "against", 6: "right", 7: "of", 8: "than" },
          why: {
            1: ["A lack of.", "A lack of."],
            2: ["Within weeks.", "Within weeks."],
            3: ["Stick with.", "Stick with."],
            4: ["Fit into.", "Fit into."],
            5: ["Ranked against.", "Ranked against."],
            6: ["In their own right — por si só.", "In their own right."],
            7: ["In favour of.", "In favour of."],
            8: ["Less X than Y.", "Less X than Y."]
          } },
        { lines: [
            "Learner [[1]] is the biggest problem in language courses.",
            "The streak counts [[2]] days of practice.",
            "People have a strong [[3]] to losses.",
            "Duo's notifications are famously [[4]].",
            "User [[5]] is very high.",
            "The app's effect on speaking is [[6]]."
          ],
          hint: { 1: "ATTRITE", 2: "CONSECUTIVELY", 3: "AVERSE", 4: "INSIST", 5: "ENGAGE", 6: "CONTEST" },
          answers: { 1: "attrition", 2: "consecutive", 3: "aversion", 4: "insistent", 5: "engagement", 6: "contested" },
          why: {
            1: ["Substantivo — attrition.", "Noun — attrition."],
            2: ["Adjetivo — consecutive.", "Adjective — consecutive."],
            3: ["Substantivo — aversion.", "Noun — aversion."],
            4: ["Adjetivo — insistent.", "Adjective — insistent."],
            5: ["Substantivo — engagement.", "Noun — engagement."],
            6: ["Particípio — contested.", "Past participle — contested."]
          } },
        { lines: [
            ["Free content has no value if nobody continues with it.", "STICKS", "Free content is worthless if nobody [[1]] it."],
            ["Duolingo took a lot of ideas from game design.", "BORROWED", "Duolingo [[2]] from game design."],
            ["Duo's notifications are a meme by themselves.", "RIGHT", "Duo's notifications are a meme [[3]]."],
            ["The company dropped its plan and chose a freemium model.", "FAVOUR", "The plan was abandoned [[4]] a freemium model."],
            ["Users are compared with strangers every week.", "RANKED", "Users [[5]] strangers every week."]
          ],
          answers: {
            1: ["sticks with"],
            2: ["borrowed heavily", "borrowed a lot"],
            3: ["in their own right"],
            4: ["in favour of"],
            5: ["are ranked against"]
          },
          why: {
            1: ["Stick with.", "Stick with."],
            2: ["Borrow heavily from.", "Borrow heavily from."],
            3: ["In their own right.", "In their own right."],
            4: ["In favour of.", "In favour of."],
            5: ["Passiva — be ranked against.", "Passive — be ranked against."]
          } }
      ]
    },
    C1: {
      text: `
<h2>Duolingo and the economics of motivation</h2>
<p>Educational technology has a long history of overpromising. Radio, television and the early internet were each heralded as forces that would democratize learning, and each delivered less than expected, largely because access to content was never the binding constraint. Duolingo, released to the public in June 2012, is instructive because its founders identified the real constraint with unusual clarity. Luis von Ahn, a Carnegie Mellon computer scientist who had grown up in Guatemala and seen English instruction priced beyond most families' reach, set out with his student Severin Hacker to offer language learning at no cost. Yet the product's distinctive design reflects a second, subtler diagnosis: that the scarcest resource in self-directed learning is not information but sustained attention.</p>
<p>Duolingo's response was to engineer persistence. Content is divided into lessons brief enough to complete in idle moments, with immediate feedback and continuous visible progress. Competitive weekly leagues introduce social comparison, while the streak — a tally of consecutive days of practice — leverages loss aversion, transforming the abandonment of study from a non-event into a perceptible forfeit. The company's relentless A/B testing on an enormous user base allows these mechanics to be tuned with a precision few educational institutions could match, and its mascot's insistent notifications have acquired a cultural life of their own.</p>
<p>Commercially, the formula has proved robust. An early model in which learners would subsidize their lessons by translating web content was discarded in favour of freemium economics, with advertising and subscriptions financing a free core product. Following its 2021 listing, the company reported by 2025 more than 130 million monthly and roughly 47 million daily active users, and it extended its reach with a widely accepted English proficiency test.</p>
<p>The pedagogical verdict is more equivocal. Research has documented gains in receptive skills and vocabulary, but the platform's capacity to cultivate spontaneous oral production remains limited, and critics observe that gamified incentives risk displacing the intrinsic goal of communication with extrinsic targets — preserving a streak, ascending a leaderboard. The tension is not unique to Duolingo; it pervades any attempt to motivate learning through rewards. What the app has demonstrated convincingly is narrower but significant: that habit formation can be designed, and that for many learners the decisive factor is not the brilliance of a single lesson but the likelihood that they will return for the next.</p>`,
      vocab: [["to overpromise", "prometer demais"], ["to herald", "anunciar, aclamar"], ["binding constraint", "restrição decisiva"], ["beyond reach", "fora do alcance"], ["self-directed learning", "aprendizagem autodirigida"], ["to engineer", "arquitetar, projetar"], ["idle moment", "momento ocioso"], ["social comparison", "comparação social"], ["tally", "contagem"], ["loss aversion", "aversão à perda"], ["non-event", "acontecimento sem importância"], ["forfeit", "perda, penalidade"], ["relentless", "incessante"], ["A/B testing", "testes A/B"], ["robust", "robusto"], ["to subsidize", "subsidiar"], ["equivocal", "ambíguo"], ["receptive skills", "habilidades receptivas"], ["oral production", "produção oral"], ["intrinsic / extrinsic", "intrínseco / extrínseco"], ["to pervade", "permear"]],
      task: {
        pt: `<p>Escreva um ensaio curto, de 250 a 300 palavras, em inglês. Pergunta: a gamificação ajuda as pessoas a aprender ou apenas as mantém ocupadas? Use o Duolingo como exemplo principal.</p><p>Apresente os dois lados, use exemplos do texto, considere ao menos um contra-argumento e conclua com uma posição clara. Use registro formal.</p>`,
        en: `<p>Write a short essay of 250 to 300 words in English. Question: does gamification help people learn, or does it only keep them busy? Use Duolingo as your main example.</p><p>Present both sides, use examples from the text, address at least one counterargument and end with a clear position. Use a formal register.</p>` },
      about: "on whether gamification helps people learn",
      ex: [
        [
          ["According to the author, earlier educational technologies disappointed because ___.", ["access to content was not the real constraint", "they were too expensive", "teachers rejected them"], "O acesso ao conteúdo não era a restrição real.", "Access to content was not the real constraint."],
          ["The author's \"second, subtler diagnosis\" is that the scarcest resource is ___.", ["sustained attention", "money", "information"], "Atenção sustentada.", "Sustained attention."],
          ["The streak turns stopping study into ___.", ["a noticeable loss", "a reward", "a non-event"], "Uma perda perceptível.", "A noticeable loss."],
          ["A/B testing allows Duolingo to ___.", ["tune its mechanics precisely", "translate the web", "avoid advertising"], "Ajustar suas mecânicas com precisão.", "Tune its mechanics precisely."],
          ["Critics worry that gamified incentives may ___.", ["replace the goal of communication with external targets", "make the app too difficult", "reduce the number of users"], "Substituir o objetivo da comunicação por metas externas.", "Replace communication with external targets."],
          ["The author concludes that Duolingo has shown that ___.", ["habit formation can be designed", "apps replace teachers", "grammar is unnecessary"], "A formação de hábitos pode ser projetada.", "Habit formation can be designed."]
        ],
        { lines: [
            "Each technology delivered less [[1]] expected.",
            "Access to content was never the binding [[2]].",
            "English instruction was priced beyond most families' [[3]].",
            "Lessons are brief enough to complete [[4]] idle moments.",
            "The early model was discarded in favour [[5]] freemium economics.",
            "Incentives risk displacing intrinsic goals [[6]] extrinsic targets.",
            "The tension is not unique [[7]] Duolingo.",
            "The decisive factor is the likelihood that they will return [[8]] the next lesson."
          ],
          answers: { 1: "than", 2: "constraint", 3: "reach", 4: "in", 5: "of", 6: "with", 7: "to", 8: "for" },
          why: {
            1: ["Less than.", "Less than."],
            2: ["Binding constraint.", "Binding constraint."],
            3: ["Beyond reach.", "Beyond reach."],
            4: ["In idle moments.", "In idle moments."],
            5: ["In favour of.", "In favour of."],
            6: ["Displace X with Y.", "Displace X with Y."],
            7: ["Unique to.", "Unique to."],
            8: ["Return for.", "Return for."]
          } },
        { lines: [
            "Ed-tech has often been guilty of [[1]].",
            "The company's testing is [[2]].",
            "The streak relies on loss [[3]].",
            "The formula has proved [[4]].",
            "The pedagogical evidence is [[5]].",
            "Reward-based motivation [[6]] all of education."
          ],
          hint: { 1: "PROMISE", 2: "RELENT", 3: "AVERSE", 4: "ROBUSTNESS", 5: "EQUIVOCATE", 6: "PERVASIVE" },
          answers: { 1: "overpromising", 2: "relentless", 3: "aversion", 4: "robust", 5: "equivocal", 6: "pervades" },
          why: {
            1: ["Over- + promising — overpromising.", "Over- + promising."],
            2: ["Adjetivo — relentless.", "Adjective — relentless."],
            3: ["Substantivo — aversion.", "Noun — aversion."],
            4: ["Adjetivo — robust.", "Adjective — robust."],
            5: ["Adjetivo — equivocal.", "Adjective — equivocal."],
            6: ["Verbo, 3ª pessoa — pervades.", "Verb, third person — pervades."]
          } },
        { lines: [
            ["English classes cost more than most families could afford.", "REACH", "English classes were priced [[1]]."],
            ["The company tests its mechanics constantly.", "RELENTLESS", "The company's [[2]] its mechanics."],
            ["The early model was dropped and replaced by freemium economics.", "DISCARDED", "The early model [[3]] freemium economics."],
            ["Incentives may replace intrinsic goals with extrinsic targets.", "RISK", "There is a [[4]] intrinsic goals with extrinsic targets."],
            ["This tension exists in other cases, not only Duolingo.", "UNIQUE", "The tension [[5]] Duolingo."]
          ],
          answers: {
            1: ["beyond most families' reach", "beyond the reach of most families"],
            2: ["relentless testing tunes", "relentless A/B testing tunes"],
            3: ["was discarded in favour of"],
            4: ["risk of displacing", "risk of replacing"],
            5: ["is not unique to"]
          },
          why: {
            1: ["Beyond reach.", "Beyond reach."],
            2: ["Relentless + substantivo.", "Relentless + noun."],
            3: ["Passiva + in favour of.", "Passive + in favour of."],
            4: ["A risk of + -ing.", "A risk of + -ing."],
            5: ["Be unique to.", "Be unique to."]
          } }
      ]
    }
  }
};
