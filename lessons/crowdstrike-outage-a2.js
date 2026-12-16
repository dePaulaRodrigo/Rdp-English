// Gerado por tools/build-readings.mjs a partir de tools/readings/crowdstrike-outage.mjs. Não edite aqui: edite a fonte.
addLesson({
  id:"crowdstrike-outage-a2",
  title:"The Update That Stopped the World",
  kind:"reading",
  set:"crowdstrike-outage",
  setTitle:"The Update That Stopped the World",
  setSub:{pt:"A pane da CrowdStrike, 19 de julho de 2024", en:"The CrowdStrike outage, 19 July 2024"},
  setSum:{
    pt:"Em 19 de julho de 2024, uma atualização com defeito do software de segurança Falcon, da CrowdStrike, derrubou cerca de 8,5 milhões de computadores Windows em todo o mundo. Aeroportos, hospitais e bancos pararam. O texto explica o erro técnico, por que a recuperação foi tão lenta e o que o caso ensina sobre testes, implantação gradual e dependência de poucos fornecedores.",
    en:"On 19 July 2024, a faulty update to CrowdStrike's Falcon security software crashed about 8.5 million Windows computers around the world. Airports, hospitals and banks came to a halt. The text explains the technical error, why recovery was so slow and what the case teaches about testing, staged rollouts and dependence on a few vendors."
  },
  year:2024,
  area:"ti",
  icon:"🟦",
  color:"#e3edf9",
  level:"A2",
  part:1,
  order:161,
  tags:[
    "IT",
    "TI",
    "outage",
    "pane",
    "CrowdStrike",
    "Windows",
    "software update",
    "atualização",
    "kernel",
    "cybersecurity",
    "segurança da informação",
    "incident response",
    "blue screen"
  ],
  explanation:`
    <h2>A bad Friday for computers</h2>
    <p>On Friday, 19 July 2024, millions of people turned on their computers at work and saw a blue screen with an error message. The computers restarted, but the same blue screen came back again and again.</p>
    <p>Very quickly, the problem was everywhere. Airlines canceled thousands of flights. Some hospitals could not open their patients' records. Banks, supermarkets and TV channels had problems too.</p>
    <p>The cause was not a cyberattack. It was an update. CrowdStrike, an American cybersecurity company, sends small updates to its security program, called Falcon, many times a day. That morning, one update had an error. Every Windows computer that received it crashed. Mac and Linux computers did not have the problem.</p>
    <p>CrowdStrike removed the bad update after about 80 minutes, but the computers that had crashed could not fix themselves. In many companies, IT workers had to go to each computer and repair it by hand. According to Microsoft, about 8.5 million computers had the problem. It was one of the biggest IT failures in history.</p>`,
  credit:{
    pt:"Texto escrito pelo Claude (IA) para o Four Words, a partir das fontes abaixo.",
    en:"Text written by Claude (AI) for Four Words, based on the sources below."
  },
  sources:[
    {
      title:"CrowdStrike — Remediation and Guidance Hub: Channel File 291 Incident",
      url:"https://www.crowdstrike.com/blog/statement-on-falcon-content-update-for-windows-hosts/"
    },
    {
      title:"CrowdStrike — External Technical Root Cause Analysis, Channel File 291 (PDF)",
      url:"https://www.crowdstrike.com/wp-content/uploads/2024/08/Channel-File-291-Incident-Root-Cause-Analysis-08.06.2024.pdf"
    },
    {
      title:"Microsoft — Helping our customers through the CrowdStrike outage",
      url:"https://blogs.microsoft.com/blog/2024/07/20/helping-our-customers-through-the-crowdstrike-outage/"
    },
    {
      title:"TechTarget — CrowdStrike details errors that led to mass IT outage",
      url:"https://www.techtarget.com/searchSecurity/news/366602392/CrowdStrike-details-errors-that-led-to-mass-IT-outage"
    }
  ],
  vocab:`
    <h3>Glossary</h3>
    <table>
      <tr><th>English</th><th>Português</th></tr>
      <tr><td>to turn on</td><td>ligar</td></tr>
      <tr><td>error message</td><td>mensagem de erro</td></tr>
      <tr><td>to restart</td><td>reiniciar</td></tr>
      <tr><td>airline</td><td>companhia aérea</td></tr>
      <tr><td>to cancel a flight</td><td>cancelar um voo</td></tr>
      <tr><td>records</td><td>registros, prontuários</td></tr>
      <tr><td>cyberattack</td><td>ataque cibernético</td></tr>
      <tr><td>update</td><td>atualização</td></tr>
      <tr><td>cybersecurity company</td><td>empresa de segurança cibernética</td></tr>
      <tr><td>to crash</td><td>travar, parar de funcionar</td></tr>
      <tr><td>to fix</td><td>consertar</td></tr>
      <tr><td>by hand</td><td>manualmente</td></tr>
      <tr><td>IT failure</td><td>pane de TI</td></tr>
    </table>`,
  writing:{
    task:{
      pt:`<h3>Sua vez</h3><p>Escreva de 3 a 5 frases em inglês sobre o texto. Responda: o que aconteceu em 19 de julho de 2024? Qual foi a causa? Por que o conserto demorou?</p><p>Use o passado: <i>saw, crashed, removed, had to</i>.</p>`,
      en:`<h3>Your turn</h3><p>Write 3 to 5 sentences in English about the text. Answer: what happened on 19 July 2024? What was the cause? Why did the repair take a long time?</p><p>Use the past: <i>saw, crashed, removed, had to</i>.</p>`
    },
    prompt:`I am a Brazilian learner of English at level A2 (CEFR). Below is a short text I wrote in English about the CrowdStrike outage of July 2024.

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
          q:"The computers showed a ___ screen.",
          o:["blue","black","white"],
          a:0,
          why:{pt:"A famosa tela azul.", en:"The famous blue screen."}
        },
        {
          q:"Airlines canceled thousands of ___.",
          o:["flights","tickets","computers"],
          a:0,
          why:{pt:"As companhias aéreas cancelaram voos.", en:"Airlines canceled flights."}
        },
        {
          q:"The cause of the problem was ___.",
          o:["an update","a cyberattack","a storm"],
          a:0,
          why:{pt:"Não foi ataque: foi uma atualização com erro.", en:"It was not an attack: it was a faulty update."}
        },
        {
          q:"The problem affected ___ computers.",
          o:["Windows","Mac","Linux"],
          a:0,
          why:{pt:"Mac e Linux não tiveram o problema.", en:"Mac and Linux did not have the problem."}
        },
        {
          q:"Many computers had to be repaired ___.",
          o:["by hand","automatically","by Microsoft"],
          a:0,
          why:{pt:"Os técnicos consertaram um por um.", en:"IT workers repaired them one by one."}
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
          q:"When a computer suddenly stops working, it ___.",
          o:["crashes","updates","restarts"],
          a:0,
          why:{pt:"Crash — travar.", en:"Crash — stop working suddenly."}
        },
        {
          q:"A new version of a program that you receive is an ___.",
          o:["update","error","record"],
          a:0,
          why:{pt:"Update — atualização.", en:"Update — a new version."}
        },
        {
          q:"An attack on computers by criminals is a ___.",
          o:["cyberattack","failure","message"],
          a:0,
          why:{pt:"Cyberattack — ataque cibernético.", en:"Cyberattack — an attack on computer systems."}
        },
        {
          q:"To repair something is to ___ it.",
          o:["fix","cancel","crash"],
          a:0,
          why:{pt:"Fix — consertar.", en:"Fix — repair."}
        },
        {
          q:"A company that has planes and sells flights is an ___.",
          o:["airline","airport","agency"],
          a:0,
          why:{pt:"Airline — companhia aérea.", en:"Airline — a company that operates flights."}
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
        "On 19 July 2024, millions of Windows computers showed a blue [[1]] and restarted again and again.",
        "The cause was a bad [[2]] from CrowdStrike, a [[3]] company.",
        "Airlines [[4]] flights, and hospitals had problems with their records. CrowdStrike removed the update, but IT workers had to [[5]] many computers by [[6]]."
      ],
      bank:["screen","update","cybersecurity","canceled","fix","hand","virus","bought","phone"],
      answers:{
        "1":["screen"],
        "2":["update"],
        "3":["cybersecurity"],
        "4":["canceled"],
        "5":["fix"],
        "6":["hand"]
      },
      why:{
        "1":{pt:"Blue screen — tela azul.", en:"Blue screen."},
        "2":{pt:"A causa foi uma atualização (update).", en:"The cause was an update."},
        "3":{pt:"Cybersecurity company — empresa de segurança cibernética.", en:"Cybersecurity company."},
        "4":{pt:"Cancel, canceled — cancelar (grafia americana com um L).", en:"Cancel, canceled — American spelling with one L."},
        "5":{pt:"Fix — consertar.", en:"Fix — repair."},
        "6":{pt:"By hand — manualmente.", en:"By hand — manually."}
      }
    },
    {
      id:"past-continuous",
      title:"What Was Happening?",
      type:"gap",
      layout:"text",
      instructions:{
        pt:"Escolha a forma certa em cada lacuna: passado contínuo (was/were + -ing) para a ação em andamento, passado simples para a ação que interrompe.",
        en:"Choose the correct form in each blank: past continuous (was/were + -ing) for the action in progress, past simple for the action that interrupts."
      },
      lines:[
        "Maria [[1]] an email when her screen turned blue.",
        "The passengers were waiting at the airport when the airline [[2]] their flight.",
        "The doctors [[3]] for a patient's records when the system crashed.",
        "We [[4]] a meeting when all the computers restarted.",
        "While IT workers were fixing the computers, CrowdStrike [[5]] an apology."
      ],
      opts:{
        "1":["was writing","were writing","wrote"],
        "2":["canceled","was canceling","cancels"],
        "3":["were looking","was looking","looked"],
        "4":["were having","was having","have"],
        "5":["published","was publish","publishing"]
      },
      answers:{
        "1":["was writing"],
        "2":["canceled"],
        "3":["were looking"],
        "4":["were having"],
        "5":["published"]
      },
      why:{
        "1":{pt:"Ação em andamento, sujeito singular — was writing.", en:"Action in progress, singular subject — was writing."},
        "2":{pt:"A ação que interrompe vai no passado simples — canceled.", en:"The interrupting action is in the past simple — canceled."},
        "3":{pt:"Sujeito plural — were looking.", en:"Plural subject — were looking."},
        "4":{pt:"We — were having.", en:"We — were having."},
        "5":{pt:"Ação completa no passado simples — published.", en:"A complete action in the past simple — published."}
      }
    }
  ]
});
