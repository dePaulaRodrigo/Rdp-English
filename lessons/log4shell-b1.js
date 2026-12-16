// Gerado por tools/build-readings.mjs a partir de tools/readings/log4shell.mjs. Não edite aqui: edite a fonte.
addLesson({
  id:"log4shell-b1",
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
  level:"B1",
  part:1,
  order:722,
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
    <h2>How a logging library shook the internet</h2>
    <p>Almost every serious application records what it is doing in log files, which help developers find errors and investigate incidents. In the Java world, one of the most popular tools for this job is Log4j, an open-source library managed by the Apache Software Foundation and maintained mostly by a handful of volunteers.</p>
    <p>On 24 November 2021, a security researcher from Alibaba Cloud privately reported a flaw to the Apache team. Log4j had a feature called "lookups," which allowed it to replace certain text patterns in a log message with information — in some cases, information obtained from another server. Because many applications log whatever users type, such as names, search terms or browser details, an attacker could include a malicious pattern in that data. When Log4j processed it, it could contact a server controlled by the attacker and load code from it. The result was remote code execution: the attacker could run programs on the victim's machine.</p>
    <p>The vulnerability, officially CVE-2021-44228 and soon nicknamed "Log4Shell," became public on 9 December 2021. It received the maximum severity score of 10.0. Attacks began almost immediately; some of the first demonstrations involved Minecraft servers, where simply typing a message in the chat could trigger the flaw.</p>
    <p>The hardest part was not fixing Log4j itself. The Apache volunteers released several patched versions within days. The real difficulty was finding it. Log4j was often buried inside other software, as a dependency of a dependency, so many organizations did not know whether they were affected. A US government review later concluded that vulnerable versions would remain in use for years. The case made one problem very visible: critical infrastructure depends on free software that is often maintained by unpaid people.</p>`,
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
      <tr><td>application</td><td>aplicação, aplicativo</td></tr>
      <tr><td>log file</td><td>arquivo de log</td></tr>
      <tr><td>to investigate</td><td>investigar</td></tr>
      <tr><td>incident</td><td>incidente</td></tr>
      <tr><td>open-source library</td><td>biblioteca de código aberto</td></tr>
      <tr><td>a handful of</td><td>um punhado de</td></tr>
      <tr><td>researcher</td><td>pesquisador</td></tr>
      <tr><td>flaw</td><td>falha</td></tr>
      <tr><td>feature</td><td>recurso, funcionalidade</td></tr>
      <tr><td>pattern</td><td>padrão</td></tr>
      <tr><td>malicious</td><td>malicioso</td></tr>
      <tr><td>remote code execution</td><td>execução remota de código</td></tr>
      <tr><td>victim</td><td>vítima</td></tr>
      <tr><td>vulnerability</td><td>vulnerabilidade</td></tr>
      <tr><td>severity score</td><td>nota de gravidade</td></tr>
      <tr><td>to trigger</td><td>acionar, disparar</td></tr>
      <tr><td>patched version</td><td>versão corrigida</td></tr>
      <tr><td>buried</td><td>enterrado, escondido</td></tr>
      <tr><td>dependency</td><td>dependência</td></tr>
      <tr><td>unpaid</td><td>não remunerado</td></tr>
    </table>`,
  writing:{
    task:{
      pt:`<h3>Sua vez</h3><p>Escreva um parágrafo de 80 a 120 palavras em inglês. Explique, com as suas palavras, por que o mais difícil no caso Log4Shell não foi corrigir a falha, mas encontrá-la. Termine com a sua opinião: grandes empresas que usam software livre deveriam pagar quem o mantém?</p><p>Dica: use conectores como <i>because, so, however, in my opinion</i>.</p>`,
      en:`<h3>Your turn</h3><p>Write a paragraph of 80 to 120 words in English. Explain, in your own words, why the hardest part of the Log4Shell case was not fixing the flaw but finding it. End with your opinion: should big companies that use free software pay the people who maintain it?</p><p>Tip: use linking words such as <i>because, so, however, in my opinion</i>.</p>`
    },
    prompt:`I am a Brazilian learner of English at level B1 (CEFR). Below is a paragraph I wrote in English about the Log4Shell vulnerability.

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
      id:"comprehension",
      title:"Understanding the Text",
      type:"mc",
      instructions:{pt:"Escolha a opção certa de acordo com o texto.", en:"Choose the correct option according to the text."},
      items:[
        {
          q:"Log4j is maintained mostly by ___.",
          o:["a few volunteers","a large paid team","Alibaba Cloud"],
          a:0,
          why:{pt:"Por poucos voluntários.", en:"By a handful of volunteers."}
        },
        {
          q:"The flaw was related to a feature called ___.",
          o:["lookups","patches","dependencies"],
          a:0,
          why:{pt:"O recurso de lookups.", en:"The lookups feature."}
        },
        {
          q:"The attack was possible because many applications ___.",
          o:["log whatever users type","have no passwords","use Minecraft"],
          a:0,
          why:{pt:"Registram o que os usuários digitam.", en:"They log whatever users type."}
        },
        {
          q:"\"Remote code execution\" means an attacker can ___.",
          o:["run programs on the victim's machine","only read emails","slow down the internet"],
          a:0,
          why:{pt:"Executar programas na máquina da vítima.", en:"Run programs on the victim's machine."}
        },
        {
          q:"Many organizations did not know if they were affected because Log4j was ___.",
          o:["hidden inside other software","very expensive","a new program"],
          a:0,
          why:{pt:"Escondido dentro de outros softwares.", en:"Hidden inside other software."}
        }
      ]
    },
    {
      id:"vocabulary",
      title:"Security Vocabulary in Context",
      type:"gap",
      layout:"text",
      instructions:{
        pt:"Complete o texto com as palavras do banco. Algumas palavras não se usam.",
        en:"Complete the text with the words in the bank. Some words are not used."
      },
      lines:[
        "Logs help developers investigate [[1]].",
        "A researcher privately reported a [[2]] to the Apache team.",
        "An attacker could include a [[3]] pattern in the data.",
        "Typing a message in the chat could [[4]] the flaw.",
        "The volunteers released [[5]] versions within days.",
        "Log4j was often a [[6]] of another program."
      ],
      bank:["incidents","flaw","malicious","trigger","patched","dependency","holidays","friendly","delete"],
      answers:{
        "1":["incidents"],
        "2":["flaw"],
        "3":["malicious"],
        "4":["trigger"],
        "5":["patched"],
        "6":["dependency"]
      },
      why:{
        "1":{pt:"Investigate incidents — investigar incidentes.", en:"Investigate incidents."},
        "2":{pt:"Flaw — falha.", en:"Flaw."},
        "3":{pt:"Malicious — malicioso.", en:"Malicious."},
        "4":{pt:"Trigger — acionar.", en:"Trigger."},
        "5":{pt:"Patched — corrigido.", en:"Patched."},
        "6":{pt:"Dependency — dependência.", en:"Dependency."}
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
        "The flaw was reported [[1]] to the Apache team.",
        "The attacker's code could run [[2]].",
        "Log4Shell was a very serious [[3]].",
        "It received the maximum [[4]] score.",
        "Many organizations did not know if they were [[5]].",
        "The maintainers were mostly [[6]] volunteers."
      ],
      hint:{"1":"PRIVATE", "2":"REMOTE", "3":"VULNERABLE", "4":"SEVERE", "5":"AFFECT", "6":"PAY"},
      answers:{
        "1":["privately"],
        "2":["remotely"],
        "3":["vulnerability"],
        "4":["severity"],
        "5":["affected"],
        "6":["unpaid"]
      },
      why:{
        "1":{pt:"Advérbio — privately.", en:"Adverb — privately."},
        "2":{pt:"Advérbio — remotely.", en:"Adverb — remotely."},
        "3":{pt:"Substantivo de vulnerable — vulnerability.", en:"Noun from vulnerable — vulnerability."},
        "4":{pt:"Substantivo de severe — severity.", en:"Noun from severe — severity."},
        "5":{pt:"Particípio — affected.", en:"Participle — affected."},
        "6":{pt:"Un- + paid — unpaid.", en:"Un- + paid — unpaid."}
      }
    },
    {
      id:"inference",
      title:"Reading Between the Lines",
      type:"mc",
      reveal:"end",
      instructions:{
        pt:"Estas perguntas pedem conclusões a partir do texto. A correção aparece no final.",
        en:"These questions ask you to draw conclusions from the text. You will see the answers at the end."
      },
      items:[
        {
          q:"The fact that the flaw was reported privately suggests that the researcher ___.",
          o:["wanted to give the team time to fix it","wanted to attack companies","did not care"],
          a:0,
          why:{pt:"Para dar tempo de corrigir.", en:"To give time for a fix."}
        },
        {
          q:"The Minecraft example shows that the flaw was ___.",
          o:["very easy to trigger","only a problem for games","impossible to use"],
          a:0,
          why:{pt:"Muito fácil de acionar.", en:"Very easy to trigger."}
        },
        {
          q:"\"A dependency of a dependency\" suggests that ___.",
          o:[
            "software is built from many layers of other software",
            "Log4j was very large",
            "Java is a dangerous language"
          ],
          a:0,
          why:{pt:"Software é feito de camadas de outros softwares.", en:"Software is built in layers."}
        },
        {
          q:"The last sentence points to a problem of ___.",
          o:["funding and responsibility","programming languages","internet speed"],
          a:0,
          why:{pt:"Financiamento e responsabilidade.", en:"Funding and responsibility."}
        }
      ]
    }
  ]
});
