export default {
  set: "ingenuity-mars", area: "tecnologia", icon: "🚁", order: 751, year: 2021,
  title: "A Helicopter on Another Planet",
  sub: { pt: "Ingenuity, o primeiro voo motorizado em outro planeta (Marte, 2021–2024)", en: "Ingenuity, the first powered flight on another planet (Mars, 2021–2024)" },
  sum: { pt: "Em 19 de abril de 2021, o pequeno helicóptero Ingenuity, da NASA, subiu três metros no ar de Marte e ficou 39 segundos voando: foi o primeiro voo motorizado e controlado em outro planeta. Planejado para cinco voos de teste, ele fez 72 em quase três anos. O texto explica por que voar em Marte é tão difícil, como os engenheiros resolveram o problema e o que a missão deixou para a exploração espacial.", en: "On 19 April 2021, NASA's small Ingenuity helicopter rose three meters into the Martian air and flew for 39 seconds: it was the first powered, controlled flight on another planet. Planned for five test flights, it made 72 in almost three years. The text explains why flying on Mars is so hard, how engineers solved the problem and what the mission left for space exploration." },
  tags: ["technology", "tecnologia", "Mars", "Marte", "NASA", "helicopter", "helicóptero", "Ingenuity", "Perseverance", "space exploration", "exploração espacial", "drone", "aerospace", "aeroespacial"],
  pro: "engineer or technology professional",
  about: "about the Ingenuity helicopter on Mars",
  vocabCheck: "Check my technical vocabulary: tell me if any term would sound wrong or unusual to an English-speaking aerospace engineer, and suggest the standard term.",
  styleCheck: "Comment on register and style: point out phrases that sound unnatural, too informal or translated from Portuguese, and suggest how a technology magazine feature would phrase them.",
  sources: [
    ["NASA JPL — After Three Years on Mars, NASA's Ingenuity Helicopter Mission Ends (2024)", "https://www.jpl.nasa.gov/news/after-three-years-on-mars-nasas-ingenuity-helicopter-mission-ends/"],
    ["NASA — NASA's Ingenuity Mars Helicopter Succeeds in Historic First Flight (2021)", "https://www.nasa.gov/news-release/nasas-ingenuity-mars-helicopter-succeeds-in-historic-first-flight/"],
    ["NASA — After Three Years on Mars, NASA's Ingenuity Helicopter Mission Ends (2024)", "https://www.nasa.gov/news-release/after-three-years-on-mars-nasas-ingenuity-helicopter-mission-ends/"],
    ["AIP FYI — NASA Retires Overachieving Mars Ingenuity Helicopter (2024)", "https://www.aip.org/fyi/nasa-retires-overachieving-mars-ingenuity-helicopter"],
  ],
  levels: {
    A2: {
      text: `
<h2>The first flight on Mars</h2>
<p>In 1903, the Wright brothers made the first airplane flight on Earth. More than a hundred years later, in 2021, a small helicopter called Ingenuity made the first flight on another planet: Mars.</p>
<p>Ingenuity was very light. It weighed only 1.8 kilograms on Earth, about the same as a big bottle of water. It traveled to Mars under NASA's robot car, the Perseverance rover, and landed there in February 2021.</p>
<p>Flying on Mars is very difficult. The air on Mars is very thin — about 1% of the air on Earth. With so little air, normal helicopters cannot fly. So Ingenuity had very big blades for its size, and they turned very fast, about 2,400 times a minute. Also, a message from Earth takes several minutes to arrive on Mars, so people could not control the helicopter in real time. Ingenuity had to fly by itself.</p>
<p>On 19 April 2021, Ingenuity went up three meters, stayed in the air for 39 seconds and landed again. NASA planned only five flights, but the little helicopter flew 72 times in almost three years. Its last flight was in January 2024, when its blades were damaged.</p>`,
      vocab: [["brothers", "irmãos"], ["airplane", "avião"], ["flight", "voo"], ["planet", "planeta"], ["light (weight)", "leve"], ["to weigh", "pesar"], ["robot car", "carro robô"], ["rover", "veículo explorador"], ["thin (air)", "rarefeito"], ["blade", "pá (de hélice)"], ["to turn", "girar"], ["message", "mensagem"], ["to control", "controlar"], ["in real time", "em tempo real"], ["by itself", "sozinho"], ["damaged", "danificado"]],
      task: {
        pt: `<p>Escreva de 3 a 5 frases em inglês sobre o texto. Responda: o que o Ingenuity fez de especial? Por que voar em Marte é difícil? Quantas vezes ele voou?</p><p>Use o passado: <i>flew, went, stayed, landed</i>.</p>`,
        en: `<p>Write 3 to 5 sentences in English about the text. Answer: what was special about Ingenuity? Why is flying on Mars difficult? How many times did it fly?</p><p>Use the past: <i>flew, went, stayed, landed</i>.</p>` },
      ex: [
        [
          ["Ingenuity made the first flight on ___.", ["another planet", "the Moon", "Earth"], "Em outro planeta: Marte.", "On another planet: Mars."],
          ["Ingenuity weighed about ___.", ["1.8 kilograms", "18 kilograms", "180 kilograms"], "1,8 kg.", "1.8 kg."],
          ["The air on Mars is ___.", ["very thin", "very heavy", "the same as on Earth"], "Muito rarefeito.", "Very thin."],
          ["People could not control Ingenuity in real time because ___.", ["messages take minutes to arrive", "it had no camera", "it was too fast"], "As mensagens levam minutos.", "Messages take minutes to arrive."],
          ["Ingenuity flew ___ times.", ["72", "5", "1"], "72 vezes.", "72 times."]
        ],
        [
          ["The opposite of heavy is ___.", ["light", "thin", "damaged"], "Light — leve.", "Light."],
          ["One trip through the air is a ___.", ["flight", "planet", "blade"], "Flight — voo.", "Flight."],
          ["Mars and Earth are ___.", ["planets", "rovers", "brothers"], "Planets — planetas.", "Planets."],
          ["Broken or hurt is ___.", ["damaged", "light", "real"], "Damaged — danificado.", "Damaged."],
          ["Without help from anyone is by ___.", ["itself", "time", "air"], "By itself — sozinho.", "By itself."]
        ],
        { lines: [
            "In 2021, Ingenuity made the first [[1]] on another planet.",
            "It was very [[2]]: only 1.8 kilograms.",
            "The air on Mars is very [[3]], so flying is difficult.",
            "Its [[4]] turned about 2,400 times a minute.",
            "It had to fly by [[5]], because messages from Earth take minutes.",
            "NASA planned five flights, but it flew [[6]] times."
          ],
          bank: ["flight", "light", "thin", "blades", "itself", "72", "heavy", "wheels", "10"],
          answers: { 1: "flight", 2: "light", 3: "thin", 4: "blades", 5: "itself", 6: "72" },
          why: {
            1: ["Flight — voo.", "Flight."],
            2: ["Light — leve.", "Light."],
            3: ["Thin air — ar rarefeito.", "Thin air."],
            4: ["Blades — pás.", "Blades."],
            5: ["By itself — sozinho.", "By itself."],
            6: ["72 voos.", "72 flights."]
          } },
        { id: "comparatives", title: "Earth and Mars",
          ipt: "Escolha a forma certa do comparativo.",
          ien: "Choose the correct comparative form.",
          lines: [
            "The air on Mars is much [[1]] than the air on Earth.",
            "Mars is [[2]] from the Sun than Earth.",
            "Ingenuity's blades turned much [[3]] than a normal helicopter's.",
            "Flying on Mars is [[4]] than flying on Earth.",
            "Ingenuity was much [[5]] than a normal helicopter."
          ],
          opts: { 1: ["thinner", "more thin", "thiner"], 2: ["farther", "far", "more far"], 3: ["faster", "more fast", "fastly"], 4: ["more difficult", "difficulter", "most difficult"], 5: ["lighter", "more light", "lightter"] },
          answers: { 1: "thinner", 2: "farther", 3: "faster", 4: "more difficult", 5: "lighter" },
          why: {
            1: ["Thin — thinner (dobra o n).", "Thin — thinner (double n)."],
            2: ["Far — farther.", "Far — farther."],
            3: ["Fast — faster.", "Fast — faster."],
            4: ["Adjetivo longo — more difficult.", "Long adjective — more difficult."],
            5: ["Light — lighter.", "Light — lighter."]
          } }
      ]
    },
    B1: {
      text: `
<h2>Flying in an almost empty sky</h2>
<p>When NASA's Perseverance rover landed on Mars in February 2021, it carried a passenger attached to its belly: Ingenuity, a solar-powered helicopter weighing just 1.8 kilograms. Its mission was a technology demonstration. Engineers wanted to know one thing: is powered, controlled flight possible on Mars?</p>
<p>The question was not obvious. The Martian atmosphere has only about 1% of the density of Earth's at sea level, which is like flying at more than three times the height of Mount Everest. To produce enough lift, Ingenuity used two rotors, each 1.2 meters across, spinning in opposite directions at around 2,400 revolutions per minute — much faster than a helicopter on Earth. The vehicle also had to survive nights colder than −80 °C, using a battery and heaters, and recharge each day with a small solar panel.</p>
<p>Another challenge was distance. Radio signals take between about 5 and 20 minutes to travel between Earth and Mars, so pilots could not fly it with a joystick. Instead, the team sent instructions in advance, and Ingenuity used cameras and sensors to navigate on its own. Interestingly, its main computer used a processor similar to the ones in smartphones of the time.</p>
<p>On 19 April 2021, Ingenuity rose three meters, hovered for about 30 seconds and landed after 39 seconds in total. NASA had planned up to five flights. Instead, the helicopter worked as an aerial scout for Perseverance, finding routes and interesting places. It completed 72 flights, traveled about 17 kilometers and reached a height of 24 meters. On its last flight, in January 2024, at least one blade was damaged, and the mission ended. The success opened the door to more ambitious aircraft for Mars and other worlds.</p>`,
      vocab: [["passenger", "passageiro"], ["belly", "barriga, parte inferior"], ["solar-powered", "movido a energia solar"], ["technology demonstration", "demonstração de tecnologia"], ["density", "densidade"], ["sea level", "nível do mar"], ["lift", "sustentação"], ["rotor", "rotor"], ["revolutions per minute", "rotações por minuto"], ["heater", "aquecedor"], ["solar panel", "painel solar"], ["joystick", "manche, controle"], ["in advance", "com antecedência"], ["to navigate", "navegar, orientar-se"], ["processor", "processador"], ["to hover", "pairar"], ["aerial scout", "batedor aéreo"], ["aircraft", "aeronave"]],
      task: {
        pt: `<p>Escreva um parágrafo de 80 a 120 palavras em inglês. Explique, com as suas palavras, três desafios de voar em Marte e como o Ingenuity resolveu cada um. Termine com a sua opinião: para que outras missões helicópteros ou drones seriam úteis no espaço?</p><p>Dica: use conectores como <i>first, also, instead, as a result</i>.</p>`,
        en: `<p>Write a paragraph of 80 to 120 words in English. Explain, in your own words, three challenges of flying on Mars and how Ingenuity solved each one. End with your opinion: for what other missions would helicopters or drones be useful in space?</p><p>Tip: use linking words such as <i>first, also, instead, as a result</i>.</p>` },
      ex: [
        [
          ["Ingenuity traveled to Mars ___.", ["attached to Perseverance", "on its own rocket", "inside a satellite"], "Preso à barriga do Perseverance.", "Attached to Perseverance."],
          ["Flying on Mars is like flying at ___.", ["more than three times the height of Everest", "sea level", "the height of a building"], "Mais de três vezes a altura do Everest.", "More than three times Everest's height."],
          ["Ingenuity's rotors spun in ___.", ["opposite directions", "the same direction", "no direction"], "Em direções opostas.", "In opposite directions."],
          ["Pilots could not use a joystick because ___.", ["radio signals take minutes to arrive", "it had no computer", "it was too small"], "Os sinais demoram minutos.", "Signals take minutes."],
          ["After its planned tests, Ingenuity worked as ___.", ["an aerial scout", "a weather station", "a rover"], "Um batedor aéreo.", "An aerial scout."]
        ],
        { title: "Technical Vocabulary in Context",
          lines: [
            "The Martian atmosphere has very low [[1]].",
            "The rotors had to produce enough [[2]] to rise.",
            "Each day, a small solar [[3]] recharged the battery.",
            "The team sent instructions in [[4]].",
            "Ingenuity used cameras to [[5]] on its own.",
            "During the first flight, it [[6]] for about 30 seconds."
          ],
          bank: ["density", "lift", "panel", "advance", "navigate", "hovered", "speed", "window", "swim"],
          answers: { 1: "density", 2: "lift", 3: "panel", 4: "advance", 5: "navigate", 6: "hovered" },
          why: {
            1: ["Density — densidade.", "Density."],
            2: ["Lift — sustentação.", "Lift."],
            3: ["Solar panel — painel solar.", "Solar panel."],
            4: ["In advance — com antecedência.", "In advance."],
            5: ["Navigate — orientar-se.", "Navigate."],
            6: ["Hover — pairar.", "Hover."]
          } },
        { lines: [
            "Ingenuity was a technology [[1]].",
            "Powered flight on Mars was not [[2]] possible.",
            "The helicopter had to survive extremely cold [[3]].",
            "It used cameras to fly [[4]].",
            "The mission was a great [[5]].",
            "The team plans more [[6]] aircraft for the future."
          ],
          hint: { 1: "DEMONSTRATE", 2: "OBVIOUS", 3: "TEMPERATE", 4: "AUTONOMY", 5: "SUCCEED", 6: "AMBITION" },
          answers: { 1: "demonstration", 2: "obviously", 3: "temperatures", 4: "autonomously", 5: "success", 6: "ambitious" },
          why: {
            1: ["Substantivo de demonstrate — demonstration.", "Noun from demonstrate — demonstration."],
            2: ["Advérbio — obviously.", "Adverb — obviously."],
            3: ["Substantivo plural — temperatures.", "Plural noun — temperatures."],
            4: ["Autonomy → autonomous → autonomously.", "Autonomy → autonomous → autonomously."],
            5: ["Substantivo de succeed — success.", "Noun from succeed — success."],
            6: ["Adjetivo de ambition — ambitious.", "Adjective from ambition — ambitious."]
          } },
        [
          ["Calling the mission a \"technology demonstration\" means its main goal was to ___.", ["prove that the technology works", "find water", "carry astronauts"], "Provar que a tecnologia funciona.", "To prove the technology works."],
          ["The comparison with Everest suggests that ___.", ["Mars's air is extremely thin", "Mars has mountains taller than Everest", "Ingenuity flew very high"], "O ar de Marte é extremamente rarefeito.", "Martian air is extremely thin."],
          ["The smartphone-like processor shows that ___.", ["commercial technology can work in space", "NASA had no money", "the helicopter was a toy"], "Tecnologia comercial funciona no espaço.", "Commercial technology can work in space."],
          ["Flying 72 times instead of 5 suggests that the helicopter ___.", ["was much more robust than expected", "was badly planned", "was too expensive"], "Foi bem mais robusto do que o previsto.", "It was far more robust than expected."]
        ]
      ]
    },
    B2: {
      text: `
<h2>Engineering for an air that barely exists</h2>
<p>Ingenuity was conceived as a high-risk, high-reward technology demonstration: a 1.8-kilogram rotorcraft that would ride to Mars beneath the Perseverance rover and attempt up to five short flights within a 30-day window. NASA framed success modestly — a single flight would justify the project. The modesty reflected the difficulty. At the surface of Mars, atmospheric density is roughly 1% of Earth's at sea level, so a rotor generates only a tiny fraction of the lift it would at home, while gravity, at about 38% of Earth's, offers only partial relief.</p>
<p>The solution combined lightness and speed. Ingenuity's two coaxial, counter-rotating rotors spanned 1.2 meters and spun at roughly 2,400 revolutions per minute, with carbon-fiber blades shaped for the thin air. Every component was weighed against its contribution; the avionics relied on a commercial smartphone-class processor rather than radiation-hardened hardware, an unusual risk for a planetary mission. Thermal design was equally critical, since nights below −80 °C could damage the battery and electronics. And because a round-trip signal to Earth takes many minutes, the helicopter had to execute each flight autonomously, using a downward-facing navigation camera to track surface features and estimate its motion.</p>
<p>On 19 April 2021, in Jezero Crater, Ingenuity climbed to three meters, hovered, turned and descended in a 39-second flight — the first powered, controlled flight of an aircraft on another planet. A small piece of fabric from the Wright brothers' 1903 Flyer, carried on board, marked the symbolism. Having exceeded its objectives within weeks, the helicopter was reassigned as an operational scout for Perseverance, surveying terrain and pre-screening routes.</p>
<p>By the time a damaged rotor blade ended its mission in January 2024, Ingenuity had logged 72 flights and more than two hours aloft over nearly three years, far beyond its design life. Its legacy is practical as well as symbolic: it demonstrated that aerial vehicles can extend the reach of planetary rovers, and it informed the design of larger rotorcraft proposed for future Mars missions.</p>`,
      vocab: [["high-risk, high-reward", "alto risco, alta recompensa"], ["rotorcraft", "aeronave de asas rotativas"], ["window", "janela (de tempo)"], ["to frame", "enquadrar, apresentar"], ["relief", "alívio"], ["coaxial", "coaxial"], ["counter-rotating", "contrarrotativo"], ["carbon fiber", "fibra de carbono"], ["avionics", "aviônica"], ["radiation-hardened", "resistente à radiação"], ["thermal design", "projeto térmico"], ["round-trip signal", "sinal de ida e volta"], ["downward-facing", "voltado para baixo"], ["surface feature", "característica do terreno"], ["crater", "cratera"], ["on board", "a bordo"], ["to reassign", "remanejar"], ["to survey", "inspecionar, mapear"], ["to pre-screen", "pré-avaliar"], ["aloft", "no ar"], ["design life", "vida útil projetada"], ["legacy", "legado"]],
      task: {
        pt: `<p>Escreva de 150 a 200 palavras em inglês, em dois parágrafos.</p><ol><li>Explique, como num artigo técnico curto, os principais desafios de engenharia do Ingenuity e as soluções adotadas.</li><li>Discuta a decisão de usar um processador comercial em vez de componentes resistentes à radiação: foi uma boa aposta? Em que outros projetos esse tipo de risco valeria a pena?</li></ol>`,
        en: `<p>Write 150 to 200 words in English, in two paragraphs.</p><ol><li>Explain, as in a short technical article, Ingenuity's main engineering challenges and the solutions adopted.</li><li>Discuss the decision to use a commercial processor instead of radiation-hardened components: was it a good bet? In what other projects would that kind of risk be worth taking?</li></ol>` },
      ex: [
        [
          ["NASA framed success modestly because ___.", ["the task was very difficult", "it had low expectations of the team", "the budget was small"], "A tarefa era muito difícil.", "The task was very hard."],
          ["Mars's lower gravity ___.", ["helps only partly", "solves the lift problem", "makes flying impossible"], "Ajuda só em parte.", "It helps only partly."],
          ["Using a smartphone-class processor was ___.", ["an unusual risk", "the standard practice", "required by law"], "Um risco incomum.", "An unusual risk."],
          ["The navigation camera allowed the helicopter to ___.", ["estimate its own motion", "talk to Earth in real time", "recharge"], "Estimar o próprio movimento.", "Estimate its own motion."],
          ["After its first weeks, Ingenuity was used as ___.", ["a scout for Perseverance", "a communications relay", "a sample collector"], "Batedor do Perseverance.", "A scout for Perseverance."]
        ],
        { lines: [
            "The helicopter would attempt up to five flights [[1]] a 30-day window.",
            "A rotor generates only a tiny fraction of the lift it would [[2]] home.",
            "Every component was weighed [[3]] its contribution.",
            "The avionics relied on a commercial processor rather [[4]] radiation-hardened hardware.",
            "Nights below −80 °C could damage the battery, [[5]] thermal design was critical.",
            "Ingenuity climbed to three meters, hovered, turned and descended [[6]] a 39-second flight.",
            "[[7]] exceeded its objectives, the helicopter was reassigned as a scout.",
            "Its legacy is practical as well [[8]] symbolic."
          ],
          answers: { 1: "within", 2: "at", 3: "against", 4: "than", 5: "so", 6: "in", 7: "Having", 8: "as" },
          why: {
            1: ["Within a window — dentro de um prazo.", "Within a window."],
            2: ["At home — em casa (na Terra).", "At home."],
            3: ["Weigh X against Y — comparar.", "Weigh X against Y."],
            4: ["Rather than.", "Rather than."],
            5: ["Consequência — so.", "Result — so."],
            6: ["In a flight — num voo.", "In a flight."],
            7: ["Having + particípio — depois de ter.", "Having + participle."],
            8: ["As well as — tanto quanto.", "As well as."]
          } },
        { lines: [
            "The rotors were [[1]], turning in opposite directions.",
            "The blades were made of [[2]] carbon fiber.",
            "Each flight was executed [[3]].",
            "The helicopter [[4]] its objectives within weeks.",
            "It operated far beyond its design [[5]].",
            "Its success [[6]] future Mars rotorcraft designs."
          ],
          hint: { 1: "ROTATE", 2: "LIGHT", 3: "AUTONOMY", 4: "EXCESS", 5: "LIVE", 6: "INFORMATION" },
          answers: { 1: "counter-rotating", 2: "lightweight", 3: "autonomously", 4: "exceeded", 5: "life", 6: "informed" },
          why: {
            1: ["Counter- + rotating — counter-rotating.", "Counter- + rotating — counter-rotating."],
            2: ["Adjetivo composto — lightweight.", "Compound adjective — lightweight."],
            3: ["Advérbio — autonomously.", "Adverb — autonomously."],
            4: ["Verbo de excess, no passado — exceeded.", "Verb from excess, past — exceeded."],
            5: ["Substantivo — life (design life).", "Noun — life (design life)."],
            6: ["Verbo de information, no passado — informed.", "Verb from information, past — informed."]
          } },
        { lines: [
            ["Gravity on Mars only partly compensates for the thin air.", "RELIEF", "Gravity on Mars offers [[1]] from the problem of thin air."],
            ["The team used a commercial processor instead of radiation-hardened hardware.", "RATHER", "The team used a commercial processor [[2]] radiation-hardened hardware."],
            ["A signal takes many minutes to go to Earth and come back.", "ROUND-TRIP", "A [[3]] Earth takes many minutes."],
            ["After it had exceeded its objectives, it was reassigned.", "HAVING", "[[4]] objectives, it was reassigned."],
            ["Ingenuity flew for much longer than it was designed to.", "BEYOND", "Ingenuity operated [[5]] design life."]
          ],
          answers: {
            1: ["only partial relief"],
            2: ["rather than"],
            3: ["round-trip signal to"],
            4: ["Having exceeded its"],
            5: ["far beyond its", "well beyond its", "beyond its"]
          },
          why: {
            1: ["Partial relief — alívio parcial.", "Partial relief."],
            2: ["Rather than.", "Rather than."],
            3: ["A round-trip signal to.", "A round-trip signal to."],
            4: ["Having + particípio.", "Having + participle."],
            5: ["Beyond its design life — além da vida útil.", "Beyond its design life."]
          } }
      ]
    },
    C1: {
      text: `
<h2>Ingenuity and the virtues of a bounded risk</h2>
<p>Planetary exploration is an unforgiving enterprise in which mission designers tend, rationally, toward conservatism: proven components, extensive redundancy and long qualification campaigns. Ingenuity, the small rotorcraft that accompanied NASA's Perseverance rover to Jezero Crater in 2021, was conceived on different terms. Designated a technology demonstration, it was deliberately insulated from the rover's science objectives, allotted a short campaign and a modest definition of success. That framing permitted a degree of engineering audacity that would have been difficult to justify on a flagship mission — and the results suggest the gamble was well placed.</p>
<p>The physical constraints were severe. With an atmospheric density near 1% of terrestrial sea level, rotor lift is drastically curtailed; Martian gravity, at roughly 38% of Earth's, compensates only in part. The design answer was a 1.8-kilogram vehicle with coaxial, counter-rotating rotors 1.2 meters in diameter turning at about 2,400 rpm, near the limits imposed by blade-tip speeds in thin air. Mass discipline extended to avionics: rather than radiation-tolerant processors several generations old, the team flew a commercial smartphone-class chip, accepting the risk of upsets in exchange for computational headroom sufficient for vision-based navigation. Because communication delays preclude teleoperation, each flight was uplinked as a plan and executed autonomously, with a downward-looking camera tracking terrain features to estimate velocity.</p>
<p>The first flight, on 19 April 2021 — a 39-second hop to three meters — established that controlled, powered flight on another planet was feasible, and a swatch of fabric from the Wright Flyer carried aboard supplied the historical rhyme. What followed was arguably more significant. Freed from its original five-flight plan, Ingenuity was repurposed as a reconnaissance asset, scouting terrain ahead of the rover. Over nearly three years it completed 72 flights before blade damage sustained in January 2024 ended operations, its navigation having been challenged, investigators suggested, by featureless sandy terrain.</p>
<p>The program's broader lesson concerns institutional risk tolerance. By ring-fencing an experimental payload so that its failure could not jeopardize the primary mission, NASA created room for choices — commercial electronics, aggressive mass margins, autonomy-first operations — whose payoff now informs proposals for larger Mars helicopters. Bounded risk, in other words, was not the opposite of rigor but a condition for innovation within it.</p>`,
      vocab: [["unforgiving", "implacável"], ["enterprise", "empreendimento"], ["redundancy", "redundância"], ["qualification campaign", "campanha de qualificação (testes)"], ["to insulate", "isolar"], ["to allot", "destinar"], ["audacity", "ousadia"], ["flagship mission", "missão principal, carro-chefe"], ["to curtail", "reduzir"], ["blade-tip speed", "velocidade na ponta da pá"], ["mass discipline", "rigor no controle de massa"], ["radiation-tolerant", "tolerante à radiação"], ["upset", "falha transitória (por radiação)"], ["headroom", "folga, margem"], ["to preclude", "impedir"], ["teleoperation", "teleoperação"], ["to uplink", "enviar (à nave)"], ["swatch", "amostra, pedaço"], ["rhyme", "eco, correspondência"], ["to repurpose", "dar novo uso"], ["reconnaissance asset", "recurso de reconhecimento"], ["featureless", "sem características distintivas"], ["to ring-fence", "isolar, proteger"], ["to jeopardize", "pôr em risco"], ["margin", "margem"]],
      task: {
        pt: `<p>Escreva um ensaio curto, de 250 a 300 palavras, em inglês. Pergunta: organizações grandes, como agências espaciais, hospitais ou bancos, deveriam criar espaços protegidos para projetos de alto risco, como o Ingenuity? Que vantagens e perigos isso traz?</p><p>Apresente os dois lados, use exemplos do texto, considere ao menos um contra-argumento e conclua com uma posição clara. Use registro formal.</p>`,
        en: `<p>Write a short essay of 250 to 300 words in English. Question: should large organizations, such as space agencies, hospitals or banks, create protected spaces for high-risk projects like Ingenuity? What advantages and dangers does this bring?</p><p>Present both sides, use examples from the text, address at least one counterargument and end with a clear position. Use a formal register.</p>` },
      about: "on whether large organizations should create protected spaces for high-risk projects",
      ex: [
        [
          ["According to the first paragraph, mission designers are usually conservative because ___.", ["planetary exploration punishes mistakes severely", "they lack imagination", "budgets are unlimited"], "A exploração planetária é implacável.", "Planetary exploration is unforgiving."],
          ["Ingenuity's framing as a technology demonstration ___.", ["allowed bolder engineering choices", "made it the main mission", "prevented it from flying"], "Permitiu escolhas mais ousadas.", "It allowed bolder choices."],
          ["The team accepted the risk of upsets in exchange for ___.", ["more computing power", "lower weight only", "faster communication"], "Mais capacidade de computação.", "More computing headroom."],
          ["Teleoperation was impossible because of ___.", ["communication delays", "dust storms", "the cold"], "Atrasos de comunicação.", "Communication delays."],
          ["Featureless sandy terrain probably made it harder for Ingenuity to ___.", ["navigate", "recharge", "communicate"], "Dificultou a navegação.", "It made navigation harder."],
          ["The final paragraph argues that bounded risk is ___.", ["compatible with rigor and helps innovation", "the opposite of rigor", "too dangerous for NASA"], "Condição para inovar dentro do rigor.", "A condition for innovation within rigor."]
        ],
        { lines: [
            "Mission designers tend, rationally, [[1]] conservatism.",
            "Ingenuity was conceived [[2]] different terms.",
            "It was deliberately insulated [[3]] the rover's science objectives.",
            "Gravity compensates only [[4]] part.",
            "The team accepted the risk of upsets in exchange [[5]] computational headroom.",
            "Communication delays preclude teleoperation, so each flight was executed [[6]].",
            "Freed [[7]] its original plan, Ingenuity was repurposed as a scout.",
            "Bounded risk was not the opposite of rigor [[8]] a condition for innovation within it."
          ],
          answers: { 1: ["toward", "towards"], 2: "on", 3: "from", 4: "in", 5: "for", 6: "autonomously", 7: "from", 8: "but" },
          why: {
            1: ["Tend toward — tender a.", "Tend toward."],
            2: ["On different terms — em outras bases.", "On different terms."],
            3: ["Insulate from — isolar de.", "Insulate from."],
            4: ["In part — em parte.", "In part."],
            5: ["In exchange for — em troca de.", "In exchange for."],
            6: ["Advérbio — autonomously.", "Adverb — autonomously."],
            7: ["Freed from — livre de.", "Freed from."],
            8: ["Not X but Y.", "Not X but Y."]
          } },
        { lines: [
            "Planetary missions require extensive [[1]].",
            "The framing permitted a degree of engineering [[2]].",
            "Thin air [[3]] limits rotor lift.",
            "Communication delays make teleoperation [[4]].",
            "The helicopter was [[5]] as a reconnaissance asset.",
            "NASA showed a new kind of institutional risk [[6]]."
          ],
          hint: { 1: "REDUNDANT", 2: "AUDACIOUS", 3: "DRASTIC", 4: "PRACTICAL", 5: "PURPOSE", 6: "TOLERATE" },
          answers: { 1: "redundancy", 2: "audacity", 3: "drastically", 4: "impractical", 5: "repurposed", 6: "tolerance" },
          why: {
            1: ["Substantivo de redundant — redundancy.", "Noun from redundant — redundancy."],
            2: ["Substantivo de audacious — audacity.", "Noun from audacious — audacity."],
            3: ["Advérbio — drastically.", "Adverb — drastically."],
            4: ["Im- + practical — impractical.", "Im- + practical — impractical."],
            5: ["Re- + purpose, no particípio — repurposed.", "Re- + purpose, participle — repurposed."],
            6: ["Substantivo de tolerate — tolerance.", "Noun from tolerate — tolerance."]
          } },
        { lines: [
            ["Ingenuity was designed according to different principles.", "TERMS", "Ingenuity was conceived [[1]]."],
            ["The team flew a commercial chip instead of old radiation-tolerant processors.", "RATHER", "The team flew a commercial chip [[2]] radiation-tolerant processors."],
            ["Communication delays make teleoperation impossible.", "PRECLUDE", "[[3]] teleoperation."],
            ["After it was freed from its original plan, Ingenuity became a scout.", "FREED", "[[4]] original plan, Ingenuity became a scout."],
            ["Its failure could not put the primary mission at risk.", "JEOPARDIZE", "Its failure could [[5]] mission."]
          ],
          answers: {
            1: ["on different terms"],
            2: ["rather than old", "rather than using old", "rather than flying old"],
            3: ["Communication delays preclude"],
            4: ["Freed from its"],
            5: ["not jeopardize the primary"]
          },
          why: {
            1: ["On different terms.", "On different terms."],
            2: ["Rather than.", "Rather than."],
            3: ["Preclude + objeto.", "Preclude + object."],
            4: ["Freed from + objeto.", "Freed from + object."],
            5: ["Could not + jeopardize.", "Could not + jeopardize."]
          } }
      ]
    }
  }
};
