export default {
  set: "great-fire-london", area: "historia", icon: "🔥", order: 501, year: 1666,
  title: "Four Days in September",
  sub: { pt: "O Grande Incêndio de Londres (1666) e a cidade que nasceu depois", en: "The Great Fire of London (1666) and the city that came after" },
  sum: { pt: "Na madrugada de 2 de setembro de 1666, um fogo começou na padaria de Thomas Farriner, perto de Pudding Lane. Em quatro dias, destruiu cerca de 13.200 casas, 87 igrejas paroquiais e a antiga Catedral de São Paulo, deixando perto de 100 mil pessoas sem casa. O texto conta como o incêndio se espalhou, por que foi tão difícil apagá-lo e como Londres foi reconstruída.", en: "In the early hours of September 2, 1666, a fire started in Thomas Farriner's bakery near Pudding Lane. In four days, it destroyed about 13,200 houses, 87 parish churches and the old St Paul's Cathedral, leaving around 100,000 people homeless. The text tells how the fire spread, why it was so hard to put out and how London was rebuilt." },
  tags: ["history", "história", "London", "Londres", "Great Fire", "Grande Incêndio", "1666", "Pepys", "Christopher Wren", "St Paul's", "urban planning", "urbanismo", "fire safety", "segurança contra incêndio"],
  pro: "historian or history teacher",
  about: "about the Great Fire of London",
  vocabCheck: "Check my history vocabulary: tell me if any term would sound wrong or unusual to an English-speaking historian, and suggest the standard term.",
  styleCheck: "Comment on register and style: point out phrases that sound unnatural, too informal or translated from Portuguese, and suggest how a history magazine would phrase them.",
  sources: [
    ["The Great Fire of London (London Museum)", "https://www.londonmuseum.org.uk/collections/london-stories/great-fire-of-london/"],
    ["The Great Fire of London (London Fire Brigade Museum)", "https://www.london-fire.gov.uk/museum/history-and-stories/the-great-fire-of-london"],
    ["This month in history: Great Fire of London (The Gazette)", "https://www.thegazette.co.uk/all-notices/content/103806"],
    ["The Great Fire of London (Royal Museums Greenwich)", "https://www.rmg.co.uk/stories/royal-history/great-fire-london"],
  ],
  levels: {
    A2: {
      text: `
<h2>A small fire in a bakery</h2>
<p>On Sunday, September 2, 1666, at about one o'clock in the morning, a fire started in a bakery in London. The baker, Thomas Farriner, made bread for the king. His family woke up and escaped through a window, but the fire was already big.</p>
<p>At that time, most houses in London were made of wood. The streets were very narrow, and the upper floors of houses almost touched the houses on the other side. The summer had been hot and dry, and a strong wind was blowing. Near the river, there were warehouses full of oil, rope and other things that burn easily. The fire spread very fast.</p>
<p>There was no fire department. People used buckets of water and long hooks to pull down houses. In the end, soldiers used gunpowder to blow up buildings and create empty spaces that the fire could not cross. After four days, the fire stopped.</p>
<p>The damage was enormous: about 13,200 houses, 87 churches and the old St Paul's Cathedral were destroyed, and around 100,000 people lost their homes. But only a few deaths were recorded. After the fire, London was rebuilt with brick and stone, and the architect Christopher Wren designed a new St Paul's Cathedral, which still stands today.</p>`,
      vocab: [["bakery", "padaria"], ["baker", "padeiro"], ["to escape", "escapar"], ["wood", "madeira"], ["narrow", "estreito"], ["upper floor", "andar de cima"], ["dry", "seco"], ["wind", "vento"], ["warehouse", "armazém"], ["to burn", "queimar"], ["to spread", "espalhar-se"], ["bucket", "balde"], ["gunpowder", "pólvora"], ["damage", "dano, estrago"], ["brick", "tijolo"]],
      task: {
        pt: `<p>Escreva de 3 a 5 frases em inglês sobre o texto. Responda: onde o fogo começou? Por que ele se espalhou tão rápido? Como as pessoas tentaram apagá-lo? Como são as casas e ruas da sua cidade? Seriam seguras num incêndio?</p><p>Use o passado simples e <i>there was / there were</i>.</p>`,
        en: `<p>Write 3 to 5 sentences in English about the text. Answer: where did the fire start? Why did it spread so fast? How did people try to stop it? What are the houses and streets like in your city? Would they be safe in a fire?</p><p>Use the past simple and <i>there was / there were</i>.</p>` },
      ex: [
        [
          ["The fire started in ___.", ["a bakery", "a church", "a ship"], "Numa padaria.", "In a bakery."],
          ["Most houses in London were made of ___.", ["wood", "stone", "glass"], "Madeira.", "Wood."],
          ["The fire spread fast partly because ___.", ["there was a strong wind", "it was raining", "the streets were wide"], "Ventava forte.", "There was a strong wind."],
          ["Soldiers used gunpowder to ___.", ["blow up buildings and create empty spaces", "start the fire", "make bread"], "Explodir prédios e criar espaços vazios.", "Blow up buildings to create gaps."],
          ["After the fire, London was rebuilt with ___.", ["brick and stone", "wood", "paper"], "Tijolo e pedra.", "Brick and stone."]
        ],
        [
          ["A shop where bread is made is a ___.", ["bakery", "warehouse", "church"], "Bakery — padaria.", "Bakery."],
          ["Not wide means ___.", ["narrow", "dry", "upper"], "Narrow — estreito.", "Narrow."],
          ["A big building for storing goods is a ___.", ["warehouse", "bucket", "brick"], "Warehouse — armazém.", "Warehouse."],
          ["A container for carrying water is a ___.", ["bucket", "hook", "wind"], "Bucket — balde.", "Bucket."],
          ["A black powder that explodes is ___.", ["gunpowder", "wood", "oil"], "Gunpowder — pólvora.", "Gunpowder."]
        ],
        { lines: [
            "In 1666, a fire started in a [[1]] near the river.",
            "Most houses were made of [[2]], and the streets were [[3]].",
            "A strong [[4]] helped the fire spread.",
            "Thousands of houses were [[5]]. Later, the city was rebuilt with [[6]] and stone."
          ],
          bank: ["bakery", "wood", "narrow", "wind", "destroyed", "brick", "school", "wide", "glass"],
          answers: { 1: "bakery", 2: "wood", 3: "narrow", 4: "wind", 5: "destroyed", 6: "brick" },
          why: {
            1: ["Bakery — padaria.", "Bakery."],
            2: ["Wood — madeira.", "Wood."],
            3: ["Narrow — estreitas.", "Narrow."],
            4: ["Wind — vento.", "Wind."],
            5: ["Destroyed — destruídas.", "Destroyed."],
            6: ["Brick — tijolo.", "Brick."]
          } },
        { id: "past-passive", title: "What Happened? The Past Passive",
          ipt: "Escolha a forma correta. Na voz passiva do passado, use was/were + particípio: was destroyed, were rebuilt. Was para singular, were para plural.",
          ien: "Choose the correct form. In the past passive, use was/were + past participle: was destroyed, were rebuilt. Was for singular, were for plural.",
          lines: [
            "The old cathedral [[1]] destroyed.",
            "Thousands of houses [[2]] destroyed.",
            "Some buildings were [[3]] up with gunpowder.",
            "The new cathedral was [[4]] by Christopher Wren.",
            "Only a few deaths [[5]] recorded."
          ],
          opts: { 1: ["was", "were", "is"], 2: ["were", "was", "are"], 3: ["blown", "blowed", "blew"], 4: ["designed", "design", "designing"], 5: ["were", "was", "did"] },
          answers: { 1: "was", 2: "were", 3: "blown", 4: "designed", 5: "were" },
          why: {
            1: ["Singular: the cathedral was.", "Singular: was."],
            2: ["Plural: houses were.", "Plural: were."],
            3: ["Particípio de blow: blown.", "Past participle of blow: blown."],
            4: ["Particípio: designed.", "Participle: designed."],
            5: ["Plural: deaths were.", "Plural: were."]
          } }
      ]
    },
    B1: {
      text: `
<h2>The Great Fire of London</h2>
<p>In the early hours of Sunday, September 2, 1666, a fire broke out in the bakery of Thomas Farriner, baker to King Charles II, near Pudding Lane in the City of London. Farriner believed he had put out his oven the night before, but by about one o'clock the house was in flames. His family escaped across the rooftops; a maid who stayed behind became one of the first victims.</p>
<p>Conditions could hardly have been worse. London was a crowded medieval city of timber houses, many of them covered in tar, with upper storeys that projected over the narrow lanes. A long, dry summer had left the wood dry, and a strong east wind pushed the flames westward. Warehouses near the Thames were packed with flammable goods such as oil, tallow, rope and brandy. The Lord Mayor, called to the scene early on, hesitated to order the demolition of houses to create firebreaks, reportedly saying that the fire was small enough to be put out easily.</p>
<p>There was no organized fire brigade. Londoners fought the fire with leather buckets, hand-operated water squirts and long fire hooks for pulling down buildings. The diarist Samuel Pepys, who watched the disaster from a boat on the river, described people throwing their belongings into the water and pigeons falling with burned wings. Only when the wind dropped and the authorities began blowing up houses with gunpowder did the fire finally come under control, on September 5 and 6.</p>
<p>The destruction was immense: about 13,200 houses, 87 parish churches, St Paul's Cathedral, the Royal Exchange and the Guildhall were lost, and around 100,000 people were left homeless. Remarkably, only a handful of deaths were officially recorded, although historians believe the real number was higher. Ambitious plans for a completely new city were drawn up, but London was largely rebuilt on its old street plan — this time with brick and stone, wider streets and stricter building regulations. Christopher Wren rebuilt St Paul's and dozens of churches, and a tall column, the Monument, still marks the place near where the fire began.</p>`,
      vocab: [["to break out", "irromper, começar"], ["oven", "forno"], ["in flames", "em chamas"], ["rooftop", "telhado"], ["maid", "criada"], ["victim", "vítima"], ["timber", "madeira (de construção)"], ["tar", "piche"], ["storey", "andar"], ["to project", "projetar-se, sobressair"], ["flammable", "inflamável"], ["tallow", "sebo"], ["to hesitate", "hesitar"], ["demolition", "demolição"], ["firebreak", "aceiro, barreira contra fogo"], ["fire brigade", "corpo de bombeiros"], ["diarist", "diarista (autor de diário)"], ["homeless", "desabrigado, sem-teto"], ["building regulations", "normas de construção"]],
      task: {
        pt: `<p>Escreva um parágrafo de 80 a 120 palavras em inglês. Explique, com as suas palavras, três fatores que fizeram o incêndio ser tão destrutivo. Depois diga que lição o Grande Incêndio deixa para as cidades de hoje (construção, planejamento, serviços de emergência).</p><p>Dica: use <i>because of, as a result, which meant that</i>.</p>`,
        en: `<p>Write a paragraph of 80 to 120 words in English. Explain, in your own words, three factors that made the fire so destructive. Then say what lesson the Great Fire offers to cities today (construction, planning, emergency services).</p><p>Tip: use <i>because of, as a result, which meant that</i>.</p>` },
      ex: [
        [
          ["Thomas Farriner was the baker of ___.", ["King Charles II", "the Lord Mayor", "Samuel Pepys"], "O rei Carlos II.", "King Charles II."],
          ["The east wind pushed the flames ___.", ["westward", "toward the sea", "north"], "Para o oeste.", "Westward."],
          ["The Lord Mayor ___.", ["hesitated to order demolitions", "ordered gunpowder at once", "was not told"], "Hesitou em ordenar demolições.", "Hesitated to order demolitions."],
          ["Samuel Pepys watched the fire from ___.", ["a boat on the river", "St Paul's", "the countryside"], "Um barco no rio.", "A boat on the river."],
          ["After the fire, London was rebuilt ___.", ["largely on its old street plan", "on a completely new plan", "in another place"], "Basicamente no traçado antigo.", "Largely on the old plan."]
        ],
        { title: "History Vocabulary in Context",
          lines: [
            "A fire broke [[1]] in a bakery near Pudding Lane.",
            "Most houses were made of [[2]].",
            "Warehouses were full of [[3]] goods.",
            "The Lord Mayor did not want to create [[4]] by pulling down houses.",
            "There was no organized fire [[5]].",
            "About 100,000 people were left [[6]]."
          ],
          bank: ["out", "timber", "flammable", "firebreaks", "brigade", "homeless", "up", "plastic", "frozen"],
          answers: { 1: "out", 2: "timber", 3: "flammable", 4: "firebreaks", 5: "brigade", 6: "homeless" },
          why: {
            1: ["Break out — irromper.", "Break out."],
            2: ["Timber — madeira.", "Timber."],
            3: ["Flammable — inflamáveis.", "Flammable."],
            4: ["Firebreaks — barreiras contra fogo.", "Firebreaks."],
            5: ["Fire brigade — bombeiros.", "Fire brigade."],
            6: ["Homeless — desabrigados.", "Homeless."]
          } },
        { lines: [
            "London was a [[1]] medieval city.",
            "The Lord Mayor ordered no [[2]] at first.",
            "Pepys wrote a famous [[3]] of the fire.",
            "The [[4]] was immense.",
            "Only a few deaths were [[5]] recorded.",
            "The new city had [[6]] building rules."
          ],
          hint: { 1: "CROWD", 2: "DEMOLISH", 3: "DESCRIBE", 4: "DESTROY", 5: "OFFICE", 6: "STRICT" },
          answers: { 1: "crowded", 2: "demolition", 3: "description", 4: "destruction", 5: "officially", 6: "stricter" },
          why: {
            1: ["Adjetivo -ed — crowded.", "-ed adjective — crowded."],
            2: ["Substantivo de demolish — demolition.", "Noun — demolition."],
            3: ["Substantivo de describe — description.", "Noun — description."],
            4: ["Substantivo de destroy — destruction.", "Noun — destruction."],
            5: ["Advérbio — officially.", "Adverb — officially."],
            6: ["Comparativo — stricter.", "Comparative — stricter."]
          } },
        [
          ["The Lord Mayor's hesitation was important because ___.", ["early firebreaks might have stopped the fire", "he started the fire", "he called the army too soon"], "Barreiras cedo poderiam ter parado o fogo.", "Early firebreaks might have helped."],
          ["The fire stopped mainly when ___.", ["the wind dropped and houses were blown up", "it rained heavily", "the river flooded"], "O vento diminuiu e casas foram explodidas.", "The wind dropped and houses were blown up."],
          ["Historians think the real death toll was higher because ___.", ["many poor people's deaths may not have been recorded", "Pepys said so", "the Monument lists more names"], "Mortes de pobres podem não ter sido registradas.", "Some deaths went unrecorded."],
          ["The rebuilding with brick and stone shows that the city ___.", ["learned from the disaster", "became poorer", "ignored the fire"], "Aprendeu com o desastre.", "Learned from the disaster."]
        ]
      ]
    },
    B2: {
      text: `
<h2>London burning: the Great Fire of 1666</h2>
<p>Shortly after midnight on Sunday, September 2, 1666, fire broke out in the bakehouse of Thomas Farriner, near Pudding Lane in the City of London. Farriner later insisted he had damped down his oven, but within hours the blaze had engulfed his premises and begun to leap from building to building. By the time it was finally brought under control four days later, roughly four-fifths of the walled City lay in ruins.</p>
<p>Several factors combined to turn a domestic accident into a catastrophe. Seventeenth-century London was densely packed with timber-framed houses, their jettied upper floors overhanging lanes so narrow that flames could cross them with ease. An unusually hot, dry summer had left the city tinder-dry, and a strong easterly wind drove the fire westward. Along the riverfront, warehouses stocked with tallow, oil, pitch and spirits fed the flames. Institutional failings compounded the danger. When the Lord Mayor, Sir Thomas Bloodworth, arrived at the scene, he declined to authorize the demolition of neighbouring houses — the standard method of creating firebreaks — reportedly dismissing the blaze as trivial. By the time demolition began in earnest, the fire was advancing faster than it could be cleared.</p>
<p>Firefighting technology was rudimentary: leather buckets, hand squirts, a few primitive engines and long iron hooks for tearing down timber. Contemporary diarists, notably Samuel Pepys and John Evelyn, left vivid accounts of the chaos — citizens loading belongings onto boats, the roar of the flames, the molten lead streaming from the roof of St Paul's. The turning point came only when the wind eased and the authorities, with royal backing, used gunpowder to blow up houses in the fire's path, opening gaps too wide for it to jump.</p>
<p>The toll on property was staggering: some 13,200 houses, 87 parish churches, St Paul's Cathedral, the Guildhall and the Royal Exchange were destroyed, and perhaps 100,000 people were made homeless. Officially, only a handful of deaths were recorded, though historians suspect many more went undocumented. Visionary plans for a rationally planned city, including one by Christopher Wren, were set aside in favour of rebuilding on the existing street pattern, largely because of disputes over property rights. Yet the reconstruction was far from a simple restoration. The Rebuilding Act of 1667 required brick or stone construction and regulated building heights; Wren's new St Paul's and his dozens of City churches transformed the skyline; and the disaster spurred the growth of fire insurance and organized firefighting in the decades that followed.</p>`,
      vocab: [["bakehouse", "padaria (forno)"], ["to damp down", "abafar, reduzir (fogo)"], ["blaze", "incêndio, labareda"], ["to engulf", "engolir, envolver"], ["premises", "instalações, imóvel"], ["timber-framed", "com estrutura de madeira"], ["jettied", "em balanço (andar saliente)"], ["to overhang", "projetar-se sobre"], ["tinder-dry", "seco como palha"], ["pitch", "piche"], ["spirits", "bebidas destiladas"], ["to compound", "agravar"], ["to dismiss", "descartar, menosprezar"], ["in earnest", "para valer"], ["rudimentary", "rudimentar"], ["molten", "derretido"], ["backing", "apoio"], ["toll", "custo, saldo (de perdas)"], ["staggering", "assombroso"], ["visionary", "visionário"], ["to spur", "estimular"]],
      task: {
        pt: `<p>Escreva de 150 a 200 palavras em inglês, em dois parágrafos.</p><ol><li>Explique como fatores físicos (construção, clima) e falhas institucionais se combinaram para causar o desastre.</li><li>Londres foi reconstruída no traçado antigo, e não segundo os planos visionários. Foi a decisão certa? Pense em direitos de propriedade, rapidez e custo.</li></ol>`,
        en: `<p>Write 150 to 200 words in English, in two paragraphs.</p><ol><li>Explain how physical factors (construction, weather) and institutional failures combined to cause the disaster.</li><li>London was rebuilt on its old street plan rather than according to visionary plans. Was this the right decision? Consider property rights, speed and cost.</li></ol>` },
      ex: [
        [
          ["By the end, the fire had destroyed roughly ___ of the walled City.", ["four-fifths", "one-tenth", "half"], "Quatro quintos.", "Four-fifths."],
          ["\"Jettied\" upper floors made the fire worse because they ___.", ["overhung narrow lanes", "were made of stone", "had no windows"], "Projetavam-se sobre as vielas.", "They overhung narrow lanes."],
          ["Bloodworth's mistake was ___.", ["refusing to authorize demolitions early", "starting the fire", "using gunpowder too soon"], "Não autorizar demolições cedo.", "Not authorizing demolitions early."],
          ["The turning point came when ___.", ["the wind eased and gunpowder opened wide gaps", "it rained", "engines arrived from Paris"], "O vento diminuiu e a pólvora abriu espaços.", "Wind eased; gunpowder opened gaps."],
          ["Visionary plans were set aside mainly because of ___.", ["disputes over property rights", "a lack of architects", "the king's opposition"], "Disputas sobre propriedade.", "Property disputes."]
        ],
        { lines: [
            "Fire broke out shortly [[1]] midnight.",
            "The blaze had begun to leap [[2]] building to building.",
            "It was finally brought [[3]] control four days later.",
            "Flames could cross the lanes [[4]] ease.",
            "Institutional failings compounded the danger [[5]] well.",
            "He reportedly dismissed the blaze [[6]] trivial.",
            "Plans were set aside in favour [[7]] rebuilding on the existing pattern.",
            "The reconstruction was far [[8]] a simple restoration."
          ],
          answers: { 1: "after", 2: "from", 3: "under", 4: "with", 5: "as", 6: "as", 7: "of", 8: "from" },
          why: {
            1: ["Shortly after midnight.", "Shortly after midnight."],
            2: ["From X to Y.", "From X to Y."],
            3: ["Bring under control.", "Bring under control."],
            4: ["With ease.", "With ease."],
            5: ["As well — também.", "As well — too."],
            6: ["Dismiss X as Y.", "Dismiss X as Y."],
            7: ["In favour of.", "In favour of."],
            8: ["Far from — longe de ser.", "Far from."]
          } },
        { lines: [
            "London was [[1]] packed with houses.",
            "Firefighting methods were [[2]].",
            "Diarists left [[3]] accounts.",
            "The toll on property was [[4]].",
            "Many deaths went [[5]].",
            "The disaster spurred the growth of fire [[6]]."
          ],
          hint: { 1: "DENSE", 2: "RUDIMENT", 3: "VIVIDNESS", 4: "STAGGER", 5: "DOCUMENT", 6: "INSURE" },
          answers: { 1: "densely", 2: "rudimentary", 3: "vivid", 4: "staggering", 5: "undocumented", 6: "insurance" },
          why: {
            1: ["Advérbio — densely.", "Adverb — densely."],
            2: ["Adjetivo — rudimentary.", "Adjective — rudimentary."],
            3: ["Adjetivo — vivid.", "Adjective — vivid."],
            4: ["Adjetivo -ing — staggering.", "-ing adjective — staggering."],
            5: ["Un- + documented.", "Un- + documented."],
            6: ["Substantivo — insurance.", "Noun — insurance."]
          } },
        { lines: [
            ["The fire was finally controlled four days later.", "BROUGHT", "The fire was finally [[1]] four days later."],
            ["Institutional failings made the danger worse.", "COMPOUNDED", "Institutional failings [[2]]."],
            ["He reportedly said the blaze was trivial.", "DISMISSED", "He reportedly [[3]] trivial."],
            ["Demolition only began seriously later.", "EARNEST", "Demolition only began [[4]] later."],
            ["The reconstruction was not at all a simple restoration.", "FAR", "The reconstruction was [[5]] simple restoration."]
          ],
          answers: {
            1: ["brought under control"],
            2: ["compounded the danger"],
            3: ["dismissed the blaze as"],
            4: ["in earnest"],
            5: ["far from a"]
          },
          why: {
            1: ["Bring under control.", "Bring under control."],
            2: ["Compound — agravar.", "Compound."],
            3: ["Dismiss X as Y.", "Dismiss X as Y."],
            4: ["In earnest.", "In earnest."],
            5: ["Far from a.", "Far from a."]
          } }
      ]
    },
    C1: {
      text: `
<h2>Fire and reconstruction: what London learned in 1666</h2>
<p>The Great Fire of London has long occupied a curious place in national memory: a catastrophe remembered less for its human cost than for its physical consequences, and less for what it destroyed than for what was built in its place. When the fire broke out in Thomas Farriner's bakehouse in the early hours of September 2, 1666, few could have foreseen its scale. Within four days it had consumed some 436 acres, including roughly 13,200 houses, 87 of the City's parish churches, the medieval St Paul's, the Guildhall and the Royal Exchange, leaving perhaps 100,000 people without shelter.</p>
<p>Explanations at the time ranged from divine judgment to foreign conspiracy; a French watchmaker was even executed after a confession that was almost certainly false. Modern accounts emphasize more prosaic causes. The City's housing stock was overwhelmingly timber, much of it jettied and coated in pitch, crammed along lanes that offered no natural breaks. A protracted drought and a persistent easterly gale created ideal conditions for spread. Equally significant were failures of coordination. The customary technique of pulling down buildings to create firebreaks depended on prompt decisions by civic authorities wary of compensation claims, and the initial reluctance of the Lord Mayor to authorize demolition allowed the fire to outrun the measures eventually taken. Only when the wind subsided and gunpowder was used systematically, with the active involvement of the king and his brother, was the conflagration contained.</p>
<p>The aftermath reveals as much about early modern governance as the fire itself. Within days, Christopher Wren, John Evelyn and Robert Hooke submitted plans for a rationally ordered city of broad avenues and piazzas. None was adopted. The tangle of property rights, the urgency of restoring commerce and the sheer cost of compulsory purchase made a wholesale redesign impractical, and the City re-emerged largely along its medieval footprint. Yet the Rebuilding Act of 1667 imposed changes of lasting consequence: it mandated brick or stone construction, classified houses by street width with corresponding limits on height, and established a Fire Court to adjudicate disputes between landlords and tenants swiftly, a remarkable innovation in itself. Wren's new cathedral and fifty-one City churches gave London a new skyline, and the Monument, completed in the following decade, commemorated the disaster near its point of origin.</p>
<p>The fire also accelerated institutional responses to risk. In its wake, entrepreneurs such as Nicholas Barbon founded some of the first fire insurance offices, which in turn organized private fire brigades to protect insured properties. The lesson historians draw is therefore double-edged. The Great Fire exposed the vulnerability of a crowded, unregulated city and the dangers of hesitant leadership; but it also demonstrated how a disaster can catalyse regulatory and financial innovation — provided that reform is pragmatic enough to accommodate the interests it must overcome.</p>`,
      vocab: [["curious", "curioso, peculiar"], ["to foresee", "prever"], ["acre", "acre"], ["shelter", "abrigo"], ["divine judgment", "juízo divino"], ["conspiracy", "conspiração"], ["prosaic", "prosaico"], ["to cram", "amontoar"], ["protracted", "prolongado"], ["gale", "ventania"], ["wary of", "cauteloso com"], ["to outrun", "ultrapassar, correr mais que"], ["to subside", "diminuir, acalmar"], ["conflagration", "conflagração, grande incêndio"], ["piazza", "praça"], ["compulsory purchase", "desapropriação"], ["wholesale", "total, em larga escala"], ["footprint", "traçado, área ocupada"], ["to mandate", "exigir por lei"], ["to adjudicate", "julgar, arbitrar"], ["double-edged", "de dois gumes"], ["to catalyse", "catalisar"]],
      task: {
        pt: `<p>Escreva um ensaio curto, de 250 a 300 palavras, em inglês. Pergunta: desastres são oportunidades para grandes reformas ou exigem soluções pragmáticas? Use o Grande Incêndio (planos visionários rejeitados, Rebuilding Act, Fire Court, seguros) e um exemplo de outra época ou lugar.</p><p>Considere ao menos um contra-argumento e conclua com uma posição clara. Use registro formal.</p>`,
        en: `<p>Write a short essay of 250 to 300 words in English. Question: are disasters opportunities for sweeping reform, or do they demand pragmatic solutions? Use the Great Fire (rejected visionary plans, the Rebuilding Act, the Fire Court, insurance) and an example from another time or place.</p><p>Address at least one counterargument and end with a clear position. Use a formal register.</p>` },
      about: "on whether disasters call for sweeping reform or pragmatic solutions",
      ex: [
        [
          ["The author says the fire is remembered mainly for ___.", ["its physical consequences and what was built after", "its death toll", "the French watchmaker"], "Suas consequências físicas e o que veio depois.", "Its physical consequences."],
          ["The French watchmaker's confession was ___.", ["almost certainly false", "proven true", "never recorded"], "Quase certamente falsa.", "Almost certainly false."],
          ["Civic authorities were slow partly because they were ___.", ["wary of compensation claims", "away from London", "busy with the plague"], "Cautelosos com pedidos de indenização.", "Wary of compensation claims."],
          ["The visionary plans were rejected mainly because of ___.", ["property rights, urgency and cost", "the king's taste", "religious objections"], "Propriedade, urgência e custo.", "Property, urgency and cost."],
          ["The Fire Court's role was to ___.", ["settle disputes between landlords and tenants quickly", "punish arsonists", "design churches"], "Resolver disputas entre proprietários e inquilinos.", "Settle landlord–tenant disputes."],
          ["The author calls the lesson \"double-edged\" because the fire ___.", ["exposed weaknesses but also spurred innovation", "had no consequences", "was both natural and planned"], "Expôs fraquezas e estimulou inovação.", "Exposed weaknesses and spurred innovation."]
        ],
        { lines: [
            "It is remembered less for its human cost [[1]] for its physical consequences.",
            "Few could [[2]] foreseen its scale.",
            "Explanations ranged [[3]] divine judgment to foreign conspiracy.",
            "The housing stock was overwhelmingly timber, much [[4]] it jettied.",
            "Authorities were wary [[5]] compensation claims.",
            "Only when the wind subsided [[6]] the conflagration contained.",
            "The cost of compulsory purchase made [[7]] wholesale redesign impractical.",
            "Reform must be pragmatic enough [[8]] accommodate the interests it must overcome."
          ],
          answers: { 1: "than", 2: "have", 3: "from", 4: "of", 5: "of", 6: "was", 7: "a", 8: "to" },
          why: {
            1: ["Less X than Y.", "Less X than Y."],
            2: ["Could have + particípio.", "Could have + participle."],
            3: ["Range from X to Y.", "Range from X to Y."],
            4: ["Much of it — grande parte dela.", "Much of it."],
            5: ["Wary of.", "Wary of."],
            6: ["Inversão após Only when: was.", "Inversion after Only when."],
            7: ["Artigo: a wholesale redesign.", "Article: a wholesale redesign."],
            8: ["Enough to.", "Enough to."]
          } },
        { lines: [
            "Modern accounts emphasize more [[1]] causes.",
            "A [[2]] drought dried the city.",
            "The [[3]] of the Lord Mayor allowed the fire to spread.",
            "Plans were [[4]] because of property rights.",
            "The Act [[5]] brick or stone construction.",
            "Disasters can [[6]] regulatory innovation."
          ],
          hint: { 1: "PROSE", 2: "PROTRACT", 3: "RELUCTANT", 4: "PRACTICAL", 5: "MANDATE", 6: "CATALYST" },
          answers: { 1: "prosaic", 2: "protracted", 3: "reluctance", 4: "impractical", 5: "mandated", 6: ["catalyse", "catalyze"] },
          why: {
            1: ["Adjetivo de prose — prosaic.", "Adjective from prose — prosaic."],
            2: ["Particípio — protracted.", "Participle — protracted."],
            3: ["Substantivo — reluctance.", "Noun — reluctance."],
            4: ["Im- + practical.", "Im- + practical."],
            5: ["Verbo no passado — mandated.", "Past verb — mandated."],
            6: ["Verbo de catalyst — catalyse.", "Verb from catalyst — catalyse."]
          } },
        { lines: [
            ["The fire is remembered more for its physical consequences than for its human cost.", "LESS", "The fire is remembered [[1]] cost than for its physical consequences."],
            ["The conflagration was contained only after the wind subsided.", "WHEN", "Only [[2]] subsided was the conflagration contained."],
            ["The cost made a complete redesign impossible in practice.", "IMPRACTICAL", "The cost [[3]] redesign impractical."],
            ["The Fire Court resolved disputes between landlords and tenants quickly.", "ADJUDICATE", "The Fire Court was established [[4]] swiftly."],
            ["Reform must be pragmatic enough to accommodate opposing interests.", "ENOUGH", "Reform must be [[5]] opposing interests."]
          ],
          answers: {
            1: ["less for its human"],
            2: ["when the wind"],
            3: ["made a wholesale", "made a complete"],
            4: ["to adjudicate disputes"],
            5: ["pragmatic enough to accommodate"]
          },
          why: {
            1: ["Less for X than for Y.", "Less for X than for Y."],
            2: ["Only when + oração + inversão.", "Only when + clause + inversion."],
            3: ["Make X impractical.", "Make X impractical."],
            4: ["Infinitivo de finalidade: to adjudicate.", "Purpose infinitive."],
            5: ["Adjetivo + enough to.", "Adjective + enough to."]
          } }
      ]
    }
  }
};
