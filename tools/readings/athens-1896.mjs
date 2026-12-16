export default {
  set: "athens-1896", area: "esportes", icon: "🏅", order: 621, year: 1896,
  title: "The Games Reborn",
  sub: { pt: "Atenas 1896: os primeiros Jogos Olímpicos da era moderna", en: "Athens 1896: the first Olympic Games of the modern era" },
  sum: { pt: "Em abril de 1896, mais de 1.500 anos depois dos últimos Jogos da Antiguidade, Atenas sediou a primeira Olimpíada moderna. Idealizados pelo francês Pierre de Coubertin, os Jogos reuniram 241 atletas de 14 países num estádio de mármore restaurado — e terminaram com a vitória inesperada de um grego na primeira maratona da história.", en: "In April 1896, more than 1,500 years after the last Games of antiquity, Athens hosted the first modern Olympics. Conceived by the Frenchman Pierre de Coubertin, the Games brought together 241 athletes from 14 nations in a restored marble stadium — and ended with an unexpected Greek victory in the first marathon in history." },
  tags: ["sports", "esportes", "Olympic Games", "Jogos Olímpicos", "Olympics", "Olimpíadas", "Athens 1896", "Atenas 1896", "Pierre de Coubertin", "marathon", "maratona", "Spyridon Louis", "event management", "gestão de eventos", "19th century", "século XIX"],
  pro: "sports professional or event manager",
  about: "about the first modern Olympic Games in Athens, 1896",
  vocabCheck: "Check my sports and events vocabulary: tell me if any term would sound wrong or unusual to an English-speaking sports journalist or event organizer, and suggest the standard term.",
  styleCheck: "Comment on register and style: point out phrases that sound unnatural, too informal or translated from Portuguese, and suggest how a sports magazine would phrase them.",
  sources: [
    ["Olympic Games Athens 1896 (Olympics.com)", "https://olympics.com/en/olympic-games/athens-1896"],
    ["Athens 1896: the revival of the Olympic Games (International Olympic Committee)", "https://olympics.com/ioc/news/athens-1896-the-revival-of-the-olympic-games"],
    ["Top reasons why the Athens 1896 Olympics were important for modern sport (Olympics.com)", "https://olympics.com/en/news/top-reasons-why-the-athens-1896-olympics-were-important-for-modern-sport"],
    ["First modern Olympic Games held in Athens (Oxford University Press blog, This Day in World History)", "https://blog.oup.com/?p=22944"],
  ],
  levels: {
    A2: {
      text: `
<h2>The first modern Olympics</h2>
<p>In ancient Greece, the Olympic Games were held for more than a thousand years. Then they stopped. In the nineteenth century, a Frenchman called Pierre de Coubertin had a dream: to bring the Games back. He believed that sport could make young people healthier and help different countries meet in peace.</p>
<p>In 1894, Coubertin organized a meeting in Paris, and the International Olympic Committee was created. The members chose Athens, in Greece, for the first Games, because Greece was the home of the ancient Olympics.</p>
<p>The Games took place from April 6 to April 15, 1896. There were 241 athletes from 14 countries, and all of them were men. They competed in 43 events, including running, swimming, cycling, wrestling and gymnastics. The main stadium was an old stadium made of white marble, which the Greeks repaired for the Games.</p>
<p>The most famous moment was a new race: the marathon. The runners started in the town of Marathon and ran about 40 kilometers to the stadium in Athens. Thousands of people were waiting. The winner was a Greek man, Spyridon Louis, and the crowd went wild. He finished more than seven minutes before the second runner and became a national hero.</p>`,
      vocab: [["ancient", "antigo"], ["to hold (an event)", "realizar (um evento)"], ["dream", "sonho"], ["to bring back", "trazer de volta"], ["healthy", "saudável"], ["peace", "paz"], ["meeting", "reunião"], ["committee", "comitê"], ["to take place", "acontecer, ocorrer"], ["to compete", "competir"], ["event", "prova, modalidade"], ["wrestling", "luta livre"], ["marble", "mármore"], ["to repair", "reformar, consertar"], ["race", "corrida"], ["crowd", "multidão, torcida"], ["hero", "herói"]],
      task: {
        pt: `<p>Escreva de 3 a 5 frases em inglês sobre o texto. Responda: por que Coubertin queria trazer os Jogos de volta? O que aconteceu na maratona? Você gosta de assistir às Olimpíadas? Qual é o seu esporte olímpico favorito?</p><p>Use o passado simples e a voz passiva (<i>was created, were held</i>).</p>`,
        en: `<p>Write 3 to 5 sentences in English about the text. Answer: why did Coubertin want to bring the Games back? What happened in the marathon? Do you like watching the Olympics? What is your favorite Olympic sport?</p><p>Use the past simple and the passive voice (<i>was created, were held</i>).</p>` },
      ex: [
        [
          ["Pierre de Coubertin was from ___.", ["France", "Greece", "England"], "Da França.", "From France."],
          ["Athens was chosen because ___.", ["Greece was the home of the ancient Games", "it was the biggest city", "Coubertin lived there"], "A Grécia era o berço dos Jogos antigos.", "Greece was the home of the ancient Games."],
          ["In 1896, there were athletes from ___ countries.", ["14", "41", "241"], "14 países.", "14 countries."],
          ["All the athletes in 1896 were ___.", ["men", "Greek", "professionals"], "Homens.", "Men."],
          ["The marathon winner was ___.", ["Greek", "French", "American"], "Grego.", "Greek."]
        ],
        [
          ["Very old, from a long time ago, is ___.", ["ancient", "healthy", "modern"], "Ancient — antigo.", "Ancient."],
          ["A group of people who make decisions is a ___.", ["committee", "crowd", "race"], "Committee — comitê.", "Committee."],
          ["A hard white stone used in buildings is ___.", ["marble", "peace", "wood"], "Marble — mármore.", "Marble."],
          ["A large group of people watching is a ___.", ["crowd", "meeting", "hero"], "Crowd — multidão.", "Crowd."],
          ["To happen is to take ___.", ["place", "part", "time"], "Take place — acontecer.", "Take place."]
        ],
        { lines: [
            "Coubertin wanted to bring the Olympic Games [[1]].",
            "The International Olympic [[2]] was created in 1894.",
            "The first modern Games took [[3]] in Athens in 1896.",
            "The stadium was made of [[4]]. The [[5]] was a new race. Spyridon Louis became a national [[6]]."
          ],
          bank: ["back", "Committee", "place", "marble", "marathon", "hero", "away", "part", "glass"],
          answers: { 1: "back", 2: "Committee", 3: "place", 4: "marble", 5: "marathon", 6: "hero" },
          why: {
            1: ["Bring back — trazer de volta.", "Bring back."],
            2: ["Committee — comitê.", "Committee."],
            3: ["Take place — acontecer.", "Take place."],
            4: ["Marble — mármore.", "Marble."],
            5: ["Marathon — maratona.", "Marathon."],
            6: ["Hero — herói.", "Hero."]
          } },
        { id: "passive-past", title: "The Past Passive",
          ipt: "Escolha a forma correta da voz passiva no passado: was/were + particípio.",
          ien: "Choose the correct past passive form: was/were + past participle.",
          lines: [
            "The International Olympic Committee [[1]] in 1894.",
            "The ancient Games [[2]] for more than a thousand years.",
            "Athens [[3]] for the first modern Games.",
            "The marble stadium [[4]] by the Greeks.",
            "Forty-three events [[5]] in 1896."
          ],
          opts: { 1: ["was created", "were created", "created"], 2: ["were held", "was held", "held"], 3: ["was chosen", "were chosen", "chose"], 4: ["was repaired", "were repaired", "repaired"], 5: ["were organized", "was organized", "organized"] },
          answers: { 1: "was created", 2: "were held", 3: "was chosen", 4: "was repaired", 5: "were organized" },
          why: {
            1: ["Singular: was created.", "Singular: was created."],
            2: ["Plural: were held.", "Plural: were held."],
            3: ["Singular: was chosen.", "Singular: was chosen."],
            4: ["Singular: was repaired.", "Singular: was repaired."],
            5: ["Plural: were organized.", "Plural: were organized."]
          } }
      ]
    },
    B1: {
      text: `
<h2>Athens 1896: how the Olympics came back</h2>
<p>The ancient Olympic Games were held at Olympia, in Greece, for more than a millennium before they came to an end in late antiquity. For fifteen centuries, they existed only in books. Then, in the late nineteenth century, a French educator named Pierre de Coubertin set out to revive them.</p>
<p>Coubertin was convinced that physical education built character and that international competition could promote understanding between nations. In June 1894, he gathered delegates from several countries at the Sorbonne, in Paris. The congress approved his proposal and created the International Olympic Committee (IOC). Coubertin had suggested holding the first Games in Paris in 1900, but the delegates preferred an earlier date and a symbolic location: Athens, in 1896.</p>
<p>Organizing the event was not easy. Greece had serious financial difficulties, and some politicians doubted it could afford the Games. Money came from private donors, the sale of commemorative stamps and ticket sales. The ancient Panathenaic Stadium was rebuilt in marble, and new facilities were prepared for shooting, cycling and swimming — the swimming events took place in the open sea.</p>
<p>From April 6 to 15, 1896, 241 athletes from 14 nations competed in 43 events. Women were not allowed to take part. Many competitors were students or members of sports clubs, and some paid for their own trips. On the first day, the American James Connolly won the triple jump and became the first Olympic champion in over 1,500 years. Winners received a silver medal and an olive branch; runners-up received a copper medal.</p>
<p>The highlight, however, was the marathon, a race inspired by a Greek legend about a messenger who ran from Marathon to Athens. Greece had not won any of the earlier track events, so expectations were high. When Spyridon Louis, a local man without an international reputation, entered the stadium in first place, the crowd erupted. His victory turned a modest event into a national celebration — and helped convince the world that the Olympic idea could work.</p>`,
      vocab: [["millennium", "milênio"], ["antiquity", "Antiguidade"], ["educator", "educador"], ["to set out to", "propor-se a"], ["to revive", "reviver, ressuscitar"], ["character", "caráter"], ["delegate", "delegado, representante"], ["congress", "congresso"], ["proposal", "proposta"], ["symbolic", "simbólico"], ["donor", "doador"], ["commemorative stamp", "selo comemorativo"], ["facilities", "instalações"], ["triple jump", "salto triplo"], ["olive branch", "ramo de oliveira"], ["runner-up", "segundo colocado"], ["highlight", "ponto alto"], ["legend", "lenda"], ["to erupt", "explodir (de emoção)"]],
      task: {
        pt: `<p>Escreva um parágrafo de 80 a 120 palavras em inglês. Imagine que você é jornalista em Atenas em abril de 1896. Escreva uma pequena reportagem sobre o dia da maratona: o que aconteceu, como a torcida reagiu e por que a vitória foi importante para a Grécia.</p><p>Dica: use o passado simples, o passado contínuo (<i>the crowd was waiting</i>) e o passado perfeito (<i>Greece had not won</i>).</p>`,
        en: `<p>Write a paragraph of 80 to 120 words in English. Imagine you are a journalist in Athens in April 1896. Write a short report about marathon day: what happened, how the crowd reacted and why the victory was important for Greece.</p><p>Tip: use the past simple, the past continuous (<i>the crowd was waiting</i>) and the past perfect (<i>Greece had not won</i>).</p>` },
      ex: [
        [
          ["Coubertin believed international competition could ___.", ["promote understanding between nations", "make countries richer", "replace schools"], "Promover entendimento entre nações.", "Promote understanding between nations."],
          ["Coubertin had originally suggested ___.", ["Paris in 1900", "Athens in 1894", "London in 1896"], "Paris em 1900.", "Paris in 1900."],
          ["Money for the Games came partly from ___.", ["private donors and stamps", "the IOC only", "other governments"], "Doadores e selos.", "Donors and stamps."],
          ["The swimming events took place ___.", ["in the open sea", "in a new pool", "in a river"], "No mar aberto.", "In the open sea."],
          ["Winners in 1896 received ___.", ["a silver medal and an olive branch", "a gold medal", "money"], "Medalha de prata e ramo de oliveira.", "A silver medal and an olive branch."]
        ],
        { title: "Sports Vocabulary in Context",
          lines: [
            "Coubertin set out to [[1]] the ancient Games.",
            "[[2]] from several countries met at the Sorbonne.",
            "New [[3]] were prepared for shooting and cycling.",
            "The [[4]] received a copper medal.",
            "The marathon was the [[5]] of the Games.",
            "When Louis entered the stadium, the crowd [[6]]."
          ],
          bank: ["revive", "Delegates", "facilities", "runner-up", "highlight", "erupted", "forget", "Tourists", "slept"],
          answers: { 1: "revive", 2: "Delegates", 3: "facilities", 4: "runner-up", 5: "highlight", 6: "erupted" },
          why: {
            1: ["Revive — reviver.", "Revive."],
            2: ["Delegates — delegados.", "Delegates."],
            3: ["Facilities — instalações.", "Facilities."],
            4: ["Runner-up — segundo colocado.", "Runner-up."],
            5: ["Highlight — ponto alto.", "Highlight."],
            6: ["Erupted — explodiu.", "Erupted."]
          } },
        { lines: [
            "Coubertin was a French [[1]].",
            "Sport could promote [[2]] between nations.",
            "Greece had serious [[3]] difficulties.",
            "Athens was a [[4]] location.",
            "Louis had no international [[5]].",
            "His victory became a national [[6]]."
          ],
          hint: { 1: "EDUCATE", 2: "UNDERSTAND", 3: "FINANCE", 4: "SYMBOL", 5: "REPUTE", 6: "CELEBRATE" },
          answers: { 1: "educator", 2: "understanding", 3: "financial", 4: "symbolic", 5: "reputation", 6: "celebration" },
          why: {
            1: ["Pessoa — educator.", "Person — educator."],
            2: ["Substantivo — understanding.", "Noun — understanding."],
            3: ["Adjetivo — financial.", "Adjective — financial."],
            4: ["Adjetivo — symbolic.", "Adjective — symbolic."],
            5: ["Substantivo — reputation.", "Noun — reputation."],
            6: ["Substantivo — celebration.", "Noun — celebration."]
          } },
        [
          ["Some competitors paid for their own trips, which suggests the athletes were ___.", ["amateurs", "very rich professionals", "sponsored by governments"], "Amadores.", "Amateurs."],
          ["Expectations for the marathon were high because ___.", ["Greece hadn't won the earlier track events", "Louis was famous", "it was the first event"], "A Grécia não tinha vencido as provas anteriores.", "Greece hadn't won earlier track events."],
          ["The phrase \"existed only in books\" means the Games ___.", ["were only a memory from history", "were very popular", "were written about every year"], "Eram só memória histórica.", "Were only a historical memory."],
          ["The last sentence suggests that before 1896 ___.", ["not everyone believed the Olympic idea would work", "everyone loved the Olympics", "the IOC had failed many times"], "Nem todos acreditavam na ideia.", "Not everyone believed in it."]
        ]
      ]
    },
    B2: {
      text: `
<h2>Reviving Olympia: the improbable success of Athens 1896</h2>
<p>When the first modern Olympic Games opened in Athens on 6 April 1896, it was by no means certain that they would succeed. The idea belonged to Pierre de Coubertin, a French aristocrat and educational reformer who had been impressed by the role of games in English public schools and who believed that athletic competition could foster both individual character and peaceful relations between nations. At an international congress held at the Sorbonne in June 1894, he persuaded the delegates to establish the International Olympic Committee. Although Coubertin had envisaged a first edition in Paris in 1900, the congress opted for Athens two years earlier, a choice that tied the new movement to its ancient prestige.</p>
<p>The decision placed a heavy burden on a small and financially strained state. Some Greek politicians argued that the country could not afford the expense, and for a time the project seemed likely to collapse. It was rescued largely by private generosity and public enthusiasm: a wealthy benefactor paid for the restoration of the ancient Panathenaic Stadium in white marble, while the sale of commemorative stamps and tickets covered other costs. Facilities were improvised where necessary — the swimming races, for instance, were held in the cold waters of the Bay of Zea.</p>
<p>By modern standards, the Games were modest. Some 241 athletes from 14 nations, all of them men, competed in 43 events across nine sports. Most were amateurs, and teams were assembled informally; several American competitors were university students who travelled at their own expense. Winners were awarded a silver medal, a diploma and an olive branch, while runners-up received copper medals and a laurel branch. Third-placed athletes received nothing, although the IOC later retroactively classified them as bronze medalists.</p>
<p>What turned the event into a triumph was the marathon, a race proposed by the French scholar Michel Bréal and inspired by the legend of a messenger who ran from Marathon to Athens to announce a victory. Greece had been disappointed in the earlier athletics events, so national hopes rested on this one race. When Spyridon Louis, a local man who had not even won the Greek trial race, entered the stadium well ahead of his rivals, the crowd's response became the defining image of the Games. His victory demonstrated that the Olympics could generate genuine popular emotion — a lesson that would shape the movement for the next century and beyond.</p>`,
      vocab: [["by no means", "de modo algum"], ["aristocrat", "aristocrata"], ["reformer", "reformador"], ["to foster", "fomentar, promover"], ["to persuade", "persuadir"], ["to envisage", "prever, imaginar"], ["to opt for", "optar por"], ["prestige", "prestígio"], ["burden", "fardo, ônus"], ["strained", "sobrecarregado, apertado"], ["to collapse", "fracassar, desmoronar"], ["generosity", "generosidade"], ["benefactor", "benfeitor"], ["modest", "modesto"], ["amateur", "amador"], ["at one's own expense", "às próprias custas"], ["laurel", "louro"], ["retroactively", "retroativamente"], ["scholar", "estudioso"], ["trial race", "prova seletiva"], ["defining", "marcante, definidor"]],
      task: {
        pt: `<p>Escreva de 150 a 200 palavras em inglês, em dois parágrafos.</p><ol><li>Explique por que o sucesso de Atenas 1896 era incerto e o que o tornou um triunfo.</li><li>Hoje, sediar as Olimpíadas custa bilhões. Na sua opinião, vale a pena para um país? Dê argumentos a favor e contra.</li></ol>`,
        en: `<p>Write 150 to 200 words in English, in two paragraphs.</p><ol><li>Explain why the success of Athens 1896 was uncertain and what turned it into a triumph.</li><li>Today, hosting the Olympics costs billions. In your opinion, is it worth it for a country? Give arguments for and against.</li></ol>` },
      ex: [
        [
          ["Coubertin was influenced by ___.", ["the role of games in English schools", "ancient Greek philosophers only", "American universities"], "Esportes nas escolas inglesas.", "Games in English schools."],
          ["Choosing Athens ___.", ["linked the movement to ancient prestige", "was Coubertin's first idea", "made the Games cheaper"], "Ligou o movimento ao prestígio antigo.", "Linked it to ancient prestige."],
          ["The project was rescued mainly by ___.", ["private generosity and public enthusiasm", "the French government", "the IOC's money"], "Generosidade privada e entusiasmo popular.", "Private generosity and public enthusiasm."],
          ["Third-placed athletes in 1896 ___.", ["received nothing at the time", "got bronze medals", "got olive branches"], "Não receberam nada na época.", "Received nothing at the time."],
          ["Before the marathon, Spyridon Louis ___.", ["had not won the Greek trial race", "was a famous champion", "had won the triple jump"], "Não tinha vencido a seletiva.", "Hadn't won the trial race."]
        ],
        { lines: [
            "It was [[1]] no means certain that the Games would succeed.",
            "Athletic competition could foster both individual character [[2]] peaceful relations.",
            "The congress opted [[3]] Athens.",
            "For a time, the project seemed likely [[4]] collapse.",
            "Some 241 athletes, all [[5]] them men, competed in 43 events.",
            "Several students travelled at [[6]] own expense.",
            "Third-placed athletes received nothing, [[7]] the IOC later classified them as bronze medalists.",
            "Louis had not [[8]] won the Greek trial race."
          ],
          answers: { 1: "by", 2: "and", 3: "for", 4: "to", 5: "of", 6: "their", 7: ["although", "though"], 8: "even" },
          why: {
            1: ["By no means — de modo algum.", "By no means."],
            2: ["Both X and Y.", "Both X and Y."],
            3: ["Opt for.", "Opt for."],
            4: ["Likely to + verbo.", "Likely to + verb."],
            5: ["All of them.", "All of them."],
            6: ["At their own expense.", "At their own expense."],
            7: ["Although — embora.", "Although."],
            8: ["Not even — nem sequer.", "Not even."]
          } },
        { lines: [
            "Coubertin was an educational [[1]].",
            "Greece was financially [[2]].",
            "The marble stadium was paid for by a wealthy [[3]].",
            "The 1896 Games were [[4]] by modern standards.",
            "The IOC later classified them as bronze medalists [[5]].",
            "Louis's victory was the [[6]] image of the Games."
          ],
          hint: { 1: "REFORM", 2: "STRAIN", 3: "BENEFIT", 4: "MODESTY", 5: "RETROACTIVE", 6: "DEFINE" },
          answers: { 1: "reformer", 2: "strained", 3: "benefactor", 4: "modest", 5: "retroactively", 6: "defining" },
          why: {
            1: ["Pessoa — reformer.", "Person — reformer."],
            2: ["Adjetivo — strained.", "Adjective — strained."],
            3: ["Benefactor — benfeitor.", "Benefactor."],
            4: ["Adjetivo — modest.", "Adjective — modest."],
            5: ["Advérbio — retroactively.", "Adverb — retroactively."],
            6: ["Adjetivo — defining.", "Adjective — defining."]
          } },
        { lines: [
            ["It was not at all certain that the Games would succeed.", "MEANS", "It was [[1]] certain that the Games would succeed."],
            ["The congress chose Athens instead of Paris.", "OPTED", "The congress [[2]] instead of Paris."],
            ["Some politicians said Greece did not have enough money for the Games.", "AFFORD", "Some politicians said Greece [[3]] the Games."],
            ["Several students paid for their own travel.", "EXPENSE", "Several students travelled [[4]]."],
            ["Louis had not won the trial race, which was surprising.", "EVEN", "Surprisingly, Louis [[5]] the trial race."]
          ],
          answers: {
            1: ["by no means"],
            2: ["opted for Athens"],
            3: ["could not afford", "couldn't afford", "could not afford to host", "couldn't afford to host"],
            4: ["at their own expense"],
            5: ["had not even won", "hadn't even won"]
          },
          why: {
            1: ["By no means.", "By no means."],
            2: ["Opt for.", "Opt for."],
            3: ["Could not afford.", "Could not afford."],
            4: ["At their own expense.", "At their own expense."],
            5: ["Not even + particípio.", "Not even + participle."]
          } }
      ]
    },
    C1: {
      text: `
<h2>Inventing tradition: Athens 1896 and the making of the modern Olympics</h2>
<p>The modern Olympic movement presents itself as the heir of antiquity, yet its first edition was less a restoration than an act of creative reinterpretation. The ancient festival at Olympia had been a religious occasion confined to Greek-speaking men; the Games that opened in Athens on 6 April 1896 were a secular, international and self-consciously modern undertaking, conceived by a French aristocrat whose inspiration owed at least as much to the playing fields of English schools as to classical scholarship. Pierre de Coubertin's conviction that sport could cultivate character and foster amity between nations gave the project its moral rationale; the congress he convened at the Sorbonne in 1894, which founded the International Olympic Committee, gave it institutional form.</p>
<p>The choice of Athens, made over Coubertin's own preference for Paris in 1900, lent the venture borrowed legitimacy but also exposed it to considerable risk. Greece was a small state under acute fiscal pressure, and influential voices questioned whether it should bear the cost at all. That the Games went ahead owed much to private munificence — the restoration of the Panathenaic Stadium in Pentelic marble was funded by a single wealthy donor — and to revenue from commemorative stamps and tickets. Improvisation filled the remaining gaps: swimmers raced in the open waters of the Bay of Zea, and the organizers drew up programmes with few modern precedents to guide them.</p>
<p>Measured against its successors, the event was strikingly small. Around 241 athletes from 14 nations contested 43 events, and women were excluded altogether. Participation was overwhelmingly amateur and often haphazard; some competitors were tourists or students who entered more or less on impulse. Even the hierarchy of rewards differed from today's: victors received silver medals and olive branches, runners-up copper, and third place nothing at all — the gold, silver and bronze sequence being a later convention applied retroactively.</p>
<p>Yet it was precisely an invented element that secured the Games' place in public imagination. The marathon, proposed by the philologist Michel Bréal and based on a legend of dubious historicity, had no ancient Olympic precedent. Its victory by Spyridon Louis, a local man who had finished only fifth in the Greek trial, fused athletic achievement with national feeling and supplied the movement with its founding myth. The lesson was not lost on later organizers: the power of the Olympics would rest less on fidelity to the past than on their capacity to generate shared emotion around carefully staged traditions — some of them barely older than the spectators who cherished them.</p>`,
      vocab: [["heir", "herdeiro"], ["reinterpretation", "reinterpretação"], ["secular", "secular, laico"], ["self-consciously", "deliberadamente, de modo consciente"], ["undertaking", "empreendimento"], ["amity", "amizade, concórdia"], ["rationale", "justificativa"], ["to convene", "convocar"], ["legitimacy", "legitimidade"], ["fiscal", "fiscal, orçamentário"], ["munificence", "generosidade, liberalidade"], ["revenue", "receita"], ["precedent", "precedente"], ["haphazard", "desorganizado, ao acaso"], ["on impulse", "por impulso"], ["philologist", "filólogo"], ["dubious", "duvidoso"], ["historicity", "historicidade"], ["to fuse", "fundir"], ["fidelity", "fidelidade"], ["to cherish", "estimar, prezar"]],
      task: {
        pt: `<p>Escreva um ensaio curto, de 250 a 300 palavras, em inglês. Pergunta: \"O poder das Olimpíadas depende menos da fidelidade ao passado do que da capacidade de gerar emoção coletiva.\" Você concorda? Use Atenas 1896 como exemplo e pelo menos um exemplo de tradição esportiva ou cerimônia atual.</p><p>Considere um contra-argumento e conclua com sua posição. Use registro formal.</p>`,
        en: `<p>Write a short essay of 250 to 300 words in English. Question: "The power of the Olympics depends less on fidelity to the past than on the capacity to generate collective emotion." Do you agree? Use Athens 1896 as an example and at least one example of a current sporting tradition or ceremony.</p><p>Address a counterargument and end with your position. Use a formal register.</p>` },
      about: "on whether the Olympics depend more on tradition or on collective emotion",
      ex: [
        [
          ["The author describes the 1896 Games as ___.", ["a creative reinterpretation of antiquity", "a faithful restoration", "a religious festival"], "Uma reinterpretação criativa.", "A creative reinterpretation."],
          ["Coubertin's inspiration came partly from ___.", ["English school sports", "Greek religion", "the French army"], "Esportes das escolas inglesas.", "English school sports."],
          ["Choosing Athens gave the Games ___.", ["borrowed legitimacy but also risk", "financial security", "Coubertin's approval from the start"], "Legitimidade emprestada, mas também risco.", "Borrowed legitimacy and risk."],
          ["The phrase \"the gold, silver and bronze sequence being a later convention\" means ___.", ["that medal system was created afterwards", "gold was given in 1896", "bronze was more valuable"], "Esse sistema foi criado depois.", "That system came later."],
          ["The marathon was ___.", ["a new event with no ancient Olympic precedent", "the oldest Olympic event", "proposed by Coubertin"], "Uma prova nova, sem precedente antigo.", "A new event with no ancient precedent."],
          ["The final sentence suggests that some Olympic traditions ___.", ["are actually quite recent", "date back to Olympia", "are disliked by spectators"], "São na verdade recentes.", "Are actually recent."]
        ],
        { lines: [
            "Its first edition was less a restoration [[1]] an act of creative reinterpretation.",
            "His inspiration owed at least as much to English schools [[2]] to classical scholarship.",
            "The choice was made [[3]] Coubertin's own preference for Paris.",
            "Voices questioned whether Greece should bear the cost [[4]] all.",
            "[[5]] the Games went ahead owed much to private munificence.",
            "Women were excluded [[6]].",
            "Louis had finished only fifth in the Greek trial, yet it was [[7]] who won.",
            "The lesson was not lost [[8]] later organizers."
          ],
          answers: { 1: "than", 2: "as", 3: "over", 4: "at", 5: "That", 6: "altogether", 7: "he", 8: "on" },
          why: {
            1: ["Less X than Y.", "Less X than Y."],
            2: ["As much to X as to Y.", "As much to X as to Y."],
            3: ["Over = em detrimento de.", "Over = in preference to."],
            4: ["At all.", "At all."],
            5: ["Oração sujeito: That...", "Noun clause subject: That..."],
            6: ["Altogether — completamente.", "Altogether."],
            7: ["Clivagem: it was he who.", "Cleft: it was he who."],
            8: ["Be lost on — passar despercebido a.", "Be lost on."]
          } },
        { lines: [
            "The modern movement presents itself as the [[1]] of antiquity.",
            "The 1896 Games were a [[2]] modern undertaking.",
            "Athens lent the venture borrowed [[3]].",
            "The stadium was restored thanks to private [[4]].",
            "The legend has dubious [[5]].",
            "The Olympics' power did not rest on [[6]] to the past."
          ],
          hint: { 1: "INHERIT", 2: "CONSCIOUS", 3: "LEGITIMATE", 4: "MUNIFICENT", 5: "HISTORY", 6: "FAITHFUL" },
          answers: { 1: "heir", 2: "self-consciously", 3: "legitimacy", 4: "munificence", 5: "historicity", 6: "fidelity" },
          why: {
            1: ["Heir — herdeiro.", "Heir."],
            2: ["Self- + consciously.", "Self- + consciously."],
            3: ["Substantivo — legitimacy.", "Noun — legitimacy."],
            4: ["Substantivo — munificence.", "Noun — munificence."],
            5: ["Substantivo — historicity.", "Noun — historicity."],
            6: ["Substantivo — fidelity.", "Noun — fidelity."]
          } },
        { lines: [
            ["The first edition was a creative reinterpretation rather than a restoration.", "LESS", "The first edition was [[1]] an act of creative reinterpretation."],
            ["Athens was chosen although Coubertin preferred Paris.", "PREFERENCE", "Athens was chosen over [[2]] for Paris."],
            ["The Games went ahead largely because of private generosity.", "OWED", "That the Games went ahead [[3]] private generosity."],
            ["Women were not allowed to take part at all.", "ALTOGETHER", "Women [[4]]."],
            ["Later organizers understood the lesson.", "LOST", "The lesson [[5]] later organizers."]
          ],
          answers: {
            1: ["less a restoration than"],
            2: ["Coubertin's own preference", "Coubertin's preference"],
            3: ["owed much to", "owed a great deal to", "owed a lot to"],
            4: ["were excluded altogether", "were barred altogether"],
            5: ["was not lost on", "wasn't lost on"]
          },
          why: {
            1: ["Less X than Y.", "Less X than Y."],
            2: ["Over sb's preference for.", "Over sb's preference for."],
            3: ["Owe much to.", "Owe much to."],
            4: ["Excluded altogether.", "Excluded altogether."],
            5: ["Be not lost on.", "Be not lost on."]
          } }
      ]
    }
  }
};
