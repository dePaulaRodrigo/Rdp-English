// Gerado por tools/build-readings.mjs a partir de tools/readings/toyota-lean.mjs. Não edite aqui: edite a fonte.
addLesson({
  id:"toyota-lean-a2",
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
  level:"A2",
  part:1,
  order:261,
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
    <h2>Only what you need, when you need it</h2>
    <p>In the 1950s, American car factories were enormous. They made thousands of cars of the same model and kept huge warehouses full of parts. Toyota, in Japan, was a small company. It did not have the money or the space to do the same.</p>
    <p>So an engineer called Taiichi Ohno created a different system. His main idea was simple: make only what the customer needs, only when it is needed. This is called "just-in-time". Parts arrive at the factory a short time before workers use them, so the company does not need big warehouses. Ohno got part of the idea from American supermarkets, where shelves are filled again when customers take products.</p>
    <p>Another idea was to stop problems early. At Toyota, any worker can pull a cord and stop the production line when he or she sees a problem. Then the team finds the cause and fixes it. Workers also look for small improvements every day. In Japanese, this is called "kaizen".</p>
    <p>Toyota's system was very successful, and companies all over the world copied it. They call it "lean production". But just-in-time has a risk: if one supplier stops, the whole factory can stop too.</p>`,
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
      <tr><td>factory</td><td>fábrica</td></tr>
      <tr><td>model</td><td>modelo</td></tr>
      <tr><td>warehouse</td><td>armazém, depósito</td></tr>
      <tr><td>part</td><td>peça</td></tr>
      <tr><td>customer</td><td>cliente</td></tr>
      <tr><td>just-in-time</td><td>just-in-time (na hora certa)</td></tr>
      <tr><td>shelf (plural: shelves)</td><td>prateleira</td></tr>
      <tr><td>to pull a cord</td><td>puxar uma corda</td></tr>
      <tr><td>production line</td><td>linha de produção</td></tr>
      <tr><td>cause</td><td>causa</td></tr>
      <tr><td>improvement</td><td>melhoria</td></tr>
      <tr><td>to copy</td><td>copiar</td></tr>
      <tr><td>supplier</td><td>fornecedor</td></tr>
      <tr><td>risk</td><td>risco</td></tr>
    </table>`,
  writing:{
    task:{
      pt:`<h3>Sua vez</h3><p>Escreva de 3 a 5 frases em inglês sobre o texto. Responda: por que a Toyota criou um sistema diferente? O que é just-in-time? Você conhece uma empresa que usa "kaizen"?</p><p>Use o presente simples para explicar como o sistema funciona.</p>`,
      en:`<h3>Your turn</h3><p>Write 3 to 5 sentences in English about the text. Answer: why did Toyota create a different system? What is just-in-time? Do you know a company that uses kaizen?</p><p>Use the present simple to explain how the system works.</p>`
    },
    prompt:`I am a Brazilian learner of English at level A2 (CEFR). Below is a short text I wrote in English about the Toyota Production System and lean manufacturing.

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
          q:"In the 1950s, Toyota was a ___ company.",
          o:["small","very rich","American"],
          a:0,
          why:{pt:"A Toyota era pequena.", en:"Toyota was small."}
        },
        {
          q:"Just-in-time means making only what the customer needs, ___.",
          o:["only when it is needed","every day, whether or not anyone wants it","in big quantities"],
          a:0,
          why:{pt:"Só o necessário, na hora certa.", en:"Only what is needed, when it is needed."}
        },
        {
          q:"Ohno got part of the idea from ___.",
          o:["American supermarkets","restaurants in Tokyo and other Japanese cities","German factories"],
          a:0,
          why:{pt:"Dos supermercados americanos.", en:"From American supermarkets."}
        },
        {
          q:"At Toyota, any worker can ___.",
          o:["stop the production line","change the car model that the factory is making","close the factory"],
          a:0,
          why:{pt:"Puxar a corda e parar a linha.", en:"Pull a cord and stop the line."}
        },
        {
          q:"The risk of just-in-time is that ___.",
          o:["one supplier can stop the whole factory","warehouses get too big","cars become expensive"],
          a:0,
          why:{pt:"Se um fornecedor para, a fábrica para.", en:"If one supplier stops, the factory stops."}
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
          q:"A big building where companies keep products and parts is a ___.",
          o:["warehouse","supermarket","line"],
          a:0,
          why:{pt:"Warehouse — armazém.", en:"Warehouse."}
        },
        {
          q:"A company that sells parts to another company is a ___.",
          o:["supplier","customer","worker"],
          a:0,
          why:{pt:"Supplier — fornecedor.", en:"Supplier."}
        },
        {
          q:"A person who buys a product is a ___.",
          o:["customer","supplier","engineer"],
          a:0,
          why:{pt:"Customer — cliente.", en:"Customer."}
        },
        {
          q:"A change that makes something better is an ___.",
          o:["improvement","accident","order"],
          a:0,
          why:{pt:"Improvement — melhoria.", en:"Improvement."}
        },
        {
          q:"The reason why something happens is the ___.",
          o:["cause","cord","shelf"],
          a:0,
          why:{pt:"Cause — causa.", en:"Cause."}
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
        "Toyota could not copy the big American [[1]], so Taiichi Ohno created a new system.",
        "With just-in-time, parts arrive shortly before workers use them, so the company does not need big [[2]].",
        "Any worker can stop the production [[3]] when there is a problem. Workers look for small [[4]] every day.",
        "Companies around the world [[5]] the system, but if a [[6]] stops, the factory can stop too."
      ],
      bank:["factories","warehouses","line","improvements","copied","supplier","customers","sold","windows"],
      answers:{
        "1":["factories"],
        "2":["warehouses"],
        "3":["line"],
        "4":["improvements"],
        "5":["copied"],
        "6":["supplier"]
      },
      why:{
        "1":{pt:"Factories — fábricas.", en:"Factories."},
        "2":{pt:"Warehouses — armazéns.", en:"Warehouses."},
        "3":{pt:"Production line — linha de produção.", en:"Production line."},
        "4":{pt:"Improvements — melhorias (kaizen).", en:"Improvements (kaizen)."},
        "5":{pt:"Copy, copied — copiar.", en:"Copy, copied."},
        "6":{pt:"Supplier — fornecedor.", en:"Supplier."}
      }
    },
    {
      id:"only-when",
      title:"Rules of the System: zero conditional",
      type:"gap",
      layout:"text",
      instructions:{
        pt:"Escolha a forma certa. No zero conditional, usamos o presente nas duas partes para falar de regras e fatos: If/When + presente, presente.",
        en:"Choose the correct form. In the zero conditional, we use the present in both parts for rules and facts: If/When + present, present."
      },
      lines:[
        "If a worker [[1]] a problem, he or she pulls the cord.",
        "When the cord is pulled, the line [[2]].",
        "If a supplier stops, the factory [[3]] parts.",
        "When customers take products, the shelves [[4]] filled again.",
        "If the team [[5]] the cause, it fixes the problem."
      ],
      opts:{
        "1":["sees","will see","saw"],
        "2":["stops","will stop","stopped"],
        "3":["doesn't get","won't got","didn't get"],
        "4":["are","will be","were"],
        "5":["finds","will find","found"]
      },
      answers:{
        "1":["sees"],
        "2":["stops"],
        "3":["doesn't get"],
        "4":["are"],
        "5":["finds"]
      },
      why:{
        "1":{pt:"Presente na oração com if — sees.", en:"Present in the if-clause — sees."},
        "2":{pt:"Regra geral — presente: stops.", en:"General rule — present: stops."},
        "3":{pt:"Presente negativo — doesn't get.", en:"Present negative — doesn't get."},
        "4":{pt:"Passiva no presente — are filled.", en:"Present passive — are filled."},
        "5":{pt:"Presente — finds.", en:"Present — finds."}
      }
    }
  ]
});
