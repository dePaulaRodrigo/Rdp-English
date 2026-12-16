export default {
  set: "crowdstrike-outage", area: "ti", icon: "🟦", order: 161, year: 2024,
  title: "The Update That Stopped the World",
  sub: { pt: "A pane da CrowdStrike, 19 de julho de 2024", en: "The CrowdStrike outage, 19 July 2024" },
  sum: { pt: "Em 19 de julho de 2024, uma atualização com defeito do software de segurança Falcon, da CrowdStrike, derrubou cerca de 8,5 milhões de computadores Windows em todo o mundo. Aeroportos, hospitais e bancos pararam. O texto explica o erro técnico, por que a recuperação foi tão lenta e o que o caso ensina sobre testes, implantação gradual e dependência de poucos fornecedores.", en: "On 19 July 2024, a faulty update to CrowdStrike's Falcon security software crashed about 8.5 million Windows computers around the world. Airports, hospitals and banks came to a halt. The text explains the technical error, why recovery was so slow and what the case teaches about testing, staged rollouts and dependence on a few vendors." },
  tags: ["IT", "TI", "outage", "pane", "CrowdStrike", "Windows", "software update", "atualização", "kernel", "cybersecurity", "segurança da informação", "incident response", "blue screen"],
  pro: "IT professional",
  about: "about the CrowdStrike outage of July 2024",
  vocabCheck: "Check my IT vocabulary: tell me if any term would sound wrong or unusual to an English-speaking IT professional, and suggest the standard term.",
  styleCheck: "Comment on register and style: point out phrases that sound unnatural, too informal or translated from Portuguese, and suggest how a technical report or engineering blog would phrase them.",
  sources: [
    ["CrowdStrike — Remediation and Guidance Hub: Channel File 291 Incident", "https://www.crowdstrike.com/blog/statement-on-falcon-content-update-for-windows-hosts/"],
    ["CrowdStrike — External Technical Root Cause Analysis, Channel File 291 (PDF)", "https://www.crowdstrike.com/wp-content/uploads/2024/08/Channel-File-291-Incident-Root-Cause-Analysis-08.06.2024.pdf"],
    ["Microsoft — Helping our customers through the CrowdStrike outage", "https://blogs.microsoft.com/blog/2024/07/20/helping-our-customers-through-the-crowdstrike-outage/"],
    ["TechTarget — CrowdStrike details errors that led to mass IT outage", "https://www.techtarget.com/searchSecurity/news/366602392/CrowdStrike-details-errors-that-led-to-mass-IT-outage"],
  ],
  levels: {
    A2: {
      text: `
<h2>A bad Friday for computers</h2>
<p>On Friday, 19 July 2024, millions of people turned on their computers at work and saw a blue screen with an error message. The computers restarted, but the same blue screen came back again and again.</p>
<p>Very quickly, the problem was everywhere. Airlines canceled thousands of flights. Some hospitals could not open their patients' records. Banks, supermarkets and TV channels had problems too.</p>
<p>The cause was not a cyberattack. It was an update. CrowdStrike, an American cybersecurity company, sends small updates to its security program, called Falcon, many times a day. That morning, one update had an error. Every Windows computer that received it crashed. Mac and Linux computers did not have the problem.</p>
<p>CrowdStrike removed the bad update after about 80 minutes, but the computers that had crashed could not fix themselves. In many companies, IT workers had to go to each computer and repair it by hand. According to Microsoft, about 8.5 million computers had the problem. It was one of the biggest IT failures in history.</p>`,
      vocab: [["to turn on", "ligar"], ["error message", "mensagem de erro"], ["to restart", "reiniciar"], ["airline", "companhia aérea"], ["to cancel a flight", "cancelar um voo"], ["records", "registros, prontuários"], ["cyberattack", "ataque cibernético"], ["update", "atualização"], ["cybersecurity company", "empresa de segurança cibernética"], ["to crash", "travar, parar de funcionar"], ["to fix", "consertar"], ["by hand", "manualmente"], ["IT failure", "pane de TI"]],
      task: {
        pt: `<p>Escreva de 3 a 5 frases em inglês sobre o texto. Responda: o que aconteceu em 19 de julho de 2024? Qual foi a causa? Por que o conserto demorou?</p><p>Use o passado: <i>saw, crashed, removed, had to</i>.</p>`,
        en: `<p>Write 3 to 5 sentences in English about the text. Answer: what happened on 19 July 2024? What was the cause? Why did the repair take a long time?</p><p>Use the past: <i>saw, crashed, removed, had to</i>.</p>` },
      ex: [
        [
          ["The computers showed a ___ screen.", ["blue", "black", "white"], "A famosa tela azul.", "The famous blue screen."],
          ["Airlines canceled thousands of ___.", ["flights", "tickets", "computers"], "As companhias aéreas cancelaram voos.", "Airlines canceled flights."],
          ["The cause of the problem was ___.", ["an update", "a cyberattack", "a storm"], "Não foi ataque: foi uma atualização com erro.", "It was not an attack: it was a faulty update."],
          ["The problem affected ___ computers.", ["Windows", "Mac", "Linux"], "Mac e Linux não tiveram o problema.", "Mac and Linux did not have the problem."],
          ["Many computers had to be repaired ___.", ["by hand", "automatically", "by Microsoft"], "Os técnicos consertaram um por um.", "IT workers repaired them one by one."]
        ],
        [
          ["When a computer suddenly stops working, it ___.", ["crashes", "updates", "restarts"], "Crash — travar.", "Crash — stop working suddenly."],
          ["A new version of a program that you receive is an ___.", ["update", "error", "record"], "Update — atualização.", "Update — a new version."],
          ["An attack on computers by criminals is a ___.", ["cyberattack", "failure", "message"], "Cyberattack — ataque cibernético.", "Cyberattack — an attack on computer systems."],
          ["To repair something is to ___ it.", ["fix", "cancel", "crash"], "Fix — consertar.", "Fix — repair."],
          ["A company that has planes and sells flights is an ___.", ["airline", "airport", "agency"], "Airline — companhia aérea.", "Airline — a company that operates flights."]
        ],
        { lines: [
            "On 19 July 2024, millions of Windows computers showed a blue [[1]] and restarted again and again.",
            "The cause was a bad [[2]] from CrowdStrike, a [[3]] company.",
            "Airlines [[4]] flights, and hospitals had problems with their records. CrowdStrike removed the update, but IT workers had to [[5]] many computers by [[6]]."
          ],
          bank: ["screen", "update", "cybersecurity", "canceled", "fix", "hand", "virus", "bought", "phone"],
          answers: { 1: "screen", 2: "update", 3: "cybersecurity", 4: "canceled", 5: "fix", 6: "hand" },
          why: {
            1: ["Blue screen — tela azul.", "Blue screen."],
            2: ["A causa foi uma atualização (update).", "The cause was an update."],
            3: ["Cybersecurity company — empresa de segurança cibernética.", "Cybersecurity company."],
            4: ["Cancel, canceled — cancelar (grafia americana com um L).", "Cancel, canceled — American spelling with one L."],
            5: ["Fix — consertar.", "Fix — repair."],
            6: ["By hand — manualmente.", "By hand — manually."]
          } },
        { id: "past-continuous", title: "What Was Happening?",
          ipt: "Escolha a forma certa em cada lacuna: passado contínuo (was/were + -ing) para a ação em andamento, passado simples para a ação que interrompe.",
          ien: "Choose the correct form in each blank: past continuous (was/were + -ing) for the action in progress, past simple for the action that interrupts.",
          lines: [
            "Maria [[1]] an email when her screen turned blue.",
            "The passengers were waiting at the airport when the airline [[2]] their flight.",
            "The doctors [[3]] for a patient's records when the system crashed.",
            "We [[4]] a meeting when all the computers restarted.",
            "While IT workers were fixing the computers, CrowdStrike [[5]] an apology."
          ],
          opts: { 1: ["was writing", "were writing", "wrote"], 2: ["canceled", "was canceling", "cancels"], 3: ["were looking", "was looking", "looked"], 4: ["were having", "was having", "have"], 5: ["published", "was publish", "publishing"] },
          answers: { 1: "was writing", 2: "canceled", 3: "were looking", 4: "were having", 5: "published" },
          why: {
            1: ["Ação em andamento, sujeito singular — was writing.", "Action in progress, singular subject — was writing."],
            2: ["A ação que interrompe vai no passado simples — canceled.", "The interrupting action is in the past simple — canceled."],
            3: ["Sujeito plural — were looking.", "Plural subject — were looking."],
            4: ["We — were having.", "We — were having."],
            5: ["Ação completa no passado simples — published.", "A complete action in the past simple — published."]
          } }
      ]
    },
    B1: {
      text: `
<h2>How one file crashed 8.5 million computers</h2>
<p>At 04:09 UTC on Friday, 19 July 2024, the cybersecurity company CrowdStrike sent a routine update to its Falcon software. Falcon protects computers against attacks, and to do that it runs at the deepest level of the operating system, called the kernel. Within minutes, Windows computers around the world began to show the "blue screen of death" and to restart in an endless loop.</p>
<p>The effects were enormous. Thousands of flights were canceled, hospitals postponed operations, payment systems failed, and some emergency services had to work with pen and paper. Microsoft later estimated that about 8.5 million Windows devices had been affected. That was less than 1% of all Windows machines, but many of them belonged to large organizations that run critical services.</p>
<p>The update was not a new version of the program. It was a small configuration file, known as Channel File 291, with information about new threats. According to CrowdStrike's later investigation, the file expected 21 input fields, but the code that read it provided only 20. When the sensor tried to read the missing field, it accessed memory it should not have touched, and Windows stopped the system to protect itself.</p>
<p>CrowdStrike replaced the faulty file 78 minutes later. However, computers that had already crashed could not download the fix, because they never finished starting up. Technicians often had to start each machine in safe mode and delete the file manually. When disks were encrypted, they also needed a recovery key for every computer.</p>
<p>After the incident, CrowdStrike promised more testing and gradual releases, so that a problem would appear on a small number of machines first instead of on all of them at once.</p>`,
      vocab: [["routine update", "atualização de rotina"], ["operating system", "sistema operacional"], ["kernel", "kernel (núcleo do sistema)"], ["endless loop", "ciclo infinito"], ["to postpone", "adiar"], ["payment system", "sistema de pagamento"], ["device", "dispositivo"], ["critical services", "serviços essenciais"], ["configuration file", "arquivo de configuração"], ["input field", "campo de entrada"], ["memory", "memória"], ["faulty", "com defeito"], ["safe mode", "modo de segurança"], ["encrypted disk", "disco criptografado"], ["recovery key", "chave de recuperação"], ["gradual release", "liberação gradual"]],
      task: {
        pt: `<p>Escreva um parágrafo de 80 a 120 palavras em inglês. Explique, com as suas palavras, por que um arquivo pequeno causou um problema tão grande e por que a recuperação foi lenta. Termine com a sua opinião: as empresas dependem demais de poucos fornecedores de tecnologia?</p><p>Dica: use conectores como <i>because, so, however, as a result</i>.</p>`,
        en: `<p>Write a paragraph of 80 to 120 words in English. Explain, in your own words, why a small file caused such a big problem and why recovery was slow. End with your opinion: do companies depend too much on a few technology vendors?</p><p>Tip: use linking words such as <i>because, so, however, as a result</i>.</p>` },
      ex: [
        [
          ["Falcon runs in the ___ of the operating system.", ["kernel", "browser", "desktop"], "Ele roda no nível mais profundo: o kernel.", "It runs at the deepest level: the kernel."],
          ["The affected computers were less than ___ of all Windows machines.", ["1%", "10%", "50%"], "Menos de 1%, mas em organizações críticas.", "Less than 1%, but in critical organizations."],
          ["Channel File 291 was ___.", ["a small configuration file", "a new version of Windows", "a virus"], "Era um arquivo de configuração sobre ameaças.", "It was a configuration file about threats."],
          ["The code that read the file provided only ___ input fields.", ["20", "21", "291"], "O arquivo esperava 21; o código fornecia 20.", "The file expected 21; the code provided 20."],
          ["Crashed computers could not download the fix because ___.", ["they never finished starting up", "the internet was down", "the fix was too big"], "Eles não terminavam de inicializar.", "They never finished starting up."]
        ],
        { title: "IT Vocabulary in Context",
          lines: [
            "Falcon runs in the [[1]], the deepest level of the operating system.",
            "The computers restarted in an endless [[2]].",
            "The problem was in a [[3]] file, not in the program itself.",
            "The faulty file made the sensor access [[4]] it should not have touched.",
            "To repair a computer, technicians started it in safe [[5]] and deleted the file.",
            "Computers with [[6]] disks also needed a recovery key."
          ],
          bank: ["kernel", "loop", "configuration", "memory", "mode", "encrypted", "browser", "password", "hardware"],
          answers: { 1: "kernel", 2: "loop", 3: "configuration", 4: "memory", 5: "mode", 6: "encrypted" },
          why: {
            1: ["Kernel — núcleo do sistema operacional.", "Kernel — the core of the operating system."],
            2: ["Endless loop — ciclo infinito.", "Endless loop."],
            3: ["Configuration file — arquivo de configuração.", "Configuration file."],
            4: ["Access memory — acessar a memória.", "Access memory."],
            5: ["Safe mode — modo de segurança.", "Safe mode."],
            6: ["Encrypted disk — disco criptografado.", "Encrypted disk."]
          } },
        { lines: [
            "The update was sent as part of a [[1]] process.",
            "The computers restarted [[2]].",
            "The [[3]] of the outage were enormous.",
            "The faulty file was [[4]] 78 minutes later.",
            "Technicians had to delete the file [[5]].",
            "CrowdStrike promised more [[6]] before each update."
          ],
          hint: { 1: "ROUTINELY", 2: "END", 3: "EFFECTIVE", 4: "PLACE", 5: "MANUAL", 6: "TEST" },
          answers: { 1: "routine", 2: "endlessly", 3: "effects", 4: "replaced", 5: "manually", 6: "testing" },
          why: {
            1: ["Adjetivo de routinely — routine.", "Adjective from routinely — routine."],
            2: ["End + -less + -ly — endlessly.", "End + -less + -ly — endlessly."],
            3: ["Substantivo plural — effects.", "Plural noun — effects."],
            4: ["Prefixo re- + place, na passiva — replaced.", "Prefix re- + place, in the passive — replaced."],
            5: ["Advérbio de manual: -LY — manually.", "Adverb from manual: -LY — manually."],
            6: ["Substantivo em -ING — testing.", "Noun in -ING — testing."]
          } },
        [
          ["The fact that Falcon runs in the kernel helps to explain why ___.", ["an error in it could stop the whole system", "it was easy to remove", "Mac computers crashed too"], "Um erro no nível mais profundo derruba tudo.", "An error at the deepest level brings everything down."],
          ["The text mentions that less than 1% of Windows machines were affected in order to show that ___.", ["the impact depended on who used the software", "the problem was small", "Microsoft exaggerated"], "Poucas máquinas, mas em serviços críticos.", "Few machines, but in critical services."],
          ["The mismatch between 21 and 20 fields suggests that ___.", ["the error should have been caught by testing", "the file was attacked by hackers", "Windows had a bug"], "Um descompasso simples que os testes deveriam pegar.", "A simple mismatch that testing should have caught."],
          ["Gradual releases would help because ___.", ["problems would affect only a few machines at first", "updates would be smaller", "computers would not need restarting"], "O problema apareceria primeiro em poucas máquinas.", "The problem would appear on a few machines first."]
        ]
      ]
    },
    B2: {
      text: `
<h2>Anatomy of an outage</h2>
<p>The largest IT outage on record was not caused by a criminal gang or a hostile state, but by a routine content update. At 04:09 UTC on 19 July 2024, CrowdStrike pushed a new version of a configuration file, Channel File 291, to the Falcon sensor installed on millions of Windows machines. Within minutes, those machines began crashing to the "blue screen of death" and, on restarting, crashing again.</p>
<p>The consequences rippled across the globe. Airlines grounded flights, hospitals postponed procedures, broadcasters went off the air and payment systems failed. Microsoft estimated that 8.5 million Windows devices were affected — under 1% of the installed base, but concentrated in the enterprises that keep critical infrastructure running.</p>
<p>CrowdStrike's root cause analysis, published in August, traced the crash to a mismatch. A template type introduced months earlier defined 21 input fields, whereas the code that passed data to the sensor's content interpreter supplied only 20. Earlier channel files had never actually used the 21st field, so the discrepancy had gone unnoticed. The new file did, and when the interpreter tried to read the nonexistent value it performed an out-of-bounds memory read. Because Falcon operates as a kernel-mode driver, the fault brought down the entire operating system. The content validator, which should have rejected the file, contained a logic error that allowed it through.</p>
<p>Although CrowdStrike reverted the file within 78 minutes, recovery took days. A machine stuck in a boot loop cannot receive a remote fix, so administrators had to boot each device into safe mode or a recovery environment and delete the offending file by hand — a process made slower still where disks were protected by BitLocker encryption and every machine required its own recovery key.</p>
<p>The lessons are familiar to any engineer, which is what makes the incident so instructive. Rapid-response content had been deployed to all customers simultaneously, without the staged rollout routinely applied to software releases. CrowdStrike has since committed to canary deployments, additional validation and greater customer control over when updates arrive. The broader debate — about how much access security tools should have to the kernel, and how dependent the world has become on a handful of vendors — remains open.</p>`,
      vocab: [["on record", "já registrado"], ["to push an update", "enviar (publicar) uma atualização"], ["to ripple across", "espalhar-se por"], ["to ground flights", "suspender voos"], ["broadcaster", "emissora"], ["installed base", "base instalada"], ["root cause analysis", "análise de causa raiz"], ["discrepancy", "discrepância"], ["out-of-bounds memory read", "leitura de memória fora dos limites"], ["kernel-mode driver", "driver em modo kernel"], ["content validator", "validador de conteúdo"], ["to revert", "reverter"], ["boot loop", "ciclo de reinicialização"], ["remote fix", "correção remota"], ["offending file", "arquivo problemático"], ["staged rollout", "implantação escalonada"], ["canary deployment", "implantação canário"], ["vendor", "fornecedor"]],
      task: {
        pt: `<p>Escreva de 150 a 200 palavras em inglês, em dois parágrafos.</p><ol><li>Explique, como num relatório técnico curto, a causa da pane e por que a recuperação demorou dias.</li><li>Dê a sua opinião: que prática de engenharia teria evitado ou reduzido o problema? Na sua empresa, essa prática é seguida?</li></ol>`,
        en: `<p>Write 150 to 200 words in English, in two paragraphs.</p><ol><li>Explain, as in a short technical report, what caused the outage and why recovery took days.</li><li>Give your opinion: which engineering practice would have prevented or reduced the problem? Is it followed in your company?</li></ol>` },
      ex: [
        [
          ["The first sentence emphasizes that the outage was ___.", ["not caused by an attack", "caused by Microsoft", "planned in advance"], "Não foi crime nem Estado hostil: foi uma atualização de rotina.", "It was not crime or a hostile state: it was a routine update."],
          ["The discrepancy had gone unnoticed because ___.", ["earlier files never used the 21st field", "nobody read the code", "Windows hid the error"], "Os arquivos anteriores nunca usaram o 21º campo.", "Earlier files never actually used the 21st field."],
          ["The fault crashed the whole operating system because Falcon ___.", ["runs as a kernel-mode driver", "was installed on Linux", "used BitLocker"], "Um erro em modo kernel derruba o sistema inteiro.", "A fault in kernel mode brings down the whole system."],
          ["BitLocker made recovery slower because ___.", ["each machine needed its own key", "it deleted the file automatically", "it blocked safe mode completely"], "Cada máquina precisava da sua chave de recuperação.", "Every machine required its own recovery key."],
          ["According to the author, the incident is instructive because ___.", ["its lessons are already well known to engineers", "nobody had imagined such a problem", "it was solved in minutes"], "As lições são conhecidas; o caso mostra o custo de ignorá-las.", "The lessons are familiar; the case shows the cost of ignoring them."]
        ],
        { lines: [
            "The outage was caused not by a criminal gang [[1]] by a routine update.",
            "Microsoft estimated that 8.5 million devices were affected, [[2]] of them in large enterprises.",
            "The analysis traced the crash [[3]] a mismatch between two pieces of code.",
            "The template defined 21 input fields, [[4]] the code supplied only 20.",
            "Earlier files had never used the 21st field, [[5]] the discrepancy went unnoticed.",
            "A machine stuck [[6]] a boot loop cannot receive a remote fix.",
            "The process was made slower [[7]] where disks were encrypted.",
            "CrowdStrike has [[8]] committed to canary deployments."
          ],
          answers: { 1: "but", 2: ["many", "most"], 3: "to", 4: ["whereas", "while"], 5: "so", 6: "in", 7: "still", 8: "since" },
          why: {
            1: ["Not X but Y — não X, mas Y.", "Not X but Y."],
            2: ["Many/most of them — muitos/a maioria deles.", "Many/most of them."],
            3: ["Trace something to — atribuir a origem a.", "Trace something to — find the origin in."],
            4: ["Contraste — whereas, while.", "Contrast — whereas, while."],
            5: ["Consequência — so.", "Result — so."],
            6: ["Stuck in — preso em.", "Stuck in."],
            7: ["Slower still — mais lento ainda.", "Slower still — even slower."],
            8: ["Has since + particípio — desde então.", "Has since + participle — since then."]
          } },
        { lines: [
            "The update was supposed to be completely [[1]].",
            "The outage caused serious [[2]] to airlines and hospitals.",
            "The mismatch between the two pieces of code was [[3]] for months.",
            "The interpreter tried to read a [[4]] value.",
            "The validator should have [[5]] the file.",
            "All customers received the file [[6]]."
          ],
          hint: { 1: "HARM", 2: "DISRUPT", 3: "DETECT", 4: "EXIST", 5: "REJECTION", 6: "SIMULTANEOUS" },
          answers: { 1: "harmless", 2: ["disruption", "disruptions"], 3: "undetected", 4: "nonexistent", 5: "rejected", 6: "simultaneously" },
          why: {
            1: ["Harm + -less — harmless (inofensivo).", "Harm + -less — harmless."],
            2: ["Substantivo de disrupt: -ION — disruption.", "Noun from disrupt: -ION — disruption."],
            3: ["Prefixo un- + particípio — undetected.", "Prefix un- + participle — undetected."],
            4: ["Prefixo non- + adjetivo — nonexistent.", "Prefix non- + adjective — nonexistent."],
            5: ["Verbo de rejection, no particípio — rejected.", "Verb from rejection, as a participle — rejected."],
            6: ["Advérbio de simultaneous: -LY — simultaneously.", "Adverb from simultaneous: -LY — simultaneously."]
          } },
        { lines: [
            ["A routine update caused the outage, not a criminal gang.", "RESULT", "The outage was [[1]] routine update."],
            ["Nobody noticed the discrepancy for months.", "UNNOTICED", "The discrepancy [[2]] for months."],
            ["The validator should have rejected the file, but it let it through.", "INSTEAD", "The validator let the file through [[3]] it."],
            ["It took days to recover, although the file was reverted in 78 minutes.", "DESPITE", "Recovery took days, [[4]] reverted in 78 minutes."],
            ["Since the incident, CrowdStrike has promised canary deployments.", "COMMITTED", "CrowdStrike [[5]] canary deployments since the incident."]
          ],
          answers: {
            1: ["the result of a"],
            2: ["went unnoticed", "had gone unnoticed", "remained unnoticed"],
            3: ["instead of rejecting"],
            4: ["despite the file being", "despite the file having been"],
            5: ["has committed to", "has been committed to"]
          },
          why: {
            1: ["Be the result of — ser resultado de.", "Be the result of."],
            2: ["Go unnoticed — passar despercebido.", "Go unnoticed."],
            3: ["Instead of + -ing — em vez de.", "Instead of + -ing."],
            4: ["Despite + sujeito + -ing.", "Despite + subject + -ing."],
            5: ["Commit to + substantivo/-ing — comprometer-se com.", "Commit to + noun/-ing."]
          } }
      ]
    },
    C1: {
      text: `
<h2>Monoculture, kernel access and the cost of moving fast</h2>
<p>When a single configuration file can ground flights on several continents, the problem is not merely a bug. The CrowdStrike incident of 19 July 2024 — in which a defective update to the Falcon sensor crashed an estimated 8.5 million Windows devices — has become a reference case in three debates that preceded it: how security software should be engineered, how updates should be released, and how much systemic risk modern economies have quietly accepted by concentrating critical functions on a few platforms.</p>
<p>The technical failure was, in isolation, mundane. CrowdStrike's root cause analysis describes an IPC template type defining 21 input parameters while the integration code supplying the content interpreter provided only 20. Because previously shipped template instances used wildcard matching for the 21st parameter, the gap was latent; Channel File 291 was the first to specify a concrete value, prompting an out-of-bounds read. A logic error in the content validator allowed the file through, and the absence of a runtime array-bounds check meant there was nothing to catch it downstream. Each safeguard failed in a way that was individually unremarkable — which is precisely how serious incidents tend to unfold.</p>
<p>What turned a defect into a global outage was architecture and process. Endpoint security products typically run as kernel-mode drivers, because they must observe and intervene in system activity at the deepest level. That privilege comes at a price: an error that would merely terminate an ordinary application instead halts the operating system. Compounding this, "rapid response content" was treated as data rather than code and therefore pushed to the entire customer base at once, bypassing the staged, canary-style rollouts that are standard for software releases. A fix was available within 78 minutes, yet machines caught in boot loops could not receive it, and remediation devolved into manual work at a scale few IT departments had rehearsed, complicated by BitLocker recovery keys that were sometimes stored on the very systems that had failed.</p>
<p>The aftermath has pulled in competing directions. Microsoft has signalled a desire to move security vendors out of the kernel, a step that might improve stability but which competitors and regulators view with suspicion, given that Microsoft's own products would retain deeper access. Customers, meanwhile, are reconsidering the trade-off between the protection offered by near-instant updates and the operational risk they carry. Perhaps the most uncomfortable lesson concerns monoculture: an ecosystem in which a handful of vendors are installed almost everywhere is efficient in normal times and fragile in exceptional ones. Diversity and redundancy are expensive, and their value is apparent mainly on days like 19 July.</p>`,
      vocab: [["monoculture", "monocultura (homogeneidade tecnológica)"], ["systemic risk", "risco sistêmico"], ["mundane", "banal, trivial"], ["latent", "latente"], ["wildcard matching", "correspondência com curinga"], ["runtime check", "verificação em tempo de execução"], ["downstream", "nas etapas seguintes"], ["safeguard", "salvaguarda, proteção"], ["endpoint security", "segurança de endpoint"], ["to halt", "parar, travar"], ["compounding this", "para agravar"], ["to bypass", "contornar, pular"], ["remediation", "correção, remediação"], ["to devolve into", "degenerar em"], ["to rehearse", "ensaiar, treinar"], ["aftermath", "consequências, rescaldo"], ["trade-off", "compromisso, troca"], ["redundancy", "redundância"]],
      task: {
        pt: `<p>Escreva um ensaio curto, de 250 a 300 palavras, em inglês. Pergunta: depois da pane de 2024, as empresas deveriam trocar velocidade de atualização por estabilidade, mesmo correndo o risco de ficar mais expostas a ataques?</p><p>Apresente os dois lados, use exemplos do texto, considere ao menos um contra-argumento e conclua com uma recomendação clara. Use registro formal.</p>`,
        en: `<p>Write a short essay of 250 to 300 words in English. Question: after the 2024 outage, should companies trade update speed for stability, even at the risk of being more exposed to attacks?</p><p>Present both sides, use examples from the text, address at least one counterargument and end with a clear recommendation. Use a formal register.</p>` },
      about: "on whether companies should trade update speed for stability after the CrowdStrike outage",
      ex: [
        [
          ["The author suggests that the incident ___.", ["illustrated debates that already existed", "started a completely new debate", "was mainly a legal problem"], "Três debates que o precederam.", "Three debates that preceded it."],
          ["Describing the technical failure as \"mundane\" means that it was ___.", ["ordinary in itself", "extremely complex", "impossible to predict"], "Em si, o erro era banal.", "In itself, the error was ordinary."],
          ["According to the text, serious incidents typically result from ___.", ["several small failures combined", "one dramatic mistake", "deliberate sabotage"], "Cada salvaguarda falhou de modo banal.", "Each safeguard failed in an unremarkable way."],
          ["Rapid response content bypassed staged rollouts because it was ___.", ["treated as data rather than code", "too large to test", "sent by Microsoft"], "Era tratado como dado, não como código.", "It was treated as data rather than code."],
          ["Competitors view Microsoft's proposal with suspicion because ___.", ["Microsoft's products would keep deeper access", "it would make Windows slower", "it is technically impossible"], "Os produtos da Microsoft manteriam acesso mais profundo.", "Microsoft's own products would retain deeper access."],
          ["The final paragraph argues that monoculture is ___.", ["efficient normally but fragile in a crisis", "always the safest option", "illegal in most countries"], "Eficiente em tempos normais, frágil nos excepcionais.", "Efficient in normal times, fragile in exceptional ones."]
        ],
        { lines: [
            "The incident has become a reference case in three debates [[1]] preceded it.",
            "Economies have quietly accepted systemic risk [[2]] concentrating critical functions on a few platforms.",
            "Channel File 291 was the first to specify a concrete value, [[3]] an out-of-bounds read.",
            "There was nothing to catch the error further [[4]].",
            "Each safeguard failed in a way that was individually unremarkable, which is [[5]] how serious incidents unfold.",
            "That privilege comes [[6]] a price.",
            "Remediation devolved into manual work [[7]] a scale few departments had rehearsed.",
            "Recovery keys were sometimes stored on the [[8]] systems that had failed."
          ],
          answers: { 1: ["that", "which"], 2: "by", 3: ["prompting", "triggering", "causing"], 4: "downstream", 5: "precisely", 6: "at", 7: "on", 8: "very" },
          why: {
            1: ["Pronome relativo — that, which.", "Relative pronoun — that, which."],
            2: ["By + -ing — ao, por meio de.", "By + -ing — by means of."],
            3: ["Oração participial de consequência — prompting.", "Participle clause of result — prompting."],
            4: ["Further downstream — nas etapas seguintes.", "Further downstream — at a later stage."],
            5: ["Precisely — exatamente.", "Precisely — exactly."],
            6: ["Come at a price — ter um custo.", "Come at a price."],
            7: ["On a scale — numa escala.", "On a scale."],
            8: ["The very + substantivo — justamente os mesmos.", "The very + noun — exactly those."]
          } },
        { lines: [
            "The update [[1]] grounded flights on several continents.",
            "The gap between the two pieces of code remained [[2]] for months.",
            "Each failure was [[3]] unremarkable.",
            "Kernel access gives security tools great [[4]].",
            "Remediation was complicated by [[5]] keys.",
            "Diversity and [[6]] are expensive."
          ],
          hint: { 1: "EFFECT", 2: "NOTICE", 3: "INDIVIDUAL", 4: "PRIVILEGED", 5: "RECOVER", 6: "REDUNDANT" },
          answers: { 1: "effectively", 2: "unnoticed", 3: "individually", 4: "privilege", 5: "recovery", 6: "redundancy" },
          why: {
            1: ["Advérbio de effect: -IVELY — effectively (na prática).", "Adverb from effect: -IVELY — effectively."],
            2: ["Prefixo un- + particípio — unnoticed.", "Prefix un- + participle — unnoticed."],
            3: ["Advérbio de individual: -LY — individually.", "Adverb from individual: -LY — individually."],
            4: ["Substantivo de privileged — privilege.", "Noun from privileged — privilege."],
            5: ["Substantivo de recover: -Y — recovery.", "Noun from recover: -Y — recovery."],
            6: ["Substantivo de redundant: -ANCY — redundancy.", "Noun from redundant: -ANCY — redundancy."]
          } },
        { lines: [
            ["The problem is more than just a bug.", "MERELY", "The problem [[1]] a bug."],
            ["The gap existed but had not yet caused any problem.", "LATENT", "The gap [[2]] it caused any problem."],
            ["Because the code lacked a runtime bounds check, nothing caught the error.", "ABSENCE", "Nothing caught the error, given [[3]] runtime bounds check."],
            ["The file was pushed to all customers at once, so staged rollouts were skipped.", "BYPASSING", "The file was pushed to all customers at once, [[4]] rollouts."],
            ["Their value only becomes apparent on days like 19 July.", "MAINLY", "Their value [[5]] days like 19 July."]
          ],
          answers: {
            1: ["is not merely", "isn't merely"],
            2: ["was latent before", "had been latent before", "remained latent until", "was latent until"],
            3: ["the absence of a", "the absence of any"],
            4: ["bypassing the staged", "thereby bypassing staged", "bypassing staged"],
            5: ["is apparent mainly on", "becomes apparent mainly on", "is mainly apparent on", "mainly becomes apparent on"]
          },
          why: {
            1: ["Not merely — não apenas.", "Not merely — not just."],
            2: ["Be latent — estar latente.", "Be latent — exist without effect yet."],
            3: ["The absence of — a ausência de.", "The absence of."],
            4: ["Oração participial — bypassing (contornando).", "Participle clause — bypassing."],
            5: ["Mainly — principalmente.", "Mainly — chiefly."]
          } }
      ]
    }
  }
};
