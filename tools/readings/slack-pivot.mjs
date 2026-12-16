export default {
  set: "slack-pivot", area: "empreendedorismo", icon: "💬", order: 831, year: 2013,
  title: "The Game That Became Slack",
  sub: { pt: "Slack: um jogo fracassado, uma ferramenta interna e o pivô de 2013", en: "Slack: a failed game, an internal tool and the 2013 pivot" },
  sum: { pt: "A empresa Tiny Speck gastou anos criando um jogo on-line, o Glitch, que fracassou em 2012. Mas, para trabalhar, a equipe tinha criado um sistema de chat interno. Em vez de fechar, a empresa transformou essa ferramenta em produto: o Slack, lançado em 2013. Em 2021, a Salesforce comprou o Slack por 27,7 bilhões de dólares. O texto explica o que é um pivô e por que esse deu certo.", en: "The company Tiny Speck spent years building an online game, Glitch, which failed in 2012. But, to do its work, the team had created an internal chat system. Instead of closing, the company turned that tool into a product: Slack, launched in 2013. In 2021, Salesforce bought Slack for 27.7 billion dollars. The text explains what a pivot is and why this one worked." },
  tags: ["entrepreneurship", "empreendedorismo", "startup", "pivot", "pivô", "Slack", "Stewart Butterfield", "failure", "fracasso", "software", "product", "produto", "acquisition", "aquisição", "workplace communication"],
  pro: "entrepreneur",
  about: "about how Slack was born from a failed game",
  vocabCheck: "Check my startup and product vocabulary: tell me if any term would sound wrong or unusual to an English-speaking founder or product manager, and suggest the standard term.",
  styleCheck: "Comment on register and style: point out phrases that sound unnatural, too informal or translated from Portuguese, and suggest how a startup case study would phrase them.",
  sources: [
    ["TechCrunch — Salesforce buys Slack in a $27.7B megadeal (2020)", "https://techcrunch.com/2020/12/01/salesforce-buys-slack"],
    ["BNN Bloomberg / Bloomberg — Slack's CEO is back in the passenger seat after Salesforce deal (2020)", "https://www.bloombergquint.com/business/slack-s-ceo-is-back-in-the-passenger-seat-after-salesforce-deal"],
    ["Stacksync — The video game that failed: the origin story of Slack", "https://www.stacksync.com/blog/the-video-game-that-failed-the-origin-story-of-slack"],
  ],
  levels: {
    A2: {
      text: `
<h2>From a game to a chat app</h2>
<p>Stewart Butterfield is a Canadian businessman. In 2009, his small company, Tiny Speck, started making an online game called Glitch. The team worked on it for years, and investors gave them millions of dollars.</p>
<p>The team members lived in different cities, so they needed a good way to talk. They made their own chat program. In it, they had "channels" for different subjects, and they could find old messages easily.</p>
<p>Glitch came out in 2011, but not enough people played it. In November 2012, the company announced that the game was closing. It was a very sad moment for the team.</p>
<p>But Butterfield had an idea. Their chat program was really good! Maybe other companies wanted it too. So they changed their plan: they stopped making games and started selling the chat program. They called it Slack. It launched in 2013 and became very popular in offices around the world. In 2021, the big company Salesforce bought Slack for 27.7 billion dollars.</p>`,
      vocab: [["businessman", "empresário"], ["online game", "jogo on-line"], ["investor", "investidor"], ["team member", "membro da equipe"], ["chat program", "programa de chat"], ["channel", "canal"], ["subject", "assunto"], ["message", "mensagem"], ["to come out", "ser lançado"], ["to announce", "anunciar"], ["to close", "fechar, encerrar"], ["plan", "plano"], ["to launch", "lançar"], ["popular", "popular"], ["office", "escritório"]],
      task: {
        pt: `<p>Escreva de 3 a 5 frases em inglês sobre o texto. Responda: o que a Tiny Speck fazia no começo? O que deu errado? Como nasceu o Slack?</p><p>Use o passado: <i>started, made, closed, changed</i>.</p>`,
        en: `<p>Write 3 to 5 sentences in English about the text. Answer: what did Tiny Speck do at first? What went wrong? How was Slack born?</p><p>Use the past: <i>started, made, closed, changed</i>.</p>` },
      ex: [
        [
          ["At first, Tiny Speck made ___.", ["an online game", "a chat app", "a phone"], "Um jogo on-line.", "An online game."],
          ["The team made a chat program because ___.", ["they lived in different cities", "investors asked for it", "Glitch needed it"], "Moravam em cidades diferentes.", "They lived in different cities."],
          ["Glitch closed because ___.", ["not enough people played it", "it was too popular", "the team got bored"], "Poucas pessoas jogavam.", "Not enough people played it."],
          ["Butterfield's idea was to ___.", ["sell the chat program", "make a new game", "close the company"], "Vender o programa de chat.", "Sell the chat program."],
          ["In 2021, Slack ___.", ["was bought by Salesforce", "closed", "became a game"], "Foi comprado pela Salesforce.", "It was bought by Salesforce."]
        ],
        [
          ["A place in Slack for one subject is a ___.", ["channel", "office", "game"], "Channel — canal.", "Channel."],
          ["To tell people officially is to ___.", ["announce", "close", "play"], "Announce — anunciar.", "Announce."],
          ["When a product goes on sale for the first time, it ___.", ["launches", "closes", "stops"], "Launches — é lançado.", "It launches."],
          ["A person who works in a group is a team ___.", ["member", "office", "message"], "Team member — membro da equipe.", "Team member."],
          ["Something many people like is ___.", ["popular", "sad", "closed"], "Popular.", "Popular."]
        ],
        { lines: [
            "Tiny Speck started making an online [[1]].",
            "The team made its own chat [[2]].",
            "It had [[3]] for different subjects.",
            "In 2012, the company [[4]] that Glitch was closing.",
            "They changed their [[5]] and sold the chat tool.",
            "Slack became popular in [[6]] around the world."
          ],
          bank: ["game", "program", "channels", "announced", "plan", "offices", "rivers", "forgot", "houses"],
          answers: { 1: "game", 2: "program", 3: "channels", 4: "announced", 5: "plan", 6: "offices" },
          why: {
            1: ["Online game — jogo on-line.", "Online game."],
            2: ["Chat program — programa de chat.", "Chat program."],
            3: ["Channels — canais.", "Channels."],
            4: ["Announced — anunciou.", "Announced."],
            5: ["Change a plan — mudar de plano.", "Change a plan."],
            6: ["Offices — escritórios.", "Offices."]
          } },
        { id: "past-simple-neg", title: "Past Simple: Positive and Negative",
          ipt: "Escolha a forma certa do passado simples: afirmativa (played) ou negativa (didn't play).",
          ien: "Choose the correct past simple form: positive (played) or negative (didn't play).",
          lines: [
            "Not many people [[1]] Glitch.",
            "The game [[2]] make enough money.",
            "The team [[3]] its own chat program.",
            "Butterfield [[4]] give up.",
            "Slack [[5]] very popular."
          ],
          opts: { 1: ["played", "didn't played", "play"], 2: ["didn't", "doesn't", "wasn't"], 3: ["made", "didn't made", "make"], 4: ["didn't", "don't", "wasn't"], 5: ["became", "becomed", "didn't became"] },
          answers: { 1: "played", 2: "didn't", 3: "made", 4: "didn't", 5: "became" },
          why: {
            1: ["Afirmativa — played.", "Positive — played."],
            2: ["Negativa — didn't + verbo base.", "Negative — didn't + base verb."],
            3: ["Irregular — made.", "Irregular — made."],
            4: ["Negativa — didn't give up.", "Negative — didn't give up."],
            5: ["Irregular — became.", "Irregular — became."]
          } }
      ]
    },
    B1: {
      text: `
<h2>Slack: a successful pivot</h2>
<p>In startup language, a pivot is a big change of direction: a company keeps what it has learned but changes its product or its customers. One of the best-known pivots of the last fifteen years produced Slack, the workplace messaging app.</p>
<p>The story begins with Stewart Butterfield, who had already co-founded the photo site Flickr. In 2009, he started a new company, Tiny Speck, to build an online multiplayer game called Glitch. Investors were enthusiastic, and the company raised more than 15 million dollars. Glitch launched in September 2011, but it never attracted enough players to pay for itself. In November 2012, Butterfield announced that the game would close in December.</p>
<p>During the years of development, however, the team had created something valuable without realizing it. Because the developers were spread across different cities, they had built an internal tool for communication. It organized conversations into channels by topic, kept a searchable history of every message and connected with other software they used. Butterfield noticed that this tool had changed the way the team worked, and he wondered whether other companies had the same problem.</p>
<p>Instead of returning the investors' remaining money, he convinced them to let the team try again. They spent months turning the tool into a product, testing it with friendly companies and improving it based on their feedback. Slack was released in a preview version in 2013 and officially in February 2014. It grew extremely fast, mostly because people who used it at work invited their colleagues. Slack went public in 2019, and in July 2021 Salesforce completed its purchase of the company for 27.7 billion dollars — one of the largest software acquisitions ever.</p>`,
      vocab: [["pivot", "pivô (mudança de rumo)"], ["direction", "direção"], ["workplace", "local de trabalho"], ["to co-found", "cofundar"], ["multiplayer", "multijogador"], ["enthusiastic", "entusiasmado"], ["to pay for itself", "pagar os próprios custos"], ["development", "desenvolvimento"], ["valuable", "valioso"], ["to realize", "perceber"], ["to be spread across", "estar espalhado por"], ["internal tool", "ferramenta interna"], ["searchable", "pesquisável"], ["to wonder", "perguntar-se"], ["remaining", "restante"], ["to convince", "convencer"], ["feedback", "retorno, opinião"], ["preview version", "versão prévia"], ["colleague", "colega"], ["acquisition", "aquisição"]],
      task: {
        pt: `<p>Escreva um parágrafo de 80 a 120 palavras em inglês. Explique, com as suas palavras, o que é um pivô e como ele aconteceu na Tiny Speck. Termine com a sua opinião: o que é mais importante para um empreendedor, persistir na ideia original ou saber mudar? Dê um exemplo.</p><p>Dica: use conectores como <i>however, instead of, because, as a result</i>.</p>`,
        en: `<p>Write a paragraph of 80 to 120 words in English. Explain, in your own words, what a pivot is and how it happened at Tiny Speck. End with your opinion: what is more important for an entrepreneur, sticking to the original idea or knowing when to change? Give an example.</p><p>Tip: use linking words such as <i>however, instead of, because, as a result</i>.</p>` },
      ex: [
        [
          ["A pivot is ___.", ["a big change of direction", "a new investor", "a type of app"], "Uma grande mudança de rumo.", "A big change of direction."],
          ["Before Tiny Speck, Butterfield had co-founded ___.", ["Flickr", "Salesforce", "Glitch"], "O Flickr.", "Flickr."],
          ["Glitch failed because ___.", ["it did not attract enough players", "investors left", "it was never launched"], "Não atraiu jogadores suficientes.", "It did not attract enough players."],
          ["The internal tool was created because ___.", ["the developers worked in different cities", "a client asked for it", "Glitch needed a chat"], "Os desenvolvedores estavam em cidades diferentes.", "The developers were in different cities."],
          ["Slack grew fast mainly because ___.", ["users invited their colleagues", "it was very cheap to advertise", "Salesforce sold it"], "Usuários convidavam colegas.", "Users invited their colleagues."]
        ],
        { title: "Startup Vocabulary in Context",
          lines: [
            "In 2009, Butterfield started a new company to build a [[1]] game.",
            "Investors were very [[2]] about the project.",
            "The team had built an [[3]] tool for communication.",
            "Every message was [[4]], so nothing was lost.",
            "He convinced investors to let him use the [[5]] money.",
            "Slack's purchase was one of the largest software [[6]] ever."
          ],
          bank: ["multiplayer", "enthusiastic", "internal", "searchable", "remaining", "acquisitions", "boring", "external", "salaries"],
          answers: { 1: "multiplayer", 2: "enthusiastic", 3: "internal", 4: "searchable", 5: "remaining", 6: "acquisitions" },
          why: {
            1: ["Multiplayer — multijogador.", "Multiplayer."],
            2: ["Enthusiastic — entusiasmado.", "Enthusiastic."],
            3: ["Internal tool — ferramenta interna.", "Internal tool."],
            4: ["Searchable — pesquisável.", "Searchable."],
            5: ["Remaining — restante.", "Remaining."],
            6: ["Acquisitions — aquisições.", "Acquisitions."]
          } },
        { lines: [
            "The team had created something [[1]] without knowing it.",
            "Glitch was a commercial [[2]].",
            "Slack changed how the team [[3]] with each other.",
            "The team made many [[4]] based on feedback.",
            "Slack's growth was [[5]] fast.",
            "The [[6]] closed in July 2021."
          ],
          hint: { 1: "VALUE", 2: "FAIL", 3: "COMMUNICATION", 4: "IMPROVE", 5: "EXTREME", 6: "PURCHASE" },
          answers: { 1: "valuable", 2: "failure", 3: "communicated", 4: "improvements", 5: "extremely", 6: "purchase" },
          why: {
            1: ["Adjetivo de value — valuable.", "Adjective from value — valuable."],
            2: ["Substantivo de fail — failure.", "Noun from fail — failure."],
            3: ["Verbo no passado — communicated.", "Past verb — communicated."],
            4: ["Substantivo plural — improvements.", "Plural noun — improvements."],
            5: ["Advérbio — extremely.", "Adverb — extremely."],
            6: ["Substantivo — purchase.", "Noun — purchase."]
          } },
        [
          ["The internal tool was valuable \"without realizing it\" because the team ___.", ["did not see it as a product", "sold it secretly", "bought it from others"], "Não o via como produto.", "They did not see it as a product."],
          ["Convincing investors to continue suggests that they ___.", ["trusted Butterfield", "wanted their money back", "disliked games"], "Confiavam em Butterfield.", "They trusted Butterfield."],
          ["Testing with friendly companies was a way to ___.", ["learn before a wide launch", "avoid all customers", "copy competitors"], "Aprender antes de lançar amplamente.", "Learn before a wide launch."],
          ["The story suggests that a failure can ___.", ["produce useful knowledge", "never be useful", "only lose money"], "Gerar conhecimento útil.", "It can produce useful knowledge."]
        ]
      ]
    },
    B2: {
      text: `
<h2>Anatomy of a pivot</h2>
<p>"Pivot" has become one of the most overused words in startup culture, often applied to any change of plan. In its stricter sense, it describes a change of strategy that preserves something a company has learned or built — technology, a team, a set of customers — while abandoning the assumption that has failed. Slack is perhaps the clearest example of the last fifteen years.</p>
<p>Its founder, Stewart Butterfield, had seen this pattern before. In the early 2000s, a game he was developing produced a photo-sharing feature that became Flickr. In 2009 he founded Tiny Speck to try again with Glitch, a whimsical browser-based multiplayer game. Backed by well-known venture firms, the company spent years on development. Glitch launched in 2011, but its audience never grew large enough to sustain the business, and in November 2012 Butterfield announced it would close.</p>
<p>What the company still had was a team of strong engineers and a piece of software it had built for its own use. Working across several cities, the developers had extended an old chat protocol into an internal system that organized conversations by channel, made the entire history searchable and pulled in notifications from other tools. It had quietly replaced most of their internal email. The key insight was that this was not a side effect of building a game but a solution to a widespread problem: knowledge scattered across inboxes.</p>
<p>Rather than return the remaining capital, Butterfield persuaded investors to fund a new attempt. The team refined the tool with a series of partner companies, treating their complaints as a product roadmap, and released Slack in 2013, with a full launch in February 2014. Adoption spread largely bottom-up, as employees brought it into their organizations before managers had approved it. After a direct listing on the New York Stock Exchange in 2019, Slack was acquired by Salesforce in a $27.7 billion deal completed in July 2021. The game had failed; the capabilities developed to build it had not.</p>`,
      vocab: [["overused", "desgastado pelo uso"], ["in its stricter sense", "no sentido mais estrito"], ["to preserve", "preservar"], ["assumption", "premissa, suposição"], ["pattern", "padrão"], ["whimsical", "excêntrico, lúdico"], ["browser-based", "que roda no navegador"], ["venture firm", "fundo de capital de risco"], ["to sustain", "sustentar"], ["protocol", "protocolo"], ["notification", "notificação"], ["insight", "percepção"], ["side effect", "efeito colateral"], ["widespread", "generalizado"], ["scattered", "espalhado"], ["capital", "capital"], ["to refine", "aperfeiçoar"], ["product roadmap", "roteiro de produto"], ["bottom-up", "de baixo para cima"], ["direct listing", "listagem direta (na bolsa)"], ["capability", "capacidade, competência"]],
      task: {
        pt: `<p>Escreva de 150 a 200 palavras em inglês, em dois parágrafos.</p><ol><li>Explique, como num estudo de caso, o que a Tiny Speck preservou e o que abandonou no pivô.</li><li>Discuta: quando um empreendedor deve pivotar e quando deve persistir? Use um exemplo além do Slack.</li></ol>`,
        en: `<p>Write 150 to 200 words in English, in two paragraphs.</p><ol><li>Explain, as in a case study, what Tiny Speck kept and what it abandoned in the pivot.</li><li>Discuss: when should an entrepreneur pivot and when should they persist? Use an example besides Slack.</li></ol>` },
      ex: [
        [
          ["In its stricter sense, a pivot ___.", ["keeps something valuable while dropping a failed assumption", "means any change of plan", "means closing the company"], "Mantém algo valioso e abandona a premissa que falhou.", "It keeps something valuable and drops what failed."],
          ["Butterfield \"had seen this pattern before\" because ___.", ["Flickr also came from a game", "he had founded Salesforce", "Glitch was his second game company to succeed"], "O Flickr também veio de um jogo.", "Flickr also came from a game."],
          ["The internal system replaced most of the team's ___.", ["email", "games", "investors"], "E-mail interno.", "Internal email."],
          ["The key insight was that the tool solved ___.", ["a widespread problem", "a gaming problem", "a hardware problem"], "Um problema generalizado.", "A widespread problem."],
          ["Adoption was \"bottom-up\" because ___.", ["employees brought it in before managers approved it", "managers forced employees to use it", "it was sold to governments"], "Funcionários levavam antes da aprovação.", "Employees brought it in first."]
        ],
        { lines: [
            "The word is often applied [[1]] any change of plan.",
            "Slack is perhaps the clearest example [[2]] the last fifteen years.",
            "The company was backed [[3]] well-known venture firms.",
            "Its audience never grew large enough [[4]] sustain the business.",
            "The tool organized conversations [[5]] channel.",
            "It was not a side effect [[6]] a solution to a real problem.",
            "Rather than return the capital, he persuaded investors [[7]] fund a new attempt.",
            "Employees brought it in [[8]] managers had approved it."
          ],
          answers: { 1: "to", 2: "of", 3: "by", 4: "to", 5: "by", 6: "but", 7: "to", 8: "before" },
          why: {
            1: ["Apply to — aplicar a.", "Apply to."],
            2: ["Example of.", "Example of."],
            3: ["Passiva — backed by.", "Passive — backed by."],
            4: ["Enough to + verbo.", "Enough to + verb."],
            5: ["By channel — por canal.", "By channel."],
            6: ["Not X but Y.", "Not X but Y."],
            7: ["Persuade someone to.", "Persuade someone to."],
            8: ["Before — antes que.", "Before."]
          } },
        { lines: [
            "\"Pivot\" has become an [[1]] word in startup culture.",
            "A pivot abandons the [[2]] that has failed.",
            "Glitch had a [[3]], playful style.",
            "Knowledge was [[4]] across many inboxes.",
            "The team treated customer [[5]] as a roadmap.",
            "Slack's [[6]] spread from the bottom up."
          ],
          hint: { 1: "USE", 2: "ASSUME", 3: "WHIM", 4: "SCATTER", 5: "COMPLAIN", 6: "ADOPT" },
          answers: { 1: "overused", 2: "assumption", 3: "whimsical", 4: "scattered", 5: "complaints", 6: "adoption" },
          why: {
            1: ["Over- + used — overused.", "Over- + used — overused."],
            2: ["Substantivo de assume — assumption.", "Noun from assume — assumption."],
            3: ["Adjetivo de whim — whimsical.", "Adjective from whim — whimsical."],
            4: ["Particípio — scattered.", "Past participle — scattered."],
            5: ["Substantivo plural — complaints.", "Plural noun — complaints."],
            6: ["Substantivo de adopt — adoption.", "Noun from adopt — adoption."]
          } },
        { lines: [
            ["People use the word \"pivot\" far too often.", "OVERUSED", "\"Pivot\" has become [[1]] word."],
            ["Glitch never had enough players to keep the business going.", "SUSTAIN", "Glitch's audience never grew large enough [[2]] the business."],
            ["The tool was not just a by-product of building a game.", "EFFECT", "The tool was not just [[3]] building a game."],
            ["Instead of returning the capital, he asked investors for another chance.", "RATHER", "[[4]] the capital, he asked investors for another chance."],
            ["Employees started using Slack before managers approved it.", "BOTTOM", "Slack's adoption spread [[5]]."]
          ],
          answers: {
            1: ["a very overused", "an overused", "an extremely overused"],
            2: ["to sustain"],
            3: ["a side effect of"],
            4: ["Rather than return", "Rather than returning"],
            5: ["from the bottom up", "bottom up"]
          },
          why: {
            1: ["Artigo + overused.", "Article + overused."],
            2: ["Enough to + verbo.", "Enough to + verb."],
            3: ["A side effect of — efeito colateral de.", "A side effect of."],
            4: ["Rather than + verbo.", "Rather than + verb."],
            5: ["From the bottom up — de baixo para cima.", "From the bottom up."]
          } }
      ]
    },
    C1: {
      text: `
<h2>Slack and the value of what failure leaves behind</h2>
<p>Few corporate origin stories are retold as often as Slack's, and few are as frequently misread. The popular version — a failed video game accidentally gives birth to a billion-dollar product — makes the outcome sound like luck. A closer reading suggests something more instructive about how organizations can recognize value in the residue of an unsuccessful venture, and about the conditions that make such recognition possible.</p>
<p>Tiny Speck, founded by Stewart Butterfield in 2009, spent several years and well over $15 million in venture funding developing Glitch, a browser-based multiplayer game. The product was critically admired but commercially unviable: it launched in 2011, failed to retain a large enough audience, and was shut down in December 2012. Throughout that period, however, a geographically dispersed team had been compelled to solve its own coordination problem. Building on an old chat protocol, the engineers created an internal system that organized discussion into persistent, topic-based channels, archived every exchange in searchable form and absorbed alerts from the other tools they relied on. Almost imperceptibly, it had displaced email as the team's primary medium of work.</p>
<p>The decisive move was interpretive rather than technical. Butterfield recognized that the tool addressed not an idiosyncrasy of game development but a general pathology of knowledge work — information fragmented across private inboxes — and that the team's intimate familiarity with the problem was itself an asset. Equally significant was his standing with investors, whose willingness to redirect their remaining capital rather than recover it bought the company time. Developed in close collaboration with a handful of partner firms, Slack entered preview in 2013 and launched fully in February 2014.</p>
<p>What followed vindicated the bet. Adoption proceeded largely bottom-up, with teams installing Slack long before procurement departments took notice, and the company reached a direct listing on the New York Stock Exchange in 2019 before Salesforce completed its $27.7 billion acquisition in July 2021. The case does not show that failure is secretly success. It shows that a failed product can leave behind capabilities, insights and relationships that outlast it — provided someone is prepared to look for them.</p>`,
      vocab: [["origin story", "história de origem"], ["to misread", "interpretar mal"], ["residue", "resíduo"], ["venture", "empreendimento"], ["critically admired", "elogiado pela crítica"], ["commercially unviable", "comercialmente inviável"], ["geographically dispersed", "geograficamente disperso"], ["to be compelled to", "ser obrigado a"], ["persistent", "persistente"], ["to archive", "arquivar"], ["imperceptibly", "imperceptivelmente"], ["to displace", "deslocar, substituir"], ["interpretive", "interpretativo"], ["idiosyncrasy", "idiossincrasia, peculiaridade"], ["pathology", "patologia, disfunção"], ["knowledge work", "trabalho intelectual"], ["standing", "reputação, prestígio"], ["to vindicate", "dar razão a, justificar"], ["procurement department", "departamento de compras"], ["to outlast", "durar mais que"]],
      task: {
        pt: `<p>Escreva um ensaio curto, de 250 a 300 palavras, em inglês. Pergunta: o sucesso do Slack se deve mais à sorte ou à capacidade de interpretação dos fundadores? O que empresas podem fazer para identificar valor em projetos que fracassaram?</p><p>Apresente os dois lados, use exemplos do texto, considere ao menos um contra-argumento e conclua com uma posição clara. Use registro formal.</p>`,
        en: `<p>Write a short essay of 250 to 300 words in English. Question: is Slack's success due more to luck or to its founders' ability to interpret what they had? What can companies do to identify value in projects that have failed?</p><p>Present both sides, use examples from the text, address at least one counterargument and end with a clear position. Use a formal register.</p>` },
      about: "on whether Slack's success was luck or interpretation",
      ex: [
        [
          ["The author thinks the popular version of the story ___.", ["makes the outcome sound like luck", "is completely false", "ignores Salesforce"], "Faz o resultado parecer sorte.", "It makes the outcome sound like luck."],
          ["Glitch is described as ___.", ["admired by critics but not commercially viable", "popular but badly reviewed", "never released"], "Elogiado, mas inviável.", "Admired but commercially unviable."],
          ["The team built the internal tool because it ___.", ["needed to coordinate across locations", "wanted to sell it", "was asked by investors"], "Precisava se coordenar à distância.", "It needed to coordinate across locations."],
          ["\"The decisive move was interpretive\" means that the key step was ___.", ["recognizing what the tool could be", "writing new code", "hiring new engineers"], "Reconhecer o que a ferramenta podia ser.", "Recognizing what the tool could be."],
          ["Investors' role was important because they ___.", ["redirected their money instead of recovering it", "bought Slack", "built the tool"], "Redirecionaram o dinheiro.", "They redirected their capital."],
          ["The final paragraph argues that failure ___.", ["can leave valuable capabilities behind", "is secretly success", "should be avoided at all costs"], "Pode deixar capacidades valiosas.", "It can leave valuable capabilities behind."]
        ],
        { lines: [
            "A closer reading suggests something more instructive [[1]] luck.",
            "Glitch failed to retain a large [[2]] audience.",
            "The team had been compelled [[3]] solve its own coordination problem.",
            "The system absorbed alerts from the tools they relied [[4]].",
            "The move was interpretive rather [[5]] technical.",
            "The tool addressed not an idiosyncrasy [[6]] a general pathology.",
            "Teams installed Slack long before procurement departments took [[7]].",
            "Failure can leave behind capabilities, [[8]] someone looks for them."
          ],
          answers: { 1: "than", 2: "enough", 3: "to", 4: "on", 5: "than", 6: "but", 7: "notice", 8: ["provided", "providing", "if"] },
          why: {
            1: ["More ... than.", "More ... than."],
            2: ["Large enough.", "Large enough."],
            3: ["Be compelled to.", "Be compelled to."],
            4: ["Rely on.", "Rely on."],
            5: ["Rather than.", "Rather than."],
            6: ["Not X but Y.", "Not X but Y."],
            7: ["Take notice — notar.", "Take notice."],
            8: ["Provided (that) — desde que.", "Provided (that)."]
          } },
        { lines: [
            "Glitch proved to be commercially [[1]].",
            "The team was [[2]] dispersed.",
            "The tool [[3]] replaced email.",
            "The team's [[4]] with the problem was an asset.",
            "Investors showed great [[5]] to continue.",
            "Later events [[6]] Butterfield's bet."
          ],
          hint: { 1: "VIABLE", 2: "GEOGRAPHY", 3: "PERCEIVE", 4: "FAMILIAR", 5: "WILLING", 6: "VINDICATION" },
          answers: { 1: "unviable", 2: "geographically", 3: "imperceptibly", 4: "familiarity", 5: "willingness", 6: "vindicated" },
          why: {
            1: ["Un- + viable — unviable.", "Un- + viable — unviable."],
            2: ["Advérbio — geographically.", "Adverb — geographically."],
            3: ["Im- + perceptible + -ly — imperceptibly.", "Im- + perceptible + -ly."],
            4: ["Substantivo — familiarity.", "Noun — familiarity."],
            5: ["Willing + -ness — willingness.", "Willing + -ness."],
            6: ["Verbo no passado — vindicated.", "Past verb — vindicated."]
          } },
        { lines: [
            ["People often misunderstand the story of Slack.", "MISREAD", "The story of Slack [[1]]."],
            ["The team had no choice but to solve its coordination problem.", "COMPELLED", "The team [[2]] solve its coordination problem."],
            ["The tool gradually took the place of email.", "DISPLACED", "Almost imperceptibly, the tool [[3]] the team's primary medium."],
            ["Investors chose to redirect the money instead of getting it back.", "RATHER", "Investors chose to redirect their capital [[4]] it."],
            ["Teams were using Slack well before procurement departments noticed.", "NOTICE", "Teams installed Slack long before procurement departments [[5]]."]
          ],
          answers: {
            1: ["is frequently misread", "is often misread"],
            2: ["was compelled to", "had been compelled to"],
            3: ["had displaced email as", "displaced email as"],
            4: ["rather than recover", "rather than recovering", "rather than get back"],
            5: ["took notice of it", "took any notice", "took notice of Slack"]
          },
          why: {
            1: ["Passiva: is + advérbio + misread.", "Passive: is + adverb + misread."],
            2: ["Be compelled to.", "Be compelled to."],
            3: ["Displace X as Y.", "Displace X as Y."],
            4: ["Rather than + verbo.", "Rather than + verb."],
            5: ["Take notice (of).", "Take notice (of)."]
          } }
      ]
    }
  }
};
