export default {
  set: "double-entry", area: "financas", icon: "📒", order: 381, year: 1494,
  title: "Every Debit Has a Credit",
  sub: { pt: "Luca Pacioli (1494) e o método das partidas dobradas", en: "Luca Pacioli (1494) and double-entry bookkeeping" },
  sum: { pt: "Em 1494, o frade e professor de matemática Luca Pacioli publicou em Veneza um grande livro de aritmética com um capítulo sobre o \"método de Veneza\" de registrar contas: cada valor aparece duas vezes, como débito e como crédito. Pacioli não inventou o sistema, mas foi o primeiro a explicá-lo num livro impresso — e o método continua no centro da contabilidade até hoje.", en: "In 1494, the friar and mathematics teacher Luca Pacioli published in Venice a large arithmetic book with a chapter on the \"method of Venice\" for keeping accounts: every amount appears twice, as a debit and as a credit. Pacioli did not invent the system, but he was the first to explain it in a printed book — and the method is still at the heart of accounting today." },
  tags: ["finance", "finanças", "accounting", "contabilidade", "bookkeeping", "escrituração", "double-entry", "partidas dobradas", "debit", "débito", "credit", "crédito", "ledger", "razão", "Pacioli", "Renaissance", "Renascimento"],
  pro: "accountant",
  about: "about Luca Pacioli and double-entry bookkeeping",
  vocabCheck: "Check my accounting vocabulary: tell me if any term would sound wrong or unusual to an English-speaking accountant, and suggest the standard term.",
  styleCheck: "Comment on register and style: point out phrases that sound unnatural, too informal or translated from Portuguese, and suggest how an accounting publication would phrase them.",
  sources: [
    ["Luca Pacioli — Summa de arithmetica (National Library of Scotland, ICAS collection)", "https://www.nls.uk/collections/rare-books/collections/icas/pacioli"],
    ["Summa di arithmetica (ICAEW Library)", "https://www.icaew.com/library/library-collection/historical-accounting-literature/highlights-of-the-collection/summa-di-arithmetica"],
    ["Devlin, K. — How double-entry bookkeeping changed the world (Mathematical Association of America)", "https://maa.org/?p=5485"],
    ["Summa de arithmetica: a classic book for bean counters (The Week)", "https://theweek.com/100094/summa-de-arithmetica-a-classic-book-for-bean-counters"],
  ],
  levels: {
    A2: {
      text: `
<h2>Writing everything twice</h2>
<p>Imagine you have a small shop. You buy a box of apples for $10 with money from your cash box. How do you write this in your notebook? Most people write one line: "Apples: −$10". But merchants in Venice, Italy, had a better idea about 500 years ago. They wrote every amount <b>two</b> times.</p>
<p>In this system, every page has two sides. One side is for "debits" and the other is for "credits". When you buy the apples, you write $10 as a debit in the "goods" account (you have more apples) and $10 as a credit in the "cash" account (you have less money). The two sides must always be equal. If they are not equal, there is a mistake somewhere.</p>
<p>In 1494, an Italian teacher of mathematics, Luca Pacioli, wrote a big book about numbers. One part of it explained this "method of Venice". Pacioli did not invent the system — merchants were already using it. But his book was printed, so many people around Europe could read it and learn.</p>
<p>Today, accountants all over the world still use the same idea. Banks, companies and governments write every amount twice. That is why Pacioli is sometimes called "the father of accounting".</p>`,
      vocab: [["shop", "loja"], ["cash box", "caixa (de dinheiro)"], ["notebook", "caderno"], ["merchant", "comerciante"], ["amount", "quantia, valor"], ["side", "lado"], ["debit", "débito"], ["credit", "crédito"], ["account", "conta"], ["goods", "mercadorias"], ["equal", "igual"], ["mistake", "erro"], ["to invent", "inventar"], ["to print", "imprimir"], ["accountant", "contador"]],
      task: {
        pt: `<p>Escreva de 3 a 5 frases em inglês sobre o texto. Responda: o que significa escrever cada valor duas vezes? Por que os dois lados precisam ser iguais? Como você controla o seu dinheiro (aplicativo, caderno, planilha)?</p><p>Use o presente simples.</p>`,
        en: `<p>Write 3 to 5 sentences in English about the text. Answer: what does it mean to write every amount twice? Why must the two sides be equal? How do you keep track of your money (app, notebook, spreadsheet)?</p><p>Use the present simple.</p>` },
      ex: [
        [
          ["Merchants in Venice wrote every amount ___.", ["two times", "one time", "three times"], "Duas vezes.", "Two times."],
          ["When you buy apples with cash, the cash account gets ___.", ["a credit", "a debit", "nothing"], "Um crédito (menos dinheiro).", "A credit (less money)."],
          ["If the two sides are not equal, ___.", ["there is a mistake", "you made a profit", "the bank pays you"], "Há um erro.", "There is a mistake."],
          ["Luca Pacioli was ___.", ["a teacher of mathematics", "a banker", "a king"], "Professor de matemática.", "A teacher of mathematics."],
          ["Pacioli's book was important because ___.", ["it was printed, so many people could read it", "he invented the system", "it was secret"], "Foi impresso; muita gente pôde ler.", "It was printed, so many could read it."]
        ],
        [
          ["A person who keeps the financial records of a company is an ___.", ["accountant", "merchant", "teacher"], "Accountant — contador.", "Accountant."],
          ["Things that a shop sells are ___.", ["goods", "accounts", "sides"], "Goods — mercadorias.", "Goods."],
          ["Something wrong in your work is a ___.", ["mistake", "credit", "notebook"], "Mistake — erro.", "Mistake."],
          ["A quantity of money is an ___.", ["amount", "account", "invention"], "Amount — quantia.", "Amount."],
          ["To create something new for the first time is to ___ it.", ["invent", "print", "write"], "Invent — inventar.", "Invent."]
        ],
        { lines: [
            "In double-entry bookkeeping, every [[1]] is written two times.",
            "One side is for debits and the other is for [[2]].",
            "The two sides must always be [[3]].",
            "Pacioli did not [[4]] the system, but his book was [[5]]. Today, [[6]] all over the world use this idea."
          ],
          bank: ["amount", "credits", "equal", "invent", "printed", "accountants", "different", "lost", "doctors"],
          answers: { 1: "amount", 2: "credits", 3: "equal", 4: "invent", 5: "printed", 6: "accountants" },
          why: {
            1: ["Every amount — cada valor.", "Every amount."],
            2: ["Debits and credits.", "Debits and credits."],
            3: ["Equal — iguais.", "Equal."],
            4: ["Did not + verbo base: invent.", "Did not + base verb: invent."],
            5: ["Was printed — foi impresso.", "Was printed."],
            6: ["Accountants — contadores.", "Accountants."]
          } },
        { id: "must-have-to", title: "Rules: Must, Have to, Don't Have to",
          ipt: "Escolha a forma correta. Must e have to = obrigação. Don't have to = não é necessário. Mustn't = é proibido.",
          ien: "Choose the correct form. Must and have to = obligation. Don't have to = it isn't necessary. Mustn't = it's prohibited.",
          lines: [
            "The two sides [[1]] always be equal.",
            "An accountant [[2]] write every amount twice.",
            "You [[3]] be a mathematician to understand the idea — it's simple.",
            "You [[4]] change the numbers to hide a mistake.",
            "Small shops [[5]] use special software, but it helps."
          ],
          opts: { 1: ["must", "musts", "must to"], 2: ["has to", "have to", "has"], 3: ["don't have to", "mustn't", "have to"], 4: ["mustn't", "don't have to", "must"], 5: ["don't have to", "mustn't", "has to"] },
          answers: { 1: "must", 2: "has to", 3: "don't have to", 4: "mustn't", 5: "don't have to" },
          why: {
            1: ["Must + verbo base, sem -s.", "Must + base verb, no -s."],
            2: ["He/she/it: has to.", "He/she/it: has to."],
            3: ["Não é necessário: don't have to.", "Not necessary: don't have to."],
            4: ["Proibido: mustn't.", "Prohibited: mustn't."],
            5: ["Não é necessário: don't have to.", "Not necessary: don't have to."]
          } }
      ]
    },
    B1: {
      text: `
<h2>Pacioli and the method of Venice</h2>
<p>In the Renaissance, the trading cities of northern Italy — Venice, Florence and Genoa — were among the richest places in Europe. Their merchants dealt with partners, loans and shipments in many countries, and they needed a reliable way to know whether they were making or losing money. Over the thirteenth and fourteenth centuries, they developed a system now known as double-entry bookkeeping.</p>
<p>The idea is simple but powerful. Every transaction affects at least two accounts, so it is recorded twice: once as a debit and once as a credit, for the same amount. If a merchant sells cloth for cash, the cash account is debited and the sales account is credited. Because every debit has a matching credit, the total of all debits must equal the total of all credits. If the books do not balance, the merchant knows that an error has been made.</p>
<p>In 1494, a Franciscan friar and mathematics teacher named Luca Pacioli published a huge encyclopedia of mathematics, the <i>Summa de arithmetica</i>, in Venice. It was written in Italian rather than Latin, so that practical people could read it. One section, <i>Particularis de computis et scripturis</i> ("Details of accounts and records"), explained how to keep books "in the Venetian manner". Pacioli described three books: a memorandum for rough notes, a journal where transactions were written in order, and a ledger where each account had its own page with two columns.</p>
<p>Pacioli never claimed to have invented the method; he said he was describing what Venetian merchants already did. But thanks to the printing press, his explanation spread across Europe and was translated and copied for centuries. Today, from small businesses to multinational companies, financial statements are still built on the principle he described: every debit has a credit.</p>`,
      vocab: [["trading city", "cidade comercial"], ["to deal with", "lidar com"], ["loan", "empréstimo"], ["reliable", "confiável"], ["transaction", "transação"], ["to record", "registrar"], ["to debit", "debitar"], ["to credit", "creditar"], ["matching", "correspondente"], ["to balance", "fechar, bater (contas)"], ["friar", "frade"], ["encyclopedia", "enciclopédia"], ["rough notes", "anotações rápidas"], ["journal", "diário (livro contábil)"], ["ledger", "razão (livro contábil)"], ["column", "coluna"], ["financial statement", "demonstração financeira"]],
      task: {
        pt: `<p>Escreva um parágrafo de 80 a 120 palavras em inglês. Explique, com as suas palavras, como funciona o método das partidas dobradas e por que ele ajuda a encontrar erros. Dê um exemplo simples de transação (uma venda, uma compra, um pagamento) e diga quais contas são debitadas e creditadas.</p><p>Dica: use a voz passiva (\"the cash account is debited\").</p>`,
        en: `<p>Write a paragraph of 80 to 120 words in English. Explain, in your own words, how double-entry bookkeeping works and why it helps find errors. Give a simple example of a transaction (a sale, a purchase, a payment) and say which accounts are debited and credited.</p><p>Tip: use the passive voice ("the cash account is debited").</p>` },
      ex: [
        [
          ["Double-entry bookkeeping was developed by ___.", ["Italian merchants in the 13th and 14th centuries", "Luca Pacioli alone in 1494", "English banks"], "Comerciantes italianos nos séculos XIII e XIV.", "Italian merchants in the 13th–14th centuries."],
          ["When a merchant sells cloth for cash, ___.", ["cash is debited and sales is credited", "cash is credited and sales is debited", "only cash changes"], "Caixa é debitado; vendas, creditado.", "Cash debited, sales credited."],
          ["Pacioli wrote in Italian so that ___.", ["practical people could read it", "the Church could not read it", "it was cheaper"], "Pessoas práticas pudessem ler.", "Practical people could read it."],
          ["In the ledger, each account had ___.", ["its own page with two columns", "one line", "no numbers"], "Página própria com duas colunas.", "Its own page with two columns."],
          ["Pacioli said he was ___.", ["describing what Venetian merchants already did", "the inventor of the system", "a banker"], "Descrevendo o que já se fazia.", "Describing existing practice."]
        ],
        { title: "Accounting Vocabulary in Context",
          lines: [
            "Merchants needed a [[1]] way to know if they were making money.",
            "Every [[2]] affects at least two accounts.",
            "Every debit has a [[3]] credit.",
            "If the books do not [[4]], there is an error.",
            "Transactions were written in order in the [[5]].",
            "Each account had its own page in the [[6]]."
          ],
          bank: ["reliable", "transaction", "matching", "balance", "journal", "ledger", "random", "breakfast", "novel"],
          answers: { 1: "reliable", 2: "transaction", 3: "matching", 4: "balance", 5: "journal", 6: "ledger" },
          why: {
            1: ["Reliable — confiável.", "Reliable."],
            2: ["Transaction — transação.", "Transaction."],
            3: ["Matching — correspondente.", "Matching."],
            4: ["Balance — fechar.", "Balance."],
            5: ["Journal — diário.", "Journal."],
            6: ["Ledger — razão.", "Ledger."]
          } },
        { lines: [
            "Merchants needed a [[1]] system.",
            "The idea is simple but [[2]].",
            "Pacioli wrote an [[3]] of mathematics.",
            "The book was written for [[4]] people.",
            "His explanation was [[5]] into many languages.",
            "Every company publishes [[6]] statements."
          ],
          hint: { 1: "RELY", 2: "POWER", 3: "ENCYCLOPEDIC", 4: "PRACTICE", 5: "TRANSLATION", 6: "FINANCE" },
          answers: { 1: "reliable", 2: "powerful", 3: "encyclopedia", 4: "practical", 5: "translated", 6: "financial" },
          why: {
            1: ["Rely + -able — reliable.", "Rely + -able — reliable."],
            2: ["Power + -ful — powerful.", "Power + -ful — powerful."],
            3: ["Substantivo — encyclopedia.", "Noun — encyclopedia."],
            4: ["Adjetivo de practice — practical.", "Adjective from practice — practical."],
            5: ["Verbo translate, particípio — translated.", "Verb translate, participle — translated."],
            6: ["Adjetivo de finance — financial.", "Adjective from finance — financial."]
          } },
        [
          ["Double-entry helps find errors because ___.", ["total debits must equal total credits", "every amount is written in red", "only one account is used"], "Débitos totais = créditos totais.", "Total debits must equal total credits."],
          ["The printing press was important because it ___.", ["spread Pacioli's explanation widely", "invented double entry", "replaced merchants"], "Espalhou a explicação.", "It spread his explanation widely."],
          ["The memorandum was probably used ___.", ["during the day, for quick notes", "only at the end of the year", "by the government"], "Durante o dia, para anotações rápidas.", "For quick notes during the day."],
          ["The text suggests the method lasted because ___.", ["its basic principle still works", "it is required by Pacioli's book", "nobody found an alternative to paper"], "O princípio básico ainda funciona.", "Its basic principle still works."]
        ]
      ]
    },
    B2: {
      text: `
<h2>Balancing the books: Pacioli's Summa and the spread of double entry</h2>
<p>It is easy to underestimate a technique as unglamorous as bookkeeping. Yet the system that Renaissance merchants called the "method of Venice" may have done as much to shape modern capitalism as any machine. By recording every transaction twice — as a debit in one account and an equal credit in another — it gave traders a self-checking picture of their affairs: what they owned, what they owed and whether their ventures were profitable.</p>
<p>Double entry was not the work of a single inventor. It evolved gradually among the merchant houses of northern Italy, with surviving examples in Genoa and Florence dating from the late thirteenth and fourteenth centuries. Its breakthrough into wider use came with a book. In November 1494, the Franciscan friar Luca Pacioli, a mathematics teacher and later a friend of Leonardo da Vinci, published the <i>Summa de arithmetica, geometria, proportioni et proportionalita</i>, a vast compendium of the mathematics of his day. Crucially, it was written in the Italian vernacular and printed, making it accessible to merchants rather than only to scholars.</p>
<p>Within the Summa, a treatise of some thirty-six short chapters set out bookkeeping "in the Venetian manner". Pacioli advised the merchant to begin with an inventory of everything he possessed and owed, and then to keep three books: a memorandum for recording transactions as they occurred, a journal in which they were rewritten in a standardized form, and a ledger in which each account occupied facing pages for debits and credits. At regular intervals, the merchant would draw up a trial balance; if the totals failed to agree, an error had crept in somewhere.</p>
<p>Pacioli was explicit that he was codifying existing practice, not inventing it. His contribution was clarity and reach. Reprinted, translated and adapted across Europe, his treatise became the template for accounting manuals for centuries. Modern accounting standards, auditing and the financial statements published by every listed company all rest on the logic he described — a logic that, whatever its technical refinements, has proved remarkably resistant to change.</p>`,
      vocab: [["unglamorous", "sem glamour"], ["self-checking", "autoverificável"], ["affairs", "negócios, situação"], ["to owe", "dever (dinheiro)"], ["venture", "empreendimento"], ["merchant house", "casa comercial"], ["breakthrough", "avanço decisivo"], ["compendium", "compêndio"], ["vernacular", "língua vernácula"], ["treatise", "tratado"], ["inventory", "inventário"], ["facing pages", "páginas opostas"], ["trial balance", "balancete de verificação"], ["to creep in", "infiltrar-se"], ["to codify", "codificar, sistematizar"], ["reach", "alcance"], ["template", "modelo"], ["auditing", "auditoria"], ["listed company", "empresa de capital aberto"]],
      task: {
        pt: `<p>Escreva de 150 a 200 palavras em inglês, em dois parágrafos.</p><ol><li>Explique por que o método das partidas dobradas é \"autoverificável\" e qual foi a contribuição de Pacioli, já que ele não o inventou.</li><li>O texto diz que a contabilidade pode ter influenciado o capitalismo tanto quanto qualquer máquina. Você concorda? Justifique.</li></ol>`,
        en: `<p>Write 150 to 200 words in English, in two paragraphs.</p><ol><li>Explain why double-entry bookkeeping is "self-checking" and what Pacioli's contribution was, given that he did not invent it.</li><li>The text says bookkeeping may have shaped capitalism as much as any machine. Do you agree? Explain your view.</li></ol>` },
      ex: [
        [
          ["The author suggests bookkeeping is often ___.", ["underestimated", "overvalued", "illegal"], "Subestimada.", "Underestimated."],
          ["Double entry gave merchants a picture of ___.", ["what they owned, what they owed and their profits", "only their sales", "their competitors' accounts"], "O que tinham, deviam e lucravam.", "What they owned, owed and earned."],
          ["The Summa was accessible to merchants because it was ___.", ["written in Italian and printed", "short and in Latin", "free"], "Em italiano e impresso.", "In Italian and printed."],
          ["A trial balance was used to ___.", ["check that debits and credits agreed", "calculate taxes", "pay employees"], "Verificar se débitos e créditos batiam.", "Check debits and credits agreed."],
          ["Pacioli's main contribution was ___.", ["clarity and reach", "inventing debit and credit", "creating the printing press"], "Clareza e alcance.", "Clarity and reach."]
        ],
        { lines: [
            "It is easy to underestimate a technique as unglamorous [[1]] bookkeeping.",
            "It may have done as much to shape capitalism [[2]] any machine.",
            "Double entry evolved gradually [[3]] the merchant houses of northern Italy.",
            "Surviving examples date [[4]] the late thirteenth century.",
            "It was accessible to merchants rather [[5]] only to scholars.",
            "Each account occupied facing pages, one [[6]] debits and one for credits.",
            "If the totals failed [[7]] agree, an error had crept in.",
            "The logic has proved remarkably resistant [[8]] change."
          ],
          answers: { 1: "as", 2: "as", 3: "among", 4: "from", 5: "than", 6: "for", 7: "to", 8: "to" },
          why: {
            1: ["As + adjetivo + as.", "As + adjective + as."],
            2: ["As much as.", "As much as."],
            3: ["Among — entre (vários).", "Among."],
            4: ["Date from — datar de.", "Date from."],
            5: ["Rather than.", "Rather than."],
            6: ["One for X and one for Y.", "One for X and one for Y."],
            7: ["Fail to + verbo.", "Fail to + verb."],
            8: ["Resistant to.", "Resistant to."]
          } },
        { lines: [
            "It is easy to [[1]] bookkeeping.",
            "The system gave a picture of whether ventures were [[2]].",
            "The Summa was a vast [[3]] of mathematics.",
            "Transactions were rewritten in a [[4]] form.",
            "Pacioli was [[5]] that he was not the inventor.",
            "The logic has proved [[6]] resistant to change."
          ],
          hint: { 1: "ESTIMATE", 2: "PROFIT", 3: "COMPEND", 4: "STANDARD", 5: "EXPLICITLY", 6: "REMARK" },
          answers: { 1: "underestimate", 2: "profitable", 3: "compendium", 4: "standardized", 5: "explicit", 6: "remarkably" },
          why: {
            1: ["Under- + estimate — underestimate.", "Under- + estimate — underestimate."],
            2: ["Profit + -able — profitable.", "Profit + -able — profitable."],
            3: ["Substantivo — compendium.", "Noun — compendium."],
            4: ["Particípio de standardize — standardized.", "Participle of standardize — standardized."],
            5: ["Adjetivo de explicitly — explicit.", "Adjective from explicitly — explicit."],
            6: ["Advérbio de remarkable — remarkably.", "Adverb from remarkable — remarkably."]
          } },
        { lines: [
            ["Bookkeeping may have influenced capitalism as much as any machine.", "DONE", "Bookkeeping may [[1]] shape capitalism as any machine."],
            ["Some surviving examples come from the late thirteenth century.", "DATE", "Some surviving examples [[2]] the late thirteenth century."],
            ["If the totals did not agree, there was an error somewhere.", "FAILED", "If the totals [[3]], there was an error somewhere."],
            ["Pacioli made it clear that he was only codifying existing practice.", "EXPLICIT", "Pacioli [[4]] he was only codifying existing practice."],
            ["The logic has hardly changed over the centuries.", "RESISTANT", "The logic has proved remarkably [[5]] over the centuries."]
          ],
          answers: {
            1: ["have done as much to"],
            2: ["date from"],
            3: ["failed to agree"],
            4: ["was explicit that"],
            5: ["resistant to change"]
          },
          why: {
            1: ["May have done as much to + verbo.", "May have done as much to + verb."],
            2: ["Date from.", "Date from."],
            3: ["Fail to + verbo.", "Fail to + verb."],
            4: ["Be explicit that.", "Be explicit that."],
            5: ["Resistant to change.", "Resistant to change."]
          } }
      ]
    },
    C1: {
      text: `
<h2>The grammar of capital: Pacioli and the double-entry revolution</h2>
<p>Economic historians have long debated whether double-entry bookkeeping was a cause or merely a symptom of the rise of capitalism. Werner Sombart famously argued that it was impossible to imagine capitalism without it, since the method allowed the firm to be conceived as an entity distinct from its owner, with its own assets, liabilities and profit. Sceptics have countered that many successful merchants kept rudimentary accounts and that bookkeeping followed commercial expansion rather than driving it. What is not in dispute is that the system offered something unprecedented: a closed, self-correcting representation of economic activity in which every movement of value is recorded from two complementary perspectives.</p>
<p>The technique emerged incrementally in the commercial centres of late-medieval Italy; account books from Genoa and Florence show recognizable double entry by the fourteenth century. It reached a wider public in 1494, when the Franciscan mathematician Luca Pacioli included a treatise on bookkeeping in his <i>Summa de arithmetica, geometria, proportioni et proportionalita</i>, printed in Venice. The choice of Italian over Latin and of print over manuscript was decisive. Pacioli addressed the merchant directly, prescribing an opening inventory of all possessions and debts, followed by three books: the memorandum, a running record of transactions in whatever language or currency they occurred; the journal, which translated these into standardized entries, each specifying a debtor and a creditor; and the ledger, which posted each entry to accounts arranged on facing pages. Periodic trial balances would reveal discrepancies, and the closing of accounts would yield a figure for profit or loss.</p>
<p>Pacioli disclaimed originality, presenting his work as an exposition of the "method of Venice". His achievement was pedagogical and editorial: he rendered tacit mercantile knowledge explicit, systematic and reproducible. Within decades his treatise had been translated, plagiarized and adapted in Dutch, English, French and German, and it furnished the structure of accounting manuals well into the modern era.</p>
<p>The method's longevity is striking. Computerized ledgers, international accounting standards and the audited statements of multinational corporations still embody the duality Pacioli described. Its power, however, has always depended on the integrity of the entries. Double entry ensures that the books balance; it cannot ensure that they are true. The great accounting scandals of recent decades were, in this sense, not failures of the method but abuses of the confidence it inspires — a reminder that a system designed to make errors visible can also lend fraudulent figures an air of authority.</p>`,
      vocab: [["symptom", "sintoma"], ["entity", "entidade"], ["assets", "ativos"], ["liabilities", "passivos"], ["sceptic", "cético"], ["rudimentary", "rudimentar"], ["unprecedented", "sem precedentes"], ["complementary", "complementar"], ["incrementally", "gradualmente"], ["manuscript", "manuscrito"], ["debtor", "devedor"], ["creditor", "credor"], ["to post (an entry)", "lançar (no razão)"], ["discrepancy", "discrepância"], ["to disclaim", "renunciar a, negar"], ["tacit", "tácito"], ["to plagiarize", "plagiar"], ["to furnish", "fornecer"], ["longevity", "longevidade"], ["duality", "dualidade"], ["integrity", "integridade"], ["fraudulent", "fraudulento"]],
      task: {
        pt: `<p>Escreva um ensaio curto, de 250 a 300 palavras, em inglês. Pergunta: \"As partidas dobradas garantem que as contas fechem, mas não que sejam verdadeiras.\" Quais são, então, as garantias necessárias para que demonstrações financeiras sejam confiáveis?</p><p>Considere o papel da tecnologia, da auditoria e da ética profissional, discuta ao menos um contra-argumento e conclua com uma posição clara. Use registro formal.</p>`,
        en: `<p>Write a short essay of 250 to 300 words in English. Question: "Double entry ensures that the books balance, but not that they are true." What safeguards, then, are needed for financial statements to be reliable?</p><p>Consider the role of technology, auditing and professional ethics, address at least one counterargument and end with a clear position. Use a formal register.</p>` },
      about: "on what safeguards are needed for financial statements to be reliable",
      ex: [
        [
          ["Sombart's argument was that double entry ___.", ["allowed the firm to be seen as separate from its owner", "followed capitalism", "was invented in Germany"], "Permitia ver a firma separada do dono.", "It let the firm be seen as separate from its owner."],
          ["Sceptics argue that bookkeeping ___.", ["followed commercial expansion rather than driving it", "caused the Renaissance", "was useless"], "Seguiu a expansão, não a impulsionou.", "It followed expansion rather than driving it."],
          ["According to the author, Pacioli's choice of Italian and print was ___.", ["decisive", "accidental", "harmful"], "Decisiva.", "Decisive."],
          ["The journal's function was to ___.", ["turn records into standardized entries with debtor and creditor", "store rough notes", "list possessions only"], "Padronizar lançamentos com devedor e credor.", "Standardize entries with debtor and creditor."],
          ["Pacioli's achievement is described as ___.", ["pedagogical and editorial", "technological", "political"], "Pedagógica e editorial.", "Pedagogical and editorial."],
          ["The author's view of accounting scandals is that they were ___.", ["abuses of the confidence the method inspires", "failures of double entry", "caused by Pacioli's errors"], "Abusos da confiança que o método inspira.", "Abuses of the confidence it inspires."]
        ],
        { lines: [
            "Historians have debated whether double entry was a cause or [[1]] a symptom of capitalism.",
            "The firm could be conceived as an entity distinct [[2]] its owner.",
            "What is not [[3]] dispute is that the system was unprecedented.",
            "Every movement of value is recorded [[4]] two complementary perspectives.",
            "The memorandum recorded transactions in [[5]] language they occurred.",
            "Pacioli rendered tacit knowledge explicit, systematic [[6]] reproducible.",
            "Its treatise furnished the structure of manuals well [[7]] the modern era.",
            "Double entry ensures that the books balance; it cannot ensure that they are [[8]]."
          ],
          answers: { 1: ["merely", "simply", "just"], 2: "from", 3: "in", 4: "from", 5: "whatever", 6: "and", 7: "into", 8: "true" },
          why: {
            1: ["Merely — meramente.", "Merely."],
            2: ["Distinct from.", "Distinct from."],
            3: ["In dispute — em discussão.", "In dispute."],
            4: ["From two perspectives.", "From two perspectives."],
            5: ["Whatever + substantivo — qualquer que fosse.", "Whatever + noun."],
            6: ["Lista: X, Y and Z.", "List: X, Y and Z."],
            7: ["Well into — até bem dentro de.", "Well into."],
            8: ["Balance vs. true — fechar vs. ser verdadeiro.", "Balance vs. true."]
          } },
        { lines: [
            "The system offered something [[1]].",
            "The technique emerged [[2]].",
            "Trial balances would reveal [[3]].",
            "Pacioli disclaimed [[4]].",
            "The method's [[5]] is striking.",
            "Fraudulent figures can gain an air of [[6]]."
          ],
          hint: { 1: "PRECEDENT", 2: "INCREMENT", 3: "DISCREPANT", 4: "ORIGIN", 5: "LONG", 6: "AUTHOR" },
          answers: { 1: "unprecedented", 2: "incrementally", 3: "discrepancies", 4: "originality", 5: "longevity", 6: "authority" },
          why: {
            1: ["Un- + precedent + -ed — unprecedented.", "Un- + precedent + -ed — unprecedented."],
            2: ["Advérbio — incrementally.", "Adverb — incrementally."],
            3: ["Substantivo plural — discrepancies.", "Plural noun — discrepancies."],
            4: ["Substantivo de original — originality.", "Noun — originality."],
            5: ["Substantivo relacionado a long — longevity.", "Noun related to long — longevity."],
            6: ["Substantivo relacionado a author — authority.", "Noun — authority."]
          } },
        { lines: [
            ["Nobody disputes that the system offered something unprecedented.", "DISPUTE", "What is [[1]] the system offered something unprecedented."],
            ["Pacioli said that the method was not his own invention.", "DISCLAIMED", "Pacioli [[2]] the method."],
            ["His manual shaped accounting books until long after the Renaissance.", "WELL", "His manual shaped accounting books [[3]] era."],
            ["Double entry makes the books balance but cannot guarantee their truth.", "ENSURE", "Double entry makes the books balance but [[4]] true."],
            ["The method can make fraudulent figures look authoritative.", "AIR", "The method can lend fraudulent figures [[5]]."]
          ],
          answers: {
            1: ["not in dispute is that"],
            2: ["disclaimed originality for", "disclaimed having invented"],
            3: ["well into the modern"],
            4: ["cannot ensure that they are", "cannot ensure they are"],
            5: ["an air of authority"]
          },
          why: {
            1: ["What is not in dispute is that...", "What is not in dispute is that..."],
            2: ["Disclaim originality for.", "Disclaim originality for."],
            3: ["Well into the modern era.", "Well into the modern era."],
            4: ["Cannot ensure that.", "Cannot ensure that."],
            5: ["Lend X an air of authority.", "Lend X an air of authority."]
          } }
      ]
    }
  }
};
