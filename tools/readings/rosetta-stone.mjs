export default {
  set: "rosetta-stone", area: "historia", icon: "🪨", order: 491, year: 1799,
  title: "One Decree, Three Scripts",
  sub: { pt: "A Pedra de Roseta (1799) e a decifração dos hieróglifos (1822)", en: "The Rosetta Stone (1799) and the decipherment of hieroglyphs (1822)" },
  sum: { pt: "Em 1799, soldados franceses encontraram no Egito um bloco de pedra com o mesmo texto escrito em três sistemas: hieróglifos, demótico e grego antigo. Como os estudiosos sabiam ler grego, a pedra virou a chave para entender uma escrita esquecida havia quase 1.500 anos. Em 1822, Jean-François Champollion mostrou como os hieróglifos funcionavam.", en: "In 1799, French soldiers found in Egypt a block of stone with the same text written in three scripts: hieroglyphs, Demotic and ancient Greek. Because scholars could read Greek, the stone became the key to a writing system forgotten for nearly 1,500 years. In 1822, Jean-François Champollion showed how hieroglyphs worked." },
  tags: ["history", "história", "Egypt", "Egito", "Rosetta Stone", "Pedra de Roseta", "hieroglyphs", "hieróglifos", "Champollion", "decipherment", "decifração", "archaeology", "arqueologia", "writing", "escrita", "British Museum"],
  pro: "historian or history teacher",
  about: "about the Rosetta Stone and the decipherment of hieroglyphs",
  vocabCheck: "Check my history vocabulary: tell me if any term would sound wrong or unusual to an English-speaking historian, and suggest the standard term.",
  styleCheck: "Comment on register and style: point out phrases that sound unnatural, too informal or translated from Portuguese, and suggest how a history magazine would phrase them.",
  sources: [
    ["Everything you ever wanted to know about the Rosetta Stone (British Museum Blog)", "https://www.britishmuseum.org/blog/everything-you-ever-wanted-know-about-rosetta-stone"],
    ["The Rosetta Stone (British Museum, Google Arts & Culture)", "https://artsandculture.google.com/story/OQVRt6m8dEG4rw"],
    ["The Original Rock Star (History Today)", "https://www.historytoday.com/print/pdf/node/56502/debug"],
  ],
  levels: {
    A2: {
      text: `
<h2>A stone that speaks three languages</h2>
<p>For more than a thousand years, nobody could read Egyptian hieroglyphs — the little pictures on temples, tombs and statues. People saw birds, eyes, snakes and hands, but they didn't know what the texts said.</p>
<p>In July 1799, French soldiers were working on an old fort near the town of Rashid, which Europeans called Rosetta, in Egypt. They found a big, dark stone with writing on it. The stone had three parts. The top part was in hieroglyphs. The middle part was in another Egyptian writing, called Demotic. The bottom part was in ancient Greek.</p>
<p>Scholars could read ancient Greek. The Greek text said that the same message was written in all three scripts. It was a decree from 196 BC about a king, Ptolemy V. So now people had the same text in a language they knew and in a language they didn't know — a perfect key!</p>
<p>Many scholars worked on the stone. In 1822, a young Frenchman, Jean-François Champollion, finally understood how hieroglyphs worked: some pictures represent sounds, and others represent ideas. Today, the Rosetta Stone is in the British Museum in London, and it is one of the most visited objects there.</p>`,
      vocab: [["hieroglyphs", "hieróglifos"], ["temple", "templo"], ["tomb", "túmulo"], ["statue", "estátua"], ["snake", "cobra"], ["soldier", "soldado"], ["fort", "forte (fortaleza)"], ["writing", "escrita"], ["ancient", "antigo"], ["scholar", "estudioso"], ["script", "sistema de escrita"], ["decree", "decreto"], ["key", "chave"], ["to represent", "representar"], ["museum", "museu"]],
      task: {
        pt: `<p>Escreva de 3 a 5 frases em inglês sobre o texto. Responda: onde e quando a pedra foi encontrada? Por que ela foi tão importante? Se você pudesse ler uma língua antiga ou desconhecida, qual escolheria? Por quê?</p><p>Use o passado simples e <i>could / couldn't</i>.</p>`,
        en: `<p>Write 3 to 5 sentences in English about the text. Answer: where and when was the stone found? Why was it so important? If you could read an ancient or unknown language, which would you choose? Why?</p><p>Use the past simple and <i>could / couldn't</i>.</p>` },
      ex: [
        [
          ["The stone was found by ___.", ["French soldiers", "British scholars", "Egyptian kings"], "Soldados franceses.", "French soldiers."],
          ["The bottom part of the stone was in ___.", ["ancient Greek", "hieroglyphs", "Latin"], "Grego antigo.", "Ancient Greek."],
          ["The stone was useful because ___.", ["it had the same text in three scripts", "it was very heavy", "it was made of gold"], "Tinha o mesmo texto em três escritas.", "Same text in three scripts."],
          ["Champollion understood hieroglyphs in ___.", ["1822", "1799", "196 BC"], "1822.", "1822."],
          ["Today, the stone is in ___.", ["the British Museum", "a fort in Egypt", "a museum in Paris"], "No Museu Britânico.", "The British Museum."]
        ],
        [
          ["A building for religion is a ___.", ["temple", "fort", "statue"], "Temple — templo.", "Temple."],
          ["A place where a dead person is buried is a ___.", ["tomb", "museum", "key"], "Tomb — túmulo.", "Tomb."],
          ["A person in the army is a ___.", ["soldier", "scholar", "king"], "Soldier — soldado.", "Soldier."],
          ["An official order from a king is a ___.", ["decree", "snake", "script"], "Decree — decreto.", "Decree."],
          ["A system of writing is a ___.", ["script", "stone", "picture"], "Script — escrita.", "Script."]
        ],
        { lines: [
            "For a long time, nobody could read Egyptian [[1]].",
            "In 1799, French [[2]] found a stone with three scripts.",
            "Scholars could read the ancient [[3]] text.",
            "It said the same [[4]] was in all three scripts. In 1822, [[5]] understood how hieroglyphs worked. Today, the stone is in a [[6]] in London."
          ],
          bank: ["hieroglyphs", "soldiers", "Greek", "message", "Champollion", "museum", "Latin", "farmers", "restaurant"],
          answers: { 1: "hieroglyphs", 2: "soldiers", 3: "Greek", 4: "message", 5: "Champollion", 6: "museum" },
          why: {
            1: ["Hieroglyphs — hieróglifos.", "Hieroglyphs."],
            2: ["Soldiers — soldados.", "Soldiers."],
            3: ["Ancient Greek.", "Ancient Greek."],
            4: ["Message — mensagem.", "Message."],
            5: ["Champollion.", "Champollion."],
            6: ["Museum — museu.", "Museum."]
          } },
        { id: "could-couldnt", title: "Ability in the Past: could / couldn't",
          ipt: "Escolha a forma correta. Could = conseguia/podia; couldn't = não conseguia. Depois de could, o verbo fica na forma base.",
          ien: "Choose the correct form. Could = was able to; couldn't = wasn't able to. After could, use the base form of the verb.",
          lines: [
            "For centuries, nobody [[1]] read hieroglyphs.",
            "Scholars [[2]] read ancient Greek.",
            "With the stone, they could [[3]] the texts.",
            "Before 1822, people couldn't [[4]] the system.",
            "After Champollion, scholars [[5]] read many Egyptian texts."
          ],
          opts: { 1: ["could", "can", "couldn't to"], 2: ["could", "could to", "coulded"], 3: ["compare", "compared", "comparing"], 4: ["understand", "understood", "understanding"], 5: ["could", "can't", "couldn't"] },
          answers: { 1: "could", 2: "could", 3: "compare", 4: "understand", 5: "could" },
          why: {
            1: ["Nobody + could (sentido negativo).", "Nobody + could (negative meaning)."],
            2: ["Could + verbo base.", "Could + base verb."],
            3: ["Could + verbo base: compare.", "Could + base verb."],
            4: ["Couldn't + verbo base.", "Couldn't + base verb."],
            5: ["Could: passaram a conseguir.", "Could: were able to."]
          } }
      ]
    },
    B1: {
      text: `
<h2>The Rosetta Stone and the race to read hieroglyphs</h2>
<p>By the fourth century AD, the knowledge of how to read Egyptian hieroglyphs had disappeared. For more than a thousand years afterwards, European scholars admired the elegant signs on obelisks and temple walls, but most believed they were mystical symbols rather than a real writing system that recorded a spoken language.</p>
<p>In 1798, a French army led by Napoleon Bonaparte arrived in Egypt, accompanied by more than a hundred scientists and scholars. In July 1799, while soldiers were rebuilding a fort near the town of Rashid, known to Europeans as Rosetta, an officer named Pierre-François Bouchard noticed a large slab of dark granodiorite covered with writing. It contained three inscriptions: one in hieroglyphs, one in Demotic, a cursive script used for everyday documents, and one in ancient Greek. The Greek text explained that it was a decree issued by priests in 196 BC in honor of the young king Ptolemy V, and that the same text had been inscribed in all three scripts.</p>
<p>When the French were defeated in Egypt, the stone was handed over to the British under the terms of the surrender in 1801, and in 1802 it went on display at the British Museum. Copies, however, had already been made and were circulating among scholars across Europe. The English physicist Thomas Young made important progress, identifying some sound values inside cartouches — the oval rings that surround royal names.</p>
<p>The decisive breakthrough came from Jean-François Champollion, a brilliant French linguist who also knew Coptic, the late form of the Egyptian language. In 1822 he announced that hieroglyphs were a mixed system: some signs represented sounds, while others represented whole words or ideas. His discovery opened up thousands of years of Egyptian history, which could finally be read in the Egyptians' own words.</p>`,
      vocab: [["obelisk", "obelisco"], ["mystical", "místico"], ["accompanied by", "acompanhado de"], ["officer", "oficial"], ["slab", "laje, bloco"], ["granodiorite", "granodiorito"], ["inscription", "inscrição"], ["cursive", "cursivo"], ["to issue", "emitir, publicar"], ["priest", "sacerdote"], ["to inscribe", "inscrever, gravar"], ["surrender", "rendição"], ["to circulate", "circular"], ["physicist", "físico"], ["cartouche", "cartucho"], ["breakthrough", "avanço decisivo"], ["linguist", "linguista"]],
      task: {
        pt: `<p>Escreva um parágrafo de 80 a 120 palavras em inglês. Explique, com as suas palavras, por que a Pedra de Roseta foi a \"chave\" para os hieróglifos e qual foi a descoberta de Champollion. Depois diga por que conhecer línguas antigas ou estrangeiras ajuda a resolver problemas (como o copta ajudou Champollion).</p><p>Dica: use a voz passiva (\"the stone was found\", \"the text was inscribed\").</p>`,
        en: `<p>Write a paragraph of 80 to 120 words in English. Explain, in your own words, why the Rosetta Stone was the "key" to hieroglyphs and what Champollion discovered. Then say why knowing ancient or foreign languages helps solve problems (as Coptic helped Champollion).</p><p>Tip: use the passive voice ("the stone was found", "the text was inscribed").</p>` },
      ex: [
        [
          ["For centuries, most Europeans thought hieroglyphs were ___.", ["mystical symbols", "a simple alphabet", "Greek letters"], "Símbolos místicos.", "Mystical symbols."],
          ["The stone was noticed by ___.", ["an officer named Bouchard", "Champollion", "Napoleon himself"], "Um oficial chamado Bouchard.", "An officer named Bouchard."],
          ["Demotic was ___.", ["a cursive script for everyday documents", "a kind of Greek", "a religious ceremony"], "Escrita cursiva cotidiana.", "A cursive everyday script."],
          ["Thomas Young identified sound values inside ___.", ["cartouches", "obelisks", "Greek words"], "Cartuchos.", "Cartouches."],
          ["Champollion was helped by his knowledge of ___.", ["Coptic", "Latin", "Chinese"], "Copta.", "Coptic."]
        ],
        { title: "History Vocabulary in Context",
          lines: [
            "The stone is a large [[1]] of dark rock.",
            "It contains three [[2]].",
            "The decree was [[3]] by priests in 196 BC.",
            "The stone was handed over under the terms of the [[4]].",
            "Royal names were surrounded by [[5]].",
            "Champollion's [[6]] came in 1822."
          ],
          bank: ["slab", "inscriptions", "issued", "surrender", "cartouches", "breakthrough", "window", "melodies", "painted"],
          answers: { 1: "slab", 2: "inscriptions", 3: "issued", 4: "surrender", 5: "cartouches", 6: "breakthrough" },
          why: {
            1: ["Slab — bloco.", "Slab."],
            2: ["Inscriptions — inscrições.", "Inscriptions."],
            3: ["Issued — emitido.", "Issued."],
            4: ["Surrender — rendição.", "Surrender."],
            5: ["Cartouches — cartuchos.", "Cartouches."],
            6: ["Breakthrough — avanço decisivo.", "Breakthrough."]
          } },
        { lines: [
            "Hieroglyphs looked very [[1]].",
            "Champollion was a [[2]] linguist.",
            "The [[3]] of the stone happened in 1799.",
            "The stone went on [[4]] in 1802.",
            "Young made important [[5]].",
            "Champollion's work made Egyptian history [[6]]."
          ],
          hint: { 1: "ELEGANCE", 2: "BRILLIANCE", 3: "DISCOVER", 4: "DISPLAYED", 5: "PROGRESSIVE", 6: "READ" },
          answers: { 1: "elegant", 2: "brilliant", 3: "discovery", 4: "display", 5: "progress", 6: "readable" },
          why: {
            1: ["Adjetivo — elegant.", "Adjective — elegant."],
            2: ["Adjetivo — brilliant.", "Adjective — brilliant."],
            3: ["Substantivo — discovery.", "Noun — discovery."],
            4: ["On display — em exposição.", "On display."],
            5: ["Substantivo — progress.", "Noun — progress."],
            6: ["Read + -able — readable.", "Read + -able — readable."]
          } },
        [
          ["The Greek text was crucial because ___.", ["scholars could already read Greek", "it was the longest", "it was in hieroglyphs"], "Os estudiosos já liam grego.", "Scholars could read Greek."],
          ["Copies circulating in Europe meant that ___.", ["scholars could study the text without the stone", "the stone was lost", "only the British studied it"], "Podiam estudar sem a pedra.", "Scholars could study without the stone."],
          ["Coptic helped Champollion because it was ___.", ["a late form of the Egyptian language", "the same as Greek", "a secret code"], "Forma tardia do egípcio.", "A late form of Egyptian."],
          ["Champollion's main insight was that hieroglyphs ___.", ["mixed sound signs and idea signs", "were only pictures of ideas", "were an alphabet like Greek"], "Misturavam sons e ideias.", "Mixed sound and idea signs."]
        ]
      ]
    },
    B2: {
      text: `
<h2>Cracking the code: the Rosetta Stone and the decipherment of hieroglyphs</h2>
<p>By the late fourth century AD, the last people able to read hieroglyphic inscriptions had died, and with them the key to some three thousand years of Egyptian writing. In the centuries that followed, European scholars produced elaborate interpretations of the signs, most of them built on the assumption — inherited from late antique writers — that hieroglyphs were symbolic emblems conveying philosophical ideas rather than a script recording a spoken language. The assumption proved a dead end.</p>
<p>The object that broke the impasse was found almost by accident. In July 1799, during Napoleon's expedition to Egypt, French soldiers strengthening a fort near Rashid (Rosetta) in the Nile Delta uncovered a broken slab of granodiorite bearing three bands of text. The Greek section, which scholars could read immediately, identified the inscription as a decree issued at Memphis in 196 BC by a council of priests honouring Ptolemy V, and stated that it was to be written in "sacred", "native" and Greek letters — that is, in hieroglyphic, Demotic and Greek. A bilingual, or rather triscriptual, text had been found, offering the possibility of comparing a known language with an unknown one.</p>
<p>The stone's subsequent history reflected the rivalries of the age. After the French defeat, it passed into British hands under the 1801 capitulation and was displayed at the British Museum from 1802. Yet because the French had made inked impressions and casts, scholars in several countries were able to work on it. Early progress came with Demotic and with royal names enclosed in cartouches. The English polymath Thomas Young established correctly that some signs in the name of Ptolemy had phonetic values, though he continued to regard the system as largely symbolic.</p>
<p>It was Jean-François Champollion, a prodigiously gifted linguist steeped in Coptic, the descendant of ancient Egyptian, who saw the whole picture. In his celebrated "Letter to M. Dacier" of September 1822 and in a fuller study published in 1824, he showed that hieroglyphic writing combined phonetic signs, logograms standing for whole words, and determinatives that clarified meaning. Crucially, he demonstrated that phonetic signs were used not only for foreign royal names but throughout native Egyptian texts. Within decades, Egyptologists could read temple inscriptions, administrative records and literature, transforming the study of one of the world's oldest civilizations. The relative credit owed to Young and Champollion was fiercely disputed at the time, but there is little doubt that the decisive synthesis was Champollion's.</p>`,
      vocab: [["elaborate", "elaborado"], ["late antique", "da Antiguidade tardia"], ["emblem", "emblema"], ["to convey", "transmitir"], ["dead end", "beco sem saída"], ["impasse", "impasse"], ["to uncover", "descobrir, desenterrar"], ["band", "faixa"], ["council", "conselho"], ["bilingual", "bilíngue"], ["capitulation", "capitulação"], ["impression", "impressão, decalque"], ["cast", "molde"], ["to enclose", "envolver, encerrar"], ["phonetic", "fonético"], ["prodigiously", "prodigiosamente"], ["steeped in", "imerso em, profundo conhecedor de"], ["logogram", "logograma"], ["determinative", "determinativo"], ["synthesis", "síntese"]],
      task: {
        pt: `<p>Escreva de 150 a 200 palavras em inglês, em dois parágrafos.</p><ol><li>Explique por que a suposição de que os hieróglifos eram símbolos filosóficos atrasou a decifração.</li><li>Young e Champollion disputaram o crédito pela descoberta. Em projetos coletivos (na ciência ou no trabalho), como deveria ser dividido o crédito? Dê um exemplo.</li></ol>`,
        en: `<p>Write 150 to 200 words in English, in two paragraphs.</p><ol><li>Explain why the assumption that hieroglyphs were philosophical symbols delayed their decipherment.</li><li>Young and Champollion disputed credit for the discovery. In collaborative projects (in science or at work), how should credit be shared? Give an example.</li></ol>` },
      ex: [
        [
          ["Early European interpretations assumed hieroglyphs were ___.", ["symbolic emblems conveying ideas", "a phonetic alphabet", "Greek in disguise"], "Emblemas simbólicos.", "Symbolic emblems."],
          ["The Greek text described the stone as written in ___.", ["sacred, native and Greek letters", "Latin and Greek", "only hieroglyphs"], "Letras sagradas, nativas e gregas.", "Sacred, native and Greek letters."],
          ["Scholars outside Britain could study the stone because ___.", ["the French had made impressions and casts", "it was moved to Paris", "it was photographed"], "Os franceses fizeram decalques e moldes.", "The French made impressions and casts."],
          ["Thomas Young ___.", ["found phonetic values but still saw the system as largely symbolic", "deciphered the whole system", "found the stone"], "Achou valores fonéticos, mas via o sistema como simbólico.", "Found phonetic values but saw it as symbolic."],
          ["Champollion's crucial demonstration was that phonetic signs ___.", ["were used throughout native Egyptian texts", "appeared only in foreign names", "did not exist"], "Eram usados em todos os textos egípcios.", "Were used throughout native texts."]
        ],
        { lines: [
            "With them died the key [[1]] three thousand years of writing.",
            "Most interpretations were built [[2]] the assumption that the signs were emblems.",
            "The object that broke the impasse was found almost [[3]] accident.",
            "The decree was issued [[4]] Memphis in 196 BC.",
            "It passed [[5]] British hands under the 1801 capitulation.",
            "Young continued to regard the system [[6]] largely symbolic.",
            "Champollion was a linguist steeped [[7]] Coptic.",
            "There is little doubt [[8]] the decisive synthesis was Champollion's."
          ],
          answers: { 1: "to", 2: "on", 3: "by", 4: "at", 5: "into", 6: "as", 7: "in", 8: "that" },
          why: {
            1: ["The key to.", "The key to."],
            2: ["Built on.", "Built on."],
            3: ["By accident.", "By accident."],
            4: ["At Memphis (local).", "At Memphis."],
            5: ["Pass into.", "Pass into."],
            6: ["Regard X as Y.", "Regard X as Y."],
            7: ["Steeped in.", "Steeped in."],
            8: ["Little doubt that.", "Little doubt that."]
          } },
        { lines: [
            "Scholars produced [[1]] interpretations.",
            "The [[2]] of hieroglyphs took decades.",
            "Some signs had [[3]] values.",
            "Champollion was [[4]] gifted.",
            "Hieroglyphs used [[5]] to clarify meaning.",
            "The credit was [[6]] disputed."
          ],
          hint: { 1: "ELABORATION", 2: "DECIPHER", 3: "PHONETICS", 4: "PRODIGY", 5: "DETERMINE", 6: "FIERCE" },
          answers: { 1: "elaborate", 2: "decipherment", 3: "phonetic", 4: "prodigiously", 5: "determinatives", 6: "fiercely" },
          why: {
            1: ["Adjetivo de elaboration — elaborate.", "Adjective from elaboration — elaborate."],
            2: ["Substantivo — decipherment.", "Noun — decipherment."],
            3: ["Adjetivo — phonetic.", "Adjective — phonetic."],
            4: ["Advérbio — prodigiously.", "Adverb — prodigiously."],
            5: ["Substantivo plural — determinatives.", "Plural noun — determinatives."],
            6: ["Advérbio — fiercely.", "Adverb — fiercely."]
          } },
        { lines: [
            ["The assumption led nowhere.", "DEAD", "The assumption [[1]] end."],
            ["The stone was discovered almost by chance.", "ACCIDENT", "The stone was found [[2]]."],
            ["After the defeat, the British took possession of the stone.", "HANDS", "After the defeat, the stone [[3]] British hands."],
            ["Young still believed the system was largely symbolic.", "REGARD", "Young continued [[4]] largely symbolic."],
            ["Almost certainly, the decisive synthesis was Champollion's.", "DOUBT", "There is [[5]] the decisive synthesis was Champollion's."]
          ],
          answers: {
            1: ["proved a dead", "was a dead"],
            2: ["almost by accident"],
            3: ["passed into"],
            4: ["to regard the system as"],
            5: ["little doubt that"]
          },
          why: {
            1: ["Prove a dead end.", "Prove a dead end."],
            2: ["By accident.", "By accident."],
            3: ["Pass into.", "Pass into."],
            4: ["Regard X as Y.", "Regard X as Y."],
            5: ["Little doubt that.", "Little doubt that."]
          } }
      ]
    },
    C1: {
      text: `
<h2>Reading the silence: the Rosetta Stone and the recovery of a lost script</h2>
<p>Few artefacts have acquired so emblematic a status as the Rosetta Stone, a broken slab of granodiorite now in the British Museum whose name has become a byword for any key to an unknown code. Its fame is somewhat paradoxical. The text it carries — a decree issued at Memphis in 196 BC by an assembly of priests, conferring honours on the young Ptolemy V in exchange for royal benefactions to the temples — is a formulaic piece of Ptolemaic administration. What made the stone extraordinary was not its content but its redundancy: the same decree inscribed three times, in hieroglyphic, in the cursive Demotic script, and in Greek.</p>
<p>The stone was uncovered in July 1799 by soldiers of Napoleon's expeditionary army, who were rebuilding a fortification near Rashid, in the western Nile Delta. Recognized at once as significant, it was copied by the expedition's savants before it passed, together with other antiquities, to Britain under the terms of the capitulation of 1801. Its subsequent career has been entangled with questions of national prestige ever since — first in the Anglo-French rivalry over its decipherment, and more recently in debates about where such objects should be housed.</p>
<p>The decipherment itself was neither instantaneous nor the work of one mind. Scholars such as Antoine-Isaac Silvestre de Sacy and Johan David Åkerblad made headway with the Demotic text, and Thomas Young, applying a characteristically ingenious but piecemeal approach, correctly assigned phonetic values to several signs in the cartouche of Ptolemy. Young, however, remained wedded to the view that phonetic writing in hieroglyphs was a late expedient reserved for foreign names. The obstacle was conceptual rather than technical: as long as hieroglyphs were presumed to be primarily symbolic, each partial success could be explained away as an exception.</p>
<p>Jean-François Champollion's achievement was to abandon that presumption. Drawing on an exceptional command of Coptic, the final stage of the Egyptian language, and on comparisons with cartouches from other monuments, he demonstrated in his "Lettre à M. Dacier" (1822) and his <i>Précis du système hiéroglyphique</i> (1824) that hieroglyphic writing was a coherent mixed system in which phonetic signs, logograms and semantic determinatives operated together, and that phonetic spelling pervaded native Egyptian texts as well as foreign names. The consequences were transformative: within a few generations, an entire literature — hymns, tales, letters, legal and medical texts — had been recovered. If the stone has become a symbol, it is perhaps less of a lucky find than of what can happen when a promising piece of evidence meets a willingness to discard an inherited assumption.</p>`,
      vocab: [["emblematic", "emblemático"], ["byword", "sinônimo, símbolo"], ["paradoxical", "paradoxal"], ["to confer", "conferir"], ["benefaction", "benefício, doação"], ["formulaic", "formulaico, convencional"], ["redundancy", "redundância"], ["savant", "sábio, erudito"], ["entangled", "emaranhado, envolvido"], ["instantaneous", "instantâneo"], ["to make headway", "avançar, progredir"], ["piecemeal", "fragmentado, aos poucos"], ["wedded to", "apegado a"], ["expedient", "recurso, expediente"], ["to explain away", "descartar com explicações"], ["presumption", "pressuposto"], ["command (of a language)", "domínio (de uma língua)"], ["semantic", "semântico"], ["to pervade", "permear"], ["to discard", "descartar"]],
      task: {
        pt: `<p>Escreva um ensaio curto, de 250 a 300 palavras, em inglês. Pergunta: a decifração dos hieróglifos dependeu mais da evidência (a pedra) ou da disposição de abandonar uma suposição herdada? Use o texto e um exemplo de outra área (ciência, negócios, educação) em que um pressuposto errado atrasou o progresso.</p><p>Considere ao menos um contra-argumento e conclua com uma posição clara. Use registro formal.</p>`,
        en: `<p>Write a short essay of 250 to 300 words in English. Question: did the decipherment of hieroglyphs depend more on the evidence (the stone) or on the willingness to abandon an inherited assumption? Use the text and an example from another field (science, business, education) in which a wrong assumption delayed progress.</p><p>Address at least one counterargument and end with a clear position. Use a formal register.</p>` },
      about: "on whether discoveries depend more on evidence or on abandoning inherited assumptions",
      ex: [
        [
          ["The author calls the stone's fame \"paradoxical\" because ___.", ["its text is a routine administrative decree", "it was found by accident", "it is broken"], "O texto é um decreto rotineiro.", "Its text is routine."],
          ["What made the stone extraordinary was ___.", ["the same text written in three scripts", "its beautiful language", "its age"], "O mesmo texto em três escritas.", "The same text in three scripts."],
          ["The text says the stone's history has been entangled with ___.", ["questions of national prestige", "religious conflicts", "commercial trade"], "Questões de prestígio nacional.", "National prestige."],
          ["Young's main limitation was that he ___.", ["thought phonetic signs were only for foreign names", "could not read Greek", "never saw the stone"], "Achava os sinais fonéticos só para nomes estrangeiros.", "Thought phonetic signs only for foreign names."],
          ["According to the author, the obstacle was mainly ___.", ["conceptual", "technical", "financial"], "Conceitual.", "Conceptual."],
          ["The final sentence suggests the stone symbolizes ___.", ["evidence meeting a willingness to discard assumptions", "pure luck", "national victory"], "Evidência + disposição de abandonar pressupostos.", "Evidence meeting openness."]
        ],
        { lines: [
            "Few artefacts have acquired [[1]] emblematic a status as the Rosetta Stone.",
            "Honours were conferred on Ptolemy V in exchange [[2]] royal benefactions.",
            "What made the stone extraordinary was not its content [[3]] its redundancy.",
            "It passed to Britain under the terms [[4]] the capitulation.",
            "Scholars made headway [[5]] the Demotic text.",
            "Young remained wedded [[6]] the view that phonetic writing was a late expedient.",
            "[[7]] long as hieroglyphs were presumed symbolic, each success could be explained away.",
            "Phonetic spelling pervaded native texts as well [[8]] foreign names."
          ],
          answers: { 1: "so", 2: "for", 3: "but", 4: "of", 5: "with", 6: "to", 7: "As", 8: "as" },
          why: {
            1: ["So + adjetivo + a + substantivo.", "So + adjective + a + noun."],
            2: ["In exchange for.", "In exchange for."],
            3: ["Not X but Y.", "Not X but Y."],
            4: ["The terms of.", "The terms of."],
            5: ["Make headway with.", "Make headway with."],
            6: ["Wedded to.", "Wedded to."],
            7: ["As long as — enquanto.", "As long as."],
            8: ["As well as.", "As well as."]
          } },
        { lines: [
            "The stone has an [[1]] status.",
            "Its fame is somewhat [[2]].",
            "The decree is a [[3]] piece of administration.",
            "Decipherment was not [[4]].",
            "Young's approach was ingenious but [[5]].",
            "Champollion abandoned the [[6]] that hieroglyphs were symbolic."
          ],
          hint: { 1: "EMBLEM", 2: "PARADOX", 3: "FORMULA", 4: "INSTANT", 5: "PIECE", 6: "PRESUME" },
          answers: { 1: "emblematic", 2: "paradoxical", 3: "formulaic", 4: "instantaneous", 5: "piecemeal", 6: "presumption" },
          why: {
            1: ["Adjetivo — emblematic.", "Adjective — emblematic."],
            2: ["Adjetivo — paradoxical.", "Adjective — paradoxical."],
            3: ["Adjetivo — formulaic.", "Adjective — formulaic."],
            4: ["Adjetivo — instantaneous.", "Adjective — instantaneous."],
            5: ["Piece + meal — piecemeal.", "Piece + meal — piecemeal."],
            6: ["Substantivo — presumption.", "Noun — presumption."]
          } },
        { lines: [
            ["Honours were given to Ptolemy V in return for royal gifts to the temples.", "EXCHANGE", "Honours were conferred on Ptolemy V [[1]] royal benefactions."],
            ["Scholars made progress with the Demotic text.", "HEADWAY", "Scholars [[2]] the Demotic text."],
            ["Young kept believing that phonetic writing was a late expedient.", "WEDDED", "Young [[3]] the view that phonetic writing was a late expedient."],
            ["Each partial success could be dismissed as an exception.", "AWAY", "Each partial success could be [[4]] an exception."],
            ["Phonetic spelling appeared in native texts and also in foreign names.", "WELL", "Phonetic spelling pervaded native texts [[5]] foreign names."]
          ],
          answers: {
            1: ["in exchange for"],
            2: ["made headway with"],
            3: ["remained wedded to", "was wedded to"],
            4: ["explained away as"],
            5: ["as well as"]
          },
          why: {
            1: ["In exchange for.", "In exchange for."],
            2: ["Make headway with.", "Make headway with."],
            3: ["Remain wedded to.", "Remain wedded to."],
            4: ["Explain away as.", "Explain away as."],
            5: ["As well as.", "As well as."]
          } }
      ]
    }
  }
};
