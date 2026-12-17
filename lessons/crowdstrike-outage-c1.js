// Gerado por tools/build-readings.mjs a partir de tools/readings/crowdstrike-outage.mjs. Não edite aqui: edite a fonte.
addLesson({
  id:"crowdstrike-outage-c1",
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
  level:"C1",
  part:1,
  order:164,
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
    <h2>Monoculture, kernel access and the cost of moving fast</h2>
    <p>When a single configuration file can ground flights on several continents, the problem is not merely a bug. The CrowdStrike incident of 19 July 2024 — in which a defective update to the Falcon sensor crashed an estimated 8.5 million Windows devices — has become a reference case in three debates that preceded it: how security software should be engineered, how updates should be released, and how much systemic risk modern economies have quietly accepted by concentrating critical functions on a few platforms.</p>
    <p>The technical failure was, in isolation, mundane. CrowdStrike's root cause analysis describes an IPC template type defining 21 input parameters while the integration code supplying the content interpreter provided only 20. Because previously shipped template instances used wildcard matching for the 21st parameter, the gap was latent; Channel File 291 was the first to specify a concrete value, prompting an out-of-bounds read. A logic error in the content validator allowed the file through, and the absence of a runtime array-bounds check meant there was nothing to catch it downstream. Each safeguard failed in a way that was individually unremarkable — which is precisely how serious incidents tend to unfold.</p>
    <p>What turned a defect into a global outage was architecture and process. Endpoint security products typically run as kernel-mode drivers, because they must observe and intervene in system activity at the deepest level. That privilege comes at a price: an error that would merely terminate an ordinary application instead halts the operating system. Compounding this, "rapid response content" was treated as data rather than code and therefore pushed to the entire customer base at once, bypassing the staged, canary-style rollouts that are standard for software releases. A fix was available within 78 minutes, yet machines caught in boot loops could not receive it, and remediation devolved into manual work at a scale few IT departments had rehearsed, complicated by BitLocker recovery keys that were sometimes stored on the very systems that had failed.</p>
    <p>The aftermath has pulled in competing directions. Microsoft has signalled a desire to move security vendors out of the kernel, a step that might improve stability but which competitors and regulators view with suspicion, given that Microsoft's own products would retain deeper access. Customers, meanwhile, are reconsidering the trade-off between the protection offered by near-instant updates and the operational risk they carry. Perhaps the most uncomfortable lesson concerns monoculture: an ecosystem in which a handful of vendors are installed almost everywhere is efficient in normal times and fragile in exceptional ones. Diversity and redundancy are expensive, and their value is apparent mainly on days like 19 July.</p>`,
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
      <tr><td>monoculture</td><td>monocultura (homogeneidade tecnológica)</td></tr>
      <tr><td>systemic risk</td><td>risco sistêmico</td></tr>
      <tr><td>mundane</td><td>banal, trivial</td></tr>
      <tr><td>latent</td><td>latente</td></tr>
      <tr><td>wildcard matching</td><td>correspondência com curinga</td></tr>
      <tr><td>runtime check</td><td>verificação em tempo de execução</td></tr>
      <tr><td>downstream</td><td>nas etapas seguintes</td></tr>
      <tr><td>safeguard</td><td>salvaguarda, proteção</td></tr>
      <tr><td>endpoint security</td><td>segurança de endpoint</td></tr>
      <tr><td>to halt</td><td>parar, travar</td></tr>
      <tr><td>compounding this</td><td>para agravar</td></tr>
      <tr><td>to bypass</td><td>contornar, pular</td></tr>
      <tr><td>remediation</td><td>correção, remediação</td></tr>
      <tr><td>to devolve into</td><td>degenerar em</td></tr>
      <tr><td>to rehearse</td><td>ensaiar, treinar</td></tr>
      <tr><td>aftermath</td><td>consequências, rescaldo</td></tr>
      <tr><td>trade-off</td><td>compromisso, troca</td></tr>
      <tr><td>redundancy</td><td>redundância</td></tr>
    </table>`,
  writing:{
    task:{
      pt:`<h3>Sua vez</h3><p>Escreva um ensaio curto, de 250 a 300 palavras, em inglês. Pergunta: depois da pane de 2024, as empresas deveriam trocar velocidade de atualização por estabilidade, mesmo correndo o risco de ficar mais expostas a ataques?</p><p>Apresente os dois lados, use exemplos do texto, considere ao menos um contra-argumento e conclua com uma recomendação clara. Use registro formal.</p>`,
      en:`<h3>Your turn</h3><p>Write a short essay of 250 to 300 words in English. Question: after the 2024 outage, should companies trade update speed for stability, even at the risk of being more exposed to attacks?</p><p>Present both sides, use examples from the text, address at least one counterargument and end with a clear recommendation. Use a formal register.</p>`
    },
    prompt:`I am a Brazilian IT professional learning English, at level C1 (CEFR). Below is a short essay I wrote in English on whether companies should trade update speed for stability after the CrowdStrike outage.

Please:
1. Correct my mistakes, but do not rewrite my text. For each mistake, show what I wrote and the correct version.
2. Explain each mistake briefly, in English.
3. Comment on register and style: point out phrases that sound unnatural, too informal or translated from Portuguese, and suggest how a technical report or engineering blog would phrase them.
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
          q:"The author suggests that the incident ___.",
          o:["illustrated debates that already existed","started a debate that nobody had had before","was mainly a legal problem for Microsoft"],
          a:0,
          why:{pt:"Três debates que o precederam.", en:"Three debates that preceded it."}
        },
        {
          q:"Describing the technical failure as \"mundane\" means that it was ___.",
          o:["ordinary in itself","extremely complex","impossible to predict"],
          a:0,
          why:{pt:"Em si, o erro era banal.", en:"In itself, the error was ordinary."}
        },
        {
          q:"According to the text, serious incidents typically result from ___.",
          o:["several small failures combined","one single, dramatic mistake","deliberate sabotage by outsiders"],
          a:0,
          why:{pt:"Cada salvaguarda falhou de modo banal.", en:"Each safeguard failed in an unremarkable way."}
        },
        {
          q:"Rapid response content bypassed staged rollouts because it was ___.",
          o:["treated as data rather than code","too large to be tested in time","sent directly by Microsoft"],
          a:0,
          why:{pt:"Era tratado como dado, não como código.", en:"It was treated as data rather than code."}
        },
        {
          q:"Competitors view Microsoft's proposal with suspicion because ___.",
          o:["Microsoft's products would keep deeper access","it would make every Windows computer slower","engineers say it is technically impossible"],
          a:0,
          why:{pt:"Os produtos da Microsoft manteriam acesso mais profundo.", en:"Microsoft's own products would retain deeper access."}
        },
        {
          q:"The final paragraph argues that monoculture is ___.",
          o:["efficient normally but fragile in a crisis","the safest option in almost every situation","already banned in most large economies"],
          a:0,
          why:{pt:"Eficiente em tempos normais, frágil nos excepcionais.", en:"Efficient in normal times, fragile in exceptional ones."}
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
        "The incident has become a reference case in three debates [[1]] preceded it.",
        "Economies have quietly accepted systemic risk [[2]] concentrating critical functions on a few platforms.",
        "Channel File 291 was the first to specify a concrete value, [[3]] an out-of-bounds read.",
        "There was nothing to catch the error further [[4]].",
        "Each safeguard failed in a way that was individually unremarkable, which is [[5]] how serious incidents unfold.",
        "That privilege comes [[6]] a price.",
        "Remediation devolved into manual work [[7]] a scale few departments had rehearsed.",
        "Recovery keys were sometimes stored on the [[8]] systems that had failed."
      ],
      answers:{
        "1":["that","which"],
        "2":["by"],
        "3":["prompting","triggering","causing"],
        "4":["downstream"],
        "5":["precisely"],
        "6":["at"],
        "7":["on"],
        "8":["very"]
      },
      why:{
        "1":{pt:"Pronome relativo — that, which.", en:"Relative pronoun — that, which."},
        "2":{pt:"By + -ing — ao, por meio de.", en:"By + -ing — by means of."},
        "3":{pt:"Oração participial de consequência — prompting.", en:"Participle clause of result — prompting."},
        "4":{pt:"Further downstream — nas etapas seguintes.", en:"Further downstream — at a later stage."},
        "5":{pt:"Precisely — exatamente.", en:"Precisely — exactly."},
        "6":{pt:"Come at a price — ter um custo.", en:"Come at a price."},
        "7":{pt:"On a scale — numa escala.", en:"On a scale."},
        "8":{pt:"The very + substantivo — justamente os mesmos.", en:"The very + noun — exactly those."}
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
        "The update [[1]] grounded flights on several continents.",
        "The gap between the two pieces of code remained [[2]] for months.",
        "Each failure was [[3]] unremarkable.",
        "Kernel access gives security tools great [[4]].",
        "Remediation was complicated by [[5]] keys.",
        "Diversity and [[6]] are expensive."
      ],
      hint:{"1":"EFFECT", "2":"NOTICE", "3":"INDIVIDUAL", "4":"PRIVILEGED", "5":"RECOVER", "6":"REDUNDANT"},
      answers:{
        "1":["effectively"],
        "2":["unnoticed"],
        "3":["individually"],
        "4":["privilege"],
        "5":["recovery"],
        "6":["redundancy"]
      },
      why:{
        "1":{pt:"Advérbio de effect: -IVELY — effectively (na prática).", en:"Adverb from effect: -IVELY — effectively."},
        "2":{pt:"Prefixo un- + particípio — unnoticed.", en:"Prefix un- + participle — unnoticed."},
        "3":{pt:"Advérbio de individual: -LY — individually.", en:"Adverb from individual: -LY — individually."},
        "4":{pt:"Substantivo de privileged — privilege.", en:"Noun from privileged — privilege."},
        "5":{pt:"Substantivo de recover: -Y — recovery.", en:"Noun from recover: -Y — recovery."},
        "6":{pt:"Substantivo de redundant: -ANCY — redundancy.", en:"Noun from redundant: -ANCY — redundancy."}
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
        {src:"The problem is more than just a bug.", key:"MERELY", text:"The problem [[1]] a bug."},
        {src:"The gap existed but had not yet caused any problem.", key:"LATENT", text:"The gap [[2]] it caused any problem."},
        {
          src:"Because the code lacked a runtime bounds check, nothing caught the error.",
          key:"ABSENCE",
          text:"Nothing caught the error, given [[3]] runtime bounds check."
        },
        {
          src:"The file was pushed to all customers at once, so staged rollouts were skipped.",
          key:"BYPASSING",
          text:"The file was pushed to all customers at once, [[4]] rollouts."
        },
        {src:"Their value only becomes apparent on days like 19 July.", key:"MAINLY", text:"Their value [[5]] days like 19 July."}
      ],
      answers:{
        "1":["is not merely","isn't merely"],
        "2":["was latent before","had been latent before","remained latent until","was latent until"],
        "3":["the absence of a","the absence of any"],
        "4":["bypassing the staged","thereby bypassing staged","bypassing staged"],
        "5":["is apparent mainly on","becomes apparent mainly on","is mainly apparent on","mainly becomes apparent on"]
      },
      why:{
        "1":{pt:"Not merely — não apenas.", en:"Not merely — not just."},
        "2":{pt:"Be latent — estar latente.", en:"Be latent — exist without effect yet."},
        "3":{pt:"The absence of — a ausência de.", en:"The absence of."},
        "4":{pt:"Oração participial — bypassing (contornando).", en:"Participle clause — bypassing."},
        "5":{pt:"Mainly — principalmente.", en:"Mainly — chiefly."}
      }
    }
  ]
});
