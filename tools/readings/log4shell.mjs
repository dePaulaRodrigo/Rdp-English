export default {
  set: "log4shell", area: "ti", icon: "🪵", order: 721, year: 2021,
  title: "The Bug in Everything",
  sub: { pt: "Log4Shell, a falha na biblioteca Log4j (dezembro de 2021)", en: "Log4Shell, the flaw in the Log4j library (December 2021)" },
  sum: { pt: "Em dezembro de 2021, o mundo descobriu uma falha grave no Log4j, uma pequena biblioteca gratuita de registro de eventos usada em milhões de sistemas Java, de servidores de Minecraft a serviços de nuvem. A vulnerabilidade recebeu nota máxima de gravidade e obrigou empresas do mundo todo a correr para atualizar seus sistemas. O texto explica o que aconteceu e o que o caso revelou sobre o software livre mantido por voluntários.", en: "In December 2021, the world discovered a serious flaw in Log4j, a small, free logging library used in millions of Java systems, from Minecraft servers to cloud services. The vulnerability received the maximum severity score and forced companies all over the world to rush to update their systems. The text explains what happened and what the case revealed about open-source software maintained by volunteers." },
  tags: ["IT", "TI", "Log4j", "Log4Shell", "vulnerability", "vulnerabilidade", "cybersecurity", "segurança da informação", "open source", "software livre", "Java", "Apache", "patch", "supply chain"],
  pro: "IT professional",
  about: "about the Log4Shell vulnerability",
  vocabCheck: "Check my IT vocabulary: tell me if any term would sound wrong or unusual to an English-speaking security professional, and suggest the standard term.",
  styleCheck: "Comment on register and style: point out phrases that sound unnatural, too informal or translated from Portuguese, and suggest how an incident report or security blog would phrase them.",
  sources: [
    ["NIST National Vulnerability Database — CVE-2021-44228", "https://nvd.nist.gov/vuln/detail/CVE-2021-44228"],
    ["Apache Logging Services — Log4j Security Vulnerabilities", "https://logging.apache.org/log4j/2.x/security.html"],
    ["CISA — Apache Log4j Vulnerability Guidance", "https://www.cisa.gov/news-events/news/apache-log4j-vulnerability-guidance"],
    ["Cyber Safety Review Board — Review of the December 2021 Log4j Event (2022)", "https://www.cisa.gov/sites/default/files/publications/CSRB-Report-on-Log4-July-11-2022_508.pdf"],
  ],
  levels: {
    A2: {
      text: `
<h2>A small piece of software, a big problem</h2>
<p>Many computer programs keep a "log," a kind of diary. Every time something happens — a user logs in, an error appears — the program writes a line in the log. Programmers often do not write this part themselves. They use a ready-made tool. One very popular tool for programs in Java is called Log4j. It is free, and volunteers maintain it in their free time.</p>
<p>In November 2021, a security expert in China found a serious problem in Log4j. If an attacker sent a special piece of text to a program, and the program wrote it in its log, Log4j could connect to the attacker's computer and run the attacker's code. In other words, a criminal could take control of the system.</p>
<p>The problem was made public on 9 December 2021 and got the name "Log4Shell." It was very dangerous because Log4j was everywhere: in games like Minecraft, in company websites, in cloud services and in many products that people did not even know used it. Experts gave it the highest danger score: 10 out of 10.</p>
<p>IT teams around the world worked day and night, during the Christmas holidays, to find Log4j in their systems and install a new, safe version.</p>`,
      vocab: [["log", "registro (de eventos)"], ["diary", "diário"], ["to log in", "entrar, fazer login"], ["ready-made", "pronto"], ["volunteer", "voluntário"], ["to maintain", "manter (software)"], ["security expert", "especialista em segurança"], ["serious", "grave, sério"], ["attacker", "atacante, invasor"], ["to run code", "executar código"], ["criminal", "criminoso"], ["to take control", "assumir o controle"], ["to make public", "tornar público"], ["dangerous", "perigoso"], ["score", "nota, pontuação"], ["to install", "instalar"]],
      task: {
        pt: `<p>Escreva de 3 a 5 frases em inglês sobre o texto. Responda: o que é o Log4j? Qual era o problema? Por que ele foi tão grave?</p><p>Use o passado e <i>because</i>: <i>It was dangerous because…</i></p>`,
        en: `<p>Write 3 to 5 sentences in English about the text. Answer: what is Log4j? What was the problem? Why was it so serious?</p><p>Use the past and <i>because</i>: <i>It was dangerous because…</i></p>` },
      ex: [
        [
          ["A log is like a ___ for a program.", ["diary", "password", "game"], "Como um diário.", "Like a diary."],
          ["Log4j is maintained by ___.", ["volunteers", "the government", "Minecraft"], "Por voluntários.", "By volunteers."],
          ["With the problem, an attacker could ___.", ["take control of the system", "only read the log", "turn off the internet"], "Assumir o controle do sistema.", "Take control of the system."],
          ["The problem was made public in ___.", ["December 2021", "November 2022", "January 2020"], "Em 9 de dezembro de 2021.", "On 9 December 2021."],
          ["Experts gave Log4Shell a danger score of ___.", ["10 out of 10", "5 out of 10", "1 out of 10"], "Nota máxima: 10.", "The maximum: 10."]
        ],
        [
          ["A person who works without payment is a ___.", ["volunteer", "criminal", "expert"], "Volunteer — voluntário.", "Volunteer."],
          ["Someone who tries to break into a computer system is an ___.", ["attacker", "user", "programmer"], "Attacker — invasor.", "Attacker."],
          ["Something that can cause harm is ___.", ["dangerous", "ready-made", "free"], "Dangerous — perigoso.", "Dangerous."],
          ["To put a new program on your computer is to ___ it.", ["install", "log", "maintain"], "Install — instalar.", "Install."],
          ["To enter a system with your name and password is to log ___.", ["in", "on", "at"], "Log in — fazer login.", "Log in."]
        ],
        { lines: [
            "Many programs keep a [[1]] of everything that happens.",
            "Log4j is a free tool that [[2]] maintain in their free time.",
            "In 2021, an expert found a [[3]] problem in it.",
            "An [[4]] could take [[5]] of a system with a special piece of text.",
            "IT teams worked day and night to [[6]] a safe version."
          ],
          bank: ["log", "volunteers", "serious", "attacker", "control", "install", "small", "doctors", "delete"],
          answers: { 1: "log", 2: "volunteers", 3: "serious", 4: "attacker", 5: "control", 6: "install" },
          why: {
            1: ["Keep a log — manter um registro.", "Keep a log."],
            2: ["Volunteers — voluntários.", "Volunteers."],
            3: ["Serious problem — problema grave.", "Serious problem."],
            4: ["Attacker — invasor.", "Attacker."],
            5: ["Take control — assumir o controle.", "Take control."],
            6: ["Install — instalar.", "Install."]
          } },
        { id: "first-conditional", title: "If… Then…",
          ipt: "Escolha a forma certa para completar as frases condicionais (if + presente, will + verbo).",
          ien: "Choose the correct form to complete the conditional sentences (if + present, will + verb).",
          lines: [
            "If a program [[1]] an old version of Log4j, it is in danger.",
            "If an attacker sends the special text, Log4j [[2]] to the attacker's computer.",
            "If you [[3]] the new version, the problem disappears.",
            "If companies don't update, criminals [[4]] their systems.",
            "If we [[5]] volunteers, open-source tools will be safer."
          ],
          opts: { 1: ["uses", "will use", "used"], 2: ["will connect", "connects to will", "connected"], 3: ["install", "will install", "installing"], 4: ["will attack", "attack will", "attacked"], 5: ["support", "will support", "supported"] },
          answers: { 1: "uses", 2: "will connect", 3: "install", 4: "will attack", 5: "support" },
          why: {
            1: ["Depois de if, presente simples — uses.", "After if, present simple — uses."],
            2: ["Resultado — will + verbo.", "Result — will + verb."],
            3: ["Depois de if, presente — install.", "After if, present — install."],
            4: ["Resultado — will attack.", "Result — will attack."],
            5: ["Depois de if, presente — support.", "After if, present — support."]
          } }
      ]
    },
    B1: {
      text: `
<h2>How a logging library shook the internet</h2>
<p>Almost every serious application records what it is doing in log files, which help developers find errors and investigate incidents. In the Java world, one of the most popular tools for this job is Log4j, an open-source library managed by the Apache Software Foundation and maintained mostly by a handful of volunteers.</p>
<p>On 24 November 2021, a security researcher from Alibaba Cloud privately reported a flaw to the Apache team. Log4j had a feature called "lookups," which allowed it to replace certain text patterns in a log message with information — in some cases, information obtained from another server. Because many applications log whatever users type, such as names, search terms or browser details, an attacker could include a malicious pattern in that data. When Log4j processed it, it could contact a server controlled by the attacker and load code from it. The result was remote code execution: the attacker could run programs on the victim's machine.</p>
<p>The vulnerability, officially CVE-2021-44228 and soon nicknamed "Log4Shell," became public on 9 December 2021. It received the maximum severity score of 10.0. Attacks began almost immediately; some of the first demonstrations involved Minecraft servers, where simply typing a message in the chat could trigger the flaw.</p>
<p>The hardest part was not fixing Log4j itself. The Apache volunteers released several patched versions within days. The real difficulty was finding it. Log4j was often buried inside other software, as a dependency of a dependency, so many organizations did not know whether they were affected. A US government review later concluded that vulnerable versions would remain in use for years. The case made one problem very visible: critical infrastructure depends on free software that is often maintained by unpaid people.</p>`,
      vocab: [["application", "aplicação, aplicativo"], ["log file", "arquivo de log"], ["to investigate", "investigar"], ["incident", "incidente"], ["open-source library", "biblioteca de código aberto"], ["a handful of", "um punhado de"], ["researcher", "pesquisador"], ["flaw", "falha"], ["feature", "recurso, funcionalidade"], ["pattern", "padrão"], ["malicious", "malicioso"], ["remote code execution", "execução remota de código"], ["victim", "vítima"], ["vulnerability", "vulnerabilidade"], ["severity score", "nota de gravidade"], ["to trigger", "acionar, disparar"], ["patched version", "versão corrigida"], ["buried", "enterrado, escondido"], ["dependency", "dependência"], ["unpaid", "não remunerado"]],
      task: {
        pt: `<p>Escreva um parágrafo de 80 a 120 palavras em inglês. Explique, com as suas palavras, por que o mais difícil no caso Log4Shell não foi corrigir a falha, mas encontrá-la. Termine com a sua opinião: grandes empresas que usam software livre deveriam pagar quem o mantém?</p><p>Dica: use conectores como <i>because, so, however, in my opinion</i>.</p>`,
        en: `<p>Write a paragraph of 80 to 120 words in English. Explain, in your own words, why the hardest part of the Log4Shell case was not fixing the flaw but finding it. End with your opinion: should big companies that use free software pay the people who maintain it?</p><p>Tip: use linking words such as <i>because, so, however, in my opinion</i>.</p>` },
      ex: [
        [
          ["Log4j is maintained mostly by ___.", ["a few volunteers", "a large paid team", "Alibaba Cloud"], "Por poucos voluntários.", "By a handful of volunteers."],
          ["The flaw was related to a feature called ___.", ["lookups", "patches", "dependencies"], "O recurso de lookups.", "The lookups feature."],
          ["The attack was possible because many applications ___.", ["log whatever users type", "have no passwords", "use Minecraft"], "Registram o que os usuários digitam.", "They log whatever users type."],
          ["\"Remote code execution\" means an attacker can ___.", ["run programs on the victim's machine", "only read emails", "slow down the internet"], "Executar programas na máquina da vítima.", "Run programs on the victim's machine."],
          ["Many organizations did not know if they were affected because Log4j was ___.", ["hidden inside other software", "very expensive", "a new program"], "Escondido dentro de outros softwares.", "Hidden inside other software."]
        ],
        { title: "Security Vocabulary in Context",
          lines: [
            "Logs help developers investigate [[1]].",
            "A researcher privately reported a [[2]] to the Apache team.",
            "An attacker could include a [[3]] pattern in the data.",
            "Typing a message in the chat could [[4]] the flaw.",
            "The volunteers released [[5]] versions within days.",
            "Log4j was often a [[6]] of another program."
          ],
          bank: ["incidents", "flaw", "malicious", "trigger", "patched", "dependency", "holidays", "friendly", "delete"],
          answers: { 1: "incidents", 2: "flaw", 3: "malicious", 4: "trigger", 5: "patched", 6: "dependency" },
          why: {
            1: ["Investigate incidents — investigar incidentes.", "Investigate incidents."],
            2: ["Flaw — falha.", "Flaw."],
            3: ["Malicious — malicioso.", "Malicious."],
            4: ["Trigger — acionar.", "Trigger."],
            5: ["Patched — corrigido.", "Patched."],
            6: ["Dependency — dependência.", "Dependency."]
          } },
        { lines: [
            "The flaw was reported [[1]] to the Apache team.",
            "The attacker's code could run [[2]].",
            "Log4Shell was a very serious [[3]].",
            "It received the maximum [[4]] score.",
            "Many organizations did not know if they were [[5]].",
            "The maintainers were mostly [[6]] volunteers."
          ],
          hint: { 1: "PRIVATE", 2: "REMOTE", 3: "VULNERABLE", 4: "SEVERE", 5: "AFFECT", 6: "PAY" },
          answers: { 1: "privately", 2: "remotely", 3: "vulnerability", 4: "severity", 5: "affected", 6: "unpaid" },
          why: {
            1: ["Advérbio — privately.", "Adverb — privately."],
            2: ["Advérbio — remotely.", "Adverb — remotely."],
            3: ["Substantivo de vulnerable — vulnerability.", "Noun from vulnerable — vulnerability."],
            4: ["Substantivo de severe — severity.", "Noun from severe — severity."],
            5: ["Particípio — affected.", "Participle — affected."],
            6: ["Un- + paid — unpaid.", "Un- + paid — unpaid."]
          } },
        [
          ["The fact that the flaw was reported privately suggests that the researcher ___.", ["wanted to give the team time to fix it", "wanted to attack companies", "did not care"], "Para dar tempo de corrigir.", "To give time for a fix."],
          ["The Minecraft example shows that the flaw was ___.", ["very easy to trigger", "only a problem for games", "impossible to use"], "Muito fácil de acionar.", "Very easy to trigger."],
          ["\"A dependency of a dependency\" suggests that ___.", ["software is built from many layers of other software", "Log4j was very large", "Java is a dangerous language"], "Software é feito de camadas de outros softwares.", "Software is built in layers."],
          ["The last sentence points to a problem of ___.", ["funding and responsibility", "programming languages", "internet speed"], "Financiamento e responsabilidade.", "Funding and responsibility."]
        ]
      ]
    },
    B2: {
      text: `
<h2>Anatomy of a supply-chain crisis</h2>
<p>Few vulnerabilities have combined severity, ease of exploitation and ubiquity as completely as Log4Shell. The flaw, tracked as CVE-2021-44228, lay in Log4j 2, a Java logging library maintained under the Apache Software Foundation and embedded, directly or indirectly, in an enormous range of commercial and open-source products. It was reported privately to Apache on 24 November 2021 by a researcher on Alibaba Cloud's security team, and disclosed publicly on 9 December, by which point exploitation had apparently already begun.</p>
<p>The root cause was a feature rather than a coding slip. Log4j supported "message lookups," which interpolated special expressions found within logged strings. One lookup type allowed the library to query naming and directory services over the network, and in vulnerable configurations a response from an attacker-controlled server could cause the application to load and execute remote code. Since applications routinely log untrusted input — user agents, usernames, form fields — an attacker often needed nothing more than to get a crafted string written to a log. No authentication was required, and the target did not need to be directly exposed to the internet: the string could travel through several systems before reaching a vulnerable logger.</p>
<p>Remediation exposed a deeper problem. Apache's volunteers shipped fixes rapidly, issuing several releases in December as further weaknesses surfaced. But many organizations could not answer a basic question: where do we use Log4j? The library was frequently a transitive dependency, bundled several layers deep inside vendor products, and few companies maintained an inventory of their software components. Security teams spent the holiday season scanning systems, querying suppliers and applying temporary mitigations.</p>
<p>In July 2022, the US Cyber Safety Review Board described Log4Shell as an "endemic" vulnerability that would remain in systems for a decade or longer. Its report urged wider use of software bills of materials (SBOMs) and greater investment in the security of open-source projects on which critical infrastructure silently depends.</p>`,
      vocab: [["ease of exploitation", "facilidade de exploração"], ["ubiquity", "onipresença"], ["to track", "rastrear, catalogar"], ["to disclose", "divulgar"], ["coding slip", "deslize de programação"], ["to interpolate", "interpolar, inserir"], ["logged string", "texto registrado"], ["naming and directory services", "serviços de nomes e diretórios"], ["attacker-controlled", "controlado pelo invasor"], ["untrusted input", "entrada não confiável"], ["user agent", "agente de usuário (identificação do navegador)"], ["crafted string", "texto manipulado"], ["authentication", "autenticação"], ["remediation", "correção, remediação"], ["to ship a fix", "liberar uma correção"], ["transitive dependency", "dependência transitiva"], ["vendor", "fornecedor"], ["inventory", "inventário"], ["mitigation", "mitigação"], ["endemic", "endêmico"], ["software bill of materials (SBOM)", "lista de componentes de software"]],
      task: {
        pt: `<p>Escreva de 150 a 200 palavras em inglês, em dois parágrafos.</p><ol><li>Explique, como num relatório de incidente, por que o Log4Shell foi tão grave e por que a correção foi demorada nas empresas.</li><li>Recomende duas práticas que uma equipe de TI deveria adotar para estar mais bem preparada para o próximo caso parecido.</li></ol>`,
        en: `<p>Write 150 to 200 words in English, in two paragraphs.</p><ol><li>Explain, as in an incident report, why Log4Shell was so serious and why remediation took so long in companies.</li><li>Recommend two practices an IT team should adopt to be better prepared for the next similar case.</li></ol>` },
      ex: [
        [
          ["The first sentence says Log4Shell combined severity, ease of exploitation and ___.", ["ubiquity", "low cost", "secrecy"], "Onipresença.", "Ubiquity."],
          ["According to the text, the root cause was ___.", ["a feature rather than a coding slip", "a typing error", "a hardware problem"], "Um recurso, não um deslize.", "A feature, not a slip."],
          ["An attacker often only needed to ___.", ["get a crafted string written to a log", "steal a password", "access the building"], "Fazer um texto ir parar num log.", "Get a crafted string logged."],
          ["Many companies struggled because they ___.", ["did not know where they used Log4j", "could not download fixes", "had no internet"], "Não sabiam onde usavam o Log4j.", "They did not know where they used Log4j."],
          ["The review board recommended ___.", ["software bills of materials", "banning open source", "stopping Java"], "Listas de componentes (SBOMs).", "Software bills of materials."]
        ],
        { lines: [
            "The flaw lay [[1]] Log4j 2, a Java logging library.",
            "It was disclosed on 9 December, by [[2]] point exploitation had already begun.",
            "The root cause was a feature rather [[3]] a coding slip.",
            "[[4]] applications routinely log untrusted input, the attack was easy.",
            "An attacker often needed nothing more [[5]] to get a string written to a log.",
            "The string could travel through several systems before [[6]] a vulnerable logger.",
            "Fixes were issued as further weaknesses surfaced, [[7]] many organizations could not find the library.",
            "Infrastructure silently depends [[8]] open-source projects."
          ],
          answers: { 1: "in", 2: "which", 3: "than", 4: ["Since", "Because", "As"], 5: "than", 6: "reaching", 7: ["but", "yet"], 8: "on" },
          why: {
            1: ["Lie in — estar em.", "Lie in."],
            2: ["By which point — momento em que.", "By which point."],
            3: ["Rather than.", "Rather than."],
            4: ["Causa — since, because, as.", "Reason — since, because, as."],
            5: ["Nothing more than — nada além de.", "Nothing more than."],
            6: ["Before + -ing.", "Before + -ing."],
            7: ["Contraste — but, yet.", "Contrast — but, yet."],
            8: ["Depend on — depender de.", "Depend on."]
          } },
        { lines: [
            "Few flaws have been as [[1]] as Log4Shell.",
            "The flaw was [[2]] on 9 December.",
            "Applications log [[3]] input from users.",
            "No [[4]] was required for the attack.",
            "Security teams applied temporary [[5]].",
            "The board urged greater [[6]] in open-source security."
          ],
          hint: { 1: "UBIQUITY", 2: "CLOSE", 3: "TRUST", 4: "AUTHENTIC", 5: "MITIGATE", 6: "INVEST" },
          answers: { 1: "ubiquitous", 2: "disclosed", 3: "untrusted", 4: "authentication", 5: "mitigations", 6: "investment" },
          why: {
            1: ["Adjetivo de ubiquity — ubiquitous.", "Adjective from ubiquity — ubiquitous."],
            2: ["Dis- + close, no particípio — disclosed.", "Dis- + close, participle — disclosed."],
            3: ["Un- + trusted — untrusted.", "Un- + trusted — untrusted."],
            4: ["Authentic → authenticate → authentication.", "Authentic → authenticate → authentication."],
            5: ["Substantivo plural de mitigate — mitigations.", "Plural noun from mitigate — mitigations."],
            6: ["Substantivo de invest: -MENT — investment.", "Noun from invest: -MENT — investment."]
          } },
        { lines: [
            ["The problem was caused by a feature, not by a coding slip.", "RATHER", "The root cause was a feature [[1]] coding slip."],
            ["Exploitation had already begun when the flaw was disclosed.", "BY", "The flaw was disclosed on 9 December, [[2]] exploitation had already begun."],
            ["The attacker only had to get a crafted string written to a log.", "NOTHING", "The attacker needed [[3]] get a crafted string written to a log."],
            ["Few companies had a list of their software components.", "INVENTORY", "Few companies maintained [[4]] software components."],
            ["Log4Shell will stay in systems for a decade or more.", "REMAIN", "Log4Shell [[5]] systems for a decade or more."]
          ],
          answers: {
            1: ["rather than a"],
            2: ["by which point", "by which time"],
            3: ["nothing more than to", "nothing other than to"],
            4: ["an inventory of their"],
            5: ["will remain in", "is going to remain in"]
          },
          why: {
            1: ["Rather than.", "Rather than."],
            2: ["By which point/time.", "By which point/time."],
            3: ["Nothing more than to + verbo.", "Nothing more than to + verb."],
            4: ["An inventory of — um inventário de.", "An inventory of."],
            5: ["Remain in — permanecer em.", "Remain in."]
          } }
      ]
    },
    C1: {
      text: `
<h2>Log4Shell and the economics of invisible infrastructure</h2>
<p>Security incidents are usually narrated as stories of attackers and defenders. Log4Shell is better understood as a story about dependency. The vulnerability disclosed on 9 December 2021 in Apache Log4j 2 — a ubiquitous Java logging library — was technically serious, earning the maximum CVSS score of 10.0, but its lasting significance lies in what the response revealed about how modern software is assembled, maintained and paid for.</p>
<p>The flaw arose from functionality that had been added deliberately years earlier. Log4j's message lookups evaluated expressions embedded in logged data, and one lookup type could retrieve objects through network directory services. Because logging untrusted input is a near-universal practice, any channel through which an attacker could inject text — a username field, an HTTP header, a chat message — potentially became a path to remote code execution, without authentication and often several systems removed from the point of entry. The design was not careless in isolation; it reflected an era in which flexibility was prized and the threat model for a logging utility seemed modest. In aggregate, across millions of deployments, it amounted to a vast and invisible attack surface.</p>
<p>Patching the library was the easy part. Apache's maintainers, a small group working largely without pay, issued successive releases within weeks as related weaknesses emerged. The protracted phase was discovery. Log4j typically entered products as a transitive dependency, nested inside frameworks and vendor appliances, and most organizations lacked any systematic record of their software components. Many therefore spent weeks determining exposure, relying on scanners, vendor advisories and improvised mitigations, while threat actors probed for unpatched systems.</p>
<p>The US Cyber Safety Review Board's 2022 assessment, which judged the vulnerability "endemic," drew two policy lessons that have since gained traction. The first concerns transparency: software bills of materials would allow organizations to answer, in hours rather than weeks, whether a given component is present. The second concerns sustainability. Open-source projects underpin commercial software worth trillions of dollars, yet many depend on the discretionary effort of a few individuals. Log4Shell did not create that asymmetry; it merely demonstrated, at considerable cost, what it can mean when an essential piece of infrastructure is everyone's dependency and no one's responsibility.</p>`,
      vocab: [["to narrate", "narrar"], ["to assemble", "montar"], ["CVSS score", "nota CVSS (gravidade)"], ["to arise from", "surgir de"], ["to evaluate an expression", "avaliar uma expressão"], ["to retrieve", "recuperar, obter"], ["near-universal", "quase universal"], ["to inject", "injetar"], ["HTTP header", "cabeçalho HTTP"], ["point of entry", "ponto de entrada"], ["in isolation", "isoladamente"], ["to be prized", "ser valorizado"], ["threat model", "modelo de ameaça"], ["in aggregate", "no conjunto"], ["attack surface", "superfície de ataque"], ["protracted", "prolongado"], ["nested", "aninhado"], ["vendor appliance", "equipamento de fornecedor"], ["advisory", "boletim, alerta"], ["threat actor", "agente de ameaça"], ["to gain traction", "ganhar força"], ["to underpin", "sustentar"], ["discretionary", "voluntário, discricionário"], ["asymmetry", "assimetria"]],
      task: {
        pt: `<p>Escreva um ensaio curto, de 250 a 300 palavras, em inglês. Pergunta: quem deveria ser responsável pela segurança de bibliotecas de código aberto usadas por empresas do mundo todo — os voluntários, as empresas que as usam ou os governos?</p><p>Apresente as posições, use o caso Log4Shell como exemplo, considere ao menos um contra-argumento e conclua com uma posição clara. Use registro formal.</p>`,
        en: `<p>Write a short essay of 250 to 300 words in English. Question: who should be responsible for the security of open-source libraries used by companies worldwide — the volunteers, the companies that use them or governments?</p><p>Present the positions, use Log4Shell as an example, address at least one counterargument and end with a clear position. Use a formal register.</p>` },
      about: "on who should be responsible for the security of open-source software",
      ex: [
        [
          ["The author suggests that Log4Shell is best seen as a story about ___.", ["dependency", "a single criminal group", "a hardware failure"], "Uma história sobre dependência.", "A story about dependency."],
          ["According to the text, the design of lookups was ___.", ["reasonable in isolation but dangerous in aggregate", "obviously careless", "added by attackers"], "Razoável isoladamente, perigoso no conjunto.", "Reasonable in isolation, dangerous in aggregate."],
          ["\"Several systems removed from the point of entry\" means the vulnerable logger ___.", ["could be far from where the text entered", "was removed from the system", "was not connected to the internet at all"], "Podia estar longe de onde o texto entrou.", "It could be far from the entry point."],
          ["The longest phase of the response was ___.", ["finding where Log4j was used", "writing the patch", "reporting the flaw"], "Descobrir onde estava o Log4j.", "Discovering where Log4j was used."],
          ["SBOMs are presented as a solution to the problem of ___.", ["transparency", "funding", "speed of patching"], "Transparência.", "Transparency."],
          ["The last sentence implies that open-source infrastructure suffers from ___.", ["shared use but no clear responsibility", "too many paid maintainers", "excessive regulation"], "Dependência de todos, responsabilidade de ninguém.", "Everyone's dependency, no one's responsibility."]
        ],
        { lines: [
            "Log4Shell is better understood [[1]] a story about dependency.",
            "Its lasting significance lies [[2]] what the response revealed.",
            "The flaw arose [[3]] functionality added deliberately years earlier.",
            "The design reflected an era [[4]] which flexibility was prized.",
            "[[5]] aggregate, it amounted to a vast attack surface.",
            "Organizations relied [[6]] scanners and vendor advisories.",
            "SBOMs would allow organizations to answer in hours rather [[7]] weeks.",
            "Log4Shell did not create that asymmetry; it [[8]] demonstrated it."
          ],
          answers: { 1: "as", 2: "in", 3: "from", 4: "in", 5: "In", 6: "on", 7: "than", 8: ["merely", "simply", "only"] },
          why: {
            1: ["Be understood as — ser entendido como.", "Be understood as."],
            2: ["Lie in — residir em.", "Lie in."],
            3: ["Arise from — surgir de.", "Arise from."],
            4: ["An era in which — uma época em que.", "An era in which."],
            5: ["In aggregate — no conjunto.", "In aggregate."],
            6: ["Rely on — depender de.", "Rely on."],
            7: ["Rather than.", "Rather than."],
            8: ["Merely — apenas.", "Merely."]
          } },
        { lines: [
            "Log4j is a [[1]] Java logging library.",
            "The vulnerability became [[2]] in many systems.",
            "Logging untrusted input is a near-[[3]] practice.",
            "The discovery phase was [[4]] and costly.",
            "Open-source projects need long-term [[5]].",
            "The case revealed an [[6]] between use and responsibility."
          ],
          hint: { 1: "UBIQUITY", 2: "ENDEMIC", 3: "UNIVERSE", 4: "PROTRACT", 5: "SUSTAIN", 6: "SYMMETRY" },
          answers: { 1: "ubiquitous", 2: "endemic", 3: "universal", 4: "protracted", 5: "sustainability", 6: "asymmetry" },
          why: {
            1: ["Adjetivo de ubiquity — ubiquitous.", "Adjective from ubiquity — ubiquitous."],
            2: ["Adjetivo — endemic.", "Adjective — endemic."],
            3: ["Adjetivo de universe — universal.", "Adjective from universe — universal."],
            4: ["Particípio adjetivo — protracted.", "Participial adjective — protracted."],
            5: ["Sustain → sustainable → sustainability.", "Sustain → sustainable → sustainability."],
            6: ["A- + symmetry — asymmetry.", "A- + symmetry — asymmetry."]
          } },
        { lines: [
            ["It is better to see Log4Shell as a story about dependency.", "UNDERSTOOD", "Log4Shell [[1]] a story about dependency."],
            ["The flaw came from functionality added on purpose years earlier.", "AROSE", "The flaw [[2]] added deliberately years earlier."],
            ["Considered together, these deployments formed a vast attack surface.", "AGGREGATE", "[[3]], these deployments formed a vast attack surface."],
            ["Most organizations did not have a systematic record of their components.", "LACKED", "Most organizations [[4]] record of their components."],
            ["Log4Shell only showed the asymmetry; it did not create it.", "MERELY", "Log4Shell did not create the asymmetry; [[5]] it."]
          ],
          answers: {
            1: ["is better understood as"],
            2: ["arose from functionality"],
            3: ["Considered in aggregate", "Taken in aggregate", "Viewed in aggregate"],
            4: ["lacked a systematic", "lacked any systematic"],
            5: ["it merely demonstrated", "it merely showed", "it merely revealed"]
          },
          why: {
            1: ["Be better understood as.", "Be better understood as."],
            2: ["Arise from — surgir de.", "Arise from."],
            3: ["In aggregate — no conjunto.", "In aggregate."],
            4: ["Lack + objeto — não ter.", "Lack + object."],
            5: ["Merely + verbo — apenas.", "Merely + verb."]
          } }
      ]
    }
  }
};
