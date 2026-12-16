export default {
  set: "pokemon-go", area: "entretenimento", icon: "📱", order: 1091, year: 2016,
  title: "Gotta Walk Them All",
  sub: { pt: "Pokémon Go e o verão em que o mundo saiu à rua para jogar (2016)", en: "Pokémon Go and the summer the world went outside to play (2016)" },
  sum: { pt: "Em julho de 2016, um jogo de celular fez milhões de pessoas saírem de casa para caçar criaturas virtuais em praças, parques e calçadas. O Pokémon Go, da empresa Niantic, usava GPS e realidade aumentada e bateu recordes: foi o aplicativo mais baixado numa semana de lançamento e arrecadou mais de 200 milhões de dólares no primeiro mês. O texto explica como ele foi criado, por que fez tanto sucesso e o que ensinou ao mercado.", en: "In July 2016, a mobile game sent millions of people out of their homes to hunt virtual creatures in squares, parks and on pavements. Pokémon Go, from the company Niantic, used GPS and augmented reality and broke records: it was the most downloaded app in a launch week and earned more than 200 million dollars in its first month. The text explains how it was created, why it was so successful and what it taught the industry." },
  tags: ["entertainment", "entretenimento", "games", "jogos", "Pokémon Go", "Niantic", "augmented reality", "realidade aumentada", "mobile games", "GPS", "apps", "aplicativos", "walking", "social", "technology"],
  pro: "entertainment professional",
  about: "about the success of Pokémon Go",
  vocabCheck: "Check my games and technology vocabulary: tell me if any term would sound wrong or unusual to an English-speaking games journalist, and suggest the standard term.",
  styleCheck: "Comment on register and style: point out phrases that sound unnatural, too informal or translated from Portuguese, and suggest how an entertainment magazine would phrase them.",
  sources: [
    ["Guinness World Records — Pokémon Go catches five world records (2016)", "https://www.guinnessworldrecords.com/news/2016/8/pokemon-go-catches-five-world-records-439327"],
    ["TechCrunch — Pokémon Go passed 100 million installs over the weekend (2016)", "https://techcrunch.com/2016/08/01/pokemon-go-passed-100-million-installs-over-the-weekend/"],
    ["Fortune / VentureBeat — Pokémon Go tops $1 billion in revenue (2017)", "https://dc.fortune.com/2017/02/01/pokemon-go-tops-1-billion-in-revenue/"],
    ["PocketGamer.biz — One year on: how Pokémon Go has proved it's more than just a fad (2017)", "https://www.pocketgamer.biz/one-year-on-how-pokemon-go-has-proved-its-more-than-just-a-fad"],
  ],
  levels: {
    A2: {
      text: `
<h2>A game in the street</h2>
<p>In July 2016, something strange happened in cities around the world. Groups of people walked around parks and streets, looking at their phones and shouting with excitement. They were playing Pokémon Go.</p>
<p>Pokémon Go is a game for mobile phones. It uses GPS and the phone's camera. When you walk in the real world, little creatures called Pokémon appear on your screen, as if they are in the street in front of you. You throw a ball to catch them. Some special places, like monuments and churches, are "PokéStops", where you get free items.</p>
<p>The game came out on 6 July 2016 in the United States, Australia and New Zealand. It was free to download. In the first week, people downloaded it more than any app before. In its first month, it made more than 200 million dollars, because some players paid for extra items.</p>
<p>Many people liked the game because it made them walk and meet other players. But there were problems too: some players did not look where they were going! Today, millions of people still play it.</p>`,
      vocab: [["strange", "estranho"], ["to walk around", "andar por aí"], ["to shout", "gritar"], ["excitement", "empolgação"], ["mobile phone", "celular"], ["camera", "câmera"], ["real world", "mundo real"], ["creature", "criatura"], ["screen", "tela"], ["to throw", "jogar, lançar"], ["to catch", "pegar, capturar"], ["monument", "monumento"], ["item", "item"], ["to come out", "ser lançado"], ["to download", "baixar"], ["player", "jogador"]],
      task: {
        pt: `<p>Escreva de 3 a 5 frases em inglês sobre o texto. Explique como o jogo funciona e por que ele fez sucesso. Diga se você já jogou um jogo no celular e qual.</p><p>Use o presente simples: <i>you walk, you catch, it uses</i>.</p>`,
        en: `<p>Write 3 to 5 sentences in English about the text. Explain how the game works and why it was successful. Say if you have played a mobile game and which one.</p><p>Use the present simple: <i>you walk, you catch, it uses</i>.</p>` },
      ex: [
        [
          ["Pokémon Go uses ___.", ["GPS and the phone's camera", "a TV and a console", "a computer mouse"], "GPS e a câmera do celular.", "GPS and the phone's camera."],
          ["To catch a Pokémon, you ___.", ["throw a ball", "send a message", "call a friend"], "Joga uma bola.", "Throw a ball."],
          ["PokéStops are often ___.", ["monuments and churches", "people's houses", "schools only"], "Monumentos e igrejas.", "Monuments and churches."],
          ["The game came out first in ___.", ["the US, Australia and New Zealand", "Japan", "Brazil"], "EUA, Austrália e Nova Zelândia.", "The US, Australia and New Zealand."],
          ["One problem was that some players ___.", ["did not look where they were going", "paid too little", "could not download it"], "Não olhavam por onde andavam.", "Did not look where they were going."]
        ],
        [
          ["The glass part of a phone where you see images is the ___.", ["screen", "camera", "item"], "Screen — tela.", "Screen."],
          ["To get an app on your phone from the internet is to ___ it.", ["download", "throw", "shout"], "Download — baixar.", "Download."],
          ["A person who plays a game is a ___.", ["player", "monument", "creature"], "Player — jogador.", "Player."],
          ["To take something that is moving is to ___ it.", ["catch", "walk", "come out"], "Catch — pegar.", "Catch."],
          ["A strong feeling of happiness and enthusiasm is ___.", ["excitement", "camera", "problem"], "Excitement — empolgação.", "Excitement."]
        ],
        { lines: [
            "People walked around looking at their [[1]].",
            "The game uses GPS and the phone's [[2]].",
            "Pokémon appear on your [[3]].",
            "You throw a ball to [[4]] them.",
            "The game was free to [[5]].",
            "Many people liked it because it made them [[6]]."
          ],
          bank: ["phones", "camera", "screen", "catch", "download", "walk", "books", "radio", "sleep"],
          answers: { 1: "phones", 2: "camera", 3: "screen", 4: "catch", 5: "download", 6: "walk" },
          why: {
            1: ["Phones — celulares.", "Phones."],
            2: ["Camera — câmera.", "Camera."],
            3: ["Screen — tela.", "Screen."],
            4: ["Catch — capturar.", "Catch."],
            5: ["Download — baixar.", "Download."],
            6: ["Make someone walk.", "Make someone walk."]
          } },
        { id: "as-if-when", title: "When, While, As If",
          ipt: "Escolha a palavra certa: when (quando), while (enquanto) ou as if (como se).",
          ien: "Choose the correct word: when, while or as if.",
          lines: [
            "Pokémon appear [[1]] you walk near them.",
            "They look [[2]] they are really in the street.",
            "Some players crossed the street [[3]] they were looking at their phones.",
            "[[4]] the game came out, servers had problems.",
            "Friends talked [[5]] they were waiting at a PokéStop."
          ],
          opts: { 1: ["when", "as if", "while if"], 2: ["as if", "when", "while"], 3: ["while", "as if", "if"], 4: ["When", "As if", "While if"], 5: ["while", "as if", "if"] },
          answers: { 1: "when", 2: "as if", 3: "while", 4: "When", 5: "while" },
          why: {
            1: ["Quando — when.", "When."],
            2: ["Como se — as if.", "As if."],
            3: ["Enquanto — while.", "While."],
            4: ["Quando — When.", "When."],
            5: ["Enquanto — while.", "While."]
          } }
      ]
    },
    B1: {
      text: `
<h2>How Pokémon Go took over the world</h2>
<p>Pokémon Go was released on 6 July 2016 in the United States, Australia and New Zealand, and within days it had become a global phenomenon. The game was developed by Niantic, a company that began as a project inside Google, in partnership with Nintendo and The Pokémon Company. It combined one of the most popular entertainment brands in the world with location-based technology.</p>
<p>The idea was simple. Using GPS, the game places virtual creatures on a map of the real world. Players have to walk to find them and, with augmented reality, can see them through their phone's camera as if they were standing on the pavement. Real landmarks such as statues, murals and churches became "PokéStops", where players collect items, or "Gyms", where they battle. Many of these locations came from Ingress, an earlier Niantic game whose players had submitted interesting places for years.</p>
<p>The response was enormous. According to research firm Sensor Tower, the game had 7.2 million downloads on Apple's App Store in its first week, far more than any earlier app. By early August it had passed 100 million installs worldwide, and in its first month it earned about 206 million dollars, a world record for a mobile game. The game itself was free; the money came from players who bought extra items. Within seven months, its revenue had passed 1 billion dollars.</p>
<p>The game also had social effects. People who rarely exercised walked several kilometres a day, and strangers met in parks to play together. Businesses near PokéStops saw more customers. However, there were also concerns about safety, as some players were distracted near traffic, and about players entering private or inappropriate places. Although the number of players fell after the first summer, Pokémon Go continued to earn hundreds of millions of dollars a year and showed that augmented reality could reach a mass audience.</p>`,
      vocab: [["to release", "lançar"], ["phenomenon", "fenômeno"], ["to develop", "desenvolver"], ["partnership", "parceria"], ["brand", "marca"], ["location-based", "baseado em localização"], ["virtual", "virtual"], ["augmented reality", "realidade aumentada"], ["pavement", "calçada"], ["landmark", "ponto de referência"], ["mural", "mural"], ["to battle", "batalhar"], ["to submit", "enviar, submeter"], ["install", "instalação"], ["revenue", "receita"], ["to exercise", "exercitar-se"], ["stranger", "desconhecido"], ["distracted", "distraído"], ["inappropriate", "inadequado"], ["mass audience", "público de massa"]],
      task: {
        pt: `<p>Escreva um parágrafo de 80 a 120 palavras em inglês. Explique, com as suas palavras, por que o Pokémon Go fez tanto sucesso. Termine com a sua opinião: jogos que fazem as pessoas saírem de casa são mais saudáveis que os outros, ou também trazem riscos? Por quê?</p><p>Dica: use conectores como <i>because, also, however, on the other hand</i>.</p>`,
        en: `<p>Write a paragraph of 80 to 120 words in English. Explain, in your own words, why Pokémon Go was so successful. End with your opinion: are games that make people go outside healthier than others, or do they also bring risks? Why?</p><p>Tip: use linking words such as <i>because, also, however, on the other hand</i>.</p>` },
      ex: [
        [
          ["Niantic began as ___.", ["a project inside Google", "a Japanese toy company", "a phone maker"], "Um projeto dentro do Google.", "A project inside Google."],
          ["Many PokéStop locations came from ___.", ["an earlier game called Ingress", "government maps", "Pokémon cards"], "Um jogo anterior chamado Ingress.", "An earlier game called Ingress."],
          ["In its first month, the game earned about ___.", ["206 million dollars", "20 million dollars", "2 billion dollars"], "206 milhões de dólares.", "206 million dollars."],
          ["The game's money came from ___.", ["players buying extra items", "the download price", "advertising only"], "Jogadores comprando itens extras.", "Players buying extra items."],
          ["One concern about the game was ___.", ["players being distracted near traffic", "players walking too little", "the game being too expensive"], "Jogadores distraídos perto do trânsito.", "Distraction near traffic."]
        ],
        { title: "Games Vocabulary in Context",
          lines: [
            "Pokémon Go became a global [[1]].",
            "The game uses [[2]]-based technology.",
            "With augmented [[3]], creatures seem to be on the street.",
            "Statues and murals became important [[4]] in the game.",
            "By August, it had passed 100 million [[5]].",
            "Some players were [[6]] near traffic."
          ],
          bank: ["phenomenon", "location", "reality", "landmarks", "installs", "distracted", "failure", "music", "careful"],
          answers: { 1: "phenomenon", 2: "location", 3: "reality", 4: "landmarks", 5: "installs", 6: "distracted" },
          why: {
            1: ["Phenomenon — fenômeno.", "Phenomenon."],
            2: ["Location-based — baseado em localização.", "Location-based."],
            3: ["Augmented reality.", "Augmented reality."],
            4: ["Landmarks — pontos de referência.", "Landmarks."],
            5: ["Installs — instalações.", "Installs."],
            6: ["Distracted — distraídos.", "Distracted."]
          } },
        { lines: [
            "The game was a huge global [[1]].",
            "Niantic worked in [[2]] with Nintendo.",
            "The creatures are not real; they are [[3]].",
            "The game's [[4]] passed 1 billion dollars.",
            "Some players entered [[5]] places.",
            "The game reached an [[6]] number of people."
          ],
          hint: { 1: "SUCCEED", 2: "PARTNER", 3: "VIRTUE", 4: "REVENUES", 5: "APPROPRIATE", 6: "ENORMOUSLY" },
          answers: { 1: "success", 2: "partnership", 3: "virtual", 4: "revenue", 5: "inappropriate", 6: "enormous" },
          why: {
            1: ["Substantivo — success.", "Noun — success."],
            2: ["Substantivo — partnership.", "Noun — partnership."],
            3: ["Adjetivo — virtual.", "Adjective — virtual."],
            4: ["Singular — revenue.", "Singular — revenue."],
            5: ["In- + appropriate.", "In- + appropriate."],
            6: ["Adjetivo — enormous.", "Adjective — enormous."]
          } },
        [
          ["Combining a famous brand with new technology probably ___.", ["attracted both fans and new users", "confused players", "reduced downloads"], "Atraiu fãs e novos usuários.", "Attracted fans and new users."],
          ["Using locations from Ingress helped Niantic because ___.", ["it already had a large database of places", "Ingress was more popular", "it was cheaper to advertise"], "Já tinha um grande banco de lugares.", "It already had a database of places."],
          ["The fact that the game was free suggests that ___.", ["most players never paid", "it lost money", "it was a charity"], "A maioria nunca pagou.", "Most players never paid."],
          ["The last sentence suggests that Pokémon Go ___.", ["proved augmented reality could be popular", "ended augmented reality", "was a failure"], "Provou que a realidade aumentada podia ser popular.", "Proved AR could be popular."]
        ]
      ]
    },
    B2: {
      text: `
<h2>The summer the world went outside</h2>
<p>Few launches in the history of entertainment have produced scenes quite like those of July 2016. Within days of the release of Pokémon Go on 6 July in the United States, Australia and New Zealand, crowds were gathering in parks and plazas, eyes fixed on their phones, in pursuit of creatures that existed only on their screens. The game, developed by Niantic in partnership with Nintendo and The Pokémon Company, had turned the physical world into a playing field.</p>
<p>Its success rested on an unusual combination of assets. The first was a brand with two decades of affection behind it. The second was a technological foundation built quietly over several years: Niantic, which had begun as a start-up within Google, had already launched a location-based game, Ingress, whose players had submitted and verified millions of points of interest around the world. These landmarks became the PokéStops and Gyms of the new game, giving it a ready-made map from day one. Finally, the mechanics were deliberately simple. Players walked to encounter creatures, flicked a ball across the screen to catch them and, via augmented reality, could see them superimposed on their surroundings.</p>
<p>The commercial results were staggering. Pokémon Go was downloaded 7.2 million times on Apple's App Store in its first week, an all-time record, passed 100 million installs worldwide within a month and generated around $206.5 million in that first month, according to data cited by Guinness World Records. Because the game was free to play, this revenue came entirely from in-app purchases. Within roughly seven months, spending had passed $1 billion.</p>
<p>The phenomenon also raised questions that went beyond gaming. Researchers noted measurable increases in physical activity among players, and small businesses near PokéStops reported a surge in visitors. At the same time, authorities warned about distracted pedestrians and drivers, and some memorials and private properties asked to be removed from the map. Although the initial frenzy subsided, the game remained one of the highest-earning mobile titles for years. Its lasting legacy may be conceptual: it demonstrated that digital play could be woven into public space, for better and for worse.</p>`,
      vocab: [["plaza", "praça"], ["in pursuit of", "em busca de"], ["playing field", "campo de jogo"], ["asset", "trunfo, ativo"], ["foundation", "base"], ["to verify", "verificar"], ["point of interest", "ponto de interesse"], ["ready-made", "pronto"], ["mechanics", "mecânica (de jogo)"], ["to flick", "dar um peteleco, deslizar"], ["superimposed", "sobreposto"], ["surroundings", "arredores"], ["staggering", "espantoso"], ["all-time record", "recorde absoluto"], ["in-app purchase", "compra no aplicativo"], ["surge", "aumento repentino"], ["pedestrian", "pedestre"], ["memorial", "memorial"], ["frenzy", "frenesi"], ["to subside", "diminuir"], ["to weave into", "entrelaçar em"]],
      task: {
        pt: `<p>Escreva de 150 a 200 palavras em inglês, em dois parágrafos.</p><ol><li>Explique, como num artigo de revista de tecnologia, os três trunfos que fizeram o Pokémon Go dar certo.</li><li>Discuta os efeitos positivos e negativos de levar jogos digitais para o espaço público.</li></ol>`,
        en: `<p>Write 150 to 200 words in English, in two paragraphs.</p><ol><li>Explain, as in a technology magazine article, the three assets that made Pokémon Go work.</li><li>Discuss the positive and negative effects of bringing digital games into public space.</li></ol>` },
      ex: [
        [
          ["The author says the game turned the physical world into ___.", ["a playing field", "a museum", "an office"], "Um campo de jogo.", "A playing field."],
          ["The game had a ready-made map because ___.", ["Ingress players had submitted millions of locations", "Google gave it its maps", "players drew them"], "Jogadores de Ingress tinham enviado milhões de locais.", "Ingress players had submitted locations."],
          ["The game's revenue came entirely from ___.", ["in-app purchases", "the purchase price", "TV ads"], "Compras dentro do aplicativo.", "In-app purchases."],
          ["Some memorials asked ___.", ["to be removed from the map", "for more players", "for money"], "Para ser retirados do mapa.", "To be removed from the map."],
          ["The game's lasting legacy may be showing that ___.", ["digital play can be woven into public space", "AR is useless", "mobile games are dying"], "O jogo digital pode ser integrado ao espaço público.", "Digital play can be woven into public space."]
        ],
        { lines: [
            "Few launches have produced scenes quite [[1]] those of July 2016.",
            "Crowds gathered in pursuit [[2]] virtual creatures.",
            "Its success rested [[3]] an unusual combination of assets.",
            "Niantic had begun as a start-up [[4]] Google.",
            "The landmarks gave it a ready-made map from day [[5]].",
            "Creatures were superimposed [[6]] their surroundings.",
            "Spending had passed $1 billion [[7]] roughly seven months.",
            "Digital play could be woven [[8]] public space."
          ],
          answers: { 1: "like", 2: "of", 3: "on", 4: "within", 5: "one", 6: "on", 7: "within", 8: "into" },
          why: {
            1: ["Like — como.", "Like."],
            2: ["In pursuit of.", "In pursuit of."],
            3: ["Rest on.", "Rest on."],
            4: ["Within — dentro de.", "Within."],
            5: ["From day one.", "From day one."],
            6: ["Superimposed on.", "Superimposed on."],
            7: ["Within + período.", "Within + period."],
            8: ["Weave into.", "Weave into."]
          } },
        { lines: [
            "The brand was one of Niantic's key [[1]].",
            "Players had [[2]] millions of locations.",
            "The commercial results were [[3]].",
            "Researchers found [[4]] increases in activity.",
            "Many [[5]] were distracted by the game.",
            "The initial [[6]] eventually subsided."
          ],
          hint: { 1: "ASSET", 2: "VERIFICATION", 3: "STAGGER", 4: "MEASURE", 5: "PEDESTRIAN", 6: "FRENZIED" },
          answers: { 1: "assets", 2: "verified", 3: "staggering", 4: "measurable", 5: "pedestrians", 6: "frenzy" },
          why: {
            1: ["Plural — assets.", "Plural — assets."],
            2: ["Particípio — verified.", "Past participle — verified."],
            3: ["Adjetivo -ing — staggering.", "-ing adjective — staggering."],
            4: ["Adjetivo — measurable.", "Adjective — measurable."],
            5: ["Plural — pedestrians.", "Plural — pedestrians."],
            6: ["Substantivo — frenzy.", "Noun — frenzy."]
          } },
        { lines: [
            ["The game's success depended on several assets.", "RESTED", "The game's success [[1]] several assets."],
            ["Crowds were looking for creatures that existed only on screens.", "PURSUIT", "Crowds were [[2]] creatures that existed only on screens."],
            ["The game had a map ready from the very first day.", "ONE", "The game had a ready-made map [[3]]."],
            ["The initial excitement eventually became less intense.", "SUBSIDED", "The initial frenzy [[4]]."],
            ["The game showed that digital play could become part of public space.", "WOVEN", "Digital play could [[5]] public space."]
          ],
          answers: {
            1: ["rested on"],
            2: ["in pursuit of"],
            3: ["from day one"],
            4: ["eventually subsided"],
            5: ["be woven into"]
          },
          why: {
            1: ["Rest on.", "Rest on."],
            2: ["In pursuit of.", "In pursuit of."],
            3: ["From day one.", "From day one."],
            4: ["Subside — diminuir.", "Subside."],
            5: ["Passiva — be woven into.", "Passive — be woven into."]
          } }
      ]
    },
    C1: {
      text: `
<h2>Pokémon Go and the gamification of public space</h2>
<p>Most entertainment is consumed in private: on sofas, in cinemas, behind screens. Pokémon Go, released by Niantic on 6 July 2016 in collaboration with Nintendo and The Pokémon Company, inverted that relationship by making the street the medium. Within weeks, parks, plazas and waterfronts across the world were populated by players pursuing creatures visible only through their phones — a spectacle that made the game as much a social phenomenon as a commercial one.</p>
<p>Its rapid ascent is often attributed to the enduring appeal of the Pokémon franchise, but that explanation is incomplete. The decisive advantage was infrastructural. Niantic, spun out of Google, had previously operated Ingress, a location-based game whose players had spent years submitting and validating points of interest — murals, statues, churches, historical markers — worldwide. That crowdsourced geography supplied the new game's PokéStops and Gyms at launch, sparing it the cold-start problem that afflicts most location-based services. Layered onto this were deliberately accessible mechanics and a light use of augmented reality, which superimposed creatures on the camera view and lent the experience its novelty.</p>
<p>The commercial record was unprecedented. The game registered 7.2 million downloads on Apple's App Store in its first week, an all-time high, surpassed 100 million installs within a month and generated roughly $206.5 million in that first month, a figure recognized by Guinness World Records. As a free-to-play title, it derived all of that revenue from optional in-app purchases, and its cumulative spending exceeded $1 billion within about seven months.</p>
<p>The game's broader significance lies in the questions it raised about the governance of shared space. Studies recorded modest but real increases in players' physical activity, and businesses near popular locations benefited from new foot traffic. Yet the overlay of a commercial game onto public and private places provoked conflicts its designers had scarcely anticipated: concerns about distracted pedestrians and drivers, complaints from memorial sites that found themselves designated as play locations, and debates over who has the right to assign digital meaning to physical places. As augmented-reality technologies mature, these questions are unlikely to disappear. Pokémon Go may be remembered less as a passing craze than as an early, revealing experiment in what happens when the virtual and the civic begin to overlap.</p>`,
      vocab: [["to invert", "inverter"], ["medium", "meio"], ["waterfront", "orla"], ["to populate", "povoar"], ["ascent", "ascensão"], ["franchise", "franquia"], ["infrastructural", "de infraestrutura"], ["to spin out of", "surgir como derivado de"], ["to validate", "validar"], ["historical marker", "placa histórica"], ["crowdsourced", "colaborativo (feito pelo público)"], ["cold-start problem", "problema de partida a frio"], ["to afflict", "afligir"], ["novelty", "novidade"], ["cumulative", "cumulativo"], ["governance", "governança"], ["foot traffic", "fluxo de pedestres"], ["overlay", "sobreposição"], ["to designate", "designar"], ["civic", "cívico"], ["to overlap", "sobrepor-se"]],
      task: {
        pt: `<p>Escreva um ensaio curto, de 250 a 300 palavras, em inglês. Pergunta: empresas de tecnologia devem poder usar lugares públicos e históricos em jogos e aplicativos sem pedir permissão? Quem deve decidir?</p><p>Apresente os dois lados, use o caso Pokémon Go como exemplo, considere ao menos um contra-argumento e conclua com uma posição clara. Use registro formal.</p>`,
        en: `<p>Write a short essay of 250 to 300 words in English. Question: should technology companies be allowed to use public and historic places in games and apps without asking for permission? Who should decide?</p><p>Present both sides, use the Pokémon Go case as an example, address at least one counterargument and end with a clear position. Use a formal register.</p>` },
      about: "on whether tech companies may use public places in games without permission",
      ex: [
        [
          ["The author says Pokémon Go \"inverted that relationship\" by ___.", ["making the street the medium", "making games private", "replacing cinemas"], "Fazer da rua o meio.", "Making the street the medium."],
          ["The decisive advantage is described as ___.", ["infrastructural", "artistic", "financial"], "De infraestrutura.", "Infrastructural."],
          ["The \"cold-start problem\" refers to ___.", ["lacking initial data at launch", "cold weather", "slow phones"], "Falta de dados iniciais no lançamento.", "Lacking initial data at launch."],
          ["As a free-to-play title, the game earned money from ___.", ["optional in-app purchases", "subscriptions", "ticket sales"], "Compras opcionais no aplicativo.", "Optional in-app purchases."],
          ["Memorial sites complained because they ___.", ["were designated as play locations", "lost visitors", "were closed"], "Foram designados como locais de jogo.", "Were designated as play locations."],
          ["The author suggests Pokémon Go should be seen as ___.", ["an early experiment in mixing the virtual and the civic", "a simple fad", "a failure"], "Um experimento pioneiro de mistura do virtual com o cívico.", "An early experiment."]
        ],
        { lines: [
            "Pokémon Go inverted that relationship [[1]] making the street the medium.",
            "Its ascent is often attributed [[2]] the franchise's appeal.",
            "Niantic had been spun out [[3]] Google.",
            "The geography spared it the cold-start problem that afflicts most location-based [[4]].",
            "Mechanics were layered [[5]] this infrastructure.",
            "It derived all of its revenue [[6]] in-app purchases.",
            "The conflicts were ones its designers had [[7]] anticipated.",
            "It may be remembered less as a craze [[8]] as an experiment."
          ],
          answers: { 1: "by", 2: "to", 3: "of", 4: "services", 5: "onto", 6: "from", 7: "scarcely", 8: "than" },
          why: {
            1: ["By + -ing.", "By + -ing."],
            2: ["Attribute to.", "Attribute to."],
            3: ["Spin out of.", "Spin out of."],
            4: ["Location-based services.", "Location-based services."],
            5: ["Layer onto.", "Layer onto."],
            6: ["Derive from.", "Derive from."],
            7: ["Scarcely — mal, quase não.", "Scarcely."],
            8: ["Less X than Y.", "Less X than Y."]
          } },
        { lines: [
            "The game's [[1]] was remarkably rapid.",
            "Players had [[2]] millions of points of interest.",
            "The map was entirely [[3]].",
            "Augmented reality gave the game its [[4]].",
            "Its [[5]] spending passed $1 billion.",
            "The game raised questions of [[6]]."
          ],
          hint: { 1: "ASCEND", 2: "VALID", 3: "CROWD", 4: "NOVEL", 5: "CUMULATE", 6: "GOVERN" },
          answers: { 1: "ascent", 2: "validated", 3: "crowdsourced", 4: "novelty", 5: "cumulative", 6: "governance" },
          why: {
            1: ["Substantivo — ascent.", "Noun — ascent."],
            2: ["Verbo no particípio — validated.", "Past participle — validated."],
            3: ["Adjetivo — crowdsourced.", "Adjective — crowdsourced."],
            4: ["Substantivo — novelty.", "Noun — novelty."],
            5: ["Adjetivo — cumulative.", "Adjective — cumulative."],
            6: ["Substantivo — governance.", "Noun — governance."]
          } },
        { lines: [
            ["People often say the game's rise came from the franchise's appeal.", "ATTRIBUTED", "The game's rise [[1]] the franchise's appeal."],
            ["Niantic originally came out of Google.", "SPUN", "Niantic [[2]] Google."],
            ["The crowdsourced map saved the game from the cold-start problem.", "SPARED", "The crowdsourced map [[3]] the cold-start problem."],
            ["Its designers had hardly expected these conflicts.", "SCARCELY", "Its designers [[4]] these conflicts."],
            ["It may be remembered more as an experiment than as a craze.", "LESS", "It may be remembered [[5]] craze than as an experiment."]
          ],
          answers: {
            1: ["is often attributed to"],
            2: ["was spun out of", "had been spun out of"],
            3: ["spared the game"],
            4: ["had scarcely anticipated", "had scarcely expected"],
            5: ["less as a passing", "less as a"]
          },
          why: {
            1: ["Passiva — be attributed to.", "Passive — be attributed to."],
            2: ["Passiva — spin out of.", "Passive — spin out of."],
            3: ["Spare + objeto.", "Spare + object."],
            4: ["Had scarcely + particípio.", "Had scarcely + past participle."],
            5: ["Less as X than as Y.", "Less as X than as Y."]
          } }
      ]
    }
  }
};
