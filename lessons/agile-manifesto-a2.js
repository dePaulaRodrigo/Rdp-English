// Gerado por tools/build-readings.mjs a partir de tools/readings/agile-manifesto.mjs. Não edite aqui: edite a fonte.
addLesson({
  id:"agile-manifesto-a2",
  title:"Seventeen People at a Ski Resort",
  kind:"reading",
  set:"agile-manifesto",
  setTitle:"Seventeen People at a Ski Resort",
  setSub:{pt:"O Manifesto Ágil (2001) e a gestão de projetos", en:"The Agile Manifesto (2001) and project management"},
  setSum:{
    pt:"Em fevereiro de 2001, dezessete desenvolvedores de software se reuniram numa estação de esqui em Utah e escreveram um texto curto com quatro valores. O Manifesto Ágil desafiou o planejamento rígido em cascata e mudou a forma como empresas do mundo todo gerenciam projetos — dentro e fora da tecnologia. O texto explica os valores, as práticas que vieram depois e as críticas ao \"agile\" de fachada.",
    en:"In February 2001, seventeen software developers met at a ski resort in Utah and wrote a short text with four values. The Agile Manifesto challenged rigid waterfall planning and changed how companies around the world manage projects — inside and outside technology. The text explains the values, the practices that followed and the criticisms of \"agile\" in name only."
  },
  year:2001,
  area:"vida-corporativa",
  icon:"🗂️",
  color:"#efeae6",
  level:"A2",
  part:1,
  order:331,
  tags:[
    "corporate life",
    "vida corporativa",
    "project management",
    "gestão de projetos",
    "agile",
    "ágil",
    "Scrum",
    "waterfall",
    "cascata",
    "Agile Manifesto",
    "sprint",
    "stakeholders",
    "analyst"
  ],
  explanation:`
    <h2>A short text that changed project management</h2>
    <p>In the 1990s, many software projects were planned like buildings. First, the team wrote all the requirements. Then they designed the whole system, built it, tested it and finally gave it to the customer. This is called the "waterfall" model. The problem was that the process could take years. When the software was ready, the customer's needs had often changed.</p>
    <p>In February 2001, seventeen software developers met at a ski resort in Utah, in the United States. They had different methods, but they agreed on some important ideas. They wrote a very short text called the "Manifesto for Agile Software Development". It has four values. For example, it says that people and conversations are more important than processes and tools, and that responding to change is more important than following a plan.</p>
    <p>Agile teams work in short cycles of one to four weeks. In each cycle, they deliver a small part of the product, show it to the customer and listen to feedback. Then they decide what to do next.</p>
    <p>Today, agile methods like Scrum are used in banks, marketing teams, hospitals and government. But some people say that many companies only use the words, not the real ideas.</p>`,
  credit:{
    pt:"Texto escrito pelo Claude (IA) para o Four Words, a partir das fontes abaixo.",
    en:"Text written by Claude (AI) for Four Words, based on the sources below."
  },
  sources:[
    {title:"Manifesto for Agile Software Development (agilemanifesto.org)", url:"https://agilemanifesto.org/"},
    {title:"Principles behind the Agile Manifesto (agilemanifesto.org)", url:"https://agilemanifesto.org/principles.html"},
    {title:"History: The Agile Manifesto (agilemanifesto.org)", url:"https://agilemanifesto.org/history.html"},
    {title:"The Scrum Guide (Schwaber & Sutherland)", url:"https://scrumguides.org/scrum-guide.html"}
  ],
  vocab:`
    <h3>Glossary</h3>
    <table>
      <tr><th>English</th><th>Português</th></tr>
      <tr><td>project</td><td>projeto</td></tr>
      <tr><td>to plan</td><td>planejar</td></tr>
      <tr><td>requirements</td><td>requisitos</td></tr>
      <tr><td>to design</td><td>projetar</td></tr>
      <tr><td>to test</td><td>testar</td></tr>
      <tr><td>waterfall model</td><td>modelo em cascata</td></tr>
      <tr><td>needs</td><td>necessidades</td></tr>
      <tr><td>developer</td><td>desenvolvedor</td></tr>
      <tr><td>ski resort</td><td>estação de esqui</td></tr>
      <tr><td>to agree</td><td>concordar</td></tr>
      <tr><td>value</td><td>valor</td></tr>
      <tr><td>cycle</td><td>ciclo</td></tr>
      <tr><td>to deliver</td><td>entregar</td></tr>
      <tr><td>feedback</td><td>retorno, opinião</td></tr>
    </table>`,
  writing:{
    task:{
      pt:`<h3>Sua vez</h3><p>Escreva de 3 a 5 frases em inglês sobre o texto. Responda: qual era o problema do modelo em cascata? O que é o Manifesto Ágil? Sua empresa (ou escola) usa métodos ágeis? Como?</p><p>Use o presente simples para explicar como funciona.</p>`,
      en:`<h3>Your turn</h3><p>Write 3 to 5 sentences in English about the text. Answer: what was the problem with the waterfall model? What is the Agile Manifesto? Does your company (or school) use agile methods? How?</p><p>Use the present simple to explain how it works.</p>`
    },
    prompt:`I am a Brazilian learner of English at level A2 (CEFR). Below is a short text I wrote in English about the Agile Manifesto and project management.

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
          q:"In the waterfall model, the team first wrote all the ___.",
          o:["requirements","tests","emails"],
          a:0,
          why:{pt:"Primeiro, todos os requisitos.", en:"First, all the requirements."}
        },
        {
          q:"The problem was that when the software was ready, ___.",
          o:["the customer's needs had often changed","it was too cheap","nobody tested it"],
          a:0,
          why:{pt:"As necessidades do cliente tinham mudado.", en:"The customer's needs had changed."}
        },
        {
          q:"The Agile Manifesto was written by ___ developers.",
          o:["seventeen","seven","seventy"],
          a:0,
          why:{pt:"Dezessete.", en:"Seventeen."}
        },
        {
          q:"The manifesto has ___ values.",
          o:["four","twelve","two"],
          a:0,
          why:{pt:"Quatro valores.", en:"Four values."}
        },
        {
          q:"Agile teams work in cycles of ___.",
          o:["one to four weeks","one to four years","one day"],
          a:0,
          why:{pt:"De uma a quatro semanas.", en:"One to four weeks."}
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
          q:"A person who writes software is a ___.",
          o:["developer","customer","manager"],
          a:0,
          why:{pt:"Developer — desenvolvedor.", en:"Developer."}
        },
        {
          q:"To give a product to a customer is to ___ it.",
          o:["deliver","design","agree"],
          a:0,
          why:{pt:"Deliver — entregar.", en:"Deliver."}
        },
        {
          q:"What the customer says about your work is ___.",
          o:["feedback","a requirement","a cycle"],
          a:0,
          why:{pt:"Feedback — retorno.", en:"Feedback."}
        },
        {
          q:"To have the same opinion is to ___.",
          o:["agree","test","plan"],
          a:0,
          why:{pt:"Agree — concordar.", en:"Agree."}
        },
        {
          q:"A period of work that repeats is a ___.",
          o:["cycle","value","resort"],
          a:0,
          why:{pt:"Cycle — ciclo.", en:"Cycle."}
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
        "In the [[1]] model, teams planned everything at the start, and projects took years.",
        "In 2001, seventeen [[2]] wrote the Agile Manifesto. It says that responding to [[3]] is more important than following a [[4]].",
        "Agile teams work in short [[5]] and listen to customer [[6]]."
      ],
      bank:["waterfall","developers","change","plan","cycles","feedback","river","doctors","prices"],
      answers:{
        "1":["waterfall"],
        "2":["developers"],
        "3":["change"],
        "4":["plan"],
        "5":["cycles"],
        "6":["feedback"]
      },
      why:{
        "1":{pt:"Waterfall — cascata.", en:"Waterfall."},
        "2":{pt:"Developers — desenvolvedores.", en:"Developers."},
        "3":{pt:"Responding to change — responder a mudanças.", en:"Responding to change."},
        "4":{pt:"Following a plan — seguir um plano.", en:"Following a plan."},
        "5":{pt:"Short cycles — ciclos curtos.", en:"Short cycles."},
        "6":{pt:"Customer feedback — retorno do cliente.", en:"Customer feedback."}
      }
    },
    {
      id:"more-than", rev:1,
      title:"Comparing Values",
      type:"gap",
      layout:"text",
      instructions:{
        pt:"Escolha a forma certa. Para comparar a importância de duas coisas: more important than / less important than.",
        en:"Choose the correct form. To compare the importance of two things: more important than / less important than."
      },
      lines:[
        "For agile teams, people are [[1]] than tools.",
        "Working software is more important [[2]] long documents.",
        "In the waterfall model, the plan was [[3]] important thing.",
        "Short cycles are [[4]] than long projects.",
        "For agile teams, contracts are [[5]] important than collaboration."
      ],
      opts:{
        "1":["more important","important","most important"],
        "2":["than","that","then"],
        "3":["the most","the more","most"],
        "4":["better","gooder","more good"],
        "5":["less","least","fewer"]
      },
      answers:{
        "1":["more important"],
        "2":["than"],
        "3":["the most"],
        "4":["better"],
        "5":["less"]
      },
      why:{
        "1":{pt:"Adjetivo longo: more important.", en:"Long adjective: more important."},
        "2":{pt:"Comparativo + than.", en:"Comparative + than."},
        "3":{pt:"Superlativo: the most important.", en:"Superlative: the most important."},
        "4":{pt:"Comparativo de good — better.", en:"Comparative of good — better."},
        "5":{pt:"Less important than — menos importante que.", en:"Less important than."}
      }
    }
  ]
});
