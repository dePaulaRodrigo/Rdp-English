export default {
  set: "kipchoge-sub2", area: "esportes", icon: "🏃", order: 1171, year: 2019,
  title: "Under Two Hours",
  sub: { pt: "Eliud Kipchoge e a maratona abaixo de duas horas (2019)", en: "Eliud Kipchoge and the sub-two-hour marathon (2019)" },
  sum: { pt: "Em 12 de outubro de 2019, em Viena, o queniano Eliud Kipchoge correu os 42,195 km da maratona em 1h59min40s, tornando-se o primeiro ser humano a completar a distância em menos de duas horas. O feito não foi reconhecido como recorde mundial oficial, porque o evento foi planejado para a tentativa, com dezenas de coelhos (pacers) se revezando e outros apoios. O texto explica como a prova foi organizada, por que ela não vale como recorde e o que ela mudou no esporte.", en: "On 12 October 2019, in Vienna, Kenya's Eliud Kipchoge ran the 42.195 km of a marathon in 1:59:40, becoming the first human to cover the distance in under two hours. The feat was not ratified as an official world record because the event was designed for the attempt, with dozens of rotating pacemakers and other support. The text explains how the run was organised, why it does not count as a record and what it changed in the sport." },
  tags: ["sports", "esportes", "running", "corrida", "marathon", "maratona", "athletics", "atletismo", "Kenya", "Quênia", "limits", "limites humanos", "performance", "desempenho", "sports science", "ciência do esporte"],
  pro: "sports professional",
  about: "about Kipchoge's sub-two-hour marathon",
  vocabCheck: "Check my running and athletics vocabulary: tell me if any term would sound wrong or unusual to an English-speaking sports journalist, and suggest the standard term.",
  styleCheck: "Comment on register and style: point out phrases that sound unnatural, too informal or translated from Portuguese, and suggest how a sports publication would phrase them.",
  sources: [
    ["World Athletics — Kipchoge breaks two-hour barrier in Vienna (2019)", "https://worldathletics.org/news/report/eliud-kipchoge-breaks-two-hours-vienna"],
    ["PBS NewsHour — Kipchoge first under 2 hours for marathon, but no record (2019)", "https://www.pbs.org/newshour/world/kipchoge-first-under-2-hours-for-marathon-but-no-record"],
    ["Sports Illustrated — Eliud Kipchoge breaks two-hour marathon barrier in 1:59:40 (2019)", "https://www.si.com/edge/2019/10/12/eliud-kipchoge-breaks-two-hour-marathon-barrier-vienna-history"],
    ["The Daily Star (Reuters) — Kipchoge breaks two-hour marathon mark (2019)", "https://www.thedailystar.net/sports/news/kipchoge-breaks-two-hour-mark-marathon-mark-1812724"],
  ],
  levels: {
    A2: {
      text: `
<h2>The fastest marathon ever</h2>
<p>A marathon is a very long race: 42.195 kilometres. For many years, runners and scientists asked the same question: can a person run a marathon in less than two hours? Many people thought it was impossible.</p>
<p>Eliud Kipchoge is a runner from Kenya. He won the Olympic marathon in 2016 and, in 2018, he broke the world record in Berlin with a time of 2 hours, 1 minute and 39 seconds. In 2017, he tried to run under two hours in Italy, but he was 26 seconds too slow.</p>
<p>On 12 October 2019, he tried again in a park in Vienna, Austria. The course was flat, and the weather was cool. A team of 41 pacemakers ran with him in groups and protected him from the wind. A car in front of the runners showed the correct speed with a green laser on the road.</p>
<p>Kipchoge finished in 1 hour, 59 minutes and 40 seconds. He was the first person to run a marathon in under two hours. But it is not an official world record, because it was a special event, not a normal race, and the pacemakers changed during the run. After the race, Kipchoge said that "no human is limited".</p>`,
      vocab: [["race", "corrida, prova"], ["runner", "corredor"], ["scientist", "cientista"], ["impossible", "impossível"], ["to break a record", "quebrar um recorde"], ["world record", "recorde mundial"], ["to try", "tentar"], ["slow", "lento"], ["course", "percurso"], ["flat", "plano"], ["cool", "fresco"], ["pacemaker", "coelho, marcador de ritmo"], ["to protect", "proteger"], ["wind", "vento"], ["speed", "velocidade"], ["official", "oficial"]],
      task: {
        pt: `<p>Escreva de 3 a 5 frases em inglês sobre o texto. Explique o que Kipchoge fez e por que não é um recorde oficial. Diga se você acha que o feito dele vale como recorde.</p><p>Use: <i>I think it should / shouldn't count because...</i></p>`,
        en: `<p>Write 3 to 5 sentences in English about the text. Explain what Kipchoge did and why it is not an official record. Say if you think his achievement should count as a record.</p><p>Use: <i>I think it should / shouldn't count because...</i></p>` },
      ex: [
        [
          ["A marathon is ___ long.", ["42.195 km", "10 km", "100 km"], "42,195 km.", "42.195 km."],
          ["In 2017, Kipchoge was ___ too slow.", ["26 seconds", "26 minutes", "2 hours"], "26 segundos.", "26 seconds."],
          ["In Vienna, the pacemakers protected him from ___.", ["the wind", "the rain", "the crowd"], "Do vento.", "The wind."],
          ["A car showed the correct speed with ___.", ["a green laser", "a flag", "music"], "Um laser verde.", "A green laser."],
          ["It is not an official record because ___.", ["it was a special event with changing pacemakers", "he was too slow", "the course was too short"], "Foi um evento especial com coelhos que se revezavam.", "It was a special event with changing pacemakers."]
        ],
        [
          ["A competition to see who is the fastest is a ___.", ["race", "record", "course"], "Race — corrida.", "Race."],
          ["The best result ever in the world is a world ___.", ["record", "race", "speed"], "World record — recorde mundial.", "World record."],
          ["Without hills is ___.", ["flat", "slow", "cool"], "Flat — plano.", "Flat."],
          ["How fast something moves is its ___.", ["speed", "wind", "course"], "Speed — velocidade.", "Speed."],
          ["The route of a race is the ___.", ["course", "runner", "pacemaker"], "Course — percurso.", "Course."]
        ],
        { lines: [
            "Many people thought it was [[1]].",
            "In 2018, Kipchoge [[2]] the world record.",
            "The course in Vienna was [[3]].",
            "Pacemakers protected him from the [[4]].",
            "He was the first person to run a marathon [[5]] two hours.",
            "It is not an [[6]] world record."
          ],
          bank: ["impossible", "broke", "flat", "wind", "under", "official", "easy", "made", "over"],
          answers: { 1: "impossible", 2: "broke", 3: "flat", 4: "wind", 5: "under", 6: "official" },
          why: {
            1: ["Impossible — impossível.", "Impossible."],
            2: ["Break a record — broke.", "Broke."],
            3: ["Flat — plano.", "Flat."],
            4: ["Wind — vento.", "Wind."],
            5: ["Under — abaixo de.", "Under."],
            6: ["Official — oficial.", "Official."]
          } },
        { id: "ordinals-superlatives", title: "The First, The Fastest",
          ipt: "Escolha a forma correta (ordinal ou superlativo).",
          ien: "Choose the correct form (ordinal or superlative).",
          lines: [
            "Kipchoge was the [[1]] person to run a marathon in under two hours.",
            "It was the [[2]] marathon ever.",
            "Vienna was his [[3]] attempt to run under two hours.",
            "The marathon is one of the [[4]] races in athletics.",
            "Berlin is a very [[5]] course."
          ],
          opts: { 1: ["first", "one", "firstest"], 2: ["fastest", "faster", "most fast"], 3: ["second", "two", "twice"], 4: ["longest", "longer", "most long"], 5: ["fast", "fastest", "faster"] },
          answers: { 1: "first", 2: "fastest", 3: "second", 4: "longest", 5: "fast" },
          why: {
            1: ["Ordinal — first.", "Ordinal — first."],
            2: ["Superlativo — fastest.", "Superlative — fastest."],
            3: ["Ordinal — second.", "Ordinal — second."],
            4: ["One of the + superlativo.", "One of the + superlative."],
            5: ["Very + adjetivo simples.", "Very + plain adjective."]
          } }
      ]
    },
    B1: {
      text: `
<h2>Breaking the two-hour barrier</h2>
<p>For decades, the two-hour marathon was to distance running what the four-minute mile had once been: a symbolic barrier that many believed the human body could not break. In 2018, Eliud Kipchoge, the Kenyan Olympic champion, set the official world record of 2:01:39 in Berlin. The question was whether he could run almost two minutes faster.</p>
<p>The INEOS 1:59 Challenge, funded by a British chemicals company, was designed to give him the best possible chance. Organisers chose a flat, tree-lined avenue in Vienna's Prater park, where runners would complete several laps of a closed course. They picked a date and start time with ideal weather — cool, still and dry. Forty-one world-class runners took turns as pacemakers, running in a formation around Kipchoge to shield him from the wind, while a car ahead projected laser lines onto the road to show the exact pace. Drinks were handed to him by team members on bicycles.</p>
<p>On 12 October 2019, Kipchoge ran with remarkable consistency, passing halfway in about 59 minutes and 35 seconds. In the final few hundred metres, the pacemakers stepped aside, and he sprinted alone to the line, finishing in 1:59:40. It was his second attempt: in 2017, on a motor-racing track in Monza, Italy, he had missed the mark by 26 seconds.</p>
<p>World Athletics did not recognise the time as a world record, because the run was not an open competition and used rotating pacemakers and assisted drinks. Nevertheless, the achievement was celebrated around the world. It also increased the debate about new running shoe technology, which led to stricter rules on shoes for official races.</p>`,
      vocab: [["barrier", "barreira"], ["symbolic", "simbólico"], ["to set a record", "estabelecer um recorde"], ["to fund", "financiar"], ["chemicals company", "empresa química"], ["tree-lined", "arborizado"], ["avenue", "avenida, alameda"], ["lap", "volta"], ["still", "sem vento, parado"], ["world-class", "de nível mundial"], ["to take turns", "revezar-se"], ["formation", "formação"], ["to shield", "proteger"], ["to project", "projetar"], ["pace", "ritmo"], ["consistency", "regularidade"], ["halfway", "na metade"], ["to step aside", "sair do caminho"], ["to sprint", "dar um sprint, acelerar"], ["to recognise", "reconhecer"], ["assisted", "assistido, com ajuda"], ["strict", "rigoroso"]],
      task: {
        pt: `<p>Escreva um parágrafo de 80 a 120 palavras em inglês. Explique como a tentativa de Viena foi planejada e por que ela não vale como recorde. Termine com a sua opinião: o feito é menos importante por não ser oficial?</p><p>Dica: use <i>although, because, as a result, in my opinion</i>.</p>`,
        en: `<p>Write a paragraph of 80 to 120 words in English. Explain how the Vienna attempt was planned and why it does not count as a record. End with your opinion: is the achievement less important because it is not official?</p><p>Tip: use <i>although, because, as a result, in my opinion</i>.</p>` },
      ex: [
        [
          ["The two-hour marathon is compared to ___.", ["the four-minute mile", "the 100-metre sprint", "climbing Everest"], "A milha em quatro minutos.", "The four-minute mile."],
          ["The Vienna course was ___.", ["a flat avenue with laps", "a mountain road", "a city marathon route"], "Uma alameda plana com voltas.", "A flat avenue with laps."],
          ["The pacemakers ran in formation to ___.", ["shield Kipchoge from the wind", "block photographers", "slow him down"], "Protegê-lo do vento.", "Shield him from the wind."],
          ["In 2017, Kipchoge missed the mark by ___.", ["26 seconds", "two minutes", "one second"], "26 segundos.", "26 seconds."],
          ["One reason the time was not a record is that ___.", ["it was not an open competition", "the course was too short", "he used a bicycle"], "Não foi uma competição aberta.", "It was not an open competition."]
        ],
        { title: "Running Vocabulary in Context",
          lines: [
            "Two hours was a symbolic [[1]].",
            "Runners completed several [[2]] of a closed course.",
            "The weather was cool and [[3]].",
            "Pacemakers [[4]] turns around Kipchoge.",
            "A laser showed the exact [[5]].",
            "He passed [[6]] in about 59 minutes."
          ],
          bank: ["barrier", "laps", "still", "took", "pace", "halfway", "door", "windy", "made"],
          answers: { 1: "barrier", 2: "laps", 3: "still", 4: "took", 5: "pace", 6: "halfway" },
          why: {
            1: ["Barrier — barreira.", "Barrier."],
            2: ["Laps — voltas.", "Laps."],
            3: ["Still — sem vento.", "Still."],
            4: ["Take turns — revezar-se.", "Take turns."],
            5: ["Pace — ritmo.", "Pace."],
            6: ["Halfway — metade do percurso.", "Halfway."]
          } },
        { lines: [
            "The barrier was largely [[1]].",
            "Kipchoge ran with great [[2]].",
            "The conditions were [[3]] for running.",
            "His [[4]] was celebrated worldwide.",
            "The time was not [[5]] as a record.",
            "The rules on shoes became [[6]]."
          ],
          hint: { 1: "SYMBOL", 2: "CONSISTENT", 3: "IDEA", 4: "ACHIEVE", 5: "RECOGNITION", 6: "STRICT" },
          answers: { 1: "symbolic", 2: "consistency", 3: "ideal", 4: "achievement", 5: "recognised", 6: "stricter" },
          why: {
            1: ["Adjetivo — symbolic.", "Adjective — symbolic."],
            2: ["Substantivo — consistency.", "Noun — consistency."],
            3: ["Adjetivo — ideal.", "Adjective — ideal."],
            4: ["Substantivo — achievement.", "Noun — achievement."],
            5: ["Particípio — recognised.", "Participle — recognised."],
            6: ["Comparativo — stricter.", "Comparative — stricter."]
          } },
        [
          ["The comparison with the four-minute mile suggests that the two-hour barrier was ___.", ["mostly psychological and symbolic", "an official rule", "very easy"], "Sobretudo psicológica e simbólica.", "Mostly psychological and symbolic."],
          ["The details about weather, course and pacemakers show that the event was ___.", ["carefully engineered for success", "organised at the last minute", "a normal city race"], "Planejado com cuidado para o sucesso.", "Carefully engineered for success."],
          ["The pacemakers stepping aside at the end allowed Kipchoge to ___.", ["finish the run alone", "rest", "drink water"], "Terminar sozinho.", "Finish alone."],
          ["The final paragraph suggests that the event ___.", ["had effects beyond the result itself", "was quickly forgotten", "changed the marathon distance"], "Teve efeitos além do resultado.", "Had effects beyond the result."]
        ]
      ]
    },
    B2: {
      text: `
<h2>An engineered milestone</h2>
<p>Few barriers in sport carried the symbolic weight of the two-hour marathon. Like the four-minute mile before Roger Bannister broke it in 1954, it had come to represent a frontier of human capability, and some physiologists doubted it could be crossed. Eliud Kipchoge, the Kenyan Olympic champion, had narrowed the gap considerably by setting an official world record of 2:01:39 in Berlin in 2018, but shaving off a further 100 seconds seemed a daunting prospect.</p>
<p>The INEOS 1:59 Challenge, bankrolled by a British petrochemicals company, left as little as possible to chance. The venue was the Hauptallee, a straight, flat, tree-lined avenue in Vienna's Prater park, run as a series of laps. The start time was chosen at short notice to coincide with optimal conditions. A rotating cast of 41 elite pacemakers ran in a carefully designed formation to minimise wind resistance, guided by laser lines projected onto the road from a timing car, while drinks and gels were delivered by cyclists rather than collected from tables.</p>
<p>On 12 October 2019, Kipchoge executed the plan with metronomic precision, reaching halfway in about 59:35 and maintaining his rhythm to the end. With roughly 500 metres remaining, the pacemakers peeled away, and he surged to the finish alone, stopping the clock at 1:59:40. It was a vindication after his first attempt, in Monza in 2017, had fallen 26 seconds short.</p>
<p>Precisely because the event had been so meticulously engineered, World Athletics declined to ratify the time as a world record: it was not an open race, and the pacemaking and fuelling arrangements fell outside the rules. That distinction did little to diminish its resonance. The run also intensified scrutiny of the advanced carbon-plated shoes worn by Kipchoge and many rivals, prompting the governing body to introduce tighter regulations on footwear in competition. Its legacy, then, is twofold: a demonstration that a long-held limit was not absolute, and a reminder of how difficult it has become to separate athletic achievement from the technology that supports it.</p>`,
      vocab: [["symbolic weight", "peso simbólico"], ["frontier", "fronteira"], ["physiologist", "fisiologista"], ["to narrow the gap", "diminuir a diferença"], ["to shave off", "tirar (tempo)"], ["daunting", "intimidador"], ["to bankroll", "financiar"], ["venue", "local"], ["at short notice", "em cima da hora"], ["to coincide with", "coincidir com"], ["rotating cast", "elenco em revezamento"], ["wind resistance", "resistência do vento"], ["metronomic", "regular como um metrônomo"], ["to peel away", "afastar-se"], ["to surge", "arrancar"], ["vindication", "redenção, justificação"], ["to fall short", "ficar aquém"], ["meticulously", "meticulosamente"], ["to ratify", "homologar"], ["fuelling", "abastecimento (de energia)"], ["resonance", "repercussão"], ["scrutiny", "escrutínio"], ["footwear", "calçados"], ["twofold", "duplo"]],
      task: {
        pt: `<p>Escreva de 150 a 200 palavras em inglês, em dois parágrafos.</p><ol><li>Explique, como num artigo para uma revista de corrida, como a tentativa de Viena foi planejada.</li><li>Discuta se a tecnologia (tênis, coelhos, laser) diminui o mérito do atleta.</li></ol>`,
        en: `<p>Write 150 to 200 words in English, in two paragraphs.</p><ol><li>Explain, as in an article for a running magazine, how the Vienna attempt was planned.</li><li>Discuss whether technology (shoes, pacemakers, laser) reduces the athlete's merit.</li></ol>` },
      ex: [
        [
          ["Some physiologists ___ the two-hour barrier could be crossed.", ["doubted", "proved", "guaranteed"], "Duvidavam.", "Doubted."],
          ["The phrase 'left as little as possible to chance' means the organisers ___.", ["controlled every possible variable", "relied on luck", "kept it secret"], "Controlaram todas as variáveis possíveis.", "Controlled every variable."],
          ["Drinks were delivered by ___.", ["cyclists", "tables", "the car"], "Ciclistas.", "Cyclists."],
          ["Vienna was a vindication because ___.", ["his first attempt had fallen short", "he had never run before", "he lost in Berlin"], "A primeira tentativa tinha ficado aquém.", "His first attempt had fallen short."],
          ["The author says the run's legacy is ___.", ["twofold", "purely negative", "only commercial"], "Dupla.", "Twofold."]
        ],
        { lines: [
            "The barrier had come [[1]] represent a frontier of capability.",
            "Kipchoge had narrowed the [[2]] considerably.",
            "The organisers left as little as possible [[3]] chance.",
            "The start time was chosen at short [[4]].",
            "Drinks were delivered by cyclists rather [[5]] collected from tables.",
            "His first attempt had fallen 26 seconds [[6]].",
            "World Athletics declined [[7]] ratify the time.",
            "It is difficult to separate achievement [[8]] technology."
          ],
          answers: { 1: "to", 2: "gap", 3: "to", 4: "notice", 5: "than", 6: "short", 7: "to", 8: "from" },
          why: {
            1: ["Come to + verbo.", "Come to + verb."],
            2: ["Narrow the gap.", "Narrow the gap."],
            3: ["Leave to chance.", "Leave to chance."],
            4: ["At short notice.", "At short notice."],
            5: ["Rather than.", "Rather than."],
            6: ["Fall short.", "Fall short."],
            7: ["Decline to.", "Decline to."],
            8: ["Separate from.", "Separate from."]
          } },
        { lines: [
            "Cutting 100 seconds seemed [[1]].",
            "Conditions were [[2]] for running.",
            "The event was [[3]] engineered.",
            "Vienna was a [[4]] for Kipchoge.",
            "The run had great [[5]].",
            "Shoe rules became [[6]]."
          ],
          hint: { 1: "DAUNT", 2: "OPTIMUM", 3: "METICULOUS", 4: "VINDICATE", 5: "RESONATE", 6: "TIGHT" },
          answers: { 1: "daunting", 2: "optimal", 3: "meticulously", 4: "vindication", 5: "resonance", 6: "tighter" },
          why: {
            1: ["Adjetivo -ing — daunting.", "-ing adjective — daunting."],
            2: ["Adjetivo — optimal.", "Adjective — optimal."],
            3: ["Advérbio — meticulously.", "Adverb — meticulously."],
            4: ["Substantivo — vindication.", "Noun — vindication."],
            5: ["Substantivo — resonance.", "Noun — resonance."],
            6: ["Comparativo — tighter.", "Comparative — tighter."]
          } },
        { lines: [
            ["Kipchoge had greatly reduced the difference.", "GAP", "Kipchoge had [[1]] considerably."],
            ["The organisers controlled almost every variable.", "CHANCE", "The organisers left as little as possible [[2]]."],
            ["The start time was chosen with very little warning.", "NOTICE", "The start time was chosen [[3]]."],
            ["His first attempt was 26 seconds too slow.", "SHORT", "His first attempt [[4]] 26 seconds."],
            ["World Athletics refused to ratify the time.", "DECLINED", "World Athletics [[5]] the time."]
          ],
          answers: {
            1: ["narrowed the gap"],
            2: ["to chance"],
            3: ["at short notice"],
            4: ["fell short by"],
            5: ["declined to ratify"]
          },
          why: {
            1: ["Narrow the gap.", "Narrow the gap."],
            2: ["As little as possible to chance.", "As little as possible to chance."],
            3: ["At short notice.", "At short notice."],
            4: ["Fall short by.", "Fall short by."],
            5: ["Decline to + verbo.", "Decline to + verb."]
          } }
      ]
    },
    C1: {
      text: `
<h2>What counts as a limit?</h2>
<p>Sporting barriers derive much of their power from their roundness. The four-minute mile, finally breached by Roger Bannister in 1954, had acquired an almost metaphysical status; the two-hour marathon inherited that mantle. Physiologists debated whether the combination of aerobic capacity, efficiency and endurance required was attainable at all. By 2018, when Eliud Kipchoge set an official world record of 2:01:39 in Berlin, the question had shifted from whether to how — but the remaining margin of 100 seconds, sustained over 42 kilometres, was still formidable.</p>
<p>The INEOS 1:59 Challenge approached the problem as an exercise in optimisation. Every variable that could be controlled was. The course, a straight and level avenue in Vienna's Prater park, was run in laps to minimise turns; the start was scheduled within a flexible window so as to coincide with cool, windless conditions; and 41 elite athletes rotated as pacemakers in an aerodynamic formation designed to reduce drag, following a pace indicated by lasers projected from a lead vehicle. Even nutrition was optimised, with drinks delivered by cyclists rather than retrieved from refreshment stations.</p>
<p>On 12 October 2019, Kipchoge's execution matched the precision of the planning. He passed halfway in roughly 59:35 and held his tempo until, with some 500 metres to go, the pacemakers fanned out and he accelerated alone to finish in 1:59:40. Two years earlier, on the Monza motor-racing circuit, a similar attempt had failed by 26 seconds, which lent the Vienna result an additional sense of resolution.</p>
<p>The very thoroughness that made the run possible also excluded it from the record books. World Athletics ruled that a closed event with interchangeable pacemakers and mobile fuelling could not be ratified, a judgement few contested. The episode nonetheless raised questions that outlasted the celebrations. The carbon-plated shoes worn by Kipchoge and an increasing number of competitors drew such scrutiny that the governing body tightened its footwear regulations, while the run itself invited reflection on where human performance ends and its technological scaffolding begins. What Vienna established beyond doubt was that the barrier was not physiological but contingent — dependent, in the end, on conditions that could be engineered.</p>`,
      vocab: [["roundness", "o fato de ser um número redondo"], ["metaphysical", "metafísico"], ["to inherit a mantle", "herdar o manto, o papel"], ["aerobic capacity", "capacidade aeróbica"], ["endurance", "resistência"], ["attainable", "alcançável"], ["formidable", "formidável, temível"], ["optimisation", "otimização"], ["level", "plano, nivelado"], ["window", "janela (de tempo)"], ["drag", "arrasto"], ["to retrieve", "pegar, recuperar"], ["refreshment station", "posto de hidratação"], ["tempo", "ritmo"], ["to fan out", "abrir-se em leque"], ["resolution", "desfecho, resolução"], ["thoroughness", "minúcia"], ["interchangeable", "intercambiável"], ["to outlast", "durar mais que"], ["scaffolding", "andaime, estrutura de apoio"], ["contingent", "contingente, dependente das circunstâncias"]],
      task: {
        pt: `<p>Escreva um ensaio curto, de 250 a 300 palavras, em inglês. Pergunta: um feito alcançado em condições totalmente controladas deve ser celebrado como uma conquista humana, ou ele pertence mais aos engenheiros do que ao atleta?</p><p>Use o caso de Kipchoge, considere ao menos um contra-argumento e conclua com uma posição clara. Use registro formal.</p>`,
        en: `<p>Write a short essay of 250 to 300 words in English. Question: should an achievement reached under fully controlled conditions be celebrated as a human accomplishment, or does it belong more to the engineers than to the athlete?</p><p>Use the Kipchoge case, address at least one counterargument and end with a clear position. Use a formal register.</p>` },
      about: "on whether engineered achievements belong to the athlete",
      ex: [
        [
          ["According to the author, sporting barriers get much of their power from ___.", ["being round numbers", "official rules", "prize money"], "Serem números redondos.", "Being round numbers."],
          ["By 2018, the question had shifted from whether to ___.", ["how", "when", "who"], "Como.", "How."],
          ["The challenge is described as an exercise in ___.", ["optimisation", "improvisation", "tradition"], "Otimização.", "Optimisation."],
          ["The Monza failure gave the Vienna result ___.", ["an added sense of resolution", "less importance", "an official status"], "Um senso adicional de desfecho.", "An added sense of resolution."],
          ["The author says the very thoroughness of the run ___.", ["excluded it from the record books", "made it official", "was criticised by runners"], "A excluiu dos livros de recordes.", "Excluded it from the record books."],
          ["The author concludes that the barrier was ___.", ["contingent rather than physiological", "purely physiological", "imaginary"], "Contingente, não fisiológica.", "Contingent, not physiological."]
        ],
        { lines: [
            "Barriers derive much of their power [[1]] their roundness.",
            "The two-hour marathon inherited [[2]] mantle.",
            "The question had shifted [[3]] whether to how.",
            "Every variable that could be controlled [[4]].",
            "The start was scheduled so [[5]] to coincide with cool conditions.",
            "Drinks were delivered rather [[6]] retrieved from stations.",
            "The episode raised questions that [[7]] the celebrations.",
            "The barrier was dependent [[8]] conditions that could be engineered."
          ],
          answers: { 1: "from", 2: "that", 3: "from", 4: "was", 5: "as", 6: "than", 7: "outlasted", 8: "on" },
          why: {
            1: ["Derive from.", "Derive from."],
            2: ["Demonstrativo — that.", "Demonstrative — that."],
            3: ["Shift from X to Y.", "Shift from X to Y."],
            4: ["Elipse — was (controlled).", "Ellipsis — was (controlled)."],
            5: ["So as to.", "So as to."],
            6: ["Rather than.", "Rather than."],
            7: ["Outlast — durar mais que.", "Outlast."],
            8: ["Dependent on.", "Dependent on."]
          } },
        { lines: [
            "Some doubted the goal was [[1]].",
            "The plan required great [[2]].",
            "The pacemakers were [[3]].",
            "The formation was [[4]] designed.",
            "His pace showed remarkable [[5]].",
            "The barrier proved to be [[6]] on conditions."
          ],
          hint: { 1: "ATTAIN", 2: "THOROUGH", 3: "CHANGE", 4: "AERODYNAMIC", 5: "PRECISE", 6: "DEPEND" },
          answers: { 1: "attainable", 2: "thoroughness", 3: "interchangeable", 4: "aerodynamically", 5: "precision", 6: "dependent" },
          why: {
            1: ["Adjetivo -able — attainable.", "Attainable."],
            2: ["Substantivo — thoroughness.", "Noun — thoroughness."],
            3: ["Inter- + change + -able.", "Interchangeable."],
            4: ["Advérbio — aerodynamically.", "Adverb — aerodynamically."],
            5: ["Substantivo — precision.", "Noun — precision."],
            6: ["Adjetivo — dependent.", "Adjective — dependent."]
          } },
        { lines: [
            ["The two-hour marathon took on the symbolic role of the four-minute mile.", "MANTLE", "The two-hour marathon [[1]] of the four-minute mile."],
            ["People stopped asking whether it was possible and started asking how.", "SHIFTED", "The question had [[2]] to how."],
            ["The start was scheduled in order to coincide with cool conditions.", "SO", "The start was scheduled [[3]] with cool conditions."],
            ["The questions it raised lasted longer than the celebrations.", "OUTLASTED", "The questions it raised [[4]]."],
            ["The barrier depended on conditions that could be engineered.", "CONTINGENT", "The barrier was [[5]] that could be engineered."]
          ],
          answers: {
            1: ["inherited the mantle"],
            2: ["shifted from whether"],
            3: ["so as to coincide"],
            4: ["outlasted the celebrations"],
            5: ["contingent on conditions", "contingent upon conditions"]
          },
          why: {
            1: ["Inherit the mantle.", "Inherit the mantle."],
            2: ["Shift from X to Y.", "Shift from X to Y."],
            3: ["So as to.", "So as to."],
            4: ["Outlast + objeto.", "Outlast + object."],
            5: ["Contingent on.", "Contingent on."]
          } }
      ]
    }
  }
};
