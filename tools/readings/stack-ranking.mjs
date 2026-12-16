export default {
  set: "stack-ranking", area: "vida-corporativa", icon: "📉", order: 861, year: 2013,
  title: "No More Curve",
  sub: { pt: "Microsoft abandona o ranqueamento forçado de funcionários (2013)", en: "Microsoft drops the forced ranking of employees (2013)" },
  sum: { pt: "Durante anos, os gestores da Microsoft eram obrigados a classificar os funcionários numa curva: uma parte tinha de receber nota alta, e outra parte, nota baixa, mesmo que a equipe inteira fosse boa. O sistema, chamado stack ranking, foi acusado de criar competição entre colegas e atrapalhar a inovação. Em novembro de 2013, a empresa acabou com ele. O texto explica como o sistema funcionava e o que veio no lugar.", en: "For years, Microsoft managers had to rank employees on a curve: some had to receive a high rating and some a low one, even if the whole team was good. The system, called stack ranking, was blamed for creating competition between colleagues and hurting innovation. In November 2013, the company ended it. The text explains how the system worked and what replaced it." },
  tags: ["corporate life", "vida corporativa", "performance review", "avaliação de desempenho", "Microsoft", "stack ranking", "ranqueamento forçado", "HR", "RH", "management", "gestão", "teamwork", "trabalho em equipe", "feedback", "corporate culture"],
  pro: "corporate professional",
  about: "about Microsoft ending stack ranking",
  vocabCheck: "Check my HR and management vocabulary: tell me if any term would sound wrong or unusual to an English-speaking HR professional, and suggest the standard term.",
  styleCheck: "Comment on register and style: point out phrases that sound unnatural, too informal or translated from Portuguese, and suggest how a business publication would phrase them.",
  sources: [
    ["CNN Money — Microsoft kills employee-ranking system (2013)", "https://money.cnn.com/2013/11/13/technology/enterprise/microsoft-stack-ranking/index.html"],
    ["PCWorld — Microsoft abandons employee-ranking system (2013)", "https://www.pcworld.com/article/448621/microsoft-abandons-employeeranking-system.html"],
    ["SHRM — 'Stack Ranking' Ends at Microsoft, Generating Heated Debate (2013)", "https://www.shrm.org/topics-tools/news/benefits-compensation/stack-ranking-ends-microsoft-generating-heated-debate"],
    ["The Register — Microsoft kills stack ranking reviews (2013)", "https://www.theregister.co.uk/2013/11/12/microsoft_kills_stack_ranking_reviews/"],
  ],
  levels: {
    A2: {
      text: `
<h2>The end of a ranking</h2>
<p>Every year, companies check how well their employees work. This is called a performance review. At Microsoft, for many years, the reviews followed a special rule called "stack ranking".</p>
<p>Here is how it worked. In each team, the manager had to put the employees in order, from best to worst. A small number of people got the best rating, and some people always got a bad rating. It didn't matter if the whole team did an excellent job: someone had to be at the bottom. People with bad ratings got smaller bonuses, and some lost their jobs.</p>
<p>Many employees hated the system. Colleagues competed against each other instead of helping each other. Some people didn't want to work with the best colleagues, because they didn't want to look worse next to them.</p>
<p>On November 12, 2013, Microsoft's head of human resources, Lisa Brummel, sent an email to all employees. The message was simple: "no more curve" and "no more ratings". From then on, managers talked more often with employees and gave more attention to teamwork.</p>`,
      vocab: [["to check", "verificar"], ["performance review", "avaliação de desempenho"], ["rule", "regra"], ["manager", "gerente, gestor"], ["in order", "em ordem"], ["rating", "nota, avaliação"], ["to matter", "importar"], ["the whole team", "a equipe inteira"], ["at the bottom", "em último lugar"], ["bonus", "bônus"], ["to lose a job", "perder o emprego"], ["to hate", "odiar"], ["colleague", "colega"], ["to compete", "competir"], ["human resources", "recursos humanos"], ["teamwork", "trabalho em equipe"]],
      task: {
        pt: `<p>Escreva de 3 a 5 frases em inglês sobre o texto. Responda: como funcionava o stack ranking? Por que os funcionários não gostavam dele? O que mudou em 2013?</p><p>Use o passado: <i>had to, got, hated, sent</i>.</p>`,
        en: `<p>Write 3 to 5 sentences in English about the text. Answer: how did stack ranking work? Why didn't employees like it? What changed in 2013?</p><p>Use the past: <i>had to, got, hated, sent</i>.</p>` },
      ex: [
        [
          ["A performance review checks ___.", ["how well employees work", "how much a product costs", "how big an office is"], "Como os funcionários trabalham.", "How well employees work."],
          ["In stack ranking, managers had to ___.", ["put employees in order", "give everyone the same rating", "choose new products"], "Colocar os funcionários em ordem.", "Put employees in order."],
          ["Even in an excellent team, ___.", ["someone had to get a bad rating", "everyone got a bonus", "nobody was ranked"], "Alguém tinha de ficar com nota ruim.", "Someone had to get a bad rating."],
          ["Because of the system, colleagues ___.", ["competed against each other", "helped each other more", "worked less"], "Competiam entre si.", "They competed against each other."],
          ["In 2013, Microsoft decided to have ___.", ["no more ratings", "more ratings", "no managers"], "Não ter mais notas.", "No more ratings."]
        ],
        [
          ["The person who leads a team is the ___.", ["manager", "colleague", "customer"], "Manager — gestor.", "Manager."],
          ["Extra money for good work is a ___.", ["bonus", "rule", "rating"], "Bonus — bônus.", "Bonus."],
          ["A person you work with is a ___.", ["colleague", "rule", "review"], "Colleague — colega.", "Colleague."],
          ["The last position in a list is at the ___.", ["bottom", "top", "middle"], "At the bottom — em último.", "At the bottom."],
          ["The department that hires and supports employees is human ___.", ["resources", "ratings", "rules"], "Human resources — RH.", "Human resources."]
        ],
        { lines: [
            "Every year, employees had a performance [[1]].",
            "The [[2]] had to rank everyone in the team.",
            "Some people always got a bad [[3]].",
            "Colleagues [[4]] against each other.",
            "Lisa Brummel sent an [[5]] to all employees.",
            "After 2013, Microsoft gave more attention to [[6]]."
          ],
          bank: ["review", "manager", "rating", "competed", "email", "teamwork", "holiday", "helped", "letter"],
          answers: { 1: "review", 2: "manager", 3: "rating", 4: "competed", 5: "email", 6: "teamwork" },
          why: {
            1: ["Performance review — avaliação de desempenho.", "Performance review."],
            2: ["Manager — gestor.", "Manager."],
            3: ["Rating — nota.", "Rating."],
            4: ["Competed — competiram.", "Competed."],
            5: ["An email — um e-mail.", "An email."],
            6: ["Teamwork — trabalho em equipe.", "Teamwork."]
          } },
        { id: "each-other", title: "Each Other, Themselves, Instead Of",
          ipt: "Escolha a forma certa: each other (um ao outro), themselves (eles mesmos) ou instead of (em vez de).",
          ien: "Choose the correct form: each other (one another), themselves (their own selves) or instead of (in place of).",
          lines: [
            "Colleagues competed against [[1]].",
            "They competed [[2]] helping each other.",
            "Some employees only thought about [[3]].",
            "Good teams help [[4]].",
            "Now managers talk with employees [[5]] ranking them."
          ],
          opts: { 1: ["each other", "themselves", "instead of"], 2: ["instead of", "each other", "themselves"], 3: ["themselves", "each other", "instead of"], 4: ["each other", "instead of", "themself"], 5: ["instead of", "each other", "themselves"] },
          answers: { 1: "each other", 2: "instead of", 3: "themselves", 4: "each other", 5: "instead of" },
          why: {
            1: ["Um contra o outro — each other.", "One against another — each other."],
            2: ["Em vez de — instead of.", "In place of — instead of."],
            3: ["Neles mesmos — themselves.", "Their own selves — themselves."],
            4: ["Um ao outro — each other.", "One another — each other."],
            5: ["Em vez de — instead of.", "In place of — instead of."]
          } }
      ]
    },
    B1: {
      text: `
<h2>Why Microsoft stopped ranking its people</h2>
<p>Performance reviews are a normal part of corporate life, but the method matters. For years, Microsoft used a system known as stack ranking, which was popularized by General Electric in the 1980s under the name "vitality curve". The idea was to reward the best employees and remove the weakest ones, keeping the company energetic and competitive.</p>
<p>In practice, managers had to distribute ratings according to a fixed curve. In each group, only a certain percentage of employees could receive the top rating, and a certain percentage had to receive the lowest, no matter how well the group had performed. Ratings decided bonuses, pay rises, stock awards and promotions, and employees at the bottom were often pushed out of the company.</p>
<p>Critics said the system damaged the culture. Because people were compared with their own teammates, it discouraged cooperation: helping a colleague could mean losing your place in the ranking. Some engineers avoided joining strong teams, and many people spent more time managing their image than doing their work. In 2012, a famous article in Vanity Fair described the period as "Microsoft's lost decade" and named stack ranking as one of the main causes.</p>
<p>On November 12, 2013, Lisa Brummel, Microsoft's head of human resources, announced in an email that the system was ending immediately. There would be "no more curve" and "no more ratings". Instead, managers would have more frequent conversations with employees about their growth, and rewards would consider how people contributed to their colleagues' success as well as their own results. A few months later, the company had a new CEO, Satya Nadella, who made collaboration a central part of Microsoft's culture.</p>`,
      vocab: [["corporate life", "vida corporativa"], ["to popularize", "popularizar"], ["to reward", "recompensar"], ["energetic", "energético, dinâmico"], ["in practice", "na prática"], ["to distribute", "distribuir"], ["fixed curve", "curva fixa"], ["no matter how", "não importa o quanto"], ["pay rise", "aumento de salário"], ["stock award", "concessão de ações"], ["promotion", "promoção"], ["to push out", "forçar a saída"], ["to damage", "prejudicar"], ["to discourage", "desencorajar"], ["cooperation", "cooperação"], ["image", "imagem"], ["decade", "década"], ["immediately", "imediatamente"], ["growth", "crescimento, desenvolvimento"], ["collaboration", "colaboração"]],
      task: {
        pt: `<p>Escreva um parágrafo de 80 a 120 palavras em inglês. Explique, com as suas palavras, como funcionava o stack ranking e por que ele foi criticado. Termine com a sua opinião: qual seria, para você, uma forma justa de avaliar o desempenho de uma equipe?</p><p>Dica: use conectores como <i>because, however, instead, as a result</i>.</p>`,
        en: `<p>Write a paragraph of 80 to 120 words in English. Explain, in your own words, how stack ranking worked and why it was criticized. End with your opinion: what would be, for you, a fair way to evaluate a team's performance?</p><p>Tip: use linking words such as <i>because, however, instead, as a result</i>.</p>` },
      ex: [
        [
          ["Stack ranking was popularized by ___.", ["General Electric", "Google", "Vanity Fair"], "General Electric.", "General Electric."],
          ["Under the system, the percentage of top ratings was ___.", ["fixed in advance", "unlimited", "chosen by employees"], "Fixo de antemão.", "Fixed in advance."],
          ["The system discouraged cooperation because ___.", ["people were compared with teammates", "teams were too big", "bonuses were too high"], "As pessoas eram comparadas com colegas.", "People were compared with teammates."],
          ["Vanity Fair connected stack ranking with ___.", ["Microsoft's lost decade", "Microsoft's best years", "GE's success"], "A década perdida da Microsoft.", "Microsoft's lost decade."],
          ["After 2013, rewards also considered ___.", ["how people helped colleagues succeed", "only individual sales", "seniority only"], "Como as pessoas ajudavam colegas.", "How people helped colleagues succeed."]
        ],
        { title: "HR Vocabulary in Context",
          lines: [
            "The goal was to [[1]] the best employees.",
            "Managers had to [[2]] ratings along a curve.",
            "Ratings decided bonuses and [[3]].",
            "The system discouraged [[4]] between colleagues.",
            "Some people focused on their [[5]] instead of their work.",
            "Nadella made [[6]] central to the culture."
          ],
          bank: ["reward", "distribute", "promotions", "cooperation", "image", "collaboration", "punish", "holidays", "salary"],
          answers: { 1: "reward", 2: "distribute", 3: "promotions", 4: "cooperation", 5: "image", 6: "collaboration" },
          why: {
            1: ["Reward — recompensar.", "Reward."],
            2: ["Distribute — distribuir.", "Distribute."],
            3: ["Promotions — promoções.", "Promotions."],
            4: ["Cooperation — cooperação.", "Cooperation."],
            5: ["Image — imagem.", "Image."],
            6: ["Collaboration — colaboração.", "Collaboration."]
          } },
        { lines: [
            "GE wanted to keep the company [[1]].",
            "Microsoft's market was very [[2]].",
            "Ratings affected employees' [[3]] to higher positions.",
            "Critics said the system was very [[4]].",
            "Brummel's email took effect [[5]].",
            "The new approach focused on employees' [[6]]."
          ],
          hint: { 1: "ENERGY", 2: "COMPETE", 3: "PROMOTE", 4: "DAMAGE", 5: "IMMEDIATE", 6: "GROW" },
          answers: { 1: "energetic", 2: "competitive", 3: "promotion", 4: "damaging", 5: "immediately", 6: "growth" },
          why: {
            1: ["Adjetivo — energetic.", "Adjective — energetic."],
            2: ["Adjetivo — competitive.", "Adjective — competitive."],
            3: ["Substantivo — promotion.", "Noun — promotion."],
            4: ["Adjetivo -ing — damaging.", "-ing adjective — damaging."],
            5: ["Advérbio — immediately.", "Adverb — immediately."],
            6: ["Substantivo de grow — growth.", "Noun from grow — growth."]
          } },
        [
          ["Avoiding strong teams was a rational choice because ___.", ["it was easier to rank high among weaker colleagues", "strong teams had no bonuses", "managers asked for it"], "Era mais fácil ficar bem entre colegas mais fracos.", "It was easier to rank high among weaker colleagues."],
          ["The text suggests that a review system can ___.", ["change how people behave", "never affect culture", "only affect salaries"], "Mudar o comportamento das pessoas.", "It can change how people behave."],
          ["Ending the system \"immediately\" suggests that Microsoft ___.", ["saw it as a serious problem", "was not sure about the change", "wanted a slow transition"], "Via como um problema sério.", "It saw it as a serious problem."],
          ["The last sentence suggests the change was part of ___.", ["a wider cultural shift", "a single HR mistake", "a new product launch"], "Uma mudança cultural mais ampla.", "A wider cultural shift."]
        ]
      ]
    },
    B2: {
      text: `
<h2>Ranking against the curve</h2>
<p>Few management practices have been as fiercely debated as forced ranking. Popularized at General Electric in the 1980s as the "vitality curve", it rests on a simple premise: in any large group, performance follows a predictable distribution, so managers should be required to identify a top tier to reward, a middle to develop and a bottom tier to move out. Advocates argue that it prevents grade inflation and forces difficult conversations that managers would otherwise avoid.</p>
<p>Microsoft's version, widely known as stack ranking, became a cautionary tale. Managers rated employees on a five-point scale, but the proportion of each rating was effectively fixed, so even a team of uniformly strong performers had to produce some low scores. Since ratings determined bonuses, stock awards and promotions — and repeated low ratings could end a career at the company — employees came to see their own teammates as rivals. Former staff described colleagues withholding information, engineers steering clear of high-performing groups, and an inordinate amount of energy devoted to impressing the managers who attended calibration meetings. A widely read 2012 Vanity Fair investigation blamed the system for much of what it called Microsoft's "lost decade".</p>
<p>On November 12, 2013, human resources chief Lisa Brummel told employees in an email that the curve and numerical ratings were being abolished, effective immediately. Managers would instead hold more frequent discussions about performance and development, and they would have greater discretion in allocating rewards. Crucially, assessments would take into account not only individual results but also how people contributed to others' work and drew on others' ideas.</p>
<p>Microsoft was not alone; other large companies dropped forced rankings in the years that followed, while some kept them. The broader shift reflects a growing recognition that in knowledge work, where outcomes depend heavily on collaboration, a system that pits colleagues against one another may measure performance less accurately than it undermines it.</p>`,
      vocab: [["fiercely", "ferozmente"], ["forced ranking", "ranqueamento forçado"], ["premise", "premissa"], ["distribution", "distribuição"], ["tier", "faixa, nível"], ["advocate", "defensor"], ["grade inflation", "inflação de notas"], ["cautionary tale", "história que serve de alerta"], ["uniformly", "uniformemente"], ["to withhold", "reter, esconder"], ["to steer clear of", "manter distância de"], ["inordinate", "excessivo"], ["calibration meeting", "reunião de calibragem"], ["to abolish", "abolir"], ["effective immediately", "com efeito imediato"], ["discretion", "liberdade de decisão"], ["to allocate", "alocar, distribuir"], ["to pit against", "colocar contra"], ["to undermine", "minar, prejudicar"]],
      task: {
        pt: `<p>Escreva de 150 a 200 palavras em inglês, em dois parágrafos.</p><ol><li>Apresente os argumentos a favor do ranqueamento forçado e os problemas que ele causou na Microsoft.</li><li>Proponha um sistema de avaliação alternativo para uma empresa média, explicando como ele evitaria esses problemas.</li></ol>`,
        en: `<p>Write 150 to 200 words in English, in two paragraphs.</p><ol><li>Present the arguments for forced ranking and the problems it caused at Microsoft.</li><li>Propose an alternative review system for a medium-sized company, explaining how it would avoid those problems.</li></ol>` },
      ex: [
        [
          ["The premise of the vitality curve is that ___.", ["performance follows a predictable distribution", "everyone performs equally", "managers know best"], "O desempenho segue uma distribuição previsível.", "Performance follows a predictable distribution."],
          ["Advocates say forced ranking prevents ___.", ["grade inflation", "collaboration", "promotions"], "Inflação de notas.", "Grade inflation."],
          ["At Microsoft, a team of strong performers ___.", ["still had to produce low scores", "all received top ratings", "was exempt from ranking"], "Ainda tinha de produzir notas baixas.", "It still had to produce low scores."],
          ["Calibration meetings encouraged employees to ___.", ["impress managers", "share information", "join strong teams"], "Impressionar gestores.", "Impress managers."],
          ["The final paragraph suggests forced ranking may ___ performance.", ["undermine", "accurately measure", "double"], "Minar o desempenho.", "Undermine."]
        ],
        { lines: [
            "Few practices have been [[1]] fiercely debated as forced ranking.",
            "Managers should be required [[2]] identify a top tier.",
            "It forces conversations that managers would [[3]] avoid.",
            "Employees came [[4]] see their teammates as rivals.",
            "Engineers steered clear [[5]] high-performing groups.",
            "Assessments would take [[6]] account how people helped others.",
            "Microsoft was not [[7]]; other companies made the same change.",
            "The system pits colleagues [[8]] one another."
          ],
          answers: { 1: "as", 2: "to", 3: "otherwise", 4: "to", 5: "of", 6: "into", 7: "alone", 8: "against" },
          why: {
            1: ["As ... as.", "As ... as."],
            2: ["Be required to.", "Be required to."],
            3: ["Otherwise — de outra forma.", "Otherwise."],
            4: ["Come to + verbo — passar a.", "Come to + verb."],
            5: ["Steer clear of.", "Steer clear of."],
            6: ["Take into account.", "Take into account."],
            7: ["Not alone — não era a única.", "Not alone."],
            8: ["Pit against.", "Pit against."]
          } },
        { lines: [
            "Managers had to [[1]] between strong and weak employees.",
            "Forced ranking is a [[2]] practice.",
            "Even [[3]] strong teams had low scores.",
            "Staff spent an [[4]] amount of energy on image.",
            "Brummel announced the [[5]] of the curve.",
            "The system may [[6]] measure performance."
          ],
          hint: { 1: "DIFFERENT", 2: "CONTROVERSY", 3: "UNIFORM", 4: "ORDINARY", 5: "ABOLISH", 6: "ACCURATE" },
          answers: { 1: "differentiate", 2: "controversial", 3: "uniformly", 4: "inordinate", 5: "abolition", 6: "inaccurately" },
          why: {
            1: ["Verbo — differentiate.", "Verb — differentiate."],
            2: ["Adjetivo — controversial.", "Adjective — controversial."],
            3: ["Advérbio — uniformly.", "Adverb — uniformly."],
            4: ["In- + ordinate — inordinate (excessivo).", "Inordinate — excessive."],
            5: ["Substantivo — abolition.", "Noun — abolition."],
            6: ["In- + accurate + -ly — inaccurately.", "In- + accurate + -ly."]
          } },
        { lines: [
            ["Managers would avoid such conversations if they were not forced.", "OTHERWISE", "It forces conversations that managers [[1]]."],
            ["Employees gradually began to see teammates as rivals.", "CAME", "Employees [[2]] teammates as rivals."],
            ["Engineers avoided high-performing groups.", "CLEAR", "Engineers [[3]] high-performing groups."],
            ["The curve was abolished, and the change started at once.", "EFFECTIVE", "The curve was abolished, [[4]]."],
            ["Reviews would consider how people helped others.", "ACCOUNT", "Reviews would [[5]] how people helped others."]
          ],
          answers: {
            1: ["would otherwise avoid"],
            2: ["came to see"],
            3: ["steered clear of"],
            4: ["effective immediately"],
            5: ["take into account"]
          },
          why: {
            1: ["Would otherwise + verbo.", "Would otherwise + verb."],
            2: ["Come to + verbo.", "Come to + verb."],
            3: ["Steer clear of.", "Steer clear of."],
            4: ["Effective immediately — com efeito imediato.", "Effective immediately."],
            5: ["Take into account.", "Take into account."]
          } }
      ]
    },
    C1: {
      text: `
<h2>The rise and retreat of forced ranking</h2>
<p>Performance management systems embody theories about human motivation, and few have done so as starkly as forced ranking. Associated above all with General Electric's "vitality curve" of the 1980s, the practice requires managers to distribute evaluations according to a predetermined curve: a fixed share of employees designated as top performers, a fixed share as adequate and a fixed share as underperformers, with the last group earmarked for remediation or exit. Its rationale is not frivolous. Unconstrained managers tend to rate nearly everyone favorably, rendering reviews meaningless, and a mandated distribution compels the uncomfortable judgments that leniency avoids.</p>
<p>Microsoft's stack ranking became the most cited illustration of what can go wrong. Because the distribution applied within teams irrespective of their overall quality, a group of uniformly strong engineers was still obliged to yield low scores, which carried consequences for bonuses, equity awards and long-term prospects. The incentive structure that resulted was perverse. Employees competing for a fixed number of favorable slots had reason to hoard information, to avoid teams whose excellence would make them look ordinary and to invest disproportionately in visibility before the managers who negotiated ratings in calibration sessions. A 2012 Vanity Fair investigation, drawing on interviews with current and former staff, presented the system as a central cause of the company's stagnation during what it termed Microsoft's "lost decade".</p>
<p>The reversal came abruptly. In an email on November 12, 2013, Lisa Brummel, the company's head of human resources, announced that the curve and numerical ratings were abolished with immediate effect. Managers would hold more frequent conversations about performance and growth and would exercise greater discretion over rewards, and evaluations would weigh contributions to colleagues' success alongside individual output — a change aligned with the "One Microsoft" reorganization then under way and, subsequently, with the collaborative culture promoted by Satya Nadella.</p>
<p>The episode does not settle the debate; forced distribution retains defenders, and abandoning it can reintroduce the very leniency it was designed to counter. What it does illustrate is a mismatch between instrument and context. A system premised on individuals as separable units of output fits poorly with knowledge work whose results are produced collectively. Where performance is interdependent, a mechanism that rewards relative standing over joint achievement risks measuring, with considerable precision, a competition the organization should never have staged.</p>`,
      vocab: [["to embody", "incorporar, encarnar"], ["starkly", "de forma crua, nítida"], ["predetermined", "predeterminado"], ["to designate", "designar"], ["to earmark", "destinar, reservar"], ["remediation", "correção, recuperação"], ["rationale", "fundamento, lógica"], ["frivolous", "frívolo"], ["leniency", "leniência, complacência"], ["irrespective of", "independentemente de"], ["to yield", "produzir, render"], ["perverse incentive", "incentivo perverso"], ["to hoard", "acumular, guardar para si"], ["visibility", "visibilidade"], ["stagnation", "estagnação"], ["abruptly", "abruptamente"], ["with immediate effect", "com efeito imediato"], ["to counter", "combater, neutralizar"], ["mismatch", "descompasso, incompatibilidade"], ["relative standing", "posição relativa"], ["to stage", "encenar, promover"]],
      task: {
        pt: `<p>Escreva um ensaio curto, de 250 a 300 palavras, em inglês. Pergunta: avaliar funcionários comparando uns com os outros é justo e útil, ou é sempre prejudicial ao trabalho em equipe?</p><p>Apresente os dois lados, use exemplos do texto, considere ao menos um contra-argumento e conclua com uma posição clara. Use registro formal.</p>`,
        en: `<p>Write a short essay of 250 to 300 words in English. Question: is evaluating employees by comparing them with one another fair and useful, or is it always harmful to teamwork?</p><p>Present both sides, use examples from the text, address at least one counterargument and end with a clear position. Use a formal register.</p>` },
      about: "on whether forced ranking is fair and useful",
      ex: [
        [
          ["The author considers the rationale for forced ranking ___.", ["serious, not frivolous", "absurd", "purely financial"], "Séria, não frívola.", "Serious, not frivolous."],
          ["Without a mandated curve, managers tend to ___.", ["rate almost everyone favorably", "rate harshly", "skip reviews"], "Avaliar quase todos bem.", "Rate almost everyone favorably."],
          ["Microsoft's system was problematic partly because it applied ___.", ["within teams regardless of their quality", "only to managers", "only to new hires"], "Dentro de cada equipe, independentemente da qualidade.", "Within teams regardless of quality."],
          ["Hoarding information was a response to ___.", ["competition for limited good ratings", "a lack of computers", "high salaries"], "Competição por notas limitadas.", "Competition for limited good ratings."],
          ["The 2013 change was linked to ___.", ["the One Microsoft reorganization", "a lawsuit", "a new product"], "A reorganização One Microsoft.", "The One Microsoft reorganization."],
          ["The author concludes that forced ranking ___.", ["fits poorly with collective knowledge work", "should be universal", "measures teamwork well"], "Combina mal com trabalho coletivo.", "It fits poorly with collective work."]
        ],
        { lines: [
            "Few systems have done [[1]] as starkly as forced ranking.",
            "The last group is earmarked [[2]] remediation or exit.",
            "A mandated distribution compels the judgments [[3]] leniency avoids.",
            "The distribution applied irrespective [[4]] team quality.",
            "Staff invested disproportionately [[5]] visibility.",
            "The curve was abolished [[6]] immediate effect.",
            "Abandoning it can reintroduce the very leniency it was designed to [[7]].",
            "The system fits poorly [[8]] knowledge work."
          ],
          answers: { 1: "so", 2: "for", 3: ["that", "which"], 4: "of", 5: "in", 6: "with", 7: "counter", 8: "with" },
          why: {
            1: ["Do so.", "Do so."],
            2: ["Earmark for.", "Earmark for."],
            3: ["Pronome relativo — that.", "Relative pronoun — that."],
            4: ["Irrespective of.", "Irrespective of."],
            5: ["Invest in.", "Invest in."],
            6: ["With immediate effect.", "With immediate effect."],
            7: ["Designed to counter.", "Designed to counter."],
            8: ["Fit with.", "Fit with."]
          } },
        { lines: [
            "The curve was [[1]] by senior management.",
            "Its rationale is not [[2]].",
            "Unconstrained managers show excessive [[3]].",
            "The incentive structure was [[4]].",
            "Vanity Fair described years of [[5]].",
            "The reversal came [[6]]."
          ],
          hint: { 1: "DETERMINE", 2: "FRIVOLITY", 3: "LENIENT", 4: "PERVERSION", 5: "STAGNANT", 6: "ABRUPT" },
          answers: { 1: "predetermined", 2: "frivolous", 3: "leniency", 4: "perverse", 5: "stagnation", 6: "abruptly" },
          why: {
            1: ["Pre- + determined — predetermined.", "Pre- + determined."],
            2: ["Adjetivo — frivolous.", "Adjective — frivolous."],
            3: ["Substantivo — leniency.", "Noun — leniency."],
            4: ["Adjetivo — perverse.", "Adjective — perverse."],
            5: ["Substantivo — stagnation.", "Noun — stagnation."],
            6: ["Advérbio — abruptly.", "Adverb — abruptly."]
          } },
        { lines: [
            ["The lowest group is set aside for remediation or exit.", "EARMARKED", "The lowest group [[1]] remediation or exit."],
            ["The curve applied whatever the team's overall quality.", "IRRESPECTIVE", "The curve applied [[2]] overall quality."],
            ["Strong teams still had to produce low scores.", "OBLIGED", "Strong teams were [[3]] low scores."],
            ["The ratings were abolished, and this took effect at once.", "IMMEDIATE", "The ratings were abolished [[4]]."],
            ["Ending it can bring back exactly the leniency it was meant to fight.", "VERY", "Ending it can reintroduce [[5]] it was meant to fight."]
          ],
          answers: {
            1: ["is earmarked for"],
            2: ["irrespective of the team's", "irrespective of teams'"],
            3: ["still obliged to yield", "still obliged to produce", "obliged to produce"],
            4: ["with immediate effect"],
            5: ["the very leniency"]
          },
          why: {
            1: ["Passiva — be earmarked for.", "Passive — be earmarked for."],
            2: ["Irrespective of.", "Irrespective of."],
            3: ["Be obliged to + verbo.", "Be obliged to + verb."],
            4: ["With immediate effect.", "With immediate effect."],
            5: ["The very + substantivo — exatamente.", "The very + noun."]
          } }
      ]
    }
  }
};
