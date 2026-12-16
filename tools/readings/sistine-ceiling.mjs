export default {
  set: "sistine-ceiling", area: "cultura", icon: "🖌️", order: 541, year: 1508,
  title: "Four Years Under the Vault",
  sub: { pt: "Michelangelo e o teto da Capela Sistina (1508–1512)", en: "Michelangelo and the Sistine Chapel ceiling (1508–1512)" },
  sum: { pt: "Em 1508, o papa Júlio II pediu a Michelangelo — que se considerava escultor, não pintor — que pintasse o teto da Capela Sistina. Em cerca de quatro anos, trabalhando em pé sobre andaimes, ele criou mais de trezentas figuras, com cenas do Gênesis, profetas e sibilas. O texto conta como a obra foi feita, desfaz alguns mitos e mostra o debate em torno da grande restauração de 1980–1994.", en: "In 1508, Pope Julius II asked Michelangelo — who saw himself as a sculptor, not a painter — to paint the ceiling of the Sistine Chapel. In about four years, working standing up on scaffolding, he created more than three hundred figures, with scenes from Genesis, prophets and sibyls. The text tells how the work was made, corrects some myths and describes the debate around the great restoration of 1980–1994." },
  tags: ["culture", "cultura", "art", "arte", "Renaissance", "Renascimento", "Michelangelo", "Sistine Chapel", "Capela Sistina", "fresco", "afresco", "Vatican", "Vaticano", "Julius II", "Júlio II", "restoration", "restauração", "sacred art", "arte sacra"],
  pro: "artist, art historian or art teacher",
  about: "about Michelangelo and the Sistine Chapel ceiling",
  vocabCheck: "Check my art vocabulary: tell me if any term would sound wrong or unusual to an English-speaking art historian, and suggest the standard term.",
  styleCheck: "Comment on register and style: point out phrases that sound unnatural, too informal or translated from Portuguese, and suggest how an art magazine would phrase them.",
  sources: [
    ["The Ceiling — Sistine Chapel (Vatican Museums)", "https://www.museivaticani.va/content/museivaticani/en/collezioni/musei/cappella-sistina/volta.html"],
    ["Sistine Chapel Ceiling (Smarthistory, via Lumen Learning)", "https://courses.lumenlearning.com/suny-arthistory2/chapter/sistine-chapel-ceiling/"],
    ["7 Things You May Not Know About the Sistine Chapel (HISTORY)", "https://www.history.com/articles/7-things-you-may-not-know-about-the-sistine-chapel"],
    ["The Sistine Chapel ceiling was unveiled 504 years ago (Artnet News)", "https://news.artnet.com/art-world/sistine-chapel-ceiling-unveiled-today-728765"],
  ],
  levels: {
    A2: {
      text: `
<h2>A sculptor who painted a ceiling</h2>
<p>Michelangelo was a great Italian artist of the Renaissance. He was famous for his sculptures, like the statue of David in Florence. He thought of himself as a sculptor, not a painter.</p>
<p>In 1508, Pope Julius II asked him to paint the ceiling of the Sistine Chapel, in the Vatican, in Rome. The ceiling was very high — about 20 meters above the floor — and very big. Before, it was painted blue with gold stars. Michelangelo didn't want the job, but the Pope insisted.</p>
<p>Michelangelo built a special wooden platform, called a scaffold, near the ceiling. Many people think he painted lying on his back, but in fact he painted standing up, with his head bent back. It was very tiring. He painted in fresco: he put colors on wet plaster, so they became part of the wall when it dried. He had to work fast, a small part every day.</p>
<p>The work took about four years. In 1512, the ceiling was finished. It shows stories from the Book of Genesis, like the creation of the world and the creation of Adam, and more than 300 figures. Today, millions of people visit the chapel every year. Many years later, from 1980 to 1994, experts cleaned the ceiling, and people saw its bright original colors again.</p>`,
      vocab: [["sculptor", "escultor"], ["sculpture", "escultura"], ["painter", "pintor"], ["ceiling", "teto"], ["Pope", "papa"], ["chapel", "capela"], ["to insist", "insistir"], ["platform", "plataforma"], ["scaffold", "andaime"], ["to lie on one's back", "deitar-se de costas"], ["tiring", "cansativo"], ["wet", "molhado, úmido"], ["plaster", "reboco, gesso"], ["creation", "criação"], ["expert", "especialista"]],
      task: {
        pt: `<p>Escreva de 3 a 5 frases em inglês sobre o texto. Responda: por que Michelangelo não queria pintar o teto? Como ele trabalhou? Você já visitou (ou gostaria de visitar) uma igreja, museu ou monumento famoso? Como foi (ou como imagina que seria)?</p><p>Use o passado simples e <i>had to</i>.</p>`,
        en: `<p>Write 3 to 5 sentences in English about the text. Answer: why didn't Michelangelo want to paint the ceiling? How did he work? Have you visited (or would you like to visit) a famous church, museum or monument? What was it like (or what do you imagine it would be like)?</p><p>Use the past simple and <i>had to</i>.</p>` },
      ex: [
        [
          ["Michelangelo thought of himself mainly as a ___.", ["sculptor", "painter", "architect"], "Escultor.", "Sculptor."],
          ["The work was requested by ___.", ["Pope Julius II", "the king of Italy", "the city of Florence"], "O papa Júlio II.", "Pope Julius II."],
          ["Before Michelangelo, the ceiling was ___.", ["blue with gold stars", "white", "covered in gold"], "Azul com estrelas douradas.", "Blue with gold stars."],
          ["In fact, Michelangelo painted ___.", ["standing up", "lying on his back", "sitting on the floor"], "Em pé.", "Standing up."],
          ["The ceiling shows stories from ___.", ["the Book of Genesis", "Roman history", "Greek myths"], "O livro do Gênesis.", "The Book of Genesis."]
        ],
        [
          ["The top surface inside a room is the ___.", ["ceiling", "floor", "wall"], "Ceiling — teto.", "Ceiling."],
          ["A small church or a room for prayer is a ___.", ["chapel", "studio", "platform"], "Chapel — capela.", "Chapel."],
          ["A wooden structure for working high up is a ___.", ["scaffold", "plaster", "sculpture"], "Scaffold — andaime.", "Scaffold."],
          ["Something that makes you tired is ___.", ["tiring", "wet", "famous"], "Tiring — cansativo.", "Tiring."],
          ["A person with special knowledge is an ___.", ["expert", "Pope", "artist"], "Expert — especialista.", "Expert."]
        ],
        { lines: [
            "Michelangelo was famous for his [[1]], not his paintings.",
            "The Pope asked him to paint the [[2]] of the Sistine Chapel.",
            "He worked on a [[3]], standing up.",
            "He painted on [[4]] plaster. The work took about four [[5]]. From 1980 to 1994, experts [[6]] the ceiling."
          ],
          bank: ["sculptures", "ceiling", "scaffold", "wet", "years", "cleaned", "songs", "dry", "painted"],
          answers: { 1: "sculptures", 2: "ceiling", 3: "scaffold", 4: "wet", 5: "years", 6: "cleaned" },
          why: {
            1: ["Sculptures — esculturas.", "Sculptures."],
            2: ["Ceiling — teto.", "Ceiling."],
            3: ["Scaffold — andaime.", "Scaffold."],
            4: ["Wet plaster — reboco úmido.", "Wet plaster."],
            5: ["Four years.", "Four years."],
            6: ["Cleaned — limparam.", "Cleaned."]
          } },
        { id: "had-to", title: "Obligation in the Past: had to / didn't have to",
          ipt: "Escolha a forma correta. Had to = precisou, teve de. Didn't have to = não precisou. Depois de had to, use o verbo na forma base.",
          ien: "Choose the correct form. Had to = was obliged to. Didn't have to = it wasn't necessary. After had to, use the base form of the verb.",
          lines: [
            "Michelangelo [[1]] work fast because the plaster dried quickly.",
            "He had to [[2]] his head back for hours.",
            "He [[3]] paint the walls — other artists had already painted them.",
            "Did he [[4]] build a scaffold? Yes, he did.",
            "The experts had to [[5]] very carefully."
          ],
          opts: { 1: ["had to", "has to", "must to"], 2: ["bend", "bent", "bending"], 3: ["didn't have to", "hadn't to", "didn't had to"], 4: ["have to", "had to", "has to"], 5: ["work", "worked", "working"] },
          answers: { 1: "had to", 2: "bend", 3: "didn't have to", 4: "have to", 5: "work" },
          why: {
            1: ["Passado: had to.", "Past: had to."],
            2: ["Had to + verbo base.", "Had to + base verb."],
            3: ["Negativa: didn't have to.", "Negative: didn't have to."],
            4: ["Pergunta: Did he have to...?", "Question: Did he have to...?"],
            5: ["Had to + verbo base.", "Had to + base verb."]
          } }
      ]
    },
    B1: {
      text: `
<h2>Michelangelo and the Sistine Chapel ceiling</h2>
<p>The Sistine Chapel, built in the Vatican in the late fifteenth century under Pope Sixtus IV, is the chapel where the cardinals meet to elect a new pope. Its walls had already been decorated by some of the best painters of the time, including Botticelli and Perugino, while its vaulted ceiling was painted as a simple blue sky with stars. Early in his pontificate, Pope Julius II decided that the ceiling needed a new decoration — partly because structural problems had damaged the old one.</p>
<p>In 1508 he gave the commission to Michelangelo Buonarroti, then in his early thirties. Michelangelo was reluctant. He considered himself a sculptor, had limited experience with fresco, and was already working on a monumental tomb for the Pope. Nevertheless, he accepted. He designed his own scaffolding, a bridge-like structure attached to the walls that allowed Mass to continue below, and began to paint.</p>
<p>Contrary to popular belief, Michelangelo did not paint lying down. He worked standing, with his head and arms raised for hours — a position he complained about in a humorous poem, which describes his beard pointing to the sky and paint dripping onto his face. Fresco is a demanding technique: pigments are applied to fresh, wet plaster, so the artist must finish each section before it dries. Assistants helped prepare plaster and colors, but the design and most of the painting were his own.</p>
<p>The ceiling was unveiled in 1512, around the Feast of All Saints. Its central panels show nine scenes from the Book of Genesis, from the separation of light and darkness to the drunkenness of Noah, including the famous <i>Creation of Adam</i>. Around them sit prophets and sibyls, together with hundreds of other figures. Over the centuries, candle smoke and earlier restorations darkened the surface. A major restoration between 1980 and 1994 removed layers of dirt and old glue, revealing surprisingly bright colors. Some critics argued that too much had been removed, but most experts now accept that the cleaning showed Michelangelo's work much as he had intended it.</p>`,
      vocab: [["cardinal", "cardeal"], ["to elect", "eleger"], ["vaulted", "abobadado"], ["pontificate", "pontificado"], ["structural", "estrutural"], ["commission", "encomenda"], ["reluctant", "relutante"], ["monumental", "monumental"], ["tomb", "túmulo"], ["scaffolding", "andaime"], ["Mass", "missa"], ["contrary to", "ao contrário de"], ["to drip", "pingar"], ["demanding", "exigente"], ["pigment", "pigmento"], ["to unveil", "revelar, inaugurar"], ["prophet", "profeta"], ["sibyl", "sibila"], ["layer", "camada"]],
      task: {
        pt: `<p>Escreva um parágrafo de 80 a 120 palavras em inglês. Explique, com as suas palavras, por que o afresco é uma técnica difícil e como Michelangelo trabalhou. Depois diga o que você acha da restauração: é melhor limpar uma obra antiga para recuperar as cores ou deixá-la como o tempo a deixou?</p><p>Dica: use <i>on the one hand, on the other hand, in my opinion</i>.</p>`,
        en: `<p>Write a paragraph of 80 to 120 words in English. Explain, in your own words, why fresco is a difficult technique and how Michelangelo worked. Then say what you think about the restoration: is it better to clean an old work to recover its colors, or leave it as time has left it?</p><p>Tip: use <i>on the one hand, on the other hand, in my opinion</i>.</p>` },
      ex: [
        [
          ["The Sistine Chapel is where cardinals ___.", ["elect a new pope", "crown kings", "hold markets"], "Elegem um novo papa.", "Elect a new pope."],
          ["Julius II wanted a new ceiling partly because ___.", ["structural problems had damaged the old one", "he disliked blue", "Botticelli asked him"], "Problemas estruturais danificaram o antigo.", "Structural damage."],
          ["Michelangelo's scaffolding allowed ___.", ["Mass to continue below", "visitors to climb up", "him to paint lying down"], "A missa continuar embaixo.", "Mass to continue below."],
          ["In his humorous poem, Michelangelo complained about ___.", ["his uncomfortable working position", "the Pope's payment", "the cold weather"], "A posição desconfortável.", "His uncomfortable position."],
          ["After the 1980–1994 restoration, most experts accept that ___.", ["the cleaning showed the work much as intended", "it destroyed the ceiling", "the colors were fake"], "Mostrou a obra como pretendida.", "It showed the work as intended."]
        ],
        { title: "Art Vocabulary in Context",
          lines: [
            "The chapel has a [[1]] ceiling.",
            "Julius II gave Michelangelo the [[2]] in 1508.",
            "Michelangelo was [[3]] to accept.",
            "In fresco, [[4]] are applied to wet plaster.",
            "The ceiling was [[5]] in 1512.",
            "The restoration removed [[6]] of dirt and old glue."
          ],
          bank: ["vaulted", "commission", "reluctant", "pigments", "unveiled", "layers", "flat", "salary", "hidden"],
          answers: { 1: "vaulted", 2: "commission", 3: "reluctant", 4: "pigments", 5: "unveiled", 6: "layers" },
          why: {
            1: ["Vaulted — abobadado.", "Vaulted."],
            2: ["Commission — encomenda.", "Commission."],
            3: ["Reluctant — relutante.", "Reluctant."],
            4: ["Pigments — pigmentos.", "Pigments."],
            5: ["Unveiled — inaugurado.", "Unveiled."],
            6: ["Layers — camadas.", "Layers."]
          } },
        { lines: [
            "The old ceiling had [[1]] problems.",
            "Michelangelo showed [[2]] at first.",
            "The tomb was a [[3]] project.",
            "Fresco is a very [[4]] technique.",
            "The poem is [[5]].",
            "The colors were [[6]] bright."
          ],
          hint: { 1: "STRUCTURE", 2: "RELUCTANT", 3: "MONUMENT", 4: "DEMAND", 5: "HUMOR", 6: "SURPRISE" },
          answers: { 1: "structural", 2: "reluctance", 3: "monumental", 4: "demanding", 5: "humorous", 6: "surprisingly" },
          why: {
            1: ["Adjetivo — structural.", "Adjective — structural."],
            2: ["Substantivo — reluctance.", "Noun — reluctance."],
            3: ["Adjetivo — monumental.", "Adjective — monumental."],
            4: ["Adjetivo -ing — demanding.", "-ing adjective — demanding."],
            5: ["Adjetivo — humorous.", "Adjective — humorous."],
            6: ["Advérbio — surprisingly.", "Adverb — surprisingly."]
          } },
        [
          ["Michelangelo's reluctance is surprising because ___.", ["the result became one of the most famous artworks ever", "he loved painting", "the Pope paid nothing"], "O resultado se tornou uma das obras mais famosas.", "The result became world-famous."],
          ["Fresco requires speed because ___.", ["the plaster dries quickly", "pigments are expensive", "the chapel closes early"], "O reboco seca rápido.", "The plaster dries quickly."],
          ["The myth of painting on his back may come from ___.", ["imagining the difficulty of painting a ceiling", "Michelangelo's own poem", "the Pope's letters"], "Imaginar a dificuldade de pintar um teto.", "Imagining the difficulty."],
          ["Critics of the restoration feared that ___.", ["too much original material had been removed", "the ceiling would fall", "the colors were too dark"], "Muito material original fosse removido.", "Too much had been removed."]
        ]
      ]
    },
    B2: {
      text: `
<h2>Under the vault: Michelangelo's Sistine ceiling</h2>
<p>When Pope Julius II summoned Michelangelo to paint the vault of the Sistine Chapel in 1508, he was commissioning a work in a space already charged with significance. Built under Julius's uncle, Sixtus IV, the chapel served as the principal site of papal liturgy and as the setting for conclaves; its walls bore frescoes of the lives of Moses and Christ by Botticelli, Perugino, Ghirlandaio and others. The ceiling, by contrast, was a modest field of gold stars on blue, and structural movements in the building had cracked it. Julius saw an opportunity to make a far grander statement.</p>
<p>Michelangelo accepted with evident reluctance. Celebrated chiefly as a sculptor — his marble <i>David</i> had been installed in Florence only a few years earlier — he regarded painting as a secondary art and resented being diverted from the pope's tomb, a project he would struggle with for decades. Nevertheless, he expanded the original scheme, which had called for the twelve apostles, into an immense programme of more than three hundred figures. Nine central panels narrate episodes from Genesis, from the separation of light and darkness to the drunkenness of Noah; they are framed by painted architecture populated by seated prophets and sibyls, nude youths known as <i>ignudi</i>, and the ancestors of Christ in the lunettes.</p>
<p>The technical demands were formidable. Fresco requires pigment to be applied to fresh lime plaster, which binds the colour chemically as it dries, so each day's work — a <i>giornata</i> — had to be completed before the plaster set. Michelangelo devised a scaffold anchored in the walls, leaving the chapel floor free for worship, and painted standing with his head tilted back for hours at a time; a sonnet he wrote to a friend ruefully describes his contorted posture and the paint dripping onto his face. The popular image of the artist lying on his back owes more to twentieth-century cinema than to the historical record. Assistants ground pigments and prepared surfaces, but the conception and most of the execution were his.</p>
<p>The ceiling was revealed in 1512, around All Saints' Day, to immediate acclaim. Centuries of candle smoke, grime and earlier restorers' glues and varnishes gradually dulled it, and by the late twentieth century a sombre palette had come to seem characteristic of Michelangelo. The cleaning carried out between 1980 and 1994 overturned that assumption, revealing luminous, at times startlingly vivid colour. The campaign provoked fierce debate: some critics alleged that restorers had stripped away final touches applied by the artist on dry plaster. Most specialists now accept that the restoration recovered something close to the original appearance, but the controversy remains a landmark in discussions of how — and how far — great works should be restored.</p>`,
      vocab: [["to summon", "convocar"], ["charged with significance", "carregado de significado"], ["liturgy", "liturgia"], ["conclave", "conclave"], ["to divert", "desviar"], ["scheme", "esquema, plano"], ["apostle", "apóstolo"], ["to narrate", "narrar"], ["ignudi", "ignudi (figuras nuas de jovens)"], ["lunette", "luneta"], ["formidable", "formidável, enorme"], ["lime plaster", "reboco de cal"], ["to bind", "fixar, ligar"], ["to set", "endurecer"], ["to anchor", "ancorar"], ["sonnet", "soneto"], ["ruefully", "pesarosamente, com ironia"], ["contorted", "contorcido"], ["acclaim", "aclamação"], ["grime", "sujeira"], ["varnish", "verniz"], ["to dull", "embaçar, opacar"]],
      task: {
        pt: `<p>Escreva de 150 a 200 palavras em inglês, em dois parágrafos.</p><ol><li>Explique como Michelangelo ampliou o projeto original e quais eram as dificuldades técnicas do afresco.</li><li>A restauração de 1980–1994 dividiu especialistas. Até onde uma restauração deve ir? Use o caso da Sistina e outro exemplo (uma obra de arte, um prédio histórico, uma igreja da sua cidade).</li></ol>`,
        en: `<p>Write 150 to 200 words in English, in two paragraphs.</p><ol><li>Explain how Michelangelo expanded the original project and what the technical difficulties of fresco were.</li><li>The 1980–1994 restoration divided experts. How far should a restoration go? Use the Sistine case and another example (a work of art, a historic building, a church in your city).</li></ol>` },
      ex: [
        [
          ["The chapel walls had frescoes of the lives of ___.", ["Moses and Christ", "the popes", "Roman emperors"], "Moisés e Cristo.", "Moses and Christ."],
          ["The original scheme called for ___.", ["the twelve apostles", "nine Genesis scenes", "the Last Judgment"], "Os doze apóstolos.", "The twelve apostles."],
          ["A giornata was ___.", ["one day's section of fresco", "a type of pigment", "a scaffold"], "A parte de afresco de um dia.", "One day's section."],
          ["The image of Michelangelo lying on his back comes mainly from ___.", ["twentieth-century cinema", "his sonnet", "Vatican records"], "Do cinema do século XX.", "20th-century cinema."],
          ["Critics of the restoration claimed that ___.", ["final touches on dry plaster had been removed", "new figures had been added", "the ceiling had been repainted"], "Retoques finais a seco foram removidos.", "Final dry touches were removed."]
        ],
        { lines: [
            "Julius II summoned Michelangelo to paint the vault [[1]] 1508.",
            "The space was already charged [[2]] significance.",
            "The ceiling, [[3]] contrast, was a modest field of stars.",
            "He resented being diverted [[4]] the pope's tomb.",
            "Each day's work had to be completed [[5]] the plaster set.",
            "The scaffold left the floor free [[6]] worship.",
            "The popular image owes more to cinema [[7]] to the historical record.",
            "The controversy remains a landmark in discussions of how — and how [[8]] — works should be restored."
          ],
          answers: { 1: "in", 2: "with", 3: "by", 4: "from", 5: "before", 6: "for", 7: "than", 8: "far" },
          why: {
            1: ["In + ano.", "In + year."],
            2: ["Charged with.", "Charged with."],
            3: ["By contrast.", "By contrast."],
            4: ["Divert from.", "Divert from."],
            5: ["Before — antes que.", "Before."],
            6: ["Free for.", "Free for."],
            7: ["More X than Y.", "More X than Y."],
            8: ["How far — até onde.", "How far."]
          } },
        { lines: [
            "Michelangelo accepted with evident [[1]].",
            "The technical demands were [[2]].",
            "His sonnet [[3]] describes his posture.",
            "His posture was [[4]].",
            "The ceiling was revealed to immediate [[5]].",
            "The cleaning revealed [[6]] vivid colour."
          ],
          hint: { 1: "RELUCTANT", 2: "FORMIDABLY", 3: "RUE", 4: "CONTORT", 5: "ACCLAIMED", 6: "STARTLE" },
          answers: { 1: "reluctance", 2: "formidable", 3: "ruefully", 4: "contorted", 5: "acclaim", 6: "startlingly" },
          why: {
            1: ["Substantivo — reluctance.", "Noun — reluctance."],
            2: ["Adjetivo — formidable.", "Adjective — formidable."],
            3: ["Advérbio — ruefully.", "Adverb — ruefully."],
            4: ["Particípio — contorted.", "Participle — contorted."],
            5: ["Substantivo — acclaim.", "Noun — acclaim."],
            6: ["Advérbio — startlingly.", "Adverb — startlingly."]
          } },
        { lines: [
            ["Pope Julius II called Michelangelo to Rome to paint the vault.", "SUMMONED", "Pope Julius II [[1]] paint the vault."],
            ["He disliked being taken away from the pope's tomb.", "RESENTED", "He [[2]] diverted from the pope's tomb."],
            ["Each day's section had to be finished before the plaster hardened.", "SET", "Each day's section had to be finished [[3]]."],
            ["The image of him lying down comes more from cinema than from history.", "OWES", "The image of him lying down [[4]] cinema than to history."],
            ["The cleaning proved that assumption wrong.", "OVERTURNED", "The cleaning [[5]]."]
          ],
          answers: {
            1: ["summoned Michelangelo to"],
            2: ["resented being"],
            3: ["before the plaster set"],
            4: ["owes more to"],
            5: ["overturned that assumption"]
          },
          why: {
            1: ["Summon someone to.", "Summon someone to."],
            2: ["Resent + -ing (passiva: being).", "Resent + being."],
            3: ["Before the plaster set.", "Before the plaster set."],
            4: ["Owe more to X than to Y.", "Owe more to X than to Y."],
            5: ["Overturn an assumption.", "Overturn an assumption."]
          } }
      ]
    },
    C1: {
      text: `
<h2>Painting theology: the Sistine ceiling between commission and genius</h2>
<p>The ceiling of the Sistine Chapel is so thoroughly identified with the idea of individual genius that it is easy to forget it was, first of all, a commission — shaped by a patron's ambitions, a building's liturgical function and the theological culture of the papal court. When Julius II engaged Michelangelo in 1508, the chapel was already the stage for the most solemn rites of the Church and the place where cardinals gathered to elect a pope. Its fifteenth-century wall cycles juxtaposed the lives of Moses and Christ, presenting the Old Law and the New as stages of a single providential history. A new vault decoration would have to complete, not merely embellish, that programme.</p>
<p>The initial plan, reportedly a set of twelve apostles against geometric ornament, was soon abandoned in favour of a scheme of extraordinary ambition. Nine histories from Genesis, arranged so that they run from the altar wall — the separation of light from darkness — to the drunkenness of Noah near the entrance, form the spine of the composition. They are flanked by seven prophets and five sibyls, pagan seers who, in a long-standing Christian tradition, were held to have foretold the coming of Christ; by the ancestors of Christ in the lunettes and spandrels; and by the enigmatic ignudi, whose idealized bodies betray Michelangelo's sculptural formation. Whether Michelangelo devised this programme himself, as he later implied, or worked from advice supplied by theologians at the court remains debated; most scholars assume some collaboration, while recognizing that the visual realization is unmistakably his.</p>
<p>The physical labour has given rise to enduring myths. Michelangelo did not paint supine; he worked upright on a self-designed scaffold bracketed into the walls, his head craned back — a strain he lampooned in a sonnet describing his beard turned heavenward and his face spattered "like a rich pavement". Buon fresco imposed its own discipline. Pigment had to be laid into wet lime plaster in daily patches, or giornate, whose seams remain visible on close inspection, and corrections required chiselling away and re-plastering. Michelangelo's handling evolved over the four years: the later scenes are larger in scale and bolder in conception, as he learned how figures read from the floor some twenty metres below.</p>
<p>Unveiled in 1512 for the Feast of All Saints, the ceiling was immediately recognized as a landmark. Its subsequent physical history, however, illustrates how perception depends on condition. Soot, salt efflorescence and successive layers of animal glue and varnish, some applied by well-meaning restorers, gradually produced the sombre tonality that generations came to regard as Michelangelo's. The cleaning of 1980–1994, supported by systematic photographic and scientific documentation, revealed a palette of acid greens, oranges and pinks that startled many viewers. Critics charged that the restorers had removed the artist's final secco glazes; defenders argued that the evidence showed few such additions and that the newly visible colour was consistent with Michelangelo's practice. The debate has largely subsided in the restorers' favour, but it leaves a lasting lesson: our sense of what a masterpiece looks like is always, in part, a function of its history after it left the artist's hands.</p>`,
      vocab: [["patron", "patrono, mecenas"], ["liturgical", "litúrgico"], ["solemn rite", "rito solene"], ["to juxtapose", "justapor"], ["providential", "providencial"], ["to embellish", "embelezar"], ["spine", "espinha dorsal, eixo"], ["to flank", "ladear"], ["seer", "vidente, profeta"], ["to foretell", "predizer"], ["spandrel", "pendente, tímpano"], ["enigmatic", "enigmático"], ["supine", "deitado de costas"], ["to bracket", "fixar com suportes"], ["to lampoon", "satirizar"], ["to spatter", "salpicar"], ["seam", "emenda"], ["to chisel", "cinzelar"], ["efflorescence", "eflorescência"], ["glaze", "velatura"], ["secco", "a seco (pintura sobre reboco seco)"], ["to subside", "diminuir, acalmar"]],
      task: {
        pt: `<p>Escreva um ensaio curto, de 250 a 300 palavras, em inglês. Pergunta: até que ponto uma grande obra de arte sacra é produto do \"gênio individual\" e até que ponto é produto de uma encomenda, de uma tradição teológica e de colaboradores? Use o teto da Sistina.</p><p>Considere ao menos um contra-argumento e conclua com uma posição clara. Use registro formal.</p>`,
        en: `<p>Write a short essay of 250 to 300 words in English. Question: to what extent is a great work of sacred art the product of "individual genius", and to what extent the product of a commission, a theological tradition and collaborators? Use the Sistine ceiling.</p><p>Address at least one counterargument and end with a clear position. Use a formal register.</p>` },
      about: "on whether great sacred art is the product of individual genius or of commission, tradition and collaboration",
      ex: [
        [
          ["The author reminds us that the ceiling was, first of all, ___.", ["a commission shaped by patron and function", "a personal project", "a private gift"], "Uma encomenda.", "A commission."],
          ["The wall cycles presented the Old Law and the New as ___.", ["stages of one providential history", "opposites", "unrelated stories"], "Etapas de uma só história providencial.", "Stages of one history."],
          ["The sibyls were included because, in Christian tradition, they ___.", ["were thought to have foretold Christ", "were saints", "were Michelangelo's models"], "Teriam predito Cristo.", "Were thought to have foretold Christ."],
          ["Regarding the theological programme, most scholars assume ___.", ["some collaboration with theologians", "Michelangelo invented it alone", "the Pope designed it"], "Alguma colaboração.", "Some collaboration."],
          ["The later scenes are larger because Michelangelo ___.", ["learned how figures read from far below", "ran out of time", "had more assistants"], "Aprendeu como as figuras eram vistas de baixo.", "Learned how figures read from below."],
          ["The final lesson concerns how ___.", ["our idea of a masterpiece depends on its later history", "restorers always err", "colors never change"], "Nossa ideia de obra-prima depende de sua história posterior.", "Perception depends on later history."]
        ],
        { lines: [
            "It is easy to forget it was, first [[1]] all, a commission.",
            "A new decoration would have to complete, not [[2]] embellish, that programme.",
            "The plan was abandoned in favour [[3]] a more ambitious scheme.",
            "The sibyls were held [[4]] have foretold the coming of Christ.",
            "[[5]] Michelangelo devised the programme himself remains debated.",
            "Corrections required chiselling away and re-plastering, [[6]] was slow work.",
            "The ceiling was unveiled in 1512 [[7]] the Feast of All Saints.",
            "Perception is always, in [[8]], a function of later history."
          ],
          answers: { 1: "of", 2: ["merely", "simply", "just"], 3: "of", 4: "to", 5: "Whether", 6: "which", 7: "for", 8: "part" },
          why: {
            1: ["First of all.", "First of all."],
            2: ["Not merely — não apenas.", "Not merely."],
            3: ["In favour of.", "In favour of."],
            4: ["Be held to have + particípio.", "Be held to have + participle."],
            5: ["Whether + oração como sujeito.", "Whether-clause as subject."],
            6: ["Which (relativa que retoma a oração).", "Which (sentential relative)."],
            7: ["For the Feast — para a festa.", "For the Feast."],
            8: ["In part — em parte.", "In part."]
          } },
        { lines: [
            "The wall cycles were [[1]] with each other.",
            "The scheme was of [[2]] ambition.",
            "The ignudi are [[3]].",
            "The visual realization is [[4]] his.",
            "He wrote a sonnet [[5]] his posture.",
            "The debate has largely [[6]]."
          ],
          hint: { 1: "JUXTAPOSE", 2: "ORDINARY", 3: "ENIGMA", 4: "MISTAKE", 5: "LAMPOON", 6: "SUBSIDE" },
          answers: { 1: "juxtaposed", 2: "extraordinary", 3: "enigmatic", 4: "unmistakably", 5: "lampooning", 6: "subsided" },
          why: {
            1: ["Particípio — juxtaposed.", "Participle — juxtaposed."],
            2: ["Extra- + ordinary.", "Extra- + ordinary."],
            3: ["Adjetivo — enigmatic.", "Adjective — enigmatic."],
            4: ["Un- + mistak + -ably.", "Un- + mistak + -ably."],
            5: ["-ing: lampooning.", "-ing: lampooning."],
            6: ["Particípio — subsided.", "Participle — subsided."]
          } },
        { lines: [
            ["The initial plan was dropped and a more ambitious scheme was adopted instead.", "FAVOUR", "The initial plan was abandoned [[1]] a more ambitious scheme."],
            ["People believed the sibyls had foretold the coming of Christ.", "HELD", "The sibyls [[2]] foretold the coming of Christ."],
            ["It is still debated whether Michelangelo devised the programme himself.", "WHETHER", "[[3]] the programme himself remains debated."],
            ["Michelangelo made fun of his posture in a sonnet.", "LAMPOONED", "Michelangelo [[4]] in a sonnet."],
            ["The debate has mostly calmed down, and the restorers have been proved right.", "SUBSIDED", "The debate has largely [[5]] favour."]
          ],
          answers: {
            1: ["in favour of", "in favor of"],
            2: ["were held to have"],
            3: ["Whether Michelangelo devised"],
            4: ["lampooned his posture"],
            5: ["subsided in the restorers'"]
          },
          why: {
            1: ["In favour of.", "In favour of."],
            2: ["Be held to have + particípio.", "Be held to have + participle."],
            3: ["Whether + oração.", "Whether + clause."],
            4: ["Lampoon — satirizar.", "Lampoon."],
            5: ["Subside in someone's favour.", "Subside in someone's favour."]
          } }
      ]
    }
  }
};
