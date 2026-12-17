// Gerado por tools/build-readings.mjs a partir de tools/readings/crowdstrike-outage.mjs. Não edite aqui: edite a fonte.
addLesson({
  id:"crowdstrike-outage-b2",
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
  level:"B2",
  part:1,
  order:163,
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
    <h2>Anatomy of an outage</h2>
    <p>The largest IT outage on record was not caused by a criminal gang or a hostile state, but by a routine content update. At 04:09 UTC on 19 July 2024, CrowdStrike pushed a new version of a configuration file, Channel File 291, to the Falcon sensor installed on millions of Windows machines. Within minutes, those machines began crashing to the "blue screen of death" and, on restarting, crashing again.</p>
    <p>The consequences rippled across the globe. Airlines grounded flights, hospitals postponed procedures, broadcasters went off the air and payment systems failed. Microsoft estimated that 8.5 million Windows devices were affected — under 1% of the installed base, but concentrated in the enterprises that keep critical infrastructure running.</p>
    <p>CrowdStrike's root cause analysis, published in August, traced the crash to a mismatch. A template type introduced months earlier defined 21 input fields, whereas the code that passed data to the sensor's content interpreter supplied only 20. Earlier channel files had never actually used the 21st field, so the discrepancy had gone unnoticed. The new file did, and when the interpreter tried to read the nonexistent value it performed an out-of-bounds memory read. Because Falcon operates as a kernel-mode driver, the fault brought down the entire operating system. The content validator, which should have rejected the file, contained a logic error that allowed it through.</p>
    <p>Although CrowdStrike reverted the file within 78 minutes, recovery took days. A machine stuck in a boot loop cannot receive a remote fix, so administrators had to boot each device into safe mode or a recovery environment and delete the offending file by hand — a process made slower still where disks were protected by BitLocker encryption and every machine required its own recovery key.</p>
    <p>The lessons are familiar to any engineer, which is what makes the incident so instructive. Rapid-response content had been deployed to all customers simultaneously, without the staged rollout routinely applied to software releases. CrowdStrike has since committed to canary deployments, additional validation and greater customer control over when updates arrive. The broader debate — about how much access security tools should have to the kernel, and how dependent the world has become on a handful of vendors — remains open.</p>`,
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
      <tr><td>on record</td><td>já registrado</td></tr>
      <tr><td>to push an update</td><td>enviar (publicar) uma atualização</td></tr>
      <tr><td>to ripple across</td><td>espalhar-se por</td></tr>
      <tr><td>to ground flights</td><td>suspender voos</td></tr>
      <tr><td>broadcaster</td><td>emissora</td></tr>
      <tr><td>installed base</td><td>base instalada</td></tr>
      <tr><td>root cause analysis</td><td>análise de causa raiz</td></tr>
      <tr><td>discrepancy</td><td>discrepância</td></tr>
      <tr><td>out-of-bounds memory read</td><td>leitura de memória fora dos limites</td></tr>
      <tr><td>kernel-mode driver</td><td>driver em modo kernel</td></tr>
      <tr><td>content validator</td><td>validador de conteúdo</td></tr>
      <tr><td>to revert</td><td>reverter</td></tr>
      <tr><td>boot loop</td><td>ciclo de reinicialização</td></tr>
      <tr><td>remote fix</td><td>correção remota</td></tr>
      <tr><td>offending file</td><td>arquivo problemático</td></tr>
      <tr><td>staged rollout</td><td>implantação escalonada</td></tr>
      <tr><td>canary deployment</td><td>implantação canário</td></tr>
      <tr><td>vendor</td><td>fornecedor</td></tr>
    </table>`,
  writing:{
    task:{
      pt:`<h3>Sua vez</h3><p>Escreva de 150 a 200 palavras em inglês, em dois parágrafos.</p><ol><li>Explique, como num relatório técnico curto, a causa da pane e por que a recuperação demorou dias.</li><li>Dê a sua opinião: que prática de engenharia teria evitado ou reduzido o problema? Na sua empresa, essa prática é seguida?</li></ol>`,
      en:`<h3>Your turn</h3><p>Write 150 to 200 words in English, in two paragraphs.</p><ol><li>Explain, as in a short technical report, what caused the outage and why recovery took days.</li><li>Give your opinion: which engineering practice would have prevented or reduced the problem? Is it followed in your company?</li></ol>`
    },
    prompt:`I am a Brazilian IT professional learning English, at level B2 (CEFR). Below is a short text I wrote in English about the CrowdStrike outage of July 2024.

Please:
1. Correct my mistakes, but do not rewrite my text. For each mistake, show what I wrote and the correct version.
2. Explain each mistake briefly, in English.
3. Check my IT vocabulary: tell me if any term would sound wrong or unusual to an English-speaking IT professional, and suggest the standard term.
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
          q:"The first sentence emphasizes that the outage was ___.",
          o:["not caused by an attack","caused by a faulty Microsoft update","planned in advance"],
          a:0,
          why:{
            pt:"Não foi crime nem Estado hostil: foi uma atualização de rotina.",
            en:"It was not crime or a hostile state: it was a routine update."
          }
        },
        {
          q:"The discrepancy had gone unnoticed because ___.",
          o:["earlier files never used the 21st field","nobody had read the code before it was released","Windows hid the error"],
          a:0,
          why:{pt:"Os arquivos anteriores nunca usaram o 21º campo.", en:"Earlier files never actually used the 21st field."}
        },
        {
          q:"The fault crashed the whole operating system because Falcon ___.",
          o:["runs as a kernel-mode driver","was installed on Linux servers as well as Windows","used BitLocker"],
          a:0,
          why:{pt:"Um erro em modo kernel derruba o sistema inteiro.", en:"A fault in kernel mode brings down the whole system."}
        },
        {
          q:"BitLocker made recovery slower because ___.",
          o:["each machine needed its own key","it deleted the file automatically","it blocked safe mode completely"],
          a:0,
          why:{pt:"Cada máquina precisava da sua chave de recuperação.", en:"Every machine required its own recovery key."}
        },
        {
          q:"According to the author, the incident is instructive because ___.",
          o:[
            "its lessons are already well known to engineers",
            "nobody had imagined such a problem",
            "it was solved in minutes"
          ],
          a:0,
          why:{
            pt:"As lições são conhecidas; o caso mostra o custo de ignorá-las.",
            en:"The lessons are familiar; the case shows the cost of ignoring them."
          }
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
        "The outage was caused not by a criminal gang [[1]] by a routine update.",
        "Microsoft estimated that 8.5 million devices were affected, [[2]] of them in large enterprises.",
        "The analysis traced the crash [[3]] a mismatch between two pieces of code.",
        "The template defined 21 input fields, [[4]] the code supplied only 20.",
        "Earlier files had never used the 21st field, [[5]] the discrepancy went unnoticed.",
        "A machine stuck [[6]] a boot loop cannot receive a remote fix.",
        "The process was made slower [[7]] where disks were encrypted.",
        "CrowdStrike has [[8]] committed to canary deployments."
      ],
      answers:{
        "1":["but"],
        "2":["many","most"],
        "3":["to"],
        "4":["whereas","while"],
        "5":["so"],
        "6":["in"],
        "7":["still"],
        "8":["since"]
      },
      why:{
        "1":{pt:"Not X but Y — não X, mas Y.", en:"Not X but Y."},
        "2":{pt:"Many/most of them — muitos/a maioria deles.", en:"Many/most of them."},
        "3":{pt:"Trace something to — atribuir a origem a.", en:"Trace something to — find the origin in."},
        "4":{pt:"Contraste — whereas, while.", en:"Contrast — whereas, while."},
        "5":{pt:"Consequência — so.", en:"Result — so."},
        "6":{pt:"Stuck in — preso em.", en:"Stuck in."},
        "7":{pt:"Slower still — mais lento ainda.", en:"Slower still — even slower."},
        "8":{pt:"Has since + particípio — desde então.", en:"Has since + participle — since then."}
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
        "The update was supposed to be completely [[1]].",
        "The outage caused serious [[2]] to airlines and hospitals.",
        "The mismatch between the two pieces of code was [[3]] for months.",
        "The interpreter tried to read a [[4]] value.",
        "The validator should have [[5]] the file.",
        "All customers received the file [[6]]."
      ],
      hint:{"1":"HARM", "2":"DISRUPT", "3":"DETECT", "4":"EXIST", "5":"REJECTION", "6":"SIMULTANEOUS"},
      answers:{
        "1":["harmless"],
        "2":["disruption","disruptions"],
        "3":["undetected"],
        "4":["nonexistent"],
        "5":["rejected"],
        "6":["simultaneously"]
      },
      why:{
        "1":{pt:"Harm + -less — harmless (inofensivo).", en:"Harm + -less — harmless."},
        "2":{pt:"Substantivo de disrupt: -ION — disruption.", en:"Noun from disrupt: -ION — disruption."},
        "3":{pt:"Prefixo un- + particípio — undetected.", en:"Prefix un- + participle — undetected."},
        "4":{pt:"Prefixo non- + adjetivo — nonexistent.", en:"Prefix non- + adjective — nonexistent."},
        "5":{pt:"Verbo de rejection, no particípio — rejected.", en:"Verb from rejection, as a participle — rejected."},
        "6":{pt:"Advérbio de simultaneous: -LY — simultaneously.", en:"Adverb from simultaneous: -LY — simultaneously."}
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
        {src:"A routine update caused the outage, not a criminal gang.", key:"RESULT", text:"The outage was [[1]] routine update."},
        {src:"Nobody noticed the discrepancy for months.", key:"UNNOTICED", text:"The discrepancy [[2]] for months."},
        {
          src:"The validator should have rejected the file, but it let it through.",
          key:"INSTEAD",
          text:"The validator let the file through [[3]] it."
        },
        {
          src:"It took days to recover, although the file was reverted in 78 minutes.",
          key:"DESPITE",
          text:"Recovery took days, [[4]] reverted in 78 minutes."
        },
        {
          src:"Since the incident, CrowdStrike has promised canary deployments.",
          key:"COMMITTED",
          text:"CrowdStrike [[5]] canary deployments since the incident."
        }
      ],
      answers:{
        "1":["the result of a"],
        "2":["went unnoticed","had gone unnoticed","remained unnoticed"],
        "3":["instead of rejecting"],
        "4":["despite the file being","despite the file having been"],
        "5":["has committed to","has been committed to"]
      },
      why:{
        "1":{pt:"Be the result of — ser resultado de.", en:"Be the result of."},
        "2":{pt:"Go unnoticed — passar despercebido.", en:"Go unnoticed."},
        "3":{pt:"Instead of + -ing — em vez de.", en:"Instead of + -ing."},
        "4":{pt:"Despite + sujeito + -ing.", en:"Despite + subject + -ing."},
        "5":{pt:"Commit to + substantivo/-ing — comprometer-se com.", en:"Commit to + noun/-ing."}
      }
    }
  ]
});
