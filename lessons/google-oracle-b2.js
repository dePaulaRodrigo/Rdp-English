// Gerado por tools/build-readings.mjs a partir de tools/readings/google-oracle.mjs. Não edite aqui: edite a fonte.
addLesson({
  id:"google-oracle-b2",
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
  level:"B2",
  part:1,
  order:653,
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
    <h2>Is an interface a work of authorship?</h2>
    <p>Google LLC v. Oracle America, Inc. began as a commercial dispute and ended as one of the most important copyright decisions of the digital age. At its center was a question that had divided courts for a decade: can the "declaring code" of a software interface — the lines that name a function and specify how to invoke it — be owned in a way that stops competitors from reusing it?</p>
    <p>The facts were largely undisputed. While developing Android, Google sought a license from Sun Microsystems to use the Java platform, but negotiations broke down, reportedly over Google's unwillingness to make Android fully compatible with Sun's terms. Google then reimplemented the Java SE libraries, writing its own "implementing code" for every task, but reproduced the declaring code of 37 packages — roughly 11,500 lines out of 2.86 million — so that developers fluent in Java could transfer their knowledge to the new platform. After acquiring Sun in 2010, Oracle sued, eventually claiming more than $8 billion in damages.</p>
    <p>The litigation was famously circuitous. The district court held the declaring code uncopyrightable; the Federal Circuit reversed in 2014. A jury then found Google's use to be fair, only for the Federal Circuit to reverse again in 2018, holding that the use was unfair as a matter of law.</p>
    <p>In April 2021, the Supreme Court sided with Google by six votes to two. Writing for the majority, Justice Breyer assumed, "for argument's sake," that the code was copyrightable and resolved the case on fair use alone. Each of the four statutory factors, he concluded, favored Google: the code was functional and valuable mainly because of programmers' investment in learning it; Google's use was transformative, creating a new platform for smartphones; the amount copied was small and tied to a legitimate purpose; and enforcing the copyright would risk harming the public by locking programmers into a single platform. Justice Thomas, joined by Justice Alito, dissented sharply, arguing that the majority had sidestepped the real question and that copying a rival's code to compete with it could hardly be fair.</p>`,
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
      <tr><td>dispute</td><td>litígio, disputa</td></tr>
      <tr><td>to invoke</td><td>chamar, invocar</td></tr>
      <tr><td>undisputed</td><td>incontroverso</td></tr>
      <tr><td>to break down</td><td>fracassar (negociações)</td></tr>
      <tr><td>unwillingness</td><td>falta de disposição</td></tr>
      <tr><td>to reimplement</td><td>reimplementar</td></tr>
      <tr><td>implementing code</td><td>código de implementação</td></tr>
      <tr><td>fluent</td><td>fluente</td></tr>
      <tr><td>damages</td><td>indenização</td></tr>
      <tr><td>circuitous</td><td>tortuoso, cheio de voltas</td></tr>
      <tr><td>district court</td><td>tribunal federal de primeira instância</td></tr>
      <tr><td>uncopyrightable</td><td>não protegível por direito autoral</td></tr>
      <tr><td>as a matter of law</td><td>como questão de direito</td></tr>
      <tr><td>to side with</td><td>ficar do lado de</td></tr>
      <tr><td>statutory factors</td><td>fatores legais (previstos em lei)</td></tr>
      <tr><td>transformative</td><td>transformador</td></tr>
      <tr><td>to lock into</td><td>prender a</td></tr>
      <tr><td>to sidestep</td><td>esquivar-se de</td></tr>
    </table>`,
  writing:{
    task:{
      pt:`<h3>Sua vez</h3><p>Escreva de 150 a 200 palavras em inglês, em dois parágrafos.</p><ol><li>Explique, como numa nota de caso, os fatos principais e a decisão da maioria.</li><li>Dê a sua opinião: a Corte deveria ter decidido se o código era protegível, em vez de decidir só pelo uso justo? Que consequências isso teria?</li></ol>`,
      en:`<h3>Your turn</h3><p>Write 150 to 200 words in English, in two paragraphs.</p><ol><li>Explain, as in a case note, the main facts and the majority's decision.</li><li>Give your opinion: should the Court have decided whether the code was copyrightable, instead of deciding on fair use alone? What consequences would that have had?</li></ol>`
    },
    prompt:`I am a Brazilian lawyer learning English, at level B2 (CEFR). Below is a short text I wrote in English about the case Google v. Oracle.

Please:
1. Correct my mistakes, but do not rewrite my text. For each mistake, show what I wrote and the correct version.
2. Explain each mistake briefly, in English.
3. Check my legal vocabulary: tell me if any term would sound wrong or unusual to an English-speaking intellectual property lawyer, and suggest the standard term.
4. Tell me my three most frequent types of mistakes.
5. Estimate my CEFR level based on this text.

Do not change my ideas or my opinion, and do not add arguments of your own. My text:

`
  },
  exercises:[
    {
      id:"comprehension", rev:1,
      title:"Close Reading",
      type:"mc",
      reveal:"end",
      instructions:{
        pt:"Escolha a opção certa de acordo com o texto. A correção aparece no final.",
        en:"Choose the correct option according to the text. You will see the answers at the end."
      },
      items:[
        {
          q:"The text describes the case as one that ___.",
          o:["started as a business dispute and became a landmark","was decided quickly by the first judge who heard it","was mainly a dispute about software patents"],
          a:0,
          why:{pt:"Começou comercial e virou marco.", en:"It started as a commercial dispute and became a landmark."}
        },
        {
          q:"Google reproduced the declaring code so that ___.",
          o:["Java developers could reuse their knowledge","Android would run faster than other systems","Oracle would agree to buy the Android code"],
          a:0,
          why:{pt:"Para que quem sabia Java aproveitasse o conhecimento.", en:"So that Java developers could transfer their knowledge."}
        },
        {
          q:"The litigation is called \"circuitous\" because ___.",
          o:["decisions were reversed several times","the case was heard in many countries","the judges refused to reach a decision"],
          a:0,
          why:{pt:"Decisões reformadas várias vezes.", en:"Decisions were reversed several times."}
        },
        {
          q:"Justice Breyer decided the case ___.",
          o:["on fair use alone","by declaring the code uncopyrightable","by sending it back to the jury"],
          a:0,
          why:{pt:"Assumiu a proteção e decidiu pelo uso justo.", en:"He assumed protection and decided on fair use."}
        },
        {
          q:"The dissent criticized the majority for ___.",
          o:["avoiding the central question","taking Oracle's side","ignoring the jury's verdict"],
          a:0,
          why:{pt:"Por esquivar-se da questão real.", en:"For sidestepping the real question."}
        }
      ]
    },
    {
      id:"open-cloze",
      title:"Open Cloze",
      type:"gap",
      layout:"text",
      input:"type",
      instructions:{
        pt:`Leia o texto e pense na palavra que melhor completa cada lacuna. Digite uma só palavra em cada lacuna; não há opções para escolher.
As palavras que faltam costumam ser palavras gramaticais curtas (preposições, artigos, pronomes, verbos auxiliares, conectivos) ou parte de uma expressão fixa. Leia a frase inteira antes de responder: as palavras depois da lacuna muitas vezes decidem a resposta.

Exemplo: The court ruled ___ favor of the company.
Resposta: in`,
        en:`Read the text and think of the word that best fits each gap. Type one word only in each gap; there are no options to choose from.
The missing words are usually short grammar words (prepositions, articles, pronouns, auxiliary verbs, linking words) or part of a fixed expression. Read the whole sentence before you answer: the words after the gap often decide the answer.

Example: The court ruled ___ favor of the company.
Answer: in`
      },
      lines:[
        "At the center of the case [[1]] a question that had divided courts.",
        "Negotiations broke down, reportedly [[2]] compatibility terms.",
        "Google reproduced roughly 11,500 lines [[3]] of 2.86 million.",
        "A jury found Google's use to be fair, only [[4]] the Federal Circuit to reverse again.",
        "The Court sided with Google [[5]] six votes to two.",
        "Justice Breyer resolved the case on fair use [[6]].",
        "Enforcing the copyright would risk harming the public [[7]] locking programmers into one platform.",
        "Copying a rival's code to compete with it could [[8]] be fair, said the dissent."
      ],
      answers:{
        "1":["was"],
        "2":["over"],
        "3":["out"],
        "4":["for"],
        "5":["by"],
        "6":["alone"],
        "7":["by"],
        "8":["hardly"]
      },
      why:{
        "1":{pt:"Inversão: at the center was + sujeito.", en:"Inversion: at the center was + subject."},
        "2":{pt:"Break down over — fracassar por causa de.", en:"Break down over."},
        "3":{pt:"X out of Y — X de um total de Y.", en:"X out of Y."},
        "4":{pt:"Only for + sujeito + to — só para que depois.", en:"Only for + subject + to — expresses a disappointing result."},
        "5":{pt:"By six votes to two — por seis votos a dois.", en:"By six votes to two."},
        "6":{pt:"On X alone — somente com base em X.", en:"On X alone."},
        "7":{pt:"By + -ing — ao.", en:"By + -ing."},
        "8":{pt:"Could hardly — dificilmente poderia.", en:"Could hardly."}
      }
    },
    {
      id:"word-formation",
      title:"Word Formation",
      type:"gap",
      layout:"text",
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
        "The basic facts of the case were [[1]].",
        "Google's [[2]] to accept Sun's terms ended the talks.",
        "The district court held that the code was [[3]].",
        "Oracle asked for billions in [[4]].",
        "The majority considered Google's use [[5]].",
        "The dissent criticized the decision [[6]]."
      ],
      hint:{"1":"DISPUTE", "2":"WILLING", "3":"COPYRIGHT", "4":"DAMAGE", "5":"TRANSFORM", "6":"SHARP"},
      answers:{
        "1":["undisputed"],
        "2":["unwillingness"],
        "3":["uncopyrightable"],
        "4":["damages"],
        "5":["transformative"],
        "6":["sharply"]
      },
      why:{
        "1":{pt:"Prefixo un- + particípio — undisputed.", en:"Prefix un- + participle — undisputed."},
        "2":{pt:"Un- + willing + -ness — unwillingness.", en:"Un- + willing + -ness — unwillingness."},
        "3":{pt:"Un- + copyright + -able — uncopyrightable.", en:"Un- + copyright + -able — uncopyrightable."},
        "4":{pt:"Damages (plural) — indenização.", en:"Damages (plural) — money awarded in court."},
        "5":{pt:"Adjetivo de transform: -ATIVE — transformative.", en:"Adjective from transform: -ATIVE — transformative."},
        "6":{pt:"Advérbio de sharp: -LY — sharply.", en:"Adverb from sharp: -LY — sharply."}
      }
    },
    {
      id:"transformation",
      title:"Key Word Transformation",
      type:"gap",
      layout:"transform",
      input:"type",
      instructions:{
        pt:`Complete a segunda frase para que ela tenha sentido semelhante ao da primeira, usando a palavra dada em maiúsculas.
Não altere a palavra dada. Digite de duas a cinco palavras, contando a palavra dada. Formas contraídas contam como duas palavras (don't = do not).

Exemplo: The court did not accept the appeal. (REJECTED)
The appeal ___ the court.
Resposta: was rejected by`,
        en:`Complete the second sentence so that it has a similar meaning to the first sentence, using the word given in capitals.
Do not change the word given. Type between two and five words, including the word given. Contractions count as two words (don't = do not).

Example: The court did not accept the appeal. (REJECTED)
The appeal ___ the court.
Answer: was rejected by`
      },
      lines:[
        {
          src:"Negotiations failed because Google did not want to accept Sun's terms.",
          key:"UNWILLINGNESS",
          text:"Negotiations failed because of [[1]] accept Sun's terms."
        },
        {
          src:"The Federal Circuit reversed the jury's decision again in 2018.",
          key:"REVERSED",
          text:"The jury's decision [[2]] Federal Circuit again in 2018."
        },
        {src:"The Court supported Google by six votes to two.", key:"SIDED", text:"The Court [[3]] by six votes to two."},
        {
          src:"The Court did not decide whether the code was copyrightable.",
          key:"LEAVING",
          text:"The Court decided the case on fair use, [[4]] whether the code was copyrightable."
        },
        {
          src:"The majority avoided the real question, according to the dissent.",
          key:"SIDESTEPPED",
          text:"According to the dissent, the majority [[5]] question."
        }
      ],
      answers:{
        "1":["Google's unwillingness to"],
        "2":["was reversed by the"],
        "3":["sided with Google"],
        "4":["leaving open the question of","leaving aside the question of","leaving undecided","leaving open"],
        "5":["sidestepped the real"]
      },
      why:{
        "1":{pt:"Unwillingness to + verbo — falta de disposição para.", en:"Unwillingness to + verb."},
        "2":{pt:"Voz passiva com by.", en:"Passive voice with by."},
        "3":{pt:"Side with — ficar do lado de.", en:"Side with."},
        "4":{pt:"Leave open — deixar em aberto.", en:"Leave open — leave undecided."},
        "5":{pt:"Sidestep + objeto.", en:"Sidestep + object."}
      }
    }
  ]
});
