export default {
  set: "pompeii", area: "historia", icon: "🌋", order: 511, year: 79,
  title: "The City Under the Ash",
  sub: { pt: "Pompeia: a erupção do Vesúvio (79 d.C.) e a redescoberta (1748)", en: "Pompeii: the eruption of Vesuvius (AD 79) and its rediscovery (1748)" },
  sum: { pt: "Em 79 d.C., o Vesúvio entrou em erupção e enterrou Pompeia sob metros de cinzas e pedra-pomes. A cidade ficou esquecida por quase 1.700 anos, até que escavações começaram em 1748. O que se encontrou — casas, pinturas, pães, inscrições nas paredes e, depois, os moldes de gesso das vítimas — transformou o que sabemos sobre o cotidiano romano e ajudou a criar a arqueologia moderna.", en: "In AD 79, Vesuvius erupted and buried Pompeii under meters of ash and pumice. The city was forgotten for almost 1,700 years, until excavations began in 1748. What was found — houses, paintings, loaves of bread, writing on the walls and, later, plaster casts of the victims — transformed what we know about everyday Roman life and helped create modern archaeology." },
  tags: ["history", "história", "Pompeii", "Pompeia", "Vesuvius", "Vesúvio", "Roman Empire", "Império Romano", "archaeology", "arqueologia", "Pliny the Younger", "Plínio, o Jovem", "Fiorelli", "volcano", "vulcão", "AD 79"],
  pro: "historian or history teacher",
  about: "about Pompeii and its rediscovery",
  vocabCheck: "Check my history vocabulary: tell me if any term would sound wrong or unusual to an English-speaking historian or archaeologist, and suggest the standard term.",
  styleCheck: "Comment on register and style: point out phrases that sound unnatural, too informal or translated from Portuguese, and suggest how a history magazine would phrase them.",
  sources: [
    ["Archaeological Park of Pompeii — history of the excavations (Google Arts & Culture)", "https://artsandculture.google.com/story/AwURI1Q9k963oA"],
    ["The rediscovery of Pompeii and the other cities of Vesuvius (Smarthistory)", "https://smarthistory.org/the-rediscovery-of-pompeii-and-the-other-cities-of-vesuvius"],
    ["Digging Deeper into Pompeii's Past (Archaeology Magazine)", "https://archaeology.org/issues/344-features/7714-pompeii-new-investigations"],
    ["Pompeii: recent finds reveal new clues about the city's destruction (National Geographic)", "https://www.nationalgeographic.com/history/magazine/2020/07-08/pompeii-recent-finds-reveal-new-clues-destruction/"],
  ],
  levels: {
    A2: {
      text: `
<h2>A Roman city frozen in time</h2>
<p>Pompeii was a busy Roman town in the south of Italy, near the modern city of Naples. It had shops, bakeries, bars, temples, a theater and an amphitheater for shows. About 10,000 people lived there. Above the town was a mountain called Vesuvius. Nobody knew that it was a volcano.</p>
<p>In AD 79, Vesuvius erupted. A huge cloud of ash and small stones rose into the sky and fell on the town. Many people escaped, but many others died. In a few hours, Pompeii was buried under several meters of ash and rock. A young Roman, Pliny the Younger, watched the eruption from across the bay. Later, he described it in letters — the only eyewitness account we have.</p>
<p>For almost 1,700 years, people forgot where Pompeii was. In 1748, workers began to dig there, and later they found an inscription with the town's name. Under the ash, everything was still in its place: streets, houses, paintings on the walls, furniture, even bread in an oven.</p>
<p>In the 1860s, an archaeologist, Giuseppe Fiorelli, had an idea. Where the bodies of victims had disappeared, there were empty spaces in the hard ash. He filled them with plaster and made casts of the people. Today, millions of tourists visit Pompeii every year to see how Romans lived.</p>`,
      vocab: [["busy", "movimentado"], ["town", "cidade pequena"], ["amphitheater", "anfiteatro"], ["volcano", "vulcão"], ["to erupt", "entrar em erupção"], ["ash", "cinza"], ["to rise", "subir"], ["to bury", "enterrar"], ["bay", "baía"], ["eyewitness", "testemunha ocular"], ["to dig", "cavar, escavar"], ["inscription", "inscrição"], ["painting", "pintura"], ["archaeologist", "arqueólogo"], ["plaster", "gesso"]],
      task: {
        pt: `<p>Escreva de 3 a 5 frases em inglês sobre o texto. Responda: o que aconteceu com Pompeia em 79 d.C.? Por que a cidade é tão importante para os historiadores? Se você visitasse Pompeia, o que mais gostaria de ver?</p><p>Use o passado simples e <i>would like to</i>.</p>`,
        en: `<p>Write 3 to 5 sentences in English about the text. Answer: what happened to Pompeii in AD 79? Why is the city so important for historians? If you visited Pompeii, what would you most like to see?</p><p>Use the past simple and <i>would like to</i>.</p>` },
      ex: [
        [
          ["Pompeii is near the modern city of ___.", ["Naples", "Rome", "Venice"], "Nápoles.", "Naples."],
          ["Before AD 79, people didn't know that Vesuvius ___.", ["was a volcano", "was a mountain", "existed"], "Era um vulcão.", "Was a volcano."],
          ["Pliny the Younger described the eruption in ___.", ["letters", "a newspaper", "a painting"], "Cartas.", "Letters."],
          ["Excavations at Pompeii began in ___.", ["1748", "AD 79", "1860"], "1748.", "1748."],
          ["Fiorelli made casts by filling empty spaces with ___.", ["plaster", "water", "sand"], "Gesso.", "Plaster."]
        ],
        [
          ["A mountain that can throw out fire and ash is a ___.", ["volcano", "bay", "theater"], "Volcano — vulcão.", "Volcano."],
          ["To put something under the ground is to ___ it.", ["bury", "rise", "erupt"], "Bury — enterrar.", "Bury."],
          ["A person who studies old objects and places is an ___.", ["archaeologist", "eyewitness", "artist"], "Archaeologist — arqueólogo.", "Archaeologist."],
          ["A person who saw an event is an ___.", ["eyewitness", "inscription", "amphitheater"], "Eyewitness — testemunha.", "Eyewitness."],
          ["The grey powder left after something burns is ___.", ["ash", "plaster", "bread"], "Ash — cinza.", "Ash."]
        ],
        { lines: [
            "In AD 79, the volcano Vesuvius [[1]].",
            "Pompeii was [[2]] under ash and rock.",
            "For almost 1,700 years, people [[3]] where the town was.",
            "In 1748, workers began to [[4]] there. They found streets, houses and [[5]] on the walls. Today, many [[6]] visit the town."
          ],
          bank: ["erupted", "buried", "forgot", "dig", "paintings", "tourists", "slept", "remembered", "swim"],
          answers: { 1: "erupted", 2: "buried", 3: "forgot", 4: "dig", 5: "paintings", 6: "tourists" },
          why: {
            1: ["Erupted — entrou em erupção.", "Erupted."],
            2: ["Was buried — foi enterrada.", "Was buried."],
            3: ["Forget → forgot.", "Forget → forgot."],
            4: ["Began to dig.", "Began to dig."],
            5: ["Paintings — pinturas.", "Paintings."],
            6: ["Tourists — turistas.", "Tourists."]
          } },
        { id: "prepositions-time", title: "Prepositions of Time: in, on, at, for",
          ipt: "Escolha a preposição correta. In + ano, século, mês; on + dia/data; at + hora; for + duração.",
          ien: "Choose the correct preposition. In + year, century, month; on + day/date; at + time; for + duration.",
          lines: [
            "Vesuvius erupted [[1]] AD 79.",
            "The town was forgotten [[2]] almost 1,700 years.",
            "Excavations began [[3]] 1748.",
            "The eruption started [[4]] around midday, according to Pliny.",
            "Fiorelli made the first casts [[5]] the 1860s."
          ],
          opts: { 1: ["in", "on", "at"], 2: ["for", "during", "since"], 3: ["in", "on", "at"], 4: ["at", "in", "on"], 5: ["in", "on", "at"] },
          answers: { 1: "in", 2: "for", 3: "in", 4: "at", 5: "in" },
          why: {
            1: ["In + ano.", "In + year."],
            2: ["For + duração.", "For + duration."],
            3: ["In + ano.", "In + year."],
            4: ["At + hora.", "At + time."],
            5: ["In + década.", "In + decade."]
          } }
      ]
    },
    B1: {
      text: `
<h2>Pompeii: destruction and rediscovery</h2>
<p>In the first century AD, Pompeii was a prosperous town on the Bay of Naples, with a population usually estimated at around 10,000 to 12,000. Its streets were lined with houses, shops, taverns and workshops, and it had temples, public baths, a theater and one of the oldest surviving stone amphitheaters in the Roman world. In AD 62, a strong earthquake damaged many buildings, and some were still being repaired seventeen years later. Few people realized that the earthquake was a warning from Vesuvius.</p>
<p>The eruption came in AD 79. For centuries the date was given as August 24, based on a medieval copy of a letter, but an inscription in charcoal found in 2018 suggests it may have happened in October. First, a tall column of gas, ash and pumice rose many kilometers into the sky and rained down on the town for hours, collapsing roofs. Then, the next morning, avalanches of hot gas and volcanic material, called pyroclastic flows, swept through Pompeii, killing those who had stayed. Across the bay, the teenager Pliny the Younger watched the disaster; his uncle, the naturalist and admiral Pliny the Elder, died while trying to rescue people. Pliny the Younger's two letters to the historian Tacitus are the only eyewitness account to survive.</p>
<p>Buried under four to six meters of material, Pompeii disappeared from maps and memory. Excavations at the nearby town of Herculaneum began in 1738, and in 1748 diggers working for the King of Naples turned to the site of Pompeii; an inscription found in 1763 confirmed its identity. The early digs were more like treasure hunts than scientific investigations, focused on statues and paintings for royal collections.</p>
<p>That changed in the nineteenth century. In 1863, the archaeologist Giuseppe Fiorelli divided the site into regions and blocks to record finds systematically, and he developed the technique of pouring plaster into the cavities left by decomposed bodies, creating moving casts of the victims in their final moments. Today Pompeii is a UNESCO World Heritage Site, and excavations continue, still revealing new streets, frescoes and details of daily life.</p>`,
      vocab: [["prosperous", "próspero"], ["to be lined with", "ser margeado por"], ["workshop", "oficina"], ["public baths", "termas públicas"], ["earthquake", "terremoto"], ["warning", "aviso, alerta"], ["charcoal", "carvão"], ["pumice", "pedra-pomes"], ["to collapse", "desabar"], ["pyroclastic flow", "fluxo piroclástico"], ["to sweep through", "varrer, atravessar"], ["admiral", "almirante"], ["to rescue", "resgatar"], ["treasure hunt", "caça ao tesouro"], ["cavity", "cavidade"], ["to decompose", "decompor-se"], ["fresco", "afresco"]],
      task: {
        pt: `<p>Escreva um parágrafo de 80 a 120 palavras em inglês. Explique, com as suas palavras, as duas fases da erupção e por que as primeiras escavações eram mais \"caça ao tesouro\" do que ciência. Termine dizendo o que Pompeia nos ensina sobre a vida cotidiana dos romanos.</p><p>Dica: use <i>first, then, later, however</i>.</p>`,
        en: `<p>Write a paragraph of 80 to 120 words in English. Explain, in your own words, the two phases of the eruption and why the first excavations were more of a "treasure hunt" than science. End by saying what Pompeii teaches us about everyday Roman life.</p><p>Tip: use <i>first, then, later, however</i>.</p>` },
      ex: [
        [
          ["The earthquake of AD 62 was ___.", ["a warning from Vesuvius", "the eruption itself", "caused by the Romans"], "Um aviso do Vesúvio.", "A warning from Vesuvius."],
          ["The 2018 charcoal inscription suggests the eruption happened in ___.", ["October", "August", "January"], "Outubro.", "October."],
          ["People who stayed in Pompeii were killed mainly by ___.", ["pyroclastic flows", "lava rivers", "a tsunami"], "Fluxos piroclásticos.", "Pyroclastic flows."],
          ["Pliny the Elder died while ___.", ["trying to rescue people", "writing a letter", "escaping by land"], "Tentando resgatar pessoas.", "Trying to rescue people."],
          ["Fiorelli divided the site into regions and blocks to ___.", ["record finds systematically", "sell them", "build hotels"], "Registrar achados sistematicamente.", "Record finds systematically."]
        ],
        { title: "Archaeology Vocabulary in Context",
          lines: [
            "A strong [[1]] damaged the town in AD 62.",
            "Ash and [[2]] rained down for hours.",
            "Roofs [[3]] under the weight.",
            "Pyroclastic flows [[4]] through the town.",
            "Plaster was poured into [[5]] left by bodies.",
            "Excavations still reveal new [[6]]."
          ],
          bank: ["earthquake", "pumice", "collapsed", "swept", "cavities", "frescoes", "rainbow", "danced", "windows"],
          answers: { 1: "earthquake", 2: "pumice", 3: "collapsed", 4: "swept", 5: "cavities", 6: "frescoes" },
          why: {
            1: ["Earthquake — terremoto.", "Earthquake."],
            2: ["Pumice — pedra-pomes.", "Pumice."],
            3: ["Collapsed — desabaram.", "Collapsed."],
            4: ["Swept — varreram.", "Swept."],
            5: ["Cavities — cavidades.", "Cavities."],
            6: ["Frescoes — afrescos.", "Frescoes."]
          } },
        { lines: [
            "Pompeii was a [[1]] town.",
            "Few realized the danger of the [[2]].",
            "Pliny's letters are the only [[3]] account.",
            "Early digs were not very [[4]].",
            "Bodies had [[5]] in the ash.",
            "The casts are very [[6]]."
          ],
          hint: { 1: "PROSPER", 2: "ERUPT", 3: "WITNESS", 4: "SCIENCE", 5: "COMPOSE", 6: "MOVE" },
          answers: { 1: "prosperous", 2: "eruption", 3: "eyewitness", 4: "scientific", 5: "decomposed", 6: "moving" },
          why: {
            1: ["Adjetivo — prosperous.", "Adjective — prosperous."],
            2: ["Substantivo — eruption.", "Noun — eruption."],
            3: ["Eye + witness — eyewitness.", "Eye + witness — eyewitness."],
            4: ["Adjetivo — scientific.", "Adjective — scientific."],
            5: ["De- + compose + -d — decomposed.", "De- + compose + -d."],
            6: ["Adjetivo -ing: moving (comovente).", "-ing adjective: moving."]
          } },
        [
          ["Some buildings were still being repaired in AD 79, which shows that ___.", ["the town had not fully recovered from the earthquake", "Romans were lazy", "the eruption was expected"], "A cidade não tinha se recuperado.", "The town had not recovered."],
          ["The debate about the date shows that ___.", ["new evidence can change accepted history", "historians never agree on anything", "letters are always wrong"], "Novas evidências podem mudar a história aceita.", "New evidence can change history."],
          ["Early excavations focused on statues and paintings because ___.", ["they were valuable for royal collections", "they were easy to find", "scientists asked for them"], "Eram valiosos para coleções reais.", "They were valuable to royal collections."],
          ["Fiorelli's casts are important because they ___.", ["show the victims' final moments", "contain the original bodies' bones only", "were made in AD 79"], "Mostram os últimos momentos das vítimas.", "Show the victims' final moments."]
        ]
      ]
    },
    B2: {
      text: `
<h2>Buried and found: Pompeii from AD 79 to modern archaeology</h2>
<p>Few places convey the texture of ancient life as vividly as Pompeii. When Vesuvius erupted in AD 79, the town of perhaps 10,000 to 12,000 inhabitants was a thriving provincial centre on the Bay of Naples, with a forum, temples, baths, two theatres, an amphitheatre and streets lined with houses, bakeries, fulleries and bars. Seventeen years earlier, a major earthquake had damaged much of the region, and repairs were still under way — a detail that hints at how little the inhabitants understood the mountain above them, which had been dormant for centuries.</p>
<p>The eruption unfolded in distinct phases. A towering column of gas, ash and pumice rose into the stratosphere and fell over Pompeii for many hours, accumulating to a depth sufficient to collapse roofs. Many residents fled during this phase. Those who remained were overwhelmed the following morning by pyroclastic density currents — fast-moving clouds of superheated gas and debris — which killed almost instantly. Our only eyewitness narrative comes from Pliny the Younger, who watched from Misenum across the bay and described the events years later in two letters to Tacitus, including the death of his uncle, Pliny the Elder, who had sailed towards the coast to attempt a rescue. The traditional date of August 24 derives from manuscript copies of those letters; a charcoal graffito discovered in 2018, dated to the equivalent of October 17, has persuaded many scholars that the eruption occurred in the autumn.</p>
<p>For roughly seventeen centuries, the town lay hidden beneath several metres of volcanic deposits. Systematic digging began in 1748 under the Bourbon king of Naples, Charles III, initially in a spirit closer to treasure hunting than scholarship: tunnels were driven to extract statues, bronzes and wall paintings for the royal collections, and contextual information was routinely lost. Only in 1763 did an inscription confirm that the site was indeed Pompeii.</p>
<p>The transformation into a scientific enterprise is associated above all with Giuseppe Fiorelli, director of the excavations from the 1860s. He divided the city into regions and insulae, insisted on careful recording, and in 1863 pioneered the technique of filling with plaster the voids left in the hardened ash by decomposed bodies, producing casts that preserve the postures and even the clothing of the victims. Today, Pompeii is both a laboratory for archaeological methods and a conservation challenge, as exposure, tourism and weather threaten the very remains that the eruption preserved.</p>`,
      vocab: [["to convey", "transmitir"], ["texture", "textura"], ["thriving", "próspero"], ["forum", "fórum (praça pública romana)"], ["fullery", "lavanderia/tinturaria romana"], ["under way", "em andamento"], ["dormant", "adormecido, inativo"], ["to unfold", "desenrolar-se"], ["stratosphere", "estratosfera"], ["to flee", "fugir"], ["to overwhelm", "dominar, esmagar"], ["debris", "detritos"], ["manuscript copy", "cópia manuscrita"], ["graffito (pl. graffiti)", "grafito, inscrição"], ["deposit", "depósito"], ["contextual", "contextual"], ["insula (pl. insulae)", "quarteirão"], ["void", "vazio, cavidade"], ["posture", "postura"], ["exposure", "exposição (às intempéries)"]],
      task: {
        pt: `<p>Escreva de 150 a 200 palavras em inglês, em dois parágrafos.</p><ol><li>Explique como as escavações de Pompeia passaram de \"caça ao tesouro\" a investigação científica.</li><li>Hoje, turismo e clima ameaçam as ruínas. Pompeia deveria limitar o número de visitantes? Apresente argumentos a favor e contra e dê a sua opinião.</li></ol>`,
        en: `<p>Write 150 to 200 words in English, in two paragraphs.</p><ol><li>Explain how the excavations at Pompeii changed from a "treasure hunt" into scientific investigation.</li><li>Today, tourism and weather threaten the ruins. Should Pompeii limit the number of visitors? Present arguments for and against and give your opinion.</li></ol>` },
      ex: [
        [
          ["The ongoing repairs in AD 79 suggest the inhabitants ___.", ["did not understand the danger of the mountain", "expected an eruption", "had abandoned the town"], "Não entendiam o perigo.", "Didn't understand the danger."],
          ["Many residents fled during ___.", ["the fall of ash and pumice", "the pyroclastic currents", "the earthquake of AD 62"], "A queda de cinzas e pedra-pomes.", "The ash and pumice fall."],
          ["Pliny the Younger watched from ___.", ["Misenum across the bay", "the forum of Pompeii", "Rome"], "Miseno, do outro lado da baía.", "Misenum across the bay."],
          ["Early Bourbon excavations often ___.", ["lost contextual information", "recorded everything carefully", "used plaster casts"], "Perdiam informações de contexto.", "Lost contextual information."],
          ["Today, a threat to Pompeii mentioned in the text is ___.", ["exposure, tourism and weather", "new eruptions only", "a lack of visitors"], "Exposição, turismo e clima.", "Exposure, tourism and weather."]
        ],
        { lines: [
            "Few places convey ancient life as vividly [[1]] Pompeii.",
            "Repairs were still [[2]] way.",
            "The mountain had been dormant [[3]] centuries.",
            "Those who remained were overwhelmed the following morning [[4]] pyroclastic currents.",
            "The date derives [[5]] manuscript copies of the letters.",
            "The town lay hidden [[6]] several metres of deposits.",
            "[[7]] in 1763 did an inscription confirm the site's identity.",
            "Tourism threatens the very remains [[8]] the eruption preserved."
          ],
          answers: { 1: "as", 2: "under", 3: "for", 4: "by", 5: "from", 6: "beneath", 7: "Only", 8: "that" },
          why: {
            1: ["As vividly as.", "As vividly as."],
            2: ["Under way.", "Under way."],
            3: ["For centuries.", "For centuries."],
            4: ["Passiva: overwhelmed by.", "Passive: overwhelmed by."],
            5: ["Derive from.", "Derive from."],
            6: ["Beneath — sob.", "Beneath."],
            7: ["Only in... did — inversão.", "Only in... did — inversion."],
            8: ["Pronome relativo: that.", "Relative pronoun: that."]
          } },
        { lines: [
            "Pompeii was a [[1]] provincial centre.",
            "Vesuvius had been [[2]] for centuries.",
            "The currents killed almost [[3]].",
            "Early digs were closer to treasure hunting than [[4]].",
            "Fiorelli [[5]] a new technique.",
            "The site is a [[6]] challenge."
          ],
          hint: { 1: "THRIVE", 2: "DORMANCY", 3: "INSTANT", 4: "SCHOLAR", 5: "PIONEER", 6: "CONSERVE" },
          answers: { 1: "thriving", 2: "dormant", 3: "instantly", 4: "scholarship", 5: "pioneered", 6: "conservation" },
          why: {
            1: ["Adjetivo -ing — thriving.", "-ing adjective — thriving."],
            2: ["Adjetivo — dormant.", "Adjective — dormant."],
            3: ["Advérbio — instantly.", "Adverb — instantly."],
            4: ["Scholar + -ship — scholarship.", "Scholar + -ship."],
            5: ["Verbo no passado — pioneered.", "Past verb — pioneered."],
            6: ["Substantivo — conservation.", "Noun — conservation."]
          } },
        { lines: [
            ["Repairs were still in progress in AD 79.", "WAY", "Repairs were still [[1]] in AD 79."],
            ["Pyroclastic currents overwhelmed those who remained.", "BY", "Those who remained were [[2]] pyroclastic currents."],
            ["The traditional date comes from manuscript copies.", "DERIVES", "The traditional date [[3]] manuscript copies."],
            ["The site's identity was confirmed only in 1763.", "DID", "Only in 1763 [[4]] the site's identity."],
            ["Fiorelli was the first to use the plaster technique.", "PIONEERED", "Fiorelli [[5]] technique."]
          ],
          answers: {
            1: ["under way"],
            2: ["overwhelmed by"],
            3: ["derives from"],
            4: ["did an inscription confirm"],
            5: ["pioneered the plaster"]
          },
          why: {
            1: ["Under way.", "Under way."],
            2: ["Passiva: overwhelmed by.", "Passive: overwhelmed by."],
            3: ["Derive from.", "Derive from."],
            4: ["Inversão: did + sujeito + verbo.", "Inversion."],
            5: ["Pioneer — ser pioneiro em.", "Pioneer."]
          } }
      ]
    },
    C1: {
      text: `
<h2>Pompeii and the paradox of preservation</h2>
<p>Pompeii is often described as a city "frozen in time", an image that is as misleading as it is irresistible. The eruption of Vesuvius in AD 79 did not capture a typical day in a Roman town; it captured a community in crisis, still repairing damage from the earthquake of AD 62, already partly evacuated by the time the deadliest phase of the eruption arrived, and subsequently disturbed by ancient salvagers, early modern treasure hunters and centuries of weathering. What survives is less a snapshot than a palimpsest — and its interpretation has shaped, and been shaped by, the development of archaeology itself.</p>
<p>The volcanological sequence is now well understood. An initial Plinian phase, named after the eyewitness Pliny the Younger, sent a column of gas and pumice tens of kilometres into the atmosphere, from which lapilli fell on Pompeii for many hours, collapsing roofs under their accumulated weight. The lethal blow came with the pyroclastic density currents of the following morning, which overran the town at high speed and temperature. Pliny's letters to Tacitus, written a quarter of a century later, remain our sole literary witness; their manuscript tradition yielded the conventional date of August 24, now widely questioned in light of a charcoal inscription bearing a date in mid-October, as well as botanical evidence of autumn fruits found at the site.</p>
<p>Rediscovery was gradual and initially indifferent to context. After the identification of Herculaneum in 1738, royal excavators under Charles of Bourbon began digging at Pompeii in 1748, prizing statuary, bronzes and frescoes — many of which were detached from walls and removed to royal collections — while discarding the stratigraphic and architectural information that would interest later scholars. Only in 1763 was an inscription found naming the site. The publications that followed nevertheless fed a European fascination with antiquity that left its mark on Neoclassical taste.</p>
<p>The decisive methodological turn came under Giuseppe Fiorelli in the 1860s. His division of the city into numbered regions and insulae introduced a spatial logic for recording finds, and his technique of injecting plaster into the cavities left by decomposed bodies produced the casts that remain the site's most haunting images. Recent analyses, using DNA and imaging, have shown that some casts were altered or arranged by restorers, and that long-repeated stories about the individuals they represent do not always withstand scrutiny. This is characteristic of Pompeii's paradox: the eruption preserved an extraordinary record, but every act of excavation, restoration and display has also been an act of interpretation. Today's archaeologists, working in newly opened areas with techniques Fiorelli could not have imagined, are as concerned with conserving what has already been exposed as with uncovering more — a recognition that the city's survival now depends not on the volcano but on its custodians.</p>`,
      vocab: [["misleading", "enganoso"], ["irresistible", "irresistível"], ["salvager", "recuperador de objetos"], ["weathering", "intemperismo, desgaste"], ["snapshot", "instantâneo, retrato"], ["palimpsest", "palimpsesto"], ["volcanological", "vulcanológico"], ["lapilli", "lapilli (fragmentos vulcânicos)"], ["lethal", "letal"], ["to overrun", "invadir, tomar"], ["sole", "único"], ["manuscript tradition", "tradição manuscrita"], ["botanical", "botânico"], ["statuary", "estatuária"], ["stratigraphic", "estratigráfico"], ["Neoclassical", "neoclássico"], ["haunting", "assombroso, inesquecível"], ["to withstand scrutiny", "resistir a exame"], ["custodian", "guardião"]],
      task: {
        pt: `<p>Escreva um ensaio curto, de 250 a 300 palavras, em inglês. Pergunta: o texto diz que \"cada ato de escavação, restauração e exposição é também um ato de interpretação\". O que isso significa para a forma como museus e sítios históricos apresentam o passado?</p><p>Use Pompeia e outro exemplo (um museu, um monumento, um documentário), considere ao menos um contra-argumento e conclua com uma posição clara. Use registro formal.</p>`,
        en: `<p>Write a short essay of 250 to 300 words in English. Question: the text says that "every act of excavation, restoration and display has also been an act of interpretation". What does this mean for the way museums and historic sites present the past?</p><p>Use Pompeii and another example (a museum, a monument, a documentary), address at least one counterargument and end with a clear position. Use a formal register.</p>` },
      about: "on how excavation, restoration and display shape our interpretation of the past",
      ex: [
        [
          ["The author considers the phrase \"frozen in time\" ___.", ["misleading", "accurate", "offensive"], "Enganosa.", "Misleading."],
          ["The eruption captured a community ___.", ["in crisis and partly evacuated", "on a typical day", "already abandoned for years"], "Em crise e parcialmente evacuada.", "In crisis and partly evacuated."],
          ["Besides the inscription, the October date is supported by ___.", ["botanical evidence of autumn fruits", "Pliny's letters", "Fiorelli's casts"], "Evidência botânica de frutas de outono.", "Botanical evidence."],
          ["Early royal excavators discarded ___.", ["stratigraphic and architectural information", "statues", "frescoes"], "Informação estratigráfica e arquitetônica.", "Stratigraphic and architectural information."],
          ["Recent analyses of the casts showed that ___.", ["some had been altered and stories about them are unreliable", "they contain no remains", "they are all fake"], "Alguns foram alterados; histórias são duvidosas.", "Some were altered; stories unreliable."],
          ["According to the author, Pompeii's survival now depends on ___.", ["its custodians", "the volcano", "tourists' donations"], "Seus guardiões.", "Its custodians."]
        ],
        { lines: [
            "The image is as misleading [[1]] it is irresistible.",
            "What survives is less a snapshot [[2]] a palimpsest.",
            "Lapilli fell on Pompeii, collapsing roofs [[3]] their accumulated weight.",
            "The conventional date is widely questioned in light [[4]] new evidence.",
            "Rediscovery was initially indifferent [[5]] context.",
            "[[6]] in 1763 was an inscription found naming the site.",
            "The stories do not [[7]] withstand scrutiny.",
            "Archaeologists are as concerned with conserving [[8]] with uncovering more."
          ],
          answers: { 1: "as", 2: "than", 3: "under", 4: "of", 5: "to", 6: "Only", 7: "always", 8: "as" },
          why: {
            1: ["As X as Y.", "As X as Y."],
            2: ["Less X than Y.", "Less X than Y."],
            3: ["Under the weight.", "Under the weight."],
            4: ["In light of.", "In light of."],
            5: ["Indifferent to.", "Indifferent to."],
            6: ["Only in... was — inversão.", "Only in... was — inversion."],
            7: ["Not always — nem sempre.", "Not always."],
            8: ["As concerned with X as with Y.", "As concerned with X as with Y."]
          } },
        { lines: [
            "The phrase \"frozen in time\" is [[1]].",
            "The eruption had an initial Plinian [[2]].",
            "The pyroclastic currents were [[3]].",
            "Pliny's letters are our [[4]] literary witness.",
            "The casts are the site's most [[5]] images.",
            "Today's archaeologists are its [[6]]."
          ],
          hint: { 1: "LEAD", 2: "PHASED", 3: "LETHALITY", 4: "SOLELY", 5: "HAUNT", 6: "CUSTODY" },
          answers: { 1: "misleading", 2: "phase", 3: "lethal", 4: "sole", 5: "haunting", 6: "custodians" },
          why: {
            1: ["Mis- + lead + -ing — misleading.", "Mis- + lead + -ing."],
            2: ["Substantivo — phase.", "Noun — phase."],
            3: ["Adjetivo — lethal.", "Adjective — lethal."],
            4: ["Adjetivo — sole.", "Adjective — sole."],
            5: ["Adjetivo -ing — haunting.", "-ing adjective — haunting."],
            6: ["Substantivo plural — custodians.", "Plural noun — custodians."]
          } },
        { lines: [
            ["What survives is a palimpsest rather than a snapshot.", "LESS", "What survives is [[1]] a palimpsest."],
            ["The date is questioned because of new evidence.", "LIGHT", "The date is questioned [[2]] new evidence."],
            ["An inscription naming the site was found only in 1763.", "WAS", "Only in 1763 [[3]] naming the site."],
            ["The stories do not always survive careful examination.", "SCRUTINY", "The stories do not [[4]]."],
            ["They care about conserving as much as about uncovering.", "CONCERNED", "They are [[5]] conserving as with uncovering."]
          ],
          answers: {
            1: ["less a snapshot than"],
            2: ["in light of", "in the light of"],
            3: ["was an inscription found"],
            4: ["always withstand scrutiny"],
            5: ["as concerned with"]
          },
          why: {
            1: ["Less X than Y.", "Less X than Y."],
            2: ["In light of.", "In light of."],
            3: ["Inversão: was + sujeito + particípio.", "Inversion."],
            4: ["Withstand scrutiny.", "Withstand scrutiny."],
            5: ["As concerned with.", "As concerned with."]
          } }
      ]
    }
  }
};
