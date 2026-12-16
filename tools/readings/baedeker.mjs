export default {
  set: "baedeker", area: "viagem", icon: "📕", order: 601, year: 1839,
  title: "Worth a Star",
  sub: { pt: "Karl Baedeker, os guias de capa vermelha e as estrelas de avaliação (século XIX)", en: "Karl Baedeker, the red guidebooks and star ratings (19th century)" },
  sum: { pt: "No século XIX, o editor alemão Karl Baedeker criou guias de viagem tão confiáveis que seu nome virou sinônimo de \"guia\". Com capas vermelhas, mapas detalhados e estrelas para indicar o que valia a pena ver, os \"Baedekers\" — inspirados nos guias do britânico John Murray — ensinaram turistas a viajar sozinhos e criaram um sistema de avaliação que usamos até hoje.", en: "In the nineteenth century, the German publisher Karl Baedeker created guidebooks so reliable that his name became a synonym for \"guidebook\". With red covers, detailed maps and stars to show what was worth seeing, the \"Baedekers\" — inspired by the guides of Britain's John Murray — taught tourists to travel independently and created a rating system we still use today." },
  tags: ["travel", "viagem", "tourism", "turismo", "guidebook", "guia de viagem", "Baedeker", "John Murray", "star rating", "avaliação por estrelas", "reviews", "avaliações", "publishing", "editoração", "19th century", "século XIX"],
  pro: "travel or tourism professional",
  about: "about Baedeker guidebooks and star ratings",
  vocabCheck: "Check my travel and tourism vocabulary: tell me if any term would sound wrong or unusual to an English-speaking travel writer or tourism professional, and suggest the standard term.",
  styleCheck: "Comment on register and style: point out phrases that sound unnatural, too informal or translated from Portuguese, and suggest how a travel publication would phrase them.",
  sources: [
    ["The birth of the travel guide (The National Archives, UK)", "https://www.nationalarchives.gov.uk/explore-the-collection/stories/the-birth-of-the-travel-guide"],
    ["Mendelson, E. — Baedeker's Universe", "https://mendelson.org/baedeker.html"],
    ["Time Travel: The History of Baedeker Guidebooks (Shapero Rare Books)", "https://shapero.com/blog/bookshop-blog/time-travel-the-history-of-baedeker-guidebooks"],
    ["'Kings and governments may err, but never Mr Baedeker' — review of a history of the guidebook (British Journal of General Practice, 2010)", "https://bjgp.org/content/60/581/947"],
  ],
  levels: {
    A2: {
      text: `
<h2>The little red book</h2>
<p>Today, before a trip, many people read reviews online and look at ratings with stars. But where did the idea of stars come from? Part of the answer is a German publisher called Karl Baedeker, who lived from 1801 to 1859.</p>
<p>In the 1820s and 1830s, steamboats started to carry tourists along the Rhine river, and later trains connected many cities. More people wanted to travel, but they needed information. In 1832, Baedeker published a guide to the Rhine. Later, he made guides to Holland, Belgium, Germany, Switzerland and many other places.</p>
<p>His guidebooks were small, so travelers could carry them in a pocket or bag. They had maps, routes, train times, prices, hotel names and advice about tipping. They also used a simple symbol: a star. A star next to a museum, a church or a hotel meant "recommended". Two stars meant "very special". Baedeker took the star idea from a British publisher, John Murray, but his guides made it famous.</p>
<p>From 1856, Baedeker guides had red covers. They were so popular and so reliable that people simply said, "Have you got your Baedeker?" Travelers felt they could explore a new city alone, without a paid guide.</p>`,
      vocab: [["review", "avaliação, resenha"], ["rating", "classificação"], ["publisher", "editor, editora"], ["steamboat", "barco a vapor"], ["river", "rio"], ["to connect", "conectar"], ["information", "informação"], ["pocket", "bolso"], ["route", "rota, roteiro"], ["tipping", "gorjeta"], ["symbol", "símbolo"], ["recommended", "recomendado"], ["cover", "capa"], ["reliable", "confiável"], ["to explore", "explorar"]],
      task: {
        pt: `<p>Escreva de 3 a 5 frases em inglês sobre o texto. Responda: que informações os guias Baedeker tinham? O que significava uma estrela? Antes de viajar ou ir a um restaurante, você lê avaliações? Confia nelas?</p><p>Use o passado simples e <i>before + -ing</i>.</p>`,
        en: `<p>Write 3 to 5 sentences in English about the text. Answer: what information did Baedeker guides have? What did a star mean? Before traveling or going to a restaurant, do you read reviews? Do you trust them?</p><p>Use the past simple and <i>before + -ing</i>.</p>` },
      ex: [
        [
          ["Karl Baedeker was ___.", ["a German publisher", "a British king", "a train driver"], "Um editor alemão.", "A German publisher."],
          ["His first guide, in 1832, was about ___.", ["the Rhine", "Paris", "Rome"], "O Reno.", "The Rhine."],
          ["The guidebooks were small so that travelers could ___.", ["carry them easily", "read them faster", "sell them"], "Carregá-los facilmente.", "Carry them easily."],
          ["A star next to a museum meant ___.", ["recommended", "closed", "expensive"], "Recomendado.", "Recommended."],
          ["Baedeker took the star idea from ___.", ["John Murray", "Thomas Cook", "a French hotel"], "John Murray.", "John Murray."]
        ],
        [
          ["A company that makes books is a ___.", ["publisher", "steamboat", "pocket"], "Publisher — editora.", "Publisher."],
          ["A boat that moves with steam power is a ___.", ["steamboat", "river", "cover"], "Steamboat — barco a vapor.", "Steamboat."],
          ["Extra money you give a waiter is a ___.", ["tip", "rating", "route"], "Tip — gorjeta.", "Tip."],
          ["Something you can trust is ___.", ["reliable", "recommended", "small"], "Reliable — confiável.", "Reliable."],
          ["The outside of a book is the ___.", ["cover", "symbol", "page"], "Cover — capa.", "Cover."]
        ],
        { lines: [
            "Karl Baedeker published his first guide in [[1]].",
            "His guides had maps, [[2]] and train times.",
            "He used a [[3]] to show recommended places.",
            "From 1856, the guides had red [[4]]. They were very [[5]]. Travelers could [[6]] cities alone."
          ],
          bank: ["1832", "routes", "star", "covers", "reliable", "explore", "1932", "songs", "boring"],
          answers: { 1: "1832", 2: "routes", 3: "star", 4: "covers", 5: "reliable", 6: "explore" },
          why: {
            1: ["1832.", "1832."],
            2: ["Routes — roteiros.", "Routes."],
            3: ["Star — estrela.", "Star."],
            4: ["Covers — capas.", "Covers."],
            5: ["Reliable — confiáveis.", "Reliable."],
            6: ["Explore — explorar.", "Explore."]
          } },
        { id: "so-such", title: "So and Such",
          ipt: "Escolha a forma correta. So + adjetivo (so popular); such + (a) + adjetivo + substantivo (such a good guide).",
          ien: "Choose the correct form. So + adjective (so popular); such + (a) + adjective + noun (such a good guide).",
          lines: [
            "The guides were [[1]] popular.",
            "It was [[2]] a reliable book that people trusted it completely.",
            "The maps were [[3]] detailed that travelers didn't get lost.",
            "Baedeker had [[4]] good ideas.",
            "The books were [[5]] small that they fit in a pocket."
          ],
          opts: { 1: ["so", "such", "such a"], 2: ["such", "so", "so a"], 3: ["so", "such", "such a"], 4: ["such", "so", "such a"], 5: ["so", "such", "such a"] },
          answers: { 1: "so", 2: "such", 3: "so", 4: "such", 5: "so" },
          why: {
            1: ["So + adjetivo.", "So + adjective."],
            2: ["Such a + adjetivo + substantivo.", "Such a + adjective + noun."],
            3: ["So + adjetivo + that.", "So + adjective + that."],
            4: ["Such + substantivo plural.", "Such + plural noun."],
            5: ["So + adjetivo + that.", "So + adjective + that."]
          } }
      ]
    },
    B1: {
      text: `
<h2>Baedeker: the guidebook that taught Europe to travel</h2>
<p>In the early nineteenth century, travel in Europe was changing fast. Steamboats began regular passenger services on rivers such as the Rhine in the 1820s, and railways spread rapidly from the 1830s. A growing middle class wanted to see new places, but most people could not afford a private guide. They needed reliable, practical information in a portable form.</p>
<p>Karl Baedeker, a bookseller and publisher from Koblenz, saw the opportunity. In 1832 he published a guide to the Rhine, based on an earlier book he had acquired, and soon began to improve it with his own research. He was strongly influenced by the British publisher John Murray, whose "Handbooks for Travellers" organized information along numbered routes. Baedeker adopted this structure, published guides to Belgium and Holland in 1839, and then expanded to Germany, Switzerland, Italy and beyond.</p>
<p>Baedeker guides became famous for their accuracy. Karl Baedeker reportedly traveled incognito to check hotels, prices and opening times himself, and the books were regularly revised. In the 1840s he also adopted the star system: an asterisk next to a sight, a hotel or a view meant it was particularly worth a visit. The idea of rating places had earlier roots — the British travel writer Mariana Starke had used exclamation marks in her guides around 1820 — but Murray and Baedeker turned it into a standard. From 1856 the books appeared in distinctive red covers with gold lettering, and in 1861 the first English edition was published.</p>
<p>By the end of the century, "Baedeker" had become a common word for any guidebook. The guides gave travelers the confidence to explore without a hired guide, but they also shaped what people saw: if a place had two stars, everyone went there. That tension — between freedom and following the crowd — is still present in today's online reviews and rankings.</p>`,
      vocab: [["passenger service", "serviço de passageiros"], ["middle class", "classe média"], ["to afford", "ter dinheiro para"], ["practical", "prático"], ["bookseller", "livreiro"], ["opportunity", "oportunidade"], ["to acquire", "adquirir"], ["to adopt", "adotar"], ["accuracy", "precisão, exatidão"], ["incognito", "incógnito, disfarçado"], ["opening times", "horário de funcionamento"], ["to revise", "revisar, atualizar"], ["asterisk", "asterisco"], ["sight", "atração turística"], ["exclamation mark", "ponto de exclamação"], ["distinctive", "característico"], ["ranking", "classificação, ranking"]],
      task: {
        pt: `<p>Escreva um parágrafo de 80 a 120 palavras em inglês. Explique, com as suas palavras, por que os guias Baedeker eram tão confiáveis e como o sistema de estrelas funcionava. Depois compare com os sites e aplicativos de avaliação de hoje: são mais ou menos confiáveis? Por quê?</p><p>Dica: use comparativos (<i>more reliable than, less accurate than</i>).</p>`,
        en: `<p>Write a paragraph of 80 to 120 words in English. Explain, in your own words, why Baedeker guides were so reliable and how the star system worked. Then compare them with today's review websites and apps: are they more or less reliable? Why?</p><p>Tip: use comparatives (<i>more reliable than, less accurate than</i>).</p>` },
      ex: [
        [
          ["The growing middle class needed guidebooks because they ___.", ["couldn't afford private guides", "didn't like trains", "were rich"], "Não podiam pagar guias particulares.", "Couldn't afford private guides."],
          ["Baedeker was strongly influenced by ___.", ["John Murray", "Thomas Cook", "Mariana Starke only"], "John Murray.", "John Murray."],
          ["Baedeker reportedly checked hotels and prices ___.", ["incognito, by himself", "by letter only", "through his customers"], "Incógnito, ele mesmo.", "Incognito, himself."],
          ["Before stars, Mariana Starke used ___.", ["exclamation marks", "colors", "numbers"], "Pontos de exclamação.", "Exclamation marks."],
          ["The first English Baedeker was published in ___.", ["1861", "1832", "1856"], "1861.", "1861."]
        ],
        { title: "Guidebook Vocabulary in Context",
          lines: [
            "Travelers needed [[1]] information in a portable form.",
            "Baedeker organized information along numbered [[2]].",
            "His guides were famous for their [[3]].",
            "The books were regularly [[4]].",
            "An [[5]] next to a sight meant it was worth a visit.",
            "Today we have online reviews and [[6]]."
          ],
          bank: ["practical", "routes", "accuracy", "revised", "asterisk", "rankings", "secret", "rivers", "forgotten"],
          answers: { 1: "practical", 2: "routes", 3: "accuracy", 4: "revised", 5: "asterisk", 6: "rankings" },
          why: {
            1: ["Practical — prática.", "Practical."],
            2: ["Routes — rotas.", "Routes."],
            3: ["Accuracy — precisão.", "Accuracy."],
            4: ["Revised — atualizados.", "Revised."],
            5: ["Asterisk — asterisco.", "Asterisk."],
            6: ["Rankings — classificações.", "Rankings."]
          } },
        { lines: [
            "Railways spread [[1]] from the 1830s.",
            "The guides were small and [[2]].",
            "The guides were famous for being [[3]].",
            "The red covers were very [[4]].",
            "The guides gave travelers [[5]] to explore.",
            "Two stars meant a place was [[6]] special."
          ],
          hint: { 1: "RAPID", 2: "PORT", 3: "ACCURACY", 4: "DISTINCT", 5: "CONFIDENT", 6: "PARTICULAR" },
          answers: { 1: "rapidly", 2: "portable", 3: "accurate", 4: "distinctive", 5: "confidence", 6: "particularly" },
          why: {
            1: ["Advérbio — rapidly.", "Adverb — rapidly."],
            2: ["Adjetivo — portable.", "Adjective — portable."],
            3: ["Adjetivo — accurate.", "Adjective — accurate."],
            4: ["Adjetivo — distinctive.", "Adjective — distinctive."],
            5: ["Substantivo — confidence.", "Noun — confidence."],
            6: ["Advérbio — particularly.", "Adverb — particularly."]
          } },
        [
          ["Steamboats and railways helped Baedeker because ___.", ["more people were traveling", "guides became illegal", "books became cheaper"], "Mais gente viajava.", "More people traveled."],
          ["Traveling incognito helped Baedeker ___.", ["see places as ordinary travelers did", "avoid paying", "become famous"], "Ver como um viajante comum.", "See places as ordinary travelers."],
          ["\"Baedeker\" becoming a common word shows ___.", ["how dominant his guides became", "that he changed his name", "that guides were rare"], "O quanto seus guias dominaram.", "How dominant his guides were."],
          ["The tension mentioned at the end is between ___.", ["freedom and following the crowd", "price and quality", "trains and boats"], "Liberdade e seguir a multidão.", "Freedom and following the crowd."]
        ]
      ]
    },
    B2: {
      text: `
<h2>Stars, routes and red covers: how Baedeker standardized travel</h2>
<p>The modern guidebook emerged from a specific conjunction of technology and social change. In the 1820s and 1830s, steamboats on the Rhine and other rivers, followed by an expanding rail network, made continental travel faster and cheaper, bringing it within reach of professionals and merchants who could not afford the private tutors and couriers of the Grand Tour. These new travellers needed dependable, up-to-date information they could carry with them. Two publishers, John Murray III in London and Karl Baedeker in Koblenz, supplied it, and in doing so they shaped the way Europeans — and later the world — experienced foreign places.</p>
<p>Baedeker began modestly. In 1832 he issued a Rhine guide derived from an existing work he had acquired with a publishing business, and over the following years he revised it extensively on the basis of his own observations. Murray's "Handbooks for Travellers", which first appeared in 1836, provided a model that Baedeker openly admired: practical and descriptive material organized along numbered routes, rather than the discursive, essay-like prose of earlier travel writing. Baedeker's guides to Belgium and Holland followed in 1839, and the list soon expanded to the German lands, Switzerland, Paris and Italy.</p>
<p>What made the Baedeker name proverbial was a reputation for precision. The founder and his successors were said to travel anonymously to verify information, and the guides were revised with unusual frequency. They included meticulous maps, transport timetables, prices, recommendations on tipping and warnings about overcharging. In the 1840s Baedeker adopted, from Murray, the practice of marking noteworthy sights, hotels and views with stars — a refinement of the exclamation marks that the English writer Mariana Starke had used in her guides around 1820. From 1856 the volumes appeared in red cloth with gilt lettering, a design so recognizable that it became the firm's trademark; English-language editions followed from 1861.</p>
<p>The influence of this system was profound and double-edged. By making travel predictable and independent, the guides liberated tourists from paid guides and local intermediaries. But they also created a canon of sights that "had to be seen", directing crowds to the same starred attractions and encouraging a style of sightseeing organized around checklists. Critics complained that travellers looked at their books more than at the places themselves. The star rating, refined and multiplied by today's review platforms, remains one of the most enduring legacies of nineteenth-century tourism.</p>`,
      vocab: [["conjunction", "conjunção, combinação"], ["within reach of", "ao alcance de"], ["courier", "acompanhante de viagem"], ["dependable", "confiável"], ["up-to-date", "atualizado"], ["to issue", "publicar"], ["extensively", "amplamente"], ["discursive", "discursivo, prolixo"], ["proverbial", "proverbial, lendário"], ["anonymously", "anonimamente"], ["meticulous", "meticuloso"], ["timetable", "horário, tabela de horários"], ["overcharging", "cobrança excessiva"], ["noteworthy", "digno de nota"], ["refinement", "aperfeiçoamento"], ["gilt lettering", "letras douradas"], ["trademark", "marca registrada"], ["profound", "profundo"], ["canon", "cânone"], ["sightseeing", "turismo, passeio por atrações"], ["checklist", "lista de verificação"]],
      task: {
        pt: `<p>Escreva de 150 a 200 palavras em inglês, em dois parágrafos.</p><ol><li>Explique como os guias Baedeker mudaram a forma de viajar e por que sua influência foi \"de dois gumes\".</li><li>Hoje, avaliações on-line fazem o papel das estrelas de Baedeker. Elas nos ajudam a descobrir lugares ou nos fazem seguir a multidão? Dê um exemplo da sua experiência.</li></ol>`,
        en: `<p>Write 150 to 200 words in English, in two paragraphs.</p><ol><li>Explain how Baedeker guides changed the way people traveled and why their influence was "double-edged".</li><li>Today, online reviews play the role of Baedeker's stars. Do they help us discover places or make us follow the crowd? Give an example from your experience.</li></ol>` },
      ex: [
        [
          ["The modern guidebook emerged from ___.", ["new technology and social change", "royal orders", "the end of railways"], "Tecnologia e mudança social.", "Technology and social change."],
          ["Murray's handbooks organized information ___.", ["along numbered routes", "in alphabetical essays", "by price only"], "Em rotas numeradas.", "Along numbered routes."],
          ["Baedeker's reputation was based on ___.", ["precision", "beautiful prose", "low prices"], "Precisão.", "Precision."],
          ["Mariana Starke's exclamation marks were ___ of the star system.", ["a forerunner", "a copy", "a criticism"], "Precursores.", "A forerunner."],
          ["One negative effect of the guides was that they ___.", ["directed crowds to the same attractions", "made travel more expensive", "banned paid guides"], "Levavam multidões aos mesmos lugares.", "Directed crowds to the same places."]
        ],
        { lines: [
            "Travel came [[1]] reach of professionals and merchants.",
            "They needed information they could carry [[2]] them.",
            "In doing [[3]], they shaped the way Europeans experienced foreign places.",
            "He revised the guide on the basis [[4]] his own observations.",
            "Material was organized along routes, rather [[5]] in essay-like prose.",
            "The design was [[6]] recognizable that it became a trademark.",
            "The guides liberated tourists [[7]] paid guides.",
            "Travellers looked at their books more than [[8]] the places themselves."
          ],
          answers: { 1: "within", 2: "with", 3: "so", 4: "of", 5: "than", 6: "so", 7: "from", 8: "at" },
          why: {
            1: ["Within reach of.", "Within reach of."],
            2: ["Carry with them.", "Carry with them."],
            3: ["In doing so — ao fazer isso.", "In doing so."],
            4: ["On the basis of.", "On the basis of."],
            5: ["Rather than.", "Rather than."],
            6: ["So ... that.", "So ... that."],
            7: ["Liberate from.", "Liberate from."],
            8: ["Look at X more than at Y.", "Look at X more than at Y."]
          } },
        { lines: [
            "Travellers needed [[1]] information.",
            "Baedeker revised the guide [[2]].",
            "Earlier travel writing was more [[3]].",
            "The maps were [[4]].",
            "Stars marked [[5]] sights.",
            "The guides' influence was [[6]]."
          ],
          hint: { 1: "DEPEND", 2: "EXTENSIVE", 3: "DISCOURSE", 4: "METICULOUSLY", 5: "NOTE", 6: "PROFUNDITY" },
          answers: { 1: "dependable", 2: "extensively", 3: "discursive", 4: "meticulous", 5: "noteworthy", 6: "profound" },
          why: {
            1: ["Depend + -able.", "Depend + -able."],
            2: ["Advérbio — extensively.", "Adverb — extensively."],
            3: ["Adjetivo — discursive.", "Adjective — discursive."],
            4: ["Adjetivo — meticulous.", "Adjective — meticulous."],
            5: ["Note + worthy.", "Note + worthy."],
            6: ["Adjetivo — profound.", "Adjective — profound."]
          } },
        { lines: [
            ["Continental travel became affordable for professionals and merchants.", "REACH", "Continental travel came [[1]] professionals and merchants."],
            ["He revised the guide using his own observations.", "BASIS", "He revised the guide [[2]] his own observations."],
            ["The design was very recognizable, so it became the firm's trademark.", "SO", "The design was [[3]] it became the firm's trademark."],
            ["The guides freed tourists from paid guides.", "LIBERATED", "The guides [[4]] paid guides."],
            ["The star rating is one of the most lasting legacies of 19th-century tourism.", "ENDURING", "The star rating is one [[5]] legacies of 19th-century tourism."]
          ],
          answers: {
            1: ["within reach of"],
            2: ["on the basis of"],
            3: ["so recognizable that", "so recognisable that"],
            4: ["liberated tourists from"],
            5: ["of the most enduring"]
          },
          why: {
            1: ["Within reach of.", "Within reach of."],
            2: ["On the basis of.", "On the basis of."],
            3: ["So + adjetivo + that.", "So + adjective + that."],
            4: ["Liberate X from Y.", "Liberate X from Y."],
            5: ["One of the most + adjetivo.", "One of the most + adjective."]
          } }
      ]
    },
    C1: {
      text: `
<h2>The authority of the asterisk: Baedeker and the codification of the gaze</h2>
<p>Few publishers have achieved the distinction of becoming a common noun. By the late nineteenth century, "a Baedeker" denoted any comprehensive guidebook, and the red-bound volumes produced by the firm Karl Baedeker founded in Koblenz had become indispensable companions for travellers across Europe and beyond. Their success rested on a promise that was as much epistemological as practical: that the unfamiliar could be rendered knowable, ordered and evaluated in advance, so that the traveller need never be at the mercy of touts, unscrupulous innkeepers or ignorance.</p>
<p>The genre Baedeker perfected was not wholly his invention. John Murray III had established, from 1836, the "Handbook for Travellers", replacing the leisurely, impressionistic travel narrative with a systematic arrangement of information along numbered routes. Baedeker, who acknowledged Murray's example with unusual candour, adopted the format and the practice of marking notable sights with asterisks — a device anticipated by Mariana Starke's exclamation marks in the 1820s. What he and his successors added was a near-obsessive commitment to verification and revision. Editors travelled anonymously, checked prices and timetables, and updated editions with a frequency that made outdated information the exception rather than the rule. The result was a reputation for impartial accuracy so formidable that it became proverbial.</p>
<p>That authority had consequences. In replacing the human cicerone with a printed one, the guidebook democratized access to knowledge and gave middle-class travellers a measure of autonomy previously reserved for the wealthy. At the same time, it standardized perception. The asterisk did not merely describe value; it conferred it, defining a canon of sights that respectable travellers were expected to see and, by implication, a periphery they could safely ignore. Contemporary satirists mocked tourists who hurried from one starred monument to the next, guidebook in hand, apparently more concerned to confirm the text than to look at the world. The guide, in other words, codified not only routes but a way of seeing.</p>
<p>The parallels with digital culture are hard to miss. Review platforms and ranking algorithms have multiplied Baedeker's stars into an infinite and continuously updated hierarchy, generated not by anonymous editors but by millions of users whose motives and reliability vary. The promise remains the same — the reduction of uncertainty — and so do the tensions it creates between autonomy and conformity, discovery and confirmation. Baedeker's achievement was to show that trustworthy information could liberate travellers; his legacy is a reminder that any system for telling people what is worth seeing will also, inevitably, shape what they fail to notice.</p>`,
      vocab: [["distinction", "distinção"], ["to denote", "denotar, significar"], ["indispensable", "indispensável"], ["epistemological", "epistemológico"], ["to render", "tornar"], ["tout", "aliciador, vendedor insistente"], ["unscrupulous", "inescrupuloso"], ["innkeeper", "estalajadeiro"], ["leisurely", "vagaroso"], ["impressionistic", "impressionista, subjetivo"], ["candour", "franqueza"], ["device", "recurso"], ["obsessive", "obsessivo"], ["impartial", "imparcial"], ["formidable", "formidável"], ["autonomy", "autonomia"], ["to confer", "conferir"], ["periphery", "periferia"], ["to codify", "codificar"], ["conformity", "conformidade"], ["inevitably", "inevitavelmente"]],
      task: {
        pt: `<p>Escreva um ensaio curto, de 250 a 300 palavras, em inglês. Pergunta: \"Todo sistema que diz o que vale a pena ver também molda o que deixamos de perceber.\" Discuta essa ideia com base em Baedeker e nas plataformas de avaliação atuais.</p><p>Considere ao menos um contra-argumento e conclua com uma recomendação para viajantes ou profissionais do turismo. Use registro formal.</p>`,
        en: `<p>Write a short essay of 250 to 300 words in English. Question: "Any system that tells people what is worth seeing also shapes what they fail to notice." Discuss this idea using Baedeker and today's review platforms.</p><p>Address at least one counterargument and end with a recommendation for travelers or tourism professionals. Use a formal register.</p>` },
      about: "on whether rating systems shape what travelers fail to notice",
      ex: [
        [
          ["Becoming a \"common noun\" shows that Baedeker ___.", ["dominated the guidebook market", "changed his name", "wrote dictionaries"], "Dominou o mercado.", "Dominated the market."],
          ["The guides promised that the unfamiliar could be ___.", ["known, ordered and evaluated in advance", "avoided completely", "experienced without books"], "Conhecido, ordenado e avaliado antes.", "Known and evaluated in advance."],
          ["Baedeker's main addition to Murray's model was ___.", ["obsessive verification and revision", "the numbered route", "the exclamation mark"], "Verificação e revisão obsessivas.", "Obsessive verification."],
          ["According to the author, the asterisk ___ value.", ["did not merely describe but conferred", "had no effect on", "reduced"], "Não só descrevia, mas conferia.", "Conferred, not just described."],
          ["Satirists mocked tourists who ___.", ["seemed more interested in confirming the text than looking", "never used guidebooks", "traveled alone"], "Queriam mais confirmar o texto que olhar.", "Confirmed the text rather than looked."],
          ["Today's review platforms differ from Baedeker because their ratings come from ___.", ["millions of users of varying reliability", "anonymous professional editors", "governments"], "Milhões de usuários.", "Millions of users."]
        ],
        { lines: [
            "Few publishers have achieved the distinction [[1]] becoming a common noun.",
            "Their success rested [[2]] a promise.",
            "The traveller need never be [[3]] the mercy of touts.",
            "Baedeker acknowledged Murray's example [[4]] unusual candour.",
            "Outdated information became the exception rather [[5]] the rule.",
            "The guide gave travellers autonomy previously reserved [[6]] the wealthy.",
            "It defined a canon and, by implication, a periphery [[7]] they could safely ignore.",
            "Any system that says what is worth seeing will also shape what they fail [[8]] notice."
          ],
          answers: { 1: "of", 2: "on", 3: "at", 4: "with", 5: "than", 6: "for", 7: ["that", "which"], 8: "to" },
          why: {
            1: ["The distinction of + -ing.", "The distinction of + -ing."],
            2: ["Rest on.", "Rest on."],
            3: ["At the mercy of.", "At the mercy of."],
            4: ["With candour.", "With candour."],
            5: ["Rather than.", "Rather than."],
            6: ["Reserved for.", "Reserved for."],
            7: ["Pronome relativo: that/which.", "Relative pronoun: that/which."],
            8: ["Fail to + verbo.", "Fail to + verb."]
          } },
        { lines: [
            "The guidebooks became [[1]] companions.",
            "Some innkeepers were [[2]].",
            "Earlier travel writing was [[3]].",
            "Baedeker showed a near-[[4]] commitment to accuracy.",
            "Its reputation for accuracy was [[5]].",
            "Review platforms can encourage [[6]]."
          ],
          hint: { 1: "DISPENSE", 2: "SCRUPLE", 3: "IMPRESSION", 4: "OBSESS", 5: "PROVERB", 6: "CONFORM" },
          answers: { 1: "indispensable", 2: "unscrupulous", 3: "impressionistic", 4: "obsessive", 5: "proverbial", 6: "conformity" },
          why: {
            1: ["In- + dispens + -able.", "In- + dispens + -able."],
            2: ["Un- + scrupulous.", "Un- + scrupulous."],
            3: ["Adjetivo — impressionistic.", "Adjective — impressionistic."],
            4: ["Adjetivo — obsessive.", "Adjective — obsessive."],
            5: ["Adjetivo — proverbial.", "Adjective — proverbial."],
            6: ["Substantivo — conformity.", "Noun — conformity."]
          } },
        { lines: [
            ["Travellers would never have to depend on touts and dishonest innkeepers.", "MERCY", "The traveller need never be [[1]] touts."],
            ["Baedeker admitted Murray's influence very openly.", "CANDOUR", "Baedeker acknowledged Murray's example [[2]]."],
            ["Outdated information became unusual instead of normal.", "EXCEPTION", "Outdated information became [[3]] than the rule."],
            ["This autonomy had previously been available only to the wealthy.", "RESERVED", "This autonomy had previously [[4]] the wealthy."],
            ["The guide codified routes and also a way of seeing.", "ONLY", "The guide codified [[5]] but a way of seeing."]
          ],
          answers: {
            1: ["at the mercy of"],
            2: ["with unusual candour", "with unusual candor"],
            3: ["the exception rather"],
            4: ["been reserved for"],
            5: ["not only routes"]
          },
          why: {
            1: ["At the mercy of.", "At the mercy of."],
            2: ["With unusual candour.", "With unusual candour."],
            3: ["The exception rather than the rule.", "The exception rather than the rule."],
            4: ["Passiva: been reserved for.", "Passive: been reserved for."],
            5: ["Not only X but Y.", "Not only X but Y."]
          } }
      ]
    }
  }
};
