// Gerado por tools/build-readings.mjs a partir de tools/readings/log4shell.mjs. Não edite aqui: edite a fonte.
addLesson({
  id:"log4shell-a2",
  title:"The Bug in Everything",
  kind:"reading",
  set:"log4shell",
  setTitle:"The Bug in Everything",
  setSub:{pt:"Log4Shell, a falha na biblioteca Log4j (dezembro de 2021)", en:"Log4Shell, the flaw in the Log4j library (December 2021)"},
  setSum:{
    pt:"Em dezembro de 2021, o mundo descobriu uma falha grave no Log4j, uma pequena biblioteca gratuita de registro de eventos usada em milhões de sistemas Java, de servidores de Minecraft a serviços de nuvem. A vulnerabilidade recebeu nota máxima de gravidade e obrigou empresas do mundo todo a correr para atualizar seus sistemas. O texto explica o que aconteceu e o que o caso revelou sobre o software livre mantido por voluntários.",
    en:"In December 2021, the world discovered a serious flaw in Log4j, a small, free logging library used in millions of Java systems, from Minecraft servers to cloud services. The vulnerability received the maximum severity score and forced companies all over the world to rush to update their systems. The text explains what happened and what the case revealed about open-source software maintained by volunteers."
  },
  year:2021,
  area:"ti",
  icon:"🪵",
  color:"#e3edf9",
  level:"A2",
  part:1,
  order:721,
  tags:[
    "IT",
    "TI",
    "Log4j",
    "Log4Shell",
    "vulnerability",
    "vulnerabilidade",
    "cybersecurity",
    "segurança da informação",
    "open source",
    "software livre",
    "Java",
    "Apache",
    "patch",
    "supply chain"
  ],
  explanation:`
    <h2>A small piece of software, a big problem</h2>
    <p>Many computer programs keep a "log," a kind of diary. Every time something happens — a user logs in, an error appears — the program writes a line in the log. Programmers often do not write this part themselves. They use a ready-made tool. One very popular tool for programs in Java is called Log4j. It is free, and volunteers maintain it in their free time.</p>
    <p>In November 2021, a security expert in China found a serious problem in Log4j. If an attacker sent a special piece of text to a program, and the program wrote it in its log, Log4j could connect to the attacker's computer and run the attacker's code. In other words, a criminal could take control of the system.</p>
    <p>The problem was made public on 9 December 2021 and got the name "Log4Shell." It was very dangerous because Log4j was everywhere: in games like Minecraft, in company websites, in cloud services and in many products that people did not even know used it. Experts gave it the highest danger score: 10 out of 10.</p>
    <p>IT teams around the world worked day and night, during the Christmas holidays, to find Log4j in their systems and install a new, safe version.</p>`,
  credit:{
    pt:"Texto escrito pelo Claude (IA) para o Four Words, a partir das fontes abaixo.",
    en:"Text written by Claude (AI) for Four Words, based on the sources below."
  },
  sources:[
    {title:"NIST National Vulnerability Database — CVE-2021-44228", url:"https://nvd.nist.gov/vuln/detail/CVE-2021-44228"},
    {title:"Apache Logging Services — Log4j Security Vulnerabilities", url:"https://logging.apache.org/log4j/2.x/security.html"},
    {title:"CISA — Apache Log4j Vulnerability Guidance", url:"https://www.cisa.gov/news-events/news/apache-log4j-vulnerability-guidance"},
    {
      title:"Cyber Safety Review Board — Review of the December 2021 Log4j Event (2022)",
      url:"https://www.cisa.gov/sites/default/files/publications/CSRB-Report-on-Log4-July-11-2022_508.pdf"
    }
  ],
  vocab:`
    <h3>Glossary</h3>
    <table>
      <tr><th>English</th><th>Português</th></tr>
      <tr><td>log</td><td>registro (de eventos)</td></tr>
      <tr><td>diary</td><td>diário</td></tr>
      <tr><td>to log in</td><td>entrar, fazer login</td></tr>
      <tr><td>ready-made</td><td>pronto</td></tr>
      <tr><td>volunteer</td><td>voluntário</td></tr>
      <tr><td>to maintain</td><td>manter (software)</td></tr>
      <tr><td>security expert</td><td>especialista em segurança</td></tr>
      <tr><td>serious</td><td>grave, sério</td></tr>
      <tr><td>attacker</td><td>atacante, invasor</td></tr>
      <tr><td>to run code</td><td>executar código</td></tr>
      <tr><td>criminal</td><td>criminoso</td></tr>
      <tr><td>to take control</td><td>assumir o controle</td></tr>
      <tr><td>to make public</td><td>tornar público</td></tr>
      <tr><td>dangerous</td><td>perigoso</td></tr>
      <tr><td>score</td><td>nota, pontuação</td></tr>
      <tr><td>to install</td><td>instalar</td></tr>
    </table>`,
  writing:{
    task:{
      pt:`<h3>Sua vez</h3><p>Escreva de 3 a 5 frases em inglês sobre o texto. Responda: o que é o Log4j? Qual era o problema? Por que ele foi tão grave?</p><p>Use o passado e <i>because</i>: <i>It was dangerous because…</i></p>`,
      en:`<h3>Your turn</h3><p>Write 3 to 5 sentences in English about the text. Answer: what is Log4j? What was the problem? Why was it so serious?</p><p>Use the past and <i>because</i>: <i>It was dangerous because…</i></p>`
    },
    prompt:`I am a Brazilian learner of English at level A2 (CEFR). Below is a short text I wrote in English about the Log4Shell vulnerability.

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
          q:"A log is like a ___ for a program.",
          o:["diary","password","game"],
          a:0,
          why:{pt:"Como um diário.", en:"Like a diary."}
        },
        {
          q:"Log4j is maintained by ___.",
          o:["volunteers","the government","Minecraft"],
          a:0,
          why:{pt:"Por voluntários.", en:"By volunteers."}
        },
        {
          q:"With the problem, an attacker could ___.",
          o:["take control of the system","only read the log","turn off the internet"],
          a:0,
          why:{pt:"Assumir o controle do sistema.", en:"Take control of the system."}
        },
        {
          q:"The problem was made public in ___.",
          o:["December 2021","November 2022","January 2020"],
          a:0,
          why:{pt:"Em 9 de dezembro de 2021.", en:"On 9 December 2021."}
        },
        {
          q:"Experts gave Log4Shell a danger score of ___.",
          o:["10 out of 10","5 out of 10","1 out of 10"],
          a:0,
          why:{pt:"Nota máxima: 10.", en:"The maximum: 10."}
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
          q:"A person who works without payment is a ___.",
          o:["volunteer","criminal","expert"],
          a:0,
          why:{pt:"Volunteer — voluntário.", en:"Volunteer."}
        },
        {
          q:"Someone who tries to break into a computer system is an ___.",
          o:["attacker","user","programmer"],
          a:0,
          why:{pt:"Attacker — invasor.", en:"Attacker."}
        },
        {
          q:"Something that can cause harm is ___.",
          o:["dangerous","ready-made","free"],
          a:0,
          why:{pt:"Dangerous — perigoso.", en:"Dangerous."}
        },
        {
          q:"To put a new program on your computer is to ___ it.",
          o:["install","log","maintain"],
          a:0,
          why:{pt:"Install — instalar.", en:"Install."}
        },
        {
          q:"To enter a system with your name and password is to log ___.",
          o:["in","on","at"],
          a:0,
          why:{pt:"Log in — fazer login.", en:"Log in."}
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
        "Many programs keep a [[1]] of everything that happens.",
        "Log4j is a free tool that [[2]] maintain in their free time.",
        "In 2021, an expert found a [[3]] problem in it.",
        "An [[4]] could take [[5]] of a system with a special piece of text.",
        "IT teams worked day and night to [[6]] a safe version."
      ],
      bank:["log","volunteers","serious","attacker","control","install","small","doctors","delete"],
      answers:{
        "1":["log"],
        "2":["volunteers"],
        "3":["serious"],
        "4":["attacker"],
        "5":["control"],
        "6":["install"]
      },
      why:{
        "1":{pt:"Keep a log — manter um registro.", en:"Keep a log."},
        "2":{pt:"Volunteers — voluntários.", en:"Volunteers."},
        "3":{pt:"Serious problem — problema grave.", en:"Serious problem."},
        "4":{pt:"Attacker — invasor.", en:"Attacker."},
        "5":{pt:"Take control — assumir o controle.", en:"Take control."},
        "6":{pt:"Install — instalar.", en:"Install."}
      }
    },
    {
      id:"first-conditional",
      title:"If… Then…",
      type:"gap",
      layout:"text",
      instructions:{
        pt:"Escolha a forma certa para completar as frases condicionais (if + presente, will + verbo).",
        en:"Choose the correct form to complete the conditional sentences (if + present, will + verb)."
      },
      lines:[
        "If a program [[1]] an old version of Log4j, it is in danger.",
        "If an attacker sends the special text, Log4j [[2]] to the attacker's computer.",
        "If you [[3]] the new version, the problem disappears.",
        "If companies don't update, criminals [[4]] their systems.",
        "If we [[5]] volunteers, open-source tools will be safer."
      ],
      opts:{
        "1":["uses","will use","used"],
        "2":["will connect","connects to will","connected"],
        "3":["install","will install","installing"],
        "4":["will attack","attack will","attacked"],
        "5":["support","will support","supported"]
      },
      answers:{
        "1":["uses"],
        "2":["will connect"],
        "3":["install"],
        "4":["will attack"],
        "5":["support"]
      },
      why:{
        "1":{pt:"Depois de if, presente simples — uses.", en:"After if, present simple — uses."},
        "2":{pt:"Resultado — will + verbo.", en:"Result — will + verb."},
        "3":{pt:"Depois de if, presente — install.", en:"After if, present — install."},
        "4":{pt:"Resultado — will attack.", en:"Result — will attack."},
        "5":{pt:"Depois de if, presente — support.", en:"After if, present — support."}
      }
    }
  ]
});
