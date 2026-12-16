export default {
  set: "itaipu", area: "engenharia", icon: "💧", order: 241, year: 1984,
  title: "Itaipu: Power on the Border",
  sub: { pt: "A usina binacional de Brasil e Paraguai e os seus desafios de engenharia", en: "The Brazil–Paraguay binational dam and its engineering challenges" },
  sum: { pt: "Itaipu, no rio Paraná, tem 20 turbinas de 700 MW e, em 2016, produziu 103 milhões de MWh, recorde mundial na época. Metade das máquinas gera em 50 Hz, a frequência do Paraguai, e metade em 60 Hz, a do Brasil. O texto explica como a usina foi construída, as soluções técnicas incomuns e o custo ambiental e social, como o desaparecimento das Sete Quedas.", en: "Itaipu, on the Paraná River, has 20 turbines of 700 MW and in 2016 produced 103 million MWh, a world record at the time. Half of its machines generate at 50 Hz, Paraguay's frequency, and half at 60 Hz, Brazil's. The text explains how the dam was built, its unusual technical solutions and its environmental and social cost, including the loss of the Sete Quedas falls." },
  tags: ["engineering", "engenharia", "hydroelectric", "hidrelétrica", "Itaipu", "dam", "barragem", "Paraguay", "Paraguai", "renewable energy", "energia renovável", "HVDC", "Sete Quedas", "Brazil"],
  pro: "engineer",
  about: "about the Itaipu hydroelectric plant",
  vocabCheck: "Check my engineering vocabulary: tell me if any term would sound wrong or unusual to an English-speaking civil or electrical engineer, and suggest the standard term.",
  styleCheck: "Comment on register and style: point out phrases that sound unnatural, too informal or translated from Portuguese, and suggest how an engineering publication would phrase them.",
  sources: [
    ["Itaipu Binacional — Estudo de caso Itaipu e o ODS 7 (2019)", "https://www.itaipu.gov.br/sites/default/files/af_df/Estudo_de_caso_Itaipu_ODS_7.pdf"],
    ["Itaipu Binacional — Aspectos técnicos da usina (revista técnica)", "https://www.itaipu.gov.br/sites/default/files/af_df/2202_023_revista_aspectos_tecnicos_bizuarios_018.pdf"],
    ["Itaipu Binacional — Relatório de Sustentabilidade 2016", "https://itaipu.gov.br/publicacoes/relatorio-de-sustentabilidade-2016"],
    ["Agência Brasil — Itaipu Dam breaks 100 million MWh energy production mark (2016)", "https://agenciabrasil.ebc.com.br/en/economia/noticia/2016-12/itaipu-dam-breaks-100-million-mwh-energy-production-mark"],
  ],
  levels: {
    A2: {
      text: `
<h2>A giant on the Paraná River</h2>
<p>On the border between Brazil and Paraguay, there is one of the biggest power plants in the world: Itaipu. It is a hydroelectric plant. A huge dam holds the water of the Paraná River, and the water falls through big pipes and turns the turbines. The turbines make electricity.</p>
<p>The two countries signed an agreement in 1973, and thousands of workers built the dam in the 1970s and 1980s. The first turbine started to work in 1984. Today, Itaipu has 20 turbines, and together they can produce 14,000 megawatts. In 2016, the plant produced more than 100 million megawatt-hours, a world record at the time.</p>
<p>There is an interesting detail. In Brazil, electricity has a frequency of 60 hertz, but in Paraguay it has 50 hertz. So ten turbines work at 50 hertz and ten work at 60 hertz. Paraguay does not use all its half of the energy, so it sells a lot of it to Brazil.</p>
<p>The dam also had a cost. A big lake covered forests, farms and villages, and thousands of families had to move. The famous waterfalls of Sete Quedas, in Guaíra, disappeared under the water in 1982.</p>`,
      vocab: [["border", "fronteira"], ["power plant", "usina"], ["hydroelectric", "hidrelétrico"], ["dam", "barragem"], ["pipe", "tubo, conduto"], ["to turn", "girar"], ["turbine", "turbina"], ["agreement", "acordo, tratado"], ["frequency", "frequência"], ["hertz", "hertz"], ["half", "metade"], ["to sell", "vender"], ["lake", "lago, reservatório"], ["waterfall", "cachoeira, queda-d'água"]],
      task: {
        pt: `<p>Escreva de 3 a 5 frases em inglês sobre o texto. Responda: onde fica Itaipu? Como ela produz eletricidade? Qual foi o custo da usina?</p><p>Use <i>there is / there are</i> e o passado: <i>signed, built, disappeared</i>.</p>`,
        en: `<p>Write 3 to 5 sentences in English about the text. Answer: where is Itaipu? How does it produce electricity? What was the cost of the dam?</p><p>Use <i>there is / there are</i> and the past: <i>signed, built, disappeared</i>.</p>` },
      ex: [
        [
          ["Itaipu is on the border between Brazil and ___.", ["Paraguay", "Argentina", "Uruguay"], "Fronteira com o Paraguai.", "The border with Paraguay."],
          ["The water turns the ___.", ["turbines", "pipes", "farms"], "A água gira as turbinas.", "The water turns the turbines."],
          ["The first turbine started to work in ___.", ["1984", "1973", "2016"], "Em 1984.", "In 1984."],
          ["In Paraguay, electricity has a frequency of ___.", ["50 hertz", "60 hertz", "100 hertz"], "50 Hz no Paraguai; 60 Hz no Brasil.", "50 Hz in Paraguay; 60 Hz in Brazil."],
          ["The waterfalls of Sete Quedas ___.", ["disappeared under the water", "became bigger", "moved to Paraguay"], "Sumiram sob o lago em 1982.", "They disappeared under the lake in 1982."]
        ],
        [
          ["A wall that holds the water of a river is a ___.", ["dam", "pipe", "lake"], "Dam — barragem.", "Dam."],
          ["The line between two countries is the ___.", ["border", "river", "frequency"], "Border — fronteira.", "Border."],
          ["A machine that turns with water and makes electricity is a ___.", ["turbine", "waterfall", "village"], "Turbine — turbina.", "Turbine."],
          ["Fifty percent of something is ___ of it.", ["half", "all", "double"], "Half — metade.", "Half."],
          ["Water that falls from a high place in a river is a ___.", ["waterfall", "dam", "border"], "Waterfall — cachoeira.", "Waterfall."]
        ],
        { lines: [
            "Itaipu is a [[1]] plant on the Paraná River. A huge [[2]] holds the water.",
            "It has 20 [[3]]. Ten work at 50 hertz for Paraguay and ten at 60 hertz for Brazil.",
            "In 2016, it produced a world [[4]] of energy. But the [[5]] covered forests and villages, and the Sete Quedas [[6]] disappeared."
          ],
          bank: ["hydroelectric", "dam", "turbines", "record", "lake", "waterfalls", "nuclear", "bridge", "mountains"],
          answers: { 1: "hydroelectric", 2: "dam", 3: "turbines", 4: "record", 5: "lake", 6: "waterfalls" },
          why: {
            1: ["Hydroelectric — hidrelétrica.", "Hydroelectric."],
            2: ["Dam — barragem.", "Dam."],
            3: ["Turbines — turbinas.", "Turbines."],
            4: ["World record — recorde mundial.", "World record."],
            5: ["O lago (reservatório) cobriu florestas.", "The lake covered forests."],
            6: ["As Sete Quedas eram cachoeiras.", "Sete Quedas were waterfalls."]
          } },
        { id: "numbers", title: "Big Numbers",
          ipt: "Escolha a forma certa em cada lacuna. Atenção: em inglês, hundred, thousand e million não vão para o plural depois de um número.",
          ien: "Choose the correct form in each blank. Remember: hundred, thousand and million do not take -s after a number.",
          lines: [
            "Itaipu can produce fourteen [[1]] megawatts.",
            "It has [[2]] turbines.",
            "In 2016, it produced more than one hundred [[3]] megawatt-hours.",
            "[[4]] of workers built the dam.",
            "Each turbine produces seven [[5]] megawatts."
          ],
          opts: { 1: ["thousand", "thousands", "thousand of"], 2: ["twenty", "twelve", "two hundred"], 3: ["million", "millions", "millions of"], 4: ["Thousands", "Thousand", "Thousands from"], 5: ["hundred", "hundreds", "hundred of"] },
          answers: { 1: "thousand", 2: "twenty", 3: "million", 4: "Thousands", 5: "hundred" },
          why: {
            1: ["Depois de número, thousand fica no singular.", "After a number, thousand stays singular."],
            2: ["Itaipu tem 20 turbinas — twenty.", "Itaipu has 20 turbines — twenty."],
            3: ["Depois de número, million fica no singular.", "After a number, million stays singular."],
            4: ["Sem número antes: thousands of — milhares de.", "Without a number: thousands of."],
            5: ["Seven hundred — setecentos (sem -s).", "Seven hundred — no -s."]
          } }
      ]
    },
    B1: {
      text: `
<h2>Itaipu: building a binational giant</h2>
<p>Itaipu, on the Paraná River between Brazil and Paraguay, is one of the largest hydroelectric plants in the world. Its name comes from the Guarani language and is often translated as "the singing stone". The plant is owned equally by the two countries through a company called Itaipu Binacional, created after a treaty signed in 1973.</p>
<p>Building it was a huge engineering project. First, workers had to move the river. Between 1975 and 1978, they excavated a diversion channel about two kilometers long, so that the main riverbed could be dried and the dam built on it. The main dam is a hollow concrete structure, and the whole complex is almost eight kilometers long. In October 1982, the floodgates were closed, and the reservoir filled in just fourteen days. The first generating unit started operating in May 1984.</p>
<p>Today, Itaipu has 20 generating units of 700 megawatts each, for a total installed capacity of 14,000 megawatts. Because Brazil's electrical system works at 60 hertz and Paraguay's at 50 hertz, half of the units generate at each frequency. Paraguay uses only a small part of its share, and the rest is sold to Brazil. To carry the 50-hertz energy to São Paulo, engineers built high-voltage direct current (HVDC) lines, which convert the power and transport it over long distances with fewer losses.</p>
<p>The results have been impressive. In 2016, Itaipu generated about 103 million megawatt-hours, at the time a world record for annual production. It supplies most of Paraguay's electricity and a significant share of Brazil's.</p>
<p>The project also had serious costs. The reservoir flooded about 1,350 square kilometers, forced thousands of families to leave their land and drowned the Sete Quedas waterfalls, once among the most powerful in the world.</p>`,
      vocab: [["binational", "binacional"], ["to be owned equally", "pertencer em partes iguais"], ["treaty", "tratado"], ["diversion channel", "canal de desvio"], ["to dry", "secar"], ["hollow concrete structure", "estrutura de concreto vazada"], ["complex", "complexo"], ["floodgate", "comporta"], ["reservoir", "reservatório"], ["generating unit", "unidade geradora"], ["installed capacity", "capacidade instalada"], ["share", "parte, cota"], ["high-voltage direct current (HVDC)", "corrente contínua em alta tensão"], ["losses", "perdas"], ["to flood", "inundar"], ["to drown", "afogar, submergir"]],
      task: {
        pt: `<p>Escreva um parágrafo de 80 a 120 palavras em inglês. Explique, com as suas palavras, por que Itaipu tem turbinas em duas frequências e como a energia chega a São Paulo. Termine com a sua opinião: os benefícios da usina justificam o seu custo ambiental e social?</p><p>Dica: use conectores como <i>because, so, however, as a result</i>.</p>`,
        en: `<p>Write a paragraph of 80 to 120 words in English. Explain, in your own words, why Itaipu has turbines at two frequencies and how the energy reaches São Paulo. End with your opinion: do the benefits of the dam justify its environmental and social cost?</p><p>Tip: use linking words such as <i>because, so, however, as a result</i>.</p>` },
      ex: [
        [
          ["The name Itaipu comes from the ___ language.", ["Guarani", "Spanish", "Portuguese"], "Do guarani, \"pedra que canta\".", "From Guarani, \"the singing stone\"."],
          ["Before building the dam, workers had to ___.", ["move the river", "build the turbines", "fill the reservoir"], "Escavar um canal de desvio.", "Excavate a diversion channel."],
          ["The reservoir filled in ___.", ["fourteen days", "fourteen months", "four years"], "Em apenas catorze dias.", "In just fourteen days."],
          ["HVDC lines are used to ___.", ["carry power over long distances with fewer losses", "produce electricity", "control the floodgates"], "Transportar energia por longas distâncias.", "Transport power over long distances."],
          ["The reservoir flooded about ___ square kilometers.", ["1,350", "135", "13,500"], "Cerca de 1.350 km².", "About 1,350 km²."]
        ],
        { title: "Engineering Vocabulary in Context",
          lines: [
            "Workers excavated a [[1]] channel to move the river.",
            "The main dam is a hollow [[2]] structure.",
            "In 1982, the [[3]] were closed and the reservoir filled.",
            "Itaipu has an installed [[4]] of 14,000 megawatts.",
            "Brazil's system works at a [[5]] of 60 hertz.",
            "HVDC lines transport energy with fewer [[6]]."
          ],
          bank: ["diversion", "concrete", "floodgates", "capacity", "frequency", "losses", "wooden", "windows", "speed"],
          answers: { 1: "diversion", 2: "concrete", 3: "floodgates", 4: "capacity", 5: "frequency", 6: "losses" },
          why: {
            1: ["Diversion channel — canal de desvio.", "Diversion channel."],
            2: ["Concrete — concreto.", "Concrete."],
            3: ["Floodgates — comportas.", "Floodgates."],
            4: ["Installed capacity — capacidade instalada.", "Installed capacity."],
            5: ["Frequency — frequência.", "Frequency."],
            6: ["Losses — perdas.", "Losses."]
          } },
        { lines: [
            "Itaipu is owned [[1]] by Brazil and Paraguay.",
            "The [[2]] of the river was the first step.",
            "Itaipu's results have been very [[3]].",
            "Paraguay sells most of its [[4]] energy to Brazil.",
            "The reservoir caused the [[5]] of thousands of families.",
            "Sete Quedas was among the most [[6]] waterfalls in the world."
          ],
          hint: { 1: "EQUAL", 2: "DIVERT", 3: "IMPRESS", 4: "USE", 5: "DISPLACE", 6: "POWER" },
          answers: { 1: "equally", 2: "diversion", 3: "impressive", 4: "unused", 5: "displacement", 6: "powerful" },
          why: {
            1: ["Advérbio de equal — equally.", "Adverb from equal — equally."],
            2: ["Substantivo de divert — diversion.", "Noun from divert — diversion."],
            3: ["Adjetivo de impress — impressive.", "Adjective from impress — impressive."],
            4: ["Un- + particípio — unused (não usada).", "Un- + participle — unused."],
            5: ["Substantivo de displace — displacement.", "Noun from displace — displacement."],
            6: ["Adjetivo de power: -FUL — powerful.", "Adjective from power: -FUL — powerful."]
          } },
        [
          ["The plant is owned equally by the two countries, which suggests that ___.", ["decisions must be shared", "Brazil controls everything", "Paraguay paid for most of it"], "Propriedade binacional exige decisões conjuntas.", "Binational ownership requires shared decisions."],
          ["Engineers needed the diversion channel because ___.", ["the dam had to be built on a dry riverbed", "the river was too small", "boats needed a new route"], "Para secar o leito e construir a barragem.", "To dry the riverbed and build the dam."],
          ["Two frequencies were necessary because ___.", ["the two national grids are different", "turbines work better at 50 Hz", "Paraguay wanted more energy"], "As redes elétricas dos países são diferentes.", "The national grids are different."],
          ["The last paragraph shows that the project ___.", ["had costs that cannot be measured only in money", "was cheap", "had no negative effects"], "Perdas ambientais e sociais.", "Environmental and social losses."]
        ]
      ]
    },
    B2: {
      text: `
<h2>Itaipu: engineering at a binational scale</h2>
<p>Few infrastructure projects embody both engineering ambition and diplomatic compromise as clearly as Itaipu. Built on the Paraná River where it forms the border between Brazil and Paraguay, the plant is owned in equal parts by the two countries under a treaty signed in 1973, and for decades it was the world's largest hydroelectric facility by annual output. Its 20 generating units, each rated at 700 megawatts, give it an installed capacity of 14,000 megawatts; in 2016 it produced some 103 million megawatt-hours, a world record at the time.</p>
<p>The construction sequence was dictated by the river. Before any dam could be built, the Paraná had to be moved out of its bed. Between 1975 and 1978, crews excavated a diversion channel roughly two kilometers long, through which the river was rerouted while cofferdams sealed off the construction area. The main dam was then raised as a hollow gravity structure in concrete, flanked by rockfill and earth embankments, the whole complex stretching for nearly eight kilometers. When the diversion gates were closed in October 1982, the reservoir rose to its operating level in just fourteen days.</p>
<p>Itaipu's most distinctive technical feature reflects its binational nature. Brazil's grid operates at 60 hertz and Paraguay's at 50, so ten units generate at each frequency. Because Paraguay consumes only a fraction of its entitlement, most of the 50-hertz output is sold to Brazil. Rather than convert the frequency at the plant, engineers built one of the world's most significant high-voltage direct current systems: power is rectified to direct current at ±600 kilovolts, transmitted some 800 kilometers to the São Paulo region and converted back to 60-hertz alternating current there. Over such distances, HVDC lines offer lower losses than conventional alternating current, and they neatly sidestep the frequency mismatch.</p>
<p>The costs were considerable. The reservoir inundated about 1,350 square kilometers, displacing tens of thousands of people on both sides of the border, among them Indigenous Avá-Guarani communities, and submerging the Sete Quedas falls at Guaíra, which in volume of water had been among the largest in the world. Debates over the fairness of the treaty's financial terms, particularly the price Paraguay received for its surplus energy, have recurred throughout the plant's life.</p>`,
      vocab: [["to embody", "personificar"], ["diplomatic compromise", "acordo diplomático"], ["output", "produção"], ["rated at", "com potência nominal de"], ["construction sequence", "sequência construtiva"], ["to reroute", "desviar"], ["cofferdam", "ensecadeira"], ["hollow gravity dam", "barragem de gravidade aliviada"], ["rockfill embankment", "barragem de enrocamento"], ["earth embankment", "barragem de terra"], ["operating level", "nível de operação"], ["grid", "rede elétrica"], ["entitlement", "direito, cota"], ["to rectify", "retificar (converter para corrente contínua)"], ["alternating current", "corrente alternada"], ["frequency mismatch", "incompatibilidade de frequência"], ["to inundate", "inundar"], ["to submerge", "submergir"], ["to recur", "repetir-se"]],
      task: {
        pt: `<p>Escreva de 150 a 200 palavras em inglês, em dois parágrafos.</p><ol><li>Explique a solução técnica para a diferença de frequência entre Brasil e Paraguai e por que a transmissão em corrente contínua foi escolhida.</li><li>Dê a sua opinião: o Brasil ainda deveria construir grandes hidrelétricas, ou outras fontes são mais adequadas hoje?</li></ol>`,
        en: `<p>Write 150 to 200 words in English, in two paragraphs.</p><ol><li>Explain the technical solution to the frequency difference between Brazil and Paraguay and why direct current transmission was chosen.</li><li>Give your opinion: should Brazil still build large hydroelectric dams, or are other sources more suitable today?</li></ol>` },
      ex: [
        [
          ["The first paragraph presents Itaipu as a combination of ___.", ["engineering ambition and diplomacy", "nuclear and hydro power", "public and private money"], "Ambição técnica e acordo diplomático.", "Engineering ambition and diplomatic compromise."],
          ["Cofferdams were used to ___.", ["seal off the construction area", "produce electricity", "connect the two countries"], "Isolar a área da obra.", "Seal off the construction area."],
          ["Most of the 50-hertz output goes to Brazil because ___.", ["Paraguay uses only part of its share", "Brazil owns those turbines", "50 Hz is better for long distances"], "O Paraguai consome só uma fração.", "Paraguay consumes only a fraction."],
          ["Converting to direct current has the additional advantage of ___.", ["avoiding the frequency problem", "increasing the frequency", "storing energy"], "Contorna a incompatibilidade de frequência.", "It sidesteps the frequency mismatch."],
          ["The final paragraph mentions recurring debates about ___.", ["the price paid for Paraguay's surplus energy", "the height of the dam", "the language of the treaty"], "O preço da energia excedente paraguaia.", "The price of Paraguay's surplus energy."]
        ],
        { lines: [
            "Few projects embody ambition and compromise as clearly [[1]] Itaipu.",
            "The plant is owned in equal parts by the two countries [[2]] a treaty signed in 1973.",
            "The construction sequence was dictated [[3]] the river.",
            "The river was rerouted while cofferdams sealed [[4]] the construction area.",
            "The main dam was flanked [[5]] rockfill and earth embankments.",
            "Paraguay consumes only a fraction [[6]] its entitlement.",
            "[[7]] than convert the frequency at the plant, engineers built an HVDC system.",
            "HVDC lines neatly sidestep the frequency mismatch, [[8]] reducing losses."
          ],
          answers: { 1: "as", 2: "under", 3: "by", 4: "off", 5: "by", 6: "of", 7: "Rather", 8: ["while", "besides", "also"] },
          why: {
            1: ["As clearly as — tão claramente quanto.", "As clearly as."],
            2: ["Under a treaty — nos termos de um tratado.", "Under a treaty."],
            3: ["Dictated by — ditado por.", "Dictated by."],
            4: ["Seal off — isolar.", "Seal off."],
            5: ["Flanked by — ladeado por.", "Flanked by."],
            6: ["A fraction of — uma fração de.", "A fraction of."],
            7: ["Rather than — em vez de.", "Rather than."],
            8: ["While + -ing — ao mesmo tempo que.", "While + -ing."]
          } },
        { lines: [
            "Itaipu is a symbol of [[1]] cooperation.",
            "Each unit is [[2]] at 700 megawatts.",
            "Engineers built a [[3]] channel.",
            "The reservoir rose [[4]] quickly.",
            "The project caused the [[5]] of tens of thousands of people.",
            "The fairness of the treaty has been [[6]] debated."
          ],
          hint: { 1: "DIPLOMACY", 2: "RATING", 3: "DIVERT", 4: "REMARKABLE", 5: "DISPLACE", 6: "REPEAT" },
          answers: { 1: "diplomatic", 2: "rated", 3: "diversion", 4: "remarkably", 5: "displacement", 6: "repeatedly" },
          why: {
            1: ["Adjetivo de diplomacy — diplomatic.", "Adjective from diplomacy — diplomatic."],
            2: ["Particípio de rate (passiva) — rated (com potência nominal de).", "Past participle of rate (passive) — rated."],
            3: ["Substantivo de divert usado como adjetivo — diversion channel.", "Noun from divert used before a noun — diversion channel."],
            4: ["Advérbio de remarkable — remarkably.", "Adverb from remarkable — remarkably."],
            5: ["Substantivo de displace — displacement.", "Noun from displace — displacement."],
            6: ["Advérbio de repeat — repeatedly.", "Adverb from repeat — repeatedly."]
          } },
        { lines: [
            ["Brazil and Paraguay each own half of the plant.", "EQUAL", "The plant is owned [[1]] by Brazil and Paraguay."],
            ["The river had to be moved before the dam could be built.", "UNTIL", "The dam could not be built [[2]] been moved."],
            ["It took only fourteen days for the reservoir to fill.", "JUST", "The reservoir filled [[3]] days."],
            ["Paraguay uses only a small part of its share.", "FRACTION", "Paraguay uses only [[4]] share."],
            ["Engineers did not convert the frequency at the plant; they built an HVDC system.", "INSTEAD", "Engineers built an HVDC system [[5]] the frequency at the plant."]
          ],
          answers: {
            1: ["in equal parts", "in equal shares"],
            2: ["until the river had", "until the river has"],
            3: ["in just fourteen"],
            4: ["a fraction of its"],
            5: ["instead of converting"]
          },
          why: {
            1: ["In equal parts — em partes iguais.", "In equal parts."],
            2: ["Not... until — só depois que.", "Not... until."],
            3: ["In just + período — em apenas.", "In just + period of time."],
            4: ["A fraction of — uma fração de.", "A fraction of."],
            5: ["Instead of + -ing — em vez de.", "Instead of + -ing."]
          } }
      ]
    },
    C1: {
      text: `
<h2>Itaipu after four decades: engineering, sovereignty and the price of power</h2>
<p>Large dams are rarely only engineering works; they are also instruments of statecraft. Itaipu, on the stretch of the Paraná River that divides Brazil from Paraguay, is an unusually explicit case. Conceived in the 1960s amid a dispute over the area of the Guaíra falls, it was settled by a 1973 treaty that turned a potential conflict over sovereignty into a jointly owned enterprise. The plant that resulted, now with 20 generating units of 700 megawatts, became for decades the world's most productive hydroelectric facility, reaching a record of about 103 million megawatt-hours in 2016.</p>
<p>The engineering solutions were shaped as much by binationality as by hydrology. The construction itself was conventional for its scale, if prodigious: the Paraná was diverted through a two-kilometer channel excavated in basalt, cofferdams isolated the riverbed, and a hollow concrete gravity dam was raised as the centerpiece of a complex nearly eight kilometers long. What was not conventional was the electrical design. Paraguay's network runs at 50 hertz, Brazil's at 60, and the treaty assigned each country half of the output. The answer was a symmetrical plant, with half the units generating at each frequency, together with a transmission strategy that turned a political constraint into a technical showcase. Since Paraguay absorbs only a minor part of its half, its surplus 50-hertz power is rectified and carried to the São Paulo region on ±600-kilovolt direct-current lines some 800 kilometers long, where it is inverted to 60 hertz. At the time of commissioning, this was among the most ambitious HVDC systems in the world, and it remains a reference for long-distance bulk transmission.</p>
<p>The treaty's financial architecture has proved more contentious than its engineering. Construction was financed largely through Brazilian borrowing, and the tariff was structured to service that debt over fifty years. Paraguay, obliged to sell unused energy to Brazil at a compensation many Paraguayans considered derisory, long regarded the arrangement as inequitable; renegotiation of the treaty's financial annex, which became possible once the construction debt had been paid off around 2023, has accordingly been a central issue in bilateral relations.</p>
<p>Nor should the plant's environmental and social balance sheet be overlooked. The reservoir submerged roughly 1,350 square kilometers, displacing tens of thousands of residents — Indigenous Avá-Guarani communities among them — and erased the Sete Quedas falls, whose loss is still mourned in the region. Itaipu thus embodies the defining trade-off of large hydropower: abundant, low-carbon, dispatchable electricity, obtained at costs that fall disproportionately on those who live nearest the water.</p>`,
      vocab: [["statecraft", "arte de governar, política de Estado"], ["sovereignty", "soberania"], ["jointly owned", "de propriedade conjunta"], ["prodigious", "prodigioso, enorme"], ["basalt", "basalto"], ["centerpiece", "peça central"], ["symmetrical", "simétrico"], ["political constraint", "restrição política"], ["showcase", "vitrine"], ["to absorb", "absorver, consumir"], ["to invert", "inverter (converter para corrente alternada)"], ["commissioning", "comissionamento, entrada em operação"], ["bulk transmission", "transmissão em grande escala"], ["contentious", "controverso"], ["to service a debt", "pagar (amortizar) uma dívida"], ["derisory", "irrisório"], ["inequitable", "iníquo, injusto"], ["financial annex", "anexo financeiro"], ["balance sheet", "balanço"], ["disproportionately", "de forma desproporcional"]],
      task: {
        pt: `<p>Escreva um ensaio curto, de 250 a 300 palavras, em inglês. Pergunta: Itaipu deve ser vista como um modelo de cooperação internacional ou como um exemplo de acordo desigual?</p><p>Use argumentos técnicos, econômicos e sociais do texto, considere ao menos um contra-argumento e conclua com uma posição clara. Use registro formal e evite tomar partido de governos específicos.</p>`,
        en: `<p>Write a short essay of 250 to 300 words in English. Question: should Itaipu be seen as a model of international cooperation or as an example of an unequal agreement?</p><p>Use technical, economic and social arguments from the text, address at least one counterargument and end with a clear position. Use a formal register and avoid taking sides with specific governments.</p>` },
      about: "on whether Itaipu is a model of international cooperation or an unequal agreement",
      ex: [
        [
          ["According to the first paragraph, the 1973 treaty ___.", ["turned a border dispute into a shared enterprise", "gave the plant to Brazil", "ended all disagreements"], "Transformou um conflito potencial em empresa conjunta.", "It turned a potential conflict into a jointly owned enterprise."],
          ["The author describes the construction as ___.", ["conventional but enormous", "revolutionary in every way", "small and simple"], "Convencional para a escala, embora prodigiosa.", "Conventional for its scale, if prodigious."],
          ["The HVDC system is called a \"technical showcase\" because ___.", ["it solved a political constraint in an impressive way", "it was built for tourists", "it produces electricity"], "Transformou uma restrição política em vitrine técnica.", "It turned a political constraint into a technical showcase."],
          ["Many Paraguayans considered the arrangement unfair because ___.", ["the compensation for their surplus energy was low", "they received no electricity", "Brazil owned the dam alone"], "Compensação considerada irrisória.", "Compensation many considered derisory."],
          ["Renegotiation became possible once ___.", ["the construction debt had been paid", "the reservoir was emptied", "new turbines were installed"], "Depois da quitação da dívida, por volta de 2023.", "After the construction debt was paid off around 2023."],
          ["The final sentence argues that the costs of large dams ___.", ["fall mostly on people living near them", "are equally shared", "are only financial"], "Recaem desproporcionalmente sobre quem vive perto.", "They fall disproportionately on those nearest."]
        ],
        { lines: [
            "Large dams are rarely only engineering works; they are [[1]] instruments of statecraft.",
            "It was conceived in the 1960s [[2]] a dispute over the area of the Guaíra falls.",
            "The engineering solutions were shaped as much by binationality [[3]] by hydrology.",
            "The construction was conventional for its scale, [[4]] prodigious.",
            "Paraguay absorbs only a minor part [[5]] its half.",
            "The tariff was structured to [[6]] that debt over fifty years.",
            "[[7]] should the plant's social balance sheet be overlooked.",
            "The costs fall disproportionately on those who live [[8]] the water."
          ],
          answers: { 1: "also", 2: "amid", 3: "as", 4: "if", 5: "of", 6: ["service", "repay", "pay"], 7: "Nor", 8: "nearest" },
          why: {
            1: ["Not only... also.", "Not only... also."],
            2: ["Amid — em meio a.", "Amid — in the middle of."],
            3: ["As much by X as by Y.", "As much by X as by Y."],
            4: ["If + adjetivo — ainda que.", "If + adjective — although."],
            5: ["A part of — uma parte de.", "A part of."],
            6: ["Service a debt — amortizar uma dívida.", "Service a debt — pay it off over time."],
            7: ["Nor com inversão — nem.", "Nor with inversion."],
            8: ["Nearest — mais perto de.", "Nearest — closest to."]
          } },
        { lines: [
            "Itaipu became the world's most [[1]] hydroelectric facility.",
            "The construction was [[2]] in scale.",
            "The plant has a [[3]] design, with half the units at each frequency.",
            "The financial terms have been highly [[4]].",
            "Paraguay considered the compensation [[5]].",
            "The costs fell [[6]] on local people."
          ],
          hint: { 1: "PRODUCE", 2: "PRODIGY", 3: "SYMMETRY", 4: "CONTEND", 5: "DERIDE", 6: "PROPORTION" },
          answers: { 1: "productive", 2: "prodigious", 3: "symmetrical", 4: "contentious", 5: "derisory", 6: "disproportionately" },
          why: {
            1: ["Adjetivo de produce — productive.", "Adjective from produce — productive."],
            2: ["Adjetivo de prodigy — prodigious.", "Adjective from prodigy — prodigious."],
            3: ["Adjetivo de symmetry — symmetrical.", "Adjective from symmetry — symmetrical."],
            4: ["Adjetivo de contend — contentious.", "Adjective from contend — contentious."],
            5: ["Adjetivo de deride — derisory.", "Adjective from deride — derisory."],
            6: ["Dis- + proportion + -ately — disproportionately.", "Dis- + proportion + -ately — disproportionately."]
          } },
        { lines: [
            ["Large dams are almost never just engineering works.", "RARELY", "Large dams are [[1]] works."],
            ["Binationality influenced the design as much as hydrology did.", "SHAPED", "The design was [[2]] binationality as by hydrology."],
            ["Paraguay uses only a small part of its half.", "ABSORBS", "Paraguay [[3]] part of its half."],
            ["The plant's social costs should not be ignored either.", "NOR", "[[4]] plant's social costs be ignored."],
            ["The costs mostly fall on those living closest to the water.", "DISPROPORTIONATELY", "The costs [[5]] those living closest to the water."]
          ],
          answers: {
            1: ["rarely only engineering", "rarely just engineering", "rarely merely engineering"],
            2: ["shaped as much by"],
            3: ["absorbs only a minor", "absorbs only a small"],
            4: ["Nor should the"],
            5: ["fall disproportionately on"]
          },
          why: {
            1: ["Rarely only — raramente apenas.", "Rarely only."],
            2: ["As much by X as by Y.", "As much by X as by Y."],
            3: ["Absorb — absorver, consumir.", "Absorb — consume."],
            4: ["Nor + auxiliar + sujeito (inversão).", "Nor + auxiliary + subject (inversion)."],
            5: ["Fall on — recair sobre.", "Fall on — be borne by."]
          } }
      ]
    }
  }
};
