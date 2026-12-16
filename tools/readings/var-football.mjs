export default {
  set: "var-football", area: "esportes", icon: "📺", order: 1161, year: 2018,
  title: "The Referee Behind the Screen",
  sub: { pt: "O VAR estreia na Copa do Mundo (2018)", en: "VAR makes its World Cup debut (2018)" },
  sum: { pt: "Em março de 2018, a IFAB, entidade que define as regras do futebol, aprovou o uso do árbitro de vídeo (VAR). Poucos meses depois, na Copa do Mundo da Rússia, a tecnologia foi usada pela primeira vez no maior torneio do esporte. O número de pênaltis mais que dobrou em relação a 2014. O texto explica como o VAR funciona, em que situações ele pode intervir e por que ele ainda gera debate entre torcedores.", en: "In March 2018, the IFAB, the body that sets the laws of football, approved the use of video assistant referees (VAR). A few months later, at the World Cup in Russia, the technology was used for the first time at the sport's biggest tournament. The number of penalties more than doubled compared with 2014. The text explains how VAR works, when it can intervene and why it still divides fans." },
  tags: ["sports", "esportes", "football", "futebol", "VAR", "referee", "arbitragem", "World Cup", "Copa do Mundo", "technology", "tecnologia", "rules", "regras", "decision-making", "tomada de decisão"],
  pro: "sports professional",
  about: "about VAR in football",
  vocabCheck: "Check my football and refereeing vocabulary: tell me if any term would sound wrong or unusual to an English-speaking sports journalist, and suggest the standard term.",
  styleCheck: "Comment on register and style: point out phrases that sound unnatural, too informal or translated from Portuguese, and suggest how a sports publication would phrase them.",
  sources: [
    ["FIFA — IFAB comes to landmark decision about VAR (2018)", "https://inside.fifa.com/news/coming-soon-press-conference-following-the-ifab-annual-general-meeting"],
    ["ESPN — VAR unanimously approved by IFAB and set to be used at World Cup finals (2018)", "https://www.espn.com/soccer/blog-fifa/story/3403889/var-unanimously-approved-by-ifab-and-set-to-be-used-at-world-cup-finals"],
    ["FourFourTwo — When was VAR first used at the World Cup?", "https://www.fourfourtwo.com/us/features/when-was-var-first-used-at-the-world-cup"],
    ["Engadget — The World Cup showed how VAR will shape soccer's future (2018)", "https://www.engadget.com/2018-07-17-fifa-world-cup-2018-var-video-assistant-referee.html"],
  ],
  levels: {
    A2: {
      text: `
<h2>Help from the video room</h2>
<p>Football is a fast game, and referees must make decisions in a second. Sometimes they make mistakes: they do not see a foul, or they give a goal that should not count. For many years, fans watched replays on TV and saw the mistakes, but the referee could not change the decision.</p>
<p>The video assistant referee, or VAR, changed this. The VAR team sits in a room with many screens and watches the game from different cameras. When they see a clear and obvious mistake, they tell the referee through an earpiece. The referee can then watch the images on a monitor next to the pitch and change the decision.</p>
<p>The VAR can only help in four situations: goals, penalties, direct red cards and when the referee punishes the wrong player.</p>
<p>In March 2018, the people who decide the rules of football approved VAR. That summer, it was used at the World Cup in Russia for the first time. Referees gave 29 penalties, more than double the number in 2014. Many people say VAR makes football fairer. Others say it stops the game for too long and takes away some of the emotion of a goal.</p>`,
      vocab: [["referee", "árbitro"], ["decision", "decisão"], ["mistake", "erro"], ["foul", "falta"], ["to count", "valer, contar"], ["replay", "replay, repetição"], ["screen", "tela"], ["clear", "claro"], ["obvious", "óbvio"], ["earpiece", "ponto eletrônico"], ["monitor", "monitor"], ["penalty", "pênalti"], ["red card", "cartão vermelho"], ["to punish", "punir"], ["to approve", "aprovar"], ["fair", "justo"]],
      task: {
        pt: `<p>Escreva de 3 a 5 frases em inglês sobre o texto. Explique o que o VAR faz. Diga se você gosta do VAR ou não, e por quê.</p><p>Use: <i>I like VAR because... / I don't like VAR because...</i></p>`,
        en: `<p>Write 3 to 5 sentences in English about the text. Explain what VAR does. Say if you like VAR or not, and why.</p><p>Use: <i>I like VAR because... / I don't like VAR because...</i></p>` },
      ex: [
        [
          ["Before VAR, fans could see mistakes on TV, but the referee ___.", ["could not change the decision", "stopped the game", "watched the replays"], "Não podia mudar a decisão.", "Could not change the decision."],
          ["The VAR team tells the referee about a mistake ___.", ["through an earpiece", "with a flag", "after the game"], "Por um ponto eletrônico.", "Through an earpiece."],
          ["VAR can help in ___ situations.", ["four", "two", "ten"], "Quatro.", "Four."],
          ["VAR was first used at the World Cup in ___.", ["2018", "2014", "2022"], "2018.", "2018."],
          ["Some people say VAR ___.", ["stops the game for too long", "makes goals bigger", "is too cheap"], "Para o jogo por muito tempo.", "Stops the game for too long."]
        ],
        [
          ["The person who controls a football match is the ___.", ["referee", "coach", "fan"], "Referee — árbitro.", "Referee."],
          ["An action against the rules is a ___.", ["foul", "goal", "replay"], "Foul — falta.", "Foul."],
          ["Something wrong that you do by accident is a ___.", ["mistake", "decision", "penalty"], "Mistake — erro.", "Mistake."],
          ["Treating everyone in the right way is being ___.", ["fair", "fast", "obvious"], "Fair — justo.", "Fair."],
          ["To say officially 'yes' to a plan is to ___.", ["approve", "punish", "count"], "Approve — aprovar.", "Approve."]
        ],
        { lines: [
            "Referees must make [[1]] in a second.",
            "Sometimes they do not see a [[2]].",
            "The VAR team watches the game on many [[3]].",
            "They look for a clear and [[4]] mistake.",
            "The referee watches the images on a [[5]].",
            "Many people say VAR makes football [[6]]."
          ],
          bank: ["decisions", "foul", "screens", "obvious", "monitor", "fairer", "goals", "balls", "slower"],
          answers: { 1: "decisions", 2: "foul", 3: "screens", 4: "obvious", 5: "monitor", 6: "fairer" },
          why: {
            1: ["Make decisions.", "Make decisions."],
            2: ["Foul — falta.", "Foul."],
            3: ["Screens — telas.", "Screens."],
            4: ["Clear and obvious.", "Clear and obvious."],
            5: ["Monitor.", "Monitor."],
            6: ["Fairer — mais justo.", "Fairer."]
          } },
        { id: "can-could", title: "Can and Could",
          ipt: "Escolha can (presente) ou could (passado), afirmativo ou negativo.",
          ien: "Choose can (present) or could (past), affirmative or negative.",
          lines: [
            "Before VAR, the referee [[1]] change a decision after seeing a replay.",
            "Today, the referee [[2]] watch the images on a monitor.",
            "In the past, fans [[3]] see the mistakes on TV.",
            "VAR [[4]] help in only four situations.",
            "Before 2018, VAR [[5]] be used at a World Cup."
          ],
          opts: { 1: ["couldn't", "can't", "could"], 2: ["can", "could", "cans"], 3: ["could", "can", "couldn't"], 4: ["can", "could", "can to"], 5: ["couldn't", "can't", "could"] },
          answers: { 1: "couldn't", 2: "can", 3: "could", 4: "can", 5: "couldn't" },
          why: {
            1: ["Passado negativo — couldn't.", "Past negative — couldn't."],
            2: ["Presente — can.", "Present — can."],
            3: ["Passado afirmativo — could.", "Past affirmative — could."],
            4: ["Presente — can.", "Present — can."],
            5: ["Passado negativo — couldn't.", "Past negative — couldn't."]
          } }
      ]
    },
    B1: {
      text: `
<h2>Football gets a second look</h2>
<p>For more than a century, football relied entirely on the eyes of the referee and two assistants. As television coverage improved, viewers at home could see slow-motion replays of every incident, while the officials on the pitch had only one chance to get it right. High-profile errors — goals scored with a hand, offsides missed, penalties given for dives — led to growing pressure for change.</p>
<p>After two years of trials in competitions such as Germany's Bundesliga and Italy's Serie A, the International Football Association Board (IFAB), which sets the laws of the game, voted unanimously in March 2018 to include video assistant referees in the official rules. FIFA then confirmed that the system would be used at every match of that summer's World Cup in Russia.</p>
<p>The principle is "minimum interference, maximum benefit". A team of video officials follows the match from a control room and checks every goal, penalty decision and direct red card, as well as cases of mistaken identity. They only recommend a review when they see a "clear and obvious error" or a serious missed incident. In some cases, the referee accepts the VAR's information directly; in others, the referee goes to a pitch-side monitor to look at the replay before making a final decision.</p>
<p>The effect in Russia was immediate. In France's first game against Australia, VAR led to the first penalty ever awarded with its help at a World Cup. By the end of the tournament, referees had given 29 penalties, compared with 13 in 2014. Since then, VAR has spread to most top leagues, including Brazil's Série A. Supporters say it has reduced major mistakes; critics complain about long delays, inconsistent use and the loss of spontaneous celebrations.</p>`,
      vocab: [["to rely on", "depender de"], ["assistant", "assistente, bandeirinha"], ["coverage", "cobertura"], ["slow motion", "câmera lenta"], ["incident", "lance"], ["official", "árbitro, oficial"], ["high-profile", "de grande repercussão"], ["offside", "impedimento"], ["dive", "simulação"], ["trial", "teste"], ["unanimously", "por unanimidade"], ["interference", "interferência"], ["mistaken identity", "erro de identidade"], ["to recommend", "recomendar"], ["review", "revisão"], ["pitch-side", "à beira do campo"], ["to award", "conceder"], ["delay", "atraso, demora"], ["inconsistent", "inconsistente"], ["spontaneous", "espontâneo"]],
      task: {
        pt: `<p>Escreva um parágrafo de 80 a 120 palavras em inglês. Explique como o VAR funciona e quais são os argumentos a favor e contra. Termine com uma sugestão para melhorar o sistema.</p><p>Dica: use <i>on the one hand, on the other hand, in my view, it would be better if</i>.</p>`,
        en: `<p>Write a paragraph of 80 to 120 words in English. Explain how VAR works and the arguments for and against it. End with a suggestion to improve the system.</p><p>Tip: use <i>on the one hand, on the other hand, in my view, it would be better if</i>.</p>` },
      ex: [
        [
          ["Pressure for change grew because ___.", ["viewers could see errors that officials missed", "referees asked for it", "players were injured"], "Os espectadores viam erros que os árbitros não viam.", "Viewers could see errors officials missed."],
          ["Before 2018, VAR had been tested in ___.", ["leagues such as the Bundesliga and Serie A", "only friendly matches", "the 2014 World Cup"], "Ligas como a Bundesliga e a Serie A.", "Leagues such as the Bundesliga and Serie A."],
          ["The IFAB vote in March 2018 was ___.", ["unanimous", "very close", "cancelled"], "Unânime.", "Unanimous."],
          ["The VAR recommends a review only when there is ___.", ["a clear and obvious error", "any small doubt", "a goal"], "Um erro claro e óbvio.", "A clear and obvious error."],
          ["In 2018, referees gave ___ penalties.", ["29", "13", "50"], "29.", "29."]
        ],
        { title: "Refereeing Vocabulary in Context",
          lines: [
            "Football relied on the referee and two [[1]].",
            "Some players try to win penalties with a [[2]].",
            "VAR was tested in [[3]] for two years.",
            "The IFAB voted [[4]] for VAR.",
            "The referee can check the replay on a [[5]] monitor.",
            "Critics complain about long [[6]]."
          ],
          bank: ["assistants", "dive", "trials", "unanimously", "pitch-side", "delays", "coaches", "goal", "slowly"],
          answers: { 1: "assistants", 2: "dive", 3: "trials", 4: "unanimously", 5: "pitch-side", 6: "delays" },
          why: {
            1: ["Assistants — assistentes.", "Assistants."],
            2: ["Dive — simulação.", "Dive."],
            3: ["Trials — testes.", "Trials."],
            4: ["Unanimously — por unanimidade.", "Unanimously."],
            5: ["Pitch-side — à beira do campo.", "Pitch-side."],
            6: ["Delays — demoras.", "Delays."]
          } },
        { lines: [
            "Television [[1]] improved a lot.",
            "Some referee errors were very [[2]].",
            "VAR aims for minimum [[3]].",
            "The VAR team makes a [[4]] to the referee.",
            "Critics say VAR is used [[5]].",
            "Fans miss the [[6]] of celebrations."
          ],
          hint: { 1: "COVER", 2: "EMBARRASS", 3: "INTERFERE", 4: "RECOMMEND", 5: "CONSISTENT", 6: "SPONTANEOUS" },
          answers: { 1: "coverage", 2: "embarrassing", 3: "interference", 4: "recommendation", 5: "inconsistently", 6: "spontaneity" },
          why: {
            1: ["Substantivo — coverage.", "Noun — coverage."],
            2: ["Adjetivo -ing — embarrassing.", "-ing adjective — embarrassing."],
            3: ["Substantivo — interference.", "Noun — interference."],
            4: ["Substantivo — recommendation.", "Noun — recommendation."],
            5: ["In- + advérbio — inconsistently.", "Inconsistently."],
            6: ["Substantivo — spontaneity.", "Noun — spontaneity."]
          } },
        [
          ["The phrase 'only one chance to get it right' highlights that referees ___.", ["had no way to correct mistakes", "were careless", "could ask the crowd"], "Não tinham como corrigir erros.", "Had no way to correct mistakes."],
          ["'Minimum interference, maximum benefit' means that VAR should ___.", ["intervene rarely but usefully", "check every pass", "replace the referee"], "Intervir pouco, mas com utilidade.", "Intervene rarely but usefully."],
          ["The rise in penalties suggests that VAR ___.", ["spotted fouls that referees had missed", "encouraged diving", "made referees lazy"], "Detectou faltas que os árbitros não viam.", "Spotted fouls referees missed."],
          ["The last sentence shows that VAR ___.", ["still divides opinion", "is universally loved", "has been abandoned"], "Ainda divide opiniões.", "Still divides opinion."]
        ]
      ]
    },
    B2: {
      text: `
<h2>Video refereeing comes of age</h2>
<p>For most of its history, football placed absolute trust in the split-second judgement of the referee. As broadcasting technology advanced, that trust became harder to sustain: millions of viewers could scrutinise every incident from multiple angles in slow motion, while the official on the pitch had a single, fleeting glimpse. A succession of high-profile blunders — handballs that went unpunished, glaring offsides, penalties won through theatrical dives — fuelled demands for the game to embrace technology.</p>
<p>Football's lawmakers moved cautiously. Goal-line technology was introduced first, appearing at the 2014 World Cup. Video assistant referees followed a more gradual path, being trialled from 2016 in competitions including the Bundesliga and Serie A before the International Football Association Board voted unanimously in March 2018 to write them into the laws of the game. Within weeks, FIFA had confirmed that VAR would operate at all 64 matches of the World Cup in Russia that summer.</p>
<p>The system is built on the principle of "minimum interference, maximum benefit". Video officials monitor play from a central control room and are entitled to intervene in only four categories of decision: goals, penalties, direct red cards and mistaken identity. Even then, they may step in only for a "clear and obvious error" or a serious incident the referee has missed. Some factual matters, such as offside, can be corrected on the VAR's advice alone, whereas subjective judgements typically prompt the referee to view the footage on a pitch-side screen.</p>
<p>Its impact in Russia was unmistakable. France's opening game against Australia produced the first VAR-assisted penalty in World Cup history, and the tournament ended with 29 penalties awarded, against 13 four years earlier. VAR has since been adopted by most major leagues, Brazil's included. Few dispute that it has eliminated many of the most egregious mistakes, yet it remains contentious: fans complain about lengthy stoppages and inconsistent interpretations, and many feel that the instinctive joy of celebrating a goal has been tempered by the knowledge that it may yet be overturned.</p>`,
      vocab: [["split-second", "de fração de segundo"], ["judgement", "julgamento, avaliação"], ["to sustain", "sustentar"], ["to scrutinise", "examinar minuciosamente"], ["fleeting", "passageiro, breve"], ["glimpse", "vislumbre"], ["blunder", "erro grosseiro"], ["glaring", "gritante"], ["theatrical", "teatral"], ["to fuel", "alimentar"], ["to embrace", "adotar, abraçar"], ["lawmakers", "legisladores"], ["gradual", "gradual"], ["to be entitled to", "ter o direito de"], ["to step in", "intervir"], ["factual", "factual, objetivo"], ["footage", "imagens (gravação)"], ["unmistakable", "inconfundível"], ["egregious", "flagrante"], ["contentious", "controverso"], ["stoppage", "paralisação"], ["to temper", "moderar"], ["to overturn", "reverter, anular"]],
      task: {
        pt: `<p>Escreva de 150 a 200 palavras em inglês, em dois parágrafos.</p><ol><li>Avalie, como num artigo de opinião, se o VAR melhorou o futebol desde 2018.</li><li>Proponha duas mudanças concretas para tornar o VAR mais rápido ou mais transparente para os torcedores.</li></ol>`,
        en: `<p>Write 150 to 200 words in English, in two paragraphs.</p><ol><li>Evaluate, as in an opinion article, whether VAR has improved football since 2018.</li><li>Propose two concrete changes to make VAR faster or more transparent for fans.</li></ol>` },
      ex: [
        [
          ["Trust in referees became harder to sustain because ___.", ["viewers could examine incidents in detail", "referees got older", "matches got longer"], "O público podia examinar os lances em detalhe.", "Viewers could examine incidents in detail."],
          ["Football's lawmakers are described as moving ___.", ["cautiously", "recklessly", "secretly"], "Com cautela.", "Cautiously."],
          ["VAR may intervene in ___ categories of decision.", ["four", "two", "all"], "Quatro.", "Four."],
          ["Subjective judgements typically lead the referee to ___.", ["view the footage on a pitch-side screen", "ask the captains", "restart the game"], "Ver as imagens na tela à beira do campo.", "View the footage pitch-side."],
          ["Many fans feel that celebrating a goal is now ___.", ["tempered by the chance it may be overturned", "more intense", "forbidden"], "Moderado pela chance de ser anulado.", "Tempered by possible overturning."]
        ],
        { lines: [
            "Football placed absolute trust [[1]] the referee.",
            "Handballs went [[2]].",
            "Blunders fuelled demands [[3]] the game to embrace technology.",
            "VAR was trialled [[4]] 2016 in several leagues.",
            "Video officials are entitled [[5]] intervene in four categories.",
            "Offside can be corrected on the VAR's advice [[6]].",
            "There were 29 penalties, [[7]] 13 four years earlier.",
            "A goal may [[8]] be overturned."
          ],
          answers: { 1: "in", 2: "unpunished", 3: "for", 4: "from", 5: "to", 6: "alone", 7: "against", 8: "yet" },
          why: {
            1: ["Trust in.", "Trust in."],
            2: ["Went unpunished.", "Went unpunished."],
            3: ["Demands for.", "Demands for."],
            4: ["From 2016.", "From 2016."],
            5: ["Entitled to.", "Entitled to."],
            6: ["Alone — sozinho.", "Alone."],
            7: ["Against — em comparação com.", "Against — compared with."],
            8: ["May yet — ainda pode.", "May yet."]
          } },
        { lines: [
            "Viewers could [[1]] every incident.",
            "Some dives were very [[2]].",
            "VAR was introduced [[3]].",
            "Offside is a [[4]] matter.",
            "VAR's impact was [[5]].",
            "There are many long [[6]]."
          ],
          hint: { 1: "SCRUTINY", 2: "THEATRE", 3: "GRADUAL", 4: "FACT", 5: "MISTAKE", 6: "STOP" },
          answers: { 1: "scrutinise", 2: "theatrical", 3: "gradually", 4: "factual", 5: "unmistakable", 6: "stoppages" },
          why: {
            1: ["Verbo — scrutinise.", "Verb — scrutinise."],
            2: ["Adjetivo — theatrical.", "Adjective — theatrical."],
            3: ["Advérbio — gradually.", "Adverb — gradually."],
            4: ["Adjetivo — factual.", "Adjective — factual."],
            5: ["Un- + mistake + -able.", "Unmistakable."],
            6: ["Substantivo plural — stoppages.", "Plural noun — stoppages."]
          } },
        { lines: [
            ["Nobody punished the handballs.", "UNPUNISHED", "The handballs [[1]]."],
            ["Video officials have the right to intervene in four categories.", "ENTITLED", "Video officials [[2]] intervene in four categories."],
            ["The VAR's advice is enough to correct offside.", "ALONE", "Offside can be corrected on the [[3]]."],
            ["There were 29 penalties, compared with 13 in 2014.", "AGAINST", "There were 29 penalties, [[4]] 2014."],
            ["It is still possible that the goal will be overturned.", "YET", "The goal [[5]] overturned."]
          ],
          answers: {
            1: ["went unpunished"],
            2: ["are entitled to"],
            3: ["VAR's advice alone", "video officials' advice alone"],
            4: ["against 13 in"],
            5: ["may yet be", "could yet be", "might yet be"]
          },
          why: {
            1: ["Go unpunished.", "Go unpunished."],
            2: ["Be entitled to.", "Be entitled to."],
            3: ["On X alone.", "On X alone."],
            4: ["Against — comparado a.", "Against — compared with."],
            5: ["May yet be.", "May yet be."]
          } }
      ]
    },
    C1: {
      text: `
<h2>The limits of certainty</h2>
<p>Football long derived part of its drama from the fallibility of its officials. The referee's split-second verdict was final, and its errors — however egregious — became part of the sport's folklore. That settlement grew increasingly untenable as broadcasting technology advanced. Audiences in their millions could dissect every contentious moment from a dozen angles, while the person charged with adjudicating it had seen it once, at full speed and often from an unfavourable position. Each high-profile blunder intensified the sense that the game was tolerating avoidable injustice.</p>
<p>The response was characteristically incremental. Goal-line technology, which settles only whether the ball has crossed the line, was adopted first and deployed at the 2014 World Cup. Video assistant referees, a far more intrusive innovation, were subjected to two years of trials in leagues including the Bundesliga and Serie A before the International Football Association Board resolved unanimously in March 2018 to incorporate them into the laws of the game. FIFA confirmed shortly afterwards that the system would operate throughout that summer's World Cup in Russia.</p>
<p>The governing philosophy — "minimum interference, maximum benefit" — sought to confine intervention to the decisions that most shape outcomes. Video officials may act only in relation to goals, penalties, direct red cards and mistaken identity, and only where there is a "clear and obvious error" or a serious incident has been missed. Matters of fact may be resolved on their recommendation alone; matters of judgement generally oblige the referee to review the footage at a pitch-side monitor, preserving, at least formally, the principle that the on-field official retains final authority.</p>
<p>Russia offered an immediate demonstration of the system's reach: the tournament saw 29 penalties awarded, more than double the 13 of 2014, beginning with a VAR-assisted spot kick in France's opening match. Since then the technology has become standard in most elite competitions, Brazil's among them. Its legacy is nonetheless ambivalent. The most flagrant injustices have become rarer, yet the pursuit of accuracy has exposed how much of refereeing rests on interpretation rather than fact, and protracted reviews have diluted the spontaneity on which the game's emotional appeal partly depends. VAR has, in short, narrowed the margin of error without delivering the certainty its advocates once implied.</p>`,
      vocab: [["to derive from", "derivar de"], ["fallibility", "falibilidade"], ["verdict", "veredito"], ["folklore", "folclore"], ["settlement", "arranjo, acordo"], ["untenable", "insustentável"], ["to dissect", "dissecar"], ["to adjudicate", "julgar, arbitrar"], ["incremental", "gradual"], ["to deploy", "empregar, implantar"], ["intrusive", "invasivo"], ["to resolve", "decidir formalmente"], ["to incorporate", "incorporar"], ["to confine", "restringir"], ["to retain", "manter"], ["reach", "alcance"], ["spot kick", "cobrança de pênalti"], ["ambivalent", "ambivalente"], ["flagrant", "flagrante"], ["protracted", "prolongado"], ["to dilute", "diluir"], ["advocate", "defensor"]],
      task: {
        pt: `<p>Escreva um ensaio curto, de 250 a 300 palavras, em inglês. Pergunta: a busca por decisões perfeitas por meio da tecnologia melhora o esporte, ou tira dele algo essencial?</p><p>Use o VAR como exemplo principal, considere ao menos um contra-argumento e conclua com uma posição clara. Use registro formal.</p>`,
        en: `<p>Write a short essay of 250 to 300 words in English. Question: does the pursuit of perfect decisions through technology improve sport, or does it take away something essential?</p><p>Use VAR as your main example, address at least one counterargument and end with a clear position. Use a formal register.</p>` },
      about: "on whether technology like VAR improves sport",
      ex: [
        [
          ["The author suggests that football's drama partly came from ___.", ["referees' fallibility", "expensive players", "large stadiums"], "Da falibilidade dos árbitros.", "Referees' fallibility."],
          ["The old 'settlement' became untenable because ___.", ["audiences could dissect every incident", "referees refused to work", "rules became simpler"], "O público podia dissecar cada lance.", "Audiences could dissect every incident."],
          ["VAR is described as more ___ than goal-line technology.", ["intrusive", "accurate", "popular"], "Invasivo.", "Intrusive."],
          ["Requiring the referee to review footage preserves the principle that ___.", ["the on-field official keeps final authority", "VAR decides everything", "players can appeal"], "O árbitro de campo mantém a autoridade final.", "The on-field official keeps final authority."],
          ["The pursuit of accuracy has exposed that refereeing ___.", ["rests largely on interpretation", "is purely factual", "is unnecessary"], "Depende muito de interpretação.", "Rests largely on interpretation."],
          ["The author concludes that VAR ___.", ["narrowed errors without delivering certainty", "failed completely", "made football perfect"], "Reduziu erros sem trazer certeza.", "Narrowed errors without certainty."]
        ],
        { lines: [
            "Football derived part of its drama [[1]] the fallibility of officials.",
            "The referee's errors became part [[2]] the sport's folklore.",
            "The person charged [[3]] adjudicating had seen it once.",
            "VAR was subjected [[4]] two years of trials.",
            "The IFAB resolved unanimously [[5]] incorporate VAR.",
            "Intervention was confined [[6]] decisions that shape outcomes.",
            "Refereeing rests on interpretation rather [[7]] fact.",
            "VAR narrowed the margin [[8]] error."
          ],
          answers: { 1: "from", 2: "of", 3: "with", 4: "to", 5: "to", 6: "to", 7: "than", 8: "of" },
          why: {
            1: ["Derive from.", "Derive from."],
            2: ["Part of.", "Part of."],
            3: ["Charged with.", "Charged with."],
            4: ["Subjected to.", "Subjected to."],
            5: ["Resolve to.", "Resolve to."],
            6: ["Confined to.", "Confined to."],
            7: ["Rather than.", "Rather than."],
            8: ["Margin of error.", "Margin of error."]
          } },
        { lines: [
            "Referees' [[1]] was accepted for decades.",
            "The old arrangement became [[2]].",
            "The change was [[3]], step by step.",
            "VAR's legacy is [[4]].",
            "Reviews are often [[5]].",
            "Delays have [[6]] the game's spontaneity."
          ],
          hint: { 1: "FALLIBLE", 2: "TENABLE", 3: "INCREMENT", 4: "AMBIVALENCE", 5: "PROTRACT", 6: "DILUTION" },
          answers: { 1: "fallibility", 2: "untenable", 3: "incremental", 4: "ambivalent", 5: "protracted", 6: "diluted" },
          why: {
            1: ["Substantivo — fallibility.", "Noun — fallibility."],
            2: ["Un- + tenable.", "Untenable."],
            3: ["Adjetivo — incremental.", "Adjective — incremental."],
            4: ["Adjetivo — ambivalent.", "Adjective — ambivalent."],
            5: ["Adjetivo -ed — protracted.", "-ed adjective — protracted."],
            6: ["Particípio — diluted.", "Participle — diluted."]
          } },
        { lines: [
            ["Part of football's drama came from the fact that officials make mistakes.", "DERIVED", "Football [[1]] the fallibility of its officials."],
            ["The person responsible for judging the incident had seen it only once.", "CHARGED", "The person [[2]] the incident had seen it only once."],
            ["VAR had to go through two years of trials.", "SUBJECTED", "VAR [[3]] two years of trials."],
            ["Intervention was limited to the most important decisions.", "CONFINED", "Intervention [[4]] most important decisions."],
            ["Refereeing depends on interpretation, not fact.", "RATHER", "Refereeing rests on interpretation [[5]]."]
          ],
          answers: {
            1: ["derived part of its drama from", "derived some of its drama from"],
            2: ["charged with judging", "charged with adjudicating"],
            3: ["was subjected to"],
            4: ["was confined to the"],
            5: ["rather than on fact", "rather than fact"]
          },
          why: {
            1: ["Derive X from Y.", "Derive X from Y."],
            2: ["Charged with + -ing.", "Charged with + -ing."],
            3: ["Be subjected to.", "Be subjected to."],
            4: ["Be confined to.", "Be confined to."],
            5: ["Rather than.", "Rather than."]
          } }
      ]
    }
  }
};
