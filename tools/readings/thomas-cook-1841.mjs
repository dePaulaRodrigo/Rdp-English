export default {
  set: "thomas-cook-1841", area: "viagem", icon: "🚂", order: 591, year: 1841,
  title: "One Shilling to Loughborough",
  sub: { pt: "Thomas Cook e a primeira excursão organizada (1841)", en: "Thomas Cook and the first organized excursion (1841)" },
  sum: { pt: "Em 5 de julho de 1841, o marceneiro e pregador Thomas Cook levou cerca de 500 pessoas de trem de Leicester a Loughborough, na Inglaterra, por um xelim cada, com comida incluída. Era uma excursão para um encontro do movimento pela abstinência de álcool. A ideia — cuidar de tudo para o viajante — deu origem ao pacote turístico e a uma das empresas de viagem mais famosas do mundo.", en: "On July 5, 1841, the cabinet-maker and preacher Thomas Cook took about 500 people by train from Leicester to Loughborough, in England, for one shilling each, with food included. It was an excursion to a meeting of the temperance movement. The idea — taking care of everything for the traveler — gave rise to the package tour and to one of the most famous travel companies in the world." },
  tags: ["travel", "viagem", "tourism", "turismo", "Thomas Cook", "package tour", "pacote turístico", "excursion", "excursão", "railway", "ferrovia", "travel agency", "agência de viagens", "19th century", "século XIX"],
  pro: "travel agent or tourism professional",
  about: "about Thomas Cook and the first package tours",
  vocabCheck: "Check my travel and tourism vocabulary: tell me if any term would sound wrong or unusual to an English-speaking travel agent, and suggest the standard term.",
  styleCheck: "Comment on register and style: point out phrases that sound unnatural, too informal or translated from Portuguese, and suggest how a travel publication would phrase them.",
  sources: [
    ["The birth of the travel guide (The National Archives, UK)", "https://www.nationalarchives.gov.uk/explore-the-collection/stories/the-birth-of-the-travel-guide"],
    ["Thomas Cook (Historic UK)", "https://www.historic-uk.com/CultureUK/Thomas-Cook/"],
    ["Green plaque unveiled to honour Thomas Cook (Leicestershire County Council)", "https://www.leicestershire.gov.uk/news/green-plaque-unveiled-to-honour-thomas-cook"],
    ["Thomas Cook and the Birth of Commercial Travel (ExplorersWeb)", "https://explorersweb.com/thomas-cook-and-the-birth-of-commercial-travel/"],
  ],
  levels: {
    A2: {
      text: `
<h2>The first package trip</h2>
<p>In the 1840s, trains were new in England. Most working people had never traveled by train, and many had never left their town. Thomas Cook was a cabinet-maker — a man who made furniture — and a preacher. He was also part of the temperance movement, a group that asked people not to drink alcohol.</p>
<p>In June 1841, Cook was walking to a meeting in Leicester when he had an idea: why not use the new railway to take people to the next temperance meeting? He talked to the railway company, and they agreed to provide a special train.</p>
<p>On July 5, 1841, about 500 people got on the train in Leicester and traveled about 18 kilometers to Loughborough and back. Each ticket cost one shilling — not much money — and included food and drink. The carriages were open, there was music, and people waved at the train along the way. For most passengers, it was their first train journey.</p>
<p>The trip was a big success. Cook organized more and more excursions: first in England, then to other countries in Europe, and later to Egypt and around the world. His idea was simple: one price for transport, food and a plan. Today, we call this a "package tour".</p>`,
      vocab: [["working people", "trabalhadores"], ["cabinet-maker", "marceneiro"], ["furniture", "móveis"], ["preacher", "pregador"], ["temperance movement", "movimento pela abstinência de álcool"], ["meeting", "reunião, encontro"], ["railway", "ferrovia"], ["to provide", "fornecer"], ["ticket", "passagem, bilhete"], ["shilling", "xelim"], ["carriage", "vagão"], ["to wave", "acenar"], ["journey", "viagem"], ["excursion", "excursão"], ["package tour", "pacote turístico"]],
      task: {
        pt: `<p>Escreva de 3 a 5 frases em inglês sobre o texto. Responda: quem era Thomas Cook? Como foi a primeira excursão? Você prefere viajar com pacote (tudo organizado) ou organizar tudo sozinho? Por quê?</p><p>Use o passado simples e <i>prefer</i>.</p>`,
        en: `<p>Write 3 to 5 sentences in English about the text. Answer: who was Thomas Cook? What was the first excursion like? Do you prefer to travel with a package (everything organized) or to organize everything yourself? Why?</p><p>Use the past simple and <i>prefer</i>.</p>` },
      ex: [
        [
          ["Thomas Cook was a cabinet-maker and ___.", ["a preacher", "a train driver", "a banker"], "Pregador.", "A preacher."],
          ["The temperance movement asked people not to ___.", ["drink alcohol", "travel", "work"], "Beber álcool.", "Drink alcohol."],
          ["About ___ people went on the first excursion.", ["500", "50", "5,000"], "Cerca de 500.", "About 500."],
          ["Each ticket included ___.", ["food and drink", "a hotel", "a guidebook"], "Comida e bebida.", "Food and drink."],
          ["For most passengers, it was their first ___.", ["train journey", "meeting", "holiday abroad"], "Viagem de trem.", "Train journey."]
        ],
        [
          ["Tables, chairs and beds are ___.", ["furniture", "carriages", "tickets"], "Furniture — móveis.", "Furniture."],
          ["A piece of paper that lets you travel is a ___.", ["ticket", "meeting", "shilling"], "Ticket — passagem.", "Ticket."],
          ["One car of a train is a ___.", ["carriage", "railway", "journey"], "Carriage — vagão.", "Carriage."],
          ["To move your hand to say hello is to ___.", ["wave", "provide", "preach"], "Wave — acenar.", "Wave."],
          ["A short organized trip for a group is an ___.", ["excursion", "excuse", "office"], "Excursion — excursão.", "Excursion."]
        ],
        { lines: [
            "Thomas Cook had an idea: use the new [[1]] for a group trip.",
            "About 500 people traveled to Loughborough on a special [[2]].",
            "Each [[3]] cost one shilling.",
            "The price included [[4]] and drink. The trip was a big [[5]]. Today, we call this kind of trip a package [[6]]."
          ],
          bank: ["railway", "train", "ticket", "food", "success", "tour", "airport", "bus", "problem"],
          answers: { 1: "railway", 2: "train", 3: "ticket", 4: "food", 5: "success", 6: "tour" },
          why: {
            1: ["Railway — ferrovia.", "Railway."],
            2: ["Special train — trem especial.", "Special train."],
            3: ["Ticket — passagem.", "Ticket."],
            4: ["Food and drink.", "Food and drink."],
            5: ["Success — sucesso.", "Success."],
            6: ["Package tour.", "Package tour."]
          } },
        { id: "travel-words", title: "Trip, Travel or Journey?",
          ipt: "Escolha a palavra correta. Travel é geralmente verbo (to travel) ou atividade em geral; trip é uma viagem curta com ida e volta; journey é o percurso de um lugar a outro.",
          ien: "Choose the correct word. Travel is usually a verb or the activity in general; a trip is a short visit somewhere and back; a journey is the act of going from one place to another.",
          lines: [
            "About 500 people [[1]] to Loughborough by train.",
            "The [[2]] took about an hour.",
            "It was a one-day [[3]].",
            "Cook loved to [[4]] with his customers.",
            "Have a good [[5]]!"
          ],
          opts: { 1: ["traveled", "tripped", "journeyed to"], 2: ["journey", "travel", "travels"], 3: ["trip", "travel", "journeys"], 4: ["travel", "trip", "journey"], 5: ["trip", "travel", "traveling"] },
          answers: { 1: "traveled", 2: "journey", 3: "trip", 4: "travel", 5: "trip" },
          why: {
            1: ["Verbo: traveled.", "Verb: traveled."],
            2: ["O percurso: journey.", "The act of going: journey."],
            3: ["Viagem curta, ida e volta: trip.", "Short return visit: trip."],
            4: ["Verbo: to travel.", "Verb: to travel."],
            5: ["Expressão: Have a good trip!", "Expression: Have a good trip!"]
          } }
      ]
    },
    B1: {
      text: `
<h2>Thomas Cook and the birth of the package tour</h2>
<p>Thomas Cook was born in 1808 in Derbyshire, England, and worked as a cabinet-maker and Baptist preacher. Like many religious reformers of his time, he was a committed member of the temperance movement, which campaigned against alcohol and promoted healthier ways for working people to spend their free time. In the summer of 1841, while walking to a temperance meeting in Leicester, he had an idea: the railways, which were still a novelty, could be used to take large groups of people to rallies and educational events.</p>
<p>Cook persuaded the Midland Counties Railway Company to provide a special train. On July 5, 1841, around 500 passengers — reports vary slightly — traveled in open carriages from Leicester to a temperance gathering in Loughborough, about eleven miles away. The return ticket cost one shilling and included a meal. Crowds gathered along the line to watch, and a band accompanied the travelers. Cook's first excursion was not, strictly speaking, the first railway excursion ever organized, but it was one of the earliest to be widely advertised and carefully planned from start to finish.</p>
<p>Cook did not make money from that first trip, but he saw the potential. During the following years he organized excursions for temperance societies and Sunday schools, and in 1845 he ran his first trip for profit, to Liverpool, complete with a printed handbook. In 1851, he helped tens of thousands of people visit the Great Exhibition in London, and by 1855 he was leading tours to continental Europe. Later, his company, Thomas Cook & Son, offered journeys to Egypt, the Holy Land and around the world, and introduced conveniences such as hotel coupons and travelers' checks.</p>
<p>Cook's real innovation was not the train but the service: one person or company arranging transport, food, accommodation and information, for a single price. That model, the package tour, made travel possible for people with little money or experience. The original company eventually changed hands many times, and the modern Thomas Cook group collapsed in 2019, but the name remains linked to the idea of travel for everyone.</p>`,
      vocab: [["reformer", "reformador"], ["committed", "comprometido"], ["to campaign", "fazer campanha"], ["novelty", "novidade"], ["rally", "comício, encontro"], ["to persuade", "convencer"], ["gathering", "reunião, encontro"], ["return ticket", "passagem de ida e volta"], ["band", "banda"], ["strictly speaking", "a rigor"], ["to advertise", "anunciar, divulgar"], ["for profit", "com fins lucrativos"], ["handbook", "manual, guia"], ["convenience", "conveniência, facilidade"], ["coupon", "cupom, voucher"], ["traveler's check", "cheque de viagem"], ["accommodation", "hospedagem"]],
      task: {
        pt: `<p>Escreva um parágrafo de 80 a 120 palavras em inglês. Explique, com as suas palavras, qual foi a verdadeira inovação de Thomas Cook e como ela ajudou pessoas comuns a viajar. Depois dê um exemplo de um serviço atual que faz algo parecido (aplicativo, agência, plataforma).</p><p>Dica: use <i>not only ... but also</i> e <i>made it possible for ... to ...</i>.</p>`,
        en: `<p>Write a paragraph of 80 to 120 words in English. Explain, in your own words, what Thomas Cook's real innovation was and how it helped ordinary people travel. Then give an example of a current service that does something similar (an app, an agency, a platform).</p><p>Tip: use <i>not only ... but also</i> and <i>made it possible for ... to ...</i>.</p>` },
      ex: [
        [
          ["Cook had his idea while ___.", ["walking to a temperance meeting", "working in a factory", "traveling to Egypt"], "Caminhando para uma reunião.", "Walking to a meeting."],
          ["The train was provided by ___.", ["the Midland Counties Railway Company", "the British government", "Cook himself"], "A companhia ferroviária Midland Counties.", "The Midland Counties Railway."],
          ["The text says Cook's first excursion was ___.", ["not strictly the first, but one of the earliest well planned", "definitely the first in the world", "a failure"], "Não a primeira, mas uma das primeiras bem planejadas.", "Not the first, but among the earliest planned."],
          ["Cook's first trip for profit was in ___.", ["1845, to Liverpool", "1841, to Loughborough", "1851, to London"], "1845, para Liverpool.", "1845, to Liverpool."],
          ["Cook's company introduced ___.", ["hotel coupons and travelers' checks", "credit cards", "airplanes"], "Vouchers de hotel e cheques de viagem.", "Hotel coupons and travelers' checks."]
        ],
        { title: "Tourism Vocabulary in Context",
          lines: [
            "Cook [[1]] the railway company to provide a train.",
            "The [[2]] ticket cost one shilling.",
            "The trip was widely [[3]].",
            "In 1845 he ran his first trip [[4]] profit.",
            "He offered conveniences such as hotel [[5]].",
            "A package tour includes transport, food and [[6]]."
          ],
          bank: ["persuaded", "return", "advertised", "for", "coupons", "accommodation", "forced", "single", "hidden"],
          answers: { 1: "persuaded", 2: "return", 3: "advertised", 4: "for", 5: "coupons", 6: "accommodation" },
          why: {
            1: ["Persuaded — convenceu.", "Persuaded."],
            2: ["Return ticket — ida e volta.", "Return ticket."],
            3: ["Advertised — divulgada.", "Advertised."],
            4: ["For profit — com fins lucrativos.", "For profit."],
            5: ["Coupons — vouchers.", "Coupons."],
            6: ["Accommodation — hospedagem.", "Accommodation."]
          } },
        { lines: [
            "Cook was a [[1]] member of the movement.",
            "Railways were still a [[2]].",
            "The trip was planned [[3]].",
            "He saw the [[4]] of the idea.",
            "His company offered many [[5]].",
            "Travel became possible for people with little [[6]]."
          ],
          hint: { 1: "COMMIT", 2: "NOVEL", 3: "CAREFUL", 4: "POTENT", 5: "CONVENIENT", 6: "EXPERIENCED" },
          answers: { 1: "committed", 2: "novelty", 3: "carefully", 4: "potential", 5: "conveniences", 6: "experience" },
          why: {
            1: ["Particípio — committed.", "Participle — committed."],
            2: ["Substantivo — novelty.", "Noun — novelty."],
            3: ["Advérbio — carefully.", "Adverb — carefully."],
            4: ["Substantivo — potential.", "Noun — potential."],
            5: ["Substantivo plural — conveniences.", "Plural noun — conveniences."],
            6: ["Substantivo — experience.", "Noun — experience."]
          } },
        [
          ["The temperance movement probably liked excursions because they ___.", ["offered healthy free-time activities", "sold alcohol", "were very expensive"], "Ofereciam lazer saudável.", "Offered healthy leisure."],
          ["Crowds watching the train suggests that ___.", ["rail travel was still exciting and new", "the train was late", "people disliked Cook"], "Viajar de trem ainda era novidade.", "Rail travel was still new."],
          ["Cook's printed handbook for Liverpool shows that he ___.", ["provided information as part of the service", "wanted to sell books only", "didn't go on the trip"], "Fornecia informação como parte do serviço.", "Provided information as part of the service."],
          ["The package tour helped people with little experience because ___.", ["someone else organized everything", "it was free", "they traveled alone"], "Outra pessoa organizava tudo.", "Someone else organized everything."]
        ]
      ]
    },
    B2: {
      text: `
<h2>From temperance rally to global industry: Thomas Cook's excursion</h2>
<p>On the morning of July 5, 1841, a special train left Leicester's Campbell Street station carrying several hundred passengers — most accounts give a figure close to five hundred — in open carriages to a temperance gala in Loughborough, some eleven miles away. For one shilling, participants received the return journey, refreshments and a programme of speeches and music. The man behind the arrangement, Thomas Cook, was a thirty-two-year-old cabinet-maker and Baptist preacher whose motives were moral rather than commercial: he believed that cheap, sober recreation could draw working people away from the alehouse.</p>
<p>Excursion trains were not unknown at the time, and Cook was not, strictly speaking, the inventor of the rail outing. What distinguished his venture was the combination of elements he brought together. He negotiated a discounted fare with the Midland Counties Railway, publicized the trip through printed notices, coordinated food and entertainment at the destination, and accompanied his passengers in person. The success of the day, and the enthusiasm it aroused, persuaded him that organizing travel could become a vocation in its own right.</p>
<p>The years that followed transformed a philanthropic sideline into a business. In 1845 Cook ran his first commercial excursion, to Liverpool, issuing a handbook that described the route and its attractions. The Great Exhibition of 1851 in London provided a breakthrough: Cook's arrangements reportedly brought well over a hundred thousand visitors to the Crystal Palace. Tours to Scotland followed, then to the Paris Exhibition of 1855, Switzerland and Italy. Under his son, John Mason Cook, the firm extended its reach to Egypt — where it operated a fleet of Nile steamers — the Holy Land and round-the-world itineraries, and it pioneered instruments that reduced the friction of foreign travel, notably hotel coupons and the circular note, an early forerunner of the traveller's cheque.</p>
<p>Cook's enterprise attracted criticism as well as admiration. Some commentators sneered at the "Cook's tourists" who crowded continental sights, foreshadowing later complaints about mass tourism. Yet the essence of his model — bundling transport, accommodation, information and guidance into a single, predictable product — opened travel to social groups that had previously been excluded from it. Although the corporate descendant of his firm collapsed in 2019, stranding thousands of holidaymakers, the package holiday it popularized remains a cornerstone of the tourism industry.</p>`,
      vocab: [["gala", "gala, festa"], ["refreshments", "lanche, comes e bebes"], ["sober", "sóbrio"], ["recreation", "recreação, lazer"], ["alehouse", "taverna, cervejaria"], ["outing", "passeio"], ["discounted fare", "tarifa com desconto"], ["notice", "aviso, anúncio"], ["to arouse", "despertar"], ["vocation", "vocação"], ["philanthropic", "filantrópico"], ["sideline", "atividade paralela"], ["breakthrough", "grande avanço"], ["fleet", "frota"], ["friction", "atrito, dificuldade"], ["circular note", "nota circular (antecessora do cheque de viagem)"], ["forerunner", "precursor"], ["to sneer at", "zombar de"], ["to bundle", "agrupar, combinar"], ["to strand", "deixar retido"], ["cornerstone", "pedra angular"]],
      task: {
        pt: `<p>Escreva de 150 a 200 palavras em inglês, em dois parágrafos.</p><ol><li>Explique o que tornou a excursão de Cook diferente de outras viagens de trem da época e como ela se transformou em negócio.</li><li>Críticos zombavam dos \"turistas do Cook\". Hoje, o turismo de massa também é criticado. Quais são os benefícios e os problemas de tornar a viagem acessível a todos?</li></ol>`,
        en: `<p>Write 150 to 200 words in English, in two paragraphs.</p><ol><li>Explain what made Cook's excursion different from other train trips of the time and how it became a business.</li><li>Critics sneered at "Cook's tourists". Today, mass tourism is also criticized. What are the benefits and problems of making travel accessible to everyone?</li></ol>` },
      ex: [
        [
          ["Cook's motives for the first excursion were mainly ___.", ["moral", "commercial", "political"], "Morais.", "Moral."],
          ["What distinguished Cook's venture was ___.", ["the combination of elements he coordinated", "the speed of the train", "the price of food"], "A combinação de elementos.", "The combination of elements."],
          ["The Great Exhibition of 1851 was ___ for Cook.", ["a breakthrough", "a failure", "irrelevant"], "Um grande avanço.", "A breakthrough."],
          ["The circular note was ___.", ["an early forerunner of the traveller's cheque", "a train timetable", "a type of passport"], "Precursora do cheque de viagem.", "Forerunner of the traveller's cheque."],
          ["The modern Thomas Cook group ___.", ["collapsed in 2019", "still operates the Nile steamers", "was founded in 2019"], "Faliu em 2019.", "Collapsed in 2019."]
        ],
        { lines: [
            "The train carried several hundred passengers [[1]] open carriages.",
            "His motives were moral rather [[2]] commercial.",
            "Cheap recreation could draw working people [[3]] from the alehouse.",
            "Cook was not, strictly [[4]], the inventor of the rail outing.",
            "Organizing travel could become a vocation [[5]] its own right.",
            "Cook's arrangements reportedly brought well [[6]] a hundred thousand visitors.",
            "Some commentators sneered [[7]] \"Cook's tourists\".",
            "The package holiday opened travel to groups that had previously been excluded [[8]] it."
          ],
          answers: { 1: "in", 2: "than", 3: "away", 4: "speaking", 5: "in", 6: "over", 7: "at", 8: "from" },
          why: {
            1: ["In open carriages.", "In open carriages."],
            2: ["Rather than.", "Rather than."],
            3: ["Draw away from.", "Draw away from."],
            4: ["Strictly speaking.", "Strictly speaking."],
            5: ["In its own right.", "In its own right."],
            6: ["Well over — bem mais de.", "Well over."],
            7: ["Sneer at.", "Sneer at."],
            8: ["Excluded from.", "Excluded from."]
          } },
        { lines: [
            "Cook believed in cheap, [[1]] recreation.",
            "The trip aroused great [[2]].",
            "His first excursion was a [[3]] sideline.",
            "Hotel coupons reduced the [[4]] of foreign travel.",
            "Cook's model made travel [[5]].",
            "The collapse [[6]] thousands of holidaymakers."
          ],
          hint: { 1: "SOBRIETY", 2: "ENTHUSIASTIC", 3: "PHILANTHROPY", 4: "FRICTIONAL", 5: "PREDICT", 6: "STRAND" },
          answers: { 1: "sober", 2: "enthusiasm", 3: "philanthropic", 4: "friction", 5: "predictable", 6: "stranded" },
          why: {
            1: ["Adjetivo — sober.", "Adjective — sober."],
            2: ["Substantivo — enthusiasm.", "Noun — enthusiasm."],
            3: ["Adjetivo — philanthropic.", "Adjective — philanthropic."],
            4: ["Substantivo — friction.", "Noun — friction."],
            5: ["Predict + -able.", "Predict + -able."],
            6: ["Verbo no passado — stranded.", "Past verb — stranded."]
          } },
        { lines: [
            ["Cook's motives were moral, not commercial.", "RATHER", "Cook's motives were moral [[1]] commercial."],
            ["Technically, Cook did not invent the rail outing.", "STRICTLY", "Cook was not, [[2]], the inventor of the rail outing."],
            ["Organizing travel could become a real vocation by itself.", "RIGHT", "Organizing travel could become a vocation [[3]]."],
            ["Some commentators mocked \"Cook's tourists\".", "SNEERED", "Some commentators [[4]] \"Cook's tourists\"."],
            ["The collapse left thousands of holidaymakers unable to return home.", "STRANDING", "The firm collapsed, [[5]] holidaymakers."]
          ],
          answers: {
            1: ["rather than"],
            2: ["strictly speaking"],
            3: ["in its own right"],
            4: ["sneered at"],
            5: ["stranding thousands of"]
          },
          why: {
            1: ["Rather than.", "Rather than."],
            2: ["Strictly speaking.", "Strictly speaking."],
            3: ["In its own right.", "In its own right."],
            4: ["Sneer at.", "Sneer at."],
            5: ["Particípio presente: stranding.", "Present participle: stranding."]
          } }
      ]
    },
    C1: {
      text: `
<h2>Packaging the world: Thomas Cook and the democratization of travel</h2>
<p>Histories of tourism often begin on a railway platform in Leicester on July 5, 1841, when Thomas Cook dispatched some five hundred temperance supporters to a rally in Loughborough for a shilling apiece, refreshments included. The episode has acquired foundational status, though it was neither the first railway excursion nor, in its own terms, a business at all. Cook, a cabinet-maker and Baptist preacher, conceived it as an instrument of moral reform: cheap, sober and educational recreation that would offer working people an alternative to drink. That a global travel enterprise should have grown from such evangelical roots is one of the more instructive ironies of nineteenth-century commerce.</p>
<p>Cook's originality lay in synthesis rather than invention. Railway companies had run excursion trains before, but Cook assumed responsibility for the entire experience: he negotiated reduced fares in bulk, publicized the trip in print, arranged catering and entertainment, and travelled with his clients to ensure that all went smoothly. In doing so he identified a latent demand — not simply for transport but for the removal of uncertainty — among people who lacked the knowledge, confidence or connections to travel independently. The package, in this sense, was as much a psychological product as a logistical one.</p>
<p>The commercial potential became apparent over the following decade. Cook's first profit-making tour, to Liverpool in 1845, came with a printed handbook; his arrangements for the Great Exhibition of 1851 carried vast numbers of provincial visitors to the Crystal Palace; and from the mid-1850s he extended his operations to the Continent. His son, John Mason Cook, brought a more hard-headed managerial style, building the firm into an international operation whose Nile steamers, Middle Eastern itineraries and round-the-world tours made the name "Cook's" synonymous with organized travel. Innovations such as hotel coupons and circular notes reduced the frictions of foreign travel, prefiguring later financial instruments.</p>
<p>Success brought ambivalence. Cultivated travellers complained that "Cook's tourists" were vulgarizing the Continent, a complaint that rehearsed, in Victorian idiom, many of the anxieties now associated with mass tourism: crowding, superficiality, the commodification of culture. Such criticism often concealed class prejudice, but it also identified genuine tensions between access and experience that the industry has never fully resolved. The collapse of the modern Thomas Cook group in 2019, which left around 150,000 British holidaymakers needing repatriation, demonstrated how dependent the model had become on thin margins and debt. Yet the underlying idea — that a single intermediary can bundle travel into a predictable, affordable product — has outlived the company, migrating from printed handbooks to digital platforms. Cook's lasting legacy, then, is less a firm than a principle: that the world can be made accessible by taking its uncertainties away.</p>`,
      vocab: [["to dispatch", "enviar"], ["apiece", "cada um"], ["foundational", "fundador"], ["evangelical", "evangélico"], ["instructive", "instrutivo"], ["synthesis", "síntese"], ["in bulk", "em grande quantidade"], ["catering", "serviço de alimentação"], ["latent demand", "demanda latente"], ["logistical", "logístico"], ["apparent", "evidente"], ["provincial", "do interior, provinciano"], ["hard-headed", "pragmático, realista"], ["synonymous with", "sinônimo de"], ["to prefigure", "prefigurar, antecipar"], ["ambivalence", "ambivalência"], ["to vulgarize", "vulgarizar"], ["idiom", "linguagem, estilo"], ["commodification", "mercantilização"], ["repatriation", "repatriação"], ["intermediary", "intermediário"]],
      task: {
        pt: `<p>Escreva um ensaio curto, de 250 a 300 palavras, em inglês. Pergunta: o texto diz que o pacote turístico vendia \"a remoção da incerteza\". As plataformas digitais de hoje (reservas, avaliações, aplicativos) cumprem o mesmo papel? Isso torna a viagem melhor ou mais pobre como experiência?</p><p>Considere ao menos um contra-argumento e conclua com uma posição clara. Use registro formal.</p>`,
        en: `<p>Write a short essay of 250 to 300 words in English. Question: the text says the package tour sold "the removal of uncertainty". Do today's digital platforms (bookings, reviews, apps) play the same role? Does that make travel a better or poorer experience?</p><p>Address at least one counterargument and end with a clear position. Use a formal register.</p>` },
      about: "on whether removing uncertainty makes travel better or poorer as an experience",
      ex: [
        [
          ["According to the author, the 1841 excursion was ___.", ["neither the first railway excursion nor a business", "the first business trip in history", "a government initiative"], "Nem a primeira excursão, nem um negócio.", "Neither first nor a business."],
          ["The \"instructive irony\" is that a global business grew from ___.", ["evangelical, moral roots", "royal patronage", "military needs"], "Raízes evangélicas e morais.", "Evangelical roots."],
          ["Cook's originality lay in ___.", ["synthesis rather than invention", "inventing the train", "building hotels"], "Síntese, não invenção.", "Synthesis, not invention."],
          ["The author describes the package as partly a ___ product.", ["psychological", "medical", "religious"], "Psicológico.", "Psychological."],
          ["Criticism of \"Cook's tourists\" often concealed ___.", ["class prejudice", "religious hatred", "economic envy of France"], "Preconceito de classe.", "Class prejudice."],
          ["The 2019 collapse showed the model's dependence on ___.", ["thin margins and debt", "train travel", "religious groups"], "Margens finas e dívida.", "Thin margins and debt."]
        ],
        { lines: [
            "Cook dispatched some five hundred supporters [[1]] a shilling apiece.",
            "It was neither the first railway excursion [[2]] a business at all.",
            "[[3]] a global enterprise should have grown from such roots is ironic.",
            "His originality lay in synthesis rather [[4]] invention.",
            "He travelled with his clients to ensure that [[5]] went smoothly.",
            "The package was as much a psychological product [[6]] a logistical one.",
            "Criticism often concealed class prejudice, [[7]] it also identified genuine tensions.",
            "The idea has outlived the company, migrating [[8]] printed handbooks to digital platforms."
          ],
          answers: { 1: "for", 2: "nor", 3: "That", 4: "than", 5: ["all", "everything"], 6: "as", 7: "but", 8: "from" },
          why: {
            1: ["For + preço.", "For + price."],
            2: ["Neither X nor Y.", "Neither X nor Y."],
            3: ["Oração-sujeito: That...", "That-clause as subject."],
            4: ["Rather than.", "Rather than."],
            5: ["All/everything went smoothly.", "All/everything went smoothly."],
            6: ["As much X as Y.", "As much X as Y."],
            7: ["But — mas.", "But."],
            8: ["Migrate from X to Y.", "Migrate from X to Y."]
          } },
        { lines: [
            "The episode has acquired [[1]] status.",
            "Cook's roots were [[2]].",
            "He identified a [[3]] demand.",
            "John Mason Cook was more [[4]].",
            "Critics feared the [[5]] of culture.",
            "A single [[6]] can bundle travel into one product."
          ],
          hint: { 1: "FOUND", 2: "EVANGELIST", 3: "LATENCY", 4: "HEAD", 5: "COMMODITY", 6: "INTERMEDIATE" },
          answers: { 1: "foundational", 2: "evangelical", 3: "latent", 4: "hard-headed", 5: "commodification", 6: "intermediary" },
          why: {
            1: ["Adjetivo — foundational.", "Adjective — foundational."],
            2: ["Adjetivo — evangelical.", "Adjective — evangelical."],
            3: ["Adjetivo — latent.", "Adjective — latent."],
            4: ["Adjetivo composto — hard-headed.", "Compound adjective — hard-headed."],
            5: ["Substantivo — commodification.", "Noun — commodification."],
            6: ["Substantivo — intermediary.", "Noun — intermediary."]
          } },
        { lines: [
            ["The trip was not the first railway excursion, and it was not a business either.", "NEITHER", "The trip was [[1]] railway excursion nor a business."],
            ["Cook's originality came from combining things, not inventing them.", "LAY", "Cook's originality [[2]] rather than invention."],
            ["The package was psychological to the same extent as it was logistical.", "MUCH", "The package was [[3]] psychological product as a logistical one."],
            ["The name \"Cook's\" came to mean organized travel.", "SYNONYMOUS", "The name \"Cook's\" became [[4]] travel."],
            ["The idea has survived longer than the company.", "OUTLIVED", "The idea [[5]]."]
          ],
          answers: {
            1: ["neither the first"],
            2: ["lay in synthesis"],
            3: ["as much a"],
            4: ["synonymous with organized", "synonymous with organised"],
            5: ["has outlived the company"]
          },
          why: {
            1: ["Neither X nor Y.", "Neither X nor Y."],
            2: ["Lie in — residir em.", "Lie in."],
            3: ["As much a X as Y.", "As much a X as Y."],
            4: ["Synonymous with.", "Synonymous with."],
            5: ["Outlive — sobreviver a.", "Outlive."]
          } }
      ]
    }
  }
};
