// Gerado por tools/build-readings.mjs a partir de tools/readings/google-oracle.mjs. Não edite aqui: edite a fonte.
addLesson({
  id:"google-oracle-a2",
  title:"Eleven Thousand Lines",
  kind:"reading",
  set:"google-oracle",
  setTitle:"Eleven Thousand Lines",
  setSub:{pt:"Google v. Oracle (2021): código, direitos autorais e uso justo", en:"Google v. Oracle (2021): code, copyright and fair use"},
  setSum:{
    pt:"Para criar o Android, o Google copiou cerca de 11.500 linhas de código da plataforma Java, então pertencente à Oracle. Depois de mais de dez anos de disputa e de um pedido de bilhões de dólares, a Suprema Corte dos EUA decidiu em 2021 que a cópia foi uso justo (fair use). O texto explica o que é uma API, como o caso foi julgado e por que a decisão importa para todo o setor de software.",
    en:"To build Android, Google copied about 11,500 lines of code from the Java platform, then owned by Oracle. After more than ten years of litigation and a claim worth billions of dollars, the US Supreme Court ruled in 2021 that the copying was fair use. The text explains what an API is, how the case was decided and why the decision matters to the whole software industry."
  },
  year:2021,
  area:"advocacia",
  icon:"☕",
  color:"#efe9f7",
  level:"A2",
  part:1,
  order:651,
  tags:[
    "law",
    "direito",
    "copyright",
    "direitos autorais",
    "fair use",
    "uso justo",
    "Supreme Court",
    "Suprema Corte",
    "Google",
    "Oracle",
    "Java",
    "Android",
    "API",
    "software"
  ],
  explanation:`
    <h2>A fight about code</h2>
    <p>Programmers write instructions for computers. These instructions are called <b>code</b>. Java is a very popular programming language. It was created by a company called Sun in the 1990s. In 2010, a bigger company, Oracle, bought Sun and Java.</p>
    <p>A few years before, Google started to create Android, the system for smartphones. Google wanted programmers who already knew Java to write apps for Android easily. So Google used about 11,500 lines of Java code in Android. Google wrote most of Android itself, but it copied these lines and did not pay for them.</p>
    <p>In 2010, Oracle went to court. It said that Google broke copyright law, the law that protects the work of authors. Oracle asked for billions of dollars.</p>
    <p>The case was very long. Different courts gave different decisions. Finally, on 5 April 2021, the Supreme Court of the United States decided: Google won, six votes to two. The judges said that Google's copying was "fair use." This means it was a use of someone else's work that the law allows.</p>`,
  credit:{
    pt:"Texto escrito pelo Claude (IA) para o Four Words, a partir das fontes abaixo.",
    en:"Text written by Claude (AI) for Four Words, based on the sources below."
  },
  sources:[
    {
      title:"Supreme Court of the United States — Google LLC v. Oracle America, Inc., 593 U.S. 1 (2021), opinion",
      url:"https://www.supremecourt.gov/opinions/20pdf/18-956_d18f.pdf"
    },
    {
      title:"U.S. Copyright Office — Fair Use Index: Google LLC v. Oracle Am., Inc. (2021)",
      url:"https://www.copyright.gov/fair-use/summaries/google-llc-oracle-am-inc-2021.pdf"
    },
    {
      title:"NPR — Supreme Court Hands Google A Win Over Oracle In Multibillion-Dollar Case (2021)",
      url:"https://www.npr.org/2021/04/05/984442325/supreme-court-hands-google-a-win-over-oracle-in-multibillion-dollar-case"
    },
    {
      title:"Cleary Gottlieb — The Supreme Court's Decision in Google v. Oracle (2021)",
      url:"https://www.clearygottlieb.com/news-and-insights/publication-listing/the-supreme-courts-decision-in-google-v-oracle"
    }
  ],
  vocab:`
    <h3>Glossary</h3>
    <table>
      <tr><th>English</th><th>Português</th></tr>
      <tr><td>code</td><td>código</td></tr>
      <tr><td>programming language</td><td>linguagem de programação</td></tr>
      <tr><td>to create</td><td>criar</td></tr>
      <tr><td>system</td><td>sistema</td></tr>
      <tr><td>easily</td><td>facilmente</td></tr>
      <tr><td>to copy</td><td>copiar</td></tr>
      <tr><td>to go to court</td><td>ir à Justiça, processar</td></tr>
      <tr><td>copyright law</td><td>lei de direitos autorais</td></tr>
      <tr><td>to protect</td><td>proteger</td></tr>
      <tr><td>author</td><td>autor</td></tr>
      <tr><td>case</td><td>processo, caso</td></tr>
      <tr><td>decision</td><td>decisão</td></tr>
      <tr><td>vote</td><td>voto</td></tr>
      <tr><td>fair use</td><td>uso justo, uso permitido</td></tr>
    </table>`,
  writing:{
    task:{
      pt:`<h3>Sua vez</h3><p>Escreva de 3 a 5 frases em inglês sobre o texto. Responda: o que o Google copiou? Por que a Oracle foi à Justiça? Quem ganhou o caso?</p><p>Use o passado: <i>copied, went, asked, won, decided</i>.</p>`,
      en:`<h3>Your turn</h3><p>Write 3 to 5 sentences in English about the text. Answer: what did Google copy? Why did Oracle go to court? Who won the case?</p><p>Use the past: <i>copied, went, asked, won, decided</i>.</p>`
    },
    prompt:`I am a Brazilian learner of English at level A2 (CEFR). Below is a short text I wrote in English about the case Google v. Oracle.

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
          q:"Java was created by ___.",
          o:["Sun","Google","Oracle"],
          a:0,
          why:{pt:"A Sun criou o Java; a Oracle comprou depois.", en:"Sun created Java; Oracle bought it later."}
        },
        {
          q:"Android is a system for ___.",
          o:["smartphones","cars","televisions"],
          a:0,
          why:{pt:"O Android é o sistema dos smartphones.", en:"Android is the system for smartphones."}
        },
        {
          q:"Google used Java code because it wanted ___.",
          o:["programmers to write apps easily","to sell Java","to close Oracle"],
          a:0,
          why:{pt:"Para que programadores que já sabiam Java criassem apps.", en:"So that programmers who knew Java could write apps."}
        },
        {
          q:"Oracle said that Google broke ___ law.",
          o:["copyright","traffic","tax"],
          a:0,
          why:{pt:"Direitos autorais.", en:"Copyright law."}
        },
        {
          q:"The Supreme Court decided in favor of ___.",
          o:["Google","Oracle","Sun"],
          a:0,
          why:{pt:"O Google ganhou por seis votos a dois.", en:"Google won six votes to two."}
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
          q:"Instructions for a computer are called ___.",
          o:["code","law","votes"],
          a:0,
          why:{pt:"Code — código.", en:"Code — instructions for a computer."}
        },
        {
          q:"A person who writes a book or a program is its ___.",
          o:["author","judge","court"],
          a:0,
          why:{pt:"Author — autor.", en:"Author."}
        },
        {
          q:"When you take a company to a judge, you go to ___.",
          o:["court","school","work"],
          a:0,
          why:{pt:"Go to court — ir à Justiça.", en:"Go to court."}
        },
        {
          q:"To make an exact version of something is to ___ it.",
          o:["copy","protect","decide"],
          a:0,
          why:{pt:"Copy — copiar.", en:"Copy."}
        },
        {
          q:"Java, Python and C are programming ___.",
          o:["languages","systems","phones"],
          a:0,
          why:{pt:"Programming languages — linguagens de programação.", en:"Programming languages."}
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
        "Oracle [[1]] Java when it bought the company Sun in 2010.",
        "Google [[2]] about 11,500 lines of Java code in Android.",
        "Oracle went to [[3]] and asked for billions of dollars.",
        "It said Google broke [[4]] law.",
        "In 2021, the Supreme Court decided that the copying was [[5]] [[6]]."
      ],
      bank:["got","used","court","copyright","fair","use","sold","traffic","price"],
      answers:{
        "1":["got"],
        "2":["used"],
        "3":["court"],
        "4":["copyright"],
        "5":["fair"],
        "6":["use"]
      },
      why:{
        "1":{pt:"Get, got — obter, passar a ter.", en:"Get, got — come to own."},
        "2":{pt:"Use, used — usar.", en:"Use, used."},
        "3":{pt:"Go to court — ir à Justiça.", en:"Go to court."},
        "4":{pt:"Copyright law — lei de direitos autorais.", en:"Copyright law."},
        "5":{pt:"Fair use — uso justo.", en:"Fair use."},
        "6":{pt:"Fair use — uso justo.", en:"Fair use."}
      }
    },
    {
      id:"past-simple", rev:2,
      title:"What Happened?",
      type:"gap",
      layout:"text",
      instructions:{
        pt:"Escolha a forma certa do passado simples em cada lacuna. Atenção aos verbos irregulares.",
        en:"Choose the correct past simple form in each blank. Watch out for irregular verbs."
      },
      lines:[
        "Sun [[1]] Java in the 1990s.",
        "Oracle [[2]] Sun in 2010.",
        "Google [[3]] most of Android itself.",
        "The case [[4]] more than ten years.",
        "In the end, Google [[5]] the case."
      ],
      opts:{
        "1":["created","create","creating"],
        "2":["bought","buying","buys"],
        "3":["wrote","writing","written"],
        "4":["took","taking","takes"],
        "5":["won","winning","wins"]
      },
      answers:{
        "1":["created"],
        "2":["bought"],
        "3":["wrote"],
        "4":["took"],
        "5":["won"]
      },
      why:{
        "1":{pt:"Regular: create — created.", en:"Regular: create — created."},
        "2":{pt:"Irregular: buy — bought.", en:"Irregular: buy — bought."},
        "3":{pt:"Irregular: write — wrote (written é o particípio).", en:"Irregular: write — wrote (written is the participle)."},
        "4":{pt:"Irregular: take — took.", en:"Irregular: take — took."},
        "5":{pt:"Irregular: win — won.", en:"Irregular: win — won."}
      }
    }
  ]
});
