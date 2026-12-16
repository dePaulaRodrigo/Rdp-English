export default {
  set: "falcon9-landing", area: "tecnologia", icon: "🚀", order: 731, year: 2015,
  title: "The Rocket That Came Back",
  sub: { pt: "O primeiro pouso de um estágio do Falcon 9 (21 de dezembro de 2015) e os foguetes reutilizáveis", en: "The first landing of a Falcon 9 stage (21 December 2015) and reusable rockets" },
  sum: { pt: "Durante mais de 50 anos, quase todo foguete orbital era usado uma única vez e depois descartado. Em 21 de dezembro de 2015, o primeiro estágio de um Falcon 9, da SpaceX, voltou e pousou de pé na Flórida depois de colocar satélites em órbita. O texto explica por que isso era tão difícil, como a reutilização mudou o custo de chegar ao espaço e o que ainda é debatido sobre esse modelo.", en: "For more than 50 years, almost every orbital rocket was used only once and then thrown away. On 21 December 2015, the first stage of a SpaceX Falcon 9 came back and landed upright in Florida after putting satellites into orbit. The text explains why this was so hard, how reuse changed the cost of reaching space and what is still debated about this model." },
  tags: ["technology", "tecnologia", "space", "espaço", "rocket", "foguete", "SpaceX", "Falcon 9", "reusable rockets", "foguetes reutilizáveis", "satellite", "satélite", "aerospace", "aeroespacial"],
  pro: "engineer or technology professional",
  about: "about the first landing of a Falcon 9 rocket stage",
  vocabCheck: "Check my technical vocabulary: tell me if any term would sound wrong or unusual to an English-speaking aerospace engineer, and suggest the standard term.",
  styleCheck: "Comment on register and style: point out phrases that sound unnatural, too informal or translated from Portuguese, and suggest how a technology magazine feature would phrase them.",
  sources: [
    ["SpaceX — Falcon 9", "https://www.spacex.com/vehicles/falcon-9/"],
    ["NASA Commercial Crew blog — Congratulations to SpaceX on Historic Booster Landing (2015)", "https://blogs.nasa.gov/commercialcrew/2015/12/22/congratulations-to-spacex-on-historic-booster-landing/"],
    ["The Planetary Society — SpaceX Falcon 9 Returns to Flight, Sticks Landing at Cape Canaveral (2015)", "https://www.planetary.org/articles/20151221-spacex-rtf-sticks-landing"],
    ["Space.com — SpaceX Lands Orbital Rocket Successfully in Historic First (2015)", "https://www.space.com/31420-spacex-rocket-landing-success.html"],
  ],
  levels: {
    A2: {
      text: `
<h2>A rocket lands standing up</h2>
<p>A rocket is very expensive. For many years, every big rocket that went to space was used only one time. After the launch, its parts fell into the ocean and were lost. Imagine flying from São Paulo to Rio in a new plane and then throwing the plane away!</p>
<p>An American company, SpaceX, wanted to change this. Its rocket, the Falcon 9, has two parts, called stages. The first stage is the big, heavy bottom part. It pushes the rocket up for about two or three minutes. Then it separates, and the second stage continues to space.</p>
<p>SpaceX's idea was to bring the first stage back. After it separates, it turns around, starts its engines again, opens four small legs and lands standing up, like in science fiction films. The company tried many times and failed. Some rockets fell over and exploded.</p>
<p>Then, on 21 December 2015, it finally worked. A Falcon 9 put 11 satellites into orbit, and its first stage came back and landed in Florida. People cheered. Today, SpaceX uses the same first stages again and again, some of them more than 20 times.</p>`,
      vocab: [["rocket", "foguete"], ["expensive", "caro"], ["launch", "lançamento"], ["part", "parte, peça"], ["to throw away", "jogar fora"], ["stage", "estágio"], ["heavy", "pesado"], ["bottom", "parte de baixo"], ["to push", "empurrar"], ["to separate", "separar-se"], ["engine", "motor"], ["leg", "perna"], ["to land", "pousar"], ["to fail", "fracassar, falhar"], ["to explode", "explodir"], ["satellite", "satélite"], ["to cheer", "comemorar, aplaudir"]],
      task: {
        pt: `<p>Escreva de 3 a 5 frases em inglês sobre o texto. Responda: por que os foguetes eram caros? O que a SpaceX fez de diferente? O que aconteceu em 21 de dezembro de 2015?</p><p>Use o passado: <i>was, wanted, tried, failed, landed</i>.</p>`,
        en: `<p>Write 3 to 5 sentences in English about the text. Answer: why were rockets expensive? What did SpaceX do differently? What happened on 21 December 2015?</p><p>Use the past: <i>was, wanted, tried, failed, landed</i>.</p>` },
      ex: [
        [
          ["For many years, big rockets were used ___.", ["only one time", "ten times", "every day"], "Só uma vez.", "Only once."],
          ["The first stage is the ___ part of the rocket.", ["bottom", "top", "smallest"], "A parte de baixo, grande e pesada.", "The big, heavy bottom part."],
          ["After it separates, the first stage ___.", ["turns around and lands", "goes to the Moon", "stays in space"], "Volta e pousa.", "It turns around and lands."],
          ["Before 2015, some rockets ___ when they tried to land.", ["exploded", "disappeared", "flew to Brazil"], "Alguns explodiram.", "Some exploded."],
          ["On 21 December 2015, the rocket put ___ satellites into orbit.", ["11", "2", "100"], "Onze satélites.", "Eleven satellites."]
        ],
        [
          ["A machine that makes a rocket or car move is an ___.", ["engine", "orbit", "stage"], "Engine — motor.", "Engine."],
          ["To come down to the ground after flying is to ___.", ["land", "launch", "push"], "Land — pousar.", "Land."],
          ["The opposite of light (in weight) is ___.", ["heavy", "expensive", "bottom"], "Heavy — pesado.", "Heavy."],
          ["To put something in the trash is to ___ it away.", ["throw", "cheer", "fail"], "Throw away — jogar fora.", "Throw away."],
          ["To not succeed is to ___.", ["fail", "land", "separate"], "Fail — fracassar.", "Fail."]
        ],
        { lines: [
            "In the past, rockets were used once and then thrown [[1]].",
            "The Falcon 9 has two parts, called [[2]].",
            "The first stage turns around, starts its [[3]] again and [[4]] standing up.",
            "Before success, some rockets fell over and [[5]].",
            "In 2015, a first stage came back after putting 11 [[6]] into orbit."
          ],
          bank: ["away", "stages", "engines", "lands", "exploded", "satellites", "wheels", "sleeps", "planets"],
          answers: { 1: "away", 2: "stages", 3: "engines", 4: "lands", 5: "exploded", 6: "satellites" },
          why: {
            1: ["Throw away — jogar fora.", "Throw away."],
            2: ["Stages — estágios.", "Stages."],
            3: ["Engines — motores.", "Engines."],
            4: ["Lands — pousa.", "Lands."],
            5: ["Exploded — explodiram.", "Exploded."],
            6: ["Satellites — satélites.", "Satellites."]
          } },
        { id: "sequence", title: "First, Then, After That",
          ipt: "Escolha o conector ou a forma certa para contar a sequência do voo.",
          ien: "Choose the correct linking word or form to tell the sequence of the flight.",
          lines: [
            "[[1]], the first stage pushes the rocket up.",
            "[[2]] about two or three minutes, it separates.",
            "The second stage [[3]] to space with the satellites.",
            "[[4]] that, the first stage turns around.",
            "[[5]], it opens its legs and lands."
          ],
          opts: { 1: ["First", "Finally", "After"], 2: ["After", "Before", "Then"], 3: ["continues", "continue", "continuing"], 4: ["After", "First", "Finally"], 5: ["Finally", "First", "Before"] },
          answers: { 1: "First", 2: "After", 3: "continues", 4: "After", 5: "Finally" },
          why: {
            1: ["Começo da sequência — First.", "Start of the sequence — First."],
            2: ["After + período — depois de.", "After + period."],
            3: ["Sujeito singular — continues.", "Singular subject — continues."],
            4: ["After that — depois disso.", "After that."],
            5: ["Fim da sequência — Finally.", "End of the sequence — Finally."]
          } }
      ]
    },
    B1: {
      text: `
<h2>Why landing a rocket was so hard</h2>
<p>Imagine throwing a pencil over a building and having it land upright on its tip, in the wind, on the other side. That is how engineers sometimes describe the challenge of landing an orbital rocket booster. Since the 1950s, almost all orbital rockets had been expendable: their stages fell into the sea or burned up after a single flight. The US Space Shuttle was partly reusable, but repairing it between missions was so complex that it never became cheap.</p>
<p>SpaceX designed its Falcon 9 rocket with reuse in mind. After the first stage separates, at a height of about 70 kilometers and several times the speed of sound, it flips over and fires some of its nine engines to slow down and steer back. Grid fins at the top control its direction through the atmosphere, and four legs unfold just before touchdown. The engines must reduce its speed from hypersonic to almost zero at exactly the right moment, because the booster cannot hover.</p>
<p>The first attempts, in 2015, failed: boosters hit a landing platform at sea too hard or tipped over. Then, on 21 December 2015, after launching 11 communications satellites, a Falcon 9 first stage landed at Cape Canaveral, Florida. It was the first time an orbital-class rocket stage had returned and landed vertically. In March 2017, SpaceX flew a previously used booster for the first time.</p>
<p>Reuse helped to lower launch prices and increase the number of launches dramatically. By the 2020s, SpaceX was launching more than any other organization in the world, and some boosters had flown more than 20 times. Other companies and space agencies began developing their own reusable rockets.</p>`,
      vocab: [["upright", "de pé, na vertical"], ["tip", "ponta"], ["booster", "propulsor (primeiro estágio)"], ["expendable", "descartável"], ["to burn up", "queimar-se completamente"], ["reusable", "reutilizável"], ["with reuse in mind", "pensando na reutilização"], ["speed of sound", "velocidade do som"], ["to flip over", "virar"], ["to fire an engine", "acionar um motor"], ["to steer", "dirigir, direcionar"], ["grid fins", "aletas em grade"], ["to unfold", "abrir, desdobrar"], ["touchdown", "pouso"], ["hypersonic", "hipersônico"], ["to hover", "pairar"], ["to tip over", "tombar"], ["vertically", "verticalmente"]],
      task: {
        pt: `<p>Escreva um parágrafo de 80 a 120 palavras em inglês. Explique, com as suas palavras, por que pousar um foguete é tão difícil e por que a reutilização é importante. Termine com a sua opinião: foguetes mais baratos trazem mais benefícios ou mais problemas (por exemplo, lixo espacial)?</p><p>Dica: use conectores como <i>because, so, as a result, on the other hand</i>.</p>`,
        en: `<p>Write a paragraph of 80 to 120 words in English. Explain, in your own words, why landing a rocket is so difficult and why reuse matters. End with your opinion: do cheaper rockets bring more benefits or more problems (for example, space debris)?</p><p>Tip: use linking words such as <i>because, so, as a result, on the other hand</i>.</p>` },
      ex: [
        [
          ["The pencil comparison shows that landing a booster is ___.", ["extremely difficult", "easy with practice", "dangerous for buildings"], "Extremamente difícil.", "Extremely difficult."],
          ["The Space Shuttle never became cheap because ___.", ["repairs between missions were complex", "it was expendable", "it could not reach orbit"], "Os reparos eram complexos.", "Repairs were complex."],
          ["Grid fins are used to ___.", ["control direction in the atmosphere", "hold satellites", "land on the sea"], "Controlar a direção.", "Control direction."],
          ["The engines must be fired at exactly the right moment because ___.", ["the booster cannot hover", "fuel is free", "the legs are weak"], "O propulsor não consegue pairar.", "The booster cannot hover."],
          ["SpaceX first flew a used booster in ___.", ["March 2017", "December 2015", "2020"], "Março de 2017.", "March 2017."]
        ],
        { title: "Technical Vocabulary in Context",
          lines: [
            "Most rockets were [[1]]: they were used only once.",
            "The Falcon 9 was designed with reuse in [[2]].",
            "After separation, the booster [[3]] over and fires its engines.",
            "Grid fins help to [[4]] the booster back.",
            "The legs [[5]] just before touchdown.",
            "Early boosters hit the platform too hard or tipped [[6]]."
          ],
          bank: ["expendable", "mind", "flips", "steer", "unfold", "over", "reusable", "jumps", "close"],
          answers: { 1: "expendable", 2: "mind", 3: "flips", 4: "steer", 5: "unfold", 6: "over" },
          why: {
            1: ["Expendable — descartável.", "Expendable."],
            2: ["With X in mind — pensando em X.", "With X in mind."],
            3: ["Flip over — virar.", "Flip over."],
            4: ["Steer — direcionar.", "Steer."],
            5: ["Unfold — abrir-se.", "Unfold."],
            6: ["Tip over — tombar.", "Tip over."]
          } },
        { lines: [
            "The booster must land [[1]] on its legs.",
            "Repairing the Shuttle was very [[2]].",
            "The booster travels at several times the speed of sound: it is [[3]].",
            "The first landing [[4]] failed.",
            "Reuse led to a dramatic [[5]] in launch prices.",
            "The number of launches increased [[6]]."
          ],
          hint: { 1: "UPRIGHTLY", 2: "COMPLEXITY", 3: "SONIC", 4: "ATTEMPT", 5: "REDUCE", 6: "DRAMATIC" },
          answers: { 1: "upright", 2: "complex", 3: "supersonic", 4: "attempts", 5: "reduction", 6: "dramatically" },
          why: {
            1: ["Upright funciona como advérbio — upright.", "Upright works as an adverb — upright."],
            2: ["Adjetivo de complexity — complex.", "Adjective from complexity — complex."],
            3: ["Super- + sonic — supersonic.", "Super- + sonic — supersonic."],
            4: ["Substantivo plural — attempts.", "Plural noun — attempts."],
            5: ["Substantivo de reduce — reduction.", "Noun from reduce — reduction."],
            6: ["Advérbio de dramatic — dramatically.", "Adverb from dramatic — dramatically."]
          } },
        [
          ["The text mentions the Space Shuttle to show that ___.", ["reuse alone does not guarantee low costs", "SpaceX copied it", "it was a failure in every way"], "Reutilizar não basta: tem de ser barato.", "Reuse alone is not enough."],
          ["The early failures suggest that SpaceX ___.", ["learned through repeated attempts", "gave up quickly", "had no engineers"], "Aprendeu tentando várias vezes.", "It learned through repeated attempts."],
          ["Landing vertically was a big deal mainly because ___.", ["no orbital-class stage had done it before", "it was the first rocket launch", "it carried astronauts"], "Nenhum estágio orbital havia feito isso.", "No orbital-class stage had done it."],
          ["The last paragraph implies that reuse ___.", ["changed the whole space industry", "made rockets more dangerous", "was abandoned"], "Mudou o setor inteiro.", "It changed the whole industry."]
        ]
      ]
    },
    B2: {
      text: `
<h2>From expendable to reusable</h2>
<p>For most of the space age, rockets were the only vehicles that humanity routinely destroyed after a single use. Expendable launchers made a certain sense when governments were the main customers and flights were rare, but they kept the price of reaching orbit stubbornly high. NASA's Space Shuttle, conceived in the 1970s as a reusable system, demonstrated the principle without delivering the economics: refurbishing the orbiter and its solid rocket boosters between flights proved so labor-intensive that each mission cost far more than originally promised.</p>
<p>SpaceX pursued a narrower goal. Rather than reusing an entire spacecraft, it set out to recover the Falcon 9's first stage, which accounts for the largest share of the rocket's cost. The engineering problem was formidable. After stage separation, the booster is traveling at several times the speed of sound, high above the ground and moving away from the launch site. It must reorient itself, perform a "boostback" burn to reverse direction (when returning to land), an "entry" burn to survive the descent through the denser atmosphere and a final "landing" burn timed so precisely that velocity reaches zero just as the legs touch down — the booster's minimum thrust is too high for it to hover.</p>
<p>After several failed attempts in 2015 to land on an autonomous drone ship, the company succeeded on land on 21 December 2015, recovering the first stage of a mission that placed 11 communications satellites in orbit. The first reflight of a recovered booster followed in March 2017. Over the following years, recovery became routine, turnaround times shrank and individual boosters accumulated dozens of flights.</p>
<p>The consequences reached far beyond one company. Lower prices and higher flight rates enabled large satellite constellations and expanded access for smaller countries, universities and startups. They also intensified concerns about orbital congestion and space debris, and raised questions about the market dominance of a single private provider. Reusability, once regarded as an engineering curiosity, has become the benchmark against which new launch systems are judged.</p>`,
      vocab: [["space age", "era espacial"], ["launcher", "lançador, veículo lançador"], ["stubbornly", "teimosamente"], ["to conceive", "conceber"], ["to refurbish", "recondicionar"], ["orbiter", "orbitador"], ["labor-intensive", "que exige muita mão de obra"], ["to recover", "recuperar"], ["formidable", "formidável, enorme"], ["stage separation", "separação de estágios"], ["to reorient", "reorientar"], ["burn", "queima (acionamento dos motores)"], ["descent", "descida"], ["thrust", "empuxo"], ["drone ship", "navio-drone"], ["reflight", "novo voo"], ["turnaround time", "tempo de preparação entre voos"], ["constellation", "constelação (de satélites)"], ["orbital congestion", "congestionamento orbital"], ["space debris", "lixo espacial"]],
      task: {
        pt: `<p>Escreva de 150 a 200 palavras em inglês, em dois parágrafos.</p><ol><li>Explique, como num artigo para uma revista de tecnologia, por que a SpaceX focou no primeiro estágio e o que torna o pouso tão difícil.</li><li>Discuta um efeito positivo e um negativo da queda no preço dos lançamentos.</li></ol>`,
        en: `<p>Write 150 to 200 words in English, in two paragraphs.</p><ol><li>Explain, as in an article for a technology magazine, why SpaceX focused on the first stage and what makes landing so difficult.</li><li>Discuss one positive and one negative effect of falling launch prices.</li></ol>` },
      ex: [
        [
          ["According to the text, expendable rockets made sense when ___.", ["governments were the main customers and flights were rare", "satellites were cheap", "private companies dominated"], "Clientes governamentais e voos raros.", "Government customers and rare flights."],
          ["The Shuttle \"demonstrated the principle without delivering the economics\" means it ___.", ["was reusable but not cheap", "was cheap but not reusable", "never flew"], "Reutilizável, mas não barato.", "Reusable but not cheap."],
          ["SpaceX focused on the first stage because it ___.", ["is the most expensive part", "is the easiest to land", "carries the satellites"], "É a parte mais cara.", "It is the most expensive part."],
          ["The booster cannot hover because ___.", ["its minimum thrust is too high", "it has no fuel", "its legs are fixed"], "O empuxo mínimo é alto demais.", "Its minimum thrust is too high."],
          ["The final paragraph mentions concerns about ___.", ["space debris and market dominance", "rocket noise", "astronaut safety only"], "Lixo espacial e domínio de mercado.", "Space debris and market dominance."]
        ],
        { lines: [
            "Rockets were the only vehicles humanity routinely destroyed [[1]] a single use.",
            "Refurbishing the orbiter proved [[2]] labor-intensive that costs soared.",
            "[[3]] than reusing an entire spacecraft, SpaceX recovered the first stage.",
            "The first stage accounts [[4]] the largest share of the rocket's cost.",
            "The booster is moving away [[5]] the launch site.",
            "Velocity must reach zero just [[6]] the legs touch down.",
            "The first reflight followed [[7]] March 2017.",
            "Reusability has become the benchmark [[8]] which new systems are judged."
          ],
          answers: { 1: "after", 2: "so", 3: "Rather", 4: "for", 5: "from", 6: "as", 7: "in", 8: "against" },
          why: {
            1: ["After a single use — depois de um só uso.", "After a single use."],
            2: ["So + adjetivo + that.", "So + adjective + that."],
            3: ["Rather than.", "Rather than."],
            4: ["Account for — representar.", "Account for."],
            5: ["Away from — para longe de.", "Away from."],
            6: ["Just as — exatamente quando.", "Just as."],
            7: ["In + mês/ano.", "In + month/year."],
            8: ["Against which — com base no qual.", "Against which."]
          } },
        { lines: [
            "Expendable rockets kept the price of orbit [[1]] high.",
            "The Shuttle was [[2]] in the 1970s.",
            "Each refurbishment required [[3]] work.",
            "The engineering problem was [[4]].",
            "Boosters' [[5]] times shrank over the years.",
            "Lower prices [[6]] access to space for smaller countries."
          ],
          hint: { 1: "STUBBORN", 2: "CONCEPT", 3: "EXTEND", 4: "FORMIDABLY", 5: "TURN AROUND", 6: "EXPANSION" },
          answers: { 1: "stubbornly", 2: "conceived", 3: "extensive", 4: "formidable", 5: "turnaround", 6: "expanded" },
          why: {
            1: ["Advérbio — stubbornly.", "Adverb — stubbornly."],
            2: ["Verbo conceive, na passiva — conceived.", "Verb conceive, passive — conceived."],
            3: ["Adjetivo de extend — extensive.", "Adjective from extend — extensive."],
            4: ["Adjetivo de formidably — formidable.", "Adjective from formidably — formidable."],
            5: ["Substantivo composto — turnaround.", "Compound noun — turnaround."],
            6: ["Verbo de expansion, no passado — expanded.", "Verb from expansion, past — expanded."]
          } },
        { lines: [
            ["SpaceX did not try to reuse an entire spacecraft; it recovered the first stage.", "RATHER", "SpaceX recovered the first stage [[1]] an entire spacecraft."],
            ["The first stage represents the largest part of the rocket's cost.", "ACCOUNTS", "The first stage [[2]] largest share of the rocket's cost."],
            ["The booster's thrust is so high that it cannot hover.", "TOO", "The booster's minimum thrust is [[3]] hover."],
            ["Recovering boosters became a normal operation.", "ROUTINE", "Recovering boosters [[4]] operation."],
            ["People once saw reusability as an engineering curiosity.", "REGARDED", "Reusability was once [[5]] engineering curiosity."]
          ],
          answers: {
            1: ["rather than reusing"],
            2: ["accounts for the"],
            3: ["too high to"],
            4: ["became a routine"],
            5: ["regarded as an"]
          },
          why: {
            1: ["Rather than + -ing.", "Rather than + -ing."],
            2: ["Account for — representar.", "Account for."],
            3: ["Too + adjetivo + to.", "Too + adjective + to."],
            4: ["Become a routine + substantivo.", "Become a routine + noun."],
            5: ["Be regarded as — ser visto como.", "Be regarded as."]
          } }
      ]
    },
    C1: {
      text: `
<h2>Reusability and the economics of access to orbit</h2>
<p>That orbital launch vehicles were, for six decades, almost universally discarded after a single flight was less a law of physics than a consequence of institutional incentives. Early rockets descended from ballistic missiles, which are by definition expendable; governments that bought launches in small numbers had little reason to absorb the development risk of recovery; and the one major attempt at reusability, the Space Shuttle, became a cautionary tale. Its orbiters flew repeatedly, but the inspection and refurbishment they required between missions consumed so much labor that the program's cost per flight vastly exceeded early projections, and the lesson many drew was that reuse simply did not pay.</p>
<p>SpaceX's approach inverted the premise by narrowing it. Instead of a fully reusable system, it targeted the Falcon 9 first stage — the most expensive component, containing nine of the vehicle's ten engines — and accepted the loss of the upper stage. The physics remained unforgiving. A stage separating at hypersonic speed must be reoriented by cold-gas thrusters, decelerated by a sequence of engine burns, guided by deployable grid fins through atmospheric reentry and brought to rest with a landing burn whose timing admits no margin, since a single engine at minimum throttle produces more thrust than the near-empty stage weighs. The approach depended on iterative testing in which failure was treated as data: early attempts on autonomous drone ships ended in spectacular destruction before the first successful landing at Cape Canaveral on 21 December 2015.</p>
<p>The strategic payoff came not from that single landing but from what followed — the first reflight in 2017, steadily shorter refurbishment cycles and boosters that accumulated dozens of missions. Amortizing the first stage across many flights, combined with vertical integration and high launch cadence, allowed prices well below those of established competitors and, in turn, made previously uneconomic projects viable, most notably constellations of thousands of satellites.</p>
<p>The externalities are now central to the debate. Cheaper access has broadened participation in space activity, but it has also accelerated the crowding of low Earth orbit, complicated astronomical observation and concentrated a strategically sensitive capability in a small number of private hands. Competitors in the United States, Europe and China have responded by developing their own reusable vehicles, implicitly conceding that the question is no longer whether reuse is economical, but how the consequences of abundant launch capacity should be governed.</p>`,
      vocab: [["institutional incentives", "incentivos institucionais"], ["ballistic missile", "míssil balístico"], ["to absorb a risk", "absorver um risco"], ["cautionary tale", "exemplo do que não fazer"], ["projection", "projeção, estimativa"], ["to pay (off)", "valer a pena financeiramente"], ["premise", "premissa"], ["unforgiving", "implacável"], ["cold-gas thruster", "propulsor de gás frio"], ["to decelerate", "desacelerar"], ["deployable", "acionável, que se abre"], ["reentry", "reentrada"], ["throttle", "regulagem de potência"], ["iterative testing", "testes iterativos"], ["payoff", "retorno"], ["to amortize", "amortizar"], ["vertical integration", "integração vertical"], ["launch cadence", "frequência de lançamentos"], ["externality", "externalidade"], ["low Earth orbit", "órbita terrestre baixa"], ["to concede", "admitir, conceder"]],
      task: {
        pt: `<p>Escreva um ensaio curto, de 250 a 300 palavras, em inglês. Pergunta: o acesso barato ao espaço deveria ser regulado de forma mais rígida, por causa do lixo espacial e da concentração de poder, ou isso frearia a inovação?</p><p>Apresente os dois lados, use exemplos do texto, considere ao menos um contra-argumento e conclua com uma posição clara. Use registro formal.</p>`,
        en: `<p>Write a short essay of 250 to 300 words in English. Question: should cheap access to space be regulated more strictly, because of space debris and concentration of power, or would that slow down innovation?</p><p>Present both sides, use examples from the text, address at least one counterargument and end with a clear position. Use a formal register.</p>` },
      about: "on whether cheap access to space should be regulated more strictly",
      ex: [
        [
          ["The author argues that expendable rockets were mainly the result of ___.", ["institutional incentives", "the laws of physics", "a lack of engineers"], "Menos física, mais incentivos institucionais.", "Less physics, more institutional incentives."],
          ["The Shuttle became a \"cautionary tale\" because ___.", ["it suggested that reuse did not pay", "it never flew twice", "it was too small"], "Sugeria que reutilizar não compensava.", "It suggested reuse did not pay."],
          ["SpaceX \"inverted the premise by narrowing it\" means it ___.", ["aimed at partial rather than full reuse", "built a bigger Shuttle", "stopped trying to land"], "Mirou reutilização parcial.", "It aimed at partial reuse."],
          ["The landing burn \"admits no margin\" because ___.", ["even one engine produces more thrust than the stage weighs", "fuel runs out immediately", "the legs are fragile"], "Um só motor no mínimo empurra mais que o peso do estágio.", "One engine at minimum exceeds the stage's weight."],
          ["According to the text, the real payoff came from ___.", ["repeated reuse over many flights", "the first landing alone", "government subsidies"], "Da reutilização repetida.", "From repeated reuse."],
          ["The last sentence suggests that the debate is now about ___.", ["governing the consequences of abundant launches", "whether reuse is possible", "returning to expendable rockets"], "Como governar as consequências.", "How to govern the consequences."]
        ],
        { lines: [
            "That rockets were discarded was less a law of physics [[1]] a consequence of incentives.",
            "Early rockets descended [[2]] ballistic missiles.",
            "Governments had little reason to absorb the risk of recovery, buying launches [[3]] small numbers.",
            "The program's cost per flight vastly exceeded early [[4]].",
            "SpaceX accepted the loss [[5]] the upper stage.",
            "Failure was treated [[6]] data.",
            "The payoff came not from that single landing [[7]] from what followed.",
            "Competitors implicitly concede that the question is no [[8]] whether reuse is economical."
          ],
          answers: { 1: "than", 2: "from", 3: "in", 4: "projections", 5: "of", 6: "as", 7: "but", 8: "longer" },
          why: {
            1: ["Less X than Y.", "Less X than Y."],
            2: ["Descend from — descender de.", "Descend from."],
            3: ["In small numbers — em pequena quantidade.", "In small numbers."],
            4: ["Projections — projeções.", "Projections."],
            5: ["The loss of — a perda de.", "The loss of."],
            6: ["Treat as — tratar como.", "Treat as."],
            7: ["Not X but Y.", "Not X but Y."],
            8: ["No longer — não mais.", "No longer."]
          } },
        { lines: [
            "Ballistic missiles are, by definition, [[1]].",
            "The physics of landing remained [[2]].",
            "The stage must be [[3]] by a sequence of burns.",
            "SpaceX relied on [[4]] testing.",
            "Previously [[5]] projects became viable.",
            "Low Earth orbit is becoming [[6]] crowded."
          ],
          hint: { 1: "EXPEND", 2: "FORGIVE", 3: "ACCELERATE", 4: "ITERATE", 5: "ECONOMY", 6: "INCREASE" },
          answers: { 1: "expendable", 2: "unforgiving", 3: "decelerated", 4: "iterative", 5: "uneconomic", 6: "increasingly" },
          why: {
            1: ["Expend + -able — expendable.", "Expend + -able — expendable."],
            2: ["Un- + forgiving — unforgiving.", "Un- + forgiving — unforgiving."],
            3: ["De- + celerate, no particípio — decelerated.", "De- + celerate, participle — decelerated."],
            4: ["Adjetivo de iterate — iterative.", "Adjective from iterate — iterative."],
            5: ["Un- + economic — uneconomic.", "Un- + economic — uneconomic."],
            6: ["Advérbio — increasingly.", "Adverb — increasingly."]
          } },
        { lines: [
            ["Discarding rockets was a consequence of incentives more than of physics.", "LESS", "Discarding rockets was [[1]] physics than a consequence of incentives."],
            ["Governments had few reasons to take on the risk of recovery.", "LITTLE", "Governments had [[2]] absorb the risk of recovery."],
            ["The real payoff came from what followed, not from the single landing.", "NOT", "The payoff came [[3]] single landing but from what followed."],
            ["Spreading the cost of the stage over many flights allowed lower prices.", "AMORTIZING", "[[4]] many flights allowed lower prices."],
            ["The question is not whether reuse is economical anymore.", "LONGER", "The question is [[5]] reuse is economical."]
          ],
          answers: {
            1: ["less a law of", "less a matter of"],
            2: ["little reason to"],
            3: ["not from that", "not from the"],
            4: ["Amortizing the stage across", "Amortizing the stage over", "Amortizing the first stage across", "Amortizing the first stage over"],
            5: ["no longer whether"]
          },
          why: {
            1: ["Less X than Y.", "Less X than Y."],
            2: ["Little reason to — pouco motivo para.", "Little reason to."],
            3: ["Not from X but from Y.", "Not from X but from Y."],
            4: ["Amortize across/over — amortizar ao longo de.", "Amortize across/over."],
            5: ["No longer — não mais.", "No longer."]
          } }
      ]
    }
  }
};
