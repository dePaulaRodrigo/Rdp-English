// Gerado por tools/build-readings.mjs a partir de tools/readings/industrial-robots.mjs. Não edite aqui: edite a fonte.
addLesson({
  id:"industrial-robots-a2",
  title:"Five Million Robots",
  kind:"reading",
  set:"industrial-robots",
  setTitle:"Five Million Robots",
  setSub:{pt:"Do Unimate (1961) aos robôs colaborativos e humanoides", en:"From Unimate (1961) to collaborative and humanoid robots"},
  setSum:{
    pt:"Em 1961, um braço mecânico chamado Unimate começou a trabalhar numa fábrica da General Motors. Hoje, segundo a Federação Internacional de Robótica, cinco milhões de robôs industriais operam no mundo, mais da metade deles instalados recentemente na China. O texto conta essa história, explica o que mudou com os robôs colaborativos e discute o que a automação significa para o trabalho.",
    en:"In 1961, a mechanical arm called Unimate started work at a General Motors factory. Today, according to the International Federation of Robotics, five million industrial robots are in operation worldwide, with China installing more than half of the new ones. The text tells this story, explains what changed with collaborative robots and discusses what automation means for work."
  },
  year:1961,
  area:"tecnologia",
  icon:"🦾",
  color:"#e6eef5",
  level:"A2",
  part:1,
  order:211,
  tags:[
    "technology",
    "tecnologia",
    "robotics",
    "robótica",
    "industrial robots",
    "robôs industriais",
    "automation",
    "automação",
    "Unimate",
    "cobot",
    "humanoid",
    "humanoide",
    "IFR",
    "manufacturing",
    "indústria"
  ],
  explanation:`
    <h2>The robot arm that started it all</h2>
    <p>The word "robot" comes from a play written in 1920 by the Czech writer Karel Čapek. In the play, robots are artificial workers. Forty years later, real robot workers arrived.</p>
    <p>In 1961, a General Motors car factory in the United States started to use a machine called Unimate. It was a big mechanical arm. It picked up hot metal parts and put them in the right place. This job was dangerous for people, but the robot did not get tired or hurt. Two Americans, George Devol and Joseph Engelberger, created Unimate.</p>
    <p>Today, robots are everywhere in industry. They weld and paint cars, pack food and build phones. According to the International Federation of Robotics, about five million industrial robots were working in factories around the world in 2025. China is the biggest market: more than half of the new robots go there.</p>
    <p>Many people worry that robots will take their jobs. Others say robots do the boring and dangerous work, and people can do more interesting jobs. Today, engineers are also building humanoid robots, with two arms and two legs. Will they work next to us one day?</p>`,
  credit:{
    pt:"Texto escrito pelo Claude (IA) para o Four Words, a partir das fontes abaixo.",
    en:"Text written by Claude (AI) for Four Words, based on the sources below."
  },
  sources:[
    {
      title:"International Federation of Robotics — Five million robots now operate in factories globally",
      url:"https://ifr.org/news/five-million-robots-now-operate-in-factories-globally/"
    },
    {
      title:"International Federation of Robotics — World Robotics 2025: global robot demand in factories doubles over 10 years",
      url:"https://ifr.org/ifr-press-releases/news/global-robot-demand-in-factories-doubles-over-10-years"
    },
    {title:"IEEE Spectrum — Unimate, the first industrial robot (Robots guide)", url:"https://robotsguide.com/robots/unimate"}
  ],
  vocab:`
    <h3>Glossary</h3>
    <table>
      <tr><th>English</th><th>Português</th></tr>
      <tr><td>play</td><td>peça de teatro</td></tr>
      <tr><td>artificial</td><td>artificial</td></tr>
      <tr><td>worker</td><td>trabalhador</td></tr>
      <tr><td>factory</td><td>fábrica</td></tr>
      <tr><td>machine</td><td>máquina</td></tr>
      <tr><td>mechanical arm</td><td>braço mecânico</td></tr>
      <tr><td>to pick up</td><td>pegar</td></tr>
      <tr><td>metal part</td><td>peça de metal</td></tr>
      <tr><td>dangerous</td><td>perigoso</td></tr>
      <tr><td>to get hurt</td><td>machucar-se</td></tr>
      <tr><td>to weld</td><td>soldar</td></tr>
      <tr><td>to pack</td><td>embalar</td></tr>
      <tr><td>market</td><td>mercado</td></tr>
      <tr><td>humanoid</td><td>humanoide</td></tr>
    </table>`,
  writing:{
    task:{
      pt:`<h3>Sua vez</h3><p>Escreva de 3 a 5 frases em inglês sobre o texto. Responda: o que fazia o Unimate? O que os robôs fazem hoje? Você tem medo de que os robôs tirem empregos? Por quê?</p><p>Use o passado para a história e o presente para hoje.</p>`,
      en:`<h3>Your turn</h3><p>Write 3 to 5 sentences in English about the text. Answer: what did Unimate do? What do robots do today? Are you afraid that robots will take jobs? Why?</p><p>Use the past for the story and the present for today.</p>`
    },
    prompt:`I am a Brazilian learner of English at level A2 (CEFR). Below is a short text I wrote in English about industrial robots and automation.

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
          q:"The word \"robot\" comes from a ___.",
          o:["play","film","factory"],
          a:0,
          why:{pt:"Uma peça de teatro de 1920.", en:"A play from 1920."}
        },
        {
          q:"Unimate started to work in ___.",
          o:["1961","1920","2025"],
          a:0,
          why:{pt:"Em 1961, na General Motors.", en:"In 1961, at General Motors."}
        },
        {
          q:"Unimate picked up hot ___ parts.",
          o:["metal","plastic","glass"],
          a:0,
          why:{pt:"Peças de metal quentes.", en:"Hot metal parts."}
        },
        {
          q:"About ___ industrial robots were working in 2025.",
          o:["five million","five thousand","fifty million"],
          a:0,
          why:{pt:"Cerca de cinco milhões.", en:"About five million."}
        },
        {
          q:"More than half of the new robots go to ___.",
          o:["China","the United States","Brazil"],
          a:0,
          why:{pt:"A China é o maior mercado.", en:"China is the biggest market."}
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
          q:"A building where products are made is a ___.",
          o:["factory","market","play"],
          a:0,
          why:{pt:"Factory — fábrica.", en:"Factory."}
        },
        {
          q:"Something that can hurt you is ___.",
          o:["dangerous","artificial","boring"],
          a:0,
          why:{pt:"Dangerous — perigoso.", en:"Dangerous."}
        },
        {
          q:"To join pieces of metal with heat is to ___.",
          o:["weld","pack","paint"],
          a:0,
          why:{pt:"Weld — soldar.", en:"Weld — join metal with heat."}
        },
        {
          q:"To take something in your hand is to ___ it.",
          o:["pick up","put down","build"],
          a:0,
          why:{pt:"Pick up — pegar.", en:"Pick up."}
        },
        {
          q:"A robot with a body like a person is ___.",
          o:["humanoid","mechanical","industrial"],
          a:0,
          why:{pt:"Humanoid — humanoide.", en:"Humanoid — shaped like a human."}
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
        "The first industrial robot, Unimate, started to work in a car [[1]] in 1961. It was a big mechanical [[2]].",
        "It did a [[3]] job: it picked up hot metal parts. Today, robots weld, paint and [[4]] products.",
        "There are about five million robots in [[5]] around the world, and China is the biggest [[6]]."
      ],
      bank:["factory","arm","dangerous","pack","factories","market","leg","easy","eat"],
      answers:{
        "1":["factory"],
        "2":["arm"],
        "3":["dangerous"],
        "4":["pack"],
        "5":["factories"],
        "6":["market"]
      },
      why:{
        "1":{pt:"Car factory — fábrica de carros.", en:"Car factory."},
        "2":{pt:"Mechanical arm — braço mecânico.", en:"Mechanical arm."},
        "3":{pt:"Era um trabalho perigoso.", en:"It was a dangerous job."},
        "4":{pt:"Pack — embalar.", en:"Pack — put in boxes."},
        "5":{pt:"Plural de factory — factories.", en:"Plural of factory — factories."},
        "6":{pt:"Market — mercado.", en:"Market."}
      }
    },
    {
      id:"can-could", rev:1,
      title:"Abilities: can and could",
      type:"gap",
      layout:"text",
      instructions:{
        pt:"Escolha a forma certa: can para habilidade no presente, could para habilidade no passado.",
        en:"Choose the correct form: can for ability in the present, could for ability in the past."
      },
      lines:[
        "Unimate [[1]] pick up hot metal parts in 1961.",
        "Early robots [[2]] see or hear.",
        "Today, many robots [[3]] work safely next to people.",
        "Some humanoid robots [[4]] walk and climb stairs now.",
        "Fifty years ago, robots [[5]] learn new tasks by themselves."
      ],
      opts:{
        "1":["could","can","could to"],
        "2":["couldn't","can't","didn't could"],
        "3":["can","could","cans"],
        "4":["can","could","can to"],
        "5":["couldn't","can't","not could"]
      },
      answers:{
        "1":["could"],
        "2":["couldn't"],
        "3":["can"],
        "4":["can"],
        "5":["couldn't"]
      },
      why:{
        "1":{pt:"Passado (1961) — could.", en:"Past (1961) — could."},
        "2":{pt:"Negativa no passado — couldn't.", en:"Negative in the past — couldn't."},
        "3":{pt:"Presente (today) — can.", en:"Present (today) — can."},
        "4":{pt:"Presente (now) — can, sem to.", en:"Present (now) — can, without to."},
        "5":{pt:"Passado negativo — couldn't.", en:"Past negative — couldn't."}
      }
    }
  ]
});
