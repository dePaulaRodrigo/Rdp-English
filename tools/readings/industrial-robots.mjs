export default {
  set: "industrial-robots", area: "tecnologia", icon: "🦾", order: 211, year: 1961,
  title: "Five Million Robots",
  sub: { pt: "Do Unimate (1961) aos robôs colaborativos e humanoides", en: "From Unimate (1961) to collaborative and humanoid robots" },
  sum: { pt: "Em 1961, um braço mecânico chamado Unimate começou a trabalhar numa fábrica da General Motors. Hoje, segundo a Federação Internacional de Robótica, cinco milhões de robôs industriais operam no mundo, mais da metade deles instalados recentemente na China. O texto conta essa história, explica o que mudou com os robôs colaborativos e discute o que a automação significa para o trabalho.", en: "In 1961, a mechanical arm called Unimate started work at a General Motors factory. Today, according to the International Federation of Robotics, five million industrial robots are in operation worldwide, with China installing more than half of the new ones. The text tells this story, explains what changed with collaborative robots and discusses what automation means for work." },
  tags: ["technology", "tecnologia", "robotics", "robótica", "industrial robots", "robôs industriais", "automation", "automação", "Unimate", "cobot", "humanoid", "humanoide", "IFR", "manufacturing", "indústria"],
  about: "about industrial robots and automation",
  vocabCheck: "Check my technical vocabulary: tell me if any term would sound wrong or unusual to an English-speaking engineer, and suggest the standard term.",
  sources: [
    ["International Federation of Robotics — Five million robots now operate in factories globally", "https://ifr.org/news/five-million-robots-now-operate-in-factories-globally/"],
    ["International Federation of Robotics — World Robotics 2025: global robot demand in factories doubles over 10 years", "https://ifr.org/ifr-press-releases/news/global-robot-demand-in-factories-doubles-over-10-years"],
    ["IEEE Spectrum — Unimate, the first industrial robot (Robots guide)", "https://robotsguide.com/robots/unimate"],
  ],
  levels: {
    A2: {
      text: `
<h2>The robot arm that started it all</h2>
<p>The word "robot" comes from a play written in 1920 by the Czech writer Karel Čapek. In the play, robots are artificial workers. Forty years later, real robot workers arrived.</p>
<p>In 1961, a General Motors car factory in the United States started to use a machine called Unimate. It was a big mechanical arm. It picked up hot metal parts and put them in the right place. This job was dangerous for people, but the robot did not get tired or hurt. Two Americans, George Devol and Joseph Engelberger, created Unimate.</p>
<p>Today, robots are everywhere in industry. They weld and paint cars, pack food and build phones. According to the International Federation of Robotics, about five million industrial robots were working in factories around the world in 2025. China is the biggest market: more than half of the new robots go there.</p>
<p>Many people worry that robots will take their jobs. Others say robots do the boring and dangerous work, and people can do more interesting jobs. Today, engineers are also building humanoid robots, with two arms and two legs. Will they work next to us one day?</p>`,
      vocab: [["play", "peça de teatro"], ["artificial", "artificial"], ["worker", "trabalhador"], ["factory", "fábrica"], ["machine", "máquina"], ["mechanical arm", "braço mecânico"], ["to pick up", "pegar"], ["metal part", "peça de metal"], ["dangerous", "perigoso"], ["to get hurt", "machucar-se"], ["to weld", "soldar"], ["to pack", "embalar"], ["market", "mercado"], ["humanoid", "humanoide"]],
      task: {
        pt: `<p>Escreva de 3 a 5 frases em inglês sobre o texto. Responda: o que fazia o Unimate? O que os robôs fazem hoje? Você tem medo de que os robôs tirem empregos? Por quê?</p><p>Use o passado para a história e o presente para hoje.</p>`,
        en: `<p>Write 3 to 5 sentences in English about the text. Answer: what did Unimate do? What do robots do today? Are you afraid that robots will take jobs? Why?</p><p>Use the past for the story and the present for today.</p>` },
      ex: [
        [
          ["The word \"robot\" comes from a ___.", ["play", "film", "factory"], "Uma peça de teatro de 1920.", "A play from 1920."],
          ["Unimate started to work in ___.", ["1961", "1920", "2025"], "Em 1961, na General Motors.", "In 1961, at General Motors."],
          ["Unimate picked up hot ___ parts.", ["metal", "plastic", "glass"], "Peças de metal quentes.", "Hot metal parts."],
          ["About ___ industrial robots were working in 2025.", ["five million", "five thousand", "fifty million"], "Cerca de cinco milhões.", "About five million."],
          ["More than half of the new robots go to ___.", ["China", "the United States", "Brazil"], "A China é o maior mercado.", "China is the biggest market."]
        ],
        [
          ["A building where products are made is a ___.", ["factory", "market", "play"], "Factory — fábrica.", "Factory."],
          ["Something that can hurt you is ___.", ["dangerous", "artificial", "boring"], "Dangerous — perigoso.", "Dangerous."],
          ["To join pieces of metal with heat is to ___.", ["weld", "pack", "paint"], "Weld — soldar.", "Weld — join metal with heat."],
          ["To take something in your hand is to ___ it.", ["pick up", "put down", "build"], "Pick up — pegar.", "Pick up."],
          ["A robot with a body like a person is ___.", ["humanoid", "mechanical", "industrial"], "Humanoid — humanoide.", "Humanoid — shaped like a human."]
        ],
        { lines: [
            "The first industrial robot, Unimate, started to work in a car [[1]] in 1961. It was a big mechanical [[2]].",
            "It did a [[3]] job: it picked up hot metal parts. Today, robots weld, paint and [[4]] products.",
            "There are about five million robots in [[5]] around the world, and China is the biggest [[6]]."
          ],
          bank: ["factory", "arm", "dangerous", "pack", "factories", "market", "leg", "easy", "eat"],
          answers: { 1: "factory", 2: "arm", 3: "dangerous", 4: "pack", 5: "factories", 6: "market" },
          why: {
            1: ["Car factory — fábrica de carros.", "Car factory."],
            2: ["Mechanical arm — braço mecânico.", "Mechanical arm."],
            3: ["Era um trabalho perigoso.", "It was a dangerous job."],
            4: ["Pack — embalar.", "Pack — put in boxes."],
            5: ["Plural de factory — factories.", "Plural of factory — factories."],
            6: ["Market — mercado.", "Market."]
          } },
        { id: "can-could", title: "Abilities: can and could",
          ipt: "Escolha a forma certa: can para habilidade no presente, could para habilidade no passado.",
          ien: "Choose the correct form: can for ability in the present, could for ability in the past.",
          lines: [
            "Unimate [[1]] pick up hot metal parts in 1961.",
            "Early robots [[2]] see or hear.",
            "Today, many robots [[3]] work safely next to people.",
            "Some humanoid robots [[4]] walk and climb stairs now.",
            "Fifty years ago, robots [[5]] learn new tasks by themselves."
          ],
          opts: { 1: ["could", "can", "coulds"], 2: ["couldn't", "can't", "didn't could"], 3: ["can", "could", "cans"], 4: ["can", "could", "can to"], 5: ["couldn't", "can't", "not could"] },
          answers: { 1: "could", 2: "couldn't", 3: "can", 4: "can", 5: "couldn't" },
          why: {
            1: ["Passado (1961) — could.", "Past (1961) — could."],
            2: ["Negativa no passado — couldn't.", "Negative in the past — couldn't."],
            3: ["Presente (today) — can.", "Present (today) — can."],
            4: ["Presente (now) — can, sem to.", "Present (now) — can, without to."],
            5: ["Passado negativo — couldn't.", "Past negative — couldn't."]
          } }
      ]
    },
    B1: {
      text: `
<h2>From Unimate to cobots</h2>
<p>The idea of the robot is older than the machine. The word was first used in 1920, in Karel Čapek's play <i>R.U.R.</i>, about artificial workers who rebel against their human masters. Real industrial robots appeared four decades later, and they were far less dramatic.</p>
<p>In the 1950s, the American inventor George Devol designed a programmable arm that could repeat a series of movements stored in its memory. Together with the engineer and businessman Joseph Engelberger, he founded the company Unimation. In 1961, the first Unimate robot was installed at a General Motors plant in New Jersey, where it took hot pieces of metal from a die-casting machine and stacked them. It was dirty, dangerous work, and the robot could do it day and night.</p>
<p>For decades, industrial robots were large, powerful and dangerous to people, so they worked inside safety cages. Car factories were their biggest customers, using them for welding and painting. Since the 2000s, a new kind of machine has spread: the collaborative robot, or "cobot". Cobots are smaller, have sensors that detect people, and stop or slow down when someone comes close. This allows them to work side by side with humans, and smaller companies can use them too.</p>
<p>The numbers have grown quickly. According to the International Federation of Robotics (IFR), more than 600,000 new industrial robots were installed in 2025, and the total number in operation reached a record five million. China alone installed more than half of the new units.</p>
<p>The next goal is the humanoid robot, with legs, arms and hands, able to work in spaces designed for people. Several companies are testing humanoids in factories and warehouses, but they are still expensive and much slower than human workers.</p>`,
      vocab: [["to rebel", "rebelar-se"], ["inventor", "inventor"], ["programmable", "programável"], ["to store", "armazenar"], ["to found a company", "fundar uma empresa"], ["plant", "fábrica, unidade industrial"], ["die-casting machine", "máquina de fundição sob pressão"], ["to stack", "empilhar"], ["safety cage", "gaiola de proteção"], ["customer", "cliente"], ["collaborative robot (cobot)", "robô colaborativo"], ["sensor", "sensor"], ["to detect", "detectar"], ["side by side", "lado a lado"], ["in operation", "em operação"], ["warehouse", "armazém, galpão"]],
      task: {
        pt: `<p>Escreva um parágrafo de 80 a 120 palavras em inglês. Explique, com as suas palavras, a diferença entre os robôs industriais tradicionais e os cobots. Termine com a sua opinião: os robôs vão criar ou destruir empregos no Brasil nos próximos anos?</p><p>Dica: use conectores como <i>because, so, however, as a result</i>.</p>`,
        en: `<p>Write a paragraph of 80 to 120 words in English. Explain, in your own words, the difference between traditional industrial robots and cobots. End with your opinion: will robots create or destroy jobs in Brazil in the coming years?</p><p>Tip: use linking words such as <i>because, so, however, as a result</i>.</p>` },
      ex: [
        [
          ["In Čapek's play, the robots ___.", ["rebel against humans", "build cars", "help scientists"], "Os trabalhadores artificiais se rebelam.", "The artificial workers rebel."],
          ["George Devol's arm could ___.", ["repeat movements stored in its memory", "see and hear", "walk"], "Repetia movimentos guardados na memória.", "It repeated movements stored in memory."],
          ["Traditional industrial robots worked inside cages because they were ___.", ["dangerous to people", "very small", "easily damaged"], "Eram grandes, fortes e perigosos.", "They were large, powerful and dangerous."],
          ["Cobots stop or slow down when ___.", ["someone comes close", "they finish a task", "the factory closes"], "Sensores detectam pessoas por perto.", "Sensors detect people nearby."],
          ["In 2025, the total number of industrial robots in operation was about ___.", ["five million", "600,000", "half a million"], "Cerca de cinco milhões.", "About five million."]
        ],
        { title: "Technical Vocabulary in Context",
          lines: [
            "Devol designed a [[1]] arm that could repeat movements.",
            "The first Unimate was installed at a General Motors [[2]].",
            "Early robots worked inside safety [[3]].",
            "Cobots have [[4]] that detect people.",
            "Cobots can work side by [[5]] with humans.",
            "Humanoids are being tested in factories and [[6]]."
          ],
          bank: ["programmable", "plant", "cages", "sensors", "side", "warehouses", "remote", "boxes", "offices"],
          answers: { 1: "programmable", 2: "plant", 3: "cages", 4: "sensors", 5: "side", 6: "warehouses" },
          why: {
            1: ["Programmable — programável.", "Programmable."],
            2: ["Plant — fábrica, unidade industrial.", "Plant — factory."],
            3: ["Safety cages — gaiolas de proteção.", "Safety cages."],
            4: ["Sensors — sensores.", "Sensors."],
            5: ["Side by side — lado a lado.", "Side by side."],
            6: ["Warehouses — armazéns.", "Warehouses."]
          } },
        { lines: [
            "Čapek's robots were [[1]] workers.",
            "Devol was a talented [[2]].",
            "Robots work without [[3]].",
            "Cobots are designed to be [[4]] for people.",
            "The growth in robot numbers has been very [[5]].",
            "Humanoids are still slower and less [[6]] than people."
          ],
          hint: { 1: "ARTIFICE", 2: "INVENT", 3: "TIRED", 4: "SAFETY", 5: "RAPIDLY", 6: "EFFICIENCY" },
          answers: { 1: "artificial", 2: "inventor", 3: "tiredness", 4: "safe", 5: "rapid", 6: "efficient" },
          why: {
            1: ["Adjetivo de artifice — artificial.", "Adjective from artifice — artificial."],
            2: ["Substantivo de pessoa: invent + -OR — inventor.", "Person noun: invent + -OR — inventor."],
            3: ["Substantivo de tired: -NESS — tiredness.", "Noun from tired: -NESS — tiredness."],
            4: ["Adjetivo de safety — safe.", "Adjective from safety — safe."],
            5: ["Adjetivo de rapidly — rapid.", "Adjective from rapidly — rapid."],
            6: ["Adjetivo de efficiency — efficient.", "Adjective from efficiency — efficient."]
          } },
        [
          ["The author says real robots were \"far less dramatic\" than Čapek's because ___.", ["they did simple, repetitive factory work", "they never worked", "they were invented in Europe"], "Faziam trabalho repetitivo de fábrica, sem rebelião.", "They did repetitive factory work, with no rebellion."],
          ["Cobots helped smaller companies because ___.", ["they need no cages and are easier to use", "they are bigger", "they only paint cars"], "Menores, sem gaiola, trabalham com pessoas.", "Smaller, no cage, they work with people."],
          ["The IFR figures suggest that ___.", ["automation is growing fast, especially in China", "robots are disappearing", "Brazil is the biggest market"], "Recorde de robôs, com a China à frente.", "A record number, with China in front."],
          ["The last paragraph suggests that humanoids ___.", ["are not yet ready to replace human workers", "are already common", "are cheaper than cobots"], "Ainda caros e lentos.", "Still expensive and slow."]
        ]
      ]
    },
    B2: {
      text: `
<h2>Robots on the factory floor: six decades of automation</h2>
<p>Few inventions have been imagined so vividly before they existed. Karel Čapek coined the word "robot", from the Czech for forced labor, in his 1920 play <i>R.U.R.</i>, whose artificial workers ultimately turn on their creators. The machine that actually launched industrial robotics forty years later was far more prosaic: a hydraulic arm that could repeat a sequence of movements recorded on a magnetic drum.</p>
<p>Its inventor, George Devol, filed his patent for "programmed article transfer" in 1954. With Joseph Engelberger, a physicist with a gift for salesmanship, he founded Unimation, and in 1961 the first Unimate went to work at a General Motors plant in New Jersey, unloading red-hot castings from a die-casting machine. The appeal was obvious: the robot took on a hot, hazardous and monotonous task, and it could do so around the clock without fatigue.</p>
<p>For the next forty years, industrial robots remained powerful, fast and potentially lethal machines, fenced off from human workers and concentrated in automotive and electronics manufacturing. The arrival of collaborative robots in the 2000s changed the picture. Equipped with force sensors and speed limits, cobots can share a workspace with people, are typically programmed by demonstration rather than by specialized code and cost far less to deploy, opening automation to small and medium-sized firms.</p>
<p>Adoption has accelerated sharply. According to the International Federation of Robotics, the global operational stock of industrial robots reached a record five million units in 2025, after more than 600,000 new installations that year. China dominates the market, accounting for well over half of new deployments, a reflection of both its manufacturing scale and deliberate industrial policy in the face of an ageing workforce.</p>
<p>The economic consequences remain contested. Studies have found that robot adoption can reduce employment and wages for some workers in exposed industries, while raising productivity and creating jobs elsewhere — in programming, maintenance and integration. The next frontier, humanoid robots designed to operate in environments built for people, is attracting vast investment, though so far their speed, reliability and cost lag well behind those of conventional automation.</p>`,
      vocab: [["to coin a word", "cunhar uma palavra"], ["forced labor", "trabalho forçado"], ["to turn on someone", "voltar-se contra alguém"], ["prosaic", "prosaico"], ["hydraulic arm", "braço hidráulico"], ["magnetic drum", "tambor magnético"], ["to file a patent", "registrar uma patente"], ["salesmanship", "habilidade de vendas"], ["casting", "peça fundida"], ["hazardous", "perigoso, arriscado"], ["monotonous", "monótono"], ["fatigue", "fadiga, cansaço"], ["lethal", "letal"], ["fenced off", "isolado por cerca"], ["force sensor", "sensor de força"], ["programmed by demonstration", "programado por demonstração"], ["to deploy", "implantar"], ["operational stock", "estoque em operação"], ["ageing workforce", "força de trabalho envelhecida"], ["to lag behind", "ficar atrás"]],
      task: {
        pt: `<p>Escreva de 150 a 200 palavras em inglês, em dois parágrafos.</p><ol><li>Resuma como os robôs industriais evoluíram, do Unimate aos cobots.</li><li>Dê a sua opinião: que medidas governos e empresas deveriam adotar para proteger trabalhadores afetados pela automação?</li></ol>`,
        en: `<p>Write 150 to 200 words in English, in two paragraphs.</p><ol><li>Summarize how industrial robots evolved, from Unimate to cobots.</li><li>Give your opinion: what should governments and companies do to protect workers affected by automation?</li></ol>` },
      ex: [
        [
          ["The word \"robot\" originally referred to ___.", ["forced labor", "machines", "metal"], "Do tcheco, trabalho forçado.", "From the Czech for forced labor."],
          ["Engelberger contributed to Unimation mainly through his ___.", ["talent for selling", "patent", "work at General Motors"], "Físico com talento para vendas.", "A physicist with a gift for salesmanship."],
          ["Before cobots, robots were ___.", ["kept separate from human workers", "used in small companies", "programmed by demonstration"], "Isolados dos trabalhadores por cercas.", "Fenced off from human workers."],
          ["Cobots opened automation to smaller firms because they ___.", ["are cheaper and easier to program", "are faster than traditional robots", "need no electricity"], "Mais baratos e programados por demonstração.", "Cheaper and programmed by demonstration."],
          ["China's dominance is explained partly by ___.", ["an ageing workforce and industrial policy", "low robot prices only", "a lack of factories"], "Escala industrial e política diante do envelhecimento.", "Manufacturing scale and policy in the face of an ageing workforce."]
        ],
        { lines: [
            "Few inventions have been imagined so vividly before they [[1]].",
            "His artificial workers ultimately turn [[2]] their creators.",
            "The robot could do the task around the [[3]] without fatigue.",
            "Robots remained concentrated [[4]] automotive and electronics manufacturing.",
            "Cobots are programmed by demonstration rather [[5]] by specialized code.",
            "China accounts [[6]] well over half of new deployments.",
            "Robot adoption can reduce employment for some workers, [[7]] creating jobs elsewhere.",
            "Their speed and cost lag well behind [[8]] of conventional automation."
          ],
          answers: { 1: "existed", 2: "on", 3: "clock", 4: "in", 5: "than", 6: "for", 7: "while", 8: "those" },
          why: {
            1: ["Passado simples — existed.", "Past simple — existed."],
            2: ["Turn on someone — voltar-se contra alguém.", "Turn on someone — attack them."],
            3: ["Around the clock — 24 horas por dia.", "Around the clock — day and night."],
            4: ["Concentrated in — concentrado em.", "Concentrated in."],
            5: ["Rather than — em vez de.", "Rather than."],
            6: ["Account for — representar.", "Account for — make up."],
            7: ["While + -ing — ao mesmo tempo que.", "While + -ing — at the same time as."],
            8: ["Those of — os de (evita repetição).", "Those of — avoids repetition."]
          } },
        { lines: [
            "Čapek imagined robots very [[1]].",
            "Devol's patent described a [[2]] arm.",
            "The task was hot, hazardous and [[3]].",
            "Early robots were potentially [[4]].",
            "Cobots cost far less to [[5]].",
            "Robots can raise [[6]]."
          ],
          hint: { 1: "VIVID", 2: "PROGRAM", 3: "MONOTONY", 4: "LETHALITY", 5: "DEPLOYMENT", 6: "PRODUCTIVE" },
          answers: { 1: "vividly", 2: "programmed", 3: "monotonous", 4: "lethal", 5: "deploy", 6: "productivity" },
          why: {
            1: ["Advérbio de vivid — vividly.", "Adverb from vivid — vividly."],
            2: ["Particípio usado como adjetivo — programmed.", "Participle used as an adjective — programmed."],
            3: ["Adjetivo de monotony — monotonous.", "Adjective from monotony — monotonous."],
            4: ["Adjetivo de lethality — lethal.", "Adjective from lethality — lethal."],
            5: ["Verbo de deployment — deploy.", "Verb from deployment — deploy."],
            6: ["Substantivo de productive — productivity.", "Noun from productive — productivity."]
          } },
        { lines: [
            ["Čapek invented the word \"robot\" in 1920.", "COINED", "The word \"robot\" [[1]] Čapek in 1920."],
            ["The robot did the dangerous task instead of a person.", "TOOK", "The robot [[2]] dangerous task."],
            ["Industrial robots were kept apart from human workers.", "FENCED", "Industrial robots were [[3]] human workers."],
            ["China installs more than half of all new robots.", "ACCOUNTS", "China [[4]] half of all new robots."],
            ["Humanoids are still much slower than conventional robots.", "LAG", "Humanoids still [[5]] conventional robots in speed."]
          ],
          answers: {
            1: ["was coined by"],
            2: ["took on the", "took over the"],
            3: ["fenced off from"],
            4: ["accounts for over", "accounts for more than"],
            5: ["lag well behind", "lag far behind", "lag behind"]
          },
          why: {
            1: ["Passiva — was coined by.", "Passive — was coined by."],
            2: ["Take on — assumir (uma tarefa).", "Take on — accept a task."],
            3: ["Fence off from — isolar com cerca.", "Fence off from — separate with a fence."],
            4: ["Account for — representar.", "Account for — make up."],
            5: ["Lag behind — ficar atrás.", "Lag behind — be slower than."]
          } }
      ]
    },
    C1: {
      text: `
<h2>Automation's second act: from caged arms to humanoids</h2>
<p>The robot entered the language as a warning. In Karel Čapek's 1920 play <i>R.U.R.</i>, mass-produced artificial labourers — the word derives from the Czech <i>robota</i>, forced labour — eventually exterminate their makers. The industrial reality, when it arrived in 1961, could hardly have been more mundane: a hydraulic Unimate arm, devised by George Devol and commercialized by Joseph Engelberger, lifting die-cast parts at a General Motors plant in New Jersey. Yet the contrast between the two encapsulates a tension that has accompanied automation ever since: between fears of displacement and the more incremental reality of machines taking over specific tasks.</p>
<p>For most of their history, industrial robots were specialized capital goods. Heavy, fast and blind to their surroundings, they had to be caged, precisely fixtured and programmed by specialists, which confined them largely to high-volume automotive and electronics production. Their economic logic was straightforward substitution for labour in tasks that were dangerous, repetitive or demanding a precision humans could not sustain.</p>
<p>Two shifts have since broadened that logic. The first was the collaborative robot, which, by combining force-limiting hardware with intuitive programming, made automation viable for small batches and smaller firms, and turned the robot from a replacement into a tool that works alongside an operator. The second is the integration of machine vision and learning, which allows robots to handle variability — irregular objects, shifting layouts — that once required a human. Their combined effect is visible in the data: the International Federation of Robotics reports that the operational stock of industrial robots reached five million units in 2025, more than double the figure of seven years earlier, with China alone accounting for well over half of new installations amid concerns about an ageing workforce.</p>
<p>What this means for employment remains genuinely disputed. Influential econometric studies of the United States have associated robot exposure with lower employment and wages in affected local labour markets, while research in other countries points to productivity gains, reallocation rather than net loss, and growing demand for technicians, integrators and programmers. Much depends on policy: on training systems, on how gains are shared and on the pace of adoption. The current enthusiasm for humanoid robots, designed to slot into environments built for people, will test these arguments anew. If such machines achieve the dexterity and reliability their backers promise — a considerable if — automation could extend from the structured factory floor into warehouses, retail and care, where the social stakes are considerably higher.</p>`,
      vocab: [["to exterminate", "exterminar"], ["mundane", "banal"], ["to devise", "conceber, inventar"], ["to commercialize", "comercializar"], ["to encapsulate", "sintetizar"], ["displacement", "deslocamento (de trabalhadores)"], ["capital goods", "bens de capital"], ["fixtured", "fixado em gabaritos"], ["confined to", "restrito a"], ["substitution for labour", "substituição de mão de obra"], ["small batches", "pequenos lotes"], ["machine vision", "visão computacional"], ["variability", "variabilidade"], ["econometric study", "estudo econométrico"], ["labour market", "mercado de trabalho"], ["reallocation", "realocação"], ["net loss", "perda líquida"], ["to slot into", "encaixar-se em"], ["dexterity", "destreza"], ["stakes", "o que está em jogo"]],
      task: {
        pt: `<p>Escreva um ensaio curto, de 250 a 300 palavras, em inglês. Pergunta: os robôs humanoides em armazéns, no comércio e no cuidado de pessoas devem ser incentivados ou regulados com cautela?</p><p>Use argumentos do texto sobre emprego, produtividade e política pública, considere ao menos um contra-argumento e conclua com uma posição clara. Use registro formal.</p>`,
        en: `<p>Write a short essay of 250 to 300 words in English. Question: should humanoid robots in warehouses, retail and care work be encouraged or cautiously regulated?</p><p>Use arguments from the text about employment, productivity and public policy, address at least one counterargument and end with a clear position. Use a formal register.</p>` },
      about: "on whether humanoid robots in warehouses, retail and care work should be encouraged or cautiously regulated",
      ex: [
        [
          ["The contrast between Čapek's play and Unimate illustrates ___.", ["the gap between fears of replacement and gradual reality", "the failure of early robots", "the end of human labour"], "Medo de substituição versus tarefas específicas.", "Fear of displacement versus specific tasks."],
          ["Early industrial robots were confined to large-scale production because they ___.", ["needed cages, fixtures and specialist programming", "were too slow", "could not lift heavy parts"], "Gaiolas, gabaritos e especialistas.", "Cages, fixtures and specialists."],
          ["The text says collaborative robots turned the robot into ___.", ["a tool working alongside an operator", "a replacement for all workers", "a toy"], "De substituto a ferramenta.", "From replacement to tool."],
          ["Machine vision and learning allow robots to ___.", ["deal with irregular objects and changing layouts", "work without electricity", "replace engineers"], "Lidar com variabilidade.", "Handle variability."],
          ["According to the text, research on employment ___.", ["shows mixed results", "proves robots destroy jobs everywhere", "proves robots create jobs everywhere"], "Resultados genuinamente disputados.", "Genuinely disputed results."],
          ["The phrase \"a considerable if\" expresses ___.", ["doubt about the promises for humanoids", "certainty about humanoids", "criticism of Čapek"], "Dúvida sobre destreza e confiabilidade prometidas.", "Doubt about the promised dexterity and reliability."]
        ],
        { lines: [
            "The industrial reality could [[1]] have been more mundane.",
            "The contrast encapsulates a tension that has accompanied automation [[2]] since.",
            "Robots were blind [[3]] their surroundings.",
            "This confined them largely [[4]] automotive and electronics production.",
            "Cobots made automation viable [[5]] small batches.",
            "The stock was more than double the figure of seven years [[6]].",
            "Studies point to reallocation rather [[7]] net loss.",
            "Humanoids will test these arguments [[8]]."
          ],
          answers: { 1: ["hardly", "scarcely"], 2: "ever", 3: "to", 4: "to", 5: "for", 6: ["earlier", "before"], 7: "than", 8: "anew" },
          why: {
            1: ["Could hardly — dificilmente poderia.", "Could hardly — almost could not."],
            2: ["Ever since — desde então.", "Ever since."],
            3: ["Blind to — cego para.", "Blind to."],
            4: ["Confine to — restringir a.", "Confine to."],
            5: ["Viable for — viável para.", "Viable for."],
            6: ["Seven years earlier — sete anos antes.", "Seven years earlier."],
            7: ["Rather than.", "Rather than."],
            8: ["Anew — de novo.", "Anew — again."]
          } },
        { lines: [
            "The play features [[1]] artificial labourers.",
            "Robots took over tasks that were dangerous or [[2]].",
            "Cobots use [[3]] programming.",
            "Robots can now handle [[4]] objects.",
            "Some studies found a [[5]] of workers.",
            "Humanoids must achieve greater [[6]]."
          ],
          hint: { 1: "PRODUCE", 2: "REPEAT", 3: "INTUITION", 4: "REGULAR", 5: "DISPLACE", 6: "RELY" },
          answers: { 1: ["mass-produced", "massproduced"], 2: "repetitive", 3: "intuitive", 4: "irregular", 5: "displacement", 6: "reliability" },
          why: {
            1: ["Mass- + particípio — mass-produced.", "Mass- + participle — mass-produced."],
            2: ["Adjetivo de repeat — repetitive.", "Adjective from repeat — repetitive."],
            3: ["Adjetivo de intuition — intuitive.", "Adjective from intuition — intuitive."],
            4: ["Prefixo ir- — irregular.", "The prefix ir- — irregular."],
            5: ["Substantivo de displace — displacement.", "Noun from displace — displacement."],
            6: ["Substantivo de rely — reliability.", "Noun from rely — reliability."]
          } },
        { lines: [
            ["The word \"robot\" comes from the Czech for forced labour.", "DERIVES", "The word \"robot\" [[1]] Czech word for forced labour."],
            ["Robots replaced workers in dangerous tasks.", "SUBSTITUTED", "Robots [[2]] workers in dangerous tasks."],
            ["Cobots made automation possible for smaller firms.", "VIABLE", "Cobots [[3]] smaller firms."],
            ["China installs well over half of new robots.", "ACCOUNTING", "New installations are high, with China [[4]] half of them."],
            ["It is very uncertain whether humanoids will be reliable.", "IF", "Humanoids may become reliable, but that is [[5]]."]
          ],
          answers: {
            1: ["derives from the"],
            2: ["were substituted for"],
            3: ["made automation viable for"],
            4: ["accounting for over", "accounting for more than", "accounting for well over"],
            5: ["a considerable if", "a big if", "a very big if"]
          },
          why: {
            1: ["Derive from — derivar de.", "Derive from."],
            2: ["Substitute A for B — colocar A no lugar de B (aqui, na passiva).", "Substitute A for B — put A in place of B (here passive)."],
            3: ["Make + objeto + adjetivo — tornar viável.", "Make + object + adjective."],
            4: ["With + sujeito + -ing — com a China representando.", "With + subject + -ing."],
            5: ["A big/considerable if — um grande \"se\".", "A big/considerable if — a big uncertainty."]
          } }
      ]
    }
  }
};
