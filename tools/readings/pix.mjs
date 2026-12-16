export default {
  set: "pix", area: "financas", icon: "⚡", order: 911, year: 2020,
  title: "Money in Seconds",
  sub: { pt: "Pix: o sistema de pagamentos instantâneos do Banco Central (2020)", en: "Pix: the Central Bank's instant payment system (2020)" },
  sum: { pt: "Lançado pelo Banco Central do Brasil em novembro de 2020, o Pix permite enviar dinheiro em segundos, a qualquer hora, usando uma chave simples como o número de telefone. Gratuito para pessoas físicas, ele se espalhou rapidamente e, em 2025, já respondia por mais da metade das transações de pagamento do país. O texto explica como o Pix funciona, por que cresceu tão rápido e que desafios ele trouxe.", en: "Launched by the Central Bank of Brazil in November 2020, Pix lets people send money in seconds, at any time, using a simple key such as a phone number. Free for individuals, it spread quickly and, by 2025, accounted for more than half of the country's payment transactions. The text explains how Pix works, why it grew so fast and what challenges it brought." },
  tags: ["finance", "finanças", "Pix", "payments", "pagamentos", "instant payments", "pagamentos instantâneos", "Banco Central", "central bank", "Brazil", "Brasil", "fintech", "banking", "financial inclusion", "inclusão financeira"],
  pro: "finance professional",
  about: "about Brazil's Pix payment system",
  vocabCheck: "Check my finance and payments vocabulary: tell me if any term would sound wrong or unusual to an English-speaking finance professional, and suggest the standard term.",
  styleCheck: "Comment on register and style: point out phrases that sound unnatural, too informal or translated from Portuguese, and suggest how a financial publication would phrase them.",
  sources: [
    ["Agência Brasil — Pix: Brazil's most important instant mobile payment method (2025)", "https://agenciabrasil.ebc.com.br/en/economia/noticia/2025-11/pix-brazils-most-important-instant-mobile-payment-method"],
    ["PYMNTS — Pix turns 5 as Brazil's real-time payments shift accelerates (2025)", "https://www.pymnts.com/real-time-payments/2025/pix-turns-5-brazil-real-time-payments-shift-accelerates/"],
    ["Crowdfund Insider — Brazil's Pix marks 5 years since launch (2025)", "https://www.crowdfundinsider.com/2025/12/256198-brazils-pix-marks-5-years-since-launch-transforming-payments-ecosystem-report-reveals/"],
    ["Banco Central do Brasil — Monetary Policy Report, December 2025 (box on Pix payments)", "https://liftchallenge.bcb.gov.br/content/ri/inflationreport/202512/rpm202512b3i.pdf"],
  ],
  levels: {
    A2: {
      text: `
<h2>Pay with Pix</h2>
<p>In the past, sending money to another person in Brazil was not always easy. Bank transfers could take hours or even a day, they only worked at certain times, and they often cost money. Many people used cash.</p>
<p>On November 16, 2020, the Central Bank of Brazil launched Pix. With Pix, you can send money in a few seconds, 24 hours a day, seven days a week, even on Sundays and holidays. You don't need long bank numbers: you can use a "key", like your phone number or your email. For ordinary people, it is free.</p>
<p>Brazilians loved it. People use Pix to pay for coffee, share a restaurant bill with friends, pay the rent or buy things online. Street sellers and small shops show a QR code, and customers pay with their phones.</p>
<p>Pix grew very fast. In 2025, almost 170 million people used it, and in the first half of that year more than half of all payments in Brazil were made with Pix. Other countries now study it as an example.</p>`,
      vocab: [["to send money", "enviar dinheiro"], ["bank transfer", "transferência bancária"], ["certain", "certo, determinado"], ["to cost", "custar"], ["cash", "dinheiro vivo"], ["to launch", "lançar"], ["holiday", "feriado"], ["key", "chave"], ["free", "grátis"], ["bill", "conta"], ["rent", "aluguel"], ["street seller", "vendedor ambulante"], ["shop", "loja"], ["QR code", "QR code"], ["first half", "primeiro semestre"], ["example", "exemplo"]],
      task: {
        pt: `<p>Escreva de 3 a 5 frases em inglês sobre o Pix. Explique como ele funciona e diga como você o usa no dia a dia.</p><p>Use o presente simples: <i>I use, I pay, I send</i>.</p>`,
        en: `<p>Write 3 to 5 sentences in English about Pix. Explain how it works and say how you use it in your daily life.</p><p>Use the present simple: <i>I use, I pay, I send</i>.</p>` },
      ex: [
        [
          ["Before Pix, bank transfers ___.", ["could take hours", "were always instant", "were impossible"], "Podiam levar horas.", "They could take hours."],
          ["Pix was launched by ___.", ["the Central Bank of Brazil", "a private bank", "a phone company"], "O Banco Central do Brasil.", "The Central Bank of Brazil."],
          ["A Pix \"key\" can be ___.", ["your phone number", "your house key", "your password"], "O número de telefone.", "Your phone number."],
          ["For ordinary people, Pix is ___.", ["free", "very expensive", "only for businesses"], "Grátis.", "Free."],
          ["In 2025, almost ___ people used Pix.", ["170 million", "17 million", "1.7 million"], "Quase 170 milhões.", "Almost 170 million."]
        ],
        [
          ["Money in coins and notes is ___.", ["cash", "rent", "a key"], "Cash — dinheiro vivo.", "Cash."],
          ["The money you pay to live in a house is ___.", ["rent", "a bill", "a holiday"], "Rent — aluguel.", "Rent."],
          ["A day without work, like Christmas, is a ___.", ["holiday", "transfer", "shop"], "Holiday — feriado.", "Holiday."],
          ["When something costs nothing, it is ___.", ["free", "certain", "fast"], "Free — grátis.", "Free."],
          ["The paper that shows how much you must pay in a restaurant is the ___.", ["bill", "key", "code"], "Bill — conta.", "Bill."]
        ],
        { lines: [
            "In the past, many people paid in [[1]].",
            "Bank [[2]] could take a long time.",
            "With Pix, you can use a [[3]], like your email.",
            "Friends use Pix to share a restaurant [[4]].",
            "Small shops show a QR [[5]].",
            "Pix is [[6]] for ordinary people."
          ],
          bank: ["cash", "transfers", "key", "bill", "code", "free", "letters", "door", "expensive"],
          answers: { 1: "cash", 2: "transfers", 3: "key", 4: "bill", 5: "code", 6: "free" },
          why: {
            1: ["In cash — em dinheiro vivo.", "In cash."],
            2: ["Bank transfers — transferências.", "Bank transfers."],
            3: ["Key — chave.", "Key."],
            4: ["Bill — conta.", "Bill."],
            5: ["QR code.", "QR code."],
            6: ["Free — grátis.", "Free."]
          } },
        { id: "prepositions-time", title: "In, On, At",
          ipt: "Escolha a preposição de tempo certa: in (meses, anos), on (dias, datas) ou at (horas).",
          ien: "Choose the correct preposition of time: in (months, years), on (days, dates) or at (clock times).",
          lines: [
            "Pix was launched [[1]] 2020.",
            "It started [[2]] November 16.",
            "You can use Pix [[3]] midnight.",
            "It works [[4]] Sundays too.",
            "Many people started using it [[5]] December."
          ],
          opts: { 1: ["in", "on", "at"], 2: ["on", "in", "at"], 3: ["at", "in", "on"], 4: ["on", "in", "at"], 5: ["in", "on", "at"] },
          answers: { 1: "in", 2: "on", 3: "at", 4: "on", 5: "in" },
          why: {
            1: ["Ano — in.", "Year — in."],
            2: ["Data — on.", "Date — on."],
            3: ["Hora — at.", "Clock time — at."],
            4: ["Dia da semana — on.", "Day — on."],
            5: ["Mês — in.", "Month — in."]
          } }
      ]
    },
    B1: {
      text: `
<h2>How Pix changed payments in Brazil</h2>
<p>For decades, Brazilians had a limited choice of ways to pay. Cash was common but inconvenient and unsafe; cards were accepted widely, but shops paid fees on every sale; and bank transfers — known as TED and DOC — were often slow, worked only during business hours and usually had a cost. Many people, especially those without bank accounts, depended on cash.</p>
<p>In 2018, the Central Bank of Brazil created a working group with banks, fintechs and academics to design a public instant payment system. The result, Pix, began tests on November 3, 2020, and was officially launched to everyone on November 16, 2020, during the COVID-19 pandemic. Its basic promise was simple: transfers that arrive in seconds, at any time of day or night, every day of the year. Instead of typing long account numbers, users register a "key" — a phone number, email address, tax ID number or a random code — and payments can also be made by scanning a QR code. Pix is free for individuals, and fees for businesses are generally lower than card fees.</p>
<p>Adoption was extraordinarily fast. Because the Central Bank required large financial institutions to offer Pix, almost every banking app included it from the start. People began using it to split bills, pay street vendors, receive salaries and shop online. In the first half of 2025, Pix accounted for about 51% of all payment transactions in Brazil, more than credit, debit and prepaid cards together, and it was used by almost 170 million people. In 2024 alone, it moved 26.4 trillion reais.</p>
<p>The Central Bank has continued to add features, such as Pix Cobrança for bills, scheduled payments, contactless Pix and, in 2025, Pix Automático for recurring payments. Success has also brought problems: because money arrives instantly, Pix became a target for scams, and the Central Bank has introduced new security rules and a mechanism to help victims recover money. Even so, Pix is now studied around the world as an example of how a public payment system can increase competition and financial inclusion.</p>`,
      vocab: [["inconvenient", "inconveniente"], ["unsafe", "inseguro"], ["fee", "taxa, tarifa"], ["business hours", "horário comercial"], ["working group", "grupo de trabalho"], ["academic", "acadêmico"], ["to register", "cadastrar"], ["tax ID number", "CPF/CNPJ"], ["random", "aleatório"], ["to scan", "escanear"], ["individual", "pessoa física"], ["adoption", "adoção"], ["to require", "exigir"], ["to split a bill", "dividir a conta"], ["street vendor", "vendedor ambulante"], ["feature", "funcionalidade"], ["scheduled payment", "pagamento agendado"], ["recurring payment", "pagamento recorrente"], ["scam", "golpe"], ["financial inclusion", "inclusão financeira"]],
      task: {
        pt: `<p>Escreva um parágrafo de 80 a 120 palavras em inglês. Explique, para um estrangeiro, o que é o Pix e por que ele se tornou tão popular no Brasil. Termine com a sua opinião: quais são as vantagens e os riscos de um sistema de pagamentos tão rápido?</p><p>Dica: use conectores como <i>because, for example, however, as a result</i>.</p>`,
        en: `<p>Write a paragraph of 80 to 120 words in English. Explain to a foreigner what Pix is and why it became so popular in Brazil. End with your opinion: what are the advantages and risks of such a fast payment system?</p><p>Tip: use linking words such as <i>because, for example, however, as a result</i>.</p>` },
      ex: [
        [
          ["Before Pix, TED and DOC transfers were often ___.", ["slow and limited to business hours", "free and instant", "only for businesses"], "Lentas e limitadas ao horário comercial.", "Slow and limited to business hours."],
          ["Pix was designed by ___.", ["a Central Bank working group", "one private bank", "a foreign company"], "Um grupo de trabalho do Banco Central.", "A Central Bank working group."],
          ["Almost every banking app offered Pix from the start because ___.", ["large institutions were required to", "it was very profitable", "customers paid for it"], "As grandes instituições eram obrigadas.", "Large institutions were required to."],
          ["In the first half of 2025, Pix accounted for about ___ of payment transactions.", ["51%", "15%", "90%"], "Cerca de 51%.", "About 51%."],
          ["One problem Pix brought was ___.", ["scams", "higher card fees", "fewer banks"], "Golpes.", "Scams."]
        ],
        { title: "Finance Vocabulary in Context",
          lines: [
            "Shops paid a [[1]] on every card sale.",
            "Users [[2]] a key, such as a phone number.",
            "You can pay by [[3]] a QR code.",
            "Pix is free for [[4]].",
            "Friends use Pix to [[5]] the bill.",
            "Criminals use Pix in [[6]]."
          ],
          bank: ["fee", "register", "scanning", "individuals", "split", "scams", "salary", "forget", "companies"],
          answers: { 1: "fee", 2: "register", 3: "scanning", 4: "individuals", 5: "split", 6: "scams" },
          why: {
            1: ["Fee — taxa.", "Fee."],
            2: ["Register — cadastrar.", "Register."],
            3: ["By + -ing — scanning.", "By + -ing — scanning."],
            4: ["Individuals — pessoas físicas.", "Individuals."],
            5: ["Split the bill — dividir a conta.", "Split the bill."],
            6: ["Scams — golpes.", "Scams."]
          } },
        { lines: [
            "Cash was common but [[1]].",
            "The [[2]] of Pix was extremely fast.",
            "Fees for businesses are [[3]] lower than card fees.",
            "Pix Automático is for [[4]] payments.",
            "The Central Bank improved the system's [[5]].",
            "Pix increased financial [[6]]."
          ],
          hint: { 1: "CONVENIENT", 2: "ADOPT", 3: "GENERAL", 4: "RECUR", 5: "SECURE", 6: "INCLUDE" },
          answers: { 1: "inconvenient", 2: "adoption", 3: "generally", 4: "recurring", 5: "security", 6: "inclusion" },
          why: {
            1: ["In- + convenient — inconvenient.", "In- + convenient."],
            2: ["Substantivo — adoption.", "Noun — adoption."],
            3: ["Advérbio — generally.", "Adverb — generally."],
            4: ["Adjetivo -ing — recurring.", "-ing adjective — recurring."],
            5: ["Substantivo — security.", "Noun — security."],
            6: ["Substantivo — inclusion.", "Noun — inclusion."]
          } },
        [
          ["Launching Pix during the pandemic probably helped because ___.", ["people avoided cash and shops", "banks were closed forever", "cards stopped working"], "As pessoas evitavam dinheiro e lojas.", "People avoided cash and shops."],
          ["The rule requiring large banks to offer Pix suggests that ___.", ["the Central Bank wanted fast, universal adoption", "banks asked for it", "Pix was optional"], "O BC queria adoção rápida e universal.", "The Central Bank wanted fast, universal adoption."],
          ["The comparison with cards shows that Pix ___.", ["took business from card companies", "helped card companies", "had no effect on cards"], "Tirou espaço dos cartões.", "It took business from cards."],
          ["The scam problem shows that instant payments ___.", ["need strong security", "are always safe", "should be banned"], "Precisam de segurança forte.", "They need strong security."]
        ]
      ]
    },
    B2: {
      text: `
<h2>A public platform for private money</h2>
<p>Until 2020, moving money in Brazil was a surprisingly costly affair. Card payments carried merchant fees that were high by international standards, interbank transfers were restricted to business hours and usually charged for, and cash — expensive to handle and easy to steal — remained the default for millions of people outside the banking system. The Central Bank of Brazil concluded that market forces alone were unlikely to deliver a cheap, universal alternative, and in 2018 it convened a working group of banks, payment companies, fintechs and academics to design one.</p>
<p>Pix, launched for all users on November 16, 2020, after a brief trial period, was built around a handful of deliberate choices. Transfers settle in seconds, around the clock, every day of the year. Users identify accounts with simple aliases — a phone number, email, tax ID or random key — or by scanning QR codes. Transactions are free for individuals and cheap for businesses. Crucially, the Central Bank both operates the infrastructure and required the largest financial institutions to participate, guaranteeing that Pix was available in virtually every banking app on day one and that no single private network could control access to it.</p>
<p>The response exceeded expectations. Within months Pix had become the standard way to split bills, pay informal workers and settle small purchases, and its use spread rapidly to e-commerce and salaries. By the first half of 2025 it accounted for roughly 51% of payment transactions by number — more than all card types combined — and it had almost 170 million users. In 2024 it moved 26.4 trillion reais, about twice the country's GDP. The Central Bank has since extended the platform with features for invoices, scheduled and contactless payments and, in 2025, automatic recurring debits.</p>
<p>Instant, irreversible payments have a downside, however: they are attractive to fraudsters, and scams involving Pix became a persistent problem, prompting successive tightening of security rules and a special return mechanism for victims. The broader lesson concerns the role of the state. Pix shows that a central bank can act as more than a regulator: by building shared infrastructure and opening it to all, it can lower costs, intensify competition and bring millions of people into the formal financial system.</p>`,
      vocab: [["costly affair", "assunto caro"], ["merchant fee", "taxa do lojista"], ["interbank", "interbancário"], ["default", "padrão"], ["to convene", "reunir, convocar"], ["to settle", "liquidar (pagamento)"], ["around the clock", "24 horas por dia"], ["alias", "apelido, identificador"], ["infrastructure", "infraestrutura"], ["virtually", "praticamente"], ["informal worker", "trabalhador informal"], ["by number", "em quantidade"], ["GDP", "PIB"], ["invoice", "fatura, boleto"], ["recurring debit", "débito recorrente"], ["irreversible", "irreversível"], ["fraudster", "fraudador"], ["persistent", "persistente"], ["to tighten", "endurecer, apertar"], ["to intensify", "intensificar"]],
      task: {
        pt: `<p>Escreva de 150 a 200 palavras em inglês, em dois parágrafos.</p><ol><li>Explique, como num relatório para investidores estrangeiros, as escolhas de design que fizeram o Pix crescer tão rápido.</li><li>Discuta os riscos do sistema e o que ainda poderia ser melhorado.</li></ol>`,
        en: `<p>Write 150 to 200 words in English, in two paragraphs.</p><ol><li>Explain, as in a report for foreign investors, the design choices that made Pix grow so fast.</li><li>Discuss the system's risks and what could still be improved.</li></ol>` },
      ex: [
        [
          ["The Central Bank built Pix because it believed ___.", ["the market alone would not create a cheap universal option", "cash was perfect", "cards were too cheap"], "O mercado sozinho não criaria uma opção barata e universal.", "The market alone would not create one."],
          ["Requiring large institutions to participate ensured that ___.", ["Pix was available everywhere from day one", "banks could charge high fees", "only big banks used it"], "Estava disponível em todo lugar desde o início.", "It was available everywhere from day one."],
          ["The 51% figure refers to transactions ___.", ["by number, not value", "by value only", "outside Brazil"], "Em quantidade, não em valor.", "By number, not value."],
          ["Pix is attractive to fraudsters mainly because payments are ___.", ["instant and irreversible", "slow", "expensive"], "Instantâneos e irreversíveis.", "Instant and irreversible."],
          ["The author's broader lesson is that a central bank can ___.", ["build shared infrastructure, not just regulate", "replace all private banks", "eliminate fraud"], "Construir infraestrutura compartilhada.", "Build shared infrastructure."]
        ],
        { lines: [
            "Merchant fees were high [[1]] international standards.",
            "Transfers were restricted [[2]] business hours.",
            "Market forces alone were unlikely [[3]] deliver an alternative.",
            "Pix was built [[4]] a handful of deliberate choices.",
            "Transfers settle in seconds, around the [[5]].",
            "No single private network could control access [[6]] it.",
            "It accounted for more than all card types [[7]].",
            "Pix brought millions of people [[8]] the formal financial system."
          ],
          answers: { 1: "by", 2: "to", 3: "to", 4: "around", 5: "clock", 6: "to", 7: "combined", 8: "into" },
          why: {
            1: ["By international standards.", "By international standards."],
            2: ["Restricted to.", "Restricted to."],
            3: ["Unlikely to.", "Unlikely to."],
            4: ["Built around.", "Built around."],
            5: ["Around the clock.", "Around the clock."],
            6: ["Access to.", "Access to."],
            7: ["Combined — somados.", "Combined."],
            8: ["Bring into.", "Bring into."]
          } },
        { lines: [
            "Cash remained [[1]] used by millions.",
            "Pix is available in [[2]] every banking app.",
            "Its growth [[3]] expectations.",
            "Pix payments are [[4]] once sent.",
            "Scams became a [[5]] problem.",
            "Pix helped [[6]] competition among banks."
          ],
          hint: { 1: "WIDE", 2: "VIRTUAL", 3: "EXCESS", 4: "REVERSE", 5: "PERSIST", 6: "INTENSE" },
          answers: { 1: "widely", 2: "virtually", 3: "exceeded", 4: "irreversible", 5: "persistent", 6: "intensify" },
          why: {
            1: ["Advérbio — widely.", "Adverb — widely."],
            2: ["Advérbio — virtually.", "Adverb — virtually."],
            3: ["Verbo — exceeded.", "Verb — exceeded."],
            4: ["Ir- + reversible — irreversible.", "Ir- + reversible."],
            5: ["Adjetivo — persistent.", "Adjective — persistent."],
            6: ["Verbo — intensify.", "Verb — intensify."]
          } },
        { lines: [
            ["Transfers could only be made during business hours.", "RESTRICTED", "Transfers [[1]] business hours."],
            ["It was improbable that market forces alone would deliver an alternative.", "UNLIKELY", "Market forces alone [[2]] deliver an alternative."],
            ["Transfers settle in seconds, 24 hours a day.", "CLOCK", "Transfers settle in seconds, [[3]]."],
            ["Pix was available in almost every banking app.", "VIRTUALLY", "Pix was available in [[4]] banking app."],
            ["Pix's popularity was greater than anyone expected.", "EXCEEDED", "Pix's popularity [[5]]."]
          ],
          answers: {
            1: ["were restricted to"],
            2: ["were unlikely to"],
            3: ["around the clock"],
            4: ["virtually every"],
            5: ["exceeded expectations", "exceeded all expectations", "exceeded everyone's expectations"]
          },
          why: {
            1: ["Passiva — be restricted to.", "Passive — be restricted to."],
            2: ["Be unlikely to.", "Be unlikely to."],
            3: ["Around the clock.", "Around the clock."],
            4: ["Virtually every.", "Virtually every."],
            5: ["Exceed expectations.", "Exceed expectations."]
          } }
      ]
    },
    C1: {
      text: `
<h2>Pix and the central bank as infrastructure builder</h2>
<p>Discussions of payment innovation usually focus on private companies — card networks, digital wallets, fintech start-ups. Brazil's Pix is instructive precisely because its decisive actor was a public institution. Launched by the Banco Central do Brasil on November 16, 2020, after a short pilot, the system reshaped the country's payment landscape within a few years, and in doing so it challenged the assumption that a central bank's role in payments should be confined to regulation and oversight.</p>
<p>The rationale lay in a market failure that the Central Bank judged unlikely to resolve itself. Card acceptance carried merchant fees that were high by international comparison; interbank transfers were slow, available only in business hours and generally priced; and a large share of the population still transacted in cash, with the costs and insecurity that entails. Fragmented private solutions had not produced a cheap, interoperable alternative, partly because each provider had an incentive to build a closed network. Following consultations that began in 2018 with banks, payment firms, fintechs and researchers, the Central Bank opted to design, own and operate the core infrastructure itself.</p>
<p>Several design decisions proved critical. Settlement is instantaneous and continuous, around the clock. Account identification relies on simple aliases or QR codes rather than banking details. Transfers are free for individuals and inexpensive for merchants. Most consequentially, participation was made mandatory for the largest institutions, which eliminated the coordination problem that typically slows the adoption of a new network: users could expect counterparts to be reachable from the outset. Network effects did the rest. By the first half of 2025, Pix accounted for roughly 51% of payment transactions by number, surpassing all card types combined, served almost 170 million users and had processed 26.4 trillion reais in 2024 alone — approximately twice national GDP.</p>
<p>The system's speed has, inevitably, carried costs. Irrevocable instant transfers are well suited to fraud, and social-engineering scams prompted repeated tightening of transaction limits, authentication requirements and refund mechanisms. Nor has Pix eliminated the market power of incumbents so much as redistributed it, intensifying competition in some segments while leaving others intact. Its significance, nonetheless, is considerable. Pix demonstrates that a central bank can function as a builder of neutral public infrastructure on which private competition then takes place — a model now studied by authorities around the world as an alternative to leaving the architecture of everyday payments entirely to private networks.</p>`,
      vocab: [["decisive actor", "ator decisivo"], ["pilot", "projeto-piloto"], ["payment landscape", "cenário de pagamentos"], ["to confine to", "limitar a"], ["oversight", "supervisão"], ["market failure", "falha de mercado"], ["to entail", "acarretar"], ["fragmented", "fragmentado"], ["interoperable", "interoperável"], ["to opt to", "optar por"], ["settlement", "liquidação"], ["consequentially", "de forma significativa"], ["mandatory", "obrigatório"], ["coordination problem", "problema de coordenação"], ["counterpart", "contraparte"], ["from the outset", "desde o início"], ["network effects", "efeitos de rede"], ["irrevocable", "irrevogável"], ["social engineering", "engenharia social"], ["incumbent", "empresa estabelecida"]],
      task: {
        pt: `<p>Escreva um ensaio curto, de 250 a 300 palavras, em inglês. Pergunta: bancos centrais devem construir e operar sistemas de pagamento, como fez o Banco Central com o Pix, ou essa tarefa deve ficar com empresas privadas?</p><p>Apresente os dois lados, use exemplos do texto, considere ao menos um contra-argumento e conclua com uma posição clara. Use registro formal.</p>`,
        en: `<p>Write a short essay of 250 to 300 words in English. Question: should central banks build and operate payment systems, as Brazil's Central Bank did with Pix, or should this task be left to private companies?</p><p>Present both sides, use examples from the text, address at least one counterargument and end with a clear position. Use a formal register.</p>` },
      about: "on whether central banks should build payment systems",
      ex: [
        [
          ["Pix is instructive because its decisive actor was ___.", ["a public institution", "a card network", "a fintech start-up"], "Uma instituição pública.", "A public institution."],
          ["Private solutions failed to create an interoperable alternative partly because ___.", ["each provider wanted a closed network", "technology did not exist", "the law forbade it"], "Cada provedor queria uma rede fechada.", "Each provider wanted a closed network."],
          ["Mandatory participation solved ___.", ["the coordination problem of a new network", "fraud", "inflation"], "O problema de coordenação.", "The coordination problem."],
          ["\"Network effects did the rest\" means that ___.", ["each new user made Pix more useful to others", "the network was slow", "banks did all the work"], "Cada novo usuário tornava o Pix mais útil.", "Each new user made Pix more useful."],
          ["According to the author, Pix ___ incumbents' market power.", ["redistributed rather than eliminated", "completely eliminated", "increased"], "Redistribuiu, não eliminou.", "Redistributed rather than eliminated."],
          ["The author presents Pix as a model of ___.", ["neutral public infrastructure for private competition", "state monopoly", "private regulation"], "Infraestrutura pública neutra para competição privada.", "Neutral public infrastructure."]
        ],
        { lines: [
            "A central bank's role should not be confined [[1]] regulation.",
            "Cash carried the costs and insecurity that [[2]] entails.",
            "Each provider had an incentive [[3]] build a closed network.",
            "The Central Bank opted [[4]] design the infrastructure itself.",
            "Identification relies [[5]] simple aliases.",
            "Users could expect counterparts to be reachable [[6]] the outset.",
            "Irrevocable transfers are well suited [[7]] fraud.",
            "Pix has not eliminated market power so much [[8]] redistributed it."
          ],
          answers: { 1: "to", 2: "it", 3: "to", 4: "to", 5: "on", 6: "from", 7: "to", 8: "as" },
          why: {
            1: ["Confined to.", "Confined to."],
            2: ["Pronome — it.", "Pronoun — it."],
            3: ["Incentive to.", "Incentive to."],
            4: ["Opt to.", "Opt to."],
            5: ["Rely on.", "Rely on."],
            6: ["From the outset.", "From the outset."],
            7: ["Suited to.", "Suited to."],
            8: ["Not X so much as Y.", "Not X so much as Y."]
          } },
        { lines: [
            "Private solutions remained [[1]].",
            "Pix is fully [[2]] across institutions.",
            "Participation was [[3]] for large banks.",
            "Settlement is [[4]].",
            "Pix transfers are [[5]] once confirmed.",
            "The system's [[6]] has been widely studied."
          ],
          hint: { 1: "FRAGMENT", 2: "OPERATE", 3: "MANDATE", 4: "INSTANT", 5: "REVOKE", 6: "SIGNIFY" },
          answers: { 1: "fragmented", 2: "interoperable", 3: "mandatory", 4: "instantaneous", 5: "irrevocable", 6: "significance" },
          why: {
            1: ["Particípio — fragmented.", "Past participle — fragmented."],
            2: ["Inter- + operable — interoperable.", "Inter- + operable."],
            3: ["Adjetivo — mandatory.", "Adjective — mandatory."],
            4: ["Adjetivo — instantaneous.", "Adjective — instantaneous."],
            5: ["Ir- + revocable — irrevocable.", "Ir- + revocable."],
            6: ["Substantivo — significance.", "Noun — significance."]
          } },
        { lines: [
            ["A central bank's role should not be limited to regulation.", "CONFINED", "A central bank's role [[1]] regulation."],
            ["The Central Bank chose to operate the infrastructure itself.", "OPTED", "The Central Bank [[2]] the infrastructure itself."],
            ["Users knew from the beginning that others would be reachable.", "OUTSET", "Users knew [[3]] that others would be reachable."],
            ["Instant transfers are very convenient for fraudsters.", "SUITED", "Instant transfers are [[4]] fraud."],
            ["Pix redistributed incumbents' power more than it eliminated it.", "MUCH", "Pix did not eliminate incumbents' power [[5]] it."]
          ],
          answers: {
            1: ["should not be confined to", "shouldn't be confined to"],
            2: ["opted to operate"],
            3: ["from the outset"],
            4: ["well suited to", "very well suited to"],
            5: ["so much as redistribute", "so much as redistributed"]
          },
          why: {
            1: ["Modal passivo — should not be confined to.", "Modal passive."],
            2: ["Opt to + verbo.", "Opt to + verb."],
            3: ["From the outset.", "From the outset."],
            4: ["Well suited to.", "Well suited to."],
            5: ["Not X so much as Y.", "Not X so much as Y."]
          } }
      ]
    }
  }
};
