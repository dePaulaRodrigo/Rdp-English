// Gerado por tools/build-readings.mjs a partir de tools/readings/crowdstrike-outage.mjs. Não edite aqui: edite a fonte.
addLesson({
  id:"crowdstrike-outage-b1",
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
  level:"B1",
  part:1,
  order:162,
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
    <h2>How one file crashed 8.5 million computers</h2>
    <p>At 04:09 UTC on Friday, 19 July 2024, the cybersecurity company CrowdStrike sent a routine update to its Falcon software. Falcon protects computers against attacks, and to do that it runs at the deepest level of the operating system, called the kernel. Within minutes, Windows computers around the world began to show the "blue screen of death" and to restart in an endless loop.</p>
    <p>The effects were enormous. Thousands of flights were canceled, hospitals postponed operations, payment systems failed, and some emergency services had to work with pen and paper. Microsoft later estimated that about 8.5 million Windows devices had been affected. That was less than 1% of all Windows machines, but many of them belonged to large organizations that run critical services.</p>
    <p>The update was not a new version of the program. It was a small configuration file, known as Channel File 291, with information about new threats. According to CrowdStrike's later investigation, the file expected 21 input fields, but the code that read it provided only 20. When the sensor tried to read the missing field, it accessed memory it should not have touched, and Windows stopped the system to protect itself.</p>
    <p>CrowdStrike replaced the faulty file 78 minutes later. However, computers that had already crashed could not download the fix, because they never finished starting up. Technicians often had to start each machine in safe mode and delete the file manually. When disks were encrypted, they also needed a recovery key for every computer.</p>
    <p>After the incident, CrowdStrike promised more testing and gradual releases, so that a problem would appear on a small number of machines first instead of on all of them at once.</p>`,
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
      <tr><td>routine update</td><td>atualização de rotina</td></tr>
      <tr><td>operating system</td><td>sistema operacional</td></tr>
      <tr><td>kernel</td><td>kernel (núcleo do sistema)</td></tr>
      <tr><td>endless loop</td><td>ciclo infinito</td></tr>
      <tr><td>to postpone</td><td>adiar</td></tr>
      <tr><td>payment system</td><td>sistema de pagamento</td></tr>
      <tr><td>device</td><td>dispositivo</td></tr>
      <tr><td>critical services</td><td>serviços essenciais</td></tr>
      <tr><td>configuration file</td><td>arquivo de configuração</td></tr>
      <tr><td>input field</td><td>campo de entrada</td></tr>
      <tr><td>memory</td><td>memória</td></tr>
      <tr><td>faulty</td><td>com defeito</td></tr>
      <tr><td>safe mode</td><td>modo de segurança</td></tr>
      <tr><td>encrypted disk</td><td>disco criptografado</td></tr>
      <tr><td>recovery key</td><td>chave de recuperação</td></tr>
      <tr><td>gradual release</td><td>liberação gradual</td></tr>
    </table>`,
  writing:{
    task:{
      pt:`<h3>Sua vez</h3><p>Escreva um parágrafo de 80 a 120 palavras em inglês. Explique, com as suas palavras, por que um arquivo pequeno causou um problema tão grande e por que a recuperação foi lenta. Termine com a sua opinião: as empresas dependem demais de poucos fornecedores de tecnologia?</p><p>Dica: use conectores como <i>because, so, however, as a result</i>.</p>`,
      en:`<h3>Your turn</h3><p>Write a paragraph of 80 to 120 words in English. Explain, in your own words, why a small file caused such a big problem and why recovery was slow. End with your opinion: do companies depend too much on a few technology vendors?</p><p>Tip: use linking words such as <i>because, so, however, as a result</i>.</p>`
    },
    prompt:`I am a Brazilian learner of English at level B1 (CEFR). Below is a paragraph I wrote in English about the CrowdStrike outage of July 2024.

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
          q:"Falcon runs in the ___ of the operating system.",
          o:["kernel","browser","desktop"],
          a:0,
          why:{pt:"Ele roda no nível mais profundo: o kernel.", en:"It runs at the deepest level: the kernel."}
        },
        {
          q:"The affected computers were less than ___ of all Windows machines.",
          o:["1%","10%","50%"],
          a:0,
          why:{pt:"Menos de 1%, mas em organizações críticas.", en:"Less than 1%, but in critical organizations."}
        },
        {
          q:"Channel File 291 was ___.",
          o:["a small configuration file","a new version of Windows","a virus"],
          a:0,
          why:{pt:"Era um arquivo de configuração sobre ameaças.", en:"It was a configuration file about threats."}
        },
        {
          q:"The code that read the file provided only ___ input fields.",
          o:["20","21","291"],
          a:0,
          why:{pt:"O arquivo esperava 21; o código fornecia 20.", en:"The file expected 21; the code provided 20."}
        },
        {
          q:"Crashed computers could not download the fix because ___.",
          o:["they never finished starting up","the internet was down","the fix was too big"],
          a:0,
          why:{pt:"Eles não terminavam de inicializar.", en:"They never finished starting up."}
        }
      ]
    },
    {
      id:"vocabulary",
      title:"IT Vocabulary in Context",
      type:"gap",
      layout:"text",
      instructions:{
        pt:"Complete o texto com as palavras do banco. Algumas palavras não se usam.",
        en:"Complete the text with the words in the bank. Some words are not used."
      },
      lines:[
        "Falcon runs in the [[1]], the deepest level of the operating system.",
        "The computers restarted in an endless [[2]].",
        "The problem was in a [[3]] file, not in the program itself.",
        "The faulty file made the sensor access [[4]] it should not have touched.",
        "To repair a computer, technicians started it in safe [[5]] and deleted the file.",
        "Computers with [[6]] disks also needed a recovery key."
      ],
      bank:["kernel","loop","configuration","memory","mode","encrypted","browser","password","hardware"],
      answers:{
        "1":["kernel"],
        "2":["loop"],
        "3":["configuration"],
        "4":["memory"],
        "5":["mode"],
        "6":["encrypted"]
      },
      why:{
        "1":{pt:"Kernel — núcleo do sistema operacional.", en:"Kernel — the core of the operating system."},
        "2":{pt:"Endless loop — ciclo infinito.", en:"Endless loop."},
        "3":{pt:"Configuration file — arquivo de configuração.", en:"Configuration file."},
        "4":{pt:"Access memory — acessar a memória.", en:"Access memory."},
        "5":{pt:"Safe mode — modo de segurança.", en:"Safe mode."},
        "6":{pt:"Encrypted disk — disco criptografado.", en:"Encrypted disk."}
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
        "The update was sent as part of a [[1]] process.",
        "The computers restarted [[2]].",
        "The [[3]] of the outage were enormous.",
        "The faulty file was [[4]] 78 minutes later.",
        "Technicians had to delete the file [[5]].",
        "CrowdStrike promised more [[6]] before each update."
      ],
      hint:{"1":"ROUTINELY", "2":"END", "3":"EFFECTIVE", "4":"PLACE", "5":"MANUAL", "6":"TEST"},
      answers:{
        "1":["routine"],
        "2":["endlessly"],
        "3":["effects"],
        "4":["replaced"],
        "5":["manually"],
        "6":["testing"]
      },
      why:{
        "1":{pt:"Adjetivo de routinely — routine.", en:"Adjective from routinely — routine."},
        "2":{pt:"End + -less + -ly — endlessly.", en:"End + -less + -ly — endlessly."},
        "3":{pt:"Substantivo plural — effects.", en:"Plural noun — effects."},
        "4":{pt:"Prefixo re- + place, na passiva — replaced.", en:"Prefix re- + place, in the passive — replaced."},
        "5":{pt:"Advérbio de manual: -LY — manually.", en:"Adverb from manual: -LY — manually."},
        "6":{pt:"Substantivo em -ING — testing.", en:"Noun in -ING — testing."}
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
          q:"The fact that Falcon runs in the kernel helps to explain why ___.",
          o:["an error in it could stop the whole system","it was easy to remove from the computers","Mac computers crashed at the same time"],
          a:0,
          why:{pt:"Um erro no nível mais profundo derruba tudo.", en:"An error at the deepest level brings everything down."}
        },
        {
          q:"The text mentions that less than 1% of Windows machines were affected in order to show that ___.",
          o:["the impact depended on who used the software","the problem was really small and unimportant","Microsoft had exaggerated the number of crashes"],
          a:0,
          why:{pt:"Poucas máquinas, mas em serviços críticos.", en:"Few machines, but in critical services."}
        },
        {
          q:"The mismatch between 21 and 20 fields suggests that ___.",
          o:["the error should have been caught by testing","hackers had changed the file before it was sent","the problem was caused by a bug in Windows"],
          a:0,
          why:{pt:"Um descompasso simples que os testes deveriam pegar.", en:"A simple mismatch that testing should have caught."}
        },
        {
          q:"Gradual releases would help because ___.",
          o:["problems would affect only a few machines at first","each update would be smaller and faster to download","computers would never need to restart after updates"],
          a:0,
          why:{pt:"O problema apareceria primeiro em poucas máquinas.", en:"The problem would appear on a few machines first."}
        }
      ]
    }
  ]
});
