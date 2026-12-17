// Gerado por tools/build-readings.mjs a partir de tools/readings/tacoma-narrows.mjs. Não edite aqui: edite a fonte.
addLesson({
  id:"tacoma-narrows-c1",
  title:"Galloping Gertie",
  kind:"reading",
  set:"tacoma-narrows",
  setTitle:"Galloping Gertie",
  setSub:{
    pt:"O colapso da ponte de Tacoma Narrows (1940) e a aerodinâmica das pontes",
    en:"The Tacoma Narrows Bridge collapse (1940) and bridge aerodynamics"
  },
  setSum:{
    pt:"Quatro meses depois de inaugurada, em 7 de novembro de 1940, a ponte de Tacoma Narrows, nos Estados Unidos, começou a torcer com um vento moderado e desabou. O colapso foi filmado e se tornou o caso mais famoso de falha estrutural do século XX. O texto explica o que deu errado, desfaz o mito da \"ressonância\" e mostra como o desastre mudou o projeto de pontes.",
    en:"Four months after it opened, on 7 November 1940, the Tacoma Narrows Bridge in the United States began to twist in a moderate wind and collapsed. The collapse was filmed and became the most famous structural failure of the twentieth century. The text explains what went wrong, corrects the \"resonance\" myth and shows how the disaster changed bridge design."
  },
  year:1940,
  area:"engenharia",
  icon:"🌬️",
  color:"#f1ece3",
  level:"C1",
  part:1,
  order:234,
  tags:[
    "engineering",
    "engenharia",
    "civil engineering",
    "engenharia civil",
    "bridge",
    "ponte",
    "Tacoma Narrows",
    "aerodynamics",
    "aerodinâmica",
    "flutter",
    "resonance",
    "ressonância",
    "structural failure",
    "falha estrutural",
    "wind tunnel"
  ],
  explanation:`
    <h2>Beyond resonance: what Tacoma Narrows really teaches</h2>
    <p>Every engineering student eventually watches the film. Shot on 7 November 1940 by Professor Frederick Farquharson of the University of Washington, it shows the deck of the Tacoma Narrows Bridge heaving and twisting through angles of almost 30 degrees before a long section tears free and drops into Puget Sound. The bridge had been open for four months. Its failure has since become a fixture not only of engineering curricula but of introductory physics, where it is routinely, and misleadingly, offered as the textbook case of resonance.</p>
    <p>The design itself reflected the confidence of an era. Leon Moisseiff's deflection theory had shown that the gravitational stiffness of heavy cables and decks allowed suspension bridges to be built far more slender than earlier practice suggested, and Tacoma Narrows pushed that logic to an extreme. With an 853-meter main span carried on a deck less than 12 meters wide and stiffened only by 2.4-meter plate girders, it had a ratio of girder depth to span of roughly 1:350, far beyond comparable bridges. The design was economical and visually striking; it was also exceptionally flexible, and its solid, bluff cross-section presented the wind with an aerodynamically poor shape.</p>
    <p>The popular resonance narrative — periodic gusts coinciding with a natural frequency, like a soprano shattering a wine glass — does not survive scrutiny. The wind on the day of the collapse was relatively steady, at around 64 km/h, and it would be implausible for gusts to have pulsed with the regularity required. As Billah and Scanlan argued in a widely cited 1991 paper, the destructive mechanism was aeroelastic flutter, a self-excited instability in which the structure's motion modifies the aerodynamic forces acting upon it. Once the deck began twisting, apparently after a cable band at midspan slipped, vortices shed by the moving section supplied energy in phase with the motion, effectively giving the structure negative damping. The oscillation then grew without any need for a rhythmic external driver.</p>
    <p>The distinction is not pedantic. Resonance implies that the danger lies in an unlucky coincidence of frequencies; flutter implies that a structure above a critical wind speed can generate its own destruction. That insight transformed practice. Bridge aerodynamics emerged as a discipline, section-model and full-model testing in wind tunnels became routine, and later spans adopted open trusses or streamlined box girders designed to raise flutter speeds far above any credible wind. Tacoma Narrows endures as a lesson less about wind than about the hazards of extrapolating a successful theory beyond the conditions it was built to describe.</p>`,
  credit:{
    pt:"Texto escrito pelo Claude (IA) para o Four Words, a partir das fontes abaixo.",
    en:"Text written by Claude (AI) for Four Words, based on the sources below."
  },
  sources:[
    {title:"Washington State Department of Transportation — Tacoma Narrows Bridge history", url:"https://www.wsdot.wa.gov/tnbhistory/"},
    {
      title:"Billah, K. Y.; Scanlan, R. H. — Resonance, Tacoma Narrows bridge failure, and undergraduate physics textbooks (American Journal of Physics, 1991)",
      url:"https://doi.org/10.1119/1.16590"
    },
    {
      title:"University of Washington Libraries — Tacoma Narrows Bridge collapse collection",
      url:"https://digitalcollections.lib.washington.edu/digital/collection/farquharson"
    }
  ],
  vocab:`
    <h3>Glossary</h3>
    <table>
      <tr><th>English</th><th>Português</th></tr>
      <tr><td>to heave</td><td>subir e descer violentamente</td></tr>
      <tr><td>to tear free</td><td>soltar-se</td></tr>
      <tr><td>fixture</td><td>presença fixa</td></tr>
      <tr><td>curriculum (plural: curricula)</td><td>currículo</td></tr>
      <tr><td>gravitational stiffness</td><td>rigidez gravitacional</td></tr>
      <tr><td>ratio</td><td>razão, proporção</td></tr>
      <tr><td>cross-section</td><td>seção transversal</td></tr>
      <tr><td>narrative</td><td>narrativa</td></tr>
      <tr><td>to survive scrutiny</td><td>resistir a um exame rigoroso</td></tr>
      <tr><td>implausible</td><td>implausível</td></tr>
      <tr><td>self-excited instability</td><td>instabilidade autoexcitada</td></tr>
      <tr><td>cable band</td><td>abraçadeira do cabo</td></tr>
      <tr><td>to shed vortices</td><td>desprender vórtices</td></tr>
      <tr><td>in phase with</td><td>em fase com</td></tr>
      <tr><td>negative damping</td><td>amortecimento negativo</td></tr>
      <tr><td>pedantic</td><td>pedante</td></tr>
      <tr><td>critical wind speed</td><td>velocidade crítica do vento</td></tr>
      <tr><td>flutter speed</td><td>velocidade de drapejamento</td></tr>
      <tr><td>to extrapolate</td><td>extrapolar</td></tr>
    </table>`,
  writing:{
    task:{
      pt:`<h3>Sua vez</h3><p>Escreva um ensaio curto, de 250 a 300 palavras, em inglês. Pergunta: o caso de Tacoma Narrows mostra que a engenharia deve ser mais conservadora, ou que a inovação exige aceitar riscos?</p><p>Use o conceito de extrapolação de uma teoria, considere ao menos um contra-argumento e conclua com uma posição clara. Use registro formal.</p>`,
      en:`<h3>Your turn</h3><p>Write a short essay of 250 to 300 words in English. Question: does the Tacoma Narrows case show that engineering should be more conservative, or that innovation requires accepting risk?</p><p>Use the idea of extrapolating a theory, address at least one counterargument and end with a clear position. Use a formal register.</p>`
    },
    prompt:`I am a Brazilian engineer learning English, at level C1 (CEFR). Below is a short essay I wrote in English on whether the Tacoma Narrows case shows that engineering should be more conservative or that innovation requires accepting risk.

Please:
1. Correct my mistakes, but do not rewrite my text. For each mistake, show what I wrote and the correct version.
2. Explain each mistake briefly, in English.
3. Comment on register and style: point out phrases that sound unnatural, too informal or translated from Portuguese, and suggest how an engineering publication would phrase them.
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
          q:"The author's criticism of physics textbooks is that they ___.",
          o:["misrepresent the cause of the collapse","leave the collapse out completely","use a different film of the bridge"],
          a:0,
          why:{pt:"Apresentam o caso como ressonância, de forma enganosa.", en:"They misleadingly present it as resonance."}
        },
        {
          q:"Tacoma Narrows \"pushed that logic to an extreme\" because ___.",
          o:["it was far more slender than comparable bridges","its main span was the longest in the world","it was stiffened with unusually deep trusses"],
          a:0,
          why:{pt:"Relação altura/vão de cerca de 1:350.", en:"A depth-to-span ratio of about 1:350."}
        },
        {
          q:"The resonance explanation is implausible because ___.",
          o:["the gusts would have needed an unlikely regularity","the bridge did not have a natural frequency","the wind that day was far too weak to matter"],
          a:0,
          why:{pt:"As rajadas precisariam de regularidade improvável.", en:"Gusts would have needed an improbable regularity."}
        },
        {
          q:"\"Negative damping\" means that the airflow ___.",
          o:["added energy to the motion instead of removing it","brought the motion to a stop after a few minutes","cooled the steel until it became brittle"],
          a:0,
          why:{pt:"O ar alimentava o movimento.", en:"The airflow fed the motion."}
        },
        {
          q:"According to the text, the twisting probably began after ___.",
          o:["a cable band slipped","a car stopped on the deck","a gust hit the towers"],
          a:0,
          why:{pt:"Uma abraçadeira do cabo deslizou no meio do vão.", en:"A cable band at midspan slipped."}
        },
        {
          q:"The final sentence argues that the main lesson concerns ___.",
          o:["applying a theory beyond its proper limits","the power of the wind over long distances","the high cost of steel at the time"],
          a:0,
          why:{pt:"Os riscos de extrapolar uma teoria.", en:"The hazards of extrapolating a theory."}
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
        "It shows the deck twisting through angles [[1]] almost 30 degrees.",
        "Its failure has become a fixture not only of engineering curricula [[2]] of introductory physics.",
        "Tacoma Narrows pushed that logic [[3]] an extreme.",
        "The popular resonance narrative does not survive [[4]].",
        "It would be implausible for gusts [[5]] have pulsed with the regularity required.",
        "Vortices supplied energy in phase [[6]] the motion.",
        "The oscillation grew without any [[7]] for a rhythmic external driver.",
        "The case is a lesson less about wind [[8]] about extrapolating a theory."
      ],
      answers:{
        "1":["of"],
        "2":["but"],
        "3":["to"],
        "4":["scrutiny"],
        "5":["to"],
        "6":["with"],
        "7":["need"],
        "8":["than"]
      },
      why:{
        "1":{pt:"Angles of — ângulos de.", en:"Angles of."},
        "2":{pt:"Not only... but (also).", en:"Not only... but (also)."},
        "3":{pt:"Push to an extreme — levar ao extremo.", en:"Push to an extreme."},
        "4":{pt:"Survive scrutiny — resistir a exame.", en:"Survive scrutiny."},
        "5":{pt:"For + sujeito + to + infinitivo.", en:"For + subject + to + infinitive."},
        "6":{pt:"In phase with — em fase com.", en:"In phase with."},
        "7":{pt:"Without any need for — sem nenhuma necessidade de.", en:"Without any need for."},
        "8":{pt:"Less X than Y.", en:"Less X than Y."}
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
        "Textbooks present the case [[1]].",
        "The design was [[2]] striking.",
        "The cross-section was [[3]] poor.",
        "Flutter is a self-excited [[4]].",
        "The distinction is far from [[5]].",
        "Engineers should avoid the [[6]] of theories beyond their limits."
      ],
      hint:{"1":"MISLEAD", "2":"VISUAL", "3":"AERODYNAMIC", "4":"STABLE", "5":"PEDANT", "6":"EXTRAPOLATE"},
      answers:{
        "1":["misleadingly"],
        "2":["visually"],
        "3":["aerodynamically"],
        "4":["instability"],
        "5":["pedantic"],
        "6":["extrapolation"]
      },
      why:{
        "1":{pt:"Mislead + -ing + -ly — misleadingly.", en:"Mislead + -ing + -ly — misleadingly."},
        "2":{pt:"Advérbio de visual — visually.", en:"Adverb from visual — visually."},
        "3":{pt:"Advérbio de aerodynamic — aerodynamically.", en:"Adverb from aerodynamic — aerodynamically."},
        "4":{pt:"In- + stable + -ity — instability.", en:"In- + stable + -ity — instability."},
        "5":{pt:"Adjetivo de pedant — pedantic.", en:"Adjective from pedant — pedantic."},
        "6":{pt:"Substantivo de extrapolate — extrapolation.", en:"Noun from extrapolate — extrapolation."}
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
          src:"Textbooks routinely give resonance as the cause, which is misleading.",
          key:"MISLEADINGLY",
          text:"Textbooks routinely and [[1]] the cause."
        },
        {src:"The resonance narrative does not stand up to careful examination.", key:"SURVIVE", text:"The resonance narrative does [[2]]."},
        {src:"It is unlikely that gusts pulsed so regularly.", key:"IMPLAUSIBLE", text:"It would be [[3]] to have pulsed so regularly."},
        {src:"The structure produced its own destruction.", key:"GENERATED", text:"The structure [[4]] destruction."},
        {
          src:"The lesson concerns the hazards of extrapolation more than wind.",
          key:"LESS",
          text:"The lesson is [[5]] about the hazards of extrapolation."
        }
      ],
      answers:{
        "1":["misleadingly give resonance as","misleadingly present resonance as","misleadingly offer resonance as"],
        "2":["not survive scrutiny","not survive careful scrutiny"],
        "3":["implausible for gusts"],
        "4":["generated its own"],
        "5":["less about wind than"]
      },
      why:{
        "1":{pt:"Advérbio antes do verbo — misleadingly give.", en:"Adverb before the verb — misleadingly give."},
        "2":{pt:"Survive scrutiny — resistir a exame rigoroso.", en:"Survive scrutiny."},
        "3":{pt:"Implausible for + sujeito + to.", en:"Implausible for + subject + to."},
        "4":{pt:"Generate one's own — gerar a própria.", en:"Generate one's own."},
        "5":{pt:"Less about X than about Y.", en:"Less about X than about Y."}
      }
    }
  ]
});
