export default {
  set: "lumiere-1895", area: "entretenimento", icon: "🎞️", order: 551, year: 1895,
  title: "One Franc for the Moving Pictures",
  sub: { pt: "Os irmãos Lumière e a primeira sessão de cinema paga (Paris, 1895)", en: "The Lumière brothers and the first paid film screening (Paris, 1895)" },
  sum: { pt: "Em 28 de dezembro de 1895, no subsolo de um café em Paris, cerca de 35 pessoas pagaram um franco para ver dez filmes curtos projetados numa tela. Os irmãos Louis e Auguste Lumière tinham criado o cinematógrafo, uma câmera que também era projetor. A sessão é tradicionalmente considerada o nascimento do cinema — embora a história seja um pouco mais complicada.", en: "On December 28, 1895, in the basement of a café in Paris, about 35 people paid one franc to watch ten short films projected onto a screen. The brothers Louis and Auguste Lumière had created the Cinématographe, a camera that was also a projector. The screening is traditionally considered the birth of cinema — although the story is a little more complicated." },
  tags: ["entertainment", "entretenimento", "cinema", "film", "movies", "filmes", "Lumière", "Cinématographe", "cinematógrafo", "Paris", "1895", "film history", "história do cinema", "Méliès", "Edison"],
  pro: "filmmaker or film critic",
  about: "about the Lumière brothers and the birth of cinema",
  vocabCheck: "Check my film vocabulary: tell me if any term would sound wrong or unusual to an English-speaking filmmaker or critic, and suggest the standard term.",
  styleCheck: "Comment on register and style: point out phrases that sound unnatural, too informal or translated from Portuguese, and suggest how a film magazine would phrase them.",
  sources: [
    ["First cinema in operation (Guinness World Records)", "https://www.guinnessworldrecords.com/world-records/first-cinema-in-operation"],
    ["The Lumière Cinématographe (Google Arts & Culture)", "https://artsandculture.google.com/story/zgWBKU2_7WzRLA"],
    ["Lights! Camera! Action! How the Lumière brothers invented the movies (National Geographic)", "https://www.nationalgeographic.com/history/history-magazine/article/creation-of-the-motion-picture-lumiere-brothers"],
    ["28 décembre 1895 : première séance publique du 7e Art (Hérodote)", "https://www.herodote.net/28_decembre_1895-evenement-18951228.php"],
  ],
  levels: {
    A2: {
      text: `
<h2>The first movie theater</h2>
<p>Louis and Auguste Lumière were two French brothers. Their family had a big factory in Lyon that made photographic plates. In 1895, they invented a machine called the "Cinématographe". It was a camera, but it was also a projector: it could record moving pictures and then show them on a big screen.</p>
<p>On December 28, 1895, the Lumières organized a show in Paris. It was in a room in the basement of the Grand Café, on a famous street near the opera. The room was usually used for billiards. People paid one franc to enter. On the first evening, only about 35 people came.</p>
<p>The show had ten short films. Each film was less than a minute long. They showed simple scenes from everyday life: workers leaving the Lumière factory, a baby eating, a man watering a garden, people jumping into the sea. There was no sound and no color, but people were amazed to see real life moving on a wall.</p>
<p>The news spread fast. In the following days, long lines formed outside the café. Soon, the Lumières sent operators around the world to film and show their movies. Today, many people call December 28, 1895, the birthday of cinema.</p>`,
      vocab: [["brother", "irmão"], ["factory", "fábrica"], ["to invent", "inventar"], ["camera", "câmera"], ["projector", "projetor"], ["to record", "gravar"], ["screen", "tela"], ["basement", "subsolo, porão"], ["billiards", "bilhar"], ["to enter", "entrar"], ["short", "curto"], ["everyday life", "vida cotidiana"], ["amazed", "maravilhado"], ["line", "fila"], ["operator", "operador"]],
      task: {
        pt: `<p>Escreva de 3 a 5 frases em inglês sobre o texto. Responda: o que era o cinematógrafo? Como foi a primeira sessão? Qual foi o primeiro filme que você lembra de ter visto no cinema? Como foi a experiência?</p><p>Use o passado simples.</p>`,
        en: `<p>Write 3 to 5 sentences in English about the text. Answer: what was the Cinématographe? What was the first screening like? What is the first film you remember seeing in a movie theater? What was the experience like?</p><p>Use the past simple.</p>` },
      ex: [
        [
          ["The Lumière family factory made ___.", ["photographic plates", "cars", "chocolate"], "Placas fotográficas.", "Photographic plates."],
          ["The Cinématographe was ___.", ["a camera and a projector", "only a camera", "a type of theater"], "Câmera e projetor.", "A camera and a projector."],
          ["The first paid screening was in ___.", ["the basement of a café", "a big theater", "the Lumière factory"], "No subsolo de um café.", "A café basement."],
          ["On the first evening, about ___ people came.", ["35", "3,500", "350"], "Cerca de 35.", "About 35."],
          ["The films showed ___.", ["scenes from everyday life", "long stories with actors", "cartoons"], "Cenas do cotidiano.", "Everyday scenes."]
        ],
        [
          ["A machine that shows films on a screen is a ___.", ["projector", "factory", "basement"], "Projector — projetor.", "Projector."],
          ["The floor of a building below the ground is the ___.", ["basement", "screen", "line"], "Basement — subsolo.", "Basement."],
          ["A building where products are made is a ___.", ["factory", "café", "theater"], "Factory — fábrica.", "Factory."],
          ["Very surprised and impressed means ___.", ["amazed", "bored", "short"], "Amazed — maravilhado.", "Amazed."],
          ["People waiting one behind the other form a ___.", ["line", "screen", "film"], "Line — fila.", "Line."]
        ],
        { lines: [
            "The Lumière brothers [[1]] the Cinématographe in 1895.",
            "It could record and [[2]] moving pictures.",
            "Their first paid show was in a café [[3]] in Paris.",
            "The films were [[4]] and had no sound. People were [[5]]. Soon, long [[6]] formed outside the café."
          ],
          bank: ["invented", "show", "basement", "short", "amazed", "lines", "sold", "garden", "bored"],
          answers: { 1: "invented", 2: "show", 3: "basement", 4: "short", 5: "amazed", 6: "lines" },
          why: {
            1: ["Invented — inventaram.", "Invented."],
            2: ["Record and show.", "Record and show."],
            3: ["Basement — subsolo.", "Basement."],
            4: ["Short — curtos.", "Short."],
            5: ["Amazed — maravilhadas.", "Amazed."],
            6: ["Lines — filas.", "Lines."]
          } },
        { id: "only-few", title: "Small Numbers: only, a few, few",
          ipt: "Escolha a forma correta. Only = apenas; a few = alguns (sentido positivo); few = poucos (sentido negativo).",
          ien: "Choose the correct form. Only = just; a few = some (positive); few = not many (negative).",
          lines: [
            "On the first evening, [[1]] about 35 people came.",
            "Each film lasted [[2]] seconds.",
            "[[3]] people believed cinema would become so important.",
            "After [[4]] days, long lines formed outside.",
            "The first program had [[5]] ten films."
          ],
          opts: { 1: ["only", "few", "a little"], 2: ["a few", "a little", "much"], 3: ["Few", "A few", "Little"], 4: ["a few", "a little", "few of"], 5: ["only", "few", "a few"] },
          answers: { 1: "only", 2: "a few", 3: "Few", 4: "a few", 5: "only" },
          why: {
            1: ["Only — apenas.", "Only."],
            2: ["A few seconds — alguns segundos.", "A few seconds."],
            3: ["Few — poucos (quase ninguém).", "Few — hardly anyone."],
            4: ["After a few days.", "After a few days."],
            5: ["Only ten films.", "Only ten films."]
          } }
      ]
    },
    B1: {
      text: `
<h2>The Lumière brothers and the birth of cinema</h2>
<p>In the early 1890s, several inventors were trying to make moving pictures. Thomas Edison's company in the United States had created the Kinetoscope, a wooden cabinet in which one person at a time could watch a short film through a peephole. In France, Louis and Auguste Lumière, whose family ran a successful factory producing photographic plates in Lyon, had a different idea: to project films onto a screen so that a whole audience could watch together.</p>
<p>Their machine, the Cinématographe, was patented in 1895. It was light, portable and hand-cranked, and it worked as a camera, a printer and a projector. After a few private demonstrations for scientists and photographers, the brothers decided to show their films to the paying public. On December 28, 1895, a series of screenings began in the Salon Indien, a former billiard room in the basement of the Grand Café on the Boulevard des Capucines in Paris. Tickets cost one franc. On the first night, only about thirty-five people attended.</p>
<p>The program lasted around twenty minutes and included ten films, each roughly fifty seconds long. The most famous, <i>Workers Leaving the Lumière Factory</i>, shows employees walking out of the gates at the end of the day. Others showed a blacksmith at work, a family feeding a baby and a gardener being tricked with a hose — one of the first comedies. Word of mouth did the rest: within days, hundreds of people were lining up, and the café was holding many screenings a day.</p>
<p>The Lumières were not the only pioneers — in Berlin, the Skladanowsky brothers had shown projected films to a paying audience a few weeks earlier — but their system was more practical, and their business was better organized. They trained operators and sent them across the world, from Bombay to Buenos Aires, to film local scenes and screen them. Ironically, the brothers saw cinema mainly as a scientific novelty and left film production within a decade, while others, such as the magician Georges Méliès, who was in the audience in 1895, turned it into an art of storytelling.</p>`,
      vocab: [["inventor", "inventor"], ["cabinet", "gabinete, caixa"], ["peephole", "visor, olho mágico"], ["to project", "projetar"], ["to patent", "patentear"], ["portable", "portátil"], ["hand-cranked", "a manivela"], ["demonstration", "demonstração"], ["former", "antigo"], ["to attend", "comparecer"], ["blacksmith", "ferreiro"], ["to trick", "enganar, pregar uma peça"], ["hose", "mangueira"], ["word of mouth", "boca a boca"], ["pioneer", "pioneiro"], ["novelty", "novidade"], ["storytelling", "narrativa, contação de histórias"]],
      task: {
        pt: `<p>Escreva um parágrafo de 80 a 120 palavras em inglês. Explique, com as suas palavras, a diferença entre o Kinetoscópio de Edison e o cinematógrafo dos Lumière, e por que essa diferença foi importante. Depois compare com hoje: assistir a filmes sozinho no celular é mais parecido com qual dos dois?</p><p>Dica: use <i>while, whereas, unlike</i>.</p>`,
        en: `<p>Write a paragraph of 80 to 120 words in English. Explain, in your own words, the difference between Edison's Kinetoscope and the Lumières' Cinématographe, and why this difference mattered. Then compare with today: is watching films alone on your phone more similar to which of the two?</p><p>Tip: use <i>while, whereas, unlike</i>.</p>` },
      ex: [
        [
          ["Edison's Kinetoscope allowed ___.", ["one person at a time to watch", "a large audience to watch", "films with sound"], "Uma pessoa por vez.", "One person at a time."],
          ["The Cinématographe worked as ___.", ["a camera, a printer and a projector", "only a projector", "a phonograph"], "Câmera, copiadora e projetor.", "Camera, printer and projector."],
          ["The Salon Indien had previously been ___.", ["a billiard room", "a church", "a theater"], "Sala de bilhar.", "A billiard room."],
          ["The film with the gardener and the hose was ___.", ["one of the first comedies", "a documentary about farming", "a tragedy"], "Uma das primeiras comédias.", "One of the first comedies."],
          ["The Lumières saw cinema mainly as ___.", ["a scientific novelty", "an art of storytelling", "a political tool"], "Uma novidade científica.", "A scientific novelty."]
        ],
        { title: "Film Vocabulary in Context",
          lines: [
            "The Kinetoscope had a small [[1]] for one viewer.",
            "The Cinématographe was light and [[2]].",
            "The brothers gave private [[3]] first.",
            "Thirty-five people [[4]] the first screening.",
            "[[5]] of mouth brought hundreds of new viewers.",
            "Méliès turned cinema into an art of [[6]]."
          ],
          bank: ["peephole", "portable", "demonstrations", "attended", "Word", "storytelling", "window", "heavy", "forgot"],
          answers: { 1: "peephole", 2: "portable", 3: "demonstrations", 4: "attended", 5: "Word", 6: "storytelling" },
          why: {
            1: ["Peephole — visor.", "Peephole."],
            2: ["Portable — portátil.", "Portable."],
            3: ["Demonstrations — demonstrações.", "Demonstrations."],
            4: ["Attended — compareceram.", "Attended."],
            5: ["Word of mouth — boca a boca.", "Word of mouth."],
            6: ["Storytelling — narrativa.", "Storytelling."]
          } },
        { lines: [
            "The Lumières' factory was very [[1]].",
            "The machine was [[2]] in 1895.",
            "The films showed [[3]] scenes.",
            "Their system was more [[4]] than others.",
            "Their business was better [[5]].",
            "Méliès was a [[6]] before he made films."
          ],
          hint: { 1: "SUCCEED", 2: "PATENT", 3: "EVERY DAY", 4: "PRACTICE", 5: "ORGANIZATION", 6: "MAGIC" },
          answers: { 1: "successful", 2: "patented", 3: "everyday", 4: "practical", 5: "organized", 6: "magician" },
          why: {
            1: ["Adjetivo — successful.", "Adjective — successful."],
            2: ["Particípio — patented.", "Participle — patented."],
            3: ["Adjetivo — everyday (uma palavra).", "Adjective — everyday (one word)."],
            4: ["Adjetivo — practical.", "Adjective — practical."],
            5: ["Particípio — organized.", "Participle — organized."],
            6: ["Pessoa — magician.", "Person — magician."]
          } },
        [
          ["The Lumières' big advantage over Edison was that ___.", ["their films could be watched by many people together", "their films had color", "they were American"], "Muitas pessoas podiam assistir juntas.", "Many could watch together."],
          ["The small first audience suggests that ___.", ["people did not yet know what to expect", "tickets were very expensive", "the café was closed"], "As pessoas não sabiam o que esperar.", "People didn't know what to expect."],
          ["Sending operators around the world helped the Lumières ___.", ["spread their invention and make new films", "avoid taxes", "close the factory"], "Espalhar a invenção e fazer novos filmes.", "Spread the invention."],
          ["The text suggests the true future of cinema was ___.", ["telling stories, as Méliès did", "science only", "billiards"], "Contar histórias.", "Storytelling."]
        ]
      ]
    },
    B2: {
      text: `
<h2>December 28, 1895: the invention of the audience</h2>
<p>Cinema had no single inventor. Throughout the 1880s and early 1890s, photographers and engineers in several countries pursued the dream of recording and reproducing motion. Étienne-Jules Marey analysed movement with his chronophotographic gun; Thomas Edison's laboratory developed the Kinetoscope, a peep-show cabinet that allowed one viewer at a time to watch a short loop of film; and in Berlin, Max and Emil Skladanowsky staged paying screenings with their Bioscop in November 1895. What the Lumière brothers contributed was not the first moving image but a combination of technical elegance and commercial acumen that turned moving pictures into a shared, public experience.</p>
<p>Louis and Auguste Lumière ran, with their father Antoine, one of Europe's leading manufacturers of photographic plates in Lyon. Their Cinématographe, patented in early 1895, was a compact, hand-cranked device that served as camera, printer and projector, and it was far lighter and more portable than Edison's studio-bound apparatus. After demonstrations to scientific societies over the course of the year, the family decided to test its commercial potential. On December 28, Antoine Lumière and the photographer Clément Maurice opened a programme of ten films in the Salon Indien, a basement billiard room of the Grand Café on the Boulevard des Capucines. Admission was one franc; the first evening attracted only some thirty-five spectators.</p>
<p>The programme consisted of brief actualités — scenes of ordinary life lasting under a minute each — including workers streaming out of the Lumière factory gates, a baby being fed, bathers at the seaside and a staged gag in which a boy steps on a gardener's hose. The popular legend that audiences fled in terror from an onrushing train belongs to a film that was not on the first programme, and historians doubt that any such panic occurred. What is well attested is the speed of the success: within weeks the café was running screenings throughout the day, and the Lumières were dispatching trained operators across Europe, the Americas, Asia and Africa, both to exhibit films and to shoot new footage.</p>
<p>Ironically, the brothers considered their invention a novelty with limited future and withdrew from film production in the early years of the twentieth century, turning instead to colour photography. Others grasped its narrative possibilities. Among the spectators of those first screenings was Georges Méliès, a theatre owner and illusionist, who went on to pioneer special effects and fantastical storytelling. The significance of December 28, 1895, therefore lies less in a technical first than in the creation of a new social ritual: strangers paying to sit together in the dark and watch the world move on a screen.</p>`,
      vocab: [["to pursue", "perseguir, buscar"], ["chronophotographic", "cronofotográfico"], ["peep-show", "caixa de visão individual"], ["loop", "laço, sequência repetida"], ["to stage", "organizar, encenar"], ["acumen", "perspicácia"], ["compact", "compacto"], ["studio-bound", "preso ao estúdio"], ["apparatus", "aparelho"], ["admission", "entrada, ingresso"], ["actualité", "atualidade (filme documental curto)"], ["bather", "banhista"], ["gag", "piada, esquete"], ["onrushing", "que avança veloz"], ["well attested", "bem documentado"], ["to dispatch", "enviar"], ["footage", "filmagem, material filmado"], ["to grasp", "compreender, captar"], ["illusionist", "ilusionista"], ["social ritual", "ritual social"]],
      task: {
        pt: `<p>Escreva de 150 a 200 palavras em inglês, em dois parágrafos.</p><ol><li>Explique por que os Lumière são lembrados como \"inventores do cinema\", mesmo não tendo sido os primeiros a criar imagens em movimento.</li><li>O texto termina dizendo que a grande criação foi um novo ritual social. Esse ritual ainda é importante na era do streaming? Por quê?</li></ol>`,
        en: `<p>Write 150 to 200 words in English, in two paragraphs.</p><ol><li>Explain why the Lumières are remembered as the "inventors of cinema" even though they were not the first to create moving images.</li><li>The text ends by saying that the great creation was a new social ritual. Is that ritual still important in the age of streaming? Why?</li></ol>` },
      ex: [
        [
          ["According to the text, the Lumières' main contribution was ___.", ["technical elegance plus commercial acumen", "the first moving image ever", "sound films"], "Elegância técnica e tino comercial.", "Technical elegance and commercial acumen."],
          ["Compared with Edison's apparatus, the Cinématographe was ___.", ["lighter and more portable", "heavier and studio-bound", "only for one viewer"], "Mais leve e portátil.", "Lighter and more portable."],
          ["The first programme consisted of ___.", ["short scenes of ordinary life", "a feature-length drama", "news about politics"], "Cenas curtas do cotidiano.", "Short everyday scenes."],
          ["The story of audiences fleeing from a train is ___.", ["doubted by historians", "well documented", "part of the first programme"], "Duvidada pelos historiadores.", "Doubted by historians."],
          ["The Lumières eventually turned to ___.", ["colour photography", "special effects", "theatre"], "Fotografia em cores.", "Colour photography."]
        ],
        { lines: [
            "Cinema had [[1]] single inventor.",
            "The Kinetoscope allowed one viewer [[2]] a time to watch.",
            "Their device was far lighter [[3]] Edison's apparatus.",
            "The family decided to test [[4]] commercial potential.",
            "The legend belongs to a film that was not [[5]] the first programme.",
            "Within weeks the café was running screenings [[6]] the day.",
            "The brothers withdrew [[7]] film production.",
            "Méliès went [[8]] to pioneer special effects."
          ],
          answers: { 1: "no", 2: "at", 3: "than", 4: "its", 5: "on", 6: "throughout", 7: "from", 8: "on" },
          why: {
            1: ["No + substantivo — nenhum.", "No + noun."],
            2: ["One at a time.", "One at a time."],
            3: ["Lighter than.", "Lighter than."],
            4: ["Possessivo: its.", "Possessive: its."],
            5: ["On the programme.", "On the programme."],
            6: ["Throughout the day.", "Throughout the day."],
            7: ["Withdraw from.", "Withdraw from."],
            8: ["Go on to + verbo.", "Go on to + verb."]
          } },
        { lines: [
            "The Lumières combined technical [[1]] with business sense.",
            "Their device was [[2]] and light.",
            "The first evening had only some thirty-five [[3]].",
            "The success is well [[4]].",
            "Méliès was an [[5]].",
            "His films were [[6]]."
          ],
          hint: { 1: "ELEGANT", 2: "PORT", 3: "SPECTATE", 4: "ATTEST", 5: "ILLUSION", 6: "FANTASY" },
          answers: { 1: "elegance", 2: "portable", 3: "spectators", 4: "attested", 5: "illusionist", 6: "fantastical" },
          why: {
            1: ["Substantivo — elegance.", "Noun — elegance."],
            2: ["Adjetivo — portable.", "Adjective — portable."],
            3: ["Pessoas — spectators.", "People — spectators."],
            4: ["Particípio — attested.", "Participle — attested."],
            5: ["Pessoa — illusionist.", "Person — illusionist."],
            6: ["Adjetivo — fantastical.", "Adjective — fantastical."]
          } },
        { lines: [
            ["Their device was much more portable than Edison's apparatus.", "FAR", "Their device was [[1]] than Edison's apparatus."],
            ["Historians doubt that such a panic ever happened.", "DOUBT", "Historians [[2]] such a panic occurred."],
            ["The Lumières stopped making films in the early 1900s.", "WITHDREW", "The Lumières [[3]] production in the early 1900s."],
            ["Others understood the narrative possibilities of film.", "GRASPED", "Others [[4]] possibilities of film."],
            ["Later, Méliès pioneered special effects.", "WENT", "Méliès [[5]] pioneer special effects."]
          ],
          answers: {
            1: ["far more portable"],
            2: ["doubt that any", "doubt whether any"],
            3: ["withdrew from film"],
            4: ["grasped the narrative"],
            5: ["went on to"]
          },
          why: {
            1: ["Far + comparativo.", "Far + comparative."],
            2: ["Doubt that.", "Doubt that."],
            3: ["Withdraw from.", "Withdraw from."],
            4: ["Grasp — captar.", "Grasp."],
            5: ["Go on to.", "Go on to."]
          } }
      ]
    },
    C1: {
      text: `
<h2>Beyond the myth of the first screening</h2>
<p>Few dates in cultural history are invoked with such confidence as December 28, 1895, when Louis and Auguste Lumière's Cinématographe was first exhibited to a paying public in the Salon Indien of the Grand Café in Paris. The occasion has acquired the status of a nativity: thirty-odd spectators, a one-franc admission, ten films of under a minute each, and — in the most durable embellishment — an audience recoiling from a locomotive that seemed about to burst from the screen. Like most origin stories, this one compresses a gradual and contested process into a single, picturesque moment, and its most famous detail is almost certainly apocryphal.</p>
<p>The technical prehistory of cinema was international and collaborative. Eadweard Muybridge's sequential photographs of animal locomotion, Étienne-Jules Marey's chronophotography, Émile Reynaud's hand-painted projected animations and the Edison company's Kinetoscope all contributed to the conviction that motion could be captured and replayed. In Berlin, the Skladanowsky brothers' Bioscop had been shown to paying audiences in November 1895. What distinguished the Lumières was the convergence of an exceptionally efficient apparatus — a lightweight, hand-cranked machine that combined camera, printer and projector — with the industrial capacity and commercial instincts of a firm that already dominated the French market for photographic plates.</p>
<p>The programme itself was modest in ambition. Its <i>vues</i> — workers leaving the Lumière factory, a baby's meal, bathers in the sea, a gardener drenched by his own hose — were essentially animated photographs of bourgeois and industrial life, framed with a photographer's eye for composition. The celebrated arrival of a train at La Ciotat station was not among them, and the accounts of panic that attached themselves to it appear to derive from later journalism and from the culture's need for a story that dramatized the medium's novelty. Nonetheless, contemporary reports leave no doubt about the excitement the films generated, and within weeks the screenings had become a sensation. The Lumières responded with remarkable entrepreneurial speed, training operators who carried the Cinématographe to dozens of countries, where they both exhibited the existing catalogue and shot local scenes, creating one of the first global media enterprises.</p>
<p>The brothers' own assessment of their invention was strikingly limited; they regarded it as a scientific curiosity and soon redirected their energies towards colour photography. It fell to others, Georges Méliès foremost among them, to discover in film a medium for narrative, illusion and spectacle. The enduring significance of the Grand Café screening may therefore lie less in technology than in sociology. By projecting images for a collective, paying audience in a public space, the Lumières established the institutional form that would define cinema for more than a century — a form whose future, in an era of personal screens and on-demand streaming, is once again an open question.</p>`,
      vocab: [["nativity", "natividade, nascimento"], ["thirty-odd", "trinta e poucos"], ["embellishment", "enfeite, exagero"], ["to recoil", "recuar"], ["to compress", "comprimir"], ["picturesque", "pitoresco"], ["apocryphal", "apócrifo, de autenticidade duvidosa"], ["prehistory", "pré-história"], ["locomotion", "locomoção"], ["conviction", "convicção"], ["convergence", "convergência"], ["commercial instincts", "instinto comercial"], ["vue", "vista (filme curto)"], ["bourgeois", "burguês"], ["drenched", "encharcado"], ["to attach oneself to", "associar-se a"], ["sensation", "sensação, sucesso"], ["entrepreneurial", "empreendedor"], ["curiosity", "curiosidade"], ["foremost", "principal"], ["on-demand", "sob demanda"]],
      task: {
        pt: `<p>Escreva um ensaio curto, de 250 a 300 palavras, em inglês. Pergunta: por que histórias de origem simplificadas (como a do pânico diante do trem) persistem, mesmo quando historiadores as contestam? Elas fazem mais bem ou mais mal à nossa compreensão da cultura?</p><p>Use o texto e outro exemplo (de qualquer área), considere ao menos um contra-argumento e conclua com uma posição clara. Use registro formal.</p>`,
        en: `<p>Write a short essay of 250 to 300 words in English. Question: why do simplified origin stories (like the panic before the train) persist even when historians dispute them? Do they do more good or harm to our understanding of culture?</p><p>Use the text and another example (from any field), address at least one counterargument and end with a clear position. Use a formal register.</p>` },
      about: "on why simplified origin stories persist and whether they help or harm our understanding of culture",
      ex: [
        [
          ["The author compares the first screening to ___.", ["a nativity, an origin story", "a political revolution", "a scientific paper"], "Uma natividade.", "A nativity."],
          ["The famous train panic is described as ___.", ["almost certainly apocryphal", "well documented", "part of the first programme"], "Quase certamente apócrifa.", "Almost certainly apocryphal."],
          ["The technical prehistory of cinema was ___.", ["international and collaborative", "purely French", "unknown"], "Internacional e colaborativa.", "International and collaborative."],
          ["What distinguished the Lumières was ___.", ["an efficient apparatus plus industrial and commercial capacity", "inventing photography", "sound recording"], "Aparelho eficiente + capacidade industrial e comercial.", "Efficient apparatus plus business capacity."],
          ["The panic stories probably derive from ___.", ["later journalism and the need for a dramatic story", "police reports", "the Lumières' diaries"], "Jornalismo posterior.", "Later journalism."],
          ["The author suggests the screening's lasting significance is mainly ___.", ["sociological", "technological", "financial"], "Sociológica.", "Sociological."]
        ],
        { lines: [
            "Few dates are invoked [[1]] such confidence as this one.",
            "The audience seemed to recoil from a locomotive about [[2]] burst from the screen.",
            "Like most origin stories, this one compresses a gradual process [[3]] a single moment.",
            "What distinguished the Lumières was the convergence [[4]] an efficient apparatus with industrial capacity.",
            "The arrival of the train was not [[5]] them.",
            "Reports leave no doubt [[6]] the excitement the films generated.",
            "It fell [[7]] others to discover film's narrative potential.",
            "Its future is once [[8]] an open question."
          ],
          answers: { 1: "with", 2: "to", 3: "into", 4: "of", 5: "among", 6: "about", 7: "to", 8: "again" },
          why: {
            1: ["With confidence.", "With confidence."],
            2: ["About to — prestes a.", "About to."],
            3: ["Compress X into Y.", "Compress X into Y."],
            4: ["The convergence of.", "The convergence of."],
            5: ["Among them.", "Among them."],
            6: ["No doubt about.", "No doubt about."],
            7: ["It fell to someone to — coube a alguém.", "It fell to someone to."],
            8: ["Once again — mais uma vez.", "Once again."]
          } },
        { lines: [
            "The train story is the most durable [[1]].",
            "The scene is almost certainly [[2]].",
            "The moment is very [[3]].",
            "They had remarkable [[4]] speed.",
            "Their own assessment was [[5]] limited.",
            "Méliès was [[6]] among the storytellers."
          ],
          hint: { 1: "EMBELLISH", 2: "APOCRYPHA", 3: "PICTURE", 4: "ENTREPRENEUR", 5: "STRIKE", 6: "FORE" },
          answers: { 1: "embellishment", 2: "apocryphal", 3: "picturesque", 4: "entrepreneurial", 5: "strikingly", 6: "foremost" },
          why: {
            1: ["Substantivo — embellishment.", "Noun — embellishment."],
            2: ["Adjetivo — apocryphal.", "Adjective — apocryphal."],
            3: ["Adjetivo — picturesque.", "Adjective — picturesque."],
            4: ["Adjetivo — entrepreneurial.", "Adjective — entrepreneurial."],
            5: ["Advérbio — strikingly.", "Adverb — strikingly."],
            6: ["Fore + most — foremost.", "Fore + most."]
          } },
        { lines: [
            ["The story turns a gradual process into a single moment.", "COMPRESSES", "The story [[1]] into a single moment."],
            ["The train film was not one of the films shown.", "AMONG", "The train film was [[2]] shown."],
            ["Contemporary reports clearly show the excitement the films generated.", "DOUBT", "Contemporary reports leave [[3]] the excitement."],
            ["Others were left to discover film's narrative potential.", "FELL", "It [[4]] discover film's narrative potential."],
            ["Méliès was the most important of these discoverers.", "FOREMOST", "Méliès was [[5]] discoverers."]
          ],
          answers: {
            1: ["compresses a gradual process"],
            2: ["not among the films", "not among those"],
            3: ["no doubt about"],
            4: ["fell to others to"],
            5: ["foremost among these"]
          },
          why: {
            1: ["Compress X into Y.", "Compress X into Y."],
            2: ["Not among.", "Not among."],
            3: ["Leave no doubt about.", "Leave no doubt about."],
            4: ["It fell to X to.", "It fell to X to."],
            5: ["Foremost among.", "Foremost among."]
          } }
      ]
    }
  }
};
