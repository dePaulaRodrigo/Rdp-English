export default {
  set: "richard-iii", area: "historia", icon: "👑", order: 1031, year: 2012,
  title: "The King in the Car Park",
  sub: { pt: "A descoberta dos restos de Ricardo III sob um estacionamento (2012)", en: "The discovery of Richard III's remains under a car park (2012)" },
  sum: { pt: "Ricardo III, rei da Inglaterra, morreu na Batalha de Bosworth em 1485 e foi enterrado às pressas numa igreja que depois desapareceu. Em 2012, arqueólogos da Universidade de Leicester escavaram um estacionamento da cidade e encontraram um esqueleto com a coluna curvada e ferimentos de batalha. Testes de DNA com descendentes da família confirmaram: era o rei. O texto conta como a busca foi feita e o que ela revelou.", en: "Richard III, King of England, died at the Battle of Bosworth in 1485 and was hastily buried in a church that later disappeared. In 2012, archaeologists from the University of Leicester dug up a city car park and found a skeleton with a curved spine and battle wounds. DNA tests with descendants of his family confirmed it: it was the king. The text tells how the search was done and what it revealed." },
  tags: ["history", "história", "archaeology", "arqueologia", "Richard III", "Ricardo III", "England", "Inglaterra", "DNA", "Leicester", "medieval", "Middle Ages", "Idade Média", "Shakespeare", "monarchy"],
  pro: "historian",
  about: "about the discovery of Richard III's remains",
  vocabCheck: "Check my history and archaeology vocabulary: tell me if any term would sound wrong or unusual to an English-speaking historian, and suggest the standard term.",
  styleCheck: "Comment on register and style: point out phrases that sound unnatural, too informal or translated from Portuguese, and suggest how a history magazine would phrase them.",
  sources: [
    ["Archaeology Magazine — Leicester skeleton is Richard III (2013)", "https://archaeology.org/news/2013/02/04/130204-richard-iii-skeleton-identified"],
    ["Scientific American — Confirmed: bones of King Richard III found under parking lot (2013)", "https://www.scientificamerican.com/article/confirmed-bones-of-king-richard/"],
    ["Times Higher Education — Richard III is found: Leicester academics confirm remains (2013)", "https://www.timeshighereducation.com/node/111327"],
    ["National Geographic — King Richard III bones found, scientists say (2013)", "https://www.nationalgeographic.com/science/article/130204-king-richard-iii-skeleton-bones-science-archeology-world"],
  ],
  levels: {
    A2: {
      text: `
<h2>A king under the cars</h2>
<p>Richard III was King of England more than 500 years ago. In 1485, he died in a battle near the city of Leicester, at the age of 32. He was buried quickly in a small church. Later, the church was destroyed, and nobody knew exactly where the king's body was.</p>
<p>Some people believed the church was under a car park in the centre of Leicester. In August 2012, a team of archaeologists from the University of Leicester started to dig there. On the first day, they found human bones!</p>
<p>The skeleton belonged to a man with a curved back. His skull had several wounds from weapons. This matched what history books said about Richard III. But the scientists needed to be sure. They took DNA from the bones and compared it with the DNA of two living people from the king's family — descendants of his sister.</p>
<p>In February 2013, the university announced the result: the DNA matched. The skeleton was Richard III. In 2015, the king was buried again, this time in Leicester Cathedral, with a big ceremony.</p>`,
      vocab: [["king", "rei"], ["battle", "batalha"], ["to be buried", "ser enterrado"], ["church", "igreja"], ["to destroy", "destruir"], ["body", "corpo"], ["car park", "estacionamento"], ["archaeologist", "arqueólogo"], ["to dig", "cavar, escavar"], ["bone", "osso"], ["skeleton", "esqueleto"], ["curved", "curvado"], ["skull", "crânio"], ["wound", "ferimento"], ["weapon", "arma"], ["descendant", "descendente"], ["cathedral", "catedral"]],
      task: {
        pt: `<p>Escreva de 3 a 5 frases em inglês sobre o texto. Conte a história da descoberta, em ordem: o que aconteceu em 1485, em 2012, em 2013 e em 2015.</p><p>Use o passado: <i>died, found, matched, was buried</i>.</p>`,
        en: `<p>Write 3 to 5 sentences in English about the text. Tell the story of the discovery in order: what happened in 1485, in 2012, in 2013 and in 2015.</p><p>Use the past: <i>died, found, matched, was buried</i>.</p>` },
      ex: [
        [
          ["Richard III died ___.", ["in a battle in 1485", "in his bed in 1585", "in London in 2012"], "Numa batalha em 1485.", "In a battle in 1485."],
          ["Nobody knew where his body was because ___.", ["the church was destroyed", "he was buried at sea", "he was never buried"], "A igreja foi destruída.", "The church was destroyed."],
          ["The archaeologists dug under ___.", ["a car park", "a castle", "a river"], "Um estacionamento.", "A car park."],
          ["The skeleton had ___.", ["a curved back and wounds", "no skull", "a crown"], "As costas curvadas e ferimentos.", "A curved back and wounds."],
          ["The DNA was compared with ___.", ["living descendants of his sister", "other kings", "the archaeologists"], "Descendentes vivos da irmã.", "Living descendants of his sister."]
        ],
        [
          ["A place where people leave their cars is a ___.", ["car park", "cathedral", "battle"], "Car park — estacionamento.", "Car park."],
          ["The bones of the head form the ___.", ["skull", "back", "wound"], "Skull — crânio.", "Skull."],
          ["An injury made by a weapon is a ___.", ["wound", "bone", "king"], "Wound — ferimento.", "Wound."],
          ["To make a hole in the ground is to ___.", ["dig", "bury", "destroy"], "Dig — cavar.", "Dig."],
          ["A person who studies old objects and places is an ___.", ["archaeologist", "king", "descendant"], "Archaeologist — arqueólogo.", "Archaeologist."]
        ],
        { lines: [
            "Richard III died in a [[1]] in 1485.",
            "He was [[2]] in a small church.",
            "Archaeologists started to [[3]] under a car park.",
            "They found a [[4]] with a curved back.",
            "The [[5]] had several wounds.",
            "The DNA matched two living [[6]]."
          ],
          bank: ["battle", "buried", "dig", "skeleton", "skull", "descendants", "party", "born", "sleep"],
          answers: { 1: "battle", 2: "buried", 3: "dig", 4: "skeleton", 5: "skull", 6: "descendants" },
          why: {
            1: ["Battle — batalha.", "Battle."],
            2: ["Buried — enterrado.", "Buried."],
            3: ["Dig — escavar.", "Dig."],
            4: ["Skeleton — esqueleto.", "Skeleton."],
            5: ["Skull — crânio.", "Skull."],
            6: ["Descendants — descendentes.", "Descendants."]
          } },
        { id: "was-were-passive", title: "Was / Were + Past Participle",
          ipt: "Escolha a forma certa da voz passiva no passado: was ou were + particípio.",
          ien: "Choose the correct past passive form: was or were + past participle.",
          lines: [
            "Richard III [[1]] in a small church.",
            "The church [[2]] many years later.",
            "Human bones [[3]] on the first day.",
            "The results [[4]] in February 2013.",
            "The king [[5]] again in 2015."
          ],
          opts: { 1: ["was buried", "were buried", "buried"], 2: ["was destroyed", "were destroyed", "destroyed it"], 3: ["were found", "was found", "found"], 4: ["were announced", "was announced", "announced"], 5: ["was buried", "were buried", "buries"] },
          answers: { 1: "was buried", 2: "was destroyed", 3: "were found", 4: "were announced", 5: "was buried" },
          why: {
            1: ["Singular — was buried.", "Singular — was buried."],
            2: ["Singular — was destroyed.", "Singular — was destroyed."],
            3: ["Plural — were found.", "Plural — were found."],
            4: ["Plural — were announced.", "Plural — were announced."],
            5: ["Singular — was buried.", "Singular — was buried."]
          } }
      ]
    },
    B1: {
      text: `
<h2>Finding Richard III</h2>
<p>Richard III ruled England for only two years. On 22 August 1485, he was killed at the Battle of Bosworth, the last English king to die in battle. His opponent, Henry Tudor, became King Henry VII, and Richard's body was taken to the nearby city of Leicester, where it was buried without much ceremony in the church of a group of friars known as the Greyfriars. In the following century, the church was demolished, and over time its exact location was forgotten. Meanwhile, Richard's reputation suffered, especially after William Shakespeare portrayed him as a cruel, hunchbacked villain.</p>
<p>In 2012, after years of research and campaigning by members of the Richard III Society, the University of Leicester began an excavation in a council car park that historical maps suggested might cover part of the old church. Remarkably, on the first day the team found human leg bones. Further digging revealed a complete skeleton in a grave that was too short for the body. The man had died in his late twenties or early thirties, had a severely curved spine caused by scoliosis, and had suffered at least ten injuries, several of them to the head, consistent with death in battle.</p>
<p>The decisive evidence came from genetics. Scientists extracted mitochondrial DNA, which passes from mother to child, from the bones and compared it with samples from two living descendants of Richard's sister, Anne of York, traced through many generations by a genealogist. On 4 February 2013, at a press conference broadcast around the world, the team announced that the DNA matched and that, together with radiocarbon dating and the skeleton's features, the evidence showed "beyond reasonable doubt" that this was Richard III.</p>
<p>The discovery renewed interest in the king's life and reputation, although historians still disagree about his actions. In March 2015, after a week of public events, his remains were reburied in Leicester Cathedral, more than five centuries after his death.</p>`,
      vocab: [["to rule", "governar, reinar"], ["opponent", "oponente"], ["friar", "frade"], ["to demolish", "demolir"], ["location", "localização"], ["reputation", "reputação"], ["to portray", "retratar"], ["hunchbacked", "corcunda"], ["villain", "vilão"], ["campaigning", "campanha, mobilização"], ["excavation", "escavação"], ["council", "prefeitura, câmara municipal"], ["grave", "túmulo, cova"], ["spine", "coluna vertebral"], ["injury", "ferimento"], ["consistent with", "compatível com"], ["genealogist", "genealogista"], ["radiocarbon dating", "datação por radiocarbono"], ["beyond reasonable doubt", "sem dúvida razoável"], ["remains", "restos mortais"]],
      task: {
        pt: `<p>Escreva um parágrafo de 80 a 120 palavras em inglês. Explique, com as suas palavras, como os cientistas provaram que o esqueleto era de Ricardo III. Termine com a sua opinião: descobertas como essa mudam a forma como vemos personagens históricos? Por quê?</p><p>Dica: use conectores como <i>first, then, finally, however</i>.</p>`,
        en: `<p>Write a paragraph of 80 to 120 words in English. Explain, in your own words, how scientists proved that the skeleton was Richard III. End with your opinion: do discoveries like this change how we see historical figures? Why?</p><p>Tip: use linking words such as <i>first, then, finally, however</i>.</p>` },
      ex: [
        [
          ["Richard III was the last English king to ___.", ["die in battle", "be crowned in Leicester", "write a play"], "Morrer em batalha.", "Die in battle."],
          ["Richard's reputation suffered mainly because of ___.", ["Shakespeare's portrayal", "the car park", "his sister"], "O retrato feito por Shakespeare.", "Shakespeare's portrayal."],
          ["The grave was ___ for the body.", ["too short", "too deep", "too wide"], "Curto demais.", "Too short."],
          ["Mitochondrial DNA passes ___.", ["from mother to child", "from father to son only", "between friends"], "De mãe para filho.", "From mother to child."],
          ["The remains were reburied in ___.", ["Leicester Cathedral", "Westminster Abbey", "the car park"], "Na Catedral de Leicester.", "Leicester Cathedral."]
        ],
        { title: "History Vocabulary in Context",
          lines: [
            "Richard III [[1]] England for two years.",
            "The friars' church was [[2]] in the next century.",
            "Shakespeare [[3]] Richard as a villain.",
            "The skeleton had a curved [[4]].",
            "Its injuries were consistent [[5]] death in battle.",
            "A [[6]] traced the king's living relatives."
          ],
          bank: ["ruled", "demolished", "portrayed", "spine", "with", "genealogist", "built", "loved", "doctor"],
          answers: { 1: "ruled", 2: "demolished", 3: "portrayed", 4: "spine", 5: "with", 6: "genealogist" },
          why: {
            1: ["Ruled — governou.", "Ruled."],
            2: ["Demolished — demolida.", "Demolished."],
            3: ["Portrayed — retratou.", "Portrayed."],
            4: ["Spine — coluna.", "Spine."],
            5: ["Consistent with.", "Consistent with."],
            6: ["Genealogist — genealogista.", "Genealogist."]
          } },
        { lines: [
            "The church's [[1]] was forgotten.",
            "Richard's [[2]] suffered after his death.",
            "The [[3]] began in August 2012.",
            "Several [[4]] were to the head.",
            "The results were announced [[5]].",
            "The [[6]] of the king took place in 2015."
          ],
          hint: { 1: "LOCATE", 2: "REPUTE", 3: "EXCAVATE", 4: "INJURE", 5: "PUBLIC", 6: "BURY" },
          answers: { 1: "location", 2: "reputation", 3: "excavation", 4: "injuries", 5: "publicly", 6: "reburial" },
          why: {
            1: ["Substantivo — location.", "Noun — location."],
            2: ["Substantivo — reputation.", "Noun — reputation."],
            3: ["Substantivo — excavation.", "Noun — excavation."],
            4: ["Substantivo plural — injuries.", "Plural noun — injuries."],
            5: ["Advérbio — publicly.", "Adverb — publicly."],
            6: ["Re- + burial — reburial.", "Re- + burial."]
          } },
        [
          ["A grave \"too short for the body\" suggests that the burial was ___.", ["hurried", "very expensive", "planned for years"], "Apressado.", "Hurried."],
          ["The text suggests Shakespeare's description of Richard was ___.", ["exaggerated", "completely accurate", "never published"], "Exagerada.", "Exaggerated."],
          ["Using several types of evidence made the conclusion ___.", ["stronger", "weaker", "unnecessary"], "Mais forte.", "Stronger."],
          ["\"Historians still disagree about his actions\" means that the discovery ___.", ["did not settle every question", "proved he was innocent", "ended all research"], "Não resolveu todas as questões.", "Did not settle every question."]
        ]
      ]
    },
    B2: {
      text: `
<h2>Science solves a medieval mystery</h2>
<p>For more than five centuries, the fate of Richard III's body was one of English history's minor mysteries. Killed at the Battle of Bosworth on 22 August 1485 — the last English monarch to fall in combat — he was buried hastily in the church of the Greyfriars in Leicester. After the friary was dissolved and demolished during the Reformation, its site disappeared beneath later buildings, and stories circulated that the king's bones had been thrown into a river. His posthumous reputation fared little better: Tudor chroniclers and, above all, Shakespeare cast him as a deformed tyrant who had murdered his way to the throne.</p>
<p>The search that ended the mystery owed much to persistence outside academia. Members of the Richard III Society, convinced from historical maps that part of the friary lay beneath a council car park, raised funds and persuaded the University of Leicester to excavate. Their hunch proved astonishingly accurate. In August 2012, the first trench uncovered human remains; the skeleton, lying in a cramped grave within what turned out to be the church's choir, belonged to a slender man in his late twenties or early thirties with pronounced scoliosis and multiple wounds, including two potentially fatal blows to the back of the skull.</p>
<p>Identification demanded more than circumstantial evidence. Radiocarbon dating placed the death within the right period, while osteological analysis matched contemporary accounts of the king's appearance and death. The clinching proof was genetic: mitochondrial DNA from the skeleton matched that of two living matrilineal descendants of Richard's sister, Anne of York, identified through painstaking genealogical research. On 4 February 2013, the university declared that the remains were those of Richard III "beyond reasonable doubt".</p>
<p>The find had consequences beyond scholarship. It prompted a legal dispute over where the king should be reinterred, resolved in favour of Leicester, and he was reburied in the city's cathedral in March 2015 before large crowds. It also reopened debate about his character. The skeleton confirmed a curved spine but not the monstrous figure of Tudor propaganda — a reminder that physical evidence can correct caricature, even if it cannot settle every historical argument.</p>`,
      vocab: [["fate", "destino"], ["monarch", "monarca"], ["to fall in combat", "morrer em combate"], ["hastily", "às pressas"], ["friary", "convento (de frades)"], ["to dissolve", "dissolver, extinguir"], ["Reformation", "Reforma (protestante)"], ["posthumous", "póstumo"], ["to fare", "sair-se"], ["chronicler", "cronista"], ["tyrant", "tirano"], ["hunch", "palpite"], ["trench", "trincheira, vala"], ["cramped", "apertado"], ["choir", "coro (de igreja)"], ["scoliosis", "escoliose"], ["circumstantial", "circunstancial"], ["osteological", "osteológico"], ["clinching proof", "prova decisiva"], ["matrilineal", "matrilinear"], ["caricature", "caricatura"]],
      task: {
        pt: `<p>Escreva de 150 a 200 palavras em inglês, em dois parágrafos.</p><ol><li>Explique, como num artigo de revista de história, como a identificação de Ricardo III foi feita.</li><li>Discuta o papel de pessoas de fora da universidade (como a Sociedade Ricardo III) em descobertas científicas.</li></ol>`,
        en: `<p>Write 150 to 200 words in English, in two paragraphs.</p><ol><li>Explain, as in a history magazine article, how Richard III was identified.</li><li>Discuss the role of people outside universities (like the Richard III Society) in scientific discoveries.</li></ol>` },
      ex: [
        [
          ["After the friary was demolished, ___.", ["its site disappeared under later buildings", "it became a cathedral", "the king's body was moved to London"], "O local desapareceu sob construções posteriores.", "Its site disappeared under later buildings."],
          ["Tudor chroniclers and Shakespeare portrayed Richard as ___.", ["a deformed tyrant", "a hero", "a scholar"], "Um tirano deformado.", "A deformed tyrant."],
          ["The search owed much to ___.", ["the persistence of the Richard III Society", "a government order", "luck alone"], "A persistência da Sociedade Ricardo III.", "The Richard III Society's persistence."],
          ["The clinching proof was ___.", ["genetic", "a written document", "a crown"], "Genética.", "Genetic."],
          ["The author suggests physical evidence ___.", ["can correct caricature but not settle every argument", "settles all historical debates", "is less reliable than plays"], "Pode corrigir caricaturas, mas não resolve todos os debates.", "Can correct caricature but not settle everything."]
        ],
        { lines: [
            "He was the last English monarch to fall [[1]] combat.",
            "Stories circulated that his bones had been thrown [[2]] a river.",
            "His reputation fared little [[3]].",
            "The search owed much [[4]] persistence outside academia.",
            "Their hunch proved astonishingly [[5]].",
            "Radiocarbon dating placed the death [[6]] the right period.",
            "The dispute was resolved in favour [[7]] Leicester.",
            "Evidence can correct caricature, even if it cannot settle [[8]] argument."
          ],
          answers: { 1: "in", 2: "into", 3: "better", 4: "to", 5: "accurate", 6: "within", 7: "of", 8: "every" },
          why: {
            1: ["Fall in combat.", "Fall in combat."],
            2: ["Throw into.", "Throw into."],
            3: ["Fare little better — não se sair muito melhor.", "Fare little better."],
            4: ["Owe to.", "Owe to."],
            5: ["Prove + adjetivo.", "Prove + adjective."],
            6: ["Within a period.", "Within a period."],
            7: ["In favour of.", "In favour of."],
            8: ["Every argument.", "Every argument."]
          } },
        { lines: [
            "He was buried [[1]] after the battle.",
            "His [[2]] reputation was very negative.",
            "The grave was small and [[3]].",
            "The skeleton had [[4]] scoliosis.",
            "Researchers did [[5]] genealogical work.",
            "The [[6]] of the king was in 2015."
          ],
          hint: { 1: "HASTE", 2: "HUMOUS", 3: "CRAMP", 4: "PRONOUNCE", 5: "PAINS", 6: "INTER" },
          answers: { 1: "hastily", 2: "posthumous", 3: "cramped", 4: "pronounced", 5: "painstaking", 6: "reinterment" },
          why: {
            1: ["Advérbio — hastily.", "Adverb — hastily."],
            2: ["Post- + humous — posthumous.", "Posthumous."],
            3: ["Adjetivo — cramped.", "Adjective — cramped."],
            4: ["Adjetivo — pronounced.", "Adjective — pronounced."],
            5: ["Adjetivo — painstaking.", "Adjective — painstaking."],
            6: ["Re- + interment — reinterment.", "Re- + interment."]
          } },
        { lines: [
            ["His reputation was not much better after his death.", "FARED", "His posthumous reputation [[1]] better."],
            ["Shakespeare presented him as a tyrant.", "CAST", "Shakespeare [[2]] a tyrant."],
            ["The search depended greatly on people outside academia.", "OWED", "The search [[3]] people outside academia."],
            ["Their guess turned out to be very accurate.", "PROVED", "Their hunch [[4]] accurate."],
            ["The dispute ended with a decision for Leicester.", "FAVOUR", "The dispute was resolved [[5]] Leicester."]
          ],
          answers: {
            1: ["fared little"],
            2: ["cast him as"],
            3: ["owed much to"],
            4: ["proved astonishingly", "proved very", "proved remarkably"],
            5: ["in favour of"]
          },
          why: {
            1: ["Fare little better.", "Fare little better."],
            2: ["Cast someone as.", "Cast someone as."],
            3: ["Owe much to.", "Owe much to."],
            4: ["Prove + adjetivo.", "Prove + adjective."],
            5: ["In favour of.", "In favour of."]
          } }
      ]
    },
    C1: {
      text: `
<h2>Richard III and the uses of evidence</h2>
<p>Historical reputations are seldom built on bones, yet the exhumation of Richard III demonstrated how material evidence can unsettle narratives that have hardened over centuries. Richard, killed at Bosworth on 22 August 1485 and thus the last English king to die in battle, was interred without ceremony in the church of Leicester's Franciscan friary, known as the Greyfriars. The friary's dissolution in the sixteenth century erased the grave from the urban landscape, while the victorious Tudor dynasty — and later Shakespeare's enduringly popular play — fixed an image of the king as a malevolent hunchback who had seized the crown through murder.</p>
<p>The rediscovery owed as much to advocacy as to academic initiative. Members of the Richard III Society, reasoning from cartographic and documentary sources that the friary church lay beneath a municipal car park, raised funds and secured the collaboration of the University of Leicester's archaeologists. The excavation that began in August 2012 vindicated their reasoning with uncommon speed: human remains emerged from the first trench, buried in a hastily dug, undersized grave in what proved to be the choir of the church. The skeleton was that of an adult male with severe scoliosis and a cluster of perimortem injuries, among them blows to the skull consistent with accounts of the king's final moments.</p>
<p>Identification rested on the convergence of independent lines of inquiry. Radiocarbon dating was compatible with a late fifteenth-century death; osteological examination corresponded to the documented age and circumstances of Richard's demise; and, decisively, mitochondrial DNA extracted from the remains matched that of two living matrilineal descendants of his sister, Anne of York, whose lineage had been reconstructed by genealogists. On 4 February 2013, the university pronounced the identification secure "beyond reasonable doubt". Following a legal challenge over the place of reburial, Richard was reinterred in Leicester Cathedral in March 2015.</p>
<p>The case is instructive about both the power and the limits of scientific history. The skeleton refuted the grotesque physical caricature propagated after Richard's death — his curvature would likely have been concealed by clothing — and in doing so exposed the extent to which political interest shaped the received image of him. Yet the bones could say nothing about the questions that matter most to his reputation, notably the fate of his nephews, the "Princes in the Tower". Material evidence can correct the record where it speaks; where it is silent, interpretation, and controversy, inevitably continue.</p>`,
      vocab: [["seldom", "raramente"], ["exhumation", "exumação"], ["to unsettle", "abalar"], ["to harden", "endurecer, cristalizar"], ["to inter", "sepultar"], ["Franciscan", "franciscano"], ["dissolution", "dissolução (dos mosteiros)"], ["malevolent", "malévolo"], ["to seize", "tomar à força"], ["advocacy", "defesa (de uma causa)"], ["cartographic", "cartográfico"], ["undersized", "pequeno demais"], ["perimortem", "perimortem (no momento da morte)"], ["convergence", "convergência"], ["line of inquiry", "linha de investigação"], ["demise", "morte"], ["lineage", "linhagem"], ["to refute", "refutar"], ["grotesque", "grotesco"], ["to propagate", "propagar"], ["received image", "imagem consagrada"]],
      task: {
        pt: `<p>Escreva um ensaio curto, de 250 a 300 palavras, em inglês. Pergunta: até que ponto a ciência (DNA, datação, análise de ossos) pode mudar a nossa compreensão da história? Onde estão os seus limites?</p><p>Apresente os dois lados, use o caso de Ricardo III como exemplo, considere ao menos um contra-argumento e conclua com uma posição clara. Use registro formal.</p>`,
        en: `<p>Write a short essay of 250 to 300 words in English. Question: to what extent can science (DNA, dating, bone analysis) change our understanding of history? Where are its limits?</p><p>Present both sides, use the Richard III case as an example, address at least one counterargument and end with a clear position. Use a formal register.</p>` },
      about: "on how far science can change our understanding of history",
      ex: [
        [
          ["The author says the exhumation showed that material evidence can ___.", ["unsettle long-established narratives", "replace all historians", "prove every legend"], "Abalar narrativas consolidadas.", "Unsettle long-established narratives."],
          ["The Tudor image of Richard was that of ___.", ["a malevolent hunchback", "a wise ruler", "a saint"], "Um corcunda malévolo.", "A malevolent hunchback."],
          ["The Richard III Society's reasoning was based on ___.", ["maps and documents", "dreams", "DNA alone"], "Mapas e documentos.", "Maps and documents."],
          ["Identification rested on ___.", ["the convergence of independent evidence", "a single test", "a written confession"], "A convergência de provas independentes.", "Convergent independent evidence."],
          ["The skeleton refuted ___.", ["the grotesque physical caricature", "the date of his death", "the existence of scoliosis"], "A caricatura física grotesca.", "The grotesque caricature."],
          ["According to the author, the bones could not answer questions about ___.", ["the fate of his nephews", "his age", "how he died"], "O destino dos sobrinhos.", "The fate of his nephews."]
        ],
        { lines: [
            "Historical reputations are seldom built [[1]] bones.",
            "The rediscovery owed as much to advocacy [[2]] to academic initiative.",
            "The excavation vindicated their reasoning [[3]] uncommon speed.",
            "Identification rested [[4]] the convergence of several lines of inquiry.",
            "Radiocarbon dating was compatible [[5]] a fifteenth-century death.",
            "The examination corresponded [[6]] the documented circumstances.",
            "It exposed the extent [[7]] which political interest shaped his image.",
            "Where evidence is silent, interpretation inevitably [[8]]."
          ],
          answers: { 1: "on", 2: "as", 3: "with", 4: "on", 5: "with", 6: "to", 7: "to", 8: "continues" },
          why: {
            1: ["Built on.", "Built on."],
            2: ["As much X as Y.", "As much X as Y."],
            3: ["With speed.", "With speed."],
            4: ["Rest on.", "Rest on."],
            5: ["Compatible with.", "Compatible with."],
            6: ["Correspond to.", "Correspond to."],
            7: ["The extent to which.", "The extent to which."],
            8: ["Verbo — continues.", "Verb — continues."]
          } },
        { lines: [
            "The [[1]] of the king took place in 2012.",
            "The friary's [[2]] erased the grave.",
            "Tudor writers described a [[3]] figure.",
            "The grave was small and [[4]].",
            "The evidence showed a [[5]] of several methods.",
            "The skeleton [[6]] the caricature."
          ],
          hint: { 1: "EXHUME", 2: "DISSOLVE", 3: "MALEVOLENCE", 4: "SIZE", 5: "CONVERGE", 6: "REFUTATION" },
          answers: { 1: "exhumation", 2: "dissolution", 3: "malevolent", 4: "undersized", 5: "convergence", 6: "refuted" },
          why: {
            1: ["Substantivo — exhumation.", "Noun — exhumation."],
            2: ["Substantivo — dissolution.", "Noun — dissolution."],
            3: ["Adjetivo — malevolent.", "Adjective — malevolent."],
            4: ["Under- + sized — undersized.", "Under- + sized."],
            5: ["Substantivo — convergence.", "Noun — convergence."],
            6: ["Verbo no passado — refuted.", "Past verb — refuted."]
          } },
        { lines: [
            ["Historical reputations are rarely based on bones.", "SELDOM", "Historical reputations [[1]] on bones."],
            ["Advocacy was just as important as academic initiative.", "MUCH", "The rediscovery owed [[2]] advocacy as to academic initiative."],
            ["The identification depended on several independent lines of inquiry.", "RESTED", "Identification [[3]] several independent lines of inquiry."],
            ["Political interest shaped his image to a great degree.", "EXTENT", "It exposed [[4]] which political interest shaped his image."],
            ["Where the evidence says nothing, controversy continues.", "SILENT", "Where [[5]], controversy continues."]
          ],
          answers: {
            1: ["are seldom built", "are seldom based"],
            2: ["as much to"],
            3: ["rested on the convergence of"],
            4: ["the extent to"],
            5: ["the evidence is silent"]
          },
          why: {
            1: ["Passiva com advérbio.", "Passive with adverb."],
            2: ["As much to X as to Y.", "As much to X as to Y."],
            3: ["Rest on.", "Rest on."],
            4: ["The extent to which.", "The extent to which."],
            5: ["Be silent.", "Be silent."]
          } }
      ]
    }
  }
};
