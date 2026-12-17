// Gerado por tools/build-readings.mjs a partir de tools/readings/smr-nuclear.mjs. Não edite aqui: edite a fonte.
addLesson({
  id:"smr-nuclear-a2",
  title:"Small Reactors, Big Hopes",
  kind:"reading",
  set:"smr-nuclear",
  setTitle:"Small Reactors, Big Hopes",
  setSub:{pt:"Os pequenos reatores modulares e o retorno da energia nuclear", en:"Small modular reactors and the nuclear comeback"},
  setSum:{
    pt:"Depois de décadas de usinas caras e atrasadas, a indústria nuclear aposta em reatores pequenos, fabricados em série. Em 2023, o primeiro projeto americano certificado foi cancelado por custos; em 2025, o Canadá autorizou a construção do primeiro pequeno reator do G7, e grandes empresas de tecnologia passaram a comprar energia nuclear para seus centros de dados. O texto explica a tecnologia, os argumentos a favor e as dúvidas que continuam.",
    en:"After decades of expensive, delayed power plants, the nuclear industry is betting on small reactors built in series. In 2023, the first certified American design lost its first project because of costs; in 2025, Canada licensed construction of the first small reactor in the G7, and big tech companies began buying nuclear power for their data centers. The text explains the technology, the arguments for it and the doubts that remain."
  },
  year:2023,
  area:"tecnologia",
  icon:"⚛️",
  color:"#e6eef5",
  level:"A2",
  part:1,
  order:201,
  tags:[
    "technology",
    "tecnologia",
    "nuclear energy",
    "energia nuclear",
    "small modular reactor",
    "SMR",
    "reator modular",
    "NuScale",
    "Darlington",
    "data centers",
    "centros de dados",
    "Angra",
    "electricity",
    "energia elétrica"
  ],
  explanation:`
    <h2>Nuclear power, but smaller</h2>
    <p>Nuclear power plants make a lot of electricity, and they do not produce carbon dioxide (CO₂) when they work. But they are very big and very expensive, and they often take more than ten years to build. In Brazil, for example, the construction of Angra 3 started in the 1980s, and the plant is still not finished.</p>
    <p>Some engineers think the answer is to make reactors smaller. They are called small modular reactors, or SMRs. A small reactor produces less electricity, but factories can build its parts in series, like cars or airplanes. Then trucks or ships take the parts to the site. The idea is that this will make reactors cheaper and faster to build.</p>
    <p>It is not easy. In 2023, the American company NuScale had the first SMR design approved in the United States, but its first project was canceled because the price went up too much. In 2025, Canada gave permission to build a small reactor near Toronto.</p>
    <p>Today, big technology companies need huge amounts of electricity for their data centers and for artificial intelligence. Some of them have signed agreements to buy nuclear energy. Will small reactors be the solution? Nobody knows yet.</p>`,
  credit:{
    pt:"Texto escrito pelo Claude (IA) para o Four Words, a partir das fontes abaixo.",
    en:"Text written by Claude (AI) for Four Words, based on the sources below."
  },
  sources:[
    {
      title:"Canadian Nuclear Safety Commission — Commission authorizes OPG to construct 1 BWRX-300 reactor (April 2025)",
      url:"https://www.canada.ca/en/nuclear-safety-commission/news/2025/04/commission-authorizes-ontario-power-generation-inc-to-construct-1-bwrx-300-reactor-at-the-darlington-new-nuclear-project-site.html"
    },
    {
      title:"Fortune (AP) — First U.S. small nuclear reactor project canceled (Nov. 2023)",
      url:"https://fortune.com/2023/11/09/modular-nuclear-reactor-nuscale-power-project-utah-killed-biden-clean-energy-agenda/"
    },
    {
      title:"Clean Air Task Force — Lessons learned from the cancelled NuScale-UAMPS project",
      url:"https://www.catf.us/2023/11/lessons-learned-recently-cancelled-nuscale-uamps-project/"
    },
    {
      title:"S&P Global — New nuclear development moves 2 steps forward, 1 step back in 2023",
      url:"https://www.spglobal.com/market-intelligence/en/news-insights/articles/2023/12/new-nuclear-development-moves-2-steps-forward-1-step-back-in-2023-79780503"
    }
  ],
  vocab:`
    <h3>Glossary</h3>
    <table>
      <tr><th>English</th><th>Português</th></tr>
      <tr><td>power plant</td><td>usina</td></tr>
      <tr><td>electricity</td><td>eletricidade, energia elétrica</td></tr>
      <tr><td>carbon dioxide</td><td>dióxido de carbono</td></tr>
      <tr><td>expensive</td><td>caro</td></tr>
      <tr><td>to build</td><td>construir</td></tr>
      <tr><td>reactor</td><td>reator</td></tr>
      <tr><td>in series</td><td>em série</td></tr>
      <tr><td>site</td><td>local (da obra)</td></tr>
      <tr><td>cheap</td><td>barato</td></tr>
      <tr><td>design</td><td>projeto</td></tr>
      <tr><td>to approve</td><td>aprovar</td></tr>
      <tr><td>permission</td><td>permissão, autorização</td></tr>
      <tr><td>data center</td><td>centro de dados</td></tr>
      <tr><td>agreement</td><td>acordo</td></tr>
    </table>`,
  writing:{
    task:{
      pt:`<h3>Sua vez</h3><p>Escreva de 3 a 5 frases em inglês sobre o texto. Responda: qual é o problema das grandes usinas nucleares? O que é um SMR? Você é a favor da energia nuclear no Brasil? Por quê?</p><p>Use comparativos: <i>smaller, cheaper, faster, more expensive</i>.</p>`,
      en:`<h3>Your turn</h3><p>Write 3 to 5 sentences in English about the text. Answer: what is the problem with big nuclear power plants? What is an SMR? Are you in favor of nuclear energy in Brazil? Why?</p><p>Use comparatives: <i>smaller, cheaper, faster, more expensive</i>.</p>`
    },
    prompt:`I am a Brazilian learner of English at level A2 (CEFR). Below is a short text I wrote in English about small modular nuclear reactors.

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
          q:"Nuclear power plants do not produce ___ when they work.",
          o:["CO₂","electricity","heat"],
          a:0,
          why:{pt:"Não emitem CO₂ durante a operação.", en:"They do not emit CO₂ while they operate."}
        },
        {
          q:"The construction of Angra 3 started in the ___.",
          o:["1980s","2010s","2020s"],
          a:0,
          why:{pt:"Começou nos anos 1980 e ainda não terminou.", en:"It started in the 1980s and is still not finished."}
        },
        {
          q:"Factories can build the parts of SMRs ___.",
          o:["in series","only by hand","at the site"],
          a:0,
          why:{pt:"Em série, como carros.", en:"In series, like cars."}
        },
        {
          q:"NuScale's first project was canceled because ___.",
          o:["the price went up too much","the design was not approved","there was an accident"],
          a:0,
          why:{pt:"O preço subiu demais.", en:"The price went up too much."}
        },
        {
          q:"Technology companies need a lot of electricity for ___.",
          o:["data centers","cars","factories in Brazil"],
          a:0,
          why:{pt:"Centros de dados e inteligência artificial.", en:"Data centers and artificial intelligence."}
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
          q:"A place where electricity is produced is a power ___.",
          o:["plant","center","series"],
          a:0,
          why:{pt:"Power plant — usina.", en:"Power plant."}
        },
        {
          q:"Something that costs a lot of money is ___.",
          o:["expensive","cheap","small"],
          a:0,
          why:{pt:"Expensive — caro.", en:"Expensive — costing a lot."}
        },
        {
          q:"When the government says yes officially, it gives ___.",
          o:["permission","electricity","design"],
          a:0,
          why:{pt:"Permission — autorização.", en:"Permission — official approval."}
        },
        {
          q:"A building full of computers that store data is a ___.",
          o:["data center","power plant","factory"],
          a:0,
          why:{pt:"Data center — centro de dados.", en:"Data center."}
        },
        {
          q:"When two companies decide on a deal together, they sign an ___.",
          o:["agreement","accident","airplane"],
          a:0,
          why:{pt:"Agreement — acordo.", en:"Agreement — a deal."}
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
        "Big nuclear power [[1]] are expensive and take many years to [[2]].",
        "Small modular [[3]] are smaller, and factories can make their parts in [[4]].",
        "In 2023, NuScale's first project was [[5]]. In 2025, Canada gave [[6]] to build a small reactor."
      ],
      bank:["plants","build","reactors","series","canceled","permission","cars","sell","money"],
      answers:{
        "1":["plants"],
        "2":["build"],
        "3":["reactors"],
        "4":["series"],
        "5":["canceled"],
        "6":["permission"]
      },
      why:{
        "1":{pt:"Power plants — usinas.", en:"Power plants."},
        "2":{pt:"Build — construir.", en:"Build."},
        "3":{pt:"Small modular reactors — pequenos reatores modulares.", en:"Small modular reactors."},
        "4":{pt:"In series — em série.", en:"In series."},
        "5":{pt:"Canceled — cancelado.", en:"Canceled."},
        "6":{pt:"Give permission — autorizar.", en:"Give permission."}
      }
    },
    {
      id:"comparatives", rev:1,
      title:"Big or Small? Comparatives",
      type:"gap",
      layout:"text",
      instructions:{pt:"Escolha a forma certa do comparativo em cada lacuna.", en:"Choose the correct comparative form in each blank."},
      lines:[
        "An SMR is [[1]] than a traditional nuclear plant.",
        "Small reactors could be [[2]] to build.",
        "Big plants are [[3]] than small ones.",
        "Factory parts may be [[4]] than parts made at the site.",
        "Some people think nuclear energy is [[5]] than coal for the environment."
      ],
      opts:{
        "1":["smaller","more small","smallest"],
        "2":["faster","more fast","fastest"],
        "3":["more expensive","expensive","most expensive"],
        "4":["cheaper","more cheap","cheapest"],
        "5":["better","gooder","more good"]
      },
      answers:{
        "1":["smaller"],
        "2":["faster"],
        "3":["more expensive"],
        "4":["cheaper"],
        "5":["better"]
      },
      why:{
        "1":{pt:"Adjetivo curto: -ER — smaller.", en:"Short adjective: -ER — smaller."},
        "2":{pt:"Adjetivo curto: -ER — faster.", en:"Short adjective: -ER — faster."},
        "3":{pt:"Adjetivo longo: more + adjetivo.", en:"Long adjective: more + adjective."},
        "4":{pt:"Adjetivo curto: -ER — cheaper.", en:"Short adjective: -ER — cheaper."},
        "5":{pt:"Comparativo irregular de good — better.", en:"Irregular comparative of good — better."}
      }
    }
  ]
});
