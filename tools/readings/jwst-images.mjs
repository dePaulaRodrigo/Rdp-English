export default {
  set: "jwst-images", area: "ciencia", icon: "🔭", order: 1021, year: 2022,
  title: "Looking Back in Time",
  sub: { pt: "As primeiras imagens do Telescópio Espacial James Webb (2022)", en: "The first images from the James Webb Space Telescope (2022)" },
  sum: { pt: "Em julho de 2022, o Telescópio Espacial James Webb, uma parceria da NASA com as agências espaciais europeia e canadense, divulgou suas primeiras imagens coloridas. Uma delas mostrava milhares de galáxias numa área do céu do tamanho de um grão de areia segurado com o braço esticado. Lançado no Natal de 2021, o Webb observa em infravermelho a 1,5 milhão de quilômetros da Terra. O texto explica como ele funciona e por que permite \"olhar para o passado\".", en: "In July 2022, the James Webb Space Telescope, a partnership between NASA and the European and Canadian space agencies, released its first full-colour images. One of them showed thousands of galaxies in a patch of sky the size of a grain of sand held at arm's length. Launched on Christmas Day 2021, Webb observes in infrared from 1.5 million kilometres from Earth. The text explains how it works and why it lets us \"look back in time\"." },
  tags: ["science", "ciência", "astronomy", "astronomia", "James Webb", "JWST", "telescope", "telescópio", "NASA", "ESA", "space", "espaço", "galaxies", "galáxias", "infrared"],
  pro: "scientist",
  about: "about the James Webb Space Telescope's first images",
  vocabCheck: "Check my science and space vocabulary: tell me if any term would sound wrong or unusual to an English-speaking astronomer, and suggest the standard term.",
  styleCheck: "Comment on register and style: point out phrases that sound unnatural, too informal or translated from Portuguese, and suggest how a science magazine would phrase them.",
  sources: [
    ["NASA — NASA reveals Webb telescope's first images of unseen universe (2022)", "https://nasa.gov/news-release/nasa-reveals-webb-telescopes-first-images-of-unseen-universe"],
    ["ESA — First images from Webb telescope reveal unseen Universe (2022)", "https://www.esa.int/Science_Exploration/Space_Science/Webb/First_images_from_Webb_telescope_reveal_unseen_Universe"],
    ["NASA Science — Webb's First Deep Field (2022)", "https://science.nasa.gov/?p=891516"],
    ["Scientific American — NASA triumphantly unveils full set of Webb's first images (2022)", "https://www.scientificamerican.com/article/nasa-triumphantly-unveils-full-set-of-webb-rsquo-s-first-images"],
  ],
  levels: {
    A2: {
      text: `
<h2>A new eye in space</h2>
<p>On 25 December 2021, a rocket left French Guiana, in South America, carrying a very special telescope: the James Webb Space Telescope. It was built by NASA together with the European and Canadian space agencies. It is the biggest and most powerful telescope ever sent into space.</p>
<p>Webb is very different from a normal telescope. Its main mirror is 6.5 metres wide and is made of 18 gold-covered pieces. It sees infrared light, which our eyes cannot see. To work well, it must be very cold, so it has a giant sunshield as big as a tennis court. It is not near the Earth: it is 1.5 million kilometres away.</p>
<p>In July 2022, NASA showed Webb's first colour images. People around the world were amazed. One image showed thousands of galaxies in a very small part of the sky — about the size of a grain of sand that you hold with your arm straight out. Other images showed clouds where new stars are born and the gas around a dying star.</p>
<p>When we look at very distant galaxies, we see their light from billions of years ago. In a way, Webb lets us look back in time.</p>`,
      vocab: [["rocket", "foguete"], ["telescope", "telescópio"], ["space agency", "agência espacial"], ["powerful", "poderoso"], ["mirror", "espelho"], ["wide", "largo"], ["gold-covered", "coberto de ouro"], ["infrared light", "luz infravermelha"], ["cold", "frio"], ["sunshield", "escudo solar"], ["tennis court", "quadra de tênis"], ["amazed", "maravilhado"], ["galaxy", "galáxia"], ["grain of sand", "grão de areia"], ["distant", "distante"], ["to look back", "olhar para trás"]],
      task: {
        pt: `<p>Escreva de 3 a 5 frases em inglês sobre o texto. Descreva o Telescópio James Webb e explique o que as primeiras imagens mostraram.</p><p>Use: <i>It has..., It is..., It showed...</i></p>`,
        en: `<p>Write 3 to 5 sentences in English about the text. Describe the James Webb Space Telescope and explain what the first images showed.</p><p>Use: <i>It has..., It is..., It showed...</i></p>` },
      ex: [
        [
          ["Webb was launched on ___.", ["25 December 2021", "4 July 2012", "1 January 2022"], "25 de dezembro de 2021.", "25 December 2021."],
          ["Webb's main mirror is made of ___.", ["18 gold-covered pieces", "one piece of glass", "silver"], "18 peças cobertas de ouro.", "18 gold-covered pieces."],
          ["Webb sees ___.", ["infrared light", "only visible light", "sound"], "Luz infravermelha.", "Infrared light."],
          ["Webb needs a sunshield because ___.", ["it must be very cold", "it needs light", "it is near the Sun"], "Precisa estar muito frio.", "It must be very cold."],
          ["Looking at distant galaxies means seeing light from ___.", ["billions of years ago", "yesterday", "the future"], "Bilhões de anos atrás.", "Billions of years ago."]
        ],
        [
          ["A vehicle that goes into space is a ___.", ["rocket", "mirror", "court"], "Rocket — foguete.", "Rocket."],
          ["Very far away is ___.", ["distant", "cold", "wide"], "Distant — distante.", "Distant."],
          ["Very surprised and impressed is ___.", ["amazed", "powerful", "special"], "Amazed — maravilhado.", "Amazed."],
          ["A huge group of stars is a ___.", ["galaxy", "telescope", "grain"], "Galaxy — galáxia.", "Galaxy."],
          ["Glass that reflects images is a ___.", ["mirror", "rocket", "sunshield"], "Mirror — espelho.", "Mirror."]
        ],
        { lines: [
            "A [[1]] carried Webb into space.",
            "Webb's main [[2]] is 6.5 metres wide.",
            "It sees [[3]] light.",
            "Its sunshield is as big as a tennis [[4]].",
            "One image showed thousands of [[5]].",
            "Webb lets us look back in [[6]]."
          ],
          bank: ["rocket", "mirror", "infrared", "court", "galaxies", "time", "plane", "window", "planets"],
          answers: { 1: "rocket", 2: "mirror", 3: "infrared", 4: "court", 5: "galaxies", 6: "time" },
          why: {
            1: ["Rocket — foguete.", "Rocket."],
            2: ["Mirror — espelho.", "Mirror."],
            3: ["Infrared — infravermelho.", "Infrared."],
            4: ["Tennis court — quadra de tênis.", "Tennis court."],
            5: ["Galaxies — galáxias.", "Galaxies."],
            6: ["Look back in time.", "Look back in time."]
          } },
        { id: "superlatives", title: "Superlatives",
          ipt: "Escolha a forma certa do superlativo: the biggest, the most powerful, the farthest...",
          ien: "Choose the correct superlative form: the biggest, the most powerful, the farthest...",
          lines: [
            "Webb is [[1]] telescope ever sent into space.",
            "It is also [[2]] space telescope.",
            "Some galaxies in the image are [[3]] ever seen.",
            "July 2022 was one of [[4]] days for astronomers.",
            "The Carina image is one of [[5]] pictures of space."
          ],
          opts: { 1: ["the biggest", "the bigger", "the most big"], 2: ["the most powerful", "the powerfulest", "more powerful"], 3: ["the farthest", "the most far", "farther"], 4: ["the happiest", "the most happy", "happier"], 5: ["the most beautiful", "the beautifulest", "more beautiful"] },
          answers: { 1: "the biggest", 2: "the most powerful", 3: "the farthest", 4: "the happiest", 5: "the most beautiful" },
          why: {
            1: ["Big → the biggest.", "Big → the biggest."],
            2: ["Adjetivo longo — the most powerful.", "Long adjective — the most powerful."],
            3: ["Irregular — far → the farthest.", "Irregular — far → the farthest."],
            4: ["Happy → the happiest.", "Happy → the happiest."],
            5: ["Adjetivo longo — the most beautiful.", "Long adjective — the most beautiful."]
          } }
      ]
    },
    B1: {
      text: `
<h2>Webb's first look at the universe</h2>
<p>The James Webb Space Telescope is the largest and most powerful space telescope ever built. A partnership between NASA, the European Space Agency (ESA) and the Canadian Space Agency (CSA), it cost about 10 billion dollars and took more than two decades to develop. It was launched on an Ariane 5 rocket from French Guiana on 25 December 2021.</p>
<p>Webb was designed to see infrared light. This is important for two reasons. First, the light from the most distant galaxies has been stretched by the expansion of the universe into infrared wavelengths. Second, infrared light can pass through clouds of dust that hide newborn stars and planets from ordinary telescopes. Because heat is also infrared radiation, the telescope must be kept extremely cold. It orbits the Sun about 1.5 million kilometres from Earth, protected by a five-layer sunshield the size of a tennis court. Its main mirror, 6.5 metres across, is made of 18 hexagonal segments coated with a thin layer of gold. Since it was too big to fit inside a rocket, the telescope travelled folded and opened itself in space over several weeks — one of the most complex operations ever attempted.</p>
<p>On 12 July 2022, NASA and its partners released Webb's first full-colour images and data. The most famous, called Webb's First Deep Field, shows the galaxy cluster SMACS 0723 as it appeared 4.6 billion years ago. Its enormous gravity acts like a lens, magnifying thousands of even more distant galaxies behind it. Remarkably, the image covers a tiny piece of sky, and it took just over 12 hours to capture. Other images showed the Carina Nebula, where stars are forming, a group of interacting galaxies called Stephan's Quintet, the Southern Ring Nebula around a dying star, and the chemical fingerprint of water vapour in the atmosphere of a distant planet.</p>
<p>Since then, Webb has found some of the earliest galaxies ever observed, formed only a few hundred million years after the Big Bang, and it is helping scientists study how stars, galaxies and planets form.</p>`,
      vocab: [["partnership", "parceria"], ["to develop", "desenvolver"], ["to launch", "lançar"], ["infrared", "infravermelho"], ["expansion", "expansão"], ["wavelength", "comprimento de onda"], ["dust", "poeira"], ["newborn", "recém-nascido"], ["radiation", "radiação"], ["to orbit", "orbitar"], ["layer", "camada"], ["hexagonal", "hexagonal"], ["segment", "segmento"], ["to coat", "revestir"], ["folded", "dobrado"], ["galaxy cluster", "aglomerado de galáxias"], ["lens", "lente"], ["to magnify", "ampliar"], ["nebula", "nebulosa"], ["fingerprint", "impressão digital, assinatura"]],
      task: {
        pt: `<p>Escreva um parágrafo de 80 a 120 palavras em inglês. Explique, com as suas palavras, por que o Webb observa em infravermelho e o que suas primeiras imagens mostraram. Termine com a sua opinião: qual das imagens você gostaria de ver primeiro, e por quê?</p><p>Dica: use conectores como <i>first, second, because, also</i>.</p>`,
        en: `<p>Write a paragraph of 80 to 120 words in English. Explain, in your own words, why Webb observes in infrared and what its first images showed. End with your opinion: which image would you most like to see first, and why?</p><p>Tip: use linking words such as <i>first, second, because, also</i>.</p>` },
      ex: [
        [
          ["Webb is a partnership between ___.", ["NASA, ESA and CSA", "NASA and China", "only NASA"], "NASA, ESA e CSA.", "NASA, ESA and CSA."],
          ["Light from very distant galaxies is in the infrared because ___.", ["it has been stretched by the expansion of the universe", "galaxies are cold", "it passed through Earth"], "Foi esticada pela expansão do universo.", "It was stretched by the expansion of the universe."],
          ["Infrared light is useful because it can ___.", ["pass through clouds of dust", "travel faster than light", "heat the telescope"], "Atravessar nuvens de poeira.", "Pass through clouds of dust."],
          ["The telescope travelled folded because ___.", ["it was too big for the rocket", "it was broken", "it was cheaper"], "Era grande demais para o foguete.", "It was too big for the rocket."],
          ["In the First Deep Field, the galaxy cluster acts like ___.", ["a lens", "a mirror", "a shield"], "Uma lente.", "A lens."]
        ],
        { title: "Space Vocabulary in Context",
          lines: [
            "Webb was designed to see [[1]] light.",
            "Clouds of [[2]] hide newborn stars.",
            "The telescope [[3]] the Sun far from Earth.",
            "The sunshield has five [[4]].",
            "The mirror segments are [[5]] with gold.",
            "The cluster's gravity [[6]] more distant galaxies."
          ],
          bank: ["infrared", "dust", "orbits", "layers", "coated", "magnifies", "ultraviolet", "water", "hides"],
          answers: { 1: "infrared", 2: "dust", 3: "orbits", 4: "layers", 5: "coated", 6: "magnifies" },
          why: {
            1: ["Infrared — infravermelho.", "Infrared."],
            2: ["Dust — poeira.", "Dust."],
            3: ["Orbits — orbita.", "Orbits."],
            4: ["Layers — camadas.", "Layers."],
            5: ["Coated — revestidos.", "Coated."],
            6: ["Magnifies — amplia.", "Magnifies."]
          } },
        { lines: [
            "Webb is the most [[1]] space telescope ever built.",
            "The universe is in constant [[2]].",
            "The telescope must be kept [[3]] cold.",
            "Unfolding the telescope was very [[4]].",
            "The image was [[5]] detailed.",
            "Webb helps scientists understand how stars [[6]]."
          ],
          hint: { 1: "POWER", 2: "EXPAND", 3: "EXTREME", 4: "COMPLEXITY", 5: "REMARK", 6: "FORMATION" },
          answers: { 1: "powerful", 2: "expansion", 3: "extremely", 4: "complex", 5: "remarkably", 6: "form" },
          why: {
            1: ["Adjetivo — powerful.", "Adjective — powerful."],
            2: ["Substantivo — expansion.", "Noun — expansion."],
            3: ["Advérbio — extremely.", "Adverb — extremely."],
            4: ["Adjetivo — complex.", "Adjective — complex."],
            5: ["Advérbio — remarkably.", "Adverb — remarkably."],
            6: ["Verbo — form.", "Verb — form."]
          } },
        [
          ["Keeping the telescope cold is necessary because ___.", ["its own heat would interfere with infrared observations", "it would melt", "the rocket required it"], "O próprio calor atrapalharia as observações.", "Its own heat would interfere."],
          ["Seeing SMACS 0723 \"as it appeared 4.6 billion years ago\" means ___.", ["its light took that long to reach us", "it no longer exists", "it was photographed then"], "Sua luz levou esse tempo para chegar.", "Its light took that long to reach us."],
          ["Taking just over 12 hours suggests that Webb is ___.", ["very efficient", "very slow", "damaged"], "Muito eficiente.", "Very efficient."],
          ["Finding very early galaxies helps scientists ___.", ["study the early universe", "build rockets", "find water on Earth"], "Estudar o universo primitivo.", "Study the early universe."]
        ]
      ]
    },
    B2: {
      text: `
<h2>A time machine made of gold and mirrors</h2>
<p>Few scientific instruments have been awaited as anxiously as the James Webb Space Telescope. Conceived in the 1990s as a successor to Hubble, the joint project of NASA, the European Space Agency and the Canadian Space Agency suffered years of delays and cost overruns, eventually reaching a price of around $10 billion. When it finally lifted off from French Guiana on 25 December 2021, astronomers knew that hundreds of deployment steps — any one of which could have doomed the mission — still lay ahead.</p>
<p>Webb's design follows from its purpose. To study the first galaxies, it must detect light that has travelled for over 13 billion years and been stretched by cosmic expansion into the infrared. To peer into the dusty clouds where stars and planets form, it must also see infrared wavelengths, which pass through dust more easily than visible light. And because any warm object glows in the infrared, the observatory must be kept at around minus 230 degrees Celsius. Its solution is a five-layer sunshield the size of a tennis court, which keeps the telescope permanently in shadow from its vantage point about 1.5 million kilometres from Earth. The 6.5-metre primary mirror, composed of 18 gold-coated beryllium segments, had to be launched folded and unfolded in space, a choreography of motors and hinges completed over several weeks.</p>
<p>The payoff came on 12 July 2022, when the agencies released the telescope's first full-colour images and spectra. Webb's First Deep Field, an image of the galaxy cluster SMACS 0723, captured thousands of galaxies in a patch of sky roughly the size of a grain of sand held at arm's length, with the cluster's gravity bending and magnifying the light of far more distant objects behind it — and it took about 12.5 hours, compared with the weeks Hubble had needed for its deepest views. Alongside it came the star-forming "cliffs" of the Carina Nebula, the interacting galaxies of Stephan's Quintet, the shells of gas around a dying star in the Southern Ring Nebula and a spectrum revealing water vapour in the atmosphere of a giant exoplanet.</p>
<p>The images were more than spectacular publicity. Within months, Webb had identified candidate galaxies from only a few hundred million years after the Big Bang, some brighter and more mature than many models had predicted — a reminder that the purpose of a new instrument is not only to confirm what we expect but to surprise us.</p>`,
      vocab: [["to await", "aguardar"], ["successor", "sucessor"], ["joint project", "projeto conjunto"], ["cost overrun", "estouro de orçamento"], ["to lift off", "decolar"], ["deployment", "implantação, abertura"], ["to doom", "condenar ao fracasso"], ["cosmic expansion", "expansão cósmica"], ["to peer into", "examinar, olhar atentamente"], ["to glow", "brilhar"], ["vantage point", "ponto de observação"], ["primary mirror", "espelho primário"], ["beryllium", "berílio"], ["choreography", "coreografia"], ["hinge", "dobradiça"], ["payoff", "recompensa, resultado"], ["spectrum (pl. spectra)", "espectro"], ["to bend", "curvar"], ["cliff", "penhasco"], ["exoplanet", "exoplaneta"], ["mature", "maduro, desenvolvido"]],
      task: {
        pt: `<p>Escreva de 150 a 200 palavras em inglês, em dois parágrafos.</p><ol><li>Explique, como num artigo de divulgação científica, por que o design do Webb é tão diferente de um telescópio comum.</li><li>Discuta por que a ciência precisa de instrumentos que nos "surpreendam", e não apenas que confirmem o que já esperamos.</li></ol>`,
        en: `<p>Write 150 to 200 words in English, in two paragraphs.</p><ol><li>Explain, as in a popular science article, why Webb's design is so different from an ordinary telescope.</li><li>Discuss why science needs instruments that "surprise" us, not only ones that confirm what we already expect.</li></ol>` },
      ex: [
        [
          ["Before launch, astronomers worried because ___.", ["hundreds of deployment steps could still fail", "the rocket was old", "the mirror was missing"], "Centenas de etapas de abertura podiam falhar.", "Hundreds of deployment steps could fail."],
          ["Webb must be kept very cold because ___.", ["warm objects glow in the infrared", "it would explode", "the mirror would bend"], "Objetos quentes brilham no infravermelho.", "Warm objects glow in the infrared."],
          ["The sunshield keeps the telescope ___.", ["permanently in shadow", "always in sunlight", "close to Earth"], "Permanentemente na sombra.", "Permanently in shadow."],
          ["Compared with Hubble's deepest views, Webb's First Deep Field ___.", ["took much less time", "took much longer", "was less detailed"], "Levou muito menos tempo.", "Took much less time."],
          ["Some early galaxies Webb found were ___.", ["brighter and more mature than expected", "exactly as predicted", "invisible"], "Mais brilhantes e maduras do que o esperado.", "Brighter and more mature than expected."]
        ],
        { lines: [
            "Few instruments have been awaited as anxiously [[1]] Webb.",
            "It was conceived [[2]] a successor to Hubble.",
            "Hundreds of deployment steps still lay [[3]].",
            "Webb's design follows [[4]] its purpose.",
            "Infrared light passes [[5]] dust more easily.",
            "The mirror is composed [[6]] 18 segments.",
            "The cluster's gravity bends the light [[7]] more distant objects.",
            "Its purpose is not only to confirm what we expect [[8]] to surprise us."
          ],
          answers: { 1: "as", 2: "as", 3: "ahead", 4: "from", 5: "through", 6: "of", 7: "of", 8: "but" },
          why: {
            1: ["As ... as.", "As ... as."],
            2: ["Conceived as.", "Conceived as."],
            3: ["Lie ahead — estar por vir.", "Lie ahead."],
            4: ["Follow from — decorrer de.", "Follow from."],
            5: ["Pass through.", "Pass through."],
            6: ["Composed of.", "Composed of."],
            7: ["The light of.", "The light of."],
            8: ["Not only ... but.", "Not only ... but."]
          } },
        { lines: [
            "The project suffered serious cost [[1]].",
            "The [[2]] of the telescope took weeks.",
            "Warm objects [[3]] in the infrared.",
            "The mirror segments were [[4]] with gold.",
            "The first images were truly [[5]].",
            "Some galaxies were more [[6]] than predicted."
          ],
          hint: { 1: "RUN", 2: "DEPLOY", 3: "GLOWING", 4: "COAT", 5: "SPECTACLE", 6: "MATURITY" },
          answers: { 1: "overruns", 2: "deployment", 3: "glow", 4: "coated", 5: "spectacular", 6: "mature" },
          why: {
            1: ["Over- + runs — overruns.", "Over- + runs."],
            2: ["Substantivo — deployment.", "Noun — deployment."],
            3: ["Verbo — glow.", "Verb — glow."],
            4: ["Particípio — coated.", "Past participle — coated."],
            5: ["Adjetivo — spectacular.", "Adjective — spectacular."],
            6: ["Adjetivo — mature.", "Adjective — mature."]
          } },
        { lines: [
            ["Astronomers waited for Webb with great anxiety.", "AWAITED", "Webb [[1]] anxiously by astronomers."],
            ["Hundreds of deployment steps were still to come.", "LAY", "Hundreds of deployment steps still [[2]]."],
            ["Webb's design is a result of its purpose.", "FOLLOWS", "Webb's design [[3]] purpose."],
            ["The mirror is made up of 18 segments.", "COMPOSED", "The mirror [[4]] 18 segments."],
            ["A new instrument should surprise us as well as confirm our expectations.", "ONLY", "A new instrument should not [[5]] our expectations but surprise us."]
          ],
          answers: {
            1: ["was awaited"],
            2: ["lay ahead"],
            3: ["follows from its"],
            4: ["is composed of"],
            5: ["only confirm"]
          },
          why: {
            1: ["Passiva — was awaited.", "Passive — was awaited."],
            2: ["Lie ahead.", "Lie ahead."],
            3: ["Follow from.", "Follow from."],
            4: ["Be composed of.", "Be composed of."],
            5: ["Not only ... but.", "Not only ... but."]
          } }
      ]
    },
    C1: {
      text: `
<h2>The James Webb Space Telescope and the economics of ambition</h2>
<p>Flagship scientific instruments occupy an uneasy position between aspiration and accountability. The James Webb Space Telescope, a collaboration between NASA, the European Space Agency and the Canadian Space Agency, exemplifies both. Conceived in the 1990s, it endured repeated delays and budget overruns that brought its cost to roughly $10 billion and at times threatened its survival. When it was launched from French Guiana on 25 December 2021, success depended on an unprecedented sequence of deployments in deep space, with no possibility of repair. The release of its first full-colour images on 12 July 2022 therefore marked not only a scientific milestone but the vindication of an extraordinarily risky investment.</p>
<p>Webb's architecture is dictated by its scientific objectives. Light from the earliest galaxies has been redshifted by cosmic expansion into the infrared, and the dust-shrouded nurseries in which stars and planets form are likewise best penetrated at infrared wavelengths. Because thermal emission from the instrument itself would swamp such faint signals, the telescope must operate at cryogenic temperatures. Hence its defining features: a 6.5-metre primary mirror of 18 gold-coated beryllium segments, a tennis-court-sized, five-layer sunshield, and an orbit around a gravitationally stable point some 1.5 million kilometres from Earth, where the Sun, Earth and Moon can be kept permanently behind the shield. Since neither mirror nor shield could fit inside a rocket fairing, both were launched folded and unfurled over several weeks — a choreography involving hundreds of single points of failure.</p>
<p>The first images demonstrated the payoff. Webb's First Deep Field, centred on the galaxy cluster SMACS 0723, resolved thousands of galaxies within a patch of sky comparable to a grain of sand held at arm's length, the cluster's mass acting as a gravitational lens to magnify still more remote systems, and it required only about 12.5 hours of observation. Accompanying releases showed the star-forming region of the Carina Nebula, the interacting galaxies of Stephan's Quintet, the ejected shells of the Southern Ring Nebula and a transmission spectrum identifying water vapour in the atmosphere of a hot gas-giant exoplanet.</p>
<p>The scientific returns have since justified the attention. Webb has identified galaxies dating from a few hundred million years after the Big Bang, some apparently more luminous and evolved than prevailing models anticipated, prompting vigorous debate about the pace of early cosmic structure formation. Whether such findings will require revisions to theory or merely refinements remains open. What is already clear is that the value of instruments like Webb lies less in answering the questions for which they were designed than in exposing questions no one had thought to ask.</p>`,
      vocab: [["flagship", "carro-chefe, principal"], ["uneasy", "desconfortável"], ["aspiration", "aspiração"], ["accountability", "prestação de contas"], ["to exemplify", "exemplificar"], ["to endure", "suportar"], ["unprecedented", "sem precedentes"], ["milestone", "marco"], ["to dictate", "determinar"], ["redshifted", "desviado para o vermelho"], ["dust-shrouded", "envolto em poeira"], ["nursery (stellar)", "berçário (de estrelas)"], ["thermal emission", "emissão térmica"], ["to swamp", "inundar, sobrepujar"], ["cryogenic", "criogênico"], ["fairing", "carenagem"], ["to unfurl", "desdobrar"], ["single point of failure", "ponto único de falha"], ["to resolve (images)", "distinguir, resolver"], ["luminous", "luminoso"], ["refinement", "refinamento"]],
      task: {
        pt: `<p>Escreva um ensaio curto, de 250 a 300 palavras, em inglês. Pergunta: grandes projetos científicos caros e arriscados, como o Telescópio James Webb, são um bom uso de dinheiro público? Considere os atrasos, os custos e os resultados.</p><p>Apresente os dois lados, use exemplos do texto, considere ao menos um contra-argumento e conclua com uma posição clara. Use registro formal.</p>`,
        en: `<p>Write a short essay of 250 to 300 words in English. Question: are large, expensive and risky science projects like the James Webb Space Telescope a good use of public money? Consider the delays, the costs and the results.</p><p>Present both sides, use examples from the text, address at least one counterargument and end with a clear position. Use a formal register.</p>` },
      about: "on whether expensive flagship science projects are worth it",
      ex: [
        [
          ["The author says flagship instruments sit between ___.", ["aspiration and accountability", "science and art", "Europe and America"], "Aspiração e prestação de contas.", "Aspiration and accountability."],
          ["The first images marked the vindication of ___.", ["a risky investment", "Hubble's design", "a political decision"], "Um investimento arriscado.", "A risky investment."],
          ["Cryogenic temperatures are necessary because ___.", ["the telescope's own heat would swamp faint signals", "the mirror is made of ice", "the rocket was cold"], "O calor do próprio telescópio encobriria os sinais.", "Its own heat would swamp faint signals."],
          ["\"Single points of failure\" refers to ___.", ["steps where one failure could end the mission", "repairable parts", "backup systems"], "Etapas em que uma falha encerraria a missão.", "Steps where one failure ends the mission."],
          ["Some early galaxies have prompted debate because they seem ___.", ["more luminous and evolved than expected", "too small to measure", "identical to the Milky Way"], "Mais luminosas e evoluídas do que o esperado.", "More luminous and evolved than expected."],
          ["The author concludes that instruments like Webb are most valuable for ___.", ["exposing questions no one had asked", "answering their original questions", "producing beautiful images"], "Revelar perguntas que ninguém fez.", "Exposing unasked questions."]
        ],
        { lines: [
            "Flagship instruments occupy an uneasy position [[1]] aspiration and accountability.",
            "It endured delays that brought its cost [[2]] roughly $10 billion.",
            "Success depended [[3]] an unprecedented sequence of deployments.",
            "Its architecture is dictated [[4]] its objectives.",
            "Light has been redshifted [[5]] the infrared.",
            "Neither mirror [[6]] shield could fit inside a rocket.",
            "Webb resolved galaxies within a patch of sky comparable [[7]] a grain of sand.",
            "Its value lies less in answering questions [[8]] in exposing new ones."
          ],
          answers: { 1: "between", 2: "to", 3: "on", 4: "by", 5: "into", 6: "nor", 7: "to", 8: "than" },
          why: {
            1: ["Between X and Y.", "Between X and Y."],
            2: ["Bring to.", "Bring to."],
            3: ["Depend on.", "Depend on."],
            4: ["Passiva — by.", "Passive — by."],
            5: ["Redshifted into.", "Redshifted into."],
            6: ["Neither ... nor.", "Neither ... nor."],
            7: ["Comparable to.", "Comparable to."],
            8: ["Less X than Y.", "Less X than Y."]
          } },
        { lines: [
            "The launch began an [[1]] sequence of deployments.",
            "The telescope operates at [[2]] temperatures.",
            "Thermal emission would [[3]] faint signals.",
            "The shield [[4]] over several weeks.",
            "Some galaxies are surprisingly [[5]].",
            "Findings may need only small [[6]] to theory."
          ],
          hint: { 1: "PRECEDENT", 2: "CRYOGEN", 3: "SWAMPY", 4: "FURL", 5: "LUMINOSITY", 6: "REFINE" },
          answers: { 1: "unprecedented", 2: "cryogenic", 3: "swamp", 4: "unfurled", 5: "luminous", 6: "refinements" },
          why: {
            1: ["Un- + precedented.", "Un- + precedented."],
            2: ["Adjetivo — cryogenic.", "Adjective — cryogenic."],
            3: ["Verbo — swamp.", "Verb — swamp."],
            4: ["Un- + furled — unfurled.", "Un- + furled."],
            5: ["Adjetivo — luminous.", "Adjective — luminous."],
            6: ["Substantivo plural — refinements.", "Plural noun — refinements."]
          } },
        { lines: [
            ["Webb is a perfect example of both aspiration and accountability.", "EXEMPLIFIES", "Webb [[1]] and accountability."],
            ["The telescope's design is determined by its objectives.", "DICTATED", "The telescope's architecture [[2]] its objectives."],
            ["The mirror and the shield were both too big for a rocket.", "NEITHER", "[[3]] shield could fit inside a rocket."],
            ["The patch of sky is about as big as a grain of sand.", "COMPARABLE", "The patch of sky is [[4]] a grain of sand."],
            ["The instrument's value is more in raising new questions than in answering old ones.", "LIES", "The instrument's value [[5]] answering old questions than in raising new ones."]
          ],
          answers: {
            1: ["exemplifies both aspiration", "perfectly exemplifies both aspiration"],
            2: ["is dictated by"],
            3: ["Neither mirror nor"],
            4: ["comparable in size to"],
            5: ["lies less in"]
          },
          why: {
            1: ["Exemplify — exemplificar.", "Exemplify."],
            2: ["Passiva — be dictated by.", "Passive — be dictated by."],
            3: ["Neither ... nor.", "Neither ... nor."],
            4: ["Comparable to.", "Comparable to."],
            5: ["Lie less in X than in Y.", "Lie less in X than in Y."]
          } }
      ]
    }
  }
};
