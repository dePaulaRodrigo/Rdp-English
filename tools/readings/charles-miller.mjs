export default {
  set: "charles-miller", area: "esportes", icon: "⚽", order: 631, year: 1895,
  title: "Two Balls in a Suitcase",
  sub: { pt: "Charles Miller e o início do futebol em São Paulo (1894–1895)", en: "Charles Miller and the beginnings of soccer in São Paulo (1894–1895)" },
  sum: { pt: "Em 1894, o paulistano Charles Miller voltou de seus estudos na Inglaterra trazendo duas bolas e um livro de regras. Em abril de 1895, organizou na Várzea do Carmo a partida considerada por muitos o primeiro jogo de futebol do Brasil. Mas a história tem outros pioneiros — e a pergunta \"quem trouxe o futebol?\" revela como o esporte passou dos clubes da elite britânica para as várzeas e fábricas.", en: "In 1894, São Paulo-born Charles Miller returned from his studies in England with two balls and a rulebook. In April 1895, at Várzea do Carmo, he organized the match many consider the first soccer game in Brazil. But the story has other pioneers — and the question \"who brought soccer?\" shows how the sport moved from British elite clubs to open fields and factories." },
  tags: ["sports", "esportes", "soccer", "futebol", "football", "Charles Miller", "Brazil", "Brasil", "São Paulo", "Várzea do Carmo", "Thomas Donohoe", "sports history", "história do esporte", "19th century", "século XIX"],
  pro: "sports professional or soccer coach",
  about: "about Charles Miller and the beginnings of soccer in Brazil",
  vocabCheck: "Check my soccer vocabulary: tell me if any term would sound wrong or unusual to an English-speaking soccer coach or sports journalist (in American English), and suggest the standard term.",
  styleCheck: "Comment on register and style: point out phrases that sound unnatural, too informal or translated from Portuguese, and suggest how a sports writer would phrase them.",
  sources: [
    ["The game and the people (Museu do Futebol, Google Arts & Culture)", "https://artsandculture.google.com/story/the-game-and-the-people-museu-do-futebol/PwXBz3G4G5xwLA?hl=en"],
    ["Children in Brazil playing football in the street — on the origins of Brazilian football (University of Oxford)", "https://www.ox.ac.uk/node/19510"],
    ["Estudos Avançados 13 (37), 1999 — article on the origins of Brazilian football (Universidade de São Paulo)", "https://periodicos.usp.br/eav/article/download/9493/11062/12165"],
    ["The untold story of Scot who was 'father of Brazilian football' (The Scotsman)", "https://scotsman.com/arts-and-culture/the-untold-story-of-scot-who-was-father-of-brazilian-football-8744173"],
  ],
  levels: {
    A2: {
      text: `
<h2>The boy who came back with two balls</h2>
<p>Charles Miller was born in São Paulo in 1874. His father was a Scottish railway engineer. When Charles was ten years old, his family sent him to a school in Southampton, England. There, he learned to play soccer, which the British call "football". He was very good at it and played for local teams.</p>
<p>In 1894, Miller came back to São Paulo. In his suitcase, he had two soccer balls, a pump, a pair of soccer boots and a book with the rules of the game. At that time, very few people in Brazil knew the sport. Miller started to work for the São Paulo Railway, like his father, and joined the São Paulo Athletic Club, a club for the British community. The members mostly played cricket.</p>
<p>Miller taught his friends the rules. On April 14, 1895, he organized a match in an open field called Várzea do Carmo. One team was from the railway company, and the other was from the gas company. Before the game, the players had to move some animals off the field! Miller's team, the railway, won 4–2.</p>
<p>Many people call this match the first soccer game in Brazil, and they call Miller "the father of Brazilian soccer". Today, the square in front of the Pacaembu Stadium in São Paulo has his name: Praça Charles Miller.</p>`,
      vocab: [["railway", "ferrovia"], ["engineer", "engenheiro"], ["to send", "mandar, enviar"], ["suitcase", "mala"], ["pump", "bomba (de ar)"], ["boots", "chuteiras, botas"], ["rule", "regra"], ["to join", "entrar para, associar-se"], ["community", "comunidade"], ["match", "partida, jogo"], ["field", "campo"], ["gas company", "companhia de gás"], ["team", "time, equipe"], ["to win", "vencer"], ["square", "praça"]],
      task: {
        pt: `<p>Escreva de 3 a 5 frases em inglês sobre o texto. Responda: o que Charles Miller trouxe na mala? Onde e quando foi a primeira partida? Você torce para algum time? Desde quando?</p><p>Use o passado simples e <i>since / for</i>.</p>`,
        en: `<p>Write 3 to 5 sentences in English about the text. Answer: what did Charles Miller bring in his suitcase? Where and when was the first match? Do you support a team? Since when?</p><p>Use the past simple and <i>since / for</i>.</p>` },
      ex: [
        [
          ["Charles Miller was born in ___.", ["São Paulo", "Scotland", "Southampton"], "Em São Paulo.", "In São Paulo."],
          ["He learned to play soccer ___.", ["at school in England", "in São Paulo", "with his father"], "Na escola na Inglaterra.", "At school in England."],
          ["The São Paulo Athletic Club members mostly played ___.", ["cricket", "soccer", "tennis"], "Críquete.", "Cricket."],
          ["The 1895 match was between ___.", ["the railway and the gas company", "Brazil and England", "two schools"], "A ferrovia e a companhia de gás.", "The railway and the gas company."],
          ["The final score was ___.", ["4–2 to the railway", "2–4 to the railway", "0–0"], "4 a 2 para a ferrovia.", "4–2 to the railway."]
        ],
        [
          ["A bag for clothes when you travel is a ___.", ["suitcase", "pump", "field"], "Suitcase — mala.", "Suitcase."],
          ["You use a ___ to put air in a ball.", ["pump", "rule", "boot"], "Pump — bomba de ar.", "Pump."],
          ["A game between two teams is a ___.", ["match", "square", "club"], "Match — partida.", "Match."],
          ["An open space in a city, often with trees, is a ___.", ["square", "railway", "team"], "Square — praça.", "Square."],
          ["A train line is a ___.", ["railway", "community", "field"], "Railway — ferrovia.", "Railway."]
        ],
        { lines: [
            "Miller went to school in [[1]].",
            "He came back to Brazil in [[2]].",
            "In his suitcase, he had two balls and a book of [[3]].",
            "He organized a [[4]] in 1895. His team [[5]] 4–2. People call him the [[6]] of Brazilian soccer."
          ],
          bank: ["England", "1894", "rules", "match", "won", "father", "Scotland", "1984", "lost"],
          answers: { 1: "England", 2: "1894", 3: "rules", 4: "match", 5: "won", 6: "father" },
          why: {
            1: ["England — Inglaterra.", "England."],
            2: ["1894.", "1894."],
            3: ["Rules — regras.", "Rules."],
            4: ["Match — partida.", "Match."],
            5: ["Won — venceu.", "Won."],
            6: ["Father — pai.", "Father."]
          } },
        { id: "when-ago", title: "In, On and At with Time",
          ipt: "Escolha a preposição correta: in (anos, meses), on (datas e dias), at (horas, idade).",
          ien: "Choose the correct preposition: in (years, months), on (dates and days), at (times, ages).",
          lines: [
            "Miller was born [[1]] 1874.",
            "He went to England [[2]] the age of ten.",
            "The first match was [[3]] April 14, 1895.",
            "It was played [[4]] April.",
            "The game started [[5]] three o'clock."
          ],
          opts: { 1: ["in", "on", "at"], 2: ["at", "in", "on"], 3: ["on", "in", "at"], 4: ["in", "on", "at"], 5: ["at", "on", "in"] },
          answers: { 1: "in", 2: "at", 3: "on", 4: "in", 5: "at" },
          why: {
            1: ["Ano: in.", "Year: in."],
            2: ["Idade: at the age of.", "Age: at the age of."],
            3: ["Data: on.", "Date: on."],
            4: ["Mês: in.", "Month: in."],
            5: ["Hora: at.", "Time: at."]
          } }
      ]
    },
    B1: {
      text: `
<h2>Charles Miller and the first matches in São Paulo</h2>
<p>Few names are as closely linked to Brazilian soccer as that of Charles Miller. Born in São Paulo in 1874 to a Scottish railway engineer, Miller was sent to boarding school in Southampton, England, at the age of ten. During his years there, he became a talented player, appearing for local clubs and for the county team of Hampshire.</p>
<p>When he returned to Brazil in 1894, aged twenty, he brought two balls, an air pump, a pair of boots and a copy of the rules of association football — the version of the game that uses only the feet. He took a job with the São Paulo Railway Company and joined the São Paulo Athletic Club (SPAC), which had been founded in 1888 by British residents, mainly to play cricket. Miller began to persuade his colleagues to try the new game.</p>
<p>On April 14, 1895, he organized a match at Várzea do Carmo, an open area in the Brás district. Employees of the São Paulo Railway played against employees of the São Paulo Gas Company, and the railway team, with Miller, won 4–2. The game was a success, and SPAC soon formed a soccer team. In 1902, Miller helped to organize the first São Paulo championship, the first official competition in Brazil, which SPAC won three times in a row.</p>
<p>However, historians point out that Miller was probably not the first person to play soccer in Brazil. There are records of games organized by sailors and in schools earlier in the nineteenth century, and in 1894 a Scottish worker named Thomas Donohoe organized matches next to a textile factory in Bangu, in Rio de Janeiro. What makes Miller special is not that he was first, but that he organized the sport: he created teams, a league and a championship, which allowed soccer to grow.</p>`,
      vocab: [["to be linked to", "estar ligado a"], ["descent", "ascendência"], ["boarding school", "internato"], ["talented", "talentoso"], ["county", "condado"], ["association football", "futebol (de associação)"], ["resident", "residente, morador"], ["to persuade", "persuadir"], ["colleague", "colega"], ["employee", "funcionário"], ["district", "bairro, distrito"], ["championship", "campeonato"], ["in a row", "seguidos"], ["record", "registro"], ["sailor", "marinheiro"], ["textile factory", "fábrica de tecidos"], ["league", "liga"]],
      task: {
        pt: `<p>Escreva um parágrafo de 80 a 120 palavras em inglês. Explique, com as suas palavras, por que Charles Miller é chamado de \"pai do futebol brasileiro\", mesmo que provavelmente não tenha sido o primeiro a jogar no Brasil. Na sua opinião, é mais importante ser o primeiro a fazer algo ou ser quem organiza e espalha a ideia?</p><p>Dica: use <i>although, however, what makes ... special is</i>.</p>`,
        en: `<p>Write a paragraph of 80 to 120 words in English. Explain, in your own words, why Charles Miller is called "the father of Brazilian soccer", even though he was probably not the first to play in Brazil. In your opinion, is it more important to be the first to do something or to be the one who organizes and spreads the idea?</p><p>Tip: use <i>although, however, what makes ... special is</i>.</p>` },
      ex: [
        [
          ["Miller went to England ___.", ["to study at a boarding school", "to work for a railway", "to play professionally"], "Para estudar num internato.", "To study at a boarding school."],
          ["SPAC was originally founded ___.", ["to play cricket", "to play soccer", "for railway workers only"], "Para jogar críquete.", "To play cricket."],
          ["The first São Paulo championship took place in ___.", ["1902", "1895", "1888"], "1902.", "1902."],
          ["Thomas Donohoe organized matches ___.", ["in Bangu, Rio de Janeiro", "in Santos", "in Southampton"], "Em Bangu, no Rio de Janeiro.", "In Bangu, Rio de Janeiro."],
          ["According to the text, Miller's main contribution was ___.", ["organizing the sport", "inventing soccer", "building stadiums"], "Organizar o esporte.", "Organizing the sport."]
        ],
        { title: "Soccer Vocabulary in Context",
          lines: [
            "Miller was a [[1]] player.",
            "He played for the [[2]] team of Hampshire.",
            "SPAC was founded by British [[3]].",
            "Railway [[4]] played against gas company workers.",
            "SPAC won the [[5]] three times in a row.",
            "Miller helped to create a [[6]]."
          ],
          bank: ["talented", "county", "residents", "employees", "championship", "league", "lazy", "city", "tourists"],
          answers: { 1: "talented", 2: "county", 3: "residents", 4: "employees", 5: "championship", 6: "league" },
          why: {
            1: ["Talented — talentoso.", "Talented."],
            2: ["County — condado.", "County."],
            3: ["Residents — residentes.", "Residents."],
            4: ["Employees — funcionários.", "Employees."],
            5: ["Championship — campeonato.", "Championship."],
            6: ["League — liga.", "League."]
          } },
        { lines: [
            "Miller was of Scottish [[1]] on his father's side.",
            "The game was a great [[2]].",
            "In 1902, the first [[3]] competition took place.",
            "Historians found [[4]] games earlier in the century.",
            "Miller's role was very [[5]].",
            "His work allowed soccer to grow [[6]]."
          ],
          hint: { 1: "DESCEND", 2: "SUCCEED", 3: "OFFICE", 4: "ORGANIZE", 5: "INFLUENCE", 6: "RAPID" },
          answers: { 1: "descent", 2: "success", 3: "official", 4: "organized", 5: "influential", 6: "rapidly" },
          why: {
            1: ["Substantivo — descent.", "Noun — descent."],
            2: ["Substantivo — success.", "Noun — success."],
            3: ["Adjetivo — official.", "Adjective — official."],
            4: ["Particípio/adjetivo — organized.", "Participle/adjective — organized."],
            5: ["Adjetivo — influential.", "Adjective — influential."],
            6: ["Advérbio — rapidly.", "Adverb — rapidly."]
          } },
        [
          ["Playing the first match in an \"open area\" suggests that ___.", ["there were no proper soccer fields yet", "the game was played on a farm", "the match was cancelled"], "Ainda não havia campos apropriados.", "There were no proper fields yet."],
          ["At first, soccer in São Paulo was mainly played by ___.", ["the British community and its employees", "factory workers", "students in public schools"], "A comunidade britânica e seus funcionários.", "The British community and its employees."],
          ["The phrase \"not that he was first, but that he organized\" shows the author thinks ___.", ["organization mattered more than being first", "Miller lied", "Donohoe was more important"], "Organizar importou mais.", "Organizing mattered more."],
          ["The Bangu matches suggest that soccer also spread through ___.", ["factories", "the army", "churches"], "Fábricas.", "Factories."]
        ]
      ]
    },
    B2: {
      text: `
<h2>Who brought soccer to Brazil? Charles Miller and the problem of origins</h2>
<p>Every national passion seems to need a founding story, and Brazilian soccer has a particularly neat one. In 1894, a young man named Charles Miller stepped off a ship in Santos carrying two balls, a pump and a rulebook. Born in São Paulo in 1874 to a Scottish father who worked on the railways, Miller had spent the previous decade at school in Southampton, where he had become an accomplished forward, good enough to play for the county of Hampshire. Back in Brazil, he joined the São Paulo Athletic Club, a cricket club founded by British expatriates in 1888, and set about recruiting players for the new game.</p>
<p>The decisive moment came on 14 April 1895. On a patch of open ground at Várzea do Carmo, two teams drawn from the British-run São Paulo Railway and São Paulo Gas Company met in what is commonly described as the first organized soccer match in Brazil. Miller's railwaymen won 4–2. Within a few years, the game had taken hold among the city's elite. Clubs such as Mackenzie, Germânia, Internacional and Paulistano were formed, and in 1902 they joined SPAC in the first São Paulo championship — Brazil's first official competition — which Miller's club won in each of its first three seasons.</p>
<p>The neatness of this story, however, has attracted scepticism. Researchers have found references to games played by British sailors and by pupils at schools run by religious orders well before 1894. Most significantly, the Scottish dyer Thomas Donohoe is reported to have organized matches next to the Bangu textile mill, in the suburbs of Rio de Janeiro, in 1894 — months before Miller's famous fixture. The Bangu games involved factory workers rather than members of an exclusive club, a detail that some historians consider crucial.</p>
<p>The debate is less about dates than about what counts as the "beginning" of a sport. Miller's claim rests not on being first but on institution-building: he introduced codified rules, founded teams and helped create a league that gave the game structure and continuity. Donohoe's matches, by contrast, point to a different and ultimately more decisive route — the spread of soccer among workers, which would transform an elite pastime into the popular passion Brazil is known for today. Both stories, in other words, are part of the same history.</p>`,
      vocab: [["founding story", "mito/história de origem"], ["neat", "bem arrumado, redondinho"], ["accomplished", "habilidoso, consumado"], ["forward", "atacante"], ["expatriate", "expatriado"], ["to set about", "pôr-se a"], ["to recruit", "recrutar"], ["patch of ground", "terreno"], ["to take hold", "firmar-se, pegar"], ["season", "temporada"], ["scepticism", "ceticismo"], ["religious order", "ordem religiosa"], ["dyer", "tintureiro"], ["mill", "fábrica, tecelagem"], ["fixture", "partida (marcada)"], ["exclusive", "exclusivo, restrito"], ["crucial", "crucial"], ["claim", "reivindicação"], ["institution-building", "construção de instituições"], ["continuity", "continuidade"], ["pastime", "passatempo"]],
      task: {
        pt: `<p>Escreva de 150 a 200 palavras em inglês, em dois parágrafos.</p><ol><li>Resuma as duas versões da origem do futebol no Brasil (Miller e Donohoe) e explique por que o debate é \"menos sobre datas\" do que sobre o que conta como começo.</li><li>Na sua opinião, o futebol brasileiro deve mais à organização dos clubes de elite ou à adoção do esporte pelos trabalhadores? Justifique.</li></ol>`,
        en: `<p>Write 150 to 200 words in English, in two paragraphs.</p><ol><li>Summarize the two versions of the origin of soccer in Brazil (Miller and Donohoe) and explain why the debate is "less about dates" than about what counts as a beginning.</li><li>In your opinion, does Brazilian soccer owe more to the organization of elite clubs or to the adoption of the sport by workers? Justify your answer.</li></ol>` },
      ex: [
        [
          ["Miller played in England as ___.", ["a forward", "a goalkeeper", "a coach"], "Atacante.", "A forward."],
          ["The 1895 teams came from ___.", ["two British-run companies", "two schools", "two cities"], "Duas empresas britânicas.", "Two British-run companies."],
          ["The first São Paulo championship was won by ___.", ["SPAC", "Mackenzie", "Paulistano"], "SPAC.", "SPAC."],
          ["Donohoe's matches involved ___.", ["factory workers", "club members", "students"], "Operários.", "Factory workers."],
          ["According to the author, Miller's claim rests on ___.", ["institution-building", "being first", "inventing the rules"], "Construção de instituições.", "Institution-building."]
        ],
        { lines: [
            "Every national passion seems [[1]] need a founding story.",
            "Miller was good [[2]] to play for the county of Hampshire.",
            "He set about recruiting players [[3]] the new game.",
            "Within a few years, the game had taken hold [[4]] the city's elite.",
            "Researchers found references to games played well [[5]] 1894.",
            "The Bangu games involved factory workers rather [[6]] club members.",
            "Donohoe's matches, [[7]] contrast, point to a different route.",
            "Both stories, in [[8]] words, are part of the same history."
          ],
          answers: { 1: "to", 2: "enough", 3: "for", 4: "among", 5: "before", 6: "than", 7: "by", 8: "other" },
          why: {
            1: ["Seem to + verbo.", "Seem to + verb."],
            2: ["Good enough to.", "Good enough to."],
            3: ["Players for.", "Players for."],
            4: ["Among — entre (grupo).", "Among (a group)."],
            5: ["Well before — bem antes de.", "Well before."],
            6: ["Rather than.", "Rather than."],
            7: ["By contrast.", "By contrast."],
            8: ["In other words.", "In other words."]
          } },
        { lines: [
            "Miller was an [[1]] forward.",
            "SPAC was founded by British [[2]].",
            "The story has attracted [[3]].",
            "The Bangu detail is considered [[4]] by some historians.",
            "Miller gave the game structure and [[5]].",
            "Soccer became a [[6]] passion."
          ],
          hint: { 1: "ACCOMPLISH", 2: "PATRIOT", 3: "SCEPTIC", 4: "CRUX", 5: "CONTINUE", 6: "POPULATION" },
          answers: { 1: "accomplished", 2: "expatriates", 3: ["scepticism", "skepticism"], 4: "crucial", 5: "continuity", 6: "popular" },
          why: {
            1: ["Adjetivo — accomplished.", "Adjective — accomplished."],
            2: ["Ex- + patriate + -s.", "Ex- + patriate + -s."],
            3: ["Substantivo — scepticism (EUA: skepticism).", "Noun — scepticism (US: skepticism)."],
            4: ["Adjetivo — crucial.", "Adjective — crucial."],
            5: ["Substantivo — continuity.", "Noun — continuity."],
            6: ["Adjetivo — popular.", "Adjective — popular."]
          } },
        { lines: [
            ["Miller started recruiting players for the new game.", "SET", "Miller [[1]] players for the new game."],
            ["Within a few years, the game had become established among the elite.", "HOLD", "Within a few years, the game had [[2]] the elite."],
            ["Miller's claim is based not on being first but on building institutions.", "RESTS", "Miller's claim [[3]] being first."],
            ["The debate concerns the definition of a beginning more than dates.", "LESS", "The debate is [[4]] than about the definition of a beginning."],
            ["Miller was skilled enough to play for Hampshire.", "GOOD", "Miller was [[5]] play for Hampshire."]
          ],
          answers: {
            1: ["set about recruiting"],
            2: ["taken hold among"],
            3: ["does not rest on", "doesn't rest on"],
            4: ["less about dates"],
            5: ["good enough to"]
          },
          why: {
            1: ["Set about + -ing.", "Set about + -ing."],
            2: ["Take hold among.", "Take hold among."],
            3: ["Rest on (negativo).", "Rest on (negative)."],
            4: ["Less about X than about Y.", "Less about X than about Y."],
            5: ["Good enough to.", "Good enough to."]
          } }
      ]
    },
    C1: {
      text: `
<h2>Founders and diffusion: rethinking the origins of Brazilian soccer</h2>
<p>National sporting cultures tend to crystallize around founding figures, and in Brazil that role has long been assigned to Charles Miller. The outline of his story has the economy of a parable. Born in São Paulo in 1874 to a Scottish railway engineer, Miller was educated in Southampton, where he distinguished himself as a forward at county level; in 1894 he returned home with two balls and a set of rules, and on 14 April 1895, on open ground at Várzea do Carmo, he arranged a match between employees of the São Paulo Railway and the São Paulo Gas Company. Miller's side won 4–2, the São Paulo Athletic Club soon fielded a team, and in 1902 he was instrumental in launching the first São Paulo championship, the first official competition in the country.</p>
<p>The very tidiness of this narrative should give the historian pause. Origin stories tend to compress diffuse processes into a single dramatic gesture, and there is ample evidence that the game reached Brazil through several channels. Contemporary references suggest that British sailors kicked balls about in port cities, and that schools run by religious orders introduced ball games to their pupils decades before Miller's return. In the Rio de Janeiro suburb of Bangu, moreover, the Scottish dyer Thomas Donohoe is credited with organizing matches beside the textile mill where he worked in 1894 — matches whose participants were drawn from the factory floor rather than from an exclusive expatriate club.</p>
<p>To adjudicate between these claims purely on chronology, however, would be to miss the point. Miller's significance lies less in priority than in institutionalization. By importing codified rules and channelling enthusiasm into clubs, fixtures and a league, he furnished the game with the organizational scaffolding without which casual play rarely survives. That scaffolding initially reproduced the social hierarchy of the time: early São Paulo soccer was the preserve of the Anglo-Brazilian and local elite, played on private grounds and governed by gentlemanly codes of amateurism.</p>
<p>The Bangu matches, by contrast, foreshadowed the process that would ultimately define the sport in Brazil — its appropriation by workers, factory teams and the urban poor, who would transform an imported pastime into a vehicle of popular identity. Seen in this light, Miller and Donohoe represent not rival claimants but complementary moments in a single history: the one supplying structure, the other prefiguring diffusion. The enduring appeal of the Miller story may say as much about the desire for a clear point of origin as about the past itself.</p>`,
      vocab: [["to crystallize", "cristalizar-se"], ["economy (of a story)", "concisão, economia"], ["parable", "parábola"], ["to distinguish oneself", "destacar-se"], ["to field (a team)", "pôr em campo, escalar"], ["instrumental", "fundamental, decisivo"], ["tidiness", "arrumação, nitidez"], ["to give pause", "fazer hesitar"], ["diffuse", "difuso"], ["ample", "amplo, abundante"], ["to be credited with", "ter atribuído a si"], ["to adjudicate", "arbitrar, julgar"], ["chronology", "cronologia"], ["priority", "precedência, prioridade"], ["institutionalization", "institucionalização"], ["scaffolding", "andaime, estrutura de apoio"], ["preserve", "domínio exclusivo"], ["to foreshadow", "prenunciar"], ["appropriation", "apropriação"], ["claimant", "reivindicante"], ["to prefigure", "prefigurar"]],
      task: {
        pt: `<p>Escreva um ensaio curto, de 250 a 300 palavras, em inglês. Pergunta: \"As histórias de origem comprimem processos difusos num único gesto dramático.\" Discuta essa ideia usando a origem do futebol no Brasil e pelo menos um outro exemplo (de esporte, ciência ou cultura).</p><p>Considere por que as pessoas gostam de figuras fundadoras e conclua com sua posição. Use registro formal.</p>`,
        en: `<p>Write a short essay of 250 to 300 words in English. Question: "Origin stories compress diffuse processes into a single dramatic gesture." Discuss this idea using the origin of soccer in Brazil and at least one other example (from sport, science or culture).</p><p>Consider why people like founding figures and end with your position. Use a formal register.</p>` },
      about: "on whether origin stories oversimplify how sports and ideas spread",
      ex: [
        [
          ["The author says Miller's story has \"the economy of a parable\" because it is ___.", ["simple and neatly structured", "about money", "religious"], "Simples e bem estruturada.", "Simple and neatly structured."],
          ["The tidiness of the narrative should make historians ___.", ["cautious", "confident", "angry"], "Cautelosos.", "Cautious."],
          ["Donohoe's players came from ___.", ["the factory floor", "an expatriate club", "a religious school"], "Do chão de fábrica.", "The factory floor."],
          ["According to the author, Miller's significance lies in ___.", ["institutionalization", "being first", "playing well"], "Institucionalização.", "Institutionalization."],
          ["Early São Paulo soccer ___.", ["reproduced the social hierarchy", "was open to everyone", "was played only by workers"], "Reproduzia a hierarquia social.", "Reproduced the social hierarchy."],
          ["The final sentence suggests the Miller story's appeal reflects ___.", ["a desire for a clear origin", "proven historical facts", "Donohoe's failure"], "O desejo de uma origem clara.", "A desire for a clear origin."]
        ],
        { lines: [
            "In Brazil, that role has long been assigned [[1]] Charles Miller.",
            "He was instrumental [[2]] launching the first championship.",
            "Origin stories tend [[3]] compress diffuse processes into a single gesture.",
            "There is ample evidence that the game reached Brazil [[4]] several channels.",
            "Donohoe is credited [[5]] organizing matches beside the mill.",
            "Miller's significance lies less in priority [[6]] in institutionalization.",
            "Casual play rarely survives [[7]] organizational scaffolding.",
            "Seen [[8]] this light, they are complementary moments in a single history."
          ],
          answers: { 1: "to", 2: "in", 3: "to", 4: "through", 5: "with", 6: "than", 7: "without", 8: "in" },
          why: {
            1: ["Assign to.", "Assign to."],
            2: ["Instrumental in + -ing.", "Instrumental in + -ing."],
            3: ["Tend to + verbo.", "Tend to + verb."],
            4: ["Through channels.", "Through channels."],
            5: ["Be credited with.", "Be credited with."],
            6: ["Less X than Y.", "Less X than Y."],
            7: ["Without — sem.", "Without."],
            8: ["Seen in this light.", "Seen in this light."]
          } },
        { lines: [
            "Miller [[1]] himself as a forward at county level.",
            "Origin stories compress [[2]] processes.",
            "Miller's significance lies in [[3]].",
            "Early soccer was the [[4]] of the elite.",
            "Workers' [[5]] of the game transformed it.",
            "Miller and Donohoe were not rival [[6]]."
          ],
          hint: { 1: "DISTINCTION", 2: "DIFFUSION", 3: "INSTITUTION", 4: "PRESERVATION", 5: "APPROPRIATE", 6: "CLAIM" },
          answers: { 1: "distinguished", 2: "diffuse", 3: ["institutionalization", "institutionalisation"], 4: "preserve", 5: "appropriation", 6: "claimants" },
          why: {
            1: ["Verbo — distinguished.", "Verb — distinguished."],
            2: ["Adjetivo — diffuse.", "Adjective — diffuse."],
            3: ["Substantivo — institutionalization.", "Noun — institutionalization."],
            4: ["Substantivo — preserve (domínio exclusivo).", "Noun — preserve."],
            5: ["Substantivo — appropriation.", "Noun — appropriation."],
            6: ["Substantivo plural — claimants.", "Plural noun — claimants."]
          } },
        { lines: [
            ["Miller played a key role in launching the first championship.", "INSTRUMENTAL", "Miller [[1]] launching the first championship."],
            ["The neatness of the narrative should make historians hesitate.", "PAUSE", "The neatness of the narrative should [[2]]."],
            ["People say that Donohoe organized matches beside the mill.", "CREDITED", "Donohoe [[3]] organizing matches beside the mill."],
            ["Miller is important for institutionalization rather than for being first.", "LIES", "Miller's importance [[4]] than in institutionalization."],
            ["At first, soccer was played only by the elite.", "PRESERVE", "At first, soccer [[5]] the elite."]
          ],
          answers: {
            1: ["was instrumental in"],
            2: ["give historians pause"],
            3: ["is credited with"],
            4: ["lies less in priority", "lies less in being first"],
            5: ["was the preserve of"]
          },
          why: {
            1: ["Be instrumental in.", "Be instrumental in."],
            2: ["Give sb pause.", "Give sb pause."],
            3: ["Be credited with.", "Be credited with."],
            4: ["Lie less in X than in Y.", "Lie less in X than in Y."],
            5: ["Be the preserve of.", "Be the preserve of."]
          } }
      ]
    }
  }
};
