export default {
  set: "brooklyn-bridge", area: "engenharia", icon: "🌉", order: 221, year: 1883,
  title: "The Family That Built the Brooklyn Bridge",
  sub: { pt: "John, Washington e Emily Roebling e a ponte de 1883", en: "John, Washington and Emily Roebling and the bridge of 1883" },
  sum: { pt: "Inaugurada em 1883, a Ponte do Brooklyn foi a maior ponte pênsil do mundo e a primeira com cabos de aço. O projetista, John Roebling, morreu antes do início das obras; o filho, Washington, ficou incapacitado pela doença dos caixões; e a nora, Emily, tornou-se a ponte entre o engenheiro-chefe e a obra. O texto conta a história e explica as soluções técnicas, das fundações aos cabos.", en: "Opened in 1883, the Brooklyn Bridge was the longest suspension bridge in the world and the first to use steel wire cables. Its designer, John Roebling, died before construction began; his son Washington was disabled by caisson disease; and Washington's wife, Emily, became the link between the chief engineer and the work site. The text tells the story and explains the technical solutions, from the foundations to the cables." },
  tags: ["engineering", "engenharia", "civil engineering", "engenharia civil", "bridge", "ponte", "suspension bridge", "ponte pênsil", "Brooklyn Bridge", "Roebling", "caisson", "steel cable", "cabo de aço", "history"],
  pro: "engineer",
  about: "about the construction of the Brooklyn Bridge",
  vocabCheck: "Check my engineering vocabulary: tell me if any term would sound wrong or unusual to an English-speaking civil engineer, and suggest the standard term.",
  styleCheck: "Comment on register and style: point out phrases that sound unnatural, too informal or translated from Portuguese, and suggest how an engineering publication would phrase them.",
  sources: [
    ["ASCE — Brooklyn Bridge, Historic Civil Engineering Landmark", "https://www.asce.org/about-civil-engineering/history-and-heritage/historic-landmarks/brooklyn-bridge"],
    ["NYC Department of Transportation — Brooklyn Bridge", "https://www.nyc.gov/html/dot/html/infrastructure/brooklyn-bridge.shtml"],
    ["Library of Congress — Brooklyn Bridge (Historic American Engineering Record)", "https://www.loc.gov/item/ny0100/"],
    ["American Society of Mechanical Engineers — Emily Warren Roebling", "https://www.asme.org/topics-resources/content/emily-warren-roebling"],
  ],
  levels: {
    A2: {
      text: `
<h2>A bridge, a father, a son and a wife</h2>
<p>In the 1860s, people traveled between Manhattan and Brooklyn, in New York, by boat. In winter, ice on the East River sometimes stopped the boats. The city needed a bridge.</p>
<p>John Roebling, a German-born engineer, designed it. It was a suspension bridge: the road hangs from big cables that go over two tall stone towers. But in 1869, before the work started, John had an accident and died. His son, Washington Roebling, became the chief engineer.</p>
<p>The foundations of the towers were built deep under the river. Workers went down in huge boxes full of air, called caissons. When they came up too fast, many of them got very sick. Washington got this "caisson disease" too, and he could not go to the bridge anymore. He watched the work from his window.</p>
<p>His wife, Emily Warren Roebling, helped him. She studied mathematics and engineering, took his instructions to the site and answered the engineers' questions. The bridge opened on 24 May 1883. It was the longest suspension bridge in the world, and Emily was the first person to cross it in a carriage.</p>`,
      vocab: [["to travel", "viajar"], ["ice", "gelo"], ["to design", "projetar"], ["suspension bridge", "ponte pênsil"], ["to hang", "pendurar, ficar suspenso"], ["cable", "cabo"], ["tower", "torre"], ["accident", "acidente"], ["chief engineer", "engenheiro-chefe"], ["foundations", "fundações"], ["caisson", "caixão (de fundação), tubulão"], ["to get sick", "adoecer"], ["site", "obra, canteiro"], ["carriage", "carruagem"]],
      task: {
        pt: `<p>Escreva de 3 a 5 frases em inglês sobre o texto. Responda: por que Nova York precisava da ponte? O que aconteceu com John e Washington Roebling? Qual foi o papel de Emily?</p><p>Use o passado: <i>designed, died, studied, opened</i>.</p>`,
        en: `<p>Write 3 to 5 sentences in English about the text. Answer: why did New York need the bridge? What happened to John and Washington Roebling? What was Emily's role?</p><p>Use the past: <i>designed, died, studied, opened</i>.</p>` },
      ex: [
        [
          ["Before the bridge, people crossed the East River by ___.", ["boat", "train", "car"], "Atravessavam de barco.", "They crossed by boat."],
          ["In a suspension bridge, the road hangs from ___.", ["cables", "boats", "towers of wood"], "A pista fica pendurada em cabos.", "The road hangs from cables."],
          ["John Roebling died ___.", ["before the work started", "after the bridge opened", "in a caisson"], "Ele morreu em 1869, antes do início das obras.", "He died in 1869, before the work started."],
          ["Washington could not go to the bridge because he ___.", ["got caisson disease", "lived in Germany", "was too busy"], "Ele pegou a doença dos caixões.", "He got caisson disease."],
          ["The first person to cross the bridge in a carriage was ___.", ["Emily Roebling", "Washington Roebling", "the president"], "Emily atravessou primeiro.", "Emily crossed first."]
        ],
        [
          ["To make the plan for a building or a bridge is to ___ it.", ["design", "cross", "hang"], "Design — projetar.", "Design — make the plan."],
          ["A very tall, narrow structure is a ___.", ["tower", "cable", "river"], "Tower — torre.", "Tower."],
          ["The parts of a building under the ground are the ___.", ["foundations", "windows", "carriages"], "Foundations — fundações.", "Foundations."],
          ["The engineer in charge of a project is the ___ engineer.", ["chief", "first", "young"], "Chief engineer — engenheiro-chefe.", "Chief engineer."],
          ["The place where a building or bridge is being built is the ___.", ["site", "office", "boat"], "Site — obra, canteiro.", "Site — the construction place."]
        ],
        { lines: [
            "John Roebling [[1]] the Brooklyn Bridge, a suspension bridge with steel [[2]] and two stone towers.",
            "He died in 1869, and his son Washington became the [[3]] engineer. Washington got sick after working in the [[4]] under the river.",
            "His wife, Emily, studied [[5]] and helped him. The bridge [[6]] in 1883."
          ],
          bank: ["designed", "cables", "chief", "caissons", "engineering", "opened", "painted", "boats", "closed"],
          answers: { 1: "designed", 2: "cables", 3: "chief", 4: "caissons", 5: "engineering", 6: "opened" },
          why: {
            1: ["Design, designed — projetar.", "Design, designed."],
            2: ["Steel cables — cabos de aço.", "Steel cables."],
            3: ["Chief engineer — engenheiro-chefe.", "Chief engineer."],
            4: ["Ele trabalhou nos caixões sob o rio.", "He worked in the caissons under the river."],
            5: ["Emily estudou engenharia.", "Emily studied engineering."],
            6: ["A ponte foi inaugurada (opened) em 1883.", "The bridge opened in 1883."]
          } },
        { id: "passive", title: "How Was It Built? The Passive",
          ipt: "Escolha a forma certa da voz passiva no passado: was/were + particípio.",
          ien: "Choose the correct form of the past passive: was/were + past participle.",
          lines: [
            "The bridge [[1]] by John Roebling.",
            "The foundations [[2]] deep under the river.",
            "Many workers [[3]] by caisson disease.",
            "The cables [[4]] of steel wire.",
            "The bridge [[5]] on 24 May 1883."
          ],
          opts: { 1: ["was designed", "were designed", "designed"], 2: ["were built", "was built", "built"], 3: ["were affected", "was affected", "affected"], 4: ["were made", "was made", "made"], 5: ["was opened", "were opened", "opened by"] },
          answers: { 1: "was designed", 2: "were built", 3: "were affected", 4: "were made", 5: "was opened" },
          why: {
            1: ["Sujeito singular — was + particípio.", "Singular subject — was + participle."],
            2: ["Foundations é plural — were built.", "Foundations is plural — were built."],
            3: ["Workers é plural — were affected.", "Workers is plural — were affected."],
            4: ["Cables é plural — were made.", "Cables is plural — were made."],
            5: ["The bridge é singular — was opened.", "The bridge is singular — was opened."]
          } }
      ]
    },
    B1: {
      text: `
<h2>Building the Brooklyn Bridge</h2>
<p>In the mid-nineteenth century, Brooklyn was one of the largest cities in the United States, but the only way to reach Manhattan was by ferry. In bad weather the crossing was slow and dangerous, and in very cold winters the East River could freeze. In 1867, the New York state legislature approved a bridge, and John A. Roebling, a German-born engineer famous for his suspension bridges, was chosen to design it.</p>
<p>Roebling planned a bridge with two granite towers and a main span of 486 meters between them, far longer than any bridge built before. The deck would hang from four main cables made of steel wire, a new material for this kind of structure. But in 1869, while Roebling was surveying the site, a ferry crushed his foot. He died of tetanus a few weeks later.</p>
<p>His son, Washington Roebling, took over as chief engineer. To build the foundations of the towers, workers used caissons: enormous wooden boxes, open at the bottom, that were pushed down into the riverbed. Compressed air kept the water out while the men dug inside. When workers came back to the surface, however, many suffered from a mysterious illness, with terrible pain and sometimes paralysis. Today we call it decompression sickness. In 1872, Washington himself became seriously ill and had to direct the project from his home.</p>
<p>From then on, his wife, Emily Warren Roebling, became essential. She learned about stress analysis, cable construction and materials, carried her husband's instructions to the site, and represented him in meetings with officials and engineers. When the bridge opened on 24 May 1883, after fourteen years of work, she was honored as the first person to cross it.</p>`,
      vocab: [["ferry", "balsa"], ["to freeze", "congelar"], ["legislature", "assembleia legislativa"], ["granite", "granito"], ["main span", "vão principal"], ["deck", "tabuleiro (da ponte)"], ["steel wire", "fio de aço"], ["to survey", "fazer levantamento (topográfico)"], ["to crush", "esmagar"], ["tetanus", "tétano"], ["to take over", "assumir"], ["riverbed", "leito do rio"], ["compressed air", "ar comprimido"], ["to dig", "cavar"], ["decompression sickness", "doença descompressiva"], ["stress analysis", "análise de tensões"]],
      task: {
        pt: `<p>Escreva um parágrafo de 80 a 120 palavras em inglês. Explique, com as suas palavras, como os caixões funcionavam e por que causavam doenças. Termine com a sua opinião: Emily Roebling deveria ser lembrada como engenheira da ponte?</p><p>Dica: use conectores como <i>because, so, however, as a result</i>.</p>`,
        en: `<p>Write a paragraph of 80 to 120 words in English. Explain, in your own words, how the caissons worked and why they made people ill. End with your opinion: should Emily Roebling be remembered as one of the bridge's engineers?</p><p>Tip: use linking words such as <i>because, so, however, as a result</i>.</p>` },
      ex: [
        [
          ["Before the bridge, Brooklyn was connected to Manhattan only by ___.", ["ferry", "tunnel", "train"], "Só por balsa.", "Only by ferry."],
          ["The main span of the bridge was ___ meters.", ["486", "48", "1,600"], "Vão principal de 486 m.", "A main span of 486 m."],
          ["John Roebling died of ___.", ["tetanus", "decompression sickness", "old age"], "Tétano, depois de ter o pé esmagado.", "Tetanus, after his foot was crushed."],
          ["Inside the caissons, ___ kept the water out.", ["compressed air", "steel walls", "pumps"], "O ar comprimido mantinha a água fora.", "Compressed air kept the water out."],
          ["The construction of the bridge took ___ years.", ["fourteen", "four", "forty"], "De 1869 a 1883: catorze anos.", "From 1869 to 1883: fourteen years."]
        ],
        { title: "Engineering Vocabulary in Context",
          lines: [
            "The bridge has two granite [[1]] and four main cables.",
            "The [[2]] between the towers was the longest in the world.",
            "The road, or [[3]], hangs from the cables.",
            "The caissons were pushed down into the [[4]].",
            "Workers dug inside, protected by [[5]] air.",
            "Emily learned about [[6]] analysis and materials."
          ],
          bank: ["towers", "span", "deck", "riverbed", "compressed", "stress", "roof", "floor", "fresh"],
          answers: { 1: "towers", 2: "span", 3: "deck", 4: "riverbed", 5: "compressed", 6: "stress" },
          why: {
            1: ["Towers — torres.", "Towers."],
            2: ["Span — vão.", "Span — the distance between supports."],
            3: ["Deck — tabuleiro.", "Deck — the road surface of a bridge."],
            4: ["Riverbed — leito do rio.", "Riverbed — the bottom of a river."],
            5: ["Compressed air — ar comprimido.", "Compressed air."],
            6: ["Stress analysis — análise de tensões.", "Stress analysis."]
          } },
        { lines: [
            "The ferry crossing could be very [[1]] in winter.",
            "The span was far longer than any previous [[2]].",
            "Roebling's foot was badly [[3]] in an accident.",
            "Washington Roebling was [[4]] as chief engineer.",
            "The illness was a [[5]] at the time.",
            "Emily became [[6]] to the project."
          ],
          hint: { 1: "DANGER", 2: "CONSTRUCT", 3: "INJURY", 4: "APPOINTMENT", 5: "MYSTERIOUS", 6: "ESSENCE" },
          answers: { 1: "dangerous", 2: "construction", 3: "injured", 4: "appointed", 5: "mystery", 6: "essential" },
          why: {
            1: ["Adjetivo de danger: -OUS — dangerous.", "Adjective from danger: -OUS — dangerous."],
            2: ["Substantivo de construct: -ION — construction.", "Noun from construct: -ION — construction."],
            3: ["Particípio de injure — injured.", "Past participle of injure — injured."],
            4: ["Particípio de appoint (passiva) — appointed.", "Past participle of appoint (passive) — appointed."],
            5: ["Substantivo de mysterious — mystery.", "Noun from mysterious — mystery."],
            6: ["Adjetivo de essence — essential.", "Adjective from essence — essential."]
          } },
        [
          ["Steel wire was described as \"a new material\" for the cables, which suggests that ___.", ["the design was technically bold", "steel was cheap", "Roebling copied an older bridge"], "Uma escolha ousada para a época.", "A bold choice for the time."],
          ["Washington's illness was probably caused by ___.", ["his work in the caissons", "the ferry accident", "tetanus"], "Ele também trabalhou nos caixões.", "He also worked in the caissons."],
          ["Emily's role required ___.", ["technical knowledge and communication skills", "only family connections", "physical work on the towers"], "Ela aprendeu engenharia e representava o marido.", "She learned engineering and represented her husband."],
          ["Honoring Emily as the first to cross suggests that ___.", ["her contribution was recognized at the time", "she paid for the bridge", "she designed the towers"], "A homenagem reconhecia o papel dela.", "The honor recognized her role."]
        ]
      ]
    },
    B2: {
      text: `
<h2>The Brooklyn Bridge: a landmark of nineteenth-century engineering</h2>
<p>When it opened on 24 May 1883, the Brooklyn Bridge was the longest suspension bridge in the world, its main span of 486 meters (1,595 feet) about half as long again as that of any predecessor. It was also the first suspension bridge to use steel rather than iron wire for its main cables, and its Gothic granite towers dominated the skyline of both cities. Behind the achievement lies a family story of unusual drama.</p>
<p>John A. Roebling, a Prussian-born engineer who had pioneered wire-rope manufacture and built celebrated suspension bridges at Niagara Falls and Cincinnati, produced the design in 1867. Two years later, while he was taking measurements for the Brooklyn tower, his foot was crushed between a ferry and the pier; he refused conventional treatment and died of tetanus within weeks. Responsibility passed to his son, Washington, a thirty-two-year-old engineer who had studied caisson foundations in Europe.</p>
<p>The towers rest on two immense pneumatic caissons — timber chambers, open at the bottom, sunk into the riverbed while compressed air held back the water so that men could excavate beneath them. The Manhattan caisson eventually reached a depth of about 24 meters. Working at such pressures exposed laborers to a then little-understood condition, "caisson disease", caused by nitrogen bubbles forming in the body when pressure is reduced too quickly. Several men died, and in 1872 Washington Roebling was himself so badly affected that he was confined to his house for the rest of the project, watching progress through a telescope.</p>
<p>Into the breach stepped Emily Warren Roebling. Over the following decade she acquired a working knowledge of strength of materials, catenary curves and cable construction, relayed her husband's instructions, answered engineers' and contractors' questions and defended the project before trustees who wanted to replace its chief engineer. Contemporary accounts suggest that many assumed she was the real mind behind the work.</p>
<p>The bridge has proved remarkably durable. Roebling famously designed its stays and suspenders with a large safety margin, and the structure has carried ever heavier traffic for well over a century. In 1964 it was designated a National Historic Landmark, and the American Society of Civil Engineers lists it among its historic civil engineering landmarks.</p>`,
      vocab: [["half as long again", "uma vez e meia mais longo"], ["predecessor", "antecessor"], ["iron wire", "fio de ferro"], ["Prussian-born", "nascido na Prússia"], ["wire rope", "cabo de aço trançado"], ["pier", "píer, cais"], ["pneumatic caisson", "caixão pneumático"], ["timber chamber", "câmara de madeira"], ["to sink", "afundar, cravar"], ["to excavate", "escavar"], ["nitrogen bubble", "bolha de nitrogênio"], ["to be confined to", "ficar confinado a"], ["into the breach", "para preencher a lacuna"], ["strength of materials", "resistência dos materiais"], ["catenary curve", "curva catenária"], ["to relay", "transmitir"], ["contractor", "empreiteiro"], ["trustee", "membro do conselho"], ["stay", "estai"], ["suspender", "pendural"], ["safety margin", "margem de segurança"]],
      task: {
        pt: `<p>Escreva de 150 a 200 palavras em inglês, em dois parágrafos.</p><ol><li>Descreva as principais soluções técnicas da ponte e os riscos que os operários enfrentaram.</li><li>Dê a sua opinião: grandes obras de hoje ainda expõem os trabalhadores a riscos inaceitáveis? O que a engenharia aprendeu com casos como esse?</li></ol>`,
        en: `<p>Write 150 to 200 words in English, in two paragraphs.</p><ol><li>Describe the bridge's main technical solutions and the risks the workers faced.</li><li>Give your opinion: do large construction projects today still expose workers to unacceptable risks? What has engineering learned from cases like this?</li></ol>` },
      ex: [
        [
          ["The bridge was innovative because it ___.", ["used steel wire for its main cables", "had no towers", "was made of iron"], "Primeira ponte pênsil com cabos de aço.", "The first suspension bridge with steel cables."],
          ["Before Brooklyn, John Roebling had ___.", ["built famous suspension bridges", "never designed a bridge", "worked in caissons"], "Pontes em Niágara e Cincinnati.", "Bridges at Niagara Falls and Cincinnati."],
          ["Caisson disease is caused by ___.", ["nitrogen bubbles when pressure falls too fast", "cold water", "dust from granite"], "Bolhas de nitrogênio na descompressão rápida.", "Nitrogen bubbles during fast decompression."],
          ["Emily defended the project before trustees who ___.", ["wanted to replace the chief engineer", "wanted to stop the bridge", "wanted to lower its height"], "Queriam substituir o engenheiro-chefe.", "They wanted to replace the chief engineer."],
          ["The bridge's durability is linked to ___.", ["its large safety margin", "light traffic", "frequent rebuilding"], "Margem de segurança grande.", "A large safety margin."]
        ],
        { lines: [
            "Its main span was about half as long again [[1]] that of any predecessor.",
            "It was the first suspension bridge to use steel rather [[2]] iron wire.",
            "Behind the achievement [[3]] a family story of unusual drama.",
            "His foot was crushed [[4]] a ferry and the pier.",
            "Compressed air held [[5]] the water so that men could excavate.",
            "Washington was so badly affected [[6]] he was confined to his house.",
            "Into the breach [[7]] Emily Warren Roebling.",
            "The structure has carried [[8]] heavier traffic for well over a century."
          ],
          answers: { 1: "as", 2: "than", 3: "lies", 4: "between", 5: "back", 6: "that", 7: "stepped", 8: "ever" },
          why: {
            1: ["Half as long again as — uma vez e meia mais longo que.", "Half as long again as."],
            2: ["Rather than — em vez de.", "Rather than."],
            3: ["Inversão: Behind X lies Y.", "Inversion: Behind X lies Y."],
            4: ["Between A and B — entre A e B.", "Between A and B."],
            5: ["Hold back — conter.", "Hold back — keep out."],
            6: ["So + adjetivo + that — tão... que.", "So + adjective + that."],
            7: ["Inversão: Into the breach stepped X.", "Inversion: Into the breach stepped X."],
            8: ["Ever + comparativo — cada vez mais.", "Ever + comparative — increasingly."]
          } },
        { lines: [
            "The design was [[1]] for its time.",
            "Roebling was a [[2]] of wire-rope manufacture.",
            "The condition was little [[3]] at the time.",
            "The disease left Washington Roebling largely [[4]].",
            "Emily acquired a working knowledge of the [[5]] of materials.",
            "The bridge has proved remarkably [[6]]."
          ],
          hint: { 1: "REVOLUTION", 2: "PIONEERING", 3: "UNDERSTANDING", 4: "MOBILE", 5: "STRONG", 6: "DURABILITY" },
          answers: { 1: "revolutionary", 2: "pioneer", 3: "understood", 4: "immobile", 5: "strength", 6: "durable" },
          why: {
            1: ["Adjetivo de revolution — revolutionary.", "Adjective from revolution — revolutionary."],
            2: ["Substantivo de pessoa — pioneer.", "Person noun — pioneer."],
            3: ["Particípio de understand — understood.", "Past participle of understand — understood."],
            4: ["Prefixo im- — immobile.", "The prefix im- — immobile."],
            5: ["Substantivo de strong — strength.", "Noun from strong — strength."],
            6: ["Adjetivo de durability — durable.", "Adjective from durability — durable."]
          } },
        { lines: [
            ["No bridge before it had a main span as long.", "LONGER", "Its main span was [[1]] previous bridge."],
            ["Washington Roebling replaced his father as chief engineer.", "OVER", "Washington Roebling [[2]] his father as chief engineer."],
            ["He was so ill that he could not leave his house.", "TOO", "He was [[3]] his house."],
            ["Emily took her husband's instructions to the engineers.", "RELAYED", "Emily [[4]] instructions to the engineers."],
            ["The bridge was declared a National Historic Landmark in 1964.", "DESIGNATED", "In 1964, the bridge [[5]] National Historic Landmark."]
          ],
          answers: {
            1: ["longer than that of any", "longer than any"],
            2: ["took over from"],
            3: ["too ill to leave"],
            4: ["relayed her husband's"],
            5: ["was designated a", "was designated as a"]
          },
          why: {
            1: ["Comparativo + than any — mais longo que qualquer.", "Comparative + than any."],
            2: ["Take over from — substituir, assumir o lugar de.", "Take over from — replace."],
            3: ["Too + adjetivo + to — demais para.", "Too + adjective + to."],
            4: ["Relay — transmitir.", "Relay — pass on."],
            5: ["Passiva — was designated a.", "Passive — was designated a."]
          } }
      ]
    },
    C1: {
      text: `
<h2>Risk, authority and authorship in the building of the Brooklyn Bridge</h2>
<p>The Brooklyn Bridge is usually celebrated for its superlatives: on its opening in May 1883 it was the world's longest suspension bridge, with a main span of 486 meters, and the first to be hung from steel-wire cables. Its history, however, is equally instructive as a study of how large projects distribute risk, how engineering authority is exercised and how credit for collective work is assigned.</p>
<p>Consider risk first. The towers stand on pneumatic caissons, vast timber boxes sunk into the riverbed, inside which laborers excavated in air compressed to resist the surrounding water. The physiology of decompression was poorly understood, and the deeper the Manhattan caisson descended — eventually to about 24 meters — the more frequently men surfaced with crippling joint pain, paralysis or worse. Washington Roebling halted excavation at that depth, judging the remaining layers sufficiently firm, partly because the human cost of going deeper had become unacceptable. The decision, sound as it proved, illustrates how engineering judgment was shaped not only by soil mechanics but by the bodies of those who bore the danger.</p>
<p>Authority is the second theme. John A. Roebling died of tetanus in 1869 after an accident on the site, before construction began, and his son, who inherited the post of chief engineer, was himself incapacitated by caisson disease in 1872. For the remaining decade, he directed one of the most complex works of the age from a sickroom, observing progress by telescope. The arrangement survived a serious scandal over fraudulent wire supplied by a contractor — defective material that had already been spun into the cables and could not be removed, a problem Roebling addressed by adding extra wires — and repeated attempts by the bridge's trustees to remove him.</p>
<p>That it survived at all owed much to Emily Warren Roebling. Lacking any formal training, she taught herself enough mathematics, material science and cable theory to conduct technical correspondence, field questions from assistant engineers and argue her husband's case before officials. Contemporaries debated how much of the engineering was hers; some newspapers credited her outright. The truth was probably a partnership in which the conceptual decisions remained Washington's while their execution depended on her mediation. Her name now appears on a plaque on the bridge, a belated acknowledgement that the authorship of great engineering works is rarely as singular as the dedication stones suggest.</p>`,
      vocab: [["superlative", "superlativo"], ["to distribute risk", "distribuir o risco"], ["authorship", "autoria"], ["to surface", "subir à superfície"], ["crippling", "incapacitante"], ["to halt", "interromper"], ["soil mechanics", "mecânica dos solos"], ["to bear the danger", "suportar o perigo"], ["incapacitated", "incapacitado"], ["sickroom", "quarto de doente"], ["fraudulent", "fraudulento"], ["to spin a cable", "fiar (montar) um cabo"], ["to field questions", "responder a perguntas"], ["to credit someone outright", "atribuir o mérito diretamente a alguém"], ["mediation", "mediação"], ["plaque", "placa comemorativa"], ["belated", "tardio"], ["dedication stone", "pedra de inauguração"]],
      task: {
        pt: `<p>Escreva um ensaio curto, de 250 a 300 palavras, em inglês. Pergunta: em grandes obras de engenharia, o mérito deve ir para o projetista, para a equipe ou para quem executa? Use o caso da Ponte do Brooklyn como ponto de partida.</p><p>Apresente ao menos dois pontos de vista, considere um contra-argumento e conclua com uma posição clara. Use registro formal.</p>`,
        en: `<p>Write a short essay of 250 to 300 words in English. Question: in great engineering works, should credit go to the designer, the team or those who carry out the work? Use the Brooklyn Bridge as your starting point.</p><p>Present at least two points of view, address a counterargument and end with a clear position. Use a formal register.</p>` },
      about: "on who deserves credit for great engineering works, using the Brooklyn Bridge as an example",
      ex: [
        [
          ["The author proposes reading the bridge's history as ___.", ["a lesson about risk, authority and credit", "a simple success story", "a criticism of steel"], "Risco, autoridade e mérito.", "Risk, authority and credit."],
          ["Washington Roebling stopped excavating the Manhattan caisson partly because ___.", ["the human cost had become too high", "the money ran out", "the river froze"], "O custo humano tinha ficado inaceitável.", "The human cost had become unacceptable."],
          ["The phrase \"the bodies of those who bore the danger\" emphasizes that ___.", ["workers' health influenced engineering decisions", "engineers ignored workers", "soil mechanics was irrelevant"], "A saúde dos operários moldou as decisões.", "Workers' health shaped the decisions."],
          ["The fraudulent wire could not be removed because ___.", ["it had already been spun into the cables", "it was too heavy", "the contractor refused"], "Já estava incorporado aos cabos.", "It had already been spun into the cables."],
          ["The author's view of Emily's role is that ___.", ["she was an essential partner, though the main concepts were Washington's", "she designed the whole bridge", "her role was exaggerated"], "Uma parceria: conceitos dele, execução dependente dela.", "A partnership: his concepts, execution dependent on her."],
          ["The final sentence suggests that dedication stones ___.", ["oversimplify who created great works", "always tell the truth", "should be removed"], "A autoria raramente é tão singular.", "Authorship is rarely so singular."]
        ],
        { lines: [
            "Its history is equally instructive [[1]] a study of how projects distribute risk.",
            "The deeper the caisson descended, the [[2]] frequently men surfaced with joint pain.",
            "The decision, sound [[3]] it proved, illustrates how judgment was shaped.",
            "His son was himself incapacitated by caisson disease [[4]] 1872.",
            "The arrangement survived a scandal [[5]] fraudulent wire.",
            "[[6]] it survived at all owed much to Emily Warren Roebling.",
            "She taught herself [[7]] mathematics to conduct technical correspondence.",
            "Authorship is rarely [[8]] singular as the dedication stones suggest."
          ],
          answers: { 1: "as", 2: "more", 3: "as", 4: "in", 5: "over", 6: "That", 7: "enough", 8: "as" },
          why: {
            1: ["As a study — como estudo.", "As a study."],
            2: ["The + comparativo..., the + comparativo.", "The + comparative..., the + comparative."],
            3: ["Adjetivo + as + sujeito + verbo — por mais que.", "Adjective + as + subject + verb — although."],
            4: ["In + ano.", "In + year."],
            5: ["A scandal over — um escândalo envolvendo.", "A scandal over — about."],
            6: ["That + oração como sujeito.", "That + clause as subject."],
            7: ["Enough + substantivo + to — suficiente para.", "Enough + noun + to."],
            8: ["As... as — tão... quanto.", "As... as."]
          } },
        { lines: [
            "Decompression was [[1]] understood at the time.",
            "Many workers suffered [[2]] joint pain.",
            "Washington was [[3]] by caisson disease.",
            "A contractor supplied [[4]] wire.",
            "Emily had no formal [[5]] in engineering.",
            "Her plaque is a [[6]] acknowledgement."
          ],
          hint: { 1: "POOR", 2: "CRIPPLE", 3: "CAPACITY", 4: "DEFECT", 5: "TRAIN", 6: "LATE" },
          answers: { 1: "poorly", 2: "crippling", 3: "incapacitated", 4: "defective", 5: "training", 6: "belated" },
          why: {
            1: ["Advérbio de poor — poorly.", "Adverb from poor — poorly."],
            2: ["Adjetivo em -ING — crippling.", "Adjective in -ING — crippling."],
            3: ["In- + capacit + -ated — incapacitated.", "In- + capacit + -ated — incapacitated."],
            4: ["Adjetivo de defect: -IVE — defective.", "Adjective from defect: -IVE — defective."],
            5: ["Substantivo em -ING — training.", "Noun in -ING — training."],
            6: ["Be- + late + -d — belated (tardio).", "Be- + late + -d — belated."]
          } },
        { lines: [
            ["As the caisson went deeper, more men fell ill.", "THE", "[[1]] caisson went, the more men fell ill."],
            ["The decision proved sound, but it was partly driven by human cost.", "AS", "Sound [[2]], the decision was partly driven by human cost."],
            ["He could not work on site after 1872 because of caisson disease.", "INCAPACITATED", "From 1872, he [[3]] caisson disease."],
            ["Emily's mediation was largely responsible for the arrangement surviving.", "OWED", "The survival of the arrangement [[4]] Emily's mediation."],
            ["Great engineering works rarely have a single author.", "SELDOM", "The authorship of great engineering works [[5]]."]
          ],
          answers: {
            1: ["The deeper the"],
            2: ["as it proved", "though it proved"],
            3: ["was incapacitated by"],
            4: ["owed much to", "owed a great deal to", "owed a lot to"],
            5: ["is seldom singular", "is seldom truly singular"]
          },
          why: {
            1: ["The + comparativo..., the + comparativo.", "The + comparative..., the + comparative."],
            2: ["Adjetivo + as + sujeito + verbo — embora.", "Adjective + as + subject + verb — although."],
            3: ["Passiva — was incapacitated by.", "Passive — was incapacitated by."],
            4: ["Owe much to — dever muito a.", "Owe much to."],
            5: ["Seldom — raramente.", "Seldom — rarely."]
          } }
      ]
    }
  }
};
