export default {
  set: "impressionism-1874", area: "cultura", icon: "🎨", order: 521, year: 1874,
  title: "An Impression of Sunrise",
  sub: { pt: "A primeira exposição impressionista (Paris, 1874)", en: "The first Impressionist exhibition (Paris, 1874)" },
  sum: { pt: "Em 15 de abril de 1874, um grupo de artistas recusados ou cansados do Salão oficial abriu sua própria exposição no antigo estúdio do fotógrafo Nadar, em Paris. Um crítico zombou de um quadro de Monet chamado \"Impressão, nascer do sol\" e chamou os artistas de \"impressionistas\". O apelido pegou — e o movimento mudou a pintura e a forma como os artistas expõem e vendem o seu trabalho.", en: "On April 15, 1874, a group of artists who had been rejected by, or were tired of, the official Salon opened their own exhibition in the former studio of the photographer Nadar in Paris. A critic mocked a painting by Monet called \"Impression, Sunrise\" and called the artists \"Impressionists\". The nickname stuck — and the movement changed painting and the way artists exhibit and sell their work." },
  tags: ["culture", "cultura", "art", "arte", "painting", "pintura", "Impressionism", "Impressionismo", "Monet", "Renoir", "Degas", "Morisot", "Paris", "exhibition", "exposição", "Salon", "Salão"],
  pro: "artist, curator or art teacher",
  about: "about the first Impressionist exhibition",
  vocabCheck: "Check my art vocabulary: tell me if any term would sound wrong or unusual to an English-speaking curator or art critic, and suggest the standard term.",
  styleCheck: "Comment on register and style: point out phrases that sound unnatural, too informal or translated from Portuguese, and suggest how an art magazine would phrase them.",
  sources: [
    ["Paris 1874: Inventer l'impressionnisme (Musée d'Orsay)", "https://www.musee-orsay.fr/fr/programme/agenda/expositions/presentation/paris-1874-inventer-limpressionnisme"],
    ["Birth of Impressionism Explored in Exhibition at Musée d'Orsay and National Gallery of Art (NGA press release)", "https://www.nga.gov/press/exhibitions/exhibitions-2024/5649.html"],
    ["The Day that Launched the Avant Gardes: Revisiting the First Impressionist Exhibition (Sotheby's)", "https://www.sothebys.com/en/articles/the-day-that-launched-the-avant-gardes-revisiting-the-first-impressionist-exhibition"],
    ["Monet timeline (National Gallery of Victoria)", "https://ngv.vic.gov.au/monet-timeline/lightboxesweb/7-7.php"],
  ],
  levels: {
    A2: {
      text: `
<h2>A new kind of painting</h2>
<p>In the 1800s, the most important art show in France was the Salon, in Paris. A jury chose the paintings. The jury liked big, serious pictures of history, religion and myths, painted with smooth, careful brushstrokes. Many young painters didn't paint like that, and the jury often rejected their work.</p>
<p>So, in 1874, a group of about thirty artists decided to organize their own exhibition. The group included Claude Monet, Pierre-Auguste Renoir, Edgar Degas, Camille Pissarro, Paul Cézanne and Berthe Morisot. They rented the old studio of a famous photographer, Nadar, on a busy street in Paris. The show opened on April 15, 1874.</p>
<p>Their paintings were different. They showed modern life: streets, cafés, dancers, gardens and the sea. They used bright colors and quick, visible brushstrokes. They often painted outside, to capture the light at a particular moment.</p>
<p>One painting by Monet showed a port in the morning, with a red-orange sun over the water. Its name was "Impression, Sunrise". A critic, Louis Leroy, wrote a funny, negative article and called the artists "Impressionists". He wanted to insult them, but the name stuck. Today, Impressionist paintings are among the most popular in the world.</p>`,
      vocab: [["art show", "exposição de arte"], ["jury", "júri"], ["painting", "quadro, pintura"], ["smooth", "liso, suave"], ["brushstroke", "pincelada"], ["to reject", "rejeitar"], ["exhibition", "exposição"], ["to rent", "alugar"], ["studio", "estúdio, ateliê"], ["bright", "vivo, brilhante"], ["visible", "visível"], ["to capture", "capturar"], ["sunrise", "nascer do sol"], ["critic", "crítico"], ["to insult", "insultar"]],
      task: {
        pt: `<p>Escreva de 3 a 5 frases em inglês sobre o texto. Responda: por que os artistas organizaram a própria exposição? Como eram as pinturas deles? Você prefere arte tradicional ou moderna? Qual é o seu artista ou quadro favorito?</p><p>Use o passado simples e <i>because</i>.</p>`,
        en: `<p>Write 3 to 5 sentences in English about the text. Answer: why did the artists organize their own exhibition? What were their paintings like? Do you prefer traditional or modern art? Who is your favorite artist, or what is your favorite painting?</p><p>Use the past simple and <i>because</i>.</p>` },
      ex: [
        [
          ["The Salon jury liked paintings of ___.", ["history, religion and myths", "streets and cafés", "photographs"], "História, religião e mitos.", "History, religion and myths."],
          ["The 1874 exhibition was in the old studio of ___.", ["a photographer", "a king", "a museum"], "Um fotógrafo.", "A photographer."],
          ["The Impressionists painted ___.", ["modern life with bright colors", "only portraits of kings", "in black and white"], "Vida moderna com cores vivas.", "Modern life with bright colors."],
          ["\"Impression, Sunrise\" was painted by ___.", ["Monet", "Leroy", "Nadar"], "Monet.", "Monet."],
          ["The critic Louis Leroy wanted to ___ the artists.", ["insult", "help", "pay"], "Insultar.", "Insult."]
        ],
        [
          ["A group of people who choose the winners is a ___.", ["jury", "studio", "critic"], "Jury — júri.", "Jury."],
          ["One movement of the brush on a painting is a ___.", ["brushstroke", "sunrise", "studio"], "Brushstroke — pincelada.", "Brushstroke."],
          ["To pay money to use a place for some time is to ___ it.", ["rent", "reject", "capture"], "Rent — alugar.", "Rent."],
          ["A person who writes opinions about art is a ___.", ["critic", "painter", "photographer"], "Critic — crítico.", "Critic."],
          ["The moment when the sun appears in the morning is ___.", ["sunrise", "sunset", "midnight"], "Sunrise — nascer do sol.", "Sunrise."]
        ],
        { lines: [
            "The Salon [[1]] often rejected young painters.",
            "In 1874, about thirty artists organized their own [[2]].",
            "They painted modern life with [[3]] colors and quick [[4]].",
            "A [[5]] called them \"Impressionists\" to insult them, but the name [[6]]."
          ],
          bank: ["jury", "exhibition", "bright", "brushstrokes", "critic", "stuck", "dark", "doctor", "disappeared"],
          answers: { 1: "jury", 2: "exhibition", 3: "bright", 4: "brushstrokes", 5: "critic", 6: "stuck" },
          why: {
            1: ["Jury — júri.", "Jury."],
            2: ["Exhibition — exposição.", "Exhibition."],
            3: ["Bright colors — cores vivas.", "Bright colors."],
            4: ["Brushstrokes — pinceladas.", "Brushstrokes."],
            5: ["Critic — crítico.", "Critic."],
            6: ["The name stuck — o nome pegou.", "The name stuck."]
          } },
        { id: "adjective-order", title: "Describing Paintings: Adjectives",
          ipt: "Escolha a forma correta. Em inglês, o adjetivo vem antes do substantivo e não vai para o plural: bright colors (não \"colors brights\").",
          ien: "Choose the correct form. In English, adjectives come before the noun and have no plural form: bright colors (not \"colors brights\").",
          lines: [
            "The Impressionists used [[1]].",
            "They painted [[2]].",
            "The Salon preferred [[3]] pictures.",
            "Monet painted a [[4]] over the water.",
            "The critic wrote a [[5]] article."
          ],
          opts: { 1: ["bright colors", "colors bright", "brights colors"], 2: ["modern streets", "streets moderns", "moderns streets"], 3: ["big, serious", "bigs, serious", "serious bigs"], 4: ["red sun", "sun red", "reds sun"], 5: ["negative", "negatives", "negativing"] },
          answers: { 1: "bright colors", 2: "modern streets", 3: "big, serious", 4: "red sun", 5: "negative" },
          why: {
            1: ["Adjetivo antes, sem plural.", "Adjective first, no plural."],
            2: ["Modern streets.", "Modern streets."],
            3: ["Adjetivos sem -s.", "No -s on adjectives."],
            4: ["Red sun.", "Red sun."],
            5: ["A negative article.", "A negative article."]
          } }
      ]
    },
    B1: {
      text: `
<h2>1874: the exhibition that gave Impressionism its name</h2>
<p>In nineteenth-century France, an artist's career depended largely on the Salon, the huge official exhibition held in Paris. Its jury, linked to the Academy of Fine Arts, favored large historical, religious and mythological scenes painted with a smooth, polished finish. Painters whose work was rejected found it hard to attract buyers or critics.</p>
<p>By the early 1870s, a group of younger artists had grown frustrated with this system. Instead of continuing to submit work to the jury, they founded an independent association, with a long and neutral name: the "Anonymous Society of Painters, Sculptors, Printmakers, etc." On April 15, 1874, they opened their first exhibition in the former studio of the photographer Nadar, at 35 Boulevard des Capucines, near the new opera house. About thirty artists took part, among them Claude Monet, Pierre-Auguste Renoir, Edgar Degas, Camille Pissarro, Alfred Sisley, Paul Cézanne and Berthe Morisot, the only woman in the core group. The show ran for a month, two weeks before the official Salon opened.</p>
<p>Many visitors were puzzled. Instead of heroic subjects, the paintings showed everyday modern life: boulevards full of people, dancers practicing, families in gardens, boats on the river. The artists often worked outdoors, using bright, unmixed colors and loose brushstrokes to capture changing light and atmosphere. To many critics, the pictures looked unfinished.</p>
<p>One of them, Louis Leroy, published a satirical review in the magazine <i>Le Charivari</i>, inspired by the title of Monet's painting <i>Impression, Sunrise</i>, which showed the port of Le Havre in morning mist. He mockingly called the group "Impressionists". The artists eventually adopted the label themselves. The exhibition was not a commercial success, but over the following decade the group held seven more shows, and its independent model — artists organizing their own exhibitions and selling through dealers — helped transform the art world.</p>`,
      vocab: [["career", "carreira"], ["Academy of Fine Arts", "Academia de Belas-Artes"], ["to favor", "favorecer"], ["polished", "polido, acabado"], ["finish", "acabamento"], ["frustrated", "frustrado"], ["to submit", "submeter, enviar"], ["printmaker", "gravurista"], ["former", "antigo, ex-"], ["core group", "grupo principal"], ["puzzled", "confuso, intrigado"], ["outdoors", "ao ar livre"], ["unmixed", "puro, não misturado"], ["loose", "solto"], ["satirical", "satírico"], ["mist", "névoa"], ["mockingly", "zombeteiramente"], ["dealer", "marchand, negociante de arte"]],
      task: {
        pt: `<p>Escreva um parágrafo de 80 a 120 palavras em inglês. Explique, com as suas palavras, por que os impressionistas decidiram expor fora do Salão e o que havia de novo nas pinturas deles. Depois compare com o mundo atual: como artistas independentes mostram e vendem seu trabalho hoje?</p><p>Dica: use <i>instead of + -ing</i> e <i>unlike</i>.</p>`,
        en: `<p>Write a paragraph of 80 to 120 words in English. Explain, in your own words, why the Impressionists decided to exhibit outside the Salon and what was new in their paintings. Then compare with today: how do independent artists show and sell their work now?</p><p>Tip: use <i>instead of + -ing</i> and <i>unlike</i>.</p>` },
      ex: [
        [
          ["The Salon jury preferred paintings with ___.", ["a smooth, polished finish", "loose brushstrokes", "modern subjects"], "Acabamento liso e polido.", "A smooth, polished finish."],
          ["The group's association had a name that was ___.", ["long and neutral", "short and aggressive", "in English"], "Longo e neutro.", "Long and neutral."],
          ["Berthe Morisot was ___.", ["the only woman in the core group", "the jury president", "a photographer"], "A única mulher do grupo principal.", "The only woman in the core group."],
          ["Many critics thought the paintings looked ___.", ["unfinished", "too realistic", "too dark"], "Inacabadas.", "Unfinished."],
          ["The group's independent model involved ___.", ["organizing their own shows and selling through dealers", "working only for the state", "stopping painting"], "Organizar mostras e vender por marchands.", "Own shows and dealers."]
        ],
        { title: "Art Vocabulary in Context",
          lines: [
            "The jury favored a smooth, polished [[1]].",
            "The artists stopped trying to [[2]] work to the jury.",
            "The show was in Nadar's [[3]] studio.",
            "Many visitors were [[4]] by the new style.",
            "They used bright, unmixed colors and [[5]] brushstrokes.",
            "Leroy wrote a [[6]] review."
          ],
          bank: ["finish", "submit", "former", "puzzled", "loose", "satirical", "start", "steal", "boring"],
          answers: { 1: "finish", 2: "submit", 3: "former", 4: "puzzled", 5: "loose", 6: "satirical" },
          why: {
            1: ["Finish — acabamento.", "Finish."],
            2: ["Submit — enviar.", "Submit."],
            3: ["Former — antigo.", "Former."],
            4: ["Puzzled — intrigados.", "Puzzled."],
            5: ["Loose — soltas.", "Loose."],
            6: ["Satirical — satírica.", "Satirical."]
          } },
        { lines: [
            "The young artists were [[1]] with the system.",
            "They founded an [[2]] association.",
            "The paintings showed [[3]] modern life.",
            "The artists worked [[4]].",
            "Leroy used the word [[5]].",
            "The show was not a [[6]] success."
          ],
          hint: { 1: "FRUSTRATE", 2: "DEPEND", 3: "DAY", 4: "DOOR", 5: "MOCK", 6: "COMMERCE" },
          answers: { 1: "frustrated", 2: "independent", 3: "everyday", 4: "outdoors", 5: "mockingly", 6: "commercial" },
          why: {
            1: ["Adjetivo -ed — frustrated.", "-ed adjective — frustrated."],
            2: ["In- + depend + -ent.", "In- + depend + -ent."],
            3: ["Every + day — everyday (adjetivo).", "Everyday (adjective)."],
            4: ["Out + doors — outdoors.", "Outdoors."],
            5: ["Advérbio — mockingly.", "Adverb — mockingly."],
            6: ["Adjetivo — commercial.", "Adjective — commercial."]
          } },
        [
          ["Opening two weeks before the Salon probably helped the group ___.", ["attract attention first", "avoid all visitors", "join the Salon"], "Atrair atenção primeiro.", "Attract attention first."],
          ["Painting outdoors helped the artists ___.", ["capture changing light", "work faster indoors", "copy photographs"], "Capturar a luz em mudança.", "Capture changing light."],
          ["The fact that the artists adopted Leroy's label shows that ___.", ["an insult can become an identity", "they agreed with his criticism", "they had no other name"], "Um insulto pode virar identidade.", "An insult can become an identity."],
          ["The text suggests the exhibition's long-term importance was ___.", ["its new model for artists' careers", "its sales", "its location"], "O novo modelo para carreiras.", "Its new career model."]
        ]
      ]
    },
    B2: {
      text: `
<h2>Paris, 1874: how an independent exhibition reinvented the art world</h2>
<p>For much of the nineteenth century, the route to artistic success in France ran through the Salon, an enormous annual or biennial exhibition whose jury, closely tied to the Académie des Beaux-Arts, upheld a hierarchy of genres crowned by history painting. Landscapes and scenes of contemporary life ranked lower, and a smooth, highly finished surface was taken as evidence of skill. Rejection by the jury could leave an artist without critical attention or buyers, and in the 1860s the number of refused works had grown large enough to provoke a special "Salon des Refusés".</p>
<p>In 1873 a loose alliance of painters, including Claude Monet, Pierre-Auguste Renoir, Edgar Degas, Camille Pissarro, Alfred Sisley and Berthe Morisot, decided to bypass the system altogether. They formed a cooperative with deliberately neutral branding — the Société anonyme des artistes peintres, sculpteurs, graveurs, etc. — and on April 15, 1874, opened an exhibition in the former studio of the photographer Nadar on the Boulevard des Capucines, a prominent address near the new Opéra. Some thirty artists participated, hanging around 200 works, and the month-long show opened shortly before the official Salon, ensuring that it could not be dismissed as a mere collection of rejects.</p>
<p>What visitors encountered was a range of approaches rather than a unified style, but several features stood out: subjects drawn from modern Parisian life and the surrounding countryside; a preference for painting outdoors; bright, often unblended colour; and visible, broken brushwork intended to convey the fleeting effects of light. To many observers, these canvases looked like sketches. The critic Louis Leroy, writing in the satirical journal <i>Le Charivari</i>, seized on the title of Monet's harbour view <i>Impression, Sunrise</i> and dubbed the exhibitors "Impressionists" — a term meant as ridicule that the artists themselves eventually embraced.</p>
<p>Financially, the exhibition disappointed, and the cooperative was dissolved within the year. Its significance lay elsewhere. Over the next twelve years the group mounted eight exhibitions in all, establishing the model of artist-organized shows that would be adopted by successive avant-gardes. Combined with the growing power of private dealers such as Paul Durand-Ruel, it helped shift authority from academic juries to a market of collectors, critics and galleries — a structure that, for better or worse, still shapes the art world today. A major anniversary exhibition at the Musée d'Orsay in 2024 sought to restore the complexity of that first show, placing the famous names alongside the lesser-known artists who exhibited with them.</p>`,
      vocab: [["to uphold", "manter, defender"], ["hierarchy of genres", "hierarquia dos gêneros"], ["highly finished", "com acabamento refinado"], ["to provoke", "provocar"], ["alliance", "aliança"], ["to bypass", "contornar"], ["cooperative", "cooperativa"], ["branding", "marca, identidade"], ["prominent", "proeminente"], ["reject", "rejeitado (obra recusada)"], ["unified", "unificado"], ["unblended", "não misturado"], ["broken brushwork", "pincelada fragmentada"], ["fleeting", "fugaz"], ["canvas", "tela"], ["to seize on", "aproveitar, agarrar-se a"], ["to dub", "apelidar"], ["ridicule", "ridículo, zombaria"], ["to embrace", "abraçar, adotar"], ["to dissolve", "dissolver"], ["avant-garde", "vanguarda"]],
      task: {
        pt: `<p>Escreva de 150 a 200 palavras em inglês, em dois parágrafos.</p><ol><li>Explique como o modelo independente dos impressionistas mudou a relação entre artistas, júris e mercado.</li><li>O texto diz que essa estrutura molda o mundo da arte \"para o bem ou para o mal\". Quais são as vantagens e os riscos de um mundo da arte guiado pelo mercado? Dê exemplos atuais.</li></ol>`,
        en: `<p>Write 150 to 200 words in English, in two paragraphs.</p><ol><li>Explain how the Impressionists' independent model changed the relationship between artists, juries and the market.</li><li>The text says this structure shapes the art world "for better or worse". What are the advantages and risks of a market-driven art world? Give current examples.</li></ol>` },
      ex: [
        [
          ["The Salon's hierarchy of genres was crowned by ___.", ["history painting", "landscape", "portraits of workers"], "Pintura histórica.", "History painting."],
          ["The cooperative chose a deliberately neutral name, probably to ___.", ["avoid looking like a rebellious faction", "hide the artists' names", "attract the Academy"], "Não parecer um grupo rebelde.", "Avoid seeming rebellious."],
          ["Opening before the Salon ensured that the show ___.", ["could not be dismissed as a collection of rejects", "would sell more", "would be reviewed by the jury"], "Não fosse vista como só de recusados.", "Couldn't be seen as rejects."],
          ["According to the text, the 1874 show presented ___.", ["a range of approaches, not a unified style", "one strict style", "only Monet's work"], "Várias abordagens, não um estilo único.", "A range of approaches."],
          ["The group's long-term impact included ___.", ["shifting authority to dealers, collectors and critics", "strengthening the Academy", "ending art sales"], "Transferir autoridade ao mercado.", "Shifting authority to the market."]
        ],
        { lines: [
            "The route to success ran [[1]] the Salon.",
            "Rejection could leave an artist [[2]] buyers.",
            "They decided to bypass the system [[3]].",
            "The show could not be dismissed [[4]] a mere collection of rejects.",
            "Visitors encountered a range of approaches rather [[5]] a unified style.",
            "Leroy seized [[6]] the title of Monet's painting.",
            "The cooperative was dissolved [[7]] the year.",
            "It still shapes the art world, for better or [[8]]."
          ],
          answers: { 1: "through", 2: "without", 3: "altogether", 4: "as", 5: "than", 6: "on", 7: "within", 8: "worse" },
          why: {
            1: ["Run through — passar por.", "Run through."],
            2: ["Leave X without Y.", "Leave X without Y."],
            3: ["Altogether — completamente.", "Altogether."],
            4: ["Dismiss X as Y.", "Dismiss X as Y."],
            5: ["Rather than.", "Rather than."],
            6: ["Seize on.", "Seize on."],
            7: ["Within the year.", "Within the year."],
            8: ["For better or worse.", "For better or worse."]
          } },
        { lines: [
            "The jury favored [[1]] finished surfaces.",
            "The group chose [[2]] neutral branding.",
            "Nadar's studio was at a [[3]] address.",
            "Light effects are [[4]].",
            "Leroy's term was meant as [[5]].",
            "Exhibitions were later organized by [[6]] avant-gardes."
          ],
          hint: { 1: "HIGH", 2: "DELIBERATE", 3: "PROMINENCE", 4: "FLEET", 5: "RIDICULOUS", 6: "SUCCEED" },
          answers: { 1: "highly", 2: "deliberately", 3: "prominent", 4: "fleeting", 5: "ridicule", 6: "successive" },
          why: {
            1: ["Advérbio — highly.", "Adverb — highly."],
            2: ["Advérbio — deliberately.", "Adverb — deliberately."],
            3: ["Adjetivo — prominent.", "Adjective — prominent."],
            4: ["Adjetivo -ing — fleeting.", "-ing adjective — fleeting."],
            5: ["Substantivo — ridicule.", "Noun — ridicule."],
            6: ["Adjetivo — successive (sucessivas).", "Adjective — successive."]
          } },
        { lines: [
            ["They decided to avoid the system completely.", "BYPASS", "They decided [[1]] system altogether."],
            ["Nobody could say the show was just a collection of rejects.", "DISMISSED", "The show could not [[2]] a mere collection of rejects."],
            ["Leroy took advantage of the title of Monet's painting.", "SEIZED", "Leroy [[3]] the title of Monet's painting."],
            ["Leroy called the exhibitors \"Impressionists\".", "DUBBED", "Leroy [[4]] \"Impressionists\"."],
            ["The artists eventually accepted the term.", "EMBRACED", "The artists eventually [[5]]."]
          ],
          answers: {
            1: ["to bypass the"],
            2: ["be dismissed as"],
            3: ["seized on"],
            4: ["dubbed the exhibitors"],
            5: ["embraced the term"]
          },
          why: {
            1: ["Decide to + verbo.", "Decide to + verb."],
            2: ["Be dismissed as.", "Be dismissed as."],
            3: ["Seize on.", "Seize on."],
            4: ["Dub — apelidar.", "Dub."],
            5: ["Embrace — adotar.", "Embrace."]
          } }
      ]
    },
    C1: {
      text: `
<h2>Beyond the label: rethinking the first Impressionist exhibition</h2>
<p>Movements in art are often named by their enemies, and Impressionism is the canonical example. When the critic Louis Leroy, writing in <i>Le Charivari</i> in April 1874, built a mocking dialogue around Claude Monet's <i>Impression, Sunrise</i>, he could hardly have anticipated that his jibe would become the name of one of the most celebrated episodes in Western art. Yet the familiar story — a band of visionary outsiders, scorned by the establishment, vindicated by posterity — flattens a more interesting reality, one that recent scholarship, notably the Musée d'Orsay's 2024 anniversary exhibition, has done much to recover.</p>
<p>The institutional context explains the venture. The Salon, overseen by a jury steeped in the values of the Académie des Beaux-Arts, privileged history painting and a polished facture, and remained the principal mechanism through which reputations and sales were made. By the early 1870s, artists such as Monet, Renoir, Pissarro, Sisley, Degas and Berthe Morisot had concluded that dependence on its verdicts was untenable. Their solution was organizational rather than aesthetic: a joint-stock cooperative, the Société anonyme des artistes peintres, sculpteurs, graveurs, etc., whose deliberately bland title signalled professional seriousness rather than revolt. On April 15, 1874, it opened a month-long exhibition in Nadar's former studio on the Boulevard des Capucines, with some thirty participants and around two hundred works, timed to precede the Salon.</p>
<p>Crucially, the show was heterogeneous. Alongside the canvases now regarded as foundational — Monet's harbour at Le Havre, Renoir's <i>La Loge</i>, Degas's dancers, Morisot's quiet domestic scenes, Cézanne's provocations — hung works by artists whose styles were far closer to the Salon than to anything later called Impressionist. Degas, in particular, had insisted on recruiting a broad membership precisely so that the enterprise could not be dismissed as a coterie of rejects. Many of the features later treated as defining — plein-air execution, unblended colour, broken brushwork, a fascination with transient light and modern urban leisure — were present, but unevenly and in competition with other approaches.</p>
<p>The exhibition's immediate results were modest: attendance was respectable, sales were few, and the cooperative was wound up by the end of the year. Its enduring importance lies in the precedent it set. By organizing, financing and publicizing their own exhibitions — eight in total by 1886 — and by cultivating relationships with dealers such as Paul Durand-Ruel, the group helped displace the academy as the arbiter of value in favour of a network of critics, collectors and commercial galleries. That shift opened the way for successive avant-gardes, but it also inaugurated a dependence on the market whose consequences remain contested. To remember 1874 accurately is thus to see it not as the triumph of a single style but as an experiment in artistic self-determination, whose legacy is as institutional as it is aesthetic.</p>`,
      vocab: [["canonical", "canônico, clássico"], ["jibe", "zombaria, alfinetada"], ["to scorn", "desprezar"], ["to vindicate", "justificar, dar razão"], ["posterity", "posteridade"], ["to flatten", "achatar, simplificar demais"], ["venture", "empreendimento"], ["facture", "fatura, execução (técnica da pintura)"], ["untenable", "insustentável"], ["joint-stock", "por ações"], ["bland", "neutro, insosso"], ["heterogeneous", "heterogêneo"], ["foundational", "fundador"], ["coterie", "panelinha"], ["plein-air", "ao ar livre (pintura)"], ["transient", "transitório"], ["to wind up", "encerrar, liquidar"], ["precedent", "precedente"], ["arbiter", "árbitro"], ["self-determination", "autodeterminação"]],
      task: {
        pt: `<p>Escreva um ensaio curto, de 250 a 300 palavras, em inglês. Pergunta: o legado de 1874 é mais institucional (um novo modelo para expor e vender arte) ou estético (um novo estilo)? Use os argumentos do texto.</p><p>Relacione com o mundo atual (redes sociais, plataformas, galerias independentes), considere ao menos um contra-argumento e conclua com uma posição clara. Use registro formal.</p>`,
        en: `<p>Write a short essay of 250 to 300 words in English. Question: is the legacy of 1874 more institutional (a new model for exhibiting and selling art) or aesthetic (a new style)? Use the arguments in the text.</p><p>Relate it to today (social media, platforms, independent galleries), address at least one counterargument and end with a clear position. Use a formal register.</p>` },
      about: "on whether the legacy of the 1874 exhibition is more institutional or aesthetic",
      ex: [
        [
          ["The author says the familiar story of Impressionism ___.", ["flattens a more interesting reality", "is completely false", "is too complicated"], "Simplifica uma realidade mais interessante.", "Flattens a richer reality."],
          ["The artists' solution was mainly ___.", ["organizational", "aesthetic", "political"], "Organizacional.", "Organizational."],
          ["The cooperative's bland title signalled ___.", ["professional seriousness", "revolution", "humor"], "Seriedade profissional.", "Professional seriousness."],
          ["Degas wanted a broad membership so that ___.", ["the show couldn't be dismissed as a group of rejects", "sales would be higher", "Monet would leave"], "A mostra não fosse vista como de recusados.", "So it couldn't be dismissed."],
          ["The 1874 show was described as ___.", ["heterogeneous", "uniform", "purely Impressionist"], "Heterogênea.", "Heterogeneous."],
          ["The author concludes the legacy is ___.", ["as institutional as it is aesthetic", "only aesthetic", "only commercial"], "Tão institucional quanto estético.", "As institutional as aesthetic."]
        ],
        { lines: [
            "Movements in art are often named [[1]] their enemies.",
            "He could hardly [[2]] anticipated that his jibe would become a name.",
            "Dependence on the Salon's verdicts was untenable, [[3]] they had concluded.",
            "The title signalled seriousness rather [[4]] revolt.",
            "The exhibition was timed [[5]] precede the Salon.",
            "Degas insisted on a broad membership precisely so [[6]] it could not be dismissed.",
            "The cooperative was wound [[7]] by the end of the year.",
            "Its legacy is as institutional [[8]] it is aesthetic."
          ],
          answers: { 1: "by", 2: "have", 3: "as", 4: "than", 5: "to", 6: "that", 7: "up", 8: "as" },
          why: {
            1: ["Passiva: named by.", "Passive: named by."],
            2: ["Could hardly have + particípio.", "Could hardly have + participle."],
            3: ["As they had concluded — como haviam concluído.", "As they had concluded."],
            4: ["Rather than.", "Rather than."],
            5: ["Timed to.", "Timed to."],
            6: ["So that.", "So that."],
            7: ["Wind up — encerrar.", "Wind up."],
            8: ["As X as Y.", "As X as Y."]
          } },
        { lines: [
            "Impressionism is the [[1]] example.",
            "Posterity [[2]] the outsiders.",
            "Dependence on the jury was [[3]].",
            "The show was [[4]].",
            "The group set a [[5]].",
            "The academy lost its role as [[6]] of value."
          ],
          hint: { 1: "CANON", 2: "VINDICATION", 3: "TENABLE", 4: "HETEROGENEITY", 5: "PRECEDE", 6: "ARBITRATE" },
          answers: { 1: "canonical", 2: "vindicated", 3: "untenable", 4: "heterogeneous", 5: "precedent", 6: "arbiter" },
          why: {
            1: ["Adjetivo — canonical.", "Adjective — canonical."],
            2: ["Verbo vindicate, passado — vindicated.", "Verb — vindicated."],
            3: ["Un- + tenable.", "Un- + tenable."],
            4: ["Adjetivo — heterogeneous.", "Adjective — heterogeneous."],
            5: ["Substantivo — precedent.", "Noun — precedent."],
            6: ["Substantivo (pessoa) — arbiter.", "Noun — arbiter."]
          } },
        { lines: [
            ["He could not possibly have expected his jibe to become a name.", "HARDLY", "He [[1]] anticipated that his jibe would become a name."],
            ["Their solution concerned organization, not aesthetics.", "RATHER", "Their solution was [[2]] aesthetic."],
            ["The exhibition was scheduled to open before the Salon.", "TIMED", "The exhibition was [[3]] the Salon."],
            ["The cooperative was closed down by the end of the year.", "WOUND", "The cooperative [[4]] by the end of the year."],
            ["Its legacy is equally institutional and aesthetic.", "AS", "Its legacy is [[5]] it is aesthetic."]
          ],
          answers: {
            1: ["could hardly have"],
            2: ["organizational rather than", "organisational rather than"],
            3: ["timed to precede"],
            4: ["was wound up"],
            5: ["as institutional as"]
          },
          why: {
            1: ["Could hardly have + particípio.", "Could hardly have + participle."],
            2: ["X rather than Y.", "X rather than Y."],
            3: ["Timed to precede.", "Timed to precede."],
            4: ["Passiva: was wound up.", "Passive: was wound up."],
            5: ["As X as.", "As X as."]
          } }
      ]
    }
  }
};
