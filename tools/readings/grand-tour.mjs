export default {
  set: "grand-tour", area: "viagem", icon: "🧳", order: 581, year: 1700,
  title: "The Original Gap Year",
  sub: { pt: "O Grand Tour: a grande viagem educativa pela Europa (séculos XVII–XIX)", en: "The Grand Tour: Europe's great educational journey (17th–19th centuries)" },
  sum: { pt: "Entre os séculos XVII e XIX, jovens ricos — sobretudo britânicos — passavam meses ou anos viajando pela Europa, com um tutor, para completar a educação. Paris, os Alpes, Veneza, Florença, Roma e Nápoles eram paradas obrigatórias. O Grand Tour criou rotas, souvenirs, guias e até a palavra \"turista\".", en: "Between the seventeenth and nineteenth centuries, wealthy young men — mostly British — spent months or years traveling around Europe with a tutor to complete their education. Paris, the Alps, Venice, Florence, Rome and Naples were essential stops. The Grand Tour created routes, souvenirs, guidebooks and even the word \"tourist\"." },
  tags: ["travel", "viagem", "tourism", "turismo", "Grand Tour", "Italy", "Itália", "Rome", "Roma", "Venice", "Veneza", "souvenirs", "history of tourism", "história do turismo", "18th century", "século XVIII"],
  pro: "travel or tourism professional",
  about: "about the Grand Tour",
  vocabCheck: "Check my travel and tourism vocabulary: tell me if any term would sound wrong or unusual to an English-speaking tourism professional, and suggest the standard term.",
  styleCheck: "Comment on register and style: point out phrases that sound unnatural, too informal or translated from Portuguese, and suggest how a travel magazine would phrase them.",
  sources: [
    ["What was the Grand Tour? (Royal Museums Greenwich)", "https://www.rmg.co.uk/stories/art-culture/what-was-grand-tour"],
    ["The Grand Tour of Europe (Gresham College)", "https://www.gresham.ac.uk/node/11527"],
    ["The Grand Tour — Itinerary (Fitzwilliam Museum, University of Cambridge)", "https://fitzmuseum.cam.ac.uk/explore-our-collection/highlights/context/stories-and-histories/the-grand-tour-itinerary"],
    ["The Grand Tour: a moral education? (National Gallery)", "https://nationalgallery.org.uk/paintings/learn-about-art/paintings-in-depth/the-grand-tour?viewPage=2"],
  ],
  levels: {
    A2: {
      text: `
<h2>A long trip to learn about the world</h2>
<p>About 300 years ago, rich families in Britain had a special tradition. When a young man finished school or university, he went on a long trip around Europe. This trip was called the "Grand Tour". It could last a few months or several years.</p>
<p>The young traveler usually went with a tutor, an older man who taught him and watched his behavior. People sometimes called this tutor a "bear-leader", as a joke. Servants traveled with them too. They crossed the sea to France, visited Paris, crossed the Alps — often in very difficult conditions — and then went to Italy.</p>
<p>Italy was the most important part of the trip. In Rome, the young men saw ancient ruins like the Colosseum. In Florence, they saw Renaissance paintings and sculptures. In Venice, they enjoyed the canals and the carnival. In Naples, they visited the volcano Vesuvius and the ruins of Pompeii. Many of them learned Italian and French, took lessons in art or dancing and bought paintings, statues and books to take home.</p>
<p>The Grand Tour was not always serious. Some young men spent more time at parties than in museums. But the tradition changed travel forever. It created famous routes, the first guidebooks for tourists and the habit of buying souvenirs.</p>`,
      vocab: [["tradition", "tradição"], ["trip", "viagem"], ["to last", "durar"], ["traveler", "viajante"], ["tutor", "tutor, preceptor"], ["behavior", "comportamento"], ["servant", "criado, empregado"], ["to cross", "atravessar"], ["ruins", "ruínas"], ["canal", "canal"], ["carnival", "carnaval"], ["lesson", "aula"], ["to take home", "levar para casa"], ["guidebook", "guia de viagem"], ["souvenir", "lembrança, suvenir"]],
      task: {
        pt: `<p>Escreva de 3 a 5 frases em inglês sobre o texto. Responda: o que era o Grand Tour? Qual país era o mais importante? Se você pudesse fazer uma grande viagem de um ano, para onde iria e o que gostaria de aprender?</p><p>Use o passado simples para o texto e <i>would</i> para a sua viagem imaginária.</p>`,
        en: `<p>Write 3 to 5 sentences in English about the text. Answer: what was the Grand Tour? Which country was the most important? If you could take a long one-year trip, where would you go and what would you like to learn?</p><p>Use the past simple for the text and <i>would</i> for your imaginary trip.</p>` },
      ex: [
        [
          ["The Grand Tour was a tradition of rich families in ___.", ["Britain", "Italy", "Brazil"], "Grã-Bretanha.", "Britain."],
          ["The tutor was sometimes called ___.", ["a bear-leader", "a captain", "a guide dog"], "Bear-leader.", "A bear-leader."],
          ["The most important part of the trip was ___.", ["Italy", "France", "the Alps"], "A Itália.", "Italy."],
          ["In Naples, travelers visited ___.", ["Vesuvius and Pompeii", "the Colosseum", "the canals"], "O Vesúvio e Pompeia.", "Vesuvius and Pompeii."],
          ["The Grand Tour created the habit of ___.", ["buying souvenirs", "flying", "camping"], "Comprar suvenires.", "Buying souvenirs."]
        ],
        [
          ["A person who travels is a ___.", ["traveler", "servant", "tutor"], "Traveler — viajante.", "Traveler."],
          ["The remains of old buildings are ___.", ["ruins", "canals", "lessons"], "Ruins — ruínas.", "Ruins."],
          ["A book with information for tourists is a ___.", ["guidebook", "souvenir", "ticket"], "Guidebook — guia.", "Guidebook."],
          ["Something you buy to remember a place is a ___.", ["souvenir", "tradition", "behavior"], "Souvenir — lembrança.", "Souvenir."],
          ["To go from one side to the other is to ___.", ["cross", "last", "enjoy"], "Cross — atravessar.", "Cross."]
        ],
        { lines: [
            "Rich young men went on a long [[1]] around Europe.",
            "A [[2]] traveled with them and watched their behavior.",
            "They crossed the [[3]] to go to Italy.",
            "In Rome, they saw ancient [[4]]. They bought paintings and [[5]] to take home. The tradition created the first [[6]] for tourists."
          ],
          bank: ["trip", "tutor", "Alps", "ruins", "statues", "guidebooks", "job", "doctor", "cars"],
          answers: { 1: "trip", 2: "tutor", 3: "Alps", 4: "ruins", 5: "statues", 6: "guidebooks" },
          why: {
            1: ["Trip — viagem.", "Trip."],
            2: ["Tutor — preceptor.", "Tutor."],
            3: ["The Alps — os Alpes.", "The Alps."],
            4: ["Ruins — ruínas.", "Ruins."],
            5: ["Statues — estátuas.", "Statues."],
            6: ["Guidebooks — guias.", "Guidebooks."]
          } },
        { id: "would-imaginary", title: "Imagining a Trip: would + verb",
          ipt: "Escolha a forma correta. Para situações imaginárias, use would + verbo base (I would go). Na condição, use o passado (If I had time...).",
          ien: "Choose the correct form. For imaginary situations, use would + base verb (I would go). In the condition, use the past (If I had time...).",
          lines: [
            "If I had a year free, I [[1]] travel around Europe.",
            "I would [[2]] Rome first.",
            "If I [[3]] Italian, I would talk to local people.",
            "I [[4]] buy a lot of souvenirs.",
            "Would you [[5]] with a tutor?"
          ],
          opts: { 1: ["would", "will", "am"], 2: ["visit", "visited", "visiting"], 3: ["spoke", "speak", "would speak"], 4: ["wouldn't", "won't", "don't"], 5: ["travel", "traveled", "to travel"] },
          answers: { 1: "would", 2: "visit", 3: "spoke", 4: "wouldn't", 5: "travel" },
          why: {
            1: ["Imaginário: would.", "Imaginary: would."],
            2: ["Would + verbo base.", "Would + base verb."],
            3: ["Condição imaginária: passado (spoke).", "Imaginary condition: past."],
            4: ["Negativa: wouldn't.", "Negative: wouldn't."],
            5: ["Would you + verbo base?", "Would you + base verb?"]
          } }
      ]
    },
    B1: {
      text: `
<h2>The Grand Tour: travel as education</h2>
<p>From the late seventeenth century until the early nineteenth, a long journey across Europe was considered an essential part of a young British gentleman's education. The phrase "Grand Tour" was popularized by Richard Lassels, an English Catholic priest who had made the journey several times, in a guidebook to Italy published in 1670. By the mid-eighteenth century, the tour had become fashionable among the British upper classes and was also undertaken by wealthy young men from other northern European countries and, later, from the Americas.</p>
<p>Grand Tourists were usually in their late teens or early twenties. They traveled with a tutor, often a clergyman or scholar, who was expected to supervise their studies and their morals; the tutor was jokingly known as a "bear-leader". A typical route went from England to Paris, where the young men might take lessons in French, fencing and dancing, and then across the Alps — sometimes carried over mountain passes in chairs — into Italy. There, they visited Turin, Milan, Venice, Florence, Rome and Naples, admiring classical ruins, Renaissance art and Baroque churches. Some ventured as far as Sicily or Greece.</p>
<p>The tour was meant to teach languages, manners and taste, and to prepare young men for public life. In practice, results varied. Satirists mocked travelers who returned with expensive habits, poor judgment and little real knowledge. Others, however, came back with a deep love of art and architecture, and their purchases — paintings by Canaletto, portraits by Pompeo Batoni, ancient sculptures — filled British country houses and later many museums.</p>
<p>The Grand Tour declined in the nineteenth century, partly because of wars and partly because railways and steamships made travel faster, cheaper and accessible to the middle classes. But it left a lasting legacy: established tourist routes, guidebooks, the souvenir trade and the very idea that travel can be a form of education.</p>`,
      vocab: [["gentleman", "cavalheiro"], ["to popularize", "popularizar"], ["priest", "padre, sacerdote"], ["fashionable", "na moda"], ["to undertake", "empreender, fazer"], ["clergyman", "clérigo"], ["to supervise", "supervisionar"], ["morals", "moral, conduta"], ["fencing", "esgrima"], ["mountain pass", "passo de montanha"], ["to venture", "aventurar-se"], ["manners", "boas maneiras"], ["taste", "gosto"], ["satirist", "satirista"], ["judgment", "discernimento"], ["purchase", "compra"], ["legacy", "legado"]],
      task: {
        pt: `<p>Escreva um parágrafo de 80 a 120 palavras em inglês. Explique, com as suas palavras, quais eram os objetivos do Grand Tour e por que ele terminou. Depois compare com hoje: intercâmbios e \"gap years\" são uma versão moderna do Grand Tour? Por quê?</p><p>Dica: use <i>was meant to, in practice, nowadays</i>.</p>`,
        en: `<p>Write a paragraph of 80 to 120 words in English. Explain, in your own words, what the goals of the Grand Tour were and why it ended. Then compare with today: are exchange programs and gap years a modern version of the Grand Tour? Why?</p><p>Tip: use <i>was meant to, in practice, nowadays</i>.</p>` },
      ex: [
        [
          ["The phrase \"Grand Tour\" was popularized by ___.", ["Richard Lassels, a Catholic priest", "Canaletto", "a British king"], "Richard Lassels, um padre católico.", "Richard Lassels, a Catholic priest."],
          ["Grand Tourists were usually ___.", ["in their late teens or early twenties", "children", "retired men"], "No fim da adolescência ou início dos vinte.", "Late teens or early twenties."],
          ["In Paris, young men might take lessons in ___.", ["French, fencing and dancing", "cooking", "engineering"], "Francês, esgrima e dança.", "French, fencing and dancing."],
          ["Satirists criticized travelers who returned with ___.", ["expensive habits and little knowledge", "too many books", "new languages"], "Hábitos caros e pouco conhecimento.", "Expensive habits, little knowledge."],
          ["The Grand Tour declined partly because ___.", ["railways and steamships made travel accessible to more people", "Italy closed its borders", "guidebooks disappeared"], "Trens e navios a vapor popularizaram as viagens.", "Railways and steamships opened travel."]
        ],
        { title: "Travel History Vocabulary in Context",
          lines: [
            "By the 1750s, the tour had become very [[1]].",
            "The tutor was expected to [[2]] the young man's studies.",
            "They crossed the Alps through mountain [[3]].",
            "Some [[4]] as far as Sicily or Greece.",
            "The tour was meant to teach languages, manners and [[5]].",
            "Their [[6]] filled British country houses."
          ],
          bank: ["fashionable", "supervise", "passes", "ventured", "taste", "purchases", "boring", "forget", "rivers"],
          answers: { 1: "fashionable", 2: "supervise", 3: "passes", 4: "ventured", 5: "taste", 6: "purchases" },
          why: {
            1: ["Fashionable — na moda.", "Fashionable."],
            2: ["Supervise — supervisionar.", "Supervise."],
            3: ["Mountain passes — passos.", "Mountain passes."],
            4: ["Ventured — aventuraram-se.", "Ventured."],
            5: ["Taste — gosto.", "Taste."],
            6: ["Purchases — compras.", "Purchases."]
          } },
        { lines: [
            "The tour was an [[1]] part of education.",
            "The tutor was [[2]] known as a bear-leader.",
            "Some travelers showed poor [[3]].",
            "Railways made travel [[4]] to the middle classes.",
            "The tour left a [[5]] legacy.",
            "Travel can be a form of [[6]]."
          ],
          hint: { 1: "ESSENCE", 2: "JOKE", 3: "JUDGE", 4: "ACCESS", 5: "LAST", 6: "EDUCATE" },
          answers: { 1: "essential", 2: "jokingly", 3: "judgment", 4: "accessible", 5: "lasting", 6: "education" },
          why: {
            1: ["Adjetivo — essential.", "Adjective — essential."],
            2: ["Advérbio — jokingly.", "Adverb — jokingly."],
            3: ["Substantivo — judgment.", "Noun — judgment."],
            4: ["Adjetivo — accessible.", "Adjective — accessible."],
            5: ["Adjetivo -ing — lasting.", "-ing adjective — lasting."],
            6: ["Substantivo — education.", "Noun — education."]
          } },
        [
          ["The nickname \"bear-leader\" suggests that the young men were ___.", ["sometimes hard to control", "very obedient", "animals"], "Às vezes difíceis de controlar.", "Sometimes hard to control."],
          ["Italy was the main destination because of its ___.", ["classical ruins and art", "cheap hotels", "cold weather"], "Ruínas clássicas e arte.", "Classical ruins and art."],
          ["The works bought on the tour later ended up in many museums, which shows that ___.", ["the tour shaped British art collections", "the travelers were poor", "Italy gave them away"], "O tour moldou as coleções britânicas.", "It shaped British collections."],
          ["The main legacy of the Grand Tour, according to the text, is ___.", ["the idea that travel can educate", "the end of tourism", "the invention of trains"], "A ideia de que viajar educa.", "Travel as education."]
        ]
      ]
    },
    B2: {
      text: `
<h2>Milords abroad: the Grand Tour and the making of modern tourism</h2>
<p>For roughly two centuries, a privileged minority of young Britons rounded off their education with an extended journey through continental Europe. The term "Grand Tour" gained currency through Richard Lassels, an English Catholic priest and veteran traveller, whose <i>Voyage of Italy</i> appeared in 1670. The custom reached its zenith in the eighteenth century, when relative stability on the Continent made such journeys easier, and it attracted not only the British aristocracy and wealthy gentry but also travellers from the Netherlands, Scandinavia, the German states and, eventually, the Americas.</p>
<p>The archetypal Grand Tourist was a young man of about twenty, accompanied by a tutor — the so-called bear-leader — whose task was to supervise his studies, protect his health and, as far as possible, restrain his appetite for gambling and romance. After a period in Paris acquiring polish in French, dancing and fencing, the party would cross the Alps, frequently via the Mont Cenis pass, where travellers were carried in chairs while their carriages were dismantled and transported by mule. Italy was the destination that justified the effort: Venice for its spectacle and carnival, Florence for Renaissance art, Rome for classical antiquity and the splendours of the Church, and Naples for Vesuvius and the newly excavated cities of Herculaneum and Pompeii.</p>
<p>Contemporaries disagreed about the tour's value. Moralists and satirists portrayed returning travellers as affected, extravagant and morally corrupted, and some critics argued that young men learned more vice than virtue abroad. Yet the tour also served genuine educational and social ends. It cultivated a shared visual and literary culture, created networks among Europe's elites, and fuelled a vast trade in art and antiquities. Painters such as Canaletto in Venice and Pompeo Batoni in Rome built careers largely on British patronage, and the sculptures, paintings and books shipped home transformed British country houses and, ultimately, public collections.</p>
<p>By the early nineteenth century the classic Grand Tour was fading. The Revolutionary and Napoleonic Wars disrupted travel, and the arrival of railways and steamships soon opened the Continent to middle-class travellers with shorter holidays and smaller budgets. Nevertheless, the tour bequeathed a remarkable set of institutions to modern tourism: standard itineraries, guidebooks, the professional guide or cicerone, the souvenir trade and the conviction that encountering other cultures at first hand is itself a form of education. It is no coincidence that the English word "tourist" dates from this period.</p>`,
      vocab: [["to round off", "completar, arrematar"], ["to gain currency", "ganhar circulação"], ["zenith", "auge"], ["gentry", "pequena nobreza, aristocracia rural"], ["archetypal", "arquetípico, típico"], ["to restrain", "conter"], ["gambling", "jogos de azar"], ["polish", "refinamento"], ["to dismantle", "desmontar"], ["mule", "mula"], ["splendour", "esplendor"], ["affected", "afetado, pretensioso"], ["extravagant", "extravagante, perdulário"], ["to fuel", "alimentar, impulsionar"], ["patronage", "patrocínio, mecenato"], ["to disrupt", "perturbar, interromper"], ["to bequeath", "legar"], ["itinerary", "roteiro"], ["cicerone", "cicerone, guia"], ["at first hand", "em primeira mão"]],
      task: {
        pt: `<p>Escreva de 150 a 200 palavras em inglês, em dois parágrafos.</p><ol><li>Explique quais instituições do turismo moderno nasceram com o Grand Tour.</li><li>Os críticos da época diziam que os jovens voltavam com mais vícios do que virtudes. Hoje, o turismo de massa também recebe críticas. Viajar ainda educa, ou virou só consumo? Dê exemplos.</li></ol>`,
        en: `<p>Write 150 to 200 words in English, in two paragraphs.</p><ol><li>Explain which institutions of modern tourism were born with the Grand Tour.</li><li>Critics at the time said young men returned with more vice than virtue. Today, mass tourism is also criticized. Does travel still educate, or has it become mere consumption? Give examples.</li></ol>` },
      ex: [
        [
          ["The custom reached its zenith in the 18th century partly because of ___.", ["relative stability in Europe", "cheap flights", "railways"], "Relativa estabilidade na Europa.", "Relative stability."],
          ["The bear-leader's task included ___.", ["restraining the young man's gambling and romance", "carrying the luggage", "painting portraits"], "Conter jogos e romances.", "Restraining gambling and romance."],
          ["At the Mont Cenis pass, carriages were ___.", ["dismantled and carried by mules", "left behind", "pulled by trains"], "Desmontadas e levadas por mulas.", "Dismantled and carried by mules."],
          ["Canaletto and Batoni are mentioned as examples of ___.", ["painters supported by British patronage", "bear-leaders", "critics of the tour"], "Pintores com mecenato britânico.", "Painters with British patronage."],
          ["The text notes that the word \"tourist\" ___.", ["dates from the Grand Tour period", "is Italian", "appeared in 1990"], "Data do período do Grand Tour.", "Dates from that period."]
        ],
        { lines: [
            "Young Britons rounded [[1]] their education with a journey.",
            "The term gained currency [[2]] Richard Lassels.",
            "The tutor was to restrain, as far [[3]] possible, his appetite for gambling.",
            "Travellers were carried in chairs [[4]] their carriages were dismantled.",
            "Italy was the destination [[5]] justified the effort.",
            "Some critics argued that young men learned more vice [[6]] virtue abroad.",
            "Wars disrupted travel, and railways soon opened the Continent [[7]] the middle classes.",
            "It is [[8]] coincidence that the word \"tourist\" dates from this period."
          ],
          answers: { 1: "off", 2: "through", 3: "as", 4: "while", 5: ["that", "which"], 6: "than", 7: "to", 8: "no" },
          why: {
            1: ["Round off — arrematar.", "Round off."],
            2: ["Through — por meio de.", "Through."],
            3: ["As far as possible.", "As far as possible."],
            4: ["While — enquanto.", "While."],
            5: ["Pronome relativo: that/which.", "Relative pronoun: that/which."],
            6: ["More X than Y.", "More X than Y."],
            7: ["Open X to Y.", "Open X to Y."],
            8: ["It is no coincidence.", "It is no coincidence."]
          } },
        { lines: [
            "He was the [[1]] Grand Tourist.",
            "Paris gave the young men social [[2]].",
            "Satirists portrayed travellers as [[3]].",
            "The tour created networks among Europe's [[4]].",
            "British [[5]] supported many painters.",
            "Encountering other cultures is a form of [[6]]."
          ],
          hint: { 1: "ARCHETYPE", 2: "POLISHED", 3: "EXTRAVAGANCE", 4: "ELITIST", 5: "PATRON", 6: "EDUCATE" },
          answers: { 1: "archetypal", 2: "polish", 3: "extravagant", 4: "elites", 5: "patronage", 6: "education" },
          why: {
            1: ["Adjetivo — archetypal.", "Adjective — archetypal."],
            2: ["Substantivo — polish.", "Noun — polish."],
            3: ["Adjetivo — extravagant.", "Adjective — extravagant."],
            4: ["Substantivo plural — elites.", "Plural noun — elites."],
            5: ["Substantivo — patronage.", "Noun — patronage."],
            6: ["Substantivo — education.", "Noun — education."]
          } },
        { lines: [
            ["Young Britons completed their education with a long journey.", "ROUNDED", "Young Britons [[1]] education with a long journey."],
            ["The term became widely used thanks to Richard Lassels.", "CURRENCY", "The term [[2]] Richard Lassels."],
            ["The tutor tried to control the young man's appetite for gambling.", "RESTRAIN", "The tutor tried [[3]] appetite for gambling."],
            ["The wars interrupted travel across Europe.", "DISRUPTED", "Travel across Europe [[4]] the wars."],
            ["The tour left modern tourism a remarkable set of institutions.", "BEQUEATHED", "The tour [[5]] a remarkable set of institutions."]
          ],
          answers: {
            1: ["rounded off their"],
            2: ["gained currency through"],
            3: ["to restrain the young man's", "to restrain his"],
            4: ["was disrupted by"],
            5: ["bequeathed to modern tourism", "bequeathed modern tourism"]
          },
          why: {
            1: ["Round off.", "Round off."],
            2: ["Gain currency through.", "Gain currency through."],
            3: ["Try to restrain.", "Try to restrain."],
            4: ["Passiva: was disrupted by.", "Passive: was disrupted by."],
            5: ["Bequeath X to Y.", "Bequeath X to Y."]
          } }
      ]
    },
    C1: {
      text: `
<h2>Education, display and desire: reassessing the Grand Tour</h2>
<p>The Grand Tour occupies an ambiguous place in cultural memory. To its admirers it represents a golden age of cultivated travel, when young men immersed themselves in the art and antiquities of Europe and returned refined by the experience. To its critics, then and now, it was a ritual of privilege: an expensive rite of passage in which a narrow elite consumed the Continent's heritage, acquired its treasures and confirmed its own sense of superiority. Both views capture something real, and the most illuminating recent scholarship has tried to hold them together rather than choose between them.</p>
<p>The practice crystallized in the seventeenth century — Richard Lassels, an English Catholic priest and experienced guide, gave it its name in 1670 — and flourished during the long eighteenth century. Its standard form involved a young man of rank, typically between seventeen and twenty-two, travelling for anything from several months to several years with a tutor whose authority was more aspirational than real. The itinerary was broadly codified: Paris for language, dancing and the manners of polite society; the Alps, experienced initially as an obstacle and only later, under the influence of the Romantic sublime, as an attraction; and Italy as the culmination, with Rome as its spiritual and intellectual centre. The tour was thus as much a curriculum as a journey, intended to furnish future landowners, magistrates and members of Parliament with classical learning, cosmopolitan polish and the discernment expected of a ruling class.</p>
<p>Its outcomes were uneven. Contemporary satire abounds with portraits of returning travellers who had acquired affectations, debts and dubious companions rather than wisdom, and some commentators warned that exposure to Catholic Europe would erode Protestant virtue. Yet the tour also generated substantial cultural capital. It sustained an international market in which Italian painters, antiquarians and dealers catered to British demand; it produced a vast body of letters, diaries and travel accounts; and it seeded the collections of country houses that would, in time, pass into public museums. The Grand Tour, in other words, was a mechanism for the transfer of objects and ideas as well as a rite of personal formation.</p>
<p>Its decline in the early nineteenth century owed something to war and more to technology. Railways and steamships compressed distances and costs, and entrepreneurs such as Thomas Cook would soon offer organized continental tours to a middle-class public. Yet much of what we now recognize as tourism — the canonical itinerary, the guidebook, the professional guide, the souvenir, the photograph's ancestor in the painted <i>veduta</i>, and the moral ambivalence surrounding travel as both self-improvement and conspicuous consumption — was inherited from the Grand Tour. The debates it provoked about whether travel educates or merely gratifies remain, in an age of mass tourism, strikingly current.</p>`,
      vocab: [["ambiguous", "ambíguo"], ["cultivated", "culto, refinado"], ["rite of passage", "rito de passagem"], ["illuminating", "esclarecedor"], ["to crystallize", "cristalizar-se"], ["of rank", "de posição social elevada"], ["aspirational", "aspiracional, mais desejado que real"], ["to codify", "codificar, sistematizar"], ["the sublime", "o sublime"], ["culmination", "ápice"], ["curriculum", "currículo"], ["magistrate", "magistrado"], ["cosmopolitan", "cosmopolita"], ["discernment", "discernimento"], ["affectation", "afetação"], ["to erode", "corroer"], ["cultural capital", "capital cultural"], ["antiquarian", "antiquário"], ["to cater to", "atender a"], ["veduta", "veduta (pintura de paisagem urbana)"], ["conspicuous consumption", "consumo ostentatório"], ["to gratify", "gratificar, satisfazer"]],
      task: {
        pt: `<p>Escreva um ensaio curto, de 250 a 300 palavras, em inglês. Pergunta: viajar educa ou apenas satisfaz desejos e status? Use o Grand Tour e um exemplo do turismo atual (intercâmbios, viagens para redes sociais, turismo de massa).</p><p>Considere ao menos um contra-argumento e conclua com uma posição clara. Use registro formal.</p>`,
        en: `<p>Write a short essay of 250 to 300 words in English. Question: does travel educate, or does it merely gratify desire and status? Use the Grand Tour and an example from today's tourism (exchange programs, travel for social media, mass tourism).</p><p>Address at least one counterargument and end with a clear position. Use a formal register.</p>` },
      about: "on whether travel educates or merely gratifies desire and status",
      ex: [
        [
          ["The author says recent scholarship tries to ___.", ["hold both admiring and critical views together", "prove the tour was useless", "ignore the critics"], "Conciliar as duas visões.", "Hold both views together."],
          ["The tutor's authority is described as ___.", ["more aspirational than real", "absolute", "legal"], "Mais aspiracional que real.", "More aspirational than real."],
          ["The Alps were first seen as ___ and later as an attraction.", ["an obstacle", "a museum", "a resort"], "Um obstáculo.", "An obstacle."],
          ["Some commentators feared that exposure to Catholic Europe would ___.", ["erode Protestant virtue", "improve manners", "increase trade"], "Corroer a virtude protestante.", "Erode Protestant virtue."],
          ["The tour is described as a mechanism for ___.", ["transferring objects and ideas", "military training", "religious conversion"], "Transferir objetos e ideias.", "Transferring objects and ideas."],
          ["According to the author, the debate about whether travel educates is ___.", ["still current", "settled", "irrelevant today"], "Ainda atual.", "Still current."]
        ],
        { lines: [
            "Both views capture something real, [[1]] scholarship has tried to hold them together.",
            "They tried to hold them together rather [[2]] choose between them.",
            "Young men travelled for anything [[3]] several months to several years.",
            "The tour was [[4]] much a curriculum as a journey.",
            "Satire abounds [[5]] portraits of returning travellers.",
            "Italian dealers catered [[6]] British demand.",
            "Its decline owed something to war and more [[7]] technology.",
            "The debates [[8]] provoked remain strikingly current."
          ],
          answers: { 1: "and", 2: "than", 3: "from", 4: "as", 5: "with", 6: "to", 7: "to", 8: "it" },
          why: {
            1: ["And — e.", "And."],
            2: ["Rather than.", "Rather than."],
            3: ["Anything from X to Y.", "Anything from X to Y."],
            4: ["As much X as Y.", "As much X as Y."],
            5: ["Abound with.", "Abound with."],
            6: ["Cater to.", "Cater to."],
            7: ["Owe X to Y.", "Owe X to Y."],
            8: ["Relativa sem pronome: the debates (that) it provoked.", "Reduced relative: (that) it provoked."]
          } },
        { lines: [
            "The tour has an [[1]] place in cultural memory.",
            "Recent scholarship has been very [[2]].",
            "The tutor's authority was [[3]].",
            "The tour gave young men [[4]] polish.",
            "Satire shows travellers with many [[5]].",
            "Travel can be a form of [[6]] consumption."
          ],
          hint: { 1: "AMBIGUITY", 2: "ILLUMINATE", 3: "ASPIRE", 4: "COSMOPOLIS", 5: "AFFECT", 6: "CONSPICUOUSLY" },
          answers: { 1: "ambiguous", 2: "illuminating", 3: "aspirational", 4: "cosmopolitan", 5: "affectations", 6: "conspicuous" },
          why: {
            1: ["Adjetivo — ambiguous.", "Adjective — ambiguous."],
            2: ["Adjetivo -ing — illuminating.", "-ing adjective — illuminating."],
            3: ["Adjetivo — aspirational.", "Adjective — aspirational."],
            4: ["Adjetivo — cosmopolitan.", "Adjective — cosmopolitan."],
            5: ["Substantivo plural — affectations.", "Plural noun — affectations."],
            6: ["Adjetivo — conspicuous.", "Adjective — conspicuous."]
          } },
        { lines: [
            ["Scholars try to combine the two views instead of choosing between them.", "RATHER", "Scholars try to hold the two views together [[1]] between them."],
            ["The tour was a curriculum to the same extent that it was a journey.", "MUCH", "The tour was [[2]] curriculum as a journey."],
            ["There are many satirical portraits of returning travellers.", "ABOUNDS", "Contemporary satire [[3]] of returning travellers."],
            ["Italian dealers supplied what British buyers wanted.", "CATERED", "Italian dealers [[4]] demand."],
            ["The decline was caused partly by war but mainly by technology.", "OWED", "The decline [[5]] war and more to technology."]
          ],
          answers: {
            1: ["rather than choose", "rather than choosing"],
            2: ["as much a"],
            3: ["abounds with portraits"],
            4: ["catered to British"],
            5: ["owed something to"]
          },
          why: {
            1: ["Rather than + verbo.", "Rather than + verb."],
            2: ["As much a X as Y.", "As much a X as Y."],
            3: ["Abound with.", "Abound with."],
            4: ["Cater to.", "Cater to."],
            5: ["Owe something to.", "Owe something to."]
          } }
      ]
    }
  }
};
