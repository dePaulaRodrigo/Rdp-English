export default {
  set: "tacoma-narrows", area: "engenharia", icon: "🌬️", order: 231, year: 1940,
  title: "Galloping Gertie",
  sub: { pt: "O colapso da ponte de Tacoma Narrows (1940) e a aerodinâmica das pontes", en: "The Tacoma Narrows Bridge collapse (1940) and bridge aerodynamics" },
  sum: { pt: "Quatro meses depois de inaugurada, em 7 de novembro de 1940, a ponte de Tacoma Narrows, nos Estados Unidos, começou a torcer com um vento moderado e desabou. O colapso foi filmado e se tornou o caso mais famoso de falha estrutural do século XX. O texto explica o que deu errado, desfaz o mito da \"ressonância\" e mostra como o desastre mudou o projeto de pontes.", en: "Four months after it opened, on 7 November 1940, the Tacoma Narrows Bridge in the United States began to twist in a moderate wind and collapsed. The collapse was filmed and became the most famous structural failure of the twentieth century. The text explains what went wrong, corrects the \"resonance\" myth and shows how the disaster changed bridge design." },
  tags: ["engineering", "engenharia", "civil engineering", "engenharia civil", "bridge", "ponte", "Tacoma Narrows", "aerodynamics", "aerodinâmica", "flutter", "resonance", "ressonância", "structural failure", "falha estrutural", "wind tunnel"],
  pro: "engineer",
  about: "about the collapse of the Tacoma Narrows Bridge",
  vocabCheck: "Check my engineering vocabulary: tell me if any term would sound wrong or unusual to an English-speaking structural engineer, and suggest the standard term.",
  styleCheck: "Comment on register and style: point out phrases that sound unnatural, too informal or translated from Portuguese, and suggest how an engineering publication would phrase them.",
  sources: [
    ["Washington State Department of Transportation — Tacoma Narrows Bridge history", "https://www.wsdot.wa.gov/tnbhistory/"],
    ["Billah, K. Y.; Scanlan, R. H. — Resonance, Tacoma Narrows bridge failure, and undergraduate physics textbooks (American Journal of Physics, 1991)", "https://doi.org/10.1119/1.16590"],
    ["University of Washington Libraries — Tacoma Narrows Bridge collapse collection", "https://digitalcollections.lib.washington.edu/digital/collection/farquharson"],
  ],
  levels: {
    A2: {
      text: `
<h2>The bridge that danced</h2>
<p>In July 1940, a new bridge opened near Tacoma, in the state of Washington, in the United States. It was a long suspension bridge, very thin and elegant. But there was a problem: when the wind blew, the road went up and down like a wave. Drivers called the bridge "Galloping Gertie". Some people even crossed it for fun.</p>
<p>On the morning of 7 November 1940, the wind was strong, about 65 kilometers per hour. Suddenly, the bridge started to move in a new way: it twisted from side to side. A man had to leave his car on the bridge and walk back. Scientists and photographers came to watch. After about an hour, a big part of the road broke and fell into the water.</p>
<p>Nobody died, but a dog that was in the car was lost. The collapse was filmed, and millions of people have seen the video.</p>
<p>Why did it happen? The bridge was too thin and too flexible, and engineers did not understand the effect of wind on long bridges. After the disaster, engineers started to test bridge models in wind tunnels. A new, stronger bridge opened in the same place in 1950.</p>`,
      vocab: [["to open", "inaugurar, abrir"], ["thin", "fino, esbelto"], ["to blow", "soprar"], ["wave", "onda"], ["driver", "motorista"], ["for fun", "por diversão"], ["to twist", "torcer"], ["side to side", "de um lado para o outro"], ["to break", "quebrar"], ["to fall", "cair"], ["collapse", "colapso, desabamento"], ["flexible", "flexível"], ["disaster", "desastre"], ["wind tunnel", "túnel de vento"]],
      task: {
        pt: `<p>Escreva de 3 a 5 frases em inglês sobre o texto. Responda: por que a ponte tinha o apelido de \"Galloping Gertie\"? O que aconteceu em 7 de novembro de 1940? O que os engenheiros aprenderam?</p><p>Use o passado: <i>opened, moved, twisted, broke, fell</i>.</p>`,
        en: `<p>Write 3 to 5 sentences in English about the text. Answer: why was the bridge called "Galloping Gertie"? What happened on 7 November 1940? What did engineers learn?</p><p>Use the past: <i>opened, moved, twisted, broke, fell</i>.</p>` },
      ex: [
        [
          ["When the wind blew, the road moved ___.", ["up and down", "to the left", "very little"], "A pista subia e descia como uma onda.", "The road went up and down like a wave."],
          ["Some people crossed the bridge ___.", ["for fun", "by boat", "only at night"], "Por diversão.", "For fun."],
          ["On 7 November, the bridge started to ___.", ["twist from side to side", "go up and down slowly", "stop moving"], "Começou a torcer.", "It started to twist."],
          ["In the collapse, ___.", ["nobody died", "many people died", "the scientists were hurt"], "Ninguém morreu; um cachorro se perdeu.", "Nobody died; a dog was lost."],
          ["After the disaster, engineers tested models in ___.", ["wind tunnels", "rivers", "schools"], "Em túneis de vento.", "In wind tunnels."]
        ],
        [
          ["A person who drives a car is a ___.", ["driver", "passenger", "photographer"], "Driver — motorista.", "Driver."],
          ["When something breaks and falls down, it ___.", ["collapses", "opens", "blows"], "Collapse — desabar.", "Collapse — fall down."],
          ["Something that bends easily is ___.", ["flexible", "thin", "strong"], "Flexible — flexível.", "Flexible — bends easily."],
          ["A tunnel where engineers test models with wind is a wind ___.", ["tunnel", "bridge", "road"], "Wind tunnel — túnel de vento.", "Wind tunnel."],
          ["To turn the two ends of something in opposite directions is to ___ it.", ["twist", "film", "cross"], "Twist — torcer.", "Twist."]
        ],
        { lines: [
            "The Tacoma Narrows Bridge [[1]] in July 1940. It was very [[2]] and flexible.",
            "On 7 November, a strong [[3]] made the bridge twist, and part of the road [[4]] into the water.",
            "The collapse was [[5]]. After the disaster, engineers started to use wind [[6]]."
          ],
          bank: ["opened", "thin", "wind", "fell", "filmed", "tunnels", "closed", "rain", "computers"],
          answers: { 1: "opened", 2: "thin", 3: "wind", 4: "fell", 5: "filmed", 6: "tunnels" },
          why: {
            1: ["Opened — foi inaugurada.", "Opened."],
            2: ["Thin — fina, esbelta.", "Thin."],
            3: ["O vento (wind) causou a torção.", "The wind caused the twisting."],
            4: ["Fall, fell — cair.", "Fall, fell."],
            5: ["Filmed — filmado.", "Filmed."],
            6: ["Wind tunnels — túneis de vento.", "Wind tunnels."]
          } },
        { id: "past-simple-irregular", title: "Irregular Verbs in the Past",
          ipt: "Escolha a forma certa do verbo irregular no passado simples.",
          ien: "Choose the correct past simple form of the irregular verb.",
          lines: [
            "The wind [[1]] strongly that morning.",
            "A man [[2]] his car on the bridge.",
            "Scientists [[3]] to watch the bridge.",
            "A big part of the road [[4]].",
            "It [[5]] into the water."
          ],
          opts: { 1: ["blew", "blowed", "blown"], 2: ["left", "leaved", "leaft"], 3: ["came", "comed", "come"], 4: ["broke", "breaked", "broken"], 5: ["fell", "falled", "fallen"] },
          answers: { 1: "blew", 2: "left", 3: "came", 4: "broke", 5: "fell" },
          why: {
            1: ["Blow, blew, blown.", "Blow, blew, blown."],
            2: ["Leave, left, left.", "Leave, left, left."],
            3: ["Come, came, come.", "Come, came, come."],
            4: ["Break, broke, broken.", "Break, broke, broken."],
            5: ["Fall, fell, fallen.", "Fall, fell, fallen."]
          } }
      ]
    },
    B1: {
      text: `
<h2>Why Galloping Gertie fell</h2>
<p>When the Tacoma Narrows Bridge opened on 1 July 1940, its main span of 853 meters made it the third-longest suspension bridge in the world. It was also one of the most slender. To save money, its designers replaced the deep steel trusses that normally stiffen a suspension bridge with shallow plate girders only 2.4 meters high. The result looked light and modern, but it was extremely flexible.</p>
<p>Even during construction, workers noticed that the deck moved up and down in light winds. After the opening, these waves became famous, and drivers called the bridge "Galloping Gertie". Engineers tried to reduce the movement with extra cables, but nothing worked well.</p>
<p>On 7 November 1940, the wind blew at about 64 kilometers per hour — strong, but not extraordinary. In the morning, the vertical waves suddenly changed into a violent twisting motion: one side of the deck rose while the other fell. The bridge was closed. A local news reporter abandoned his car on the bridge and escaped on foot. Professor Frederick Farquharson of the University of Washington, who had been studying the bridge, filmed the movement. At about 11 a.m., a 180-meter section of the deck tore away and fell into the water. No person died, but the reporter's dog, which was left in the car, was killed.</p>
<p>The investigation concluded that the bridge had failed because of an aerodynamic phenomenon now called flutter: the wind and the twisting deck fed energy into each other until the structure broke. The lesson changed engineering. Since then, the designs of large bridges have been tested in wind tunnels, and engineers pay as much attention to aerodynamics as to weight. The replacement bridge, opened in 1950, had a deep, open truss that let the wind pass through.</p>`,
      vocab: [["slender", "esbelto"], ["designer", "projetista"], ["truss", "treliça"], ["to stiffen", "enrijecer"], ["shallow", "raso, de pouca altura"], ["plate girder", "viga de alma cheia"], ["deck", "tabuleiro"], ["twisting motion", "movimento de torção"], ["to abandon", "abandonar"], ["on foot", "a pé"], ["to tear away", "arrancar-se, soltar-se"], ["investigation", "investigação"], ["aerodynamic phenomenon", "fenômeno aerodinâmico"], ["flutter", "drapejamento (flutter)"], ["to feed energy into", "alimentar com energia"], ["replacement", "substituto"]],
      task: {
        pt: `<p>Escreva um parágrafo de 80 a 120 palavras em inglês. Explique, com as suas palavras, por que a ponte era tão flexível e o que aconteceu no dia do colapso. Termine com a sua opinião: por que é importante estudar falhas na formação de engenheiros?</p><p>Dica: use conectores como <i>because, so, however, as a result</i>.</p>`,
        en: `<p>Write a paragraph of 80 to 120 words in English. Explain, in your own words, why the bridge was so flexible and what happened on the day of the collapse. End with your opinion: why is it important for engineering students to study failures?</p><p>Tip: use linking words such as <i>because, so, however, as a result</i>.</p>` },
      ex: [
        [
          ["When it opened, the bridge was the ___ suspension bridge in the world.", ["third-longest", "longest", "shortest"], "Terceira maior do mundo.", "The third-longest in the world."],
          ["The designers used shallow plate girders in order to ___.", ["save money", "make the bridge stronger", "reduce wind"], "Para economizar.", "To save money."],
          ["On 7 November, the wind was ___.", ["strong but not extraordinary", "a hurricane", "very light"], "Cerca de 64 km/h.", "About 64 km/h."],
          ["Professor Farquharson ___.", ["filmed the movement", "drove across the bridge", "designed the bridge"], "Ele filmou o movimento.", "He filmed the movement."],
          ["The replacement bridge let the wind ___.", ["pass through its truss", "push the deck", "blow harder"], "A treliça aberta deixava o vento passar.", "The open truss let the wind pass through."]
        ],
        { title: "Structural Vocabulary in Context",
          lines: [
            "Suspension bridges are usually [[1]] by deep steel trusses.",
            "Tacoma Narrows used shallow plate [[2]] instead.",
            "The bridge was one of the most [[3]] in the world.",
            "The vertical waves changed into a violent [[4]] motion.",
            "The failure was caused by an aerodynamic phenomenon called [[5]].",
            "Today, large bridges are tested in wind [[6]]."
          ],
          bank: ["stiffened", "girders", "slender", "twisting", "flutter", "tunnels", "painted", "columns", "rusty"],
          answers: { 1: "stiffened", 2: "girders", 3: "slender", 4: "twisting", 5: "flutter", 6: "tunnels" },
          why: {
            1: ["Stiffen — enrijecer (passiva: are stiffened).", "Stiffen — make rigid (passive: are stiffened)."],
            2: ["Plate girders — vigas de alma cheia.", "Plate girders."],
            3: ["Slender — esbelto.", "Slender — thin and elegant."],
            4: ["Twisting motion — movimento de torção.", "Twisting motion."],
            5: ["Flutter — drapejamento.", "Flutter."],
            6: ["Wind tunnels — túneis de vento.", "Wind tunnels."]
          } },
        { lines: [
            "The bridge was extremely [[1]].",
            "Engineers tried to [[2]] the movement with extra cables.",
            "The twisting motion was [[3]].",
            "The reporter [[4]] escaped on foot.",
            "The [[5]] concluded that the bridge failed because of flutter.",
            "Engineers now pay attention to [[6]] as well as weight."
          ],
          hint: { 1: "FLEX", 2: "REDUCTION", 3: "VIOLENCE", 4: "LUCK", 5: "INVESTIGATE", 6: "AERODYNAMIC" },
          answers: { 1: "flexible", 2: "reduce", 3: "violent", 4: "luckily", 5: "investigation", 6: "aerodynamics" },
          why: {
            1: ["Adjetivo de flex: -IBLE — flexible.", "Adjective from flex: -IBLE — flexible."],
            2: ["Verbo de reduction — reduce.", "Verb from reduction — reduce."],
            3: ["Adjetivo de violence — violent.", "Adjective from violence — violent."],
            4: ["Advérbio de luck — luckily.", "Adverb from luck — luckily."],
            5: ["Substantivo de investigate — investigation.", "Noun from investigate — investigation."],
            6: ["Substantivo (a ciência) — aerodynamics.", "Noun (the science) — aerodynamics."]
          } },
        [
          ["The decision to use shallow girders suggests that ___.", ["cost influenced the design too much", "steel was not available", "the river was shallow"], "Economia pesou demais no projeto.", "Saving money weighed too heavily on the design."],
          ["The nickname \"Galloping Gertie\" shows that ___.", ["the movement was well known before the collapse", "the bridge was very fast", "nobody noticed the problem"], "O movimento já era famoso.", "The movement was already famous."],
          ["The fact that the wind was not extraordinary shows that ___.", ["the problem was in the design, not the storm", "the weather forecast was wrong", "the bridge was old"], "Um vento comum derrubou a ponte.", "An ordinary wind brought it down."],
          ["Flutter is dangerous because ___.", ["wind and structure keep increasing each other's movement", "it only happens in storms", "it is easy to stop"], "Vento e estrutura se alimentam de energia.", "Wind and structure feed energy into each other."]
        ]
      ]
    },
    B2: {
      text: `
<h2>Tacoma Narrows: the collapse that taught engineers about wind</h2>
<p>Footage of the Tacoma Narrows Bridge writhing in the wind before tearing itself apart on 7 November 1940 is among the most widely viewed records of engineering failure. Opened only four months earlier, the bridge had a main span of 853 meters, the third longest in the world, and an unusually slender profile: a two-lane deck just under 12 meters wide, stiffened not by the deep open trusses then customary but by solid plate girders 2.4 meters high. Its designer, Leon Moisseiff, was a leading proponent of "deflection theory", which held that a long, heavy suspension bridge could be made lighter and more flexible because the weight of its cables and deck would keep it stable.</p>
<p>The theory addressed static loads well but overlooked dynamics. From the first months, the deck undulated vertically in moderate winds, earning the nickname "Galloping Gertie". On the morning of the collapse, in a steady wind of roughly 64 km/h, the motion abruptly switched to a torsional mode, with the two halves of the deck twisting in opposite directions about the centerline. The amplitude grew until, shortly after 11 a.m., a large section of the deck broke away. There were no human casualties.</p>
<p>The collapse is often presented in physics textbooks as an example of resonance, as if gusts had matched the bridge's natural frequency, like a singer shattering a glass. Engineers have long disputed this account. The wind that day was fairly steady, not pulsating at the bridge's frequency. The more accurate explanation is aeroelastic flutter: once the deck began to twist, its own motion altered the airflow around it in a way that fed energy back into the structure, producing a self-excited oscillation that grew until something gave way. The bluff, solid sides of the girders made the deck particularly vulnerable to this kind of interaction.</p>
<p>The consequences for engineering practice were profound. Wind-tunnel testing of scale models became standard for major bridges, and designers began to treat aerodynamic stability as a primary criterion alongside strength. The replacement bridge, opened in 1950, used a deep open truss that allowed air to pass through; modern long-span bridges typically rely on streamlined box decks shaped like aircraft wings.</p>`,
      vocab: [["footage", "imagens filmadas"], ["to writhe", "contorcer-se"], ["profile", "perfil"], ["customary", "habitual"], ["proponent", "defensor"], ["deflection theory", "teoria da deflexão"], ["static load", "carga estática"], ["to undulate", "ondular"], ["torsional mode", "modo de torção"], ["centerline", "eixo central"], ["amplitude", "amplitude"], ["casualties", "vítimas"], ["gust", "rajada"], ["natural frequency", "frequência natural"], ["aeroelastic flutter", "drapejamento aeroelástico"], ["self-excited oscillation", "oscilação autoexcitada"], ["to give way", "ceder, romper"], ["bluff body", "corpo rombudo"], ["scale model", "modelo em escala"], ["streamlined box deck", "tabuleiro em caixão aerodinâmico"]],
      task: {
        pt: `<p>Escreva de 150 a 200 palavras em inglês, em dois parágrafos.</p><ol><li>Explique, como a um estudante de engenharia, a diferença entre ressonância e drapejamento no caso de Tacoma Narrows.</li><li>Dê a sua opinião: que falha de engenharia (no Brasil ou no mundo) todo engenheiro deveria estudar, e por quê?</li></ol>`,
        en: `<p>Write 150 to 200 words in English, in two paragraphs.</p><ol><li>Explain, as if to an engineering student, the difference between resonance and flutter in the Tacoma Narrows case.</li><li>Give your opinion: which engineering failure (in Brazil or elsewhere) should every engineer study, and why?</li></ol>` },
      ex: [
        [
          ["Deflection theory claimed that long suspension bridges ___.", ["could be lighter and more flexible", "needed deep trusses", "were unsafe"], "Pontes longas e pesadas podiam ser mais leves e flexíveis.", "Long, heavy bridges could be lighter and more flexible."],
          ["The theory's weakness was that it ___.", ["ignored dynamic effects", "used too much steel", "was never tested"], "Tratava bem as cargas estáticas, mas ignorava a dinâmica.", "It handled static loads but overlooked dynamics."],
          ["On the day of the collapse, the deck began to ___.", ["twist about its centerline", "move only vertically", "sink slowly"], "Mudou para o modo de torção.", "It switched to a torsional mode."],
          ["According to engineers, the resonance explanation is wrong because ___.", ["the wind was fairly steady", "the bridge had no natural frequency", "there was no wind"], "O vento era relativamente constante.", "The wind was fairly steady."],
          ["Modern long-span bridges often use decks shaped like ___.", ["aircraft wings", "solid walls", "flat plates"], "Caixões aerodinâmicos como asas.", "Streamlined boxes like aircraft wings."]
        ],
        { lines: [
            "The footage is among the most widely viewed records [[1]] engineering failure.",
            "The deck was stiffened not by deep trusses [[2]] by solid plate girders.",
            "The theory addressed static loads well but overlooked dynamics, [[3]] proved fatal.",
            "The two halves of the deck twisted [[4]] opposite directions.",
            "The collapse is often presented [[5]] an example of resonance.",
            "The deck's motion altered the airflow in a way [[6]] fed energy back into the structure.",
            "The oscillation grew until something gave [[7]].",
            "Designers began to treat aerodynamic stability as a primary criterion [[8]] strength."
          ],
          answers: { 1: "of", 2: "but", 3: "which", 4: "in", 5: "as", 6: ["that", "which"], 7: "way", 8: "alongside" },
          why: {
            1: ["Records of — registros de.", "Records of."],
            2: ["Not X but Y.", "Not X but Y."],
            3: ["Which referindo-se à oração anterior.", "Which referring to the previous clause."],
            4: ["In opposite directions — em direções opostas.", "In opposite directions."],
            5: ["Present as — apresentar como.", "Present as."],
            6: ["Pronome relativo — that, which.", "Relative pronoun — that, which."],
            7: ["Give way — ceder, romper.", "Give way — break."],
            8: ["Alongside — ao lado de.", "Alongside — together with."]
          } },
        { lines: [
            "The bridge had an [[1]] slender profile.",
            "Deep trusses were the [[2]] solution at the time.",
            "The motion switched [[3]] to a torsional mode.",
            "Textbooks often give an [[4]] explanation of the collapse.",
            "The deck was [[5]] to aerodynamic interaction.",
            "The lessons had a [[6]] effect on engineering."
          ],
          hint: { 1: "USUAL", 2: "CUSTOM", 3: "ABRUPT", 4: "ACCURATE", 5: "VULNERABILITY", 6: "PROFOUNDLY" },
          answers: { 1: "unusually", 2: "customary", 3: "abruptly", 4: "inaccurate", 5: "vulnerable", 6: "profound" },
          why: {
            1: ["Un- + usual + -ly — unusually.", "Un- + usual + -ly — unusually."],
            2: ["Adjetivo de custom — customary.", "Adjective from custom — customary."],
            3: ["Advérbio de abrupt — abruptly.", "Adverb from abrupt — abruptly."],
            4: ["Prefixo in- — inaccurate.", "The prefix in- — inaccurate."],
            5: ["Adjetivo de vulnerability — vulnerable.", "Adjective from vulnerability — vulnerable."],
            6: ["Adjetivo de profoundly — profound.", "Adjective from profoundly — profound."]
          } },
        { lines: [
            ["The bridge had been open for only four months when it collapsed.", "AFTER", "The bridge collapsed only [[1]] opened."],
            ["Moisseiff strongly supported deflection theory.", "PROPONENT", "Moisseiff was [[2]] deflection theory."],
            ["Nobody was killed in the collapse.", "CASUALTIES", "There were [[3]] in the collapse."],
            ["Wind-tunnel tests are now standard for major bridges.", "BECOME", "Wind-tunnel testing [[4]] for major bridges."],
            ["The open truss let air pass through.", "ALLOWED", "The open truss [[5]] through."]
          ],
          answers: {
            1: ["four months after it", "four months after it had"],
            2: ["a leading proponent of", "a strong proponent of", "a proponent of"],
            3: ["no human casualties", "no casualties"],
            4: ["has become standard"],
            5: ["allowed air to pass"]
          },
          why: {
            1: ["After + oração — depois que.", "After + clause."],
            2: ["A proponent of — defensor de.", "A proponent of."],
            3: ["No + substantivo — nenhuma vítima.", "No + noun."],
            4: ["Present perfect — has become.", "Present perfect — has become."],
            5: ["Allow + objeto + to — permitir que.", "Allow + object + to."]
          } }
      ]
    },
    C1: {
      text: `
<h2>Beyond resonance: what Tacoma Narrows really teaches</h2>
<p>Every engineering student eventually watches the film. Shot on 7 November 1940 by Professor Frederick Farquharson of the University of Washington, it shows the deck of the Tacoma Narrows Bridge heaving and twisting through angles of almost 30 degrees before a long section tears free and drops into Puget Sound. The bridge had been open for four months. Its failure has since become a fixture not only of engineering curricula but of introductory physics, where it is routinely, and misleadingly, offered as the textbook case of resonance.</p>
<p>The design itself reflected the confidence of an era. Leon Moisseiff's deflection theory had shown that the gravitational stiffness of heavy cables and decks allowed suspension bridges to be built far more slender than earlier practice suggested, and Tacoma Narrows pushed that logic to an extreme. With an 853-meter main span carried on a deck less than 12 meters wide and stiffened only by 2.4-meter plate girders, it had a ratio of girder depth to span of roughly 1:350, far beyond comparable bridges. The design was economical and visually striking; it was also exceptionally flexible, and its solid, bluff cross-section presented the wind with an aerodynamically poor shape.</p>
<p>The popular resonance narrative — periodic gusts coinciding with a natural frequency, like a soprano shattering a wine glass — does not survive scrutiny. The wind on the day of the collapse was relatively steady, at around 64 km/h, and it would be implausible for gusts to have pulsed with the regularity required. As Billah and Scanlan argued in a widely cited 1991 paper, the destructive mechanism was aeroelastic flutter, a self-excited instability in which the structure's motion modifies the aerodynamic forces acting upon it. Once the deck began twisting, apparently after a cable band at midspan slipped, vortices shed by the moving section supplied energy in phase with the motion, effectively giving the structure negative damping. The oscillation then grew without any need for a rhythmic external driver.</p>
<p>The distinction is not pedantic. Resonance implies that the danger lies in an unlucky coincidence of frequencies; flutter implies that a structure above a critical wind speed can generate its own destruction. That insight transformed practice. Bridge aerodynamics emerged as a discipline, section-model and full-model testing in wind tunnels became routine, and later spans adopted open trusses or streamlined box girders designed to raise flutter speeds far above any credible wind. Tacoma Narrows endures as a lesson less about wind than about the hazards of extrapolating a successful theory beyond the conditions it was built to describe.</p>`,
      vocab: [["to heave", "subir e descer violentamente"], ["to tear free", "soltar-se"], ["fixture", "presença fixa"], ["curriculum (plural: curricula)", "currículo"], ["gravitational stiffness", "rigidez gravitacional"], ["ratio", "razão, proporção"], ["cross-section", "seção transversal"], ["narrative", "narrativa"], ["to survive scrutiny", "resistir a um exame rigoroso"], ["implausible", "implausível"], ["self-excited instability", "instabilidade autoexcitada"], ["cable band", "abraçadeira do cabo"], ["to shed vortices", "desprender vórtices"], ["in phase with", "em fase com"], ["negative damping", "amortecimento negativo"], ["pedantic", "pedante"], ["critical wind speed", "velocidade crítica do vento"], ["flutter speed", "velocidade de drapejamento"], ["to extrapolate", "extrapolar"]],
      task: {
        pt: `<p>Escreva um ensaio curto, de 250 a 300 palavras, em inglês. Pergunta: o caso de Tacoma Narrows mostra que a engenharia deve ser mais conservadora, ou que a inovação exige aceitar riscos?</p><p>Use o conceito de extrapolação de uma teoria, considere ao menos um contra-argumento e conclua com uma posição clara. Use registro formal.</p>`,
        en: `<p>Write a short essay of 250 to 300 words in English. Question: does the Tacoma Narrows case show that engineering should be more conservative, or that innovation requires accepting risk?</p><p>Use the idea of extrapolating a theory, address at least one counterargument and end with a clear position. Use a formal register.</p>` },
      about: "on whether the Tacoma Narrows case shows that engineering should be more conservative or that innovation requires accepting risk",
      ex: [
        [
          ["The author's criticism of physics textbooks is that they ___.", ["misrepresent the cause of the collapse", "ignore the collapse", "show the wrong film"], "Apresentam o caso como ressonância, de forma enganosa.", "They misleadingly present it as resonance."],
          ["Tacoma Narrows \"pushed that logic to an extreme\" because ___.", ["it was far more slender than comparable bridges", "it was the longest bridge", "it used deep trusses"], "Relação altura/vão de cerca de 1:350.", "A depth-to-span ratio of about 1:350."],
          ["The resonance explanation is implausible because ___.", ["the gusts would have needed an unlikely regularity", "the bridge had no natural frequency", "the wind was too weak"], "As rajadas precisariam de regularidade improvável.", "Gusts would have needed an improbable regularity."],
          ["\"Negative damping\" means that the airflow ___.", ["added energy to the motion instead of removing it", "stopped the motion", "cooled the steel"], "O ar alimentava o movimento.", "The airflow fed the motion."],
          ["According to the text, the twisting probably began after ___.", ["a cable band slipped", "a car stopped on the deck", "a gust hit the towers"], "Uma abraçadeira do cabo deslizou no meio do vão.", "A cable band at midspan slipped."],
          ["The final sentence argues that the main lesson concerns ___.", ["applying a theory beyond its proper limits", "the strength of wind", "the cost of steel"], "Os riscos de extrapolar uma teoria.", "The hazards of extrapolating a theory."]
        ],
        { lines: [
            "It shows the deck twisting through angles [[1]] almost 30 degrees.",
            "Its failure has become a fixture not only of engineering curricula [[2]] of introductory physics.",
            "Tacoma Narrows pushed that logic [[3]] an extreme.",
            "The popular resonance narrative does not survive [[4]].",
            "It would be implausible for gusts [[5]] have pulsed with the regularity required.",
            "Vortices supplied energy in phase [[6]] the motion.",
            "The oscillation grew without any [[7]] for a rhythmic external driver.",
            "The case is a lesson less about wind [[8]] about extrapolating a theory."
          ],
          answers: { 1: "of", 2: "but", 3: "to", 4: "scrutiny", 5: "to", 6: "with", 7: "need", 8: "than" },
          why: {
            1: ["Angles of — ângulos de.", "Angles of."],
            2: ["Not only... but (also).", "Not only... but (also)."],
            3: ["Push to an extreme — levar ao extremo.", "Push to an extreme."],
            4: ["Survive scrutiny — resistir a exame.", "Survive scrutiny."],
            5: ["For + sujeito + to + infinitivo.", "For + subject + to + infinitive."],
            6: ["In phase with — em fase com.", "In phase with."],
            7: ["Without any need for — sem nenhuma necessidade de.", "Without any need for."],
            8: ["Less X than Y.", "Less X than Y."]
          } },
        { lines: [
            "Textbooks present the case [[1]].",
            "The design was [[2]] striking.",
            "The cross-section was [[3]] poor.",
            "Flutter is a self-excited [[4]].",
            "The distinction is far from [[5]].",
            "Engineers should avoid the [[6]] of theories beyond their limits."
          ],
          hint: { 1: "MISLEAD", 2: "VISUAL", 3: "AERODYNAMIC", 4: "STABLE", 5: "PEDANT", 6: "EXTRAPOLATE" },
          answers: { 1: "misleadingly", 2: "visually", 3: "aerodynamically", 4: "instability", 5: "pedantic", 6: "extrapolation" },
          why: {
            1: ["Mislead + -ing + -ly — misleadingly.", "Mislead + -ing + -ly — misleadingly."],
            2: ["Advérbio de visual — visually.", "Adverb from visual — visually."],
            3: ["Advérbio de aerodynamic — aerodynamically.", "Adverb from aerodynamic — aerodynamically."],
            4: ["In- + stable + -ity — instability.", "In- + stable + -ity — instability."],
            5: ["Adjetivo de pedant — pedantic.", "Adjective from pedant — pedantic."],
            6: ["Substantivo de extrapolate — extrapolation.", "Noun from extrapolate — extrapolation."]
          } },
        { lines: [
            ["Textbooks routinely give resonance as the cause, which is misleading.", "MISLEADINGLY", "Textbooks routinely and [[1]] the cause."],
            ["The resonance narrative does not stand up to careful examination.", "SURVIVE", "The resonance narrative does [[2]]."],
            ["It is unlikely that gusts pulsed so regularly.", "IMPLAUSIBLE", "It would be [[3]] to have pulsed so regularly."],
            ["The structure produced its own destruction.", "GENERATED", "The structure [[4]] destruction."],
            ["The lesson concerns the hazards of extrapolation more than wind.", "LESS", "The lesson is [[5]] about the hazards of extrapolation."]
          ],
          answers: {
            1: ["misleadingly give resonance as", "misleadingly present resonance as", "misleadingly offer resonance as"],
            2: ["not survive scrutiny", "not survive careful scrutiny"],
            3: ["implausible for gusts"],
            4: ["generated its own"],
            5: ["less about wind than"]
          },
          why: {
            1: ["Advérbio antes do verbo — misleadingly give.", "Adverb before the verb — misleadingly give."],
            2: ["Survive scrutiny — resistir a exame rigoroso.", "Survive scrutiny."],
            3: ["Implausible for + sujeito + to.", "Implausible for + subject + to."],
            4: ["Generate one's own — gerar a própria.", "Generate one's own."],
            5: ["Less about X than about Y.", "Less about X than about Y."]
          } }
      ]
    }
  }
};
