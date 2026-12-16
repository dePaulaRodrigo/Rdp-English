export default {
  set: "banksy-shredder", area: "cultura", icon: "🎈", order: 1061, year: 2018,
  title: "The Painting That Shredded Itself",
  sub: { pt: "Banksy e a obra que se autodestruiu num leilão (2018)", en: "Banksy and the artwork that destroyed itself at auction (2018)" },
  sum: { pt: "Em outubro de 2018, segundos depois de ser vendida por pouco mais de 1 milhão de libras na casa de leilões Sotheby's, em Londres, a obra \"Garota com Balão\", de Banksy, começou a se cortar em tiras: o artista tinha escondido uma trituradora na moldura. A obra, rebatizada \"Love is in the Bin\", foi revendida em 2021 por 18,6 milhões de libras. O texto conta o episódio e discute o que ele diz sobre arte e mercado.", en: "In October 2018, seconds after being sold for just over 1 million pounds at Sotheby's auction house in London, Banksy's \"Girl with Balloon\" began cutting itself into strips: the artist had hidden a shredder in the frame. The work, renamed \"Love is in the Bin\", was resold in 2021 for 18.6 million pounds. The text tells the story and discusses what it says about art and the market." },
  tags: ["culture", "cultura", "art", "arte", "Banksy", "street art", "arte de rua", "auction", "leilão", "Sotheby's", "art market", "mercado de arte", "performance", "contemporary art", "arte contemporânea"],
  pro: "culture professional",
  about: "about Banksy's self-shredding painting",
  vocabCheck: "Check my art and culture vocabulary: tell me if any term would sound wrong or unusual to an English-speaking art critic, and suggest the standard term.",
  styleCheck: "Comment on register and style: point out phrases that sound unnatural, too informal or translated from Portuguese, and suggest how an arts magazine would phrase them.",
  sources: [
    ["Guinness World Records — Most expensive Banksy artwork sold at auction (2021)", "https://www.guinnessworldrecords.com/world-records/683001-most-expensive-banksy-artwork-sold-at-auction"],
    ["CTV News / AP — Shredded Banksy artwork sells for US$25.4 million at auction (2021)", "https://www.ctvnews.ca/lifestyle/entertainment/article/shredded-banksy-artwork-sells-for-us254-million-at-auction/"],
    ["Dazed — Banksy's self-destructing artwork breaks records in £18.6 million sale (2021)", "https://www.dazeddigital.com/art-photography/article/54512/1/banksy-self-destructing-artwork-love-is-in-the-bin-breaks-record-18-6-million"],
    ["Euronews / Reuters — Half-shredded Banksy fetches $25.4 million on return to Sotheby's (2021)", "https://www.euronews.com/2021/10/15/uk-britain-auction-banksy"],
  ],
  levels: {
    A2: {
      text: `
<h2>A surprise at the auction</h2>
<p>Banksy is a famous street artist from England. He paints on walls in cities around the world, but nobody knows his real name or his face. One of his most famous images is "Girl with Balloon": a little girl and a red balloon in the shape of a heart.</p>
<p>On 5 October 2018, a painting of "Girl with Balloon" was sold at an auction in London, at a famous company called Sotheby's. A woman bought it for about one million pounds. But a few seconds later, an alarm sounded, and the painting started to move down through the bottom of its frame. It came out in thin strips! Banksy had hidden a shredder inside the frame years before.</p>
<p>People in the room were shocked. Some took photos with their phones. The shredder stopped when half of the painting was cut. Banksy gave the work a new name: "Love is in the Bin". The buyer decided to keep it.</p>
<p>In October 2021, the same work was sold again at Sotheby's. This time the price was 18.6 million pounds — almost 18 times more! Many people thought it was funny: Banksy wanted to criticize the art market, but the market made even more money.</p>`,
      vocab: [["street artist", "artista de rua"], ["wall", "parede, muro"], ["real name", "nome verdadeiro"], ["image", "imagem"], ["balloon", "balão"], ["heart", "coração"], ["auction", "leilão"], ["to sell", "vender"], ["alarm", "alarme"], ["frame", "moldura"], ["strip", "tira"], ["to hide", "esconder"], ["shredder", "trituradora (de papel)"], ["shocked", "chocado"], ["buyer", "comprador"], ["price", "preço"], ["to criticize", "criticar"]],
      task: {
        pt: `<p>Escreva de 3 a 5 frases em inglês sobre o texto. Conte o que aconteceu no leilão de 2018 e no de 2021. Diga se você acha que a obra ficou mais ou menos interessante depois de cortada.</p><p>Use o passado: <i>sold, started, hid, decided</i>.</p>`,
        en: `<p>Write 3 to 5 sentences in English about the text. Tell what happened at the 2018 auction and at the 2021 auction. Say if you think the work became more or less interesting after it was cut.</p><p>Use the past: <i>sold, started, hid, decided</i>.</p>` },
      ex: [
        [
          ["Banksy is ___.", ["a street artist whose identity is secret", "a famous singer", "the owner of Sotheby's"], "Um artista de rua de identidade secreta.", "A street artist with a secret identity."],
          ["\"Girl with Balloon\" shows ___.", ["a girl and a heart-shaped balloon", "a man with a dog", "a city at night"], "Uma garota e um balão de coração.", "A girl and a heart-shaped balloon."],
          ["After the sale, the painting ___.", ["was partly cut into strips", "caught fire", "disappeared"], "Foi parcialmente cortada em tiras.", "Was partly cut into strips."],
          ["The shredder was hidden ___.", ["inside the frame", "under the floor", "in the wall"], "Dentro da moldura.", "Inside the frame."],
          ["In 2021, the work sold for ___.", ["18.6 million pounds", "1 million pounds", "186,000 pounds"], "18,6 milhões de libras.", "18.6 million pounds."]
        ],
        [
          ["A public sale where people offer prices is an ___.", ["auction", "alarm", "image"], "Auction — leilão.", "Auction."],
          ["The border around a picture is the ___.", ["frame", "wall", "strip"], "Frame — moldura.", "Frame."],
          ["A person who buys something is a ___.", ["buyer", "seller", "artist"], "Buyer — comprador.", "Buyer."],
          ["A long, thin piece of paper is a ___.", ["strip", "balloon", "heart"], "Strip — tira.", "Strip."],
          ["Very surprised and upset is ___.", ["shocked", "famous", "funny"], "Shocked — chocado.", "Shocked."]
        ],
        { lines: [
            "Banksy paints on [[1]] in many cities.",
            "The painting was sold at an [[2]] in London.",
            "A few seconds later, an [[3]] sounded.",
            "Banksy had hidden a shredder in the [[4]].",
            "The painting came out in thin [[5]].",
            "The [[6]] decided to keep it."
          ],
          bank: ["walls", "auction", "alarm", "frame", "strips", "buyer", "rivers", "party", "seller"],
          answers: { 1: "walls", 2: "auction", 3: "alarm", 4: "frame", 5: "strips", 6: "buyer" },
          why: {
            1: ["Walls — muros.", "Walls."],
            2: ["Auction — leilão.", "Auction."],
            3: ["Alarm — alarme.", "Alarm."],
            4: ["Frame — moldura.", "Frame."],
            5: ["Strips — tiras.", "Strips."],
            6: ["Buyer — compradora.", "Buyer."]
          } },
        { id: "past-perfect-had", title: "Had + Past Participle",
          ipt: "Escolha a forma certa: past perfect (had hidden) para o que aconteceu antes, ou passado simples (started) para o que aconteceu depois.",
          ien: "Choose the correct form: past perfect (had hidden) for what happened first, or past simple (started) for what happened later.",
          lines: [
            "Banksy [[1]] a shredder in the frame years before the auction.",
            "When the woman bought the painting, nobody [[2]] the shredder.",
            "Seconds after the sale, the painting [[3]] to move.",
            "The guests were shocked because they [[4]] anything like it before.",
            "Banksy later [[5]] a video of the event."
          ],
          opts: { 1: ["had hidden", "hides", "has hid"], 2: ["had noticed", "notices", "has noticed"], 3: ["started", "had start", "starts"], 4: ["had never seen", "never see", "have never saw"], 5: ["shared", "had share", "shares"] },
          answers: { 1: "had hidden", 2: "had noticed", 3: "started", 4: "had never seen", 5: "shared" },
          why: {
            1: ["Antes do leilão — had hidden.", "Before the auction — had hidden."],
            2: ["Até aquele momento — had noticed.", "Up to that moment — had noticed."],
            3: ["Depois da venda — started.", "After the sale — started."],
            4: ["Antes daquele momento — had never seen.", "Before then — had never seen."],
            5: ["Depois — shared.", "Later — shared."]
          } }
      ]
    },
    B1: {
      text: `
<h2>Banksy's most famous prank</h2>
<p>Banksy, the anonymous British street artist, has spent years criticizing consumer culture, war and power through stencilled images on walls. Ironically, his works have also become extremely valuable. One of the best known is "Girl with Balloon", first painted on a wall in London in 2002, which shows a girl reaching towards a red heart-shaped balloon.</p>
<p>On 5 October 2018, a framed version of the image was the last lot of an evening sale at Sotheby's in London. After a bidding contest, the auctioneer brought down the hammer at about £1.04 million, a record for the artist at the time. Almost immediately, an alarm sounded, and the canvas began sliding down through the bottom of the ornate gold frame, emerging in long strips. A shredder had been built into the frame, and it was operated by remote control. To the surprise of everyone present, the mechanism stopped halfway, leaving the top of the image intact and the bottom hanging in ribbons.</p>
<p>Banksy soon posted a video on Instagram showing how the shredder had been installed "a few years ago" in case the painting was ever put up for auction. Later, he suggested that the plan had been to shred the whole canvas. The partly destroyed work was renamed "Love is in the Bin", and the buyer, a European collector, decided to go ahead with the purchase. Many commentators argued that, rather than losing value, the work had become the first artwork in history created live during an auction.</p>
<p>Three years later, in October 2021, the same collector sold "Love is in the Bin" at Sotheby's. Its estimate was £4 million to £6 million, but after a ten-minute bidding battle the final price, including fees, was £18,582,000 — a new record for Banksy. For many observers, the story summed up a paradox: an act meant to mock the art market had made the work far more desirable to the very market it mocked.</p>`,
      vocab: [["anonymous", "anônimo"], ["consumer culture", "cultura do consumo"], ["stencilled", "feito com estêncil"], ["ironically", "ironicamente"], ["valuable", "valioso"], ["framed", "emoldurado"], ["lot", "lote (em leilão)"], ["bidding contest", "disputa de lances"], ["auctioneer", "leiloeiro"], ["to bring down the hammer", "bater o martelo"], ["canvas", "tela"], ["ornate", "ornamentado"], ["remote control", "controle remoto"], ["halfway", "na metade"], ["intact", "intacto"], ["ribbon", "fita, tira"], ["collector", "colecionador"], ["estimate", "estimativa"], ["paradox", "paradoxo"], ["to mock", "zombar"]],
      task: {
        pt: `<p>Escreva um parágrafo de 80 a 120 palavras em inglês. Explique, com as suas palavras, o que aconteceu com "Girl with Balloon" e por que o valor da obra aumentou. Termine com a sua opinião: o que Banksy fez é arte, marketing ou as duas coisas? Por quê?</p><p>Dica: use conectores como <i>however, ironically, as a result, in my opinion</i>.</p>`,
        en: `<p>Write a paragraph of 80 to 120 words in English. Explain, in your own words, what happened to "Girl with Balloon" and why the work's value increased. End with your opinion: is what Banksy did art, marketing or both? Why?</p><p>Tip: use linking words such as <i>however, ironically, as a result, in my opinion</i>.</p>` },
      ex: [
        [
          ["Banksy's works are often critical of ___.", ["consumer culture, war and power", "nature", "sports"], "Consumo, guerra e poder.", "Consumer culture, war and power."],
          ["The shredder was operated ___.", ["by remote control", "by the auctioneer", "by the buyer"], "Por controle remoto.", "By remote control."],
          ["The mechanism stopped ___.", ["halfway", "at the beginning", "after cutting everything"], "Na metade.", "Halfway."],
          ["According to commentators, the work became ___.", ["the first artwork created live at an auction", "worthless", "a fake"], "A primeira obra criada ao vivo num leilão.", "The first artwork created live at an auction."],
          ["The paradox is that the act meant to mock the market ___.", ["made the work more desirable to it", "destroyed the market", "was ignored"], "Tornou a obra mais desejada pelo mercado.", "Made the work more desirable."]
        ],
        { title: "Art Vocabulary in Context",
          lines: [
            "Banksy's identity is still [[1]].",
            "The painting was the last [[2]] of the evening.",
            "The [[3]] brought down the hammer at £1.04 million.",
            "The [[4]] slid down through the frame.",
            "The top of the image remained [[5]].",
            "The price was much higher than the [[6]]."
          ],
          bank: ["anonymous", "lot", "auctioneer", "canvas", "intact", "estimate", "famous", "buyer", "destroyed"],
          answers: { 1: "anonymous", 2: "lot", 3: "auctioneer", 4: "canvas", 5: "intact", 6: "estimate" },
          why: {
            1: ["Anonymous — anônimo.", "Anonymous."],
            2: ["Lot — lote.", "Lot."],
            3: ["Auctioneer — leiloeiro.", "Auctioneer."],
            4: ["Canvas — tela.", "Canvas."],
            5: ["Intact — intacto.", "Intact."],
            6: ["Estimate — estimativa.", "Estimate."]
          } },
        { lines: [
            "Banksy's works are extremely [[1]].",
            "[[2]], the critic of the market became rich from it.",
            "The frame was very [[3]].",
            "The shredding was a complete [[4]] for the guests.",
            "The work became more [[5]] after the event.",
            "The story is a perfect [[6]]."
          ],
          hint: { 1: "VALUE", 2: "IRONIC", 3: "ORNAMENT", 4: "SURPRISING", 5: "DESIRE", 6: "PARADOXICAL" },
          answers: { 1: "valuable", 2: "Ironically", 3: "ornate", 4: "surprise", 5: "desirable", 6: "paradox" },
          why: {
            1: ["Adjetivo — valuable.", "Adjective — valuable."],
            2: ["Advérbio — Ironically.", "Adverb — Ironically."],
            3: ["Adjetivo — ornate.", "Adjective — ornate."],
            4: ["Substantivo — surprise.", "Noun — surprise."],
            5: ["Adjetivo — desirable.", "Adjective — desirable."],
            6: ["Substantivo — paradox.", "Noun — paradox."]
          } },
        [
          ["Installing the shredder \"in case\" the work was auctioned suggests Banksy ___.", ["planned the protest carefully", "acted by accident", "worked for Sotheby's"], "Planejou o protesto com cuidado.", "Planned the protest carefully."],
          ["The buyer's decision to keep the work suggests she ___.", ["saw new value in it", "was forced to", "did not notice the damage"], "Viu um novo valor nela.", "Saw new value in it."],
          ["The 2021 price shows that the market ___.", ["valued the story behind the work", "rejected Banksy", "only values perfect objects"], "Valorizou a história por trás da obra.", "Valued the story behind the work."],
          ["The text's tone towards the art market is ___.", ["ironic", "angry", "admiring"], "Irônico.", "Ironic."]
        ]
      ]
    },
    B2: {
      text: `
<h2>Art, prank and paradox</h2>
<p>Few moments in the recent history of art have been replayed as often as the seconds that followed the fall of the hammer at Sotheby's in London on 5 October 2018. The lot was "Girl with Balloon", a framed version of one of Banksy's most reproduced images — a small girl reaching for a heart-shaped red balloon — and the winning bid, at just over £1 million, matched the artist's auction record. Then an alarm sounded inside the frame and the canvas began to descend through its base, emerging below in neat vertical strips, while the startled audience reached for their phones.</p>
<p>The intervention had been prepared long in advance. Banksy released footage showing a shredder concealed in the bulky gilt frame and later claimed that the device had been meant to destroy the picture entirely; it jammed halfway, leaving the balloon intact above a fringe of shredded canvas. The anonymous artist, whose stencilled works have long satirized consumerism and the commodification of protest, framed the act as a gesture against the art market — and Sotheby's, which denied any prior knowledge, found itself both the target and the stage of the performance.</p>
<p>What happened next turned the gesture on its head. The buyer, a European collector, chose to complete the purchase, and Banksy's authentication body certified the altered work under a new title, "Love is in the Bin". Critics quickly argued that the object had not been damaged so much as transformed: it now embodied its own creation story, an artwork completed in the very saleroom it was meant to subvert. When it returned to Sotheby's in October 2021 with an estimate of £4–6 million, it sold after a protracted bidding war for £18.58 million including fees, roughly eighteen times its earlier price and a record for the artist.</p>
<p>The episode is often cited as evidence of the art market's capacity to absorb dissent. A protest designed to mock the conversion of art into commodities was itself converted, with remarkable speed, into one of the most valuable commodities of its kind. Whether Banksy anticipated this outcome or not, the story raises an uncomfortable question for any artist who seeks to critique the system: can a critique delivered inside the auction room escape becoming part of the spectacle it attacks?</p>`,
      vocab: [["to replay", "reprisar"], ["fall of the hammer", "batida do martelo"], ["reproduced", "reproduzido"], ["winning bid", "lance vencedor"], ["to descend", "descer"], ["startled", "assustado"], ["intervention", "intervenção"], ["footage", "imagens (de vídeo)"], ["concealed", "escondido"], ["bulky", "volumoso"], ["gilt", "dourado"], ["to jam", "emperrar"], ["fringe", "franja"], ["to satirize", "satirizar"], ["commodification", "mercantilização"], ["authentication body", "órgão de autenticação"], ["to embody", "encarnar"], ["to subvert", "subverter"], ["protracted", "prolongado"], ["dissent", "dissidência, protesto"], ["spectacle", "espetáculo"]],
      task: {
        pt: `<p>Escreva de 150 a 200 palavras em inglês, em dois parágrafos.</p><ol><li>Conte, como num artigo de revista de arte, o que aconteceu em 2018 e em 2021.</li><li>Responda à pergunta final do texto: uma crítica feita dentro do leilão pode escapar de virar parte do espetáculo? Justifique.</li></ol>`,
        en: `<p>Write 150 to 200 words in English, in two paragraphs.</p><ol><li>Tell, as in an art magazine article, what happened in 2018 and in 2021.</li><li>Answer the text's final question: can a critique delivered inside the auction room escape becoming part of the spectacle? Justify your view.</li></ol>` },
      ex: [
        [
          ["The winning bid in 2018 ___.", ["matched Banksy's auction record", "was a new world record", "was very low"], "Igualou o recorde de Banksy em leilão.", "Matched Banksy's record."],
          ["According to Banksy, the shredder was meant to ___.", ["destroy the whole picture", "cut only the balloon", "make noise only"], "Destruir a obra inteira.", "Destroy the whole picture."],
          ["Sotheby's was both ___ of the performance.", ["the target and the stage", "the author and the buyer", "the critic and the victim"], "O alvo e o palco.", "The target and the stage."],
          ["Critics argued that the work had been ___.", ["transformed rather than damaged", "ruined", "copied"], "Transformada, não danificada.", "Transformed rather than damaged."],
          ["The episode is cited as evidence that the art market can ___.", ["absorb dissent", "be destroyed by protest", "ignore artists"], "Absorver protestos.", "Absorb dissent."]
        ],
        { lines: [
            "Few moments have been replayed as often [[1]] those seconds.",
            "The girl is reaching [[2]] a heart-shaped balloon.",
            "The intervention had been prepared long [[3]] advance.",
            "The device jammed [[4]], leaving the balloon intact.",
            "Sotheby's denied any prior knowledge [[5]] the plan.",
            "The object had not been damaged so much [[6]] transformed.",
            "It sold for roughly eighteen times its earlier [[7]].",
            "Can a critique escape becoming part [[8]] the spectacle it attacks?"
          ],
          answers: { 1: "as", 2: "for", 3: "in", 4: "halfway", 5: "of", 6: "as", 7: "price", 8: "of" },
          why: {
            1: ["As often as.", "As often as."],
            2: ["Reach for.", "Reach for."],
            3: ["In advance.", "In advance."],
            4: ["Halfway — na metade.", "Halfway."],
            5: ["Knowledge of.", "Knowledge of."],
            6: ["Not X so much as Y.", "Not X so much as Y."],
            7: ["Price — preço.", "Price."],
            8: ["Part of.", "Part of."]
          } },
        { lines: [
            "The audience was completely [[1]].",
            "The shredder was [[2]] in the frame.",
            "Banksy's works [[3]] consumerism.",
            "Critics attack the [[4]] of art.",
            "The second auction involved a [[5]] bidding war.",
            "The market proved able to absorb [[6]]."
          ],
          hint: { 1: "STARTLE", 2: "CONCEAL", 3: "SATIRE", 4: "COMMODITY", 5: "PROTRACT", 6: "DISSENTING" },
          answers: { 1: "startled", 2: "concealed", 3: "satirize", 4: "commodification", 5: "protracted", 6: "dissent" },
          why: {
            1: ["Particípio — startled.", "Past participle — startled."],
            2: ["Particípio — concealed.", "Past participle — concealed."],
            3: ["Verbo — satirize.", "Verb — satirize."],
            4: ["Substantivo — commodification.", "Noun — commodification."],
            5: ["Adjetivo — protracted.", "Adjective — protracted."],
            6: ["Substantivo — dissent.", "Noun — dissent."]
          } },
        { lines: [
            ["Banksy prepared the intervention a long time before.", "ADVANCE", "The intervention had been prepared [[1]]."],
            ["The work was transformed rather than damaged.", "MUCH", "The work had not been damaged [[2]] transformed."],
            ["Sotheby's said it had not known about the plan.", "DENIED", "Sotheby's [[3]] knowledge of the plan."],
            ["What happened next completely reversed the gesture.", "HEAD", "What happened next turned the gesture [[4]]."],
            ["The work now represents the story of its own creation.", "EMBODIES", "The work now [[5]] creation story."]
          ],
          answers: {
            1: ["long in advance", "well in advance"],
            2: ["so much as"],
            3: ["denied any prior", "denied any"],
            4: ["on its head"],
            5: ["embodies its own"]
          },
          why: {
            1: ["In advance.", "In advance."],
            2: ["Not X so much as Y.", "Not X so much as Y."],
            3: ["Deny + objeto.", "Deny + object."],
            4: ["Turn on its head.", "Turn on its head."],
            5: ["Embody — encarnar.", "Embody."]
          } }
      ]
    },
    C1: {
      text: `
<h2>Love is in the Bin and the market's appetite for dissent</h2>
<p>The history of avant-garde art is in part a history of gestures against the institutions that sustain it — and of those institutions' remarkable capacity to absorb them. Banksy's intervention at Sotheby's in London on 5 October 2018 supplied a particularly vivid illustration. Seconds after the auctioneer's hammer fell on "Girl with Balloon" at just over £1 million, a shredder concealed within the ornate frame began drawing the canvas downwards, disgorging it in strips before an audience whose disbelief was captured on dozens of phones. The mechanism halted midway, leaving the red balloon suspended above a curtain of shredded canvas.</p>
<p>The artist's subsequent account emphasized intent. Footage released online showed the device being built into the frame years earlier, and Banksy later indicated that the canvas was meant to be destroyed in its entirety. For an artist whose stencilled imagery has long lampooned consumerism and the commercialization of rebellion, the target was evident: the auction house, emblem of art's transformation into a financial asset. Sotheby's insisted it had been unaware of the plan, an assertion that did little to dispel speculation about complicity.</p>
<p>The aftermath inverted the gesture's apparent logic. Rather than withdrawing, the buyer completed the purchase, and Banksy's authentication body certified the work under a new title, "Love is in the Bin". Commentators were quick to recast the destruction as creation: the object now incorporated the record of its own making, a work brought into being in the very saleroom it purported to repudiate. That reading was ratified emphatically in October 2021, when the piece returned to Sotheby's with an estimate of £4–6 million and sold, after a sustained bidding contest, for £18.58 million including the buyer's premium — about eighteen times its 2018 price and an auction record for the artist.</p>
<p>The episode lends itself to competing interpretations. Sceptics see confirmation that the contemporary market commodifies everything, including critiques of commodification, and that an artist operating at Banksy's level of celebrity can no longer stand outside the system he satirizes. Others regard the work as a knowing exploration of precisely that bind, its value deriving not from defeating the market but from staging, publicly and irreversibly, the market's power to convert opposition into price. Either way, "Love is in the Bin" has become less an object than an argument — one whose force lies in the fact that it cannot be settled.</p>`,
      vocab: [["avant-garde", "vanguarda"], ["to sustain", "sustentar"], ["vivid", "vívido"], ["to disgorge", "expelir"], ["disbelief", "incredulidade"], ["midway", "no meio do caminho"], ["intent", "intenção"], ["in its entirety", "por inteiro"], ["to lampoon", "ridicularizar"], ["emblem", "emblema"], ["financial asset", "ativo financeiro"], ["assertion", "afirmação"], ["to dispel", "dissipar"], ["complicity", "cumplicidade"], ["to recast", "reformular"], ["to purport", "pretender"], ["to repudiate", "repudiar"], ["to ratify", "ratificar"], ["buyer's premium", "comissão do comprador"], ["bind", "dilema, impasse"], ["irreversibly", "irreversivelmente"]],
      task: {
        pt: `<p>Escreva um ensaio curto, de 250 a 300 palavras, em inglês. Pergunta: a obra "Love is in the Bin" é uma crítica eficaz ao mercado de arte ou uma prova de que o mercado sempre vence?</p><p>Apresente os dois lados, use exemplos do texto, considere ao menos um contra-argumento e conclua com uma posição clara. Use registro formal.</p>`,
        en: `<p>Write a short essay of 250 to 300 words in English. Question: is "Love is in the Bin" an effective critique of the art market, or proof that the market always wins?</p><p>Present both sides, use examples from the text, address at least one counterargument and end with a clear position. Use a formal register.</p>` },
      about: "on whether Banksy's shredded work critiques the market or proves it always wins",
      ex: [
        [
          ["The author says avant-garde art history includes ___.", ["gestures against institutions and their absorption", "only museum exhibitions", "the end of auctions"], "Gestos contra instituições e sua absorção.", "Gestures against institutions and their absorption."],
          ["Banksy's target was ___.", ["the auction house as a symbol of art as an asset", "the buyer personally", "street artists"], "A casa de leilões como símbolo da arte como ativo.", "The auction house as a symbol."],
          ["Sotheby's claim of ignorance ___.", ["did little to dispel suspicion", "was proved true", "was never made"], "Pouco dissipou as suspeitas.", "Did little to dispel suspicion."],
          ["Commentators recast the destruction as ___.", ["creation", "vandalism", "a mistake"], "Criação.", "Creation."],
          ["Sceptics believe that Banksy ___.", ["can no longer stand outside the system", "defeated the market", "was paid by Sotheby's"], "Não consegue mais ficar fora do sistema.", "Can no longer stand outside the system."],
          ["The author concludes that the work is best seen as ___.", ["an unresolved argument", "a failed prank", "a simple object"], "Um argumento sem resolução.", "An unresolved argument."]
        ],
        { lines: [
            "History records the institutions' capacity [[1]] absorb such gestures.",
            "The mechanism halted [[2]], leaving the balloon intact.",
            "The canvas was meant to be destroyed in its [[3]].",
            "The assertion did little [[4]] dispel speculation.",
            "Rather [[5]] withdrawing, the buyer completed the purchase.",
            "The work was brought into being in the saleroom it purported [[6]] repudiate.",
            "The episode lends [[7]] to competing interpretations.",
            "Its value derives not from defeating the market but [[8]] staging its power."
          ],
          answers: { 1: "to", 2: "midway", 3: "entirety", 4: "to", 5: "than", 6: "to", 7: "itself", 8: "from" },
          why: {
            1: ["Capacity to.", "Capacity to."],
            2: ["Midway — no meio.", "Midway."],
            3: ["In its entirety.", "In its entirety."],
            4: ["Do little to.", "Do little to."],
            5: ["Rather than.", "Rather than."],
            6: ["Purport to.", "Purport to."],
            7: ["Lend itself to.", "Lend itself to."],
            8: ["Not from X but from Y.", "Not from X but from Y."]
          } },
        { lines: [
            "The audience watched in total [[1]].",
            "Banksy's stated [[2]] was to destroy the work.",
            "Some suspected Sotheby's [[3]].",
            "The buyer's decision [[4]] the gesture's logic.",
            "The 2021 sale [[5]] that reading.",
            "The process is [[6]]: it cannot be undone."
          ],
          hint: { 1: "BELIEF", 2: "INTEND", 3: "COMPLICIT", 4: "VERSE", 5: "RATIFICATION", 6: "REVERSE" },
          answers: { 1: "disbelief", 2: "intent", 3: "complicity", 4: "inverted", 5: "ratified", 6: "irreversible" },
          why: {
            1: ["Dis- + belief — disbelief.", "Disbelief."],
            2: ["Substantivo — intent.", "Noun — intent."],
            3: ["Substantivo — complicity.", "Noun — complicity."],
            4: ["In- + verted — inverted.", "Inverted."],
            5: ["Verbo no passado — ratified.", "Past verb — ratified."],
            6: ["Ir- + reversible — irreversible.", "Irreversible."]
          } },
        { lines: [
            ["The statement hardly removed the suspicion of complicity.", "DISPEL", "The statement did [[1]] the suspicion of complicity."],
            ["The buyer completed the purchase instead of withdrawing.", "RATHER", "[[2]], the buyer completed the purchase."],
            ["The episode is open to competing interpretations.", "LENDS", "The episode [[3]] competing interpretations."],
            ["The artist meant to destroy the whole canvas.", "ENTIRETY", "The canvas was meant to be destroyed [[4]]."],
            ["The work is more an argument than an object.", "LESS", "The work has become [[5]] than an argument."]
          ],
          answers: {
            1: ["little to dispel"],
            2: ["Rather than withdrawing", "Rather than withdraw"],
            3: ["lends itself to"],
            4: ["in its entirety"],
            5: ["less an object"]
          },
          why: {
            1: ["Do little to.", "Do little to."],
            2: ["Rather than + -ing.", "Rather than + -ing."],
            3: ["Lend itself to.", "Lend itself to."],
            4: ["In its entirety.", "In its entirety."],
            5: ["Less X than Y.", "Less X than Y."]
          } }
      ]
    }
  }
};
