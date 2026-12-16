export default {
  set: "spotify-squads", area: "vida-corporativa", icon: "🎧", order: 871, year: 2012,
  title: "Squads, Tribes and Guilds",
  sub: { pt: "O \"modelo Spotify\" de organizar equipes (2012) e por que copiá-lo é difícil", en: "The \"Spotify model\" for organizing teams (2012) and why copying it is hard" },
  sum: { pt: "Em 2012, dois coaches do Spotify publicaram um texto curto explicando como a empresa organizava suas equipes de tecnologia: pequenos \"squads\" autônomos, agrupados em \"tribes\", ligados por \"chapters\" e \"guilds\". O texto ficou famoso, e muitas empresas, inclusive bancos e varejistas, copiaram os nomes. Mas os próprios autores avisaram que era uma foto de um momento, não uma receita. O texto mostra o que o modelo propunha e por que copiá-lo dá errado com frequência.", en: "In 2012, two Spotify coaches published a short paper explaining how the company organized its technology teams: small autonomous \"squads\", grouped into \"tribes\", connected by \"chapters\" and \"guilds\". The paper became famous, and many companies, including banks and retailers, copied the names. But the authors themselves warned that it was a snapshot of a moment, not a recipe. The text shows what the model proposed and why copying it often goes wrong." },
  tags: ["corporate life", "vida corporativa", "Spotify", "agile", "ágil", "squads", "tribes", "organizational structure", "estrutura organizacional", "autonomy", "autonomia", "teams", "equipes", "management", "gestão"],
  pro: "corporate professional",
  about: "about the Spotify model of squads and tribes",
  vocabCheck: "Check my workplace and agile vocabulary: tell me if any term would sound wrong or unusual to an English-speaking manager or agile coach, and suggest the standard term.",
  styleCheck: "Comment on register and style: point out phrases that sound unnatural, too informal or translated from Portuguese, and suggest how a business publication would phrase them.",
  sources: [
    ["Henrik Kniberg & Anders Ivarsson — Scaling Agile @ Spotify with Tribes, Squads, Chapters & Guilds (2012)", "https://www.slideshare.net/slideshow/scalingagilespotify/15236965"],
    ["Atlassian — Discover the Spotify model", "https://www.atlassian.com/agile/agile-at-scale/spotify"],
    ["LogRocket — What is the Spotify model?", "https://blog.logrocket.com/product-management/what-is-the-spotify-model-agile"],
  ],
  levels: {
    A2: {
      text: `
<h2>Small teams in a big company</h2>
<p>Spotify is a music streaming company from Sweden. In 2012, it was growing very fast. It had more than 30 technology teams in three cities. How can a big company work fast, like a small one?</p>
<p>That year, two Spotify coaches, Henrik Kniberg and Anders Ivarsson, wrote a short paper about how the company organized its teams. They used some new names.</p>
<p>A "squad" is a small team, usually of fewer than ten people. Each squad works on one part of the app, for example search, and decides how to do its work. A "tribe" is a group of squads that work in related areas. A "chapter" is a group of people with the same skill, like all the testers in a tribe. A "guild" is a group of people from the whole company who share an interest, like web design.</p>
<p>The paper became very famous, and many companies copied the names. But the authors said it was only a picture of Spotify at one moment, not a recipe for everyone. Some companies changed the names of their teams, but not the way they worked, and nothing improved.</p>`,
      vocab: [["streaming", "streaming (transmissão)"], ["to grow", "crescer"], ["coach", "coach, treinador"], ["paper", "artigo, documento"], ["to organize", "organizar"], ["fewer than", "menos de"], ["part", "parte"], ["to decide", "decidir"], ["related", "relacionado"], ["skill", "habilidade"], ["tester", "testador"], ["whole", "inteiro"], ["to share", "compartilhar"], ["famous", "famoso"], ["to copy", "copiar"], ["recipe", "receita"], ["to improve", "melhorar"]],
      task: {
        pt: `<p>Escreva de 3 a 5 frases em inglês sobre o texto. Explique com as suas palavras o que são um squad, uma tribe e uma guild. Diga se você gostaria de trabalhar num squad e por quê.</p><p>Use o presente simples: <i>works, decides, shares</i>.</p>`,
        en: `<p>Write 3 to 5 sentences in English about the text. Explain in your own words what a squad, a tribe and a guild are. Say if you would like to work in a squad and why.</p><p>Use the present simple: <i>works, decides, shares</i>.</p>` },
      ex: [
        [
          ["In 2012, Spotify had more than 30 teams in ___.", ["three cities", "one city", "ten countries"], "Três cidades.", "Three cities."],
          ["A squad is ___.", ["a small team", "a group of tribes", "a city office"], "Uma equipe pequena.", "A small team."],
          ["A squad decides ___.", ["how to do its work", "the company's salaries", "the price of the app"], "Como fazer o trabalho.", "How to do its work."],
          ["A guild is a group of people who ___.", ["share an interest across the company", "work in the same squad", "are all managers"], "Compartilham um interesse em toda a empresa.", "Share an interest across the company."],
          ["The authors said the paper was ___.", ["a picture of one moment", "a recipe for everyone", "a secret plan"], "Uma foto de um momento.", "A picture of one moment."]
        ],
        [
          ["A short written document about a topic is a ___.", ["paper", "squad", "guild"], "Paper — documento.", "Paper."],
          ["Something you can do well is a ___.", ["skill", "recipe", "city"], "Skill — habilidade.", "Skill."],
          ["Instructions for cooking something are a ___.", ["recipe", "tribe", "paper"], "Recipe — receita.", "Recipe."],
          ["To become better is to ___.", ["improve", "copy", "grow up"], "Improve — melhorar.", "Improve."],
          ["Areas that are connected are ___.", ["related", "famous", "whole"], "Related — relacionadas.", "Related."]
        ],
        { lines: [
            "In 2012, Spotify was [[1]] very fast.",
            "Two coaches wrote a short [[2]].",
            "A squad usually has [[3]] than ten people.",
            "A chapter is a group of people with the same [[4]].",
            "Many companies [[5]] the names.",
            "But copying the names did not [[6]] anything."
          ],
          bank: ["growing", "paper", "fewer", "skill", "copied", "improve", "more", "song", "forgot"],
          answers: { 1: "growing", 2: "paper", 3: "fewer", 4: "skill", 5: "copied", 6: "improve" },
          why: {
            1: ["Was growing — estava crescendo.", "Was growing."],
            2: ["Paper — documento.", "Paper."],
            3: ["Fewer than — menos de.", "Fewer than."],
            4: ["Skill — habilidade.", "Skill."],
            5: ["Copied — copiaram.", "Copied."],
            6: ["Improve — melhorar.", "Improve."]
          } },
        { id: "there-is-are", title: "There Is, There Are",
          ipt: "Escolha a forma certa: there is (singular), there are (plural), there was ou there were (passado).",
          ien: "Choose the correct form: there is (singular), there are (plural), there was or there were (past).",
          lines: [
            "In 2012, [[1]] more than 30 teams at Spotify.",
            "In a squad, [[2]] usually fewer than ten people.",
            "In each tribe, [[3]] a leader.",
            "In 2012, [[4]] a famous paper about Spotify.",
            "Today, [[5]] many companies with \"squads\"."
          ],
          opts: { 1: ["there were", "there was", "there are"], 2: ["there are", "there is", "there were"], 3: ["there is", "there are", "there were"], 4: ["there was", "there were", "there is"], 5: ["there are", "there is", "there was"] },
          answers: { 1: "there were", 2: "there are", 3: "there is", 4: "there was", 5: "there are" },
          why: {
            1: ["Passado, plural — there were.", "Past, plural — there were."],
            2: ["Presente, plural — there are.", "Present, plural — there are."],
            3: ["Presente, singular — there is.", "Present, singular — there is."],
            4: ["Passado, singular — there was.", "Past, singular — there was."],
            5: ["Presente, plural — there are.", "Present, plural — there are."]
          } }
      ]
    },
    B1: {
      text: `
<h2>The Spotify model</h2>
<p>When a startup grows into a large company, it often becomes slower. Decisions need more approvals, teams depend on each other, and people lose the sense of ownership they had at the beginning. In 2012, Spotify, the Swedish music streaming service, was facing this challenge: it had grown to more than 30 development teams in Stockholm, Gothenburg and New York.</p>
<p>In October of that year, two agile coaches, Henrik Kniberg and Anders Ivarsson, published a 14-page paper called "Scaling Agile @ Spotify". It described how the company was trying to stay fast while growing. The basic unit was the squad, a small, cross-functional team — developers, testers, designers — with a long-term mission, such as improving search, and the freedom to choose its own working methods. Squads working in related areas formed a tribe, which the authors said should ideally have fewer than about 100 people. Within a tribe, people with the same skill formed a chapter, led by a line manager who took care of their professional development. Finally, guilds were informal communities that anyone in the company could join to share knowledge about a topic.</p>
<p>The paper, and two popular videos that followed, made the "Spotify model" famous. Companies in many industries, including large banks, reorganized their staff into squads and tribes, hoping to become as agile as a tech company.</p>
<p>The results were mixed. The authors had warned that the paper was a snapshot of one company at one moment, not a framework to copy. Former Spotify employees later said that even at Spotify the model was never fully implemented as described, and that it changed over time. Experts point out that the names are the easy part: what made the system work was a culture of trust, autonomy and alignment around clear goals. Companies that copied the structure without that culture often ended up with the same old hierarchy under new labels.</p>`,
      vocab: [["approval", "aprovação"], ["to depend on", "depender de"], ["sense of ownership", "senso de responsabilidade (de dono)"], ["challenge", "desafio"], ["development team", "equipe de desenvolvimento"], ["agile coach", "coach ágil"], ["to scale", "escalar, crescer"], ["basic unit", "unidade básica"], ["cross-functional", "multifuncional"], ["mission", "missão"], ["working method", "método de trabalho"], ["line manager", "gestor direto"], ["informal", "informal"], ["to reorganize", "reorganizar"], ["mixed results", "resultados mistos"], ["snapshot", "retrato, foto instantânea"], ["framework", "estrutura, modelo pronto"], ["to implement", "implementar"], ["alignment", "alinhamento"], ["hierarchy", "hierarquia"]],
      task: {
        pt: `<p>Escreva um parágrafo de 80 a 120 palavras em inglês. Explique, com as suas palavras, como o modelo Spotify organizava as equipes e por que muitas empresas não conseguiram copiá-lo. Termine com a sua opinião: é possível copiar a cultura de outra empresa? Por quê?</p><p>Dica: use conectores como <i>because, however, for example, as a result</i>.</p>`,
        en: `<p>Write a paragraph of 80 to 120 words in English. Explain, in your own words, how the Spotify model organized teams and why many companies could not copy it. End with your opinion: is it possible to copy another company's culture? Why?</p><p>Tip: use linking words such as <i>because, however, for example, as a result</i>.</p>` },
      ex: [
        [
          ["Growing companies often become slower because ___.", ["decisions need more approvals", "they have too much money", "they hire fewer people"], "Decisões precisam de mais aprovações.", "Decisions need more approvals."],
          ["A squad is cross-functional, which means it ___.", ["includes people with different skills", "has only developers", "works in many countries"], "Inclui pessoas com habilidades diferentes.", "It includes people with different skills."],
          ["A chapter's line manager is responsible for ___.", ["people's professional development", "the company's budget", "choosing the music"], "O desenvolvimento profissional.", "Professional development."],
          ["The authors described the paper as ___.", ["a snapshot, not a framework", "a complete framework", "a legal document"], "Um retrato, não um modelo pronto.", "A snapshot, not a framework."],
          ["According to experts, the system worked because of ___.", ["a culture of trust and autonomy", "the names of the teams", "the size of the offices"], "Uma cultura de confiança e autonomia.", "A culture of trust and autonomy."]
        ],
        { title: "Workplace Vocabulary in Context",
          lines: [
            "Large companies need more [[1]] for decisions.",
            "People can lose their sense of [[2]].",
            "A squad is a small, cross-[[3]] team.",
            "Each squad has a long-term [[4]].",
            "The paper was a [[5]] of one moment.",
            "Some companies kept the old [[6]] under new labels."
          ],
          bank: ["approvals", "ownership", "functional", "mission", "snapshot", "hierarchy", "holidays", "recipe", "salary"],
          answers: { 1: "approvals", 2: "ownership", 3: "functional", 4: "mission", 5: "snapshot", 6: "hierarchy" },
          why: {
            1: ["Approvals — aprovações.", "Approvals."],
            2: ["Sense of ownership — senso de dono.", "Sense of ownership."],
            3: ["Cross-functional — multifuncional.", "Cross-functional."],
            4: ["Mission — missão.", "Mission."],
            5: ["Snapshot — retrato.", "Snapshot."],
            6: ["Hierarchy — hierarquia.", "Hierarchy."]
          } },
        { lines: [
            "Squads have a lot of [[1]] to choose their methods.",
            "Many companies tried to become more [[2]].",
            "The model was never fully [[3]].",
            "Guilds are [[4]] communities.",
            "Teams need [[5]] around clear goals.",
            "Spotify's [[6]] changed over time."
          ],
          hint: { 1: "FREE", 2: "AGILITY", 3: "IMPLEMENT", 4: "FORMAL", 5: "ALIGN", 6: "ORGANIZE" },
          answers: { 1: "freedom", 2: "agile", 3: "implemented", 4: "informal", 5: "alignment", 6: "organization" },
          why: {
            1: ["Substantivo de free — freedom.", "Noun from free — freedom."],
            2: ["Adjetivo — agile.", "Adjective — agile."],
            3: ["Particípio — implemented.", "Past participle — implemented."],
            4: ["In- + formal — informal.", "In- + formal — informal."],
            5: ["Substantivo — alignment.", "Noun — alignment."],
            6: ["Substantivo — organization.", "Noun — organization."]
          } },
        [
          ["Tribes were kept under about 100 people probably because ___.", ["people can only know a limited number of colleagues", "offices were small", "the law required it"], "As pessoas só conhecem um número limitado de colegas.", "People can only know a limited number of colleagues."],
          ["Banks copied the model mainly because they wanted to ___.", ["work like tech companies", "sell music", "hire coaches only"], "Trabalhar como empresas de tecnologia.", "Work like tech companies."],
          ["\"The names are the easy part\" suggests that ___.", ["changing behavior is harder than changing labels", "names are useless", "Spotify chose bad names"], "Mudar comportamento é mais difícil que mudar nomes.", "Changing behavior is harder than changing labels."],
          ["The story suggests that good practices ___.", ["depend on context", "work everywhere", "never change"], "Dependem do contexto.", "They depend on context."]
        ]
      ]
    },
    B2: {
      text: `
<h2>The model that wasn't a model</h2>
<p>Few documents in modern management have travelled as far as a 14-page paper published in October 2012 by two Spotify coaches, Henrik Kniberg and Anders Ivarsson. "Scaling Agile @ Spotify" set out to describe how a fast-growing company with more than 30 teams across three cities was trying to preserve the speed and autonomy of a startup. Within a few years, its vocabulary of squads, tribes, chapters and guilds had been adopted by organizations ranging from software firms to large banks.</p>
<p>The structure itself is easy to summarize. Squads are small, cross-functional teams with a long-term mission and considerable freedom over how they work. Related squads are grouped into tribes, kept small enough — ideally under about a hundred people — for members to know one another. Chapters cut across squads, grouping people with the same specialism under a line manager responsible for their development, while guilds are voluntary, company-wide communities of interest. The design attempts to resolve a perennial tension: teams aligned around products tend to lose technical consistency, while teams aligned around disciplines tend to lose speed.</p>
<p>What the structure could not capture was the context that made it workable. The authors repeatedly stressed that the paper described a moment, not a method, and that Spotify's arrangements were constantly evolving. Several former employees later went further, saying that parts of the model had never functioned as neatly as the paper suggested — that autonomous squads sometimes struggled to coordinate, and that the matrix of chapters and squads left questions of accountability unresolved.</p>
<p>The organizations that benefited most from the paper appear to have treated it as a source of ideas rather than a blueprint. Those that struggled often did the reverse: they renamed departments as tribes and teams as squads while leaving decision rights, budgets and reporting lines untouched. Autonomy that exists only on an organizational chart, critics note, is not autonomy at all — and a reorganization that changes labels without changing behavior can consume enormous energy while delivering very little.</p>`,
      vocab: [["to travel far", "ir longe, espalhar-se"], ["to preserve", "preservar"], ["to adopt", "adotar"], ["to summarize", "resumir"], ["considerable", "considerável"], ["to cut across", "atravessar, perpassar"], ["specialism", "especialidade"], ["voluntary", "voluntário"], ["community of interest", "comunidade de interesse"], ["perennial", "perene, recorrente"], ["tension", "tensão"], ["consistency", "consistência"], ["workable", "viável"], ["to stress", "enfatizar"], ["neatly", "de forma organizada"], ["matrix", "matriz"], ["accountability", "responsabilização"], ["blueprint", "planta, modelo detalhado"], ["decision rights", "poder de decisão"], ["reporting line", "linha de subordinação"]],
      task: {
        pt: `<p>Escreva de 150 a 200 palavras em inglês, em dois parágrafos.</p><ol><li>Explique, como num relatório para a diretoria, o que o modelo Spotify propunha e que problema ele tentava resolver.</li><li>Recomende como uma empresa tradicional poderia aproveitar as ideias do modelo sem cair na armadilha de apenas trocar nomes.</li></ol>`,
        en: `<p>Write 150 to 200 words in English, in two paragraphs.</p><ol><li>Explain, as in a report for the board, what the Spotify model proposed and what problem it tried to solve.</li><li>Recommend how a traditional company could use the model's ideas without falling into the trap of just changing names.</li></ol>` },
      ex: [
        [
          ["The 2012 paper aimed to describe how Spotify ___.", ["kept startup speed while growing", "sold music", "hired coaches"], "Mantinha a velocidade de startup ao crescer.", "Kept startup speed while growing."],
          ["Chapters \"cut across squads\" means that they ___.", ["group people with the same skill from different squads", "replace squads", "are outside the company"], "Agrupam pessoas da mesma especialidade de squads diferentes.", "They group same-skill people across squads."],
          ["The \"perennial tension\" is between ___.", ["speed and technical consistency", "salary and bonus", "music and software"], "Velocidade e consistência técnica.", "Speed and technical consistency."],
          ["Former employees said the model ___.", ["never worked as neatly as described", "worked perfectly", "was secret"], "Nunca funcionou tão bem quanto descrito.", "It never worked as neatly as described."],
          ["Companies that struggled tended to ___.", ["rename units without changing decision rights", "treat the paper as a source of ideas", "hire Spotify staff"], "Renomear sem mudar o poder de decisão.", "Rename units without changing decision rights."]
        ],
        { lines: [
            "Few documents have travelled [[1]] far as this paper.",
            "Its vocabulary had been adopted by organizations ranging [[2]] software firms to banks.",
            "Tribes are kept small enough [[3]] members to know one another.",
            "Teams aligned around products tend [[4]] lose consistency.",
            "The paper described a moment, [[5]] a method.",
            "Some former employees went [[6]], saying parts never worked.",
            "They treated it as a source of ideas rather than a [[7]].",
            "Autonomy that exists only on a chart is not autonomy [[8]] all."
          ],
          answers: { 1: "as", 2: "from", 3: "for", 4: "to", 5: "not", 6: "further", 7: "blueprint", 8: "at" },
          why: {
            1: ["As far as.", "As far as."],
            2: ["Ranging from X to Y.", "Ranging from X to Y."],
            3: ["Enough for + pessoa + to.", "Enough for someone to."],
            4: ["Tend to.", "Tend to."],
            5: ["X, not Y.", "X, not Y."],
            6: ["Go further — ir além.", "Go further."],
            7: ["Blueprint — modelo detalhado.", "Blueprint."],
            8: ["Not at all.", "Not at all."]
          } },
        { lines: [
            "Squads enjoy [[1]] freedom over their methods.",
            "Guilds are entirely [[2]].",
            "Product teams can lose technical [[3]].",
            "The structure was only [[4]] in its original context.",
            "Questions of accountability remained [[5]].",
            "Many reorganizations were [[6]] and costly."
          ],
          hint: { 1: "CONSIDER", 2: "VOLUNTEER", 3: "CONSISTENT", 4: "WORK", 5: "RESOLVE", 6: "EFFECT" },
          answers: { 1: "considerable", 2: "voluntary", 3: "consistency", 4: "workable", 5: "unresolved", 6: "ineffective" },
          why: {
            1: ["Adjetivo — considerable.", "Adjective — considerable."],
            2: ["Adjetivo — voluntary.", "Adjective — voluntary."],
            3: ["Substantivo — consistency.", "Noun — consistency."],
            4: ["Work + -able — workable.", "Work + -able — workable."],
            5: ["Un- + resolved — unresolved.", "Un- + resolved."],
            6: ["In- + effective — ineffective.", "In- + effective."]
          } },
        { lines: [
            ["Few management documents have spread as widely as this paper.", "TRAVELLED", "Few management documents have [[1]] this paper."],
            ["Chapters run across several squads.", "CUT", "Chapters [[2]] squads."],
            ["The authors emphasized that the paper described a moment.", "STRESSED", "The authors [[3]] the paper described a moment."],
            ["Some ex-employees said even more: parts never worked.", "FURTHER", "Some ex-employees [[4]]: parts never worked."],
            ["They used it as a source of ideas, not as a blueprint.", "RATHER", "They used it as a source of ideas [[5]] blueprint."]
          ],
          answers: {
            1: ["travelled as far as"],
            2: ["cut across"],
            3: ["stressed that"],
            4: ["went further"],
            5: ["rather than a", "rather than as a"]
          },
          why: {
            1: ["Travel as far as.", "Travel as far as."],
            2: ["Cut across — perpassar.", "Cut across."],
            3: ["Stress that — enfatizar que.", "Stress that."],
            4: ["Go further — ir além.", "Go further."],
            5: ["Rather than.", "Rather than."]
          } }
      ]
    },
    C1: {
      text: `
<h2>Copying Spotify: the limits of organizational imitation</h2>
<p>Management history is littered with practices that worked in one organization and disappointed in others, and the so-called Spotify model offers an unusually clear case. In October 2012, two agile coaches at the company, Henrik Kniberg and Anders Ivarsson, published a short paper describing how Spotify, then running more than 30 development teams across three cities, was attempting to scale without sacrificing the autonomy and pace of its early years. They did not present it as a prescription. Within a few years, nonetheless, its terminology had become something close to an industry standard, adopted by banks, telecoms and retailers seeking to emulate a technology company.</p>
<p>The arrangement the paper described was an attempt to manage a familiar trade-off. Organizing teams around products or user-facing missions maximizes speed and ownership but tends to fragment technical practice; organizing them around disciplines preserves expertise and standards but slows delivery and diffuses responsibility. Spotify's answer was a matrix weighted towards delivery: autonomous, cross-functional squads, clustered into tribes small enough to sustain personal familiarity, intersected by chapters that grouped specialists under a line manager and by guilds through which knowledge circulated voluntarily across the company.</p>
<p>The difficulty lay in what the diagram omitted. The structure presupposed a particular culture — high trust, tolerance of local variation, and leadership that aligned squads through shared objectives rather than detailed instruction — as well as an engineering infrastructure that allowed teams to release independently. Accounts from former employees suggest that even at Spotify the model was aspirational in places and in constant flux, with recurring tensions over coordination and over who was ultimately accountable for what.</p>
<p>Imitators frequently inverted the original logic. Adopting the vocabulary was cheap; redistributing authority was not. Organizations that relabelled departments as tribes while retaining centralized budgets, approval chains and reporting lines acquired the appearance of autonomy without its substance, often at considerable cost in disruption. The broader lesson is not that the Spotify model was flawed, but that organizational designs are solutions to specific problems under specific conditions. Transplanted without those conditions, they are less likely to take root than to be quietly rejected by the host.</p>`,
      vocab: [["to be littered with", "estar repleto de"], ["prescription", "prescrição, receita"], ["nonetheless", "ainda assim"], ["to emulate", "imitar, emular"], ["trade-off", "compromisso, troca"], ["user-facing", "voltado ao usuário"], ["to fragment", "fragmentar"], ["to diffuse responsibility", "diluir a responsabilidade"], ["weighted towards", "com peso maior em"], ["to cluster", "agrupar"], ["to intersect", "cruzar"], ["to presuppose", "pressupor"], ["local variation", "variação local"], ["aspirational", "aspiracional, idealizado"], ["in flux", "em mudança constante"], ["to invert", "inverter"], ["to relabel", "rebatizar"], ["substance", "substância, essência"], ["disruption", "perturbação, ruptura"], ["to transplant", "transplantar"], ["to take root", "criar raízes"]],
      task: {
        pt: `<p>Escreva um ensaio curto, de 250 a 300 palavras, em inglês. Pergunta: empresas devem copiar modelos de gestão de empresas de sucesso? Em que condições isso funciona e quando é um erro?</p><p>Apresente os dois lados, use o caso Spotify como exemplo, considere ao menos um contra-argumento e conclua com uma posição clara. Use registro formal.</p>`,
        en: `<p>Write a short essay of 250 to 300 words in English. Question: should companies copy the management models of successful companies? Under what conditions does this work, and when is it a mistake?</p><p>Present both sides, use the Spotify case as an example, address at least one counterargument and end with a clear position. Use a formal register.</p>` },
      about: "on whether companies should copy successful management models",
      ex: [
        [
          ["The author presents the Spotify model as an example of ___.", ["a practice that disappointed when copied", "a failed company", "a legal standard"], "Uma prática que decepcionou ao ser copiada.", "A practice that disappointed when copied."],
          ["Organizing around products tends to ___.", ["fragment technical practice", "slow delivery", "preserve standards"], "Fragmentar a prática técnica.", "Fragment technical practice."],
          ["Spotify's matrix was \"weighted towards delivery\", meaning that ___.", ["squads were the primary unit", "chapters had most power", "guilds were mandatory"], "Os squads eram a unidade principal.", "Squads were the primary unit."],
          ["According to the text, the model presupposed ___.", ["high trust and independent releases", "strict central control", "large tribes"], "Alta confiança e lançamentos independentes.", "High trust and independent releases."],
          ["Imitators \"inverted the original logic\" by ___.", ["adopting names but keeping central control", "giving squads too much budget", "abolishing tribes"], "Adotando nomes e mantendo o controle central.", "Adopting names but keeping central control."],
          ["The final metaphor compares a copied design to ___.", ["a transplant that the host may reject", "a seed that always grows", "a machine part"], "Um transplante que pode ser rejeitado.", "A transplant the host may reject."]
        ],
        { lines: [
            "Management history is littered [[1]] practices that disappointed.",
            "They did not present it [[2]] a prescription.",
            "Its terminology became something close [[3]] an industry standard.",
            "Organizing around disciplines slows delivery and diffuses [[4]].",
            "Tribes were small enough to sustain personal [[5]].",
            "Leaders aligned squads through shared objectives rather [[6]] detailed instruction.",
            "The model was in constant [[7]].",
            "Designs are less likely to take root [[8]] to be rejected."
          ],
          answers: { 1: "with", 2: "as", 3: "to", 4: "responsibility", 5: "familiarity", 6: "than", 7: "flux", 8: "than" },
          why: {
            1: ["Littered with.", "Littered with."],
            2: ["Present as.", "Present as."],
            3: ["Close to.", "Close to."],
            4: ["Diffuse responsibility.", "Diffuse responsibility."],
            5: ["Personal familiarity.", "Personal familiarity."],
            6: ["Rather than.", "Rather than."],
            7: ["In flux.", "In flux."],
            8: ["Less likely X than Y.", "Less likely X than Y."]
          } },
        { lines: [
            "Many firms sought to [[1]] a technology company.",
            "Product teams can cause technical [[2]].",
            "The model was [[3]] in places.",
            "Squads could release [[4]].",
            "The [[5]] of authority was costly.",
            "Many reorganizations caused serious [[6]]."
          ],
          hint: { 1: "EMULATION", 2: "FRAGMENT", 3: "ASPIRE", 4: "DEPEND", 5: "DISTRIBUTE", 6: "DISRUPT" },
          answers: { 1: "emulate", 2: "fragmentation", 3: "aspirational", 4: "independently", 5: "redistribution", 6: "disruption" },
          why: {
            1: ["Verbo — emulate.", "Verb — emulate."],
            2: ["Substantivo — fragmentation.", "Noun — fragmentation."],
            3: ["Adjetivo — aspirational.", "Adjective — aspirational."],
            4: ["In- + dependent + -ly — independently.", "Adverb — independently."],
            5: ["Re- + distribution — redistribution.", "Re- + distribution."],
            6: ["Substantivo — disruption.", "Noun — disruption."]
          } },
        { lines: [
            ["Management history is full of practices that disappointed elsewhere.", "LITTERED", "Management history [[1]] practices that disappointed elsewhere."],
            ["Its terminology became almost an industry standard.", "CLOSE", "Its terminology became [[2]] an industry standard."],
            ["The structure assumed a particular culture.", "PRESUPPOSED", "The structure [[3]] culture."],
            ["Even at Spotify, the model kept changing.", "FLUX", "Even at Spotify, the model was [[4]]."],
            ["Copied designs are more likely to be rejected than to take root.", "LESS", "Copied designs are [[5]] take root than to be rejected."]
          ],
          answers: {
            1: ["is littered with"],
            2: ["something close to"],
            3: ["presupposed a particular"],
            4: ["in constant flux"],
            5: ["less likely to"]
          },
          why: {
            1: ["Be littered with.", "Be littered with."],
            2: ["Something close to — algo próximo de.", "Something close to."],
            3: ["Presuppose — pressupor.", "Presuppose."],
            4: ["In constant flux.", "In constant flux."],
            5: ["Less likely to.", "Less likely to."]
          } }
      ]
    }
  }
};
