// Gerado por tools/build-readings.mjs a partir de tools/readings/toyota-lean.mjs. Não edite aqui: edite a fonte.
addLesson({
  id:"toyota-lean-b2",
  title:"The Toyota Way",
  kind:"reading",
  set:"toyota-lean",
  setTitle:"The Toyota Way",
  setSub:{
    pt:"O Sistema Toyota de Produção, o just-in-time e a produção enxuta",
    en:"The Toyota Production System, just-in-time and lean manufacturing"
  },
  setSum:{
    pt:"Depois da Segunda Guerra, a Toyota não tinha dinheiro nem espaço para copiar as gigantescas fábricas americanas. Taiichi Ohno criou então um sistema baseado em produzir só o necessário, na hora certa, e em parar a linha ao primeiro defeito. O modelo virou referência mundial com o nome de \"produção enxuta\". O texto explica as ideias centrais e os limites do just-in-time revelados por desastres e pela falta de chips.",
    en:"After the Second World War, Toyota had neither the money nor the space to copy the huge American factories. Taiichi Ohno created a system based on producing only what is needed, when it is needed, and on stopping the line at the first defect. The model became a global reference under the name \"lean production\". The text explains the core ideas and the limits of just-in-time revealed by disasters and chip shortages."
  },
  year:1950,
  area:"negocios",
  icon:"🏭",
  color:"#e8ecf2",
  level:"B2",
  part:1,
  order:263,
  tags:[
    "business",
    "negócios",
    "Toyota",
    "lean",
    "produção enxuta",
    "just-in-time",
    "kaizen",
    "kanban",
    "andon",
    "operations",
    "operações",
    "manufacturing",
    "manufatura",
    "supply chain"
  ],
  explanation:`
    <h2>The Toyota Production System: doing more with less</h2>
    <p>In the years after the Second World War, Toyota faced a problem that would shape modern management. The American model of mass production, perfected by Ford, relied on long runs of identical vehicles, dedicated machinery and buffer stocks of parts held "just in case". For a small Japanese manufacturer with scarce capital, a fragmented domestic market and demand for many different models in small volumes, that model was simply unaffordable.</p>
    <p>The response, developed over several decades by the engineer Taiichi Ohno under the leadership of Eiji Toyoda, became the Toyota Production System. It rests on two pillars. Just-in-time aims to produce exactly what is needed, in the required quantity, at the required time, with each process "pulling" parts from the one before rather than pushing output forward regardless of demand. Ohno reportedly drew inspiration from American supermarkets, which restocked shelves only as customers removed goods; the kanban card became the factory's equivalent signal. The second pillar, jidoka, gives machines and people the authority to halt production the moment an abnormality is detected. Pulling the andon cord may stop an assembly line, but it prevents defects from being built into thousands of vehicles.</p>
    <p>Underlying both pillars is a relentless focus on eliminating waste, from overproduction and waiting time to excess inventory and rework, combined with kaizen: incremental improvement driven by the workers who know the process best. The approach treats problems not as failures to be hidden but as opportunities to learn.</p>
    <p>By the 1980s, Japanese carmakers' superior quality and productivity had become impossible to ignore. A five-year MIT study, summarized in the 1990 book <i>The Machine That Changed the World</i>, popularized the label "lean production" and triggered a wave of imitation across industries, from aerospace to healthcare and software.</p>
    <p>Lean has its critics. Minimal inventories leave little margin when supply is disrupted, as the 2011 Tōhoku earthquake demonstrated. Toyota itself responded by mapping its supply chain in greater depth and holding strategic stocks of vulnerable components such as semiconductors — a precaution that left it better placed than many rivals during the chip shortage of 2021.</p>`,
  credit:{
    pt:"Texto escrito pelo Claude (IA) para o Four Words, a partir das fontes abaixo.",
    en:"Text written by Claude (AI) for Four Words, based on the sources below."
  },
  sources:[
    {
      title:"Toyota Motor Corporation — Toyota Production System",
      url:"https://global.toyota/en/company/vision-and-philosophy/production-system/"
    },
    {title:"Lean Enterprise Institute — What is Lean?", url:"https://www.lean.org/explore-lean/what-is-lean/"},
    {title:"Lean Enterprise Institute — Lexicon: Jidoka", url:"https://www.lean.org/lexicon-terms/jidoka/"}
  ],
  vocab:`
    <h3>Glossary</h3>
    <table>
      <tr><th>English</th><th>Português</th></tr>
      <tr><td>long run (of production)</td><td>grande lote (de produção)</td></tr>
      <tr><td>dedicated machinery</td><td>máquinas dedicadas</td></tr>
      <tr><td>buffer stock</td><td>estoque de segurança</td></tr>
      <tr><td>scarce capital</td><td>capital escasso</td></tr>
      <tr><td>pillar</td><td>pilar</td></tr>
      <tr><td>to pull</td><td>puxar (produção puxada)</td></tr>
      <tr><td>regardless of</td><td>independentemente de</td></tr>
      <tr><td>to restock</td><td>repor (estoque)</td></tr>
      <tr><td>to halt</td><td>interromper</td></tr>
      <tr><td>abnormality</td><td>anormalidade</td></tr>
      <tr><td>assembly line</td><td>linha de montagem</td></tr>
      <tr><td>relentless</td><td>incansável</td></tr>
      <tr><td>overproduction</td><td>superprodução</td></tr>
      <tr><td>inventory</td><td>estoque</td></tr>
      <tr><td>rework</td><td>retrabalho</td></tr>
      <tr><td>incremental</td><td>incremental, gradual</td></tr>
      <tr><td>to trigger</td><td>desencadear</td></tr>
      <tr><td>to disrupt</td><td>interromper, perturbar</td></tr>
      <tr><td>semiconductor</td><td>semicondutor</td></tr>
      <tr><td>better placed</td><td>em melhor posição</td></tr>
    </table>`,
  writing:{
    task:{
      pt:`<h3>Sua vez</h3><p>Escreva de 150 a 200 palavras em inglês, em dois parágrafos.</p><ol><li>Explique os dois pilares do Sistema Toyota de Produção e a ideia de desperdício.</li><li>Dê a sua opinião: depois da pandemia e da falta de chips, as empresas devem continuar enxutas ou voltar a manter estoques maiores?</li></ol>`,
      en:`<h3>Your turn</h3><p>Write 150 to 200 words in English, in two paragraphs.</p><ol><li>Explain the two pillars of the Toyota Production System and the idea of waste.</li><li>Give your opinion: after the pandemic and the chip shortage, should companies stay lean or go back to holding larger stocks?</li></ol>`
    },
    prompt:`I am a Brazilian business professional learning English, at level B2 (CEFR). Below is a short text I wrote in English about the Toyota Production System and lean manufacturing.

Please:
1. Correct my mistakes, but do not rewrite my text. For each mistake, show what I wrote and the correct version.
2. Explain each mistake briefly, in English.
3. Check my business and operations vocabulary: tell me if any term would sound wrong or unusual to an English-speaking manager, and suggest the standard term.
4. Tell me my three most frequent types of mistakes.
5. Estimate my CEFR level based on this text.

Do not change my ideas or my opinion, and do not add arguments of your own. My text:

`
  },
  exercises:[
    {
      id:"comprehension",
      title:"Close Reading",
      type:"mc",
      reveal:"end",
      instructions:{
        pt:"Escolha a opção certa de acordo com o texto. A correção aparece no final.",
        en:"Choose the correct option according to the text. You will see the answers at the end."
      },
      items:[
        {
          q:"The American model was unaffordable for Toyota mainly because ___.",
          o:[
            "Toyota had little capital and needed many models in small volumes",
            "Americans refused to sell machines",
            "Japan banned large factories"
          ],
          a:0,
          why:{pt:"Pouco capital e demanda variada em baixo volume.", en:"Little capital and varied low-volume demand."}
        },
        {
          q:"In a \"pull\" system, ___.",
          o:[
            "each process takes what it needs from the previous one",
            "output is pushed forward regardless of demand",
            "customers build their own cars"
          ],
          a:0,
          why:{pt:"Cada etapa puxa da anterior.", en:"Each process pulls from the one before."}
        },
        {
          q:"The andon cord is valuable because ___.",
          o:["it prevents defects from spreading","it speeds up the line","it calls the managers to lunch"],
          a:0,
          why:{pt:"Evita defeitos em milhares de veículos.", en:"It prevents defects in thousands of vehicles."}
        },
        {
          q:"In TPS, problems are treated as ___.",
          o:["opportunities to learn","failures to hide","the managers' responsibility only"],
          a:0,
          why:{pt:"Oportunidades de aprendizado.", en:"Opportunities to learn."}
        },
        {
          q:"Toyota coped better with the 2021 chip shortage because ___.",
          o:["it held strategic stocks of semiconductors","it stopped making cars","it produced its own chips"],
          a:0,
          why:{pt:"Mantinha estoques estratégicos.", en:"It held strategic stocks."}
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
        "Mass production relied [[1]] long runs of identical vehicles.",
        "Toyota faced a problem [[2]] would shape modern management.",
        "Each process pulls parts from the one before rather [[3]] pushing output forward.",
        "Supermarkets restocked shelves only [[4]] customers removed goods.",
        "Jidoka gives people the authority to halt production the moment an abnormality [[5]] detected.",
        "Problems are treated not as failures [[6]] be hidden but as opportunities to learn.",
        "By the 1980s, Japanese carmakers' superior quality had become impossible [[7]] ignore.",
        "Minimal inventories leave little margin [[8]] supply is disrupted."
      ],
      answers:{
        "1":["on"],
        "2":["that","which"],
        "3":["than"],
        "4":["as"],
        "5":["is"],
        "6":["to"],
        "7":["to"],
        "8":["when","if"]
      },
      why:{
        "1":{pt:"Rely on.", en:"Rely on."},
        "2":{pt:"Pronome relativo — that, which.", en:"Relative pronoun — that, which."},
        "3":{pt:"Rather than + -ing.", en:"Rather than + -ing."},
        "4":{pt:"As — à medida que.", en:"As — while, at the same time as."},
        "5":{pt:"Passiva no presente — is detected.", en:"Present passive — is detected."},
        "6":{pt:"To be + particípio — a ser escondido.", en:"To be + participle."},
        "7":{pt:"Impossible to + verbo.", en:"Impossible to + verb."},
        "8":{pt:"When/if — quando/se.", en:"When/if."}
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
        "For Toyota, mass production was simply [[1]].",
        "Ohno drew [[2]] from American supermarkets.",
        "Excess [[3]] is a form of waste.",
        "Kaizen relies on [[4]] improvement.",
        "Japanese carmakers achieved higher [[5]].",
        "Toyota mapped its supply chain to reduce its [[6]] to disruption."
      ],
      hint:{"1":"AFFORD", "2":"INSPIRE", "3":"PRODUCE", "4":"INCREMENT", "5":"PRODUCTIVE", "6":"EXPOSE"},
      answers:{
        "1":["unaffordable"],
        "2":["inspiration"],
        "3":["overproduction"],
        "4":["incremental"],
        "5":["productivity"],
        "6":["exposure"]
      },
      why:{
        "1":{pt:"Un- + afford + -able — unaffordable.", en:"Un- + afford + -able — unaffordable."},
        "2":{pt:"Substantivo de inspire — inspiration.", en:"Noun from inspire — inspiration."},
        "3":{pt:"Over- + produce + -tion — overproduction.", en:"Over- + produce + -tion — overproduction."},
        "4":{pt:"Adjetivo de increment — incremental.", en:"Adjective from increment — incremental."},
        "5":{pt:"Substantivo de productive — productivity.", en:"Noun from productive — productivity."},
        "6":{pt:"Substantivo de expose — exposure.", en:"Noun from expose — exposure."}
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
        {src:"Toyota could not afford the American model.", key:"BEYOND", text:"The American model was [[1]] means."},
        {src:"Ohno was reportedly inspired by American supermarkets.", key:"DREW", text:"Ohno reportedly [[2]] American supermarkets."},
        {
          src:"Workers can stop production as soon as they detect a problem.",
          key:"MOMENT",
          text:"Workers can stop production [[3]] detect a problem."
        },
        {src:"The book made the term \"lean production\" popular.", key:"POPULARIZED", text:"The term \"lean production\" [[4]] the book."},
        {src:"Toyota was in a better position than many rivals in 2021.", key:"PLACED", text:"In 2021, Toyota was [[5]] many rivals."}
      ],
      answers:{
        "1":["beyond Toyota's"],
        "2":["drew inspiration from"],
        "3":["the moment they"],
        "4":["was popularized by"],
        "5":["better placed than"]
      },
      why:{
        "1":{pt:"Beyond someone's means — além das possibilidades de alguém.", en:"Beyond someone's means."},
        "2":{pt:"Draw inspiration from — inspirar-se em.", en:"Draw inspiration from."},
        "3":{pt:"The moment — no momento em que, assim que.", en:"The moment — as soon as."},
        "4":{pt:"Passiva — was popularized by.", en:"Passive — was popularized by."},
        "5":{pt:"Better placed than — em melhor posição que.", en:"Better placed than."}
      }
    }
  ]
});
