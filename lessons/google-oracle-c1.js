// Gerado por tools/build-readings.mjs a partir de tools/readings/google-oracle.mjs. Não edite aqui: edite a fonte.
addLesson({
  id:"google-oracle-c1",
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
  level:"C1",
  part:1,
  order:654,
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
    <h2>Fair use as a policy instrument: reading Google v. Oracle</h2>
    <p>For more than a decade, Oracle America's suit against Google posed a question the software industry had long preferred not to confront directly: whether the "declaring code" of an application programming interface — the method headers and organizational structure through which programmers invoke prewritten functions — is protected expression or an unprotectable method of operation. The Supreme Court's 2021 judgment, by a 6–2 majority with Justice Barrett not participating, is notable as much for what it declined to decide as for what it held.</p>
    <p>The procedural history illustrates the difficulty. Judge Alsup's 2012 ruling that the declaring code fell within 17 U.S.C. § 102(b)'s exclusion of systems and methods of operation was reversed by the Federal Circuit in 2014. On remand, a jury accepted Google's fair use defense; in 2018 the Federal Circuit overturned that verdict as a matter of law, exposing Google to damages Oracle valued at upwards of $8 billion. The appellate court's approach — treating fair use as a question it could resolve de novo despite the jury's findings — was itself contested.</p>
    <p>Justice Breyer's opinion sidestepped copyrightability entirely, assuming it "purely for argument's sake," and applied the four factors of § 107 with an evident sensitivity to the economics of software. The declaring code, he reasoned, derives much of its value not from Sun's creativity but from the investment programmers had made in learning it; it is bound up with uncopyrightable ideas in a way that implementing code is not. Google's reimplementation was transformative because it reused the interface "only insofar as needed" to let developers carry their skills into a distinct computing environment. The 11,500 lines amounted to 0.4% of the API's code and were copied for a legitimate, interoperability-related purpose. And on market effect, the Court gave weight to public benefits, warning that enforcement would turn the declaring code into "a lock limiting the future creativity of new programs."</p>
    <p>Justice Thomas's dissent, joined by Justice Alito, accused the majority of evading the threshold question and of adopting a conception of fair use so elastic that commercial copying of a competitor's work to supplant it could qualify. Commentators have since divided along similar lines. For some, the decision confirmed that interoperability is a legitimate objective and preserved industry practices built on reimplemented APIs. For others, deciding on fair use rather than copyrightability leaves software developers with a fact-intensive, case-by-case defense rather than a clear rule — a victory for Google, perhaps, more than for legal certainty.</p>`,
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
      <tr><td>to confront</td><td>enfrentar</td></tr>
      <tr><td>method header</td><td>cabeçalho de método</td></tr>
      <tr><td>protected expression</td><td>expressão protegida</td></tr>
      <tr><td>method of operation</td><td>método de operação</td></tr>
      <tr><td>to decline to</td><td>recusar-se a</td></tr>
      <tr><td>procedural history</td><td>histórico processual</td></tr>
      <tr><td>on remand</td><td>após a devolução dos autos</td></tr>
      <tr><td>defense</td><td>tese de defesa</td></tr>
      <tr><td>to overturn a verdict</td><td>anular um veredito</td></tr>
      <tr><td>upwards of</td><td>mais de</td></tr>
      <tr><td>de novo</td><td>de novo, por inteiro (sem deferência)</td></tr>
      <tr><td>copyrightability</td><td>protegibilidade por direito autoral</td></tr>
      <tr><td>to be bound up with</td><td>estar ligado a</td></tr>
      <tr><td>insofar as</td><td>na medida em que</td></tr>
      <tr><td>interoperability</td><td>interoperabilidade</td></tr>
      <tr><td>threshold question</td><td>questão preliminar</td></tr>
      <tr><td>elastic</td><td>elástico, flexível demais</td></tr>
      <tr><td>to supplant</td><td>substituir, suplantar</td></tr>
      <tr><td>fact-intensive</td><td>dependente de fatos</td></tr>
      <tr><td>legal certainty</td><td>segurança jurídica</td></tr>
    </table>`,
  writing:{
    task:{
      pt:`<h3>Sua vez</h3><p>Escreva um ensaio curto, de 250 a 300 palavras, em inglês. Pergunta: em casos de software, é melhor ter regras claras sobre o que pode ser protegido, ou deixar a decisão para a análise de uso justo, caso a caso?</p><p>Apresente os dois lados, use o caso Google v. Oracle como exemplo, considere ao menos um contra-argumento e conclua com uma posição clara. Use registro formal.</p>`,
      en:`<h3>Your turn</h3><p>Write a short essay of 250 to 300 words in English. Question: in software cases, is it better to have clear rules about what can be protected, or to leave the decision to a case-by-case fair use analysis?</p><p>Present both sides, use Google v. Oracle as an example, address at least one counterargument and end with a clear position. Use a formal register.</p>`
    },
    prompt:`I am a Brazilian lawyer learning English, at level C1 (CEFR). Below is a short essay I wrote in English on whether software copyright cases should rely on clear rules or on case-by-case fair use analysis.

Please:
1. Correct my mistakes, but do not rewrite my text. For each mistake, show what I wrote and the correct version.
2. Explain each mistake briefly, in English.
3. Comment on register and style: point out phrases that sound unnatural, too informal or translated from Portuguese, and suggest how a case note in a law journal would phrase them.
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
          q:"The first paragraph suggests that the software industry had ___.",
          o:["avoided the question for a long time","already answered the question","asked the Court to avoid it"],
          a:0,
          why:{pt:"Preferia não enfrentar a questão diretamente.", en:"It had preferred not to confront the question."}
        },
        {
          q:"The author finds the judgment notable partly because of ___.",
          o:["what it chose not to decide","its unanimous 9–0 vote","the length of the opinion"],
          a:0,
          why:{pt:"Tanto pelo que deixou de decidir quanto pelo que decidiu.", en:"As much for what it declined to decide as for what it held."}
        },
        {
          q:"The Federal Circuit's 2018 approach was controversial because it ___.",
          o:["resolved fair use itself despite the jury","refused to hear Oracle's appeal","agreed fully with Judge Alsup's ruling"],
          a:0,
          why:{pt:"Decidiu o uso justo por conta própria, apesar do júri.", en:"It resolved fair use itself despite the jury's findings."}
        },
        {
          q:"According to Breyer, much of the declaring code's value comes from ___.",
          o:["programmers' investment in learning it","the originality of Sun's engineers","the strength of Oracle's marketing"],
          a:0,
          why:{pt:"Do investimento dos programadores em aprendê-lo.", en:"From programmers' investment in learning it."}
        },
        {
          q:"The image of a \"lock\" expresses the risk that enforcement would ___.",
          o:["restrict future innovation","protect programmers' jobs","increase market competition"],
          a:0,
          why:{pt:"Limitaria a criatividade futura.", en:"It would limit future creativity."}
        },
        {
          q:"The final paragraph implies that the decision ___.",
          o:["helped Google more than it clarified the law","created a clear, general rule for all software","ended the debate about interfaces for good"],
          a:0,
          why:{pt:"Vitória do Google, talvez mais do que da segurança jurídica.", en:"A victory for Google, perhaps more than for legal certainty."}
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
        "The suit posed a question the industry had long preferred not [[1]] confront directly.",
        "The judgment is notable as much for what it declined to decide [[2]] for what it held.",
        "The jury's verdict was overturned as a matter [[3]] law.",
        "Oracle valued its damages at upwards [[4]] $8 billion.",
        "Breyer assumed copyrightability purely for argument's [[5]].",
        "Google reused the interface only insofar [[6]] needed.",
        "The dissent accused the majority [[7]] evading the threshold question.",
        "Commentators have since divided [[8]] similar lines."
      ],
      answers:{
        "1":["to"],
        "2":["as"],
        "3":["of"],
        "4":["of"],
        "5":["sake"],
        "6":["as"],
        "7":["of"],
        "8":["along"]
      },
      why:{
        "1":{pt:"Prefer not to + verbo.", en:"Prefer not to + verb."},
        "2":{pt:"As much for X as for Y.", en:"As much for X as for Y."},
        "3":{pt:"As a matter of law — como questão de direito.", en:"As a matter of law."},
        "4":{pt:"Upwards of — mais de.", en:"Upwards of."},
        "5":{pt:"For argument's sake — só para argumentar.", en:"For argument's sake."},
        "6":{pt:"Insofar as — na medida em que.", en:"Insofar as."},
        "7":{pt:"Accuse someone of + -ing.", en:"Accuse someone of + -ing."},
        "8":{pt:"Divide along lines — dividir-se segundo linhas.", en:"Divide along lines."}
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
        "The 2018 decision [[1]] the jury's verdict.",
        "Breyer's analysis showed an evident [[2]] to the economics of software.",
        "Implementing code is not bound up with [[3]] ideas in the same way.",
        "The copying served a purpose related to [[4]].",
        "The dissent called the majority's conception of fair use dangerously [[5]].",
        "Critics regret the lack of legal [[6]]."
      ],
      hint:{"1":"TURN", "2":"SENSE", "3":"COPYRIGHT", "4":"OPERATE", "5":"ELASTICITY", "6":"CERTAIN"},
      answers:{
        "1":["overturned"],
        "2":["sensitivity"],
        "3":["uncopyrightable"],
        "4":["interoperability"],
        "5":["elastic"],
        "6":["certainty"]
      },
      why:{
        "1":{pt:"Over- + turn, no passado — overturned.", en:"Over- + turn, in the past — overturned."},
        "2":{pt:"Substantivo de sensitive: -IVITY — sensitivity.", en:"Noun from sensitive: -IVITY — sensitivity."},
        "3":{pt:"Un- + copyright + -able — uncopyrightable.", en:"Un- + copyright + -able — uncopyrightable."},
        "4":{pt:"Inter- + operate + -ability — interoperability.", en:"Inter- + operate + -ability — interoperability."},
        "5":{pt:"Adjetivo de elasticity — elastic.", en:"Adjective from elasticity — elastic."},
        "6":{pt:"Substantivo de certain: -TY — certainty.", en:"Noun from certain: -TY — certainty."}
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
Não altere a palavra dada. Digite de três a seis palavras, contando a palavra dada. Formas contraídas contam como duas palavras (don't = do not).

Exemplo: The court did not accept the appeal. (REJECTED)
The appeal ___ the court.
Resposta: was rejected by`,
        en:`Complete the second sentence so that it has a similar meaning to the first sentence, using the word given in capitals.
Do not change the word given. Type between three and six words, including the word given. Contractions count as two words (don't = do not).

Example: The court did not accept the appeal. (REJECTED)
The appeal ___ the court.
Answer: was rejected by`
      },
      lines:[
        {
          src:"The industry had preferred not to face the question directly for a long time.",
          key:"LONG",
          text:"The industry [[1]] not to face the question directly."
        },
        {
          src:"The judgment is notable both for what it held and for what it declined to decide.",
          key:"MUCH",
          text:"The judgment is notable [[2]] what it declined to decide as for what it held."
        },
        {src:"Breyer did not address copyrightability at all.", key:"ENTIRELY", text:"Breyer [[3]]."},
        {
          src:"Google copied the interface only to the extent necessary.",
          key:"INSOFAR",
          text:"Google copied the interface only [[4]] necessary."
        },
        {
          src:"The dissent claimed the majority had avoided the threshold question.",
          key:"ACCUSED",
          text:"The dissent [[5]] evading the threshold question."
        }
      ],
      answers:{
        "1":["had long preferred"],
        "2":["as much for"],
        "3":[
          "sidestepped copyrightability entirely",
          "entirely sidestepped copyrightability",
          "avoided copyrightability entirely",
          "entirely avoided copyrightability",
          "ignored copyrightability entirely",
          "entirely ignored copyrightability"
        ],
        "4":["insofar as it was"],
        "5":["accused the majority of"]
      },
      why:{
        "1":{pt:"Had long + particípio — havia muito tempo.", en:"Had long + participle — for a long time."},
        "2":{pt:"As much for X as for Y.", en:"As much for X as for Y."},
        "3":{pt:"Entirely — inteiramente.", en:"Entirely — completely."},
        "4":{pt:"Insofar as — na medida em que.", en:"Insofar as."},
        "5":{pt:"Accuse someone of + -ing.", en:"Accuse someone of + -ing."}
      }
    }
  ]
});
