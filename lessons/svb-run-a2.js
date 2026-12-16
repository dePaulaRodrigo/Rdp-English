// Gerado por tools/build-readings.mjs a partir de tools/readings/svb-run.mjs. Não edite aqui: edite a fonte.
addLesson({
  id:"svb-run-a2",
  title:"A Bank Run in the Smartphone Age",
  kind:"reading",
  set:"svb-run",
  setTitle:"A Bank Run in the Smartphone Age",
  setSub:{pt:"A quebra do Silicon Valley Bank em 48 horas (2023)", en:"The collapse of Silicon Valley Bank in 48 hours (2023)"},
  setSum:{
    pt:"Em março de 2023, o Silicon Valley Bank, um dos maiores bancos dos Estados Unidos e muito ligado às startups de tecnologia, quebrou em menos de dois dias. Os clientes tentaram sacar 42 bilhões de dólares em um único dia, muitos deles pelo celular, depois que a notícia de um prejuízo se espalhou nas redes sociais. O texto explica como o banco ficou vulnerável, por que a corrida foi tão rápida e o que os reguladores fizeram depois.",
    en:"In March 2023, Silicon Valley Bank, one of the largest banks in the United States and closely linked to tech start-ups, collapsed in less than two days. Customers tried to withdraw 42 billion dollars in a single day, many of them by phone, after news of a loss spread on social media. The text explains how the bank became vulnerable, why the run was so fast and what regulators did next."
  },
  year:2023,
  area:"financas",
  icon:"🏦",
  color:"#e7f2e4",
  level:"A2",
  part:1,
  order:931,
  tags:[
    "finance",
    "finanças",
    "banking",
    "bancos",
    "bank run",
    "corrida bancária",
    "Silicon Valley Bank",
    "SVB",
    "interest rates",
    "juros",
    "risk management",
    "gestão de risco",
    "regulation",
    "regulação",
    "liquidity"
  ],
  explanation:`
    <h2>A bank closes in two days</h2>
    <p>Silicon Valley Bank, or SVB, was a big bank in California. Many of its customers were technology start-ups and their investors. During the COVID-19 pandemic, these companies received a lot of money, and they put it in SVB. The bank's deposits doubled in about a year.</p>
    <p>SVB used much of this money to buy government bonds. Bonds are safe, but when interest rates go up, old bonds lose value. In 2022, interest rates in the United States went up very fast, and SVB's bonds lost billions of dollars in value.</p>
    <p>On March 8, 2023, SVB announced a big loss. Customers got scared. Investors told their start-ups on social media to take their money out. On March 9, customers tried to withdraw 42 billion dollars in just one day — many of them with a few clicks on their phones. The bank did not have enough money.</p>
    <p>On March 10, the government closed SVB. Two days later, it promised that all customers would get their money back. It was one of the biggest bank failures in American history, and it happened very fast.</p>`,
  credit:{
    pt:"Texto escrito pelo Claude (IA) para o Four Words, a partir das fontes abaixo.",
    en:"Text written by Claude (AI) for Four Words, based on the sources below."
  },
  sources:[
    {
      title:"Federal Reserve — Review of the Federal Reserve's supervision and regulation of Silicon Valley Bank: Key takeaways (2023)",
      url:"https://www.federalreserve.gov/publications/2023-april-svb-key-takeaways.htm"
    },
    {title:"FDIC — Remarks on recent bank failures (March 2023)", url:"https://www.fdic.gov/news/speeches/2023/spmar2923.html"},
    {
      title:"NPR — What to know about the Silicon Valley Bank collapse, takeover and fallout (2023)",
      url:"https://www.npr.org/2023/03/14/1163135286/silicon-valley-bank-collapse-fallout-whats-next"
    },
    {
      title:"Fortune — $42 billion in one day: SVB bank run biggest in more than a decade (2023)",
      url:"https://fortune.com/2023/03/11/silicon-valley-bank-run-42-billion-attempted-withdrawals-in-one-day/"
    }
  ],
  vocab:`
    <h3>Glossary</h3>
    <table>
      <tr><th>English</th><th>Português</th></tr>
      <tr><td>customer</td><td>cliente</td></tr>
      <tr><td>start-up</td><td>startup</td></tr>
      <tr><td>investor</td><td>investidor</td></tr>
      <tr><td>deposit</td><td>depósito</td></tr>
      <tr><td>to double</td><td>dobrar</td></tr>
      <tr><td>government bond</td><td>título do governo</td></tr>
      <tr><td>safe</td><td>seguro</td></tr>
      <tr><td>interest rate</td><td>taxa de juros</td></tr>
      <tr><td>value</td><td>valor</td></tr>
      <tr><td>loss</td><td>prejuízo, perda</td></tr>
      <tr><td>scared</td><td>assustado</td></tr>
      <tr><td>to take out</td><td>retirar</td></tr>
      <tr><td>to withdraw</td><td>sacar</td></tr>
      <tr><td>enough</td><td>suficiente</td></tr>
      <tr><td>to promise</td><td>prometer</td></tr>
      <tr><td>failure</td><td>falência, quebra</td></tr>
    </table>`,
  writing:{
    task:{
      pt:`<h3>Sua vez</h3><p>Escreva de 3 a 5 frases em inglês sobre o texto. Explique, passo a passo, o que aconteceu com o SVB. Use palavras de sequência como <i>first, then, after that, finally</i>.</p>`,
      en:`<h3>Your turn</h3><p>Write 3 to 5 sentences in English about the text. Explain, step by step, what happened to SVB. Use sequence words such as <i>first, then, after that, finally</i>.</p>`
    },
    prompt:`I am a Brazilian learner of English at level A2 (CEFR). Below is a short text I wrote in English about the collapse of Silicon Valley Bank.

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
      id:"comprehension",
      title:"Understanding the Text",
      type:"mc",
      instructions:{pt:"Escolha a opção certa de acordo com o texto.", en:"Choose the correct option according to the text."},
      items:[
        {
          q:"Many of SVB's customers were ___.",
          o:["tech start-ups","farmers","governments"],
          a:0,
          why:{pt:"Startups de tecnologia.", en:"Tech start-ups."}
        },
        {
          q:"SVB bought a lot of ___.",
          o:["government bonds","houses","cars"],
          a:0,
          why:{pt:"Títulos do governo.", en:"Government bonds."}
        },
        {
          q:"When interest rates go up, old bonds ___.",
          o:["lose value","gain value","disappear"],
          a:0,
          why:{pt:"Perdem valor.", en:"They lose value."}
        },
        {
          q:"On March 9, customers tried to withdraw ___.",
          o:["42 billion dollars","42 million dollars","4 billion dollars"],
          a:0,
          why:{pt:"42 bilhões de dólares.", en:"42 billion dollars."}
        },
        {
          q:"After SVB closed, the government promised that ___.",
          o:["customers would get their money back","the bank would reopen the next day","nobody would get money"],
          a:0,
          why:{pt:"Os clientes receberiam o dinheiro.", en:"Customers would get their money back."}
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
          q:"Money you lose in business is a ___.",
          o:["loss","deposit","bond"],
          a:0,
          why:{pt:"Loss — prejuízo.", en:"Loss."}
        },
        {
          q:"To take money out of a bank is to ___.",
          o:["withdraw","deposit","promise"],
          a:0,
          why:{pt:"Withdraw — sacar.", en:"Withdraw."}
        },
        {
          q:"Afraid means ___.",
          o:["scared","safe","enough"],
          a:0,
          why:{pt:"Scared — assustado.", en:"Scared."}
        },
        {
          q:"To become two times bigger is to ___.",
          o:["double","lose","close"],
          a:0,
          why:{pt:"Double — dobrar.", en:"Double."}
        },
        {
          q:"When a business closes because it has no money, it is a ___.",
          o:["failure","customer","value"],
          a:0,
          why:{pt:"Failure — falência.", en:"Failure."}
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
        "Start-ups put a lot of money in SVB as [[1]].",
        "SVB bought government [[2]] with the money.",
        "When interest [[3]] went up, the bonds lost value.",
        "SVB announced a big [[4]].",
        "Scared customers tried to [[5]] their money.",
        "The bank did not have [[6]] money."
      ],
      bank:["deposits","bonds","rates","loss","withdraw","enough","profit","houses","too"],
      answers:{
        "1":["deposits"],
        "2":["bonds"],
        "3":["rates"],
        "4":["loss"],
        "5":["withdraw"],
        "6":["enough"]
      },
      why:{
        "1":{pt:"Deposits — depósitos.", en:"Deposits."},
        "2":{pt:"Bonds — títulos.", en:"Bonds."},
        "3":{pt:"Interest rates — juros.", en:"Interest rates."},
        "4":{pt:"A loss — um prejuízo.", en:"A loss."},
        "5":{pt:"Withdraw — sacar.", en:"Withdraw."},
        "6":{pt:"Enough — suficiente.", en:"Enough."}
      }
    },
    {
      id:"too-enough",
      title:"Too, Enough, Not Enough",
      type:"gap",
      layout:"text",
      instructions:{
        pt:"Escolha a forma certa: too (demais), enough (suficiente) ou not enough (não o suficiente).",
        en:"Choose the correct form: too (more than necessary), enough (sufficient) or not enough (insufficient)."
      },
      lines:[
        "The bank did not have [[1]] cash.",
        "The withdrawals were [[2]] fast for the bank.",
        "There was [[3]] time to sell the bonds.",
        "SVB depended [[4]] much on start-ups.",
        "Was the government's help fast [[5]]?"
      ],
      opts:{
        "1":["enough","too","too much"],
        "2":["too","enough","very much"],
        "3":["not enough","too","enough of"],
        "4":["too","enough","not enough"],
        "5":["enough","too","not"]
      },
      answers:{
        "1":["enough"],
        "2":["too"],
        "3":["not enough"],
        "4":["too"],
        "5":["enough"]
      },
      why:{
        "1":{pt:"Not ... enough + substantivo.", en:"Not ... enough + noun."},
        "2":{pt:"Too + adjetivo — demais.", en:"Too + adjective."},
        "3":{pt:"There was not enough — não havia o suficiente.", en:"There was not enough."},
        "4":{pt:"Too much — demais.", en:"Too much."},
        "5":{pt:"Adjetivo + enough.", en:"Adjective + enough."}
      }
    }
  ]
});
