// Gerado por tools/build-readings.mjs a partir de tools/readings/log4shell.mjs. Não edite aqui: edite a fonte.
addLesson({
  id:"log4shell-c1",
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
  level:"C1",
  part:1,
  order:724,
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
    <h2>Log4Shell and the economics of invisible infrastructure</h2>
    <p>Security incidents are usually narrated as stories of attackers and defenders. Log4Shell is better understood as a story about dependency. The vulnerability disclosed on 9 December 2021 in Apache Log4j 2 — a ubiquitous Java logging library — was technically serious, earning the maximum CVSS score of 10.0, but its lasting significance lies in what the response revealed about how modern software is assembled, maintained and paid for.</p>
    <p>The flaw arose from functionality that had been added deliberately years earlier. Log4j's message lookups evaluated expressions embedded in logged data, and one lookup type could retrieve objects through network directory services. Because logging untrusted input is a near-universal practice, any channel through which an attacker could inject text — a username field, an HTTP header, a chat message — potentially became a path to remote code execution, without authentication and often several systems removed from the point of entry. The design was not careless in isolation; it reflected an era in which flexibility was prized and the threat model for a logging utility seemed modest. In aggregate, across millions of deployments, it amounted to a vast and invisible attack surface.</p>
    <p>Patching the library was the easy part. Apache's maintainers, a small group working largely without pay, issued successive releases within weeks as related weaknesses emerged. The protracted phase was discovery. Log4j typically entered products as a transitive dependency, nested inside frameworks and vendor appliances, and most organizations lacked any systematic record of their software components. Many therefore spent weeks determining exposure, relying on scanners, vendor advisories and improvised mitigations, while threat actors probed for unpatched systems.</p>
    <p>The US Cyber Safety Review Board's 2022 assessment, which judged the vulnerability "endemic," drew two policy lessons that have since gained traction. The first concerns transparency: software bills of materials would allow organizations to answer, in hours rather than weeks, whether a given component is present. The second concerns sustainability. Open-source projects underpin commercial software worth trillions of dollars, yet many depend on the discretionary effort of a few individuals. Log4Shell did not create that asymmetry; it merely demonstrated, at considerable cost, what it can mean when an essential piece of infrastructure is everyone's dependency and no one's responsibility.</p>`,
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
      <tr><td>to narrate</td><td>narrar</td></tr>
      <tr><td>to assemble</td><td>montar</td></tr>
      <tr><td>CVSS score</td><td>nota CVSS (gravidade)</td></tr>
      <tr><td>to arise from</td><td>surgir de</td></tr>
      <tr><td>to evaluate an expression</td><td>avaliar uma expressão</td></tr>
      <tr><td>to retrieve</td><td>recuperar, obter</td></tr>
      <tr><td>near-universal</td><td>quase universal</td></tr>
      <tr><td>to inject</td><td>injetar</td></tr>
      <tr><td>HTTP header</td><td>cabeçalho HTTP</td></tr>
      <tr><td>point of entry</td><td>ponto de entrada</td></tr>
      <tr><td>in isolation</td><td>isoladamente</td></tr>
      <tr><td>to be prized</td><td>ser valorizado</td></tr>
      <tr><td>threat model</td><td>modelo de ameaça</td></tr>
      <tr><td>in aggregate</td><td>no conjunto</td></tr>
      <tr><td>attack surface</td><td>superfície de ataque</td></tr>
      <tr><td>protracted</td><td>prolongado</td></tr>
      <tr><td>nested</td><td>aninhado</td></tr>
      <tr><td>vendor appliance</td><td>equipamento de fornecedor</td></tr>
      <tr><td>advisory</td><td>boletim, alerta</td></tr>
      <tr><td>threat actor</td><td>agente de ameaça</td></tr>
      <tr><td>to gain traction</td><td>ganhar força</td></tr>
      <tr><td>to underpin</td><td>sustentar</td></tr>
      <tr><td>discretionary</td><td>voluntário, discricionário</td></tr>
      <tr><td>asymmetry</td><td>assimetria</td></tr>
    </table>`,
  writing:{
    task:{
      pt:`<h3>Sua vez</h3><p>Escreva um ensaio curto, de 250 a 300 palavras, em inglês. Pergunta: quem deveria ser responsável pela segurança de bibliotecas de código aberto usadas por empresas do mundo todo — os voluntários, as empresas que as usam ou os governos?</p><p>Apresente as posições, use o caso Log4Shell como exemplo, considere ao menos um contra-argumento e conclua com uma posição clara. Use registro formal.</p>`,
      en:`<h3>Your turn</h3><p>Write a short essay of 250 to 300 words in English. Question: who should be responsible for the security of open-source libraries used by companies worldwide — the volunteers, the companies that use them or governments?</p><p>Present the positions, use Log4Shell as an example, address at least one counterargument and end with a clear position. Use a formal register.</p>`
    },
    prompt:`I am a Brazilian IT professional learning English, at level C1 (CEFR). Below is a short essay I wrote in English on who should be responsible for the security of open-source software.

Please:
1. Correct my mistakes, but do not rewrite my text. For each mistake, show what I wrote and the correct version.
2. Explain each mistake briefly, in English.
3. Comment on register and style: point out phrases that sound unnatural, too informal or translated from Portuguese, and suggest how an incident report or security blog would phrase them.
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
          q:"The author suggests that Log4Shell is best seen as a story about ___.",
          o:["dependency","a single criminal group","a hardware failure"],
          a:0,
          why:{pt:"Uma história sobre dependência.", en:"A story about dependency."}
        },
        {
          q:"According to the text, the design of lookups was ___.",
          o:["reasonable in isolation but dangerous in aggregate","obviously careless","added by attackers"],
          a:0,
          why:{pt:"Razoável isoladamente, perigoso no conjunto.", en:"Reasonable in isolation, dangerous in aggregate."}
        },
        {
          q:"\"Several systems removed from the point of entry\" means the vulnerable logger ___.",
          o:[
            "could be far from where the text entered",
            "was removed from the system",
            "was not connected to the internet at all"
          ],
          a:0,
          why:{pt:"Podia estar longe de onde o texto entrou.", en:"It could be far from the entry point."}
        },
        {
          q:"The longest phase of the response was ___.",
          o:["finding where Log4j was used","writing the patch","reporting the flaw"],
          a:0,
          why:{pt:"Descobrir onde estava o Log4j.", en:"Discovering where Log4j was used."}
        },
        {
          q:"SBOMs are presented as a solution to the problem of ___.",
          o:["transparency","funding","speed of patching"],
          a:0,
          why:{pt:"Transparência.", en:"Transparency."}
        },
        {
          q:"The last sentence implies that open-source infrastructure suffers from ___.",
          o:["shared use but no clear responsibility","too many paid maintainers","excessive regulation"],
          a:0,
          why:{pt:"Dependência de todos, responsabilidade de ninguém.", en:"Everyone's dependency, no one's responsibility."}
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
        "Log4Shell is better understood [[1]] a story about dependency.",
        "Its lasting significance lies [[2]] what the response revealed.",
        "The flaw arose [[3]] functionality added deliberately years earlier.",
        "The design reflected an era [[4]] which flexibility was prized.",
        "[[5]] aggregate, it amounted to a vast attack surface.",
        "Organizations relied [[6]] scanners and vendor advisories.",
        "SBOMs would allow organizations to answer in hours rather [[7]] weeks.",
        "Log4Shell did not create that asymmetry; it [[8]] demonstrated it."
      ],
      answers:{
        "1":["as"],
        "2":["in"],
        "3":["from"],
        "4":["in"],
        "5":["In"],
        "6":["on"],
        "7":["than"],
        "8":["merely","simply","only"]
      },
      why:{
        "1":{pt:"Be understood as — ser entendido como.", en:"Be understood as."},
        "2":{pt:"Lie in — residir em.", en:"Lie in."},
        "3":{pt:"Arise from — surgir de.", en:"Arise from."},
        "4":{pt:"An era in which — uma época em que.", en:"An era in which."},
        "5":{pt:"In aggregate — no conjunto.", en:"In aggregate."},
        "6":{pt:"Rely on — depender de.", en:"Rely on."},
        "7":{pt:"Rather than.", en:"Rather than."},
        "8":{pt:"Merely — apenas.", en:"Merely."}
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
        "Log4j is a [[1]] Java logging library.",
        "The vulnerability became [[2]] in many systems.",
        "Logging untrusted input is a near-[[3]] practice.",
        "The discovery phase was [[4]] and costly.",
        "Open-source projects need long-term [[5]].",
        "The case revealed an [[6]] between use and responsibility."
      ],
      hint:{"1":"UBIQUITY", "2":"ENDEMIC", "3":"UNIVERSE", "4":"PROTRACT", "5":"SUSTAIN", "6":"SYMMETRY"},
      answers:{
        "1":["ubiquitous"],
        "2":["endemic"],
        "3":["universal"],
        "4":["protracted"],
        "5":["sustainability"],
        "6":["asymmetry"]
      },
      why:{
        "1":{pt:"Adjetivo de ubiquity — ubiquitous.", en:"Adjective from ubiquity — ubiquitous."},
        "2":{pt:"Adjetivo — endemic.", en:"Adjective — endemic."},
        "3":{pt:"Adjetivo de universe — universal.", en:"Adjective from universe — universal."},
        "4":{pt:"Particípio adjetivo — protracted.", en:"Participial adjective — protracted."},
        "5":{pt:"Sustain → sustainable → sustainability.", en:"Sustain → sustainable → sustainability."},
        "6":{pt:"A- + symmetry — asymmetry.", en:"A- + symmetry — asymmetry."}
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
        {src:"It is better to see Log4Shell as a story about dependency.", key:"UNDERSTOOD", text:"Log4Shell [[1]] a story about dependency."},
        {
          src:"The flaw came from functionality added on purpose years earlier.",
          key:"AROSE",
          text:"The flaw [[2]] added deliberately years earlier."
        },
        {
          src:"Considered together, these deployments formed a vast attack surface.",
          key:"AGGREGATE",
          text:"[[3]], these deployments formed a vast attack surface."
        },
        {
          src:"Most organizations did not have a systematic record of their components.",
          key:"LACKED",
          text:"Most organizations [[4]] record of their components."
        },
        {
          src:"Log4Shell only showed the asymmetry; it did not create it.",
          key:"MERELY",
          text:"Log4Shell did not create the asymmetry; [[5]] it."
        }
      ],
      answers:{
        "1":["is better understood as"],
        "2":["arose from functionality"],
        "3":["Considered in aggregate","Taken in aggregate","Viewed in aggregate"],
        "4":["lacked a systematic","lacked any systematic"],
        "5":["it merely demonstrated","it merely showed","it merely revealed"]
      },
      why:{
        "1":{pt:"Be better understood as.", en:"Be better understood as."},
        "2":{pt:"Arise from — surgir de.", en:"Arise from."},
        "3":{pt:"In aggregate — no conjunto.", en:"In aggregate."},
        "4":{pt:"Lack + objeto — não ter.", en:"Lack + object."},
        "5":{pt:"Merely + verbo — apenas.", en:"Merely + verb."}
      }
    }
  ]
});
