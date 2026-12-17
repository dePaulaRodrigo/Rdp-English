// Gerado por tools/build-readings.mjs a partir de tools/readings/log4shell.mjs. Não edite aqui: edite a fonte.
addLesson({
  id:"log4shell-b2",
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
  level:"B2",
  part:1,
  order:723,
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
    <h2>Anatomy of a supply-chain crisis</h2>
    <p>Few vulnerabilities have combined severity, ease of exploitation and ubiquity as completely as Log4Shell. The flaw, tracked as CVE-2021-44228, lay in Log4j 2, a Java logging library maintained under the Apache Software Foundation and embedded, directly or indirectly, in an enormous range of commercial and open-source products. It was reported privately to Apache on 24 November 2021 by a researcher on Alibaba Cloud's security team, and disclosed publicly on 9 December, by which point exploitation had apparently already begun.</p>
    <p>The root cause was a feature rather than a coding slip. Log4j supported "message lookups," which interpolated special expressions found within logged strings. One lookup type allowed the library to query naming and directory services over the network, and in vulnerable configurations a response from an attacker-controlled server could cause the application to load and execute remote code. Since applications routinely log untrusted input — user agents, usernames, form fields — an attacker often needed nothing more than to get a crafted string written to a log. No authentication was required, and the target did not need to be directly exposed to the internet: the string could travel through several systems before reaching a vulnerable logger.</p>
    <p>Remediation exposed a deeper problem. Apache's volunteers shipped fixes rapidly, issuing several releases in December as further weaknesses surfaced. But many organizations could not answer a basic question: where do we use Log4j? The library was frequently a transitive dependency, bundled several layers deep inside vendor products, and few companies maintained an inventory of their software components. Security teams spent the holiday season scanning systems, querying suppliers and applying temporary mitigations.</p>
    <p>In July 2022, the US Cyber Safety Review Board described Log4Shell as an "endemic" vulnerability that would remain in systems for a decade or longer. Its report urged wider use of software bills of materials (SBOMs) and greater investment in the security of open-source projects on which critical infrastructure silently depends.</p>`,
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
      <tr><td>ease of exploitation</td><td>facilidade de exploração</td></tr>
      <tr><td>ubiquity</td><td>onipresença</td></tr>
      <tr><td>to track</td><td>rastrear, catalogar</td></tr>
      <tr><td>to disclose</td><td>divulgar</td></tr>
      <tr><td>coding slip</td><td>deslize de programação</td></tr>
      <tr><td>to interpolate</td><td>interpolar, inserir</td></tr>
      <tr><td>logged string</td><td>texto registrado</td></tr>
      <tr><td>naming and directory services</td><td>serviços de nomes e diretórios</td></tr>
      <tr><td>attacker-controlled</td><td>controlado pelo invasor</td></tr>
      <tr><td>untrusted input</td><td>entrada não confiável</td></tr>
      <tr><td>user agent</td><td>agente de usuário (identificação do navegador)</td></tr>
      <tr><td>crafted string</td><td>texto manipulado</td></tr>
      <tr><td>authentication</td><td>autenticação</td></tr>
      <tr><td>remediation</td><td>correção, remediação</td></tr>
      <tr><td>to ship a fix</td><td>liberar uma correção</td></tr>
      <tr><td>transitive dependency</td><td>dependência transitiva</td></tr>
      <tr><td>vendor</td><td>fornecedor</td></tr>
      <tr><td>inventory</td><td>inventário</td></tr>
      <tr><td>mitigation</td><td>mitigação</td></tr>
      <tr><td>endemic</td><td>endêmico</td></tr>
      <tr><td>software bill of materials (SBOM)</td><td>lista de componentes de software</td></tr>
    </table>`,
  writing:{
    task:{
      pt:`<h3>Sua vez</h3><p>Escreva de 150 a 200 palavras em inglês, em dois parágrafos.</p><ol><li>Explique, como num relatório de incidente, por que o Log4Shell foi tão grave e por que a correção foi demorada nas empresas.</li><li>Recomende duas práticas que uma equipe de TI deveria adotar para estar mais bem preparada para o próximo caso parecido.</li></ol>`,
      en:`<h3>Your turn</h3><p>Write 150 to 200 words in English, in two paragraphs.</p><ol><li>Explain, as in an incident report, why Log4Shell was so serious and why remediation took so long in companies.</li><li>Recommend two practices an IT team should adopt to be better prepared for the next similar case.</li></ol>`
    },
    prompt:`I am a Brazilian IT professional learning English, at level B2 (CEFR). Below is a short text I wrote in English about the Log4Shell vulnerability.

Please:
1. Correct my mistakes, but do not rewrite my text. For each mistake, show what I wrote and the correct version.
2. Explain each mistake briefly, in English.
3. Check my IT vocabulary: tell me if any term would sound wrong or unusual to an English-speaking security professional, and suggest the standard term.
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
          q:"The first sentence says Log4Shell combined severity, ease of exploitation and ___.",
          o:["ubiquity","low cost","secrecy"],
          a:0,
          why:{pt:"Onipresença.", en:"Ubiquity."}
        },
        {
          q:"According to the text, the root cause was ___.",
          o:["a feature rather than a coding slip","a simple typing error by a programmer","a problem in the servers' hardware"],
          a:0,
          why:{pt:"Um recurso, não um deslize.", en:"A feature, not a slip."}
        },
        {
          q:"An attacker often only needed to ___.",
          o:["get a crafted string written to a log","steal an administrator's password","enter the company's building"],
          a:0,
          why:{pt:"Fazer um texto ir parar num log.", en:"Get a crafted string logged."}
        },
        {
          q:"Many companies struggled because they ___.",
          o:["did not know where they used Log4j","could not download the fixes in time","lost their internet connection"],
          a:0,
          why:{pt:"Não sabiam onde usavam o Log4j.", en:"They did not know where they used Log4j."}
        },
        {
          q:"The review board recommended ___.",
          o:["software bills of materials","a ban on open-source software","replacing Java with other languages"],
          a:0,
          why:{pt:"Listas de componentes (SBOMs).", en:"Software bills of materials."}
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
        "The flaw lay [[1]] Log4j 2, a Java logging library.",
        "It was disclosed on 9 December, by [[2]] point exploitation had already begun.",
        "The root cause was a feature rather [[3]] a coding slip.",
        "[[4]] applications routinely log untrusted input, the attack was easy.",
        "An attacker often needed nothing more [[5]] to get a string written to a log.",
        "The string could travel through several systems before [[6]] a vulnerable logger.",
        "Fixes were issued as further weaknesses surfaced, [[7]] many organizations could not find the library.",
        "Infrastructure silently depends [[8]] open-source projects."
      ],
      answers:{
        "1":["in"],
        "2":["which"],
        "3":["than"],
        "4":["Since","Because","As"],
        "5":["than"],
        "6":["reaching"],
        "7":["but","yet"],
        "8":["on"]
      },
      why:{
        "1":{pt:"Lie in — estar em.", en:"Lie in."},
        "2":{pt:"By which point — momento em que.", en:"By which point."},
        "3":{pt:"Rather than.", en:"Rather than."},
        "4":{pt:"Causa — since, because, as.", en:"Reason — since, because, as."},
        "5":{pt:"Nothing more than — nada além de.", en:"Nothing more than."},
        "6":{pt:"Before + -ing.", en:"Before + -ing."},
        "7":{pt:"Contraste — but, yet.", en:"Contrast — but, yet."},
        "8":{pt:"Depend on — depender de.", en:"Depend on."}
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
        "Few flaws have been as [[1]] as Log4Shell.",
        "The flaw was [[2]] on 9 December.",
        "Applications log [[3]] input from users.",
        "No [[4]] was required for the attack.",
        "Security teams applied temporary [[5]].",
        "The board urged greater [[6]] in open-source security."
      ],
      hint:{"1":"UBIQUITY", "2":"CLOSE", "3":"TRUST", "4":"AUTHENTIC", "5":"MITIGATE", "6":"INVEST"},
      answers:{
        "1":["ubiquitous"],
        "2":["disclosed"],
        "3":["untrusted"],
        "4":["authentication"],
        "5":["mitigations"],
        "6":["investment"]
      },
      why:{
        "1":{pt:"Adjetivo de ubiquity — ubiquitous.", en:"Adjective from ubiquity — ubiquitous."},
        "2":{pt:"Dis- + close, no particípio — disclosed.", en:"Dis- + close, participle — disclosed."},
        "3":{pt:"Un- + trusted — untrusted.", en:"Un- + trusted — untrusted."},
        "4":{pt:"Authentic → authenticate → authentication.", en:"Authentic → authenticate → authentication."},
        "5":{pt:"Substantivo plural de mitigate — mitigations.", en:"Plural noun from mitigate — mitigations."},
        "6":{pt:"Substantivo de invest: -MENT — investment.", en:"Noun from invest: -MENT — investment."}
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
        {
          src:"The problem was caused by a feature, not by a coding slip.",
          key:"RATHER",
          text:"The root cause was a feature [[1]] coding slip."
        },
        {
          src:"Exploitation had already begun when the flaw was disclosed.",
          key:"BY",
          text:"The flaw was disclosed on 9 December, [[2]] exploitation had already begun."
        },
        {
          src:"The attacker only had to get a crafted string written to a log.",
          key:"NOTHING",
          text:"The attacker needed [[3]] get a crafted string written to a log."
        },
        {
          src:"Few companies had a list of their software components.",
          key:"INVENTORY",
          text:"Few companies maintained [[4]] software components."
        },
        {src:"Log4Shell will stay in systems for a decade or more.", key:"REMAIN", text:"Log4Shell [[5]] systems for a decade or more."}
      ],
      answers:{
        "1":["rather than a"],
        "2":["by which point","by which time"],
        "3":["nothing more than to","nothing other than to"],
        "4":["an inventory of their"],
        "5":["will remain in","is going to remain in"]
      },
      why:{
        "1":{pt:"Rather than.", en:"Rather than."},
        "2":{pt:"By which point/time.", en:"By which point/time."},
        "3":{pt:"Nothing more than to + verbo.", en:"Nothing more than to + verb."},
        "4":{pt:"An inventory of — um inventário de.", en:"An inventory of."},
        "5":{pt:"Remain in — permanecer em.", en:"Remain in."}
      }
    }
  ]
});
