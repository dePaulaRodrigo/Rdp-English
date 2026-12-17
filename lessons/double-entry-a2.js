// Gerado por tools/build-readings.mjs a partir de tools/readings/double-entry.mjs. Não edite aqui: edite a fonte.
addLesson({
  id:"double-entry-a2",
  title:"Every Debit Has a Credit",
  kind:"reading",
  set:"double-entry",
  setTitle:"Every Debit Has a Credit",
  setSub:{pt:"Luca Pacioli (1494) e o método das partidas dobradas", en:"Luca Pacioli (1494) and double-entry bookkeeping"},
  setSum:{
    pt:"Em 1494, o frade e professor de matemática Luca Pacioli publicou em Veneza um grande livro de aritmética com um capítulo sobre o \"método de Veneza\" de registrar contas: cada valor aparece duas vezes, como débito e como crédito. Pacioli não inventou o sistema, mas foi o primeiro a explicá-lo num livro impresso — e o método continua no centro da contabilidade até hoje.",
    en:"In 1494, the friar and mathematics teacher Luca Pacioli published in Venice a large arithmetic book with a chapter on the \"method of Venice\" for keeping accounts: every amount appears twice, as a debit and as a credit. Pacioli did not invent the system, but he was the first to explain it in a printed book — and the method is still at the heart of accounting today."
  },
  year:1494,
  area:"financas",
  icon:"📒",
  color:"#e7f2e4",
  level:"A2",
  part:1,
  order:381,
  tags:[
    "finance",
    "finanças",
    "accounting",
    "contabilidade",
    "bookkeeping",
    "escrituração",
    "double-entry",
    "partidas dobradas",
    "debit",
    "débito",
    "credit",
    "crédito",
    "ledger",
    "razão",
    "Pacioli",
    "Renaissance",
    "Renascimento"
  ],
  explanation:`
    <h2>Writing everything twice</h2>
    <p>Imagine you have a small shop. You buy a box of apples for $10 with money from your cash box. How do you write this in your notebook? Most people write one line: "Apples: −$10". But merchants in Venice, Italy, had a better idea about 500 years ago. They wrote every amount <b>two</b> times.</p>
    <p>In this system, every page has two sides. One side is for "debits" and the other is for "credits". When you buy the apples, you write $10 as a debit in the "goods" account (you have more apples) and $10 as a credit in the "cash" account (you have less money). The two sides must always be equal. If they are not equal, there is a mistake somewhere.</p>
    <p>In 1494, an Italian teacher of mathematics, Luca Pacioli, wrote a big book about numbers. One part of it explained this "method of Venice". Pacioli did not invent the system — merchants were already using it. But his book was printed, so many people around Europe could read it and learn.</p>
    <p>Today, accountants all over the world still use the same idea. Banks, companies and governments write every amount twice. That is why Pacioli is sometimes called "the father of accounting".</p>`,
  credit:{
    pt:"Texto escrito pelo Claude (IA) para o Four Words, a partir das fontes abaixo.",
    en:"Text written by Claude (AI) for Four Words, based on the sources below."
  },
  sources:[
    {
      title:"Luca Pacioli — Summa de arithmetica (National Library of Scotland, ICAS collection)",
      url:"https://www.nls.uk/collections/rare-books/collections/icas/pacioli"
    },
    {
      title:"Summa di arithmetica (ICAEW Library)",
      url:"https://www.icaew.com/library/library-collection/historical-accounting-literature/highlights-of-the-collection/summa-di-arithmetica"
    },
    {
      title:"Devlin, K. — How double-entry bookkeeping changed the world (Mathematical Association of America)",
      url:"https://maa.org/?p=5485"
    },
    {
      title:"Summa de arithmetica: a classic book for bean counters (The Week)",
      url:"https://theweek.com/100094/summa-de-arithmetica-a-classic-book-for-bean-counters"
    }
  ],
  vocab:`
    <h3>Glossary</h3>
    <table>
      <tr><th>English</th><th>Português</th></tr>
      <tr><td>shop</td><td>loja</td></tr>
      <tr><td>cash box</td><td>caixa (de dinheiro)</td></tr>
      <tr><td>notebook</td><td>caderno</td></tr>
      <tr><td>merchant</td><td>comerciante</td></tr>
      <tr><td>amount</td><td>quantia, valor</td></tr>
      <tr><td>side</td><td>lado</td></tr>
      <tr><td>debit</td><td>débito</td></tr>
      <tr><td>credit</td><td>crédito</td></tr>
      <tr><td>account</td><td>conta</td></tr>
      <tr><td>goods</td><td>mercadorias</td></tr>
      <tr><td>equal</td><td>igual</td></tr>
      <tr><td>mistake</td><td>erro</td></tr>
      <tr><td>to invent</td><td>inventar</td></tr>
      <tr><td>to print</td><td>imprimir</td></tr>
      <tr><td>accountant</td><td>contador</td></tr>
    </table>`,
  writing:{
    task:{
      pt:`<h3>Sua vez</h3><p>Escreva de 3 a 5 frases em inglês sobre o texto. Responda: o que significa escrever cada valor duas vezes? Por que os dois lados precisam ser iguais? Como você controla o seu dinheiro (aplicativo, caderno, planilha)?</p><p>Use o presente simples.</p>`,
      en:`<h3>Your turn</h3><p>Write 3 to 5 sentences in English about the text. Answer: what does it mean to write every amount twice? Why must the two sides be equal? How do you keep track of your money (app, notebook, spreadsheet)?</p><p>Use the present simple.</p>`
    },
    prompt:`I am a Brazilian learner of English at level A2 (CEFR). Below is a short text I wrote in English about Luca Pacioli and double-entry bookkeeping.

Please:
1. Correct my mistakes, but do not rewrite my text. For each mistake, show what I wrote and the correct version.
2. Explain each mistake in one short sentence, in Brazilian Portuguese.
3. Tell me my three most frequent types of mistakes.
4. Estimate my CEFR level based on this text.
5. Suggest one more sentence I could add, in simple English.

Do not change my ideas. My text:

`
  },
  exercises:[
    {
      id:"comprehension", rev:1,
      title:"Understanding the Text",
      type:"mc",
      instructions:{pt:"Escolha a opção certa de acordo com o texto.", en:"Choose the correct option according to the text."},
      items:[
        {
          q:"Merchants in Venice wrote every amount ___.",
          o:["two times","one time","three times"],
          a:0,
          why:{pt:"Duas vezes.", en:"Two times."}
        },
        {
          q:"When you buy apples with cash, the cash account gets ___.",
          o:["a credit","a debit","nothing at all on either side"],
          a:0,
          why:{pt:"Um crédito (menos dinheiro).", en:"A credit (less money)."}
        },
        {
          q:"If the two sides are not equal, ___.",
          o:["there is a mistake","you made a profit this month","the bank pays you"],
          a:0,
          why:{pt:"Há um erro.", en:"There is a mistake."}
        },
        {
          q:"Luca Pacioli was ___.",
          o:["a teacher of mathematics","a rich banker from Florence","a king"],
          a:0,
          why:{pt:"Professor de matemática.", en:"A teacher of mathematics."}
        },
        {
          q:"Pacioli's book was important because ___.",
          o:["it was printed, so many people could read it","he invented the system himself in Venice","it was secret"],
          a:0,
          why:{pt:"Foi impresso; muita gente pôde ler.", en:"It was printed, so many could read it."}
        }
      ]
    },
    {
      id:"vocabulary",
      title:"Words from the Text",
      type:"mc",
      reveal:"end",
      instructions:{
        pt:"Escolha a palavra que completa a frase. A correção aparece no final.",
        en:"Choose the word that completes the sentence. You will see the answers at the end."
      },
      items:[
        {
          q:"A person who keeps the financial records of a company is an ___.",
          o:["accountant","merchant","teacher"],
          a:0,
          why:{pt:"Accountant — contador.", en:"Accountant."}
        },
        {
          q:"Things that a shop sells are ___.",
          o:["goods","accounts","sides"],
          a:0,
          why:{pt:"Goods — mercadorias.", en:"Goods."}
        },
        {
          q:"Something wrong in your work is a ___.",
          o:["mistake","credit","notebook"],
          a:0,
          why:{pt:"Mistake — erro.", en:"Mistake."}
        },
        {
          q:"A quantity of money is an ___.",
          o:["amount","account","invention"],
          a:0,
          why:{pt:"Amount — quantia.", en:"Amount."}
        },
        {
          q:"To create something new for the first time is to ___ it.",
          o:["invent","print","write"],
          a:0,
          why:{pt:"Invent — inventar.", en:"Invent."}
        }
      ]
    },
    {
      id:"summary",
      title:"Summary",
      type:"gap",
      layout:"text",
      instructions:{
        pt:"Complete o resumo com as palavras do banco. Algumas palavras não se usam.",
        en:"Complete the summary with the words in the bank. Some words are not used."
      },
      lines:[
        "In double-entry bookkeeping, every [[1]] is written two times.",
        "One side is for debits and the other is for [[2]].",
        "The two sides must always be [[3]].",
        "Pacioli did not [[4]] the system, but his book was [[5]]. Today, [[6]] all over the world use this idea."
      ],
      bank:["amount","credits","equal","invent","printed","accountants","different","lost","doctors"],
      answers:{
        "1":["amount"],
        "2":["credits"],
        "3":["equal"],
        "4":["invent"],
        "5":["printed"],
        "6":["accountants"]
      },
      why:{
        "1":{pt:"Every amount — cada valor.", en:"Every amount."},
        "2":{pt:"Debits and credits.", en:"Debits and credits."},
        "3":{pt:"Equal — iguais.", en:"Equal."},
        "4":{pt:"Did not + verbo base: invent.", en:"Did not + base verb: invent."},
        "5":{pt:"Was printed — foi impresso.", en:"Was printed."},
        "6":{pt:"Accountants — contadores.", en:"Accountants."}
      }
    },
    {
      id:"must-have-to", rev:1,
      title:"Rules: Must, Have to, Don't Have to",
      type:"gap",
      layout:"text",
      instructions:{
        pt:"Escolha a forma correta. Must e have to = obrigação. Don't have to = não é necessário. Mustn't = é proibido.",
        en:"Choose the correct form. Must and have to = obligation. Don't have to = it isn't necessary. Mustn't = it's prohibited."
      },
      lines:[
        "The two sides [[1]] always be equal.",
        "An accountant [[2]] write every amount twice.",
        "You [[3]] be a mathematician to understand the idea — it's simple.",
        "You [[4]] change the numbers to hide a mistake.",
        "Small shops [[5]] use special software, but it helps."
      ],
      opts:{
        "1":["must","have","must to"],
        "2":["has to","have to","has"],
        "3":["don't have to","mustn't","have to"],
        "4":["mustn't","don't have to","must"],
        "5":["don't have to","mustn't","has to"]
      },
      answers:{
        "1":["must"],
        "2":["has to"],
        "3":["don't have to"],
        "4":["mustn't"],
        "5":["don't have to"]
      },
      why:{
        "1":{pt:"Must + verbo base, sem -s.", en:"Must + base verb, no -s."},
        "2":{pt:"He/she/it: has to.", en:"He/she/it: has to."},
        "3":{pt:"Não é necessário: don't have to.", en:"Not necessary: don't have to."},
        "4":{pt:"Proibido: mustn't.", en:"Prohibited: mustn't."},
        "5":{pt:"Não é necessário: don't have to.", en:"Not necessary: don't have to."}
      }
    }
  ]
});
