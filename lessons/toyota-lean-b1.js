// Gerado por tools/build-readings.mjs a partir de tools/readings/toyota-lean.mjs. Não edite aqui: edite a fonte.
addLesson({
  id:"toyota-lean-b1",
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
  level:"B1",
  part:1,
  order:262,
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
    <h2>How Toyota changed manufacturing</h2>
    <p>After the Second World War, Japan's economy was weak, and Toyota was a small carmaker with limited money and a small market. American companies like Ford produced huge numbers of identical cars and stored large quantities of parts "just in case". Toyota could not afford this. Over the following decades, the engineer Taiichi Ohno, with the support of the company's leaders, developed what became known as the Toyota Production System (TPS).</p>
    <p>The system rests on two main ideas. The first is just-in-time: each process produces only what the next process needs, in the quantity needed, at the moment it is needed. To control this, Ohno used simple cards called "kanban", which signal when more parts should be produced or delivered. The second idea is "jidoka", sometimes translated as automation with a human touch. Machines stop automatically when something goes wrong, and workers can pull a cord, the "andon", to stop the line. Instead of passing defects along, the team solves the problem immediately.</p>
    <p>Behind these tools is a culture of continuous improvement, or "kaizen". Workers are expected to suggest small changes that reduce waste — unnecessary movement, waiting, stock or defects.</p>
    <p>The results impressed the world. In 1990, researchers from MIT published a famous book, <i>The Machine That Changed the World</i>, which compared car factories around the globe and popularized the term "lean production". Since then, lean ideas have been applied in hospitals, software development and offices.</p>
    <p>Just-in-time also has weaknesses. After the 2011 earthquake and tsunami in Japan, many factories stopped because suppliers could not deliver parts. Toyota learned from this and began to keep larger stocks of critical components, such as computer chips, which helped it during the global chip shortage of 2021.</p>`,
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
      <tr><td>carmaker</td><td>montadora</td></tr>
      <tr><td>identical</td><td>idêntico</td></tr>
      <tr><td>just in case</td><td>por precaução</td></tr>
      <tr><td>to afford</td><td>ter condições de pagar</td></tr>
      <tr><td>process</td><td>processo, etapa</td></tr>
      <tr><td>kanban</td><td>kanban (cartão de sinalização)</td></tr>
      <tr><td>to signal</td><td>sinalizar</td></tr>
      <tr><td>to deliver</td><td>entregar</td></tr>
      <tr><td>jidoka</td><td>jidoka (autonomação)</td></tr>
      <tr><td>defect</td><td>defeito</td></tr>
      <tr><td>continuous improvement</td><td>melhoria contínua</td></tr>
      <tr><td>waste</td><td>desperdício</td></tr>
      <tr><td>stock</td><td>estoque</td></tr>
      <tr><td>lean production</td><td>produção enxuta</td></tr>
      <tr><td>critical component</td><td>componente crítico</td></tr>
      <tr><td>shortage</td><td>escassez, falta</td></tr>
    </table>`,
  writing:{
    task:{
      pt:`<h3>Sua vez</h3><p>Escreva um parágrafo de 80 a 120 palavras em inglês. Explique, com as suas palavras, o just-in-time e o jidoka. Termine com a sua opinião: as ideias da produção enxuta funcionariam na empresa onde você trabalha (ou gostaria de trabalhar)?</p><p>Dica: use conectores como <i>because, so, however, as a result</i>.</p>`,
      en:`<h3>Your turn</h3><p>Write a paragraph of 80 to 120 words in English. Explain, in your own words, just-in-time and jidoka. End with your opinion: would lean ideas work in the company where you work (or would like to work)?</p><p>Tip: use linking words such as <i>because, so, however, as a result</i>.</p>`
    },
    prompt:`I am a Brazilian learner of English at level B1 (CEFR). Below is a paragraph I wrote in English about the Toyota Production System and lean manufacturing.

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
      id:"comprehension", rev:1,
      title:"Understanding the Text",
      type:"mc",
      instructions:{pt:"Escolha a opção certa de acordo com o texto.", en:"Choose the correct option according to the text."},
      items:[
        {
          q:"American companies stored large quantities of parts ___.",
          o:["just in case","just in time","only on Fridays"],
          a:0,
          why:{pt:"Por precaução — just in case.", en:"Just in case."}
        },
        {
          q:"Kanban cards signal ___.",
          o:["when more parts should be produced or delivered","when workers can take a short rest during their shift","when a car is sold"],
          a:0,
          why:{pt:"Quando produzir ou entregar mais peças.", en:"When to produce or deliver more parts."}
        },
        {
          q:"With jidoka, machines ___.",
          o:["stop automatically when something goes wrong","never stop, even when there is a problem","work alone"],
          a:0,
          why:{pt:"Param sozinhas diante de um problema.", en:"They stop automatically when there is a problem."}
        },
        {
          q:"The term \"lean production\" was popularized by ___.",
          o:["a book by MIT researchers","Taiichi Ohno's personal diary, published after his death","the government"],
          a:0,
          why:{pt:"O livro do MIT de 1990.", en:"The 1990 MIT book."}
        },
        {
          q:"After 2011, Toyota began to ___.",
          o:["keep larger stocks of critical components","stop using suppliers","close its factories"],
          a:0,
          why:{pt:"Manter estoques maiores de componentes críticos.", en:"Keep larger stocks of critical components."}
        }
      ]
    },
    {
      id:"vocabulary",
      title:"Operations Vocabulary in Context",
      type:"gap",
      layout:"text",
      instructions:{
        pt:"Complete o texto com as palavras do banco. Algumas palavras não se usam.",
        en:"Complete the text with the words in the bank. Some words are not used."
      },
      lines:[
        "Toyota could not [[1]] to store huge quantities of parts.",
        "Each process produces only what the next process needs: this is just-in-[[2]].",
        "Workers stop the line instead of passing [[3]] along.",
        "Kaizen means continuous [[4]].",
        "Lean companies try to reduce [[5]], such as waiting and unnecessary movement.",
        "During the chip [[6]] of 2021, Toyota's extra stock helped."
      ],
      bank:["afford","time","defects","improvement","waste","shortage","profit","case","growth"],
      answers:{
        "1":["afford"],
        "2":["time"],
        "3":["defects"],
        "4":["improvement"],
        "5":["waste"],
        "6":["shortage"]
      },
      why:{
        "1":{pt:"Afford — ter condições de pagar.", en:"Afford — have enough money for."},
        "2":{pt:"Just-in-time — na hora certa.", en:"Just-in-time."},
        "3":{pt:"Defects — defeitos.", en:"Defects."},
        "4":{pt:"Continuous improvement — melhoria contínua.", en:"Continuous improvement."},
        "5":{pt:"Waste — desperdício.", en:"Waste."},
        "6":{pt:"Shortage — escassez.", en:"Shortage."}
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
        "Ford produced huge numbers of [[1]] cars.",
        "Kanban helps to control [[2]].",
        "Machines stop [[3]] when there is a problem.",
        "Workers suggest changes to remove [[4]] movement.",
        "The book had great [[5]] around the world.",
        "Just-in-time can make supply chains [[6]]."
      ],
      hint:{"1":"IDENTITY", "2":"PRODUCE", "3":"AUTOMATIC", "4":"NECESSARY", "5":"INFLUENTIAL", "6":"VULNERABILITY"},
      answers:{
        "1":["identical"],
        "2":["production"],
        "3":["automatically"],
        "4":["unnecessary"],
        "5":["influence"],
        "6":["vulnerable"]
      },
      why:{
        "1":{pt:"Adjetivo relacionado a identity — identical.", en:"Adjective related to identity — identical."},
        "2":{pt:"Substantivo de produce — production.", en:"Noun from produce — production."},
        "3":{pt:"Advérbio de automatic — automatically.", en:"Adverb from automatic — automatically."},
        "4":{pt:"Prefixo un- — unnecessary.", en:"The prefix un- — unnecessary."},
        "5":{pt:"Substantivo de influential — influence.", en:"Noun from influential — influence."},
        "6":{pt:"Adjetivo de vulnerability — vulnerable.", en:"Adjective from vulnerability — vulnerable."}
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
          q:"Toyota's system was partly a response to ___.",
          o:["its lack of money and space","a new law passed in Japan","advice from American companies"],
          a:0,
          why:{pt:"Falta de dinheiro e mercado pequeno.", en:"Lack of money and a small market."}
        },
        {
          q:"Stopping the line immediately is useful because ___.",
          o:["problems are solved before they multiply","workers can take a short rest","the factory saves electricity"],
          a:0,
          why:{pt:"Resolve-se o problema antes que se espalhe.", en:"Problems are solved before they spread."}
        },
        {
          q:"The use of lean ideas in hospitals suggests that ___.",
          o:["the principles apply beyond car factories","hospitals have started to make cars","lean ideas only work in Japan"],
          a:0,
          why:{pt:"Os princípios valem fora das fábricas.", en:"The principles apply outside factories."}
        },
        {
          q:"Toyota's reaction after 2011 shows that ___.",
          o:["the company adapted its own system","it abandoned lean completely","earthquakes do not affect factories"],
          a:0,
          why:{pt:"A empresa ajustou o próprio sistema.", en:"The company adjusted its own system."}
        }
      ]
    }
  ]
});
