// Gerado por tools/build-readings.mjs a partir de tools/readings/google-oracle.mjs. Não edite aqui: edite a fonte.
addLesson({
  id:"google-oracle-b1",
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
  level:"B1",
  part:1,
  order:652,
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
    <h2>The ten-year battle over Android</h2>
    <p>When Google was building Android in the mid-2000s, it faced a practical problem: a new phone system is useless without apps, and apps need programmers. Millions of programmers already knew Java, a language created by Sun Microsystems. Google tried to negotiate a license with Sun, but the two companies did not reach an agreement. Google then wrote its own version of Java's libraries for Android, but it kept the same names and structure for thousands of commands, so that programmers could use the methods they already knew.</p>
    <p>To do that, Google copied about 11,500 lines of what programmers call "declaring code" — the part of an API (application programming interface) that names a command and describes how to call it. The code that actually carries out each task was written by Google.</p>
    <p>In 2010, Oracle bought Sun and, months later, sued Google. The case went back and forth for more than a decade. A trial judge decided that this kind of code could not be protected by copyright; an appeals court disagreed. A jury then found that Google's use was "fair use"; the appeals court reversed that decision too. Oracle was asking for more than 8 billion dollars.</p>
    <p>On 5 April 2021, the Supreme Court ruled 6–2 for Google. Without deciding whether the code was protected, the majority concluded that copying it was fair use: Google took only what was necessary to let programmers bring their skills to a new platform, and it built something new around it. Two justices dissented, saying that Google had simply copied a competitor's work after failing to agree on a license.</p>`,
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
      <tr><td>to negotiate</td><td>negociar</td></tr>
      <tr><td>license</td><td>licença</td></tr>
      <tr><td>agreement</td><td>acordo</td></tr>
      <tr><td>library (code)</td><td>biblioteca (de código)</td></tr>
      <tr><td>command</td><td>comando</td></tr>
      <tr><td>declaring code</td><td>código declarante</td></tr>
      <tr><td>to carry out</td><td>executar, realizar</td></tr>
      <tr><td>to sue</td><td>processar</td></tr>
      <tr><td>back and forth</td><td>de um lado para o outro, idas e vindas</td></tr>
      <tr><td>trial judge</td><td>juiz de primeira instância</td></tr>
      <tr><td>appeals court</td><td>tribunal de apelação</td></tr>
      <tr><td>jury</td><td>júri</td></tr>
      <tr><td>to reverse a decision</td><td>reformar uma decisão</td></tr>
      <tr><td>to rule</td><td>decidir (um tribunal)</td></tr>
      <tr><td>majority</td><td>maioria</td></tr>
      <tr><td>to dissent</td><td>divergir, votar vencido</td></tr>
    </table>`,
  writing:{
    task:{
      pt:`<h3>Sua vez</h3><p>Escreva um parágrafo de 80 a 120 palavras em inglês. Resuma o caso com as suas palavras: o que o Google fez, o que a Oracle alegou e o que a Suprema Corte decidiu. Termine com a sua opinião: você concorda com a maioria ou com os juízes que divergiram? Por quê?</p><p>Dica: use conectores como <i>first, then, however, finally</i>.</p>`,
      en:`<h3>Your turn</h3><p>Write a paragraph of 80 to 120 words in English. Summarize the case in your own words: what Google did, what Oracle claimed and what the Supreme Court decided. End with your opinion: do you agree with the majority or with the justices who dissented? Why?</p><p>Tip: use linking words such as <i>first, then, however, finally</i>.</p>`
    },
    prompt:`I am a Brazilian learner of English at level B1 (CEFR). Below is a paragraph I wrote in English about the case Google v. Oracle.

Please:
1. Correct my mistakes, but do not rewrite my text. For each mistake, show what I wrote and the correct version.
2. Explain each mistake in one short sentence, in Brazilian Portuguese.
3. Point out one or two places where a more natural word or linking word would help, and explain why.
4. Tell me my three most frequent types of mistakes.
5. Estimate my CEFR level based on this text.

Do not change my ideas or my opinion, and do not add arguments of your own. My text:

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
          q:"Google wanted to keep Java's names and structure because ___.",
          o:["programmers already knew them","it was cheaper than writing code","Oracle asked it to"],
          a:0,
          why:{pt:"Para aproveitar o que os programadores já sabiam.", en:"To use what programmers already knew."}
        },
        {
          q:"\"Declaring code\" is the part of an API that ___.",
          o:["names a command and explains how to call it","carries out each task","protects the phone"],
          a:0,
          why:{pt:"Nomeia o comando e diz como chamá-lo.", en:"It names a command and says how to call it."}
        },
        {
          q:"The code that carries out each task in Android was ___.",
          o:["written by Google","copied from Java","bought from Oracle"],
          a:0,
          why:{pt:"Foi escrito pelo próprio Google.", en:"Google wrote it."}
        },
        {
          q:"Before the Supreme Court, the appeals court had decided ___.",
          o:["against Google","in favor of Google","not to look at the case"],
          a:0,
          why:{pt:"O tribunal de apelação reformou as decisões a favor do Google.", en:"The appeals court reversed the decisions in Google's favor."}
        },
        {
          q:"The Supreme Court decided that Google's copying was ___.",
          o:["fair use","a crime","a license"],
          a:0,
          why:{pt:"Foi uso justo.", en:"It was fair use."}
        }
      ]
    },
    {
      id:"vocabulary",
      title:"Legal Vocabulary in Context",
      type:"gap",
      layout:"text",
      instructions:{
        pt:"Complete o texto com as palavras do banco. Algumas palavras não se usam.",
        en:"Complete the text with the words in the bank. Some words are not used."
      },
      lines:[
        "Google tried to get a [[1]] from Sun, but the companies did not agree.",
        "In 2010, Oracle decided to [[2]] Google.",
        "A [[3]] found that Google's use was fair.",
        "The appeals court [[4]] that decision.",
        "The Supreme Court [[5]] 6–2 for Google.",
        "Two justices [[6]] from the majority."
      ],
      bank:["license","sue","jury","reversed","ruled","dissented","fine","voted","arrested"],
      answers:{
        "1":["license"],
        "2":["sue"],
        "3":["jury"],
        "4":["reversed"],
        "5":["ruled"],
        "6":["dissented"]
      },
      why:{
        "1":{pt:"License — licença (autorização paga).", en:"License — paid permission."},
        "2":{pt:"Sue — processar.", en:"Sue — take legal action against."},
        "3":{pt:"Jury — júri.", en:"Jury."},
        "4":{pt:"Reverse a decision — reformar uma decisão.", en:"Reverse a decision."},
        "5":{pt:"Rule for — decidir a favor de.", en:"Rule for — decide in favor of."},
        "6":{pt:"Dissent from — divergir de.", en:"Dissent from."}
      }
    },
    {
      id:"word-forms",
      title:"Word Formation",
      type:"gap",
      layout:"list",
      input:"type",
      instructions:{
        pt:`Leia o texto. Ao lado de cada lacuna há uma palavra em maiúsculas. Transforme essa palavra para que ela caiba na lacuna e digite a forma nova.
Pode ser preciso mudar a classe da palavra (substantivo, verbo, adjetivo ou advérbio), acrescentar um prefixo (un-, in-, dis-, mis-), acrescentar um sufixo (-tion, -ment, -ful, -ly) ou passá-la para o plural. Confira se a frase pede um sentido positivo ou negativo. Digite uma só palavra.

Exemplo: Many lawyers thought the new rule was ___. (FAIR)
Resposta: unfair`,
        en:`Read the text. Next to each gap there is a word in capitals. Change that word so that it fits the gap, and type the new form.
You may need to change the word class (noun, verb, adjective or adverb), add a prefix (un-, in-, dis-, mis-), add a suffix (-tion, -ment, -ful, -ly) or make it plural. Check whether the sentence needs a positive or a negative meaning. Type one word only.

Example: Many lawyers thought the new rule was ___. (FAIR)
Answer: unfair`
      },
      lines:[
        "A new phone system is [[1]] without apps.",
        "The two companies could not reach an [[2]].",
        "The [[3]] of the case took more than a decade.",
        "Oracle said Google's copying was not [[4]].",
        "The Supreme Court's [[5]] surprised many people.",
        "Google took only what was [[6]] for programmers."
      ],
      hint:{"1":"USE", "2":"AGREE", "3":"RESOLVE", "4":"LEGAL", "5":"DECIDE", "6":"NECESSITY"},
      answers:{
        "1":["useless"],
        "2":["agreement"],
        "3":["resolution"],
        "4":["legal"],
        "5":["decision"],
        "6":["necessary"]
      },
      why:{
        "1":{pt:"Use + -less — useless (inútil).", en:"Use + -less — useless."},
        "2":{pt:"Substantivo de agree: -MENT — agreement.", en:"Noun from agree: -MENT — agreement."},
        "3":{pt:"Substantivo de resolve: -UTION — resolution.", en:"Noun from resolve: -UTION — resolution."},
        "4":{pt:"A frase já tem not: o adjetivo fica legal.", en:"The sentence already has not: the adjective stays legal."},
        "5":{pt:"Substantivo de decide: -SION — decision.", en:"Noun from decide: -SION — decision."},
        "6":{pt:"Adjetivo de necessity — necessary.", en:"Adjective from necessity — necessary."}
      }
    },
    {
      id:"inference", rev:1,
      title:"Reading Between the Lines",
      type:"mc",
      reveal:"end",
      instructions:{
        pt:"Estas perguntas pedem conclusões a partir do texto. A correção aparece no final.",
        en:"These questions ask you to draw conclusions from the text. You will see the answers at the end."
      },
      items:[
        {
          q:"The failed negotiation with Sun suggests that Google ___.",
          o:["first tried to pay for permission","had never wanted to use Java at all","did not have programmers who knew Java"],
          a:0,
          why:{pt:"Primeiro tentou uma licença.", en:"It first tried to get a license."}
        },
        {
          q:"The fact that courts kept reversing each other shows that ___.",
          o:["the legal question was difficult","the judges were not serious","Oracle had no case"],
          a:0,
          why:{pt:"A questão jurídica era difícil.", en:"The legal question was hard."}
        },
        {
          q:"The Supreme Court did not decide whether the code was protected because ___.",
          o:["fair use was enough to decide the case","the justices did not have enough time","Oracle had already withdrawn its claim"],
          a:0,
          why:{pt:"O uso justo bastava para decidir.", en:"Fair use was enough to decide."}
        },
        {
          q:"The dissenting justices thought that the copying was unfair mainly because ___.",
          o:["Google copied after failing to get a license","the declaring code was too old to protect","Android had made very little money for Google"],
          a:0,
          why:{pt:"Copiou depois de não conseguir a licença.", en:"It copied after failing to agree on a license."}
        }
      ]
    }
  ]
});
