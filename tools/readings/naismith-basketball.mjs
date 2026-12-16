export default {
  set: "naismith-basketball", area: "esportes", icon: "🏀", order: 611, year: 1891,
  title: "Two Peach Baskets",
  sub: { pt: "James Naismith e a invenção do basquete (1891)", en: "James Naismith and the invention of basketball (1891)" },
  sum: { pt: "Em dezembro de 1891, numa escola da ACM em Springfield, nos Estados Unidos, o professor canadense James Naismith recebeu duas semanas para inventar um jogo coletivo que pudesse ser praticado dentro de um ginásio no inverno. Com dois cestos de pêssego, uma bola de futebol e 13 regras, ele criou o basquete — um esporte desenhado de propósito para reduzir o contato físico e valorizar a habilidade.", en: "In December 1891, at a YMCA school in Springfield, Massachusetts, the Canadian instructor James Naismith was given two weeks to invent a team game that could be played indoors during the winter. With two peach baskets, a soccer ball and 13 rules, he created basketball — a sport deliberately designed to reduce physical contact and reward skill." },
  tags: ["sports", "esportes", "basketball", "basquete", "James Naismith", "YMCA", "ACM", "rules", "regras", "game design", "design de jogos", "physical education", "educação física", "invention", "invenção", "19th century", "século XIX"],
  pro: "sports professional or physical education teacher",
  about: "about the invention of basketball",
  vocabCheck: "Check my sports vocabulary: tell me if any term would sound wrong or unusual to an English-speaking coach, referee or physical education teacher, and suggest the standard term.",
  styleCheck: "Comment on register and style: point out phrases that sound unnatural, too informal or translated from Portuguese, and suggest how a sports writer would phrase them.",
  sources: [
    ["This Date in History: Naismith invents basketball on December 21, 1891 (McGill University)", "https://www.mcgill.ca/channels/node/78462"],
    ["James Naismith (Lemelson Center, MIT)", "https://lemelson.mit.edu/resources/james-naismith"],
    ["How a College Gym Teacher in Massachusetts Invented a New Sport (Smithsonian Magazine)", "https://www.smithsonianmag.com/smart-news/how-a-college-gym-teacher-in-massachusetts-invented-a-new-sport-to-keep-his-students-entertained-and-fit-during-the-frigid-winter-180985651/"],
    ["First basketball game played (HISTORY)", "https://www.history.com/this-day-in-history/december-21/basketball-invention-james-naismith"],
    ["Why basketball is the only major sport invented in the United States (National Geographic)", "https://www.nationalgeographic.com/history/article/basketball-only-major-sport-invented-united-states-how-it-was-created"],
  ],
  levels: {
    A2: {
      text: `
<h2>A game for the winter</h2>
<p>Basketball is one of the few big sports with a clear birthday: December 21, 1891. Its inventor was James Naismith, a teacher from Canada. He worked at a school for YMCA instructors in Springfield, a city in the northeast of the United States.</p>
<p>The winter there is very cold, and the students had to stay inside the gym. They were bored with exercises, and the class was noisy. Naismith's boss gave him a challenge: create a new game for the gym in two weeks.</p>
<p>Naismith thought about the problem. Games like rugby and American football were too rough for a small gym with a hard floor. So he decided that players could not run with the ball and could not push or hold other players. To score, they had to throw the ball into a goal high above their heads. A high goal meant that skill was more important than strength.</p>
<p>He asked for boxes, but the school only had two peach baskets. He nailed them to a balcony at each end of the gym, about three meters high. He wrote 13 rules and pinned them to the wall. Eighteen students played, nine on each team, with a soccer ball. The final score was 1–0. Every time a team scored, someone had to climb a ladder to get the ball out of the basket!</p>`,
      vocab: [["inventor", "inventor"], ["gym", "ginásio"], ["bored", "entediado"], ["noisy", "barulhento"], ["boss", "chefe"], ["challenge", "desafio"], ["rough", "violento, bruto"], ["floor", "chão, piso"], ["to push", "empurrar"], ["to score", "marcar ponto"], ["goal", "gol, meta"], ["skill", "habilidade"], ["strength", "força"], ["peach basket", "cesto de pêssegos"], ["to nail", "pregar"], ["ladder", "escada (de mão)"]],
      task: {
        pt: `<p>Escreva de 3 a 5 frases em inglês sobre o texto. Responda: por que Naismith criou o basquete? Que regras ele criou para o jogo não ser violento? Você joga ou assiste a algum esporte? Qual?</p><p>Use o passado simples e <i>couldn't / had to</i>.</p>`,
        en: `<p>Write 3 to 5 sentences in English about the text. Answer: why did Naismith create basketball? What rules did he make so the game wasn't rough? Do you play or watch any sport? Which one?</p><p>Use the past simple and <i>couldn't / had to</i>.</p>` },
      ex: [
        [
          ["James Naismith was from ___.", ["Canada", "England", "Brazil"], "Do Canadá.", "From Canada."],
          ["The students had to stay inside because ___.", ["the winter was very cold", "it was raining", "the field was closed"], "O inverno era muito frio.", "The winter was very cold."],
          ["Naismith had ___ to create the game.", ["two weeks", "two months", "two days"], "Duas semanas.", "Two weeks."],
          ["The goal was high so that ___ was more important.", ["skill", "strength", "speed"], "A habilidade.", "Skill."],
          ["The first game ended ___.", ["1–0", "10–8", "0–0"], "1 a 0.", "1–0."]
        ],
        [
          ["A big room for sports is a ___.", ["gym", "ladder", "balcony"], "Gym — ginásio.", "Gym."],
          ["A difficult task that tests you is a ___.", ["challenge", "goal", "floor"], "Challenge — desafio.", "Challenge."],
          ["A game with a lot of physical contact is ___.", ["rough", "bored", "high"], "Rough — violento.", "Rough."],
          ["Physical power is ___.", ["strength", "skill", "score"], "Strength — força.", "Strength."],
          ["You climb a ___ to reach high places.", ["ladder", "basket", "wall"], "Ladder — escada.", "Ladder."]
        ],
        { lines: [
            "Basketball was invented in [[1]].",
            "The students were [[2]] with exercises in the gym.",
            "Players could not [[3]] other players.",
            "Naismith used two peach [[4]]. He wrote 13 [[5]]. Someone climbed a [[6]] to get the ball."
          ],
          bank: ["1891", "bored", "push", "baskets", "rules", "ladder", "1981", "happy", "boxes"],
          answers: { 1: "1891", 2: "bored", 3: "push", 4: "baskets", 5: "rules", 6: "ladder" },
          why: {
            1: ["1891.", "1891."],
            2: ["Bored — entediados.", "Bored."],
            3: ["Push — empurrar.", "Push."],
            4: ["Baskets — cestos.", "Baskets."],
            5: ["Rules — regras.", "Rules."],
            6: ["Ladder — escada.", "Ladder."]
          } },
        { id: "could-had-to", title: "Couldn't and Had To",
          ipt: "Escolha a forma correta. Couldn't = não podia; had to = tinha que.",
          ien: "Choose the correct form. Couldn't = it wasn't allowed or possible; had to = it was necessary.",
          lines: [
            "Players [[1]] run with the ball.",
            "To score, they [[2]] throw the ball into the basket.",
            "The students [[3]] play outside because of the snow.",
            "Someone [[4]] climb a ladder after every goal.",
            "Players [[5]] hold or push other players."
          ],
          opts: { 1: ["couldn't", "had to", "didn't have to"], 2: ["had to", "couldn't", "hadn't"], 3: ["couldn't", "had to", "must"], 4: ["had to", "couldn't", "has"], 5: ["couldn't", "had to", "hadn't to"] },
          answers: { 1: "couldn't", 2: "had to", 3: "couldn't", 4: "had to", 5: "couldn't" },
          why: {
            1: ["Proibido: couldn't.", "Not allowed: couldn't."],
            2: ["Necessário: had to.", "Necessary: had to."],
            3: ["Impossível: couldn't.", "Not possible: couldn't."],
            4: ["Necessário: had to.", "Necessary: had to."],
            5: ["Proibido: couldn't.", "Not allowed: couldn't."]
          } }
      ]
    },
    B1: {
      text: `
<h2>How basketball was designed in two weeks</h2>
<p>Most sports developed slowly over centuries, with no single inventor. Basketball is an exception. It was created on purpose, in a matter of days, by a 30-year-old Canadian instructor named James Naismith, who was working at the International YMCA Training School in Springfield, Massachusetts.</p>
<p>In late 1891, the school had a problem. During the long New England winter, its students — young men training to become YMCA directors — were confined to the gym, where marching and gymnastics left them bored and restless. The head of the physical education department, Luther Gulick, asked Naismith to invent an indoor game that would be interesting, easy to learn and safe to play in a small space. He gave him two weeks.</p>
<p>Naismith approached the task like an engineer. He looked at existing sports and asked what made them dangerous indoors. Tackling was the main problem, and tackling was necessary because players ran with the ball. So his first decision was that the ball would be moved only by passing. Next, he realized that a goal on the ground encouraged players to throw the ball hard. If the goal was placed horizontally and high above the floor, players would have to throw it in a gentle arc, which required accuracy rather than force.</p>
<p>The equipment was improvised. The school's superintendent of buildings could not find the boxes Naismith wanted, so he offered two old peach baskets, which were nailed to the balcony at each end of the gym, about ten feet (three meters) up. On December 21, 1891, Naismith posted 13 rules on the wall, divided his class of 18 into two teams of nine and threw a soccer ball into the air. The only goal of the game was scored by a student named William Chase. Within a few years, thanks to the YMCA's international network, the new game had spread across the United States and abroad.</p>`,
      vocab: [["exception", "exceção"], ["on purpose", "de propósito"], ["confined to", "confinado a"], ["restless", "inquieto"], ["department", "departamento"], ["to approach", "abordar"], ["existing", "existente"], ["tackling", "derrubar o adversário"], ["passing", "passe"], ["horizontally", "horizontalmente"], ["arc", "arco, curva"], ["accuracy", "precisão"], ["force", "força"], ["equipment", "equipamento"], ["improvised", "improvisado"], ["superintendent", "zelador-chefe, administrador"], ["network", "rede"], ["abroad", "no exterior"]],
      task: {
        pt: `<p>Escreva um parágrafo de 80 a 120 palavras em inglês. Explique, com as suas palavras, como cada decisão de Naismith resolveu um problema (correr com a bola, o gol no chão). Depois, invente uma regra nova para um esporte que você conhece e explique que problema ela resolveria.</p><p>Dica: use <i>so, because, so that</i> e <i>if + passado, would</i>.</p>`,
        en: `<p>Write a paragraph of 80 to 120 words in English. Explain, in your own words, how each of Naismith's decisions solved a problem (running with the ball, a goal on the ground). Then invent a new rule for a sport you know and explain what problem it would solve.</p><p>Tip: use <i>so, because, so that</i> and <i>if + past, would</i>.</p>` },
      ex: [
        [
          ["Basketball is unusual because ___.", ["it had a single inventor", "it is very old", "it is played outside"], "Teve um único inventor.", "It had a single inventor."],
          ["Luther Gulick wanted a game that was ___.", ["interesting, easy and safe", "fast and violent", "only for experts"], "Interessante, fácil e seguro.", "Interesting, easy and safe."],
          ["Naismith decided players could not run with the ball because ___.", ["running led to tackling", "the gym was dark", "it was too slow"], "Correr levava a derrubar os outros.", "Running led to tackling."],
          ["A high, horizontal goal required ___.", ["accuracy", "strength", "speed"], "Precisão.", "Accuracy."],
          ["The game spread quickly because of ___.", ["the YMCA's network", "newspapers", "television"], "A rede da ACM.", "The YMCA's network."]
        ],
        { title: "Sports Vocabulary in Context",
          lines: [
            "Basketball was created [[1]] purpose.",
            "The students were bored and [[2]].",
            "[[3]] was dangerous in a small gym.",
            "The ball would be moved only by [[4]].",
            "A high goal required [[5]] rather than force.",
            "The [[6]] was improvised: two peach baskets."
          ],
          bank: ["on", "restless", "Tackling", "passing", "accuracy", "equipment", "in", "relaxed", "kicking"],
          answers: { 1: "on", 2: "restless", 3: "Tackling", 4: "passing", 5: "accuracy", 6: "equipment" },
          why: {
            1: ["On purpose — de propósito.", "On purpose."],
            2: ["Restless — inquietos.", "Restless."],
            3: ["Tackling — derrubar o adversário.", "Tackling."],
            4: ["Passing — passes.", "Passing."],
            5: ["Accuracy — precisão.", "Accuracy."],
            6: ["Equipment — equipamento.", "Equipment."]
          } },
        { lines: [
            "Most sports developed with no single [[1]].",
            "The game had to be [[2]] in a small space.",
            "Tackling was [[3]] indoors.",
            "Players had to throw the ball [[4]].",
            "Naismith's solution was very [[5]].",
            "The game became popular [[6]]."
          ],
          hint: { 1: "INVENT", 2: "SAFETY", 3: "DANGER", 4: "GENTLE", 5: "CREATE", 6: "INTERNATIONAL" },
          answers: { 1: "inventor", 2: "safe", 3: "dangerous", 4: "gently", 5: "creative", 6: "internationally" },
          why: {
            1: ["Substantivo de pessoa — inventor.", "Person noun — inventor."],
            2: ["Adjetivo — safe.", "Adjective — safe."],
            3: ["Adjetivo — dangerous.", "Adjective — dangerous."],
            4: ["Advérbio — gently.", "Adverb — gently."],
            5: ["Adjetivo — creative.", "Adjective — creative."],
            6: ["Advérbio — internationally.", "Adverb — internationally."]
          } },
        [
          ["The text says Naismith approached the task \"like an engineer\" because he ___.", ["analyzed problems and designed solutions", "built the gym himself", "studied engineering"], "Analisou problemas e projetou soluções.", "Analyzed problems and designed solutions."],
          ["Without the peach baskets, the game might have used ___.", ["boxes", "nets", "chairs"], "Caixas.", "Boxes."],
          ["The score of 1–0 suggests that ___.", ["scoring was difficult at first", "the players were lazy", "the game was short"], "Marcar era difícil no início.", "Scoring was difficult at first."],
          ["The name \"basketball\" probably comes from ___.", ["the peach baskets", "Naismith's family", "a city"], "Dos cestos de pêssego.", "The peach baskets."]
        ]
      ]
    },
    B2: {
      text: `
<h2>Designing a sport from first principles</h2>
<p>Unlike football or cricket, which evolved over centuries from folk games, basketball can be traced to a specific person, place and date. In December 1891, James Naismith, a Canadian graduate of McGill University teaching at the International YMCA Training School in Springfield, Massachusetts, was asked to devise an indoor activity for a class of young men who had grown tired of calisthenics during the New England winter. His supervisor, Luther Gulick, gave him two weeks. What Naismith produced was not simply a pastime but a deliberate exercise in design.</p>
<p>Naismith later explained that he began by identifying the features of existing sports that made them unsuitable for a gym. Rough play was the chief concern, and he traced it to a single cause: players who carried the ball had to be stopped by tackling. Eliminate running with the ball, and tackling would no longer be necessary. The ball would therefore be advanced only by throwing it. He then turned to the goal. A vertical target at ground level rewards power, which tempts players to hurl the ball; a horizontal target raised above head height can only be reached with a lofted, controlled shot. By placing the goal out of reach, he shifted the advantage from strength to skill — and made it almost impossible for defenders to crowd around it.</p>
<p>The details were settled with whatever was at hand. Asked for two boxes, the building superintendent produced two peach baskets, which were fastened to the lower rail of the gym's balcony, roughly ten feet above the floor — the height at which the rim still hangs today. On December 21, Naismith pinned up thirteen rules, several of which survive almost unchanged: the ball may be thrown in any direction with one or both hands; a player cannot run with it; shouldering, holding, pushing and striking opponents are not allowed. The first game, played by eighteen students with a soccer ball, ended 1–0.</p>
<p>The game's subsequent spread owed much to the institution where it was born. YMCA instructors carried it to cities across North America and overseas within a few years, and the rules were soon adapted — dribbling and open-bottomed nets came later. Yet the core of Naismith's design endured. In 2010, his original two-page typescript of the rules was sold at auction for about 4.3 million dollars, a price that reflects how a two-week assignment became one of the world's most widely played sports.</p>`,
      vocab: [["folk game", "jogo popular tradicional"], ["to devise", "conceber, criar"], ["calisthenics", "calistenia, ginástica"], ["pastime", "passatempo"], ["deliberate", "deliberado, intencional"], ["unsuitable", "inadequado"], ["chief", "principal"], ["to advance (the ball)", "avançar (com a bola)"], ["to hurl", "arremessar com força"], ["lofted", "lançado para o alto"], ["to crowd around", "aglomerar-se em volta"], ["at hand", "à mão, disponível"], ["to fasten", "prender, fixar"], ["rail", "grade, parapeito"], ["rim", "aro"], ["shouldering", "empurrar com o ombro"], ["to strike", "golpear"], ["dribbling", "drible, quicar a bola"], ["to endure", "perdurar"], ["typescript", "texto datilografado"], ["auction", "leilão"]],
      task: {
        pt: `<p>Escreva de 150 a 200 palavras em inglês, em dois parágrafos.</p><ol><li>Explique como Naismith usou um raciocínio de \"problema e solução\" para criar o basquete.</li><li>Escolha um esporte que você conhece. Que regra você mudaria para torná-lo mais seguro, mais justo ou mais interessante? Justifique como Naismith faria.</li></ol>`,
        en: `<p>Write 150 to 200 words in English, in two paragraphs.</p><ol><li>Explain how Naismith used "problem and solution" reasoning to create basketball.</li><li>Choose a sport you know. What rule would you change to make it safer, fairer or more interesting? Justify it the way Naismith would.</li></ol>` },
      ex: [
        [
          ["Basketball differs from football and cricket because it ___.", ["can be traced to one inventor and date", "is older", "began outdoors"], "Tem inventor e data conhecidos.", "It has a known inventor and date."],
          ["Naismith traced rough play to ___.", ["the need to tackle ball carriers", "the hard floor", "the size of the ball"], "A necessidade de derrubar quem carrega a bola.", "The need to tackle ball carriers."],
          ["A horizontal goal above head height ___.", ["rewards controlled shots", "rewards powerful throws", "helps defenders"], "Favorece arremessos controlados.", "Rewards controlled shots."],
          ["The ten-foot height of the first baskets ___.", ["is still the standard today", "was later doubled", "was chosen by the students"], "Ainda é o padrão.", "Is still the standard."],
          ["Dribbling was ___.", ["added to the game later", "in the original rules", "always forbidden"], "Acrescentado depois.", "Added later."]
        ],
        { lines: [
            "Basketball can be traced [[1]] a specific person, place and date.",
            "The students had grown tired [[2]] calisthenics.",
            "What Naismith produced was not simply a pastime [[3]] a deliberate exercise in design.",
            "Eliminate running with the ball, and tackling would no [[4]] be necessary.",
            "The goal could [[5]] be reached with a lofted shot.",
            "The details were settled with whatever was [[6]] hand.",
            "Several of the rules survive almost unchanged; one says a player cannot run [[7]] the ball.",
            "The game's spread owed much [[8]] the institution where it was born."
          ],
          answers: { 1: "to", 2: "of", 3: "but", 4: "longer", 5: "only", 6: "at", 7: "with", 8: "to" },
          why: {
            1: ["Trace to.", "Trace to."],
            2: ["Tired of.", "Tired of."],
            3: ["Not simply X but Y.", "Not simply X but Y."],
            4: ["No longer — não mais.", "No longer."],
            5: ["Can only — só pode.", "Can only."],
            6: ["At hand — disponível.", "At hand."],
            7: ["Run with the ball.", "Run with the ball."],
            8: ["Owe to.", "Owe to."]
          } },
        { lines: [
            "Rough sports were [[1]] for a gym.",
            "Naismith's design was [[2]], not accidental.",
            "Players needed [[3]] to score.",
            "Shouldering and pushing [[4]] were not allowed.",
            "Naismith's core design [[5]] the test of time.",
            "Basketball is now one of the most widely played sports in the world, played in many [[6]]."
          ],
          hint: { 1: "SUIT", 2: "DELIBERATELY", 3: "PRECISE", 4: "OPPONENT", 5: "STAND", 6: "COUNTRY" },
          answers: { 1: "unsuitable", 2: "deliberate", 3: "precision", 4: "opponents", 5: "stood", 6: "countries" },
          why: {
            1: ["Un- + suit + -able.", "Un- + suit + -able."],
            2: ["Adjetivo — deliberate.", "Adjective — deliberate."],
            3: ["Substantivo — precision.", "Noun — precision."],
            4: ["Plural — opponents.", "Plural — opponents."],
            5: ["Stand the test of time (passado: stood).", "Stand the test of time (past: stood)."],
            6: ["Plural — countries.", "Plural — countries."]
          } },
        { lines: [
            ["The students had become bored with calisthenics.", "GROWN", "The students had [[1]] calisthenics."],
            ["If running with the ball was eliminated, tackling would not be necessary anymore.", "LONGER", "Without running with the ball, tackling would [[2]] necessary."],
            ["Naismith moved the advantage from strength to skill.", "SHIFTED", "Naismith [[3]] strength to skill."],
            ["The game spread largely because of the YMCA.", "OWED", "The game's spread [[4]] the YMCA."],
            ["It is almost impossible for defenders to crowd around a high goal.", "HARDLY", "Defenders can [[5]] around a high goal."]
          ],
          answers: {
            1: ["grown tired of", "grown bored with", "grown bored of", "grown weary of"],
            2: ["no longer be"],
            3: ["shifted the advantage from"],
            4: ["owed much to", "owed a lot to", "owed a great deal to"],
            5: ["hardly crowd"]
          },
          why: {
            1: ["Grow tired of — cansar-se de.", "Grow tired of."],
            2: ["No longer be.", "No longer be."],
            3: ["Shift X from A to B.", "Shift X from A to B."],
            4: ["Owe much to.", "Owe much to."],
            5: ["Can hardly + verbo.", "Can hardly + verb."]
          } }
      ]
    },
    C1: {
      text: `
<h2>The invented game: basketball as an act of design</h2>
<p>Histories of sport are, for the most part, histories of accretion. Football, cricket and the various codes of rugby emerged from centuries of local custom, their rules negotiated and codified only once industrial societies demanded common standards. Basketball stands apart. It was conceived, rather than evolved, in the space of a fortnight in December 1891, when James Naismith, a Canadian instructor at the International YMCA Training School in Springfield, Massachusetts, was charged with inventing an indoor game for a class whose patience with gymnastic drills had run out. The circumstances were mundane; the method was not.</p>
<p>Naismith's own account presents the invention as a sequence of reasoned constraints. The problem to be solved was not merely boredom but the unsuitability of existing games for a confined space with an unforgiving floor. Rather than adapting one of them, he isolated the mechanism responsible for their violence: the ball carrier, who must be halted by force. Remove the right to run with the ball, and the justification for tackling disappears. A second inference concerned the target. Goals placed vertically at ground level reward velocity; a horizontal goal suspended above the players' heads can be reached only by a shot whose trajectory is governed by touch rather than power. In a single stroke, Naismith rebalanced the game in favour of skill and rendered the goal virtually indefensible by sheer numbers.</p>
<p>Improvisation completed what analysis had begun. The peach baskets fixed to the gymnasium balcony, roughly ten feet above the floor, were a substitute for the boxes Naismith had requested, yet their height became canonical; the rim hangs at the same level to this day. Of the thirteen rules he pinned to the wall on 21 December, a remarkable number survive with little alteration, among them the prohibitions on running with the ball and on shouldering, holding, pushing or striking an opponent. Other elements now considered essential — dribbling, the open-bottomed net, the backboard — were later accretions, introduced as players tested the limits of the original framework.</p>
<p>It would be naive to attribute basketball's global success to design alone. The game was born inside an institution with a ready-made network of instructors and gymnasiums, and its diffusion followed the channels the YMCA had already built across North America and beyond. Nevertheless, the case is instructive. It suggests that the rules of a game are not neutral conventions but choices that determine which qualities are rewarded and which risks are tolerated. Naismith's achievement was to recognize that a sport could be engineered to favour precision over brute force — and that a well-chosen constraint can be more generative than any amount of freedom.</p>`,
      vocab: [["accretion", "acréscimo gradual, acumulação"], ["code (of a sport)", "modalidade, variante"], ["to codify", "codificar"], ["to conceive", "conceber"], ["fortnight", "quinzena"], ["to be charged with", "ser encarregado de"], ["drill", "exercício repetitivo"], ["mundane", "banal"], ["constraint", "restrição"], ["unforgiving", "implacável, duro"], ["to halt", "deter, parar"], ["inference", "inferência"], ["velocity", "velocidade"], ["trajectory", "trajetória"], ["touch", "toque, sensibilidade"], ["indefensible", "impossível de defender"], ["canonical", "canônico, padrão"], ["backboard", "tabela"], ["diffusion", "difusão"], ["brute force", "força bruta"], ["generative", "gerador, fecundo"]],
      task: {
        pt: `<p>Escreva um ensaio curto, de 250 a 300 palavras, em inglês. Pergunta: \"As regras de um jogo não são convenções neutras: elas determinam quais qualidades são recompensadas.\" Discuta essa ideia usando o basquete e pelo menos outro esporte (por exemplo, uma mudança recente de regra no futebol, no vôlei ou no tênis).</p><p>Considere um contra-argumento e conclua com sua posição. Use registro formal.</p>`,
        en: `<p>Write a short essay of 250 to 300 words in English. Question: "The rules of a game are not neutral conventions: they determine which qualities are rewarded." Discuss this idea using basketball and at least one other sport (for example, a recent rule change in soccer, volleyball or tennis).</p><p>Address a counterargument and end with your position. Use a formal register.</p>` },
      about: "on whether the rules of a sport determine which qualities are rewarded",
      ex: [
        [
          ["According to the author, most sports are histories of ___.", ["gradual accumulation of custom", "single inventions", "royal decrees"], "Acúmulo gradual de costumes.", "Gradual accumulation of custom."],
          ["Naismith isolated the mechanism of violence, which was ___.", ["the ball carrier who had to be stopped by force", "the hard floor", "the number of players"], "Quem carregava a bola e precisava ser parado à força.", "The ball carrier stopped by force."],
          ["A horizontal goal above the players' heads rewards ___.", ["touch rather than power", "velocity", "numbers"], "Toque, não força.", "Touch, not power."],
          ["The height of the baskets became canonical ___.", ["even though it was improvised", "because it was carefully measured", "only in Canada"], "Embora tenha sido improvisada.", "Even though it was improvised."],
          ["The author warns that basketball's success ___.", ["also depended on the YMCA's network", "was due only to its design", "was accidental"], "Também dependeu da rede da ACM.", "Also depended on the YMCA network."],
          ["The final paragraph argues that a well-chosen constraint ___.", ["can stimulate creativity", "always limits a game", "should be avoided"], "Pode estimular a criatividade.", "Can stimulate creativity."]
        ],
        { lines: [
            "Their rules were codified only [[1]] industrial societies demanded common standards.",
            "Basketball was conceived, rather [[2]] evolved.",
            "The class's patience with gymnastic drills had run [[3]].",
            "Remove the right to run with the ball, and the justification [[4]] tackling disappears.",
            "In a single stroke, he rebalanced the game in favour [[5]] skill.",
            "A remarkable number of rules survive [[6]] little alteration.",
            "It would be naive to attribute the game's success to design [[7]].",
            "Its diffusion followed the channels the YMCA had [[8]] built."
          ],
          answers: { 1: "once", 2: "than", 3: "out", 4: "for", 5: "of", 6: "with", 7: "alone", 8: "already" },
          why: {
            1: ["Once = assim que, quando.", "Once = when, as soon as."],
            2: ["Rather than.", "Rather than."],
            3: ["Run out — acabar.", "Run out."],
            4: ["Justification for.", "Justification for."],
            5: ["In favour of.", "In favour of."],
            6: ["With little alteration.", "With little alteration."],
            7: ["X alone — somente X.", "X alone."],
            8: ["Had already built.", "Had already built."]
          } },
        { lines: [
            "Football's rules emerged by gradual [[1]].",
            "Naismith described the invention as a series of reasoned [[2]].",
            "The gym had an [[3]] floor.",
            "A high goal is virtually [[4]] by sheer numbers.",
            "The peach baskets' height became [[5]].",
            "The author calls the case [[6]]."
          ],
          hint: { 1: "ACCRETE", 2: "CONSTRAIN", 3: "FORGIVE", 4: "DEFEND", 5: "CANON", 6: "INSTRUCT" },
          answers: { 1: "accretion", 2: "constraints", 3: "unforgiving", 4: "indefensible", 5: "canonical", 6: "instructive" },
          why: {
            1: ["Substantivo — accretion.", "Noun — accretion."],
            2: ["Substantivo plural — constraints.", "Plural noun — constraints."],
            3: ["Un- + forgiving.", "Un- + forgiving."],
            4: ["In- + defens + -ible.", "In- + defens + -ible."],
            5: ["Adjetivo — canonical.", "Adjective — canonical."],
            6: ["Adjetivo — instructive.", "Adjective — instructive."]
          } },
        { lines: [
            ["Naismith was given the task of inventing an indoor game.", "CHARGED", "Naismith [[1]] inventing an indoor game."],
            ["The students no longer had any patience with gymnastic drills.", "RUN", "The students' patience with gymnastic drills [[2]]."],
            ["He changed the balance of the game so that skill was favoured.", "FAVOUR", "He rebalanced the game [[3]] skill."],
            ["It would be naive to say that design was the only reason for its success.", "ALONE", "It would be naive to attribute its success [[4]]."],
            ["The rules decide which qualities are rewarded.", "DETERMINE", "It is the rules [[5]] qualities are rewarded."]
          ],
          answers: {
            1: ["was charged with"],
            2: ["had run out"],
            3: ["in favour of", "in favor of"],
            4: ["to design alone"],
            5: ["that determine which", "which determine which"]
          },
          why: {
            1: ["Be charged with + -ing.", "Be charged with + -ing."],
            2: ["Run out (past perfect: had run out).", "Run out (past perfect)."],
            3: ["In favour of.", "In favour of."],
            4: ["Attribute X to Y alone.", "Attribute X to Y alone."],
            5: ["Clivagem: it is X that...", "Cleft: it is X that..."]
          } }
      ]
    }
  }
};
