export default {
  set: "ligo-waves", area: "ciencia", icon: "🌊", order: 1011, year: 2015,
  title: "Ripples in Space-Time",
  sub: { pt: "A primeira detecção de ondas gravitacionais pelo LIGO (2015)", en: "LIGO's first detection of gravitational waves (2015)" },
  sum: { pt: "Em 14 de setembro de 2015, dois detectores nos Estados Unidos registraram, com sete milésimos de segundo de diferença, um sinal minúsculo: ondas gravitacionais produzidas pela fusão de dois buracos negros a mais de um bilhão de anos-luz. Einstein havia previsto essas ondas cem anos antes, mas achava que nunca seriam medidas. O anúncio, em fevereiro de 2016, abriu uma nova forma de observar o universo e rendeu o Nobel de Física de 2017. O texto explica como a medição foi possível.", en: "On 14 September 2015, two detectors in the United States recorded, seven thousandths of a second apart, a tiny signal: gravitational waves produced by the merger of two black holes more than a billion light-years away. Einstein had predicted these waves a hundred years earlier, but thought they would never be measured. The announcement, in February 2016, opened a new way of observing the universe and led to the 2017 Nobel Prize in Physics. The text explains how the measurement was possible." },
  tags: ["science", "ciência", "physics", "física", "gravitational waves", "ondas gravitacionais", "LIGO", "black holes", "buracos negros", "Einstein", "astronomy", "astronomia", "Nobel Prize", "general relativity", "relatividade geral"],
  pro: "scientist",
  about: "about LIGO and gravitational waves",
  vocabCheck: "Check my science vocabulary: tell me if any term would sound wrong or unusual to an English-speaking physicist or astronomer, and suggest the standard term.",
  styleCheck: "Comment on register and style: point out phrases that sound unnatural, too informal or translated from Portuguese, and suggest how a science magazine would phrase them.",
  sources: [
    ["LIGO Caltech — Gravitational waves detected 100 years after Einstein's prediction (2016)", "https://ligo.caltech.edu/news/ligo20160211"],
    ["APS News — Gravitational waves caught in the act (2016)", "https://www.aps.org/apsnews/2016/02/gravitational-waves-caught-act"],
    ["MIT News — Gravitational waves detected 100 years after Einstein's prediction (2016)", "https://news.mit.edu/2016/gravitational-waves-detected-100-years-after-einstein-prediction-0211"],
    ["LSU Physics — Gravitational waves detected 100 years after Einstein's prediction (2016)", "https://lsu.edu/physics/news/2016/02/20160211-ligo.php"],
  ],
  levels: {
    A2: {
      text: `
<h2>Hearing the universe</h2>
<p>About one hundred years ago, Albert Einstein said something surprising: when very heavy objects in space move fast, they make waves in space itself, like a stone in a lake. He called them gravitational waves. But he thought they were too small to be measured.</p>
<p>Many years later, scientists in the United States built two special detectors called LIGO, one in the state of Washington and one in Louisiana, about 3,000 kilometres apart. Each detector has two long tunnels, 4 kilometres long, in the shape of an L. Laser light travels inside the tunnels. When a gravitational wave passes, the length of the tunnels changes a tiny amount — much less than the size of a proton.</p>
<p>On 14 September 2015, early in the morning, both detectors recorded a signal. It lasted less than one second. The waves came from two black holes that crashed together more than a billion years ago, very far from Earth.</p>
<p>The scientists checked their data for months. In February 2016, they announced the discovery. Einstein was right! In 2017, three scientists from the project won the Nobel Prize in Physics.</p>`,
      vocab: [["surprising", "surpreendente"], ["heavy", "pesado"], ["object", "objeto"], ["wave", "onda"], ["stone", "pedra"], ["lake", "lago"], ["to measure", "medir"], ["to build", "construir"], ["detector", "detector"], ["tunnel", "túnel"], ["shape", "formato"], ["laser light", "luz de laser"], ["tiny", "minúsculo"], ["signal", "sinal"], ["black hole", "buraco negro"], ["to check", "verificar"]],
      task: {
        pt: `<p>Escreva de 3 a 5 frases em inglês sobre o texto. Explique o que Einstein previu, como o LIGO funciona e o que foi detectado em 2015.</p><p>Use o passado: <i>said, built, recorded, announced</i>.</p>`,
        en: `<p>Write 3 to 5 sentences in English about the text. Explain what Einstein predicted, how LIGO works and what was detected in 2015.</p><p>Use the past: <i>said, built, recorded, announced</i>.</p>` },
      ex: [
        [
          ["Einstein compared gravitational waves to ___.", ["waves from a stone in a lake", "sound in the air", "light from the sun"], "Ondas de uma pedra no lago.", "Waves from a stone in a lake."],
          ["Einstein thought the waves were ___.", ["too small to measure", "very easy to see", "dangerous"], "Pequenas demais para medir.", "Too small to measure."],
          ["Each LIGO detector has tunnels in the shape of ___.", ["an L", "a circle", "a square"], "Um L.", "An L."],
          ["The signal in 2015 lasted ___.", ["less than one second", "one hour", "one week"], "Menos de um segundo.", "Less than one second."],
          ["The waves came from ___.", ["two black holes that crashed together", "the Sun", "an earthquake"], "Dois buracos negros que colidiram.", "Two black holes that crashed together."]
        ],
        [
          ["Very, very small is ___.", ["tiny", "heavy", "surprising"], "Tiny — minúsculo.", "Tiny."],
          ["A long passage under the ground is a ___.", ["tunnel", "lake", "stone"], "Tunnel — túnel.", "Tunnel."],
          ["To find the size of something is to ___ it.", ["measure", "build", "check"], "Measure — medir.", "Measure."],
          ["The form of something is its ___.", ["shape", "signal", "wave"], "Shape — formato.", "Shape."],
          ["Something unexpected is ___.", ["surprising", "normal", "heavy"], "Surprising — surpreendente.", "Surprising."]
        ],
        { lines: [
            "Einstein said heavy objects make [[1]] in space.",
            "He thought they were too small to [[2]].",
            "Each detector has two long [[3]].",
            "Laser [[4]] travels inside them.",
            "Both detectors recorded a [[5]].",
            "The waves came from two [[6]] holes."
          ],
          bank: ["waves", "measure", "tunnels", "light", "signal", "black", "stones", "build", "white"],
          answers: { 1: "waves", 2: "measure", 3: "tunnels", 4: "light", 5: "signal", 6: "black" },
          why: {
            1: ["Waves — ondas.", "Waves."],
            2: ["Measure — medir.", "Measure."],
            3: ["Tunnels — túneis.", "Tunnels."],
            4: ["Laser light — luz de laser.", "Laser light."],
            5: ["Signal — sinal.", "Signal."],
            6: ["Black holes — buracos negros.", "Black holes."]
          } },
        { id: "passive-past", title: "Past Simple Passive",
          ipt: "Escolha a forma certa da voz passiva no passado: was/were + particípio.",
          ien: "Choose the correct form of the past simple passive: was/were + past participle.",
          lines: [
            "Gravitational waves [[1]] by Einstein about 100 years ago.",
            "The two detectors [[2]] in Washington and Louisiana.",
            "The signal [[3]] on 14 September 2015.",
            "The discovery [[4]] in February 2016.",
            "The Nobel Prize [[5]] to three scientists in 2017."
          ],
          opts: { 1: ["were predicted", "was predicted", "predicted"], 2: ["were built", "was built", "built"], 3: ["was recorded", "were recorded", "recorded"], 4: ["was announced", "were announced", "announced"], 5: ["was given", "were given", "gave"] },
          answers: { 1: "were predicted", 2: "were built", 3: "was recorded", 4: "was announced", 5: "was given" },
          why: {
            1: ["Plural — were predicted.", "Plural — were predicted."],
            2: ["Plural — were built.", "Plural — were built."],
            3: ["Singular — was recorded.", "Singular — was recorded."],
            4: ["Singular — was announced.", "Singular — was announced."],
            5: ["Singular — was given.", "Singular — was given."]
          } }
      ]
    },
    B1: {
      text: `
<h2>Einstein's waves, finally detected</h2>
<p>In 1915, Albert Einstein published his general theory of relativity, which describes gravity not as a force but as a curving of space and time. A year later, he showed that the theory predicted something strange: when massive objects accelerate, they should send out ripples in space-time that travel at the speed of light. These gravitational waves would stretch and squeeze everything they pass through. But the effect would be so weak that Einstein doubted anyone could ever measure it.</p>
<p>In the 1970s and 1980s, physicists including Rainer Weiss at MIT and Kip Thorne and Ronald Drever at Caltech proposed a way to try. The result was LIGO, the Laser Interferometer Gravitational-Wave Observatory: two identical detectors, one in Hanford, Washington, and one in Livingston, Louisiana. Each has two arms 4 kilometres long, at right angles. A laser beam is split and sent down both arms, reflected by mirrors and recombined. If a gravitational wave passes, one arm becomes very slightly longer and the other shorter, and the light reveals the difference. The change is incredibly small — thousands of times smaller than a proton — so the instruments must be protected from earthquakes, traffic and even waves on distant beaches.</p>
<p>On 14 September 2015, just days after an upgraded version of the detectors was switched on, both instruments recorded the same signal, seven milliseconds apart. Analysis showed that it had come from two black holes, about 29 and 36 times the mass of the Sun, which had spiralled into each other and merged about 1.3 billion years ago. In a fraction of a second, an amount of energy equal to about three times the mass of the Sun had been converted into gravitational waves.</p>
<p>After months of checks, the LIGO and Virgo collaborations announced the discovery on 11 February 2016, a century after Einstein's prediction. It was the first direct detection of gravitational waves and the first observation of two black holes merging. Weiss, Thorne and Barry Barish received the 2017 Nobel Prize in Physics. Since then, dozens of similar events have been observed, creating a new field: gravitational-wave astronomy.</p>`,
      vocab: [["general relativity", "relatividade geral"], ["curving", "curvatura"], ["massive", "de grande massa"], ["to accelerate", "acelerar"], ["ripple", "ondulação"], ["space-time", "espaço-tempo"], ["to stretch", "esticar"], ["to squeeze", "comprimir"], ["to doubt", "duvidar"], ["interferometer", "interferômetro"], ["arm", "braço"], ["at right angles", "em ângulo reto"], ["to split", "dividir"], ["mirror", "espelho"], ["to recombine", "recombinar"], ["earthquake", "terremoto"], ["upgraded", "aprimorado"], ["to spiral", "espiralar"], ["to merge", "fundir-se"], ["to convert", "converter"]],
      task: {
        pt: `<p>Escreva um parágrafo de 80 a 120 palavras em inglês. Explique, com as suas palavras, como o LIGO detectou as ondas gravitacionais e por que isso foi tão difícil. Termine com a sua opinião: por que você acha que descobertas como essa emocionam tanto as pessoas, mesmo quem não é cientista?</p><p>Dica: use conectores como <i>because, so, however, finally</i>.</p>`,
        en: `<p>Write a paragraph of 80 to 120 words in English. Explain, in your own words, how LIGO detected gravitational waves and why it was so difficult. End with your opinion: why do you think discoveries like this excite people so much, even those who are not scientists?</p><p>Tip: use linking words such as <i>because, so, however, finally</i>.</p>` },
      ex: [
        [
          ["Einstein's theory describes gravity as ___.", ["a curving of space and time", "a type of magnetism", "a chemical force"], "Uma curvatura do espaço e do tempo.", "A curving of space and time."],
          ["Gravitational waves ___ everything they pass through.", ["stretch and squeeze", "heat", "destroy"], "Esticam e comprimem.", "Stretch and squeeze."],
          ["The LIGO instruments must be protected from ___.", ["earthquakes and traffic", "sunlight", "cold weather"], "Terremotos e tráfego.", "Earthquakes and traffic."],
          ["The signal came from ___.", ["two black holes merging", "a supernova", "the Moon"], "Dois buracos negros se fundindo.", "Two black holes merging."],
          ["Since 2015, scientists have ___.", ["observed dozens of similar events", "found no more signals", "closed LIGO"], "Observado dezenas de eventos semelhantes.", "Observed dozens of similar events."]
        ],
        { title: "Science Vocabulary in Context",
          lines: [
            "Gravitational waves are [[1]] in space-time.",
            "The two arms are at [[2]] angles.",
            "The laser beam is reflected by [[3]].",
            "The instruments had just been [[4]].",
            "The two black holes [[5]] into one.",
            "Energy was [[6]] into gravitational waves."
          ],
          bank: ["ripples", "right", "mirrors", "upgraded", "merged", "converted", "rocks", "wrong", "lost"],
          answers: { 1: "ripples", 2: "right", 3: "mirrors", 4: "upgraded", 5: "merged", 6: "converted" },
          why: {
            1: ["Ripples — ondulações.", "Ripples."],
            2: ["At right angles — em ângulo reto.", "At right angles."],
            3: ["Mirrors — espelhos.", "Mirrors."],
            4: ["Upgraded — aprimorados.", "Upgraded."],
            5: ["Merged — fundiram-se.", "Merged."],
            6: ["Converted — convertida.", "Converted."]
          } },
        { lines: [
            "Einstein's theory of [[1]] changed physics.",
            "The effect of the waves is extremely [[2]].",
            "The change in length is [[3]] small.",
            "The two signals arrived almost [[4]].",
            "The [[5]] of the discovery came in 2016.",
            "Gravitational-wave [[6]] is a new field."
          ],
          hint: { 1: "RELATIVE", 2: "WEAKEN", 3: "CREDIBLE", 4: "SIMULTANEOUS", 5: "ANNOUNCE", 6: "ASTRONOMER" },
          answers: { 1: "relativity", 2: "weak", 3: "incredibly", 4: "simultaneously", 5: "announcement", 6: "astronomy" },
          why: {
            1: ["Substantivo — relativity.", "Noun — relativity."],
            2: ["Adjetivo — weak.", "Adjective — weak."],
            3: ["In- + credibly — incredibly.", "Adverb — incredibly."],
            4: ["Advérbio — simultaneously.", "Adverb — simultaneously."],
            5: ["Substantivo — announcement.", "Noun — announcement."],
            6: ["Substantivo — astronomy.", "Noun — astronomy."]
          } },
        [
          ["Having two detectors far apart was important because ___.", ["a real signal must appear in both", "one was a backup for holidays", "the government required it"], "Um sinal real deve aparecer nos dois.", "A real signal must appear in both."],
          ["The seven-millisecond difference suggests that ___.", ["the wave reached one detector slightly before the other", "the detectors were broken", "the signal was fake"], "A onda chegou a um detector um pouco antes.", "The wave reached one detector first."],
          ["Months of checks before the announcement show that scientists ___.", ["wanted to be sure", "were slow", "did not believe Einstein"], "Queriam ter certeza.", "Wanted to be sure."],
          ["The phrase \"a new field\" suggests that the discovery ___.", ["opened a new way of studying the universe", "ended astronomy", "was a single event"], "Abriu uma nova forma de estudar o universo.", "It opened a new way of studying the universe."]
        ]
      ]
    },
    B2: {
      text: `
<h2>Listening to colliding black holes</h2>
<p>When Albert Einstein worked out the consequences of his general theory of relativity in 1916, he concluded that accelerating masses should emit gravitational waves — disturbances in the geometry of space-time itself, propagating at the speed of light. He was also pessimistic about ever observing them. The waves would stretch and compress space by such minute amounts that no conceivable instrument, he reasoned, could register their passage.</p>
<p>It took a century to prove him half wrong. Beginning in the 1970s, Rainer Weiss of MIT and Kip Thorne and Ronald Drever of Caltech championed the idea of laser interferometry as a means of detection, and after decades of development, political battles over funding and an initial phase that detected nothing, the Laser Interferometer Gravitational-Wave Observatory was upgraded into "Advanced LIGO". Its two detectors, in Hanford, Washington, and Livingston, Louisiana, each consist of two 4-kilometre arms arranged in an L. A laser beam is split between the arms, bounced between mirrors and recombined; a passing wave lengthens one arm and shortens the other, altering how the beams interfere. The changes involved are on the order of a ten-thousandth of the width of a proton, which requires isolating the mirrors from almost every conceivable source of vibration.</p>
<p>On 14 September 2015, days before official observations were due to begin, a signal swept through both detectors seven milliseconds apart, its frequency rising in a characteristic "chirp". The waveform matched predictions for two black holes of roughly 29 and 36 solar masses spiralling together and merging some 1.3 billion light-years away. In the final fraction of a second, energy equivalent to about three solar masses had been radiated as gravitational waves — briefly outshining, in power, all the stars in the observable universe combined.</p>
<p>The collaborations spent five months scrutinizing the data before announcing the detection on 11 February 2016. The discovery confirmed a central prediction of general relativity, provided the first direct evidence that black holes can form pairs and merge, and earned Weiss, Thorne and Barry Barish the 2017 Nobel Prize in Physics. Most importantly, it gave astronomers a new sense with which to study the cosmos: where telescopes see light, gravitational-wave detectors register the vibrations of space-time, revealing events that emit little or no light at all.</p>`,
      vocab: [["to work out", "deduzir, calcular"], ["to emit", "emitir"], ["disturbance", "perturbação"], ["geometry", "geometria"], ["to propagate", "propagar-se"], ["minute", "minúsculo"], ["conceivable", "concebível"], ["to register", "registrar"], ["to champion", "defender"], ["laser interferometry", "interferometria a laser"], ["funding", "financiamento"], ["to bounce", "refletir, quicar"], ["to interfere", "interferir"], ["on the order of", "da ordem de"], ["vibration", "vibração"], ["chirp", "gorjeio, \"chirp\""], ["waveform", "forma de onda"], ["solar mass", "massa solar"], ["to radiate", "irradiar"], ["to outshine", "superar em brilho"], ["to scrutinize", "examinar minuciosamente"]],
      task: {
        pt: `<p>Escreva de 150 a 200 palavras em inglês, em dois parágrafos.</p><ol><li>Explique, como num artigo de divulgação científica, como funciona um detector como o LIGO.</li><li>Discuta por que as ondas gravitacionais são chamadas de "um novo sentido" para a astronomia.</li></ol>`,
        en: `<p>Write 150 to 200 words in English, in two paragraphs.</p><ol><li>Explain, as in a popular science article, how a detector like LIGO works.</li><li>Discuss why gravitational waves are called "a new sense" for astronomy.</li></ol>` },
      ex: [
        [
          ["Einstein was pessimistic because he believed ___.", ["no instrument could detect such tiny effects", "the theory was wrong", "the waves did not exist"], "Nenhum instrumento detectaria efeitos tão pequenos.", "No instrument could detect them."],
          ["\"Prove him half wrong\" means that ___.", ["the waves existed and could, after all, be measured", "Einstein's theory was wrong", "only half the waves exist"], "As ondas existiam e, afinal, podiam ser medidas.", "The waves could be measured after all."],
          ["A passing wave ___.", ["lengthens one arm and shortens the other", "breaks the mirrors", "stops the laser"], "Alonga um braço e encurta o outro.", "Lengthens one arm and shortens the other."],
          ["The \"chirp\" refers to ___.", ["the rising frequency of the signal", "a bird near the detector", "a computer error"], "A frequência crescente do sinal.", "The rising frequency of the signal."],
          ["According to the author, the main importance of the discovery is ___.", ["giving astronomers a new way to observe", "the Nobel Prize", "proving Einstein wrong"], "Dar aos astrônomos uma nova forma de observar.", "A new way to observe."]
        ],
        { lines: [
            "Accelerating masses should emit gravitational waves, he concluded, but he was pessimistic [[1]] observing them.",
            "Gravitational waves propagate [[2]] the speed of light.",
            "It took a century to prove him half [[3]].",
            "The detectors each consist [[4]] two 4-kilometre arms.",
            "The changes are on the order [[5]] a ten-thousandth of a proton.",
            "The signal swept through both detectors seven milliseconds [[6]].",
            "The collaborations spent five months scrutinizing the data [[7]] announcing it.",
            "Detectors reveal events that emit little or no light at [[8]]."
          ],
          answers: { 1: "about", 2: "at", 3: "wrong", 4: "of", 5: "of", 6: "apart", 7: "before", 8: "all" },
          why: {
            1: ["Pessimistic about.", "Pessimistic about."],
            2: ["At the speed of light.", "At the speed of light."],
            3: ["Prove someone wrong.", "Prove someone wrong."],
            4: ["Consist of.", "Consist of."],
            5: ["On the order of.", "On the order of."],
            6: ["Apart — de intervalo.", "Apart."],
            7: ["Before + -ing.", "Before + -ing."],
            8: ["At all.", "At all."]
          } },
        { lines: [
            "Waves are [[1]] in the geometry of space-time.",
            "The effect was too small to be [[2]] measured.",
            "The mirrors must be [[3]] from vibrations.",
            "The waveform matched theoretical [[4]].",
            "The merger [[5]] enormous energy.",
            "The data were [[6]] examined for months."
          ],
          hint: { 1: "DISTURB", 2: "CONCEIVE", 3: "ISOLATION", 4: "PREDICT", 5: "RADIATION", 6: "CARE" },
          answers: { 1: "disturbances", 2: "conceivably", 3: "isolated", 4: "predictions", 5: "radiated", 6: "carefully" },
          why: {
            1: ["Substantivo plural — disturbances.", "Plural noun — disturbances."],
            2: ["Advérbio — conceivably.", "Adverb — conceivably."],
            3: ["Particípio — isolated.", "Past participle — isolated."],
            4: ["Substantivo plural — predictions.", "Plural noun — predictions."],
            5: ["Verbo no passado — radiated.", "Past verb — radiated."],
            6: ["Advérbio — carefully.", "Adverb — carefully."]
          } },
        { lines: [
            ["Einstein calculated the consequences of his theory in 1916.", "WORKED", "Einstein [[1]] the consequences of his theory in 1916."],
            ["Weiss, Thorne and Drever strongly supported laser interferometry.", "CHAMPIONED", "Weiss, Thorne and Drever [[2]] of laser interferometry."],
            ["Each detector is made up of two 4-kilometre arms.", "CONSISTS", "Each detector [[3]] two 4-kilometre arms."],
            ["The signals arrived with a seven-millisecond gap.", "APART", "The signals arrived [[4]]."],
            ["The merger produced more power than all the stars combined.", "OUTSHINING", "The merger radiated energy, [[5]] stars combined."]
          ],
          answers: {
            1: ["worked out"],
            2: ["championed the idea", "championed the use"],
            3: ["consists of"],
            4: ["seven milliseconds apart"],
            5: ["outshining all the"]
          },
          why: {
            1: ["Work out — calcular.", "Work out."],
            2: ["Champion the idea of.", "Champion the idea of."],
            3: ["Consist of.", "Consist of."],
            4: ["X time apart.", "X time apart."],
            5: ["Oração com -ing.", "-ing clause."]
          } }
      ]
    },
    C1: {
      text: `
<h2>LIGO and the opening of a new window on the universe</h2>
<p>For most of history, astronomy has been synonymous with the study of light in its various forms. The first direct detection of gravitational waves, made by the Laser Interferometer Gravitational-Wave Observatory on 14 September 2015 and announced on 11 February 2016, added an entirely different channel of information — and did so precisely a century after Albert Einstein had derived the existence of such waves from general relativity, while doubting they would ever be observed.</p>
<p>Einstein's scepticism was well founded. Gravitational waves are oscillations in the curvature of space-time, and although they carry energy away from violent astrophysical events, by the time they reach Earth their effect is almost unimaginably small. Detecting them required measuring changes in distance a ten-thousandth the width of a proton over arms 4 kilometres long. The interferometric technique championed from the 1970s by Rainer Weiss, Kip Thorne and Ronald Drever addressed this by splitting a laser beam along two perpendicular arms and monitoring the interference pattern produced when the beams recombine; a passing wave alters the arms' relative lengths and hence the pattern. Achieving the necessary sensitivity demanded decades of engineering — seismic isolation, ultra-high vacuum, suspended mirrors of extraordinary purity — as well as sustained funding through an initial phase that yielded no detections.</p>
<p>The signal that arrived in September 2015, days before Advanced LIGO's first formal observing run, was almost textbook in its clarity. Registered first in Livingston, Louisiana, and seven milliseconds later in Hanford, Washington, it displayed the rising "chirp" predicted for an inspiralling binary. Matching it against simulations based on general relativity indicated two black holes of approximately 29 and 36 solar masses merging about 1.3 billion light-years away, with roughly three solar masses converted into gravitational radiation in a fraction of a second.</p>
<p>The detection's significance extends well beyond confirming Einstein. It furnished the first direct evidence of binary black holes, a population that cannot be seen with telescopes, and it inaugurated an observational science in its own right. Subsequent detections — including, in 2017, a neutron-star collision observed simultaneously in gravitational waves and light — have begun to illuminate the origins of heavy elements and the expansion of the universe. Weiss, Thorne and Barry Barish received the 2017 Nobel Prize in Physics, but the more lasting reward may be the realization that the cosmos can be heard as well as seen.</p>`,
      vocab: [["synonymous with", "sinônimo de"], ["channel", "canal"], ["to derive", "deduzir"], ["well founded", "bem fundamentado"], ["oscillation", "oscilação"], ["curvature", "curvatura"], ["astrophysical", "astrofísico"], ["perpendicular", "perpendicular"], ["interference pattern", "padrão de interferência"], ["hence", "portanto"], ["sensitivity", "sensibilidade"], ["seismic isolation", "isolamento sísmico"], ["vacuum", "vácuo"], ["to yield", "produzir, render"], ["observing run", "período de observação"], ["inspiralling binary", "binário em espiral"], ["simulation", "simulação"], ["to furnish", "fornecer"], ["to inaugurate", "inaugurar"], ["neutron star", "estrela de nêutrons"], ["to illuminate", "esclarecer, iluminar"]],
      task: {
        pt: `<p>Escreva um ensaio curto, de 250 a 300 palavras, em inglês. Pergunta: projetos científicos que levam décadas e podem não dar resultado, como o LIGO, devem continuar recebendo financiamento público? Por quê?</p><p>Apresente os dois lados, use exemplos do texto, considere ao menos um contra-argumento e conclua com uma posição clara. Use registro formal.</p>`,
        en: `<p>Write a short essay of 250 to 300 words in English. Question: should scientific projects that take decades and may produce no results, like LIGO, continue to receive public funding? Why?</p><p>Present both sides, use examples from the text, address at least one counterargument and end with a clear position. Use a formal register.</p>` },
      about: "on whether long, uncertain science projects deserve public funding",
      ex: [
        [
          ["The author says the detection added ___ to astronomy.", ["an entirely different channel of information", "a better telescope", "a new type of light"], "Um canal de informação totalmente diferente.", "An entirely different channel."],
          ["Einstein's scepticism is described as ___.", ["well founded", "foolish", "political"], "Bem fundamentado.", "Well founded."],
          ["Achieving the necessary sensitivity required ___.", ["decades of engineering and sustained funding", "a single experiment", "luck"], "Décadas de engenharia e financiamento contínuo.", "Decades of engineering and funding."],
          ["The 2015 signal was \"almost textbook\" because ___.", ["it was very clear and matched predictions", "it was copied from a book", "it was very weak"], "Era muito claro e batia com as previsões.", "It was very clear and matched predictions."],
          ["The discovery provided the first direct evidence of ___.", ["binary black holes", "neutron stars", "dark matter"], "Buracos negros binários.", "Binary black holes."],
          ["The final sentence suggests that the cosmos can now be ___.", ["heard as well as seen", "visited", "controlled"], "Ouvido, além de visto.", "Heard as well as seen."]
        ],
        { lines: [
            "Astronomy has been synonymous [[1]] the study of light.",
            "Einstein derived their existence [[2]] general relativity.",
            "By the time they reach Earth, their effect is almost unimaginably [[3]].",
            "A passing wave alters the arms' relative lengths and [[4]] the pattern.",
            "Funding continued through a phase that yielded [[5]] detections.",
            "The signal was registered first [[6]] Livingston.",
            "The significance extends well [[7]] confirming Einstein.",
            "It inaugurated an observational science in its own [[8]]."
          ],
          answers: { 1: "with", 2: "from", 3: "small", 4: "hence", 5: "no", 6: "in", 7: "beyond", 8: "right" },
          why: {
            1: ["Synonymous with.", "Synonymous with."],
            2: ["Derive from.", "Derive from."],
            3: ["Unimaginably small.", "Unimaginably small."],
            4: ["Hence — portanto.", "Hence."],
            5: ["Yielded no detections.", "Yielded no detections."],
            6: ["In + cidade.", "In + city."],
            7: ["Extend beyond.", "Extend beyond."],
            8: ["In its own right.", "In its own right."]
          } },
        { lines: [
            "Einstein's doubts were well [[1]].",
            "Gravitational waves are [[2]] in space-time.",
            "The detectors achieved extraordinary [[3]].",
            "The signal matched computer [[4]].",
            "The detection [[5]] a new science.",
            "Later events helped [[6]] the origin of heavy elements."
          ],
          hint: { 1: "FOUNDATION", 2: "OSCILLATE", 3: "SENSITIVE", 4: "SIMULATE", 5: "INAUGURATION", 6: "ILLUMINATION" },
          answers: { 1: "founded", 2: "oscillations", 3: "sensitivity", 4: "simulations", 5: "inaugurated", 6: "illuminate" },
          why: {
            1: ["Well founded.", "Well founded."],
            2: ["Substantivo plural — oscillations.", "Plural noun — oscillations."],
            3: ["Substantivo — sensitivity.", "Noun — sensitivity."],
            4: ["Substantivo plural — simulations.", "Plural noun — simulations."],
            5: ["Verbo no passado — inaugurated.", "Past verb — inaugurated."],
            6: ["Verbo — illuminate.", "Verb — illuminate."]
          } },
        { lines: [
            ["Astronomy has always meant the study of light.", "SYNONYMOUS", "Astronomy [[1]] the study of light."],
            ["Einstein's doubts had a good basis.", "FOUNDED", "Einstein's scepticism [[2]]."],
            ["The initial phase produced no detections.", "YIELDED", "The initial phase [[3]]."],
            ["The importance goes far further than confirming Einstein.", "EXTENDS", "The significance [[4]] confirming Einstein."],
            ["It started an observational science of its own.", "RIGHT", "It inaugurated an observational science [[5]]."]
          ],
          answers: {
            1: ["has been synonymous with", "has always been synonymous with"],
            2: ["was well founded"],
            3: ["yielded no detections"],
            4: ["extends well beyond", "extends far beyond"],
            5: ["in its own right"]
          },
          why: {
            1: ["Synonymous with.", "Synonymous with."],
            2: ["Be well founded.", "Be well founded."],
            3: ["Yield + objeto.", "Yield + object."],
            4: ["Extend beyond.", "Extend beyond."],
            5: ["In its own right.", "In its own right."]
          } }
      ]
    }
  }
};
