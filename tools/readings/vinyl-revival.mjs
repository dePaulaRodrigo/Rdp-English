export default {
  set: "vinyl-revival", area: "cultura", icon: "💿", order: 1081, year: 2022,
  title: "The Return of the Record",
  sub: { pt: "O renascimento do disco de vinil na era do streaming", en: "The vinyl revival in the age of streaming" },
  sum: { pt: "Em 2006, o disco de vinil parecia morto: nos Estados Unidos, vendeu-se menos de 1 milhão de LPs. Mas, ano após ano, as vendas voltaram a crescer. Em 2022, os discos de vinil superaram os CDs em unidades pela primeira vez desde 1987, e em 2024 renderam 1,4 bilhão de dólares, o maior valor desde 1984. O texto explica por que um formato antigo voltou justamente quando quase toda a música passou a ser ouvida por streaming.", en: "In 2006, the vinyl record seemed dead: in the United States, fewer than 1 million LPs were sold. But year after year, sales grew again. In 2022, vinyl records outsold CDs in units for the first time since 1987, and in 2024 they earned 1.4 billion dollars, the highest figure since 1984. The text explains why an old format came back just when almost all music started being heard through streaming." },
  tags: ["culture", "cultura", "music", "música", "vinyl", "vinil", "records", "discos", "streaming", "nostalgia", "collecting", "colecionismo", "music industry", "indústria fonográfica", "consumer trends"],
  pro: "culture professional",
  about: "about the vinyl revival",
  vocabCheck: "Check my music and culture vocabulary: tell me if any term would sound wrong or unusual to an English-speaking music journalist, and suggest the standard term.",
  styleCheck: "Comment on register and style: point out phrases that sound unnatural, too informal or translated from Portuguese, and suggest how a music magazine would phrase them.",
  sources: [
    ["RIAA — 2024 Year-End Music Industry Revenue Report (2025)", "https://www.riaa.com/2024-year-end-music-industry-revenue-report-riaa/"],
    ["Statista — Vinyl album sales in the United States", "https://statista.com/chart/7699/lp-sales-in-the-united-states"],
    ["What Hi-Fi? — Vinyl sales officially trumped CDs for a second year in a row (2024)", "https://www.whathifi.com/us/news/vinyl-sales-officially-trumped-cds-for-a-second-year-in-a-row"],
    ["Music Week — RIAA: Paid streaming subscriptions hit 100 million in the US (2025)", "https://www.musicweek.com/public_html/index.php/labels/read/riaa-paid-streaming-subscriptions-hit-100-million-in-the-us/091620"],
  ],
  levels: {
    A2: {
      text: `
<h2>Old music, new fans</h2>
<p>Fifty years ago, most people listened to music on vinyl records: big black discs that you put on a record player. Then came cassettes, CDs and, finally, the internet. By 2006, very few people bought records. In the United States, fewer than one million were sold that year. Many shops closed.</p>
<p>But something surprising happened. Every year after 2006, vinyl sales grew a little more. Young people started buying records, and new shops opened. In 2022, people in the United States bought more vinyl records than CDs for the first time since 1987. In 2024, about 44 million records were sold there.</p>
<p>Why do people buy records when they can listen to millions of songs on their phones? Some people like the warm sound. Others like the big covers with beautiful pictures. Many people enjoy collecting records and showing them to friends. Listening to a record is also a slower experience: you sit down and listen to the whole album.</p>
<p>Most people still listen to music by streaming. But for many fans, a record is something special: music you can hold in your hands.</p>`,
      vocab: [["record", "disco"], ["disc", "disco (objeto)"], ["record player", "toca-discos"], ["cassette", "fita cassete"], ["to sell", "vender"], ["shop", "loja"], ["surprising", "surpreendente"], ["to grow", "crescer"], ["warm", "quente, caloroso"], ["sound", "som"], ["cover", "capa"], ["to collect", "colecionar"], ["slow", "lento"], ["experience", "experiência"], ["album", "álbum"], ["to hold", "segurar"]],
      task: {
        pt: `<p>Escreva de 3 a 5 frases em inglês sobre o texto. Explique por que as pessoas voltaram a comprar discos de vinil. Diga como você costuma ouvir música e se gostaria de ter discos.</p><p>Use o presente simples: <i>I listen, I like, I prefer</i>.</p>`,
        en: `<p>Write 3 to 5 sentences in English about the text. Explain why people started buying vinyl records again. Say how you usually listen to music and if you would like to have records.</p><p>Use the present simple: <i>I listen, I like, I prefer</i>.</p>` },
      ex: [
        [
          ["In 2006, fewer than ___ records were sold in the US.", ["one million", "ten million", "one hundred"], "Um milhão.", "One million."],
          ["After 2006, vinyl sales ___.", ["grew every year", "stopped completely", "stayed the same"], "Cresceram todo ano.", "Grew every year."],
          ["In 2022, Americans bought more records than ___.", ["CDs", "phones", "books"], "CDs.", "CDs."],
          ["Some people like records because of ___.", ["the warm sound and big covers", "the low price", "their small size"], "O som quente e as capas grandes.", "The warm sound and big covers."],
          ["Most people still listen to music by ___.", ["streaming", "radio only", "cassettes"], "Streaming.", "Streaming."]
        ],
        [
          ["A machine that plays vinyl records is a ___.", ["record player", "cassette", "cover"], "Record player — toca-discos.", "Record player."],
          ["The front of an album with a picture is the ___.", ["cover", "sound", "shop"], "Cover — capa.", "Cover."],
          ["To keep many objects of the same type as a hobby is to ___.", ["collect", "sell", "grow"], "Collect — colecionar.", "Collect."],
          ["Something unexpected is ___.", ["surprising", "slow", "warm"], "Surprising — surpreendente.", "Surprising."],
          ["A collection of songs released together is an ___.", ["album", "disc player", "experience"], "Album — álbum.", "Album."]
        ],
        { lines: [
            "In the past, people listened to music on vinyl [[1]].",
            "By 2006, many record [[2]] closed.",
            "Every year, vinyl sales [[3]] a little more.",
            "Some people like the warm [[4]].",
            "Many fans enjoy [[5]] records.",
            "A record is music you can [[6]] in your hands."
          ],
          bank: ["records", "shops", "grew", "sound", "collecting", "hold", "phones", "fell", "throw"],
          answers: { 1: "records", 2: "shops", 3: "grew", 4: "sound", 5: "collecting", 6: "hold" },
          why: {
            1: ["Vinyl records — discos de vinil.", "Vinyl records."],
            2: ["Record shops — lojas de discos.", "Record shops."],
            3: ["Grew — cresceram.", "Grew."],
            4: ["Warm sound — som quente.", "Warm sound."],
            5: ["Enjoy + -ing — collecting.", "Enjoy + -ing — collecting."],
            6: ["Hold — segurar.", "Hold."]
          } },
        { id: "used-to", title: "Used To",
          ipt: "Escolha a forma certa: used to (hábito no passado que não existe mais), didn't use to ou o presente simples.",
          ien: "Choose the correct form: used to (a past habit that no longer exists), didn't use to or the present simple.",
          lines: [
            "Fifty years ago, most people [[1]] listen to records.",
            "My grandparents [[2]] buy music on the internet.",
            "Today, most people [[3]] to music on their phones.",
            "There [[4]] be many record shops in every city.",
            "Now, young people [[5]] records again."
          ],
          opts: { 1: ["used to", "use to", "uses to"], 2: ["didn't use to", "didn't used to", "used not"], 3: ["listen", "used to listen", "listens"], 4: ["used to", "use to", "is used to"], 5: ["buy", "used to buy", "buys"] },
          answers: { 1: "used to", 2: "didn't use to", 3: "listen", 4: "used to", 5: "buy" },
          why: {
            1: ["Hábito passado — used to.", "Past habit — used to."],
            2: ["Negativa — didn't use to.", "Negative — didn't use to."],
            3: ["Hábito atual — listen.", "Present habit — listen."],
            4: ["Situação passada — used to be.", "Past situation — used to be."],
            5: ["Situação atual — buy.", "Present situation — buy."]
          } }
      ]
    },
    B1: {
      text: `
<h2>Why vinyl came back</h2>
<p>For most of the twentieth century, the vinyl LP was the main way to own recorded music. In the 1980s, however, compact discs arrived, promising clearer sound and easy portability, and by the early 2000s records had almost disappeared from mainstream shops. Then digital downloads and, later, streaming changed music consumption completely. In 2006, sales of vinyl albums in the United States fell to under one million copies, and the format looked like a museum piece.</p>
<p>The recovery began slowly. Independent record shops and small labels kept the culture alive, and in 2007 they created Record Store Day, an annual event with special releases that attracted media attention and new customers. Year after year, sales grew. According to the Recording Industry Association of America (RIAA), vinyl revenue has increased every year since then. In 2022, vinyl albums outsold CDs in units in the US for the first time since 1987, and in 2024 the format reached 1.4 billion dollars in revenue — the highest since 1984 — with about 44 million records shipped, compared with 33 million CDs. Major artists now release special editions on coloured vinyl, which fans buy even if they mainly listen on streaming services.</p>
<p>Why has a format from the past become popular again? One reason is the physical experience: large album covers, printed lyrics and the ritual of placing the needle on the record. Another is ownership. With streaming, listeners pay for access, not for objects, and some fans want something they can keep. Many buyers are young people who did not grow up with records and see them as authentic and special. Some also prefer the sound, although experts disagree about whether vinyl is actually better.</p>
<p>The revival has limits. Streaming still produces the vast majority of the industry's income, and vinyl production faces challenges such as limited pressing plants and rising costs. Still, the return of the record shows that in a digital world, many people continue to value music as something they can see, touch and collect.</p>`,
      vocab: [["LP", "LP (disco de longa duração)"], ["compact disc", "CD"], ["portability", "portabilidade"], ["mainstream", "convencional, de massa"], ["digital download", "download digital"], ["music consumption", "consumo de música"], ["recovery", "recuperação"], ["independent label", "gravadora independente"], ["release", "lançamento"], ["revenue", "receita"], ["to outsell", "vender mais que"], ["to ship", "enviar, distribuir"], ["special edition", "edição especial"], ["lyrics", "letra (de música)"], ["ritual", "ritual"], ["needle", "agulha"], ["ownership", "posse"], ["access", "acesso"], ["authentic", "autêntico"], ["pressing plant", "fábrica de prensagem"]],
      task: {
        pt: `<p>Escreva um parágrafo de 80 a 120 palavras em inglês. Explique, com as suas palavras, os motivos da volta do vinil. Termine com a sua opinião: ter a música como objeto (disco, livro, foto impressa) ainda é importante no mundo digital? Por quê?</p><p>Dica: use conectores como <i>one reason, another reason, however, in my opinion</i>.</p>`,
        en: `<p>Write a paragraph of 80 to 120 words in English. Explain, in your own words, the reasons for the return of vinyl. End with your opinion: is owning music as an object (a record, a book, a printed photo) still important in the digital world? Why?</p><p>Tip: use linking words such as <i>one reason, another reason, however, in my opinion</i>.</p>` },
      ex: [
        [
          ["CDs became popular because they promised ___.", ["clearer sound and portability", "bigger covers", "lower prices only"], "Som mais limpo e portabilidade.", "Clearer sound and portability."],
          ["Record Store Day was created by ___.", ["independent shops and labels", "streaming companies", "the government"], "Lojas e gravadoras independentes.", "Independent shops and labels."],
          ["In 2024, vinyl revenue in the US was the highest since ___.", ["1984", "2006", "1999"], "1984.", "1984."],
          ["With streaming, listeners pay for ___.", ["access, not objects", "physical copies", "concert tickets"], "Acesso, não objetos.", "Access, not objects."],
          ["One limit of the revival is that ___.", ["streaming still produces most of the income", "vinyl is illegal", "nobody buys CDs"], "O streaming ainda gera a maior parte da receita.", "Streaming still produces most income."]
        ],
        { title: "Music Vocabulary in Context",
          lines: [
            "Streaming changed music [[1]] completely.",
            "Small [[2]] kept the culture alive.",
            "Record Store Day offers special [[3]].",
            "Vinyl [[4]] grew every year.",
            "Fans enjoy placing the [[5]] on the record.",
            "Some buyers see records as [[6]] and special."
          ],
          bank: ["consumption", "labels", "releases", "revenue", "needle", "authentic", "machines", "taxes", "fake"],
          answers: { 1: "consumption", 2: "labels", 3: "releases", 4: "revenue", 5: "needle", 6: "authentic" },
          why: {
            1: ["Music consumption — consumo de música.", "Music consumption."],
            2: ["Labels — gravadoras.", "Labels."],
            3: ["Releases — lançamentos.", "Releases."],
            4: ["Revenue — receita.", "Revenue."],
            5: ["Needle — agulha.", "Needle."],
            6: ["Authentic — autêntico.", "Authentic."]
          } },
        { lines: [
            "CDs offered easy [[1]].",
            "Records were sold in [[2]] shops.",
            "Vinyl [[3]] CDs in 2022.",
            "Many fans value [[4]] of physical objects.",
            "Some young buyers see records as [[5]].",
            "Production costs are [[6]] rising."
          ],
          hint: { 1: "PORTABLE", 2: "DEPEND", 3: "SELL", 4: "OWN", 5: "AUTHENTICITY", 6: "STEADY" },
          answers: { 1: "portability", 2: "independent", 3: "outsold", 4: "ownership", 5: "authentic", 6: "steadily" },
          why: {
            1: ["Substantivo — portability.", "Noun — portability."],
            2: ["In- + dependent — independent.", "Independent."],
            3: ["Out- + sold — outsold.", "Outsold."],
            4: ["Substantivo — ownership.", "Noun — ownership."],
            5: ["Adjetivo — authentic.", "Adjective — authentic."],
            6: ["Advérbio — steadily.", "Adverb — steadily."]
          } },
        [
          ["The phrase \"a museum piece\" suggests that in 2006 vinyl seemed ___.", ["obsolete", "fashionable", "expensive"], "Obsoleto.", "Obsolete."],
          ["Fans buying vinyl while streaming suggests that records work partly as ___.", ["collectible objects", "the main way to listen", "cheap alternatives"], "Objetos de coleção.", "Collectible objects."],
          ["Young buyers' interest shows that the revival is not only about ___.", ["nostalgia", "music", "money"], "Nostalgia.", "Nostalgia."],
          ["\"Experts disagree\" about the sound means that ___.", ["vinyl's sound quality is debated", "vinyl always sounds better", "CDs sound worse"], "A qualidade do som do vinil é debatida.", "Vinyl's sound quality is debated."]
        ]
      ]
    },
    B2: {
      text: `
<h2>The improbable comeback of vinyl</h2>
<p>By the middle of the 2000s, the vinyl record appeared to have completed its journey from mass medium to curiosity. Displaced first by the compact disc and then by digital downloads, LP sales in the United States bottomed out in 2006 at fewer than a million units. Pressing plants had closed, major retailers had cleared their shelves, and the turntable seemed destined to become a nostalgic ornament. Few would have predicted that, less than two decades later, records would generate more revenue than at any time since the mid-1980s.</p>
<p>The turnaround was gradual and, at first, grassroots. Independent shops and labels sustained a niche culture, and the launch of Record Store Day in 2007 gave it an annual focal point, with limited releases that drew queues and press coverage. Momentum built steadily: according to the Recording Industry Association of America, vinyl revenue grew for eighteen consecutive years through 2024. In 2022 vinyl albums outsold CDs by units for the first time since 1987, and in 2024 the format earned $1.4 billion — nearly three-quarters of all physical music revenue — with roughly 44 million records shipped against 33 million CDs. Superstar releases on multiple coloured variants have become a significant driver of sales.</p>
<p>The reasons are as much cultural as acoustic. In an era when music is ubiquitous but immaterial, a record offers tangibility: artwork large enough to be appreciated, liner notes and the deliberate ritual of choosing an album and listening to a side in order. It also restores a sense of ownership to listeners who otherwise rent access to vast catalogues. Strikingly, much of the demand comes from younger consumers with no memory of vinyl's first era, for whom records function as markers of taste and identity as well as sources of sound. Claims that vinyl simply sounds better remain contested among audio engineers.</p>
<p>The revival should not be overstated. Streaming accounts for the overwhelming majority of recorded-music revenue, and many records are bought by people who mainly stream the same music. Supply constraints at a limited number of pressing plants have caused delays and price rises. Yet the comeback carries a lesson that extends beyond music: digital abundance can increase, rather than eliminate, the appeal of the physical, scarce and slow.</p>`,
      vocab: [["mass medium", "meio de massa"], ["curiosity", "curiosidade (objeto raro)"], ["to displace", "substituir"], ["to bottom out", "chegar ao fundo"], ["retailer", "varejista"], ["turntable", "toca-discos"], ["ornament", "enfeite"], ["turnaround", "reviravolta"], ["grassroots", "de base"], ["niche", "nicho"], ["focal point", "ponto focal"], ["momentum", "impulso"], ["variant", "variante"], ["driver", "impulsionador"], ["ubiquitous", "onipresente"], ["immaterial", "imaterial"], ["tangibility", "tangibilidade"], ["liner notes", "encarte (textos do disco)"], ["catalogue", "catálogo"], ["to overstate", "exagerar"], ["abundance", "abundância"]],
      task: {
        pt: `<p>Escreva de 150 a 200 palavras em inglês, em dois parágrafos.</p><ol><li>Explique, como num artigo de revista de música, como e por que o vinil voltou.</li><li>Discuta a ideia final do texto: a abundância digital aumenta o valor do que é físico e escasso? Dê outro exemplo além do vinil.</li></ol>`,
        en: `<p>Write 150 to 200 words in English, in two paragraphs.</p><ol><li>Explain, as in a music magazine article, how and why vinyl came back.</li><li>Discuss the text's final idea: does digital abundance increase the value of what is physical and scarce? Give another example besides vinyl.</li></ol>` },
      ex: [
        [
          ["In 2006, LP sales in the US ___.", ["reached their lowest point", "reached a record", "were stable"], "Chegaram ao ponto mais baixo.", "Reached their lowest point."],
          ["Record Store Day gave the vinyl culture ___.", ["an annual focal point", "government money", "a new format"], "Um ponto focal anual.", "An annual focal point."],
          ["In 2024, vinyl represented ___ of physical music revenue.", ["nearly three-quarters", "about a tenth", "all"], "Quase três quartos.", "Nearly three-quarters."],
          ["For younger buyers, records also function as ___.", ["markers of taste and identity", "investments only", "school materials"], "Marcas de gosto e identidade.", "Markers of taste and identity."],
          ["The author warns that the revival ___.", ["should not be overstated", "will replace streaming", "is ending"], "Não deve ser exagerado.", "Should not be overstated."]
        ],
        { lines: [
            "Vinyl appeared to have completed its journey [[1]] mass medium to curiosity.",
            "LP sales bottomed [[2]] in 2006.",
            "Few would have predicted the [[3]].",
            "Momentum built [[4]] over the years.",
            "Vinyl outsold CDs by units [[5]] the first time since 1987.",
            "The reasons are as much cultural [[6]] acoustic.",
            "Listeners otherwise rent access [[7]] vast catalogues.",
            "Abundance can increase, rather [[8]] eliminate, the appeal of the physical."
          ],
          answers: { 1: "from", 2: "out", 3: ["comeback", "revival", "turnaround"], 4: "steadily", 5: "for", 6: "as", 7: "to", 8: "than" },
          why: {
            1: ["From X to Y.", "From X to Y."],
            2: ["Bottom out.", "Bottom out."],
            3: ["Comeback — retorno.", "Comeback."],
            4: ["Advérbio — steadily.", "Adverb — steadily."],
            5: ["For the first time.", "For the first time."],
            6: ["As much X as Y.", "As much X as Y."],
            7: ["Access to.", "Access to."],
            8: ["Rather than.", "Rather than."]
          } },
        { lines: [
            "The turntable became a [[1]] ornament.",
            "Vinyl survived as a [[2]] culture.",
            "Music is [[3]] in modern life.",
            "Records offer [[4]] that streaming lacks.",
            "Claims about better sound are [[5]].",
            "The revival should not be [[6]]."
          ],
          hint: { 1: "NOSTALGIA", 2: "NICHE", 3: "UBIQUITY", 4: "TANGIBLE", 5: "CONTEST", 6: "STATE" },
          answers: { 1: "nostalgic", 2: "niche", 3: "ubiquitous", 4: "tangibility", 5: "contested", 6: "overstated" },
          why: {
            1: ["Adjetivo — nostalgic.", "Adjective — nostalgic."],
            2: ["Substantivo como adjetivo — niche.", "Noun as modifier — niche."],
            3: ["Adjetivo — ubiquitous.", "Adjective — ubiquitous."],
            4: ["Substantivo — tangibility.", "Noun — tangibility."],
            5: ["Particípio — contested.", "Past participle — contested."],
            6: ["Over- + stated — overstated.", "Overstated."]
          } },
        { lines: [
            ["LP sales reached their lowest point in 2006.", "BOTTOMED", "LP sales [[1]] in 2006."],
            ["The reasons are cultural as well as acoustic.", "MUCH", "The reasons are [[2]] as acoustic."],
            ["The importance of the revival should not be exaggerated.", "OVERSTATED", "The revival [[3]]."],
            ["Streaming produces most of the recorded-music revenue.", "ACCOUNTS", "Streaming [[4]] recorded-music revenue."],
            ["Digital abundance can increase the appeal of the physical instead of eliminating it.", "RATHER", "Digital abundance can increase, [[5]], the appeal of the physical."]
          ],
          answers: {
            1: ["bottomed out"],
            2: ["as much cultural"],
            3: ["should not be overstated", "shouldn't be overstated"],
            4: ["accounts for most", "accounts for most of the"],
            5: ["rather than eliminate"]
          },
          why: {
            1: ["Bottom out.", "Bottom out."],
            2: ["As much X as Y.", "As much X as Y."],
            3: ["Passiva com modal.", "Modal passive."],
            4: ["Account for.", "Account for."],
            5: ["Rather than.", "Rather than."]
          } }
      ]
    },
    C1: {
      text: `
<h2>Vinyl and the value of friction</h2>
<p>Technological change is usually narrated as a sequence of replacements: each new medium renders its predecessor obsolete. The recent history of the vinyl record complicates that story. Superseded by the compact disc in the 1980s and apparently finished off by digital downloads, the LP reached its nadir in the United States in 2006, when fewer than a million copies were sold. Since then, according to the Recording Industry Association of America, vinyl revenue has risen for eighteen consecutive years. In 2022 vinyl albums outsold CDs by units for the first time since 1987, and by 2024 the format generated $1.4 billion, its highest total since 1984 and nearly three-quarters of all physical music revenue.</p>
<p>The revival is often attributed to nostalgia, but the demographic evidence suggests otherwise. A substantial share of buyers are younger listeners with no first-hand memory of vinyl's heyday, for whom the record is less a relic than a discovery. Its appeal appears to lie precisely in the qualities that digital distribution eliminated: physical presence, scarcity and friction. A record must be chosen, removed from its sleeve and played side by side; it rewards sustained attention rather than the endless skipping that streaming encourages. Its oversized artwork and liner notes restore a material dimension to an art form that has become almost entirely weightless, and its possession confers a sense of ownership absent from a subscription that merely grants access.</p>
<p>The phenomenon also has a social and economic logic. Record collections serve as public displays of taste, and the industry has learned to cultivate that impulse through limited pressings, coloured variants and exclusive editions, which turn albums into collectibles purchased by fans who may never play them. Grassroots institutions such as Record Store Day, launched in 2007, transformed independent shops from casualties of digitization into centres of a revived subculture.</p>
<p>It would be a mistake, nonetheless, to read the revival as a reversal. Streaming remains the overwhelmingly dominant source of recorded-music revenue, and vinyl's growth has been constrained by the limited capacity of pressing plants and by rising production costs. The more interesting conclusion is conceptual. Digital abundance has not abolished the desire for the physical; it has repositioned it, transforming a once-ordinary format into a deliberate choice whose value derives in part from its inconvenience. In this sense, the vinyl record offers a broader lesson about consumer culture: when access becomes frictionless, friction itself can become a source of meaning.</p>`,
      vocab: [["to narrate", "narrar"], ["to supersede", "substituir"], ["obsolete", "obsoleto"], ["nadir", "ponto mais baixo"], ["demographic", "demográfico"], ["first-hand", "de primeira mão"], ["heyday", "auge"], ["relic", "relíquia"], ["scarcity", "escassez"], ["friction", "atrito, esforço"], ["sleeve", "capa interna, envelope"], ["to reward", "recompensar"], ["weightless", "sem peso"], ["to confer", "conferir"], ["to cultivate", "cultivar"], ["impulse", "impulso"], ["pressing", "prensagem, tiragem"], ["casualty", "vítima, baixa"], ["reversal", "reversão"], ["to reposition", "reposicionar"], ["inconvenience", "inconveniência"]],
      task: {
        pt: `<p>Escreva um ensaio curto, de 250 a 300 palavras, em inglês. Pergunta: a volta do vinil é uma moda passageira impulsionada pelo marketing ou um sinal de que as pessoas querem experiências mais lentas e físicas num mundo digital?</p><p>Apresente os dois lados, use exemplos do texto, considere ao menos um contra-argumento e conclua com uma posição clara. Use registro formal.</p>`,
        en: `<p>Write a short essay of 250 to 300 words in English. Question: is the vinyl revival a passing trend driven by marketing, or a sign that people want slower, physical experiences in a digital world?</p><p>Present both sides, use examples from the text, address at least one counterargument and end with a clear position. Use a formal register.</p>` },
      about: "on whether the vinyl revival is a marketing fad or a deeper cultural shift",
      ex: [
        [
          ["The author says the vinyl story complicates the idea that ___.", ["new media simply replace old ones", "music is cultural", "streaming is popular"], "Novas mídias simplesmente substituem as antigas.", "New media simply replace old ones."],
          ["The demographic evidence suggests the revival is not mainly about ___.", ["nostalgia", "young people", "music"], "Nostalgia.", "Nostalgia."],
          ["According to the text, vinyl's appeal lies in ___.", ["presence, scarcity and friction", "low prices", "convenience"], "Presença, escassez e atrito.", "Presence, scarcity and friction."],
          ["Limited pressings and coloured variants turn albums into ___.", ["collectibles", "free products", "digital files"], "Itens de coleção.", "Collectibles."],
          ["The author says it would be a mistake to see the revival as ___.", ["a reversal of streaming's dominance", "a cultural phenomenon", "real"], "Uma reversão do domínio do streaming.", "A reversal of streaming's dominance."],
          ["The broader lesson is that when access is frictionless, ___.", ["friction can become meaningful", "people stop listening", "prices fall"], "O atrito pode ganhar significado.", "Friction can become meaningful."]
        ],
        { lines: [
            "Each new medium renders its predecessor [[1]].",
            "The LP reached [[2]] nadir in 2006.",
            "Vinyl revenue has risen [[3]] eighteen consecutive years.",
            "For young buyers, the record is less a relic [[4]] a discovery.",
            "It rewards sustained attention rather [[5]] endless skipping.",
            "Possession confers a sense of ownership absent [[6]] a subscription.",
            "Shops were transformed from casualties of digitization [[7]] centres of a subculture.",
            "Its value derives in part [[8]] its inconvenience."
          ],
          answers: { 1: "obsolete", 2: "its", 3: "for", 4: "than", 5: "than", 6: "from", 7: "into", 8: "from" },
          why: {
            1: ["Render + adjetivo — obsolete.", "Render + adjective — obsolete."],
            2: ["Possessivo — its.", "Possessive — its."],
            3: ["For + período.", "For + period."],
            4: ["Less X than Y.", "Less X than Y."],
            5: ["Rather than.", "Rather than."],
            6: ["Absent from.", "Absent from."],
            7: ["Transform from X into Y.", "Transform from X into Y."],
            8: ["Derive from.", "Derive from."]
          } },
        { lines: [
            "CDs [[1]] the LP in the 1980s.",
            "Vinyl reached its lowest point, its [[2]], in 2006.",
            "Many buyers never saw vinyl's [[3]].",
            "The record's appeal lies partly in its [[4]].",
            "Ownership [[5]] a special value on the record.",
            "Vinyl's value comes partly from its [[6]]."
          ],
          hint: { 1: "SUPERSESSION", 2: "NADIR", 3: "DAY", 4: "SCARCE", 5: "CONFERENCE", 6: "CONVENIENT" },
          answers: { 1: "superseded", 2: "nadir", 3: "heyday", 4: "scarcity", 5: "confers", 6: "inconvenience" },
          why: {
            1: ["Verbo no passado — superseded.", "Past verb — superseded."],
            2: ["Substantivo — nadir.", "Noun — nadir."],
            3: ["Hey + day — heyday.", "Heyday."],
            4: ["Substantivo — scarcity.", "Noun — scarcity."],
            5: ["Verbo — confers.", "Verb — confers."],
            6: ["In- + convenience.", "In- + convenience."]
          } },
        { lines: [
            ["Each new medium makes the previous one obsolete.", "RENDERS", "Each new medium [[1]] obsolete."],
            ["For young buyers, the record is more a discovery than a relic.", "LESS", "For young buyers, the record is [[2]] than a discovery."],
            ["Owning a record gives a sense of ownership.", "CONFERS", "Possession [[3]] ownership."],
            ["Independent shops, once victims of digitization, became centres of a subculture.", "TRANSFORMED", "Independent shops were [[4]] of digitization into centres of a subculture."],
            ["Its value comes partly from its inconvenience.", "DERIVES", "Its value [[5]] its inconvenience."]
          ],
          answers: {
            1: ["renders its predecessor", "renders the previous one"],
            2: ["less a relic"],
            3: ["confers a sense of"],
            4: ["transformed from casualties"],
            5: ["derives in part from", "derives partly from"]
          },
          why: {
            1: ["Render + objeto + adjetivo.", "Render + object + adjective."],
            2: ["Less X than Y.", "Less X than Y."],
            3: ["Confer a sense of.", "Confer a sense of."],
            4: ["Transform from X into Y.", "Transform from X into Y."],
            5: ["Derive from.", "Derive from."]
          } }
      ]
    }
  }
};
