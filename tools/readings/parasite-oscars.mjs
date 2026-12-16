export default {
  set: "parasite-oscars", area: "entretenimento", icon: "🎬", order: 1111, year: 2020,
  title: "Beyond the Subtitle Barrier",
  sub: { pt: "Parasita, o primeiro filme não falado em inglês a ganhar o Oscar de Melhor Filme (2020)", en: "Parasite, the first non-English-language film to win the Oscar for Best Picture (2020)" },
  sum: { pt: "Em fevereiro de 2020, o filme sul-coreano Parasita, de Bong Joon-ho, fez história: tornou-se o primeiro filme em língua não inglesa a ganhar o Oscar de Melhor Filme, além de outros três prêmios. Meses antes, já tinha conquistado a Palma de Ouro em Cannes. O texto conta essa trajetória e explica o que ela mostrou sobre o público, as legendas e o crescimento da cultura sul-coreana no mundo.", en: "In February 2020, the South Korean film Parasite, by Bong Joon-ho, made history: it became the first non-English-language film to win the Oscar for Best Picture, as well as three other awards. Months earlier, it had won the Palme d'Or at Cannes. The text tells this story and explains what it showed about audiences, subtitles and the global rise of South Korean culture." },
  tags: ["entertainment", "entretenimento", "cinema", "film", "filme", "Parasite", "Parasita", "Oscars", "Oscar", "South Korea", "Coreia do Sul", "subtitles", "legendas", "Bong Joon-ho"],
  pro: "entertainment professional",
  about: "about Parasite's historic Oscar win",
  vocabCheck: "Check my film vocabulary: tell me if any term would sound wrong or unusual to an English-speaking film critic, and suggest the standard term.",
  styleCheck: "Comment on register and style: point out phrases that sound unnatural, too informal or translated from Portuguese, and suggest how a film magazine would phrase them.",
  sources: [
    ["World Economic Forum / Reuters — 'Parasite' is the first non-English language film to win Best Picture at the Oscars (2020)", "https://www.weforum.org/stories/2020/02/korea-parasite-historic-oscar-language/"],
    ["The Korea Times — 'Parasite' overcomes 'one-inch subtitle barrier' (2020)", "https://www.koreatimes.co.kr/entertainment/films/20200210/parasite-overcomes-one-inch-subtitle-barrier"],
    ["CTV News / AP — Hollywood barriers fall in milestone Oscars for 'Parasite' (2020)", "https://www.ctvnews.ca/entertainment/hollywood-barriers-fall-in-milestone-oscars-for-parasite-1.4806755"],
    ["Good Morning America — Parasite makes history (2020)", "https://www.goodmorningamerica.com/culture/story/parasite-ahead-2020-oscars-68674284"],
  ],
  levels: {
    A2: {
      text: `
<h2>A Korean film makes history</h2>
<p>The Oscars are the most famous film awards in the world. For more than 90 years, the award for Best Picture always went to a film in English. Films in other languages could win the award for best foreign film, but not the main prize.</p>
<p>That changed on 9 February 2020. A South Korean film called Parasite, by the director Bong Joon-ho, won Best Picture. It also won Best Director, Best Original Screenplay and Best International Feature Film — four Oscars in one night. In South Korea, people celebrated in the streets and on social media.</p>
<p>Parasite is a dark comedy about two families: a poor family that lives in a small basement apartment and a rich family that lives in a big, modern house. The poor family slowly finds jobs with the rich family, and the story becomes more and more surprising.</p>
<p>Before the Oscars, Bong Joon-ho said that many people do not watch foreign films because they don't like subtitles. He told them that if they accepted subtitles, they could discover many amazing films. After Parasite, many people around the world started watching more films and series from Korea and other countries.</p>`,
      vocab: [["award", "prêmio"], ["Best Picture", "Melhor Filme"], ["language", "idioma"], ["foreign", "estrangeiro"], ["main prize", "prêmio principal"], ["director", "diretor"], ["screenplay", "roteiro"], ["to celebrate", "comemorar"], ["dark comedy", "comédia de humor negro"], ["poor", "pobre"], ["basement apartment", "apartamento no subsolo"], ["rich", "rico"], ["surprising", "surpreendente"], ["subtitles", "legendas"], ["to discover", "descobrir"], ["series", "série"]],
      task: {
        pt: `<p>Escreva de 3 a 5 frases em inglês sobre o texto. Explique por que Parasita fez história e diga se você prefere assistir a filmes legendados ou dublados, e por quê.</p><p>Use: <i>I prefer... because...</i></p>`,
        en: `<p>Write 3 to 5 sentences in English about the text. Explain why Parasite made history and say if you prefer to watch films with subtitles or dubbed, and why.</p><p>Use: <i>I prefer... because...</i></p>` },
      ex: [
        [
          ["Before 2020, Best Picture always went to ___.", ["a film in English", "a Korean film", "a French film"], "Um filme em inglês.", "A film in English."],
          ["Parasite won ___ Oscars.", ["four", "one", "ten"], "Quatro.", "Four."],
          ["Parasite is about ___.", ["a poor family and a rich family", "a family of doctors", "a war"], "Uma família pobre e uma rica.", "A poor family and a rich family."],
          ["The poor family lives in ___.", ["a small basement apartment", "a big modern house", "a hotel"], "Um pequeno apartamento no subsolo.", "A small basement apartment."],
          ["Bong Joon-ho said that many people avoid foreign films because of ___.", ["subtitles", "prices", "music"], "As legendas.", "Subtitles."]
        ],
        [
          ["A prize for doing something well is an ___.", ["award", "apartment", "comedy"], "Award — prêmio.", "Award."],
          ["The person who leads the making of a film is the ___.", ["director", "screenplay", "series"], "Director — diretor.", "Director."],
          ["The written text of a film is the ___.", ["screenplay", "award", "subtitle"], "Screenplay — roteiro.", "Screenplay."],
          ["Words at the bottom of the screen that translate a film are ___.", ["subtitles", "awards", "series"], "Subtitles — legendas.", "Subtitles."],
          ["From another country is ___.", ["foreign", "rich", "poor"], "Foreign — estrangeiro.", "Foreign."]
        ],
        { lines: [
            "The Oscars are famous film [[1]].",
            "Parasite was directed by Bong [[2]].",
            "It won the award for Best [[3]].",
            "People in Korea [[4]] in the streets.",
            "The poor family lives in a [[5]] apartment.",
            "Many people don't like [[6]]."
          ],
          bank: ["awards", "Joon-ho", "Picture", "celebrated", "basement", "subtitles", "games", "Music", "cried"],
          answers: { 1: "awards", 2: "Joon-ho", 3: "Picture", 4: "celebrated", 5: "basement", 6: "subtitles" },
          why: {
            1: ["Awards — prêmios.", "Awards."],
            2: ["Bong Joon-ho.", "Bong Joon-ho."],
            3: ["Best Picture — Melhor Filme.", "Best Picture."],
            4: ["Celebrated — comemoraram.", "Celebrated."],
            5: ["Basement — subsolo.", "Basement."],
            6: ["Subtitles — legendas.", "Subtitles."]
          } },
        { id: "first-to", title: "The First ... To",
          ipt: "Escolha a forma certa: the first + substantivo + to + verbo (o primeiro a...).",
          ien: "Choose the correct form: the first + noun + to + verb.",
          lines: [
            "Parasite was the first non-English film [[1]] Best Picture.",
            "Bong was the first Korean [[2]] Best Director.",
            "It was the first time a Korean film [[3]] an Oscar.",
            "Many people watched a Korean film for the first [[4]].",
            "Parasite was [[5]] Korean film to win the Palme d'Or."
          ],
          opts: { 1: ["to win", "winning", "won"], 2: ["to win", "win", "wins"], 3: ["had won", "to win", "winning"], 4: ["time", "times", "once"], 5: ["the first", "first", "a first"] },
          answers: { 1: "to win", 2: "to win", 3: "had won", 4: "time", 5: "the first" },
          why: {
            1: ["The first ... to + verbo.", "The first ... to + verb."],
            2: ["The first ... to + verbo.", "The first ... to + verb."],
            3: ["It was the first time + past perfect.", "It was the first time + past perfect."],
            4: ["For the first time.", "For the first time."],
            5: ["The first + substantivo.", "The first + noun."]
          } }
      ]
    },
    B1: {
      text: `
<h2>How Parasite won over Hollywood</h2>
<p>For most of its history, the Academy Awards, better known as the Oscars, have been dominated by English-language films. Before 2020, only a small number of foreign-language films had even been nominated for Best Picture, and none had won. Non-English films usually competed in a separate category, then called Best Foreign Language Film.</p>
<p>Parasite, a South Korean film written and directed by Bong Joon-ho, changed that. The film tells the story of the Kims, a poor family living in a semi-basement apartment in Seoul, who cleverly get jobs working for the wealthy Park family, one by one. What starts as a comedy gradually turns into a tense thriller and a sharp commentary on inequality and social class. Many viewers around the world recognized the gap between rich and poor in their own countries.</p>
<p>The film's success began at the Cannes Film Festival in May 2019, where it won the Palme d'Or, the festival's top prize, by a unanimous decision of the jury. It then became a box-office hit in many countries. During the awards season, Bong joked when accepting a Golden Globe that once audiences overcome the "one-inch tall barrier of subtitles", they will discover many more amazing films.</p>
<p>On 9 February 2020, at the 92nd Academy Awards, Parasite won four Oscars: Best Original Screenplay, Best International Feature Film, Best Director and, finally, Best Picture. It was the first time a film not in English had won the top prize. In South Korea, the news was celebrated as a national achievement. The victory was also seen as part of a larger trend: the growing global popularity of South Korean culture, from music to TV series, and a greater willingness among audiences to watch stories in other languages.</p>`,
      vocab: [["Academy Awards", "Oscars"], ["to dominate", "dominar"], ["to nominate", "indicar"], ["category", "categoria"], ["semi-basement", "semissubsolo"], ["cleverly", "astutamente"], ["wealthy", "rico"], ["gradually", "gradualmente"], ["tense", "tenso"], ["thriller", "suspense"], ["commentary", "comentário, crítica"], ["inequality", "desigualdade"], ["social class", "classe social"], ["unanimous", "unânime"], ["jury", "júri"], ["box-office hit", "sucesso de bilheteria"], ["awards season", "temporada de premiações"], ["to overcome", "superar"], ["achievement", "conquista"], ["willingness", "disposição"]],
      task: {
        pt: `<p>Escreva um parágrafo de 80 a 120 palavras em inglês. Explique, com as suas palavras, por que a vitória de Parasita foi histórica. Termine com a sua opinião: você acha que filmes brasileiros poderiam ter o mesmo sucesso internacional? O que seria necessário?</p><p>Dica: use conectores como <i>because, for example, however, as a result</i>.</p>`,
        en: `<p>Write a paragraph of 80 to 120 words in English. Explain, in your own words, why Parasite's victory was historic. End with your opinion: do you think Brazilian films could have the same international success? What would be necessary?</p><p>Tip: use linking words such as <i>because, for example, however, as a result</i>.</p>` },
      ex: [
        [
          ["Before 2020, foreign-language films ___.", ["had never won Best Picture", "won Best Picture every year", "could not be shown in the US"], "Nunca tinham ganhado Melhor Filme.", "Had never won Best Picture."],
          ["The Kim family gets jobs with the Parks ___.", ["one by one", "all at once", "by accident"], "Um a um.", "One by one."],
          ["Many viewers related to the film because of ___.", ["the gap between rich and poor", "its special effects", "its music"], "A distância entre ricos e pobres.", "The gap between rich and poor."],
          ["At Cannes, the jury's decision was ___.", ["unanimous", "very close", "cancelled"], "Unânime.", "Unanimous."],
          ["The victory was seen as part of ___.", ["the global popularity of Korean culture", "a decline in cinema", "a new Hollywood rule"], "A popularidade global da cultura coreana.", "The global popularity of Korean culture."]
        ],
        { title: "Film Vocabulary in Context",
          lines: [
            "Few foreign films had been [[1]] for Best Picture.",
            "The Kims get jobs with the [[2]] Park family.",
            "The comedy turns into a tense [[3]].",
            "The film comments on [[4]] and social class.",
            "The Cannes [[5]] chose the film unanimously.",
            "The film became a box-office [[6]]."
          ],
          bank: ["nominated", "wealthy", "thriller", "inequality", "jury", "hit", "forgotten", "poor", "failure"],
          answers: { 1: "nominated", 2: "wealthy", 3: "thriller", 4: "inequality", 5: "jury", 6: "hit" },
          why: {
            1: ["Nominated — indicados.", "Nominated."],
            2: ["Wealthy — rica.", "Wealthy."],
            3: ["Thriller — suspense.", "Thriller."],
            4: ["Inequality — desigualdade.", "Inequality."],
            5: ["Jury — júri.", "Jury."],
            6: ["Box-office hit — sucesso de bilheteria.", "Box-office hit."]
          } },
        { lines: [
            "English-language films [[1]] the Oscars for decades.",
            "The Kims [[2]] get jobs with the Parks.",
            "The film is a sharp [[3]] on social class.",
            "The jury's decision was [[4]].",
            "The Oscar was a national [[5]].",
            "Audiences show more [[6]] to watch foreign films."
          ],
          hint: { 1: "DOMINANT", 2: "CLEVER", 3: "COMMENT", 4: "UNANIMOUSLY", 5: "ACHIEVE", 6: "WILLING" },
          answers: { 1: "dominated", 2: "cleverly", 3: "commentary", 4: "unanimous", 5: "achievement", 6: "willingness" },
          why: {
            1: ["Verbo no passado — dominated.", "Past verb — dominated."],
            2: ["Advérbio — cleverly.", "Adverb — cleverly."],
            3: ["Substantivo — commentary.", "Noun — commentary."],
            4: ["Adjetivo — unanimous.", "Adjective — unanimous."],
            5: ["Substantivo — achievement.", "Noun — achievement."],
            6: ["Substantivo — willingness.", "Noun — willingness."]
          } },
        [
          ["The separate foreign-film category suggests that non-English films were ___.", ["treated as a different group", "the most popular", "not allowed"], "Tratados como um grupo à parte.", "Treated as a separate group."],
          ["The universal theme of inequality probably helped the film ___.", ["connect with audiences in many countries", "win only in Korea", "avoid subtitles"], "Conectar-se com públicos de vários países.", "Connect with audiences in many countries."],
          ["Bong's comment about subtitles was meant to ___.", ["encourage audiences to try foreign films", "criticize Korean films", "ask for dubbing"], "Incentivar o público a experimentar filmes estrangeiros.", "Encourage audiences to try foreign films."],
          ["The text suggests that Parasite's win reflected ___.", ["a change in audiences' habits", "a mistake by the Academy", "a decline in Korean cinema"], "Uma mudança nos hábitos do público.", "A change in audience habits."]
        ]
      ]
    },
    B2: {
      text: `
<h2>Breaking the language barrier at the Oscars</h2>
<p>When Parasite was named Best Picture at the 92nd Academy Awards on 9 February 2020, it ended an English-language monopoly on the Oscars' top prize that had lasted more than nine decades. Bong Joon-ho's South Korean film took four statuettes that night — Best Original Screenplay, Best International Feature Film, Best Director and Best Picture — and its victory was greeted with a mixture of astonishment and delight both in Hollywood and in South Korea, where it was celebrated as a landmark for the country's cultural industries.</p>
<p>The film itself defies easy categorization. It follows the Kims, a family scraping by in a cramped semi-basement in Seoul, as they infiltrate the household of the affluent Parks by posing, one after another, as tutors, a driver and a housekeeper. What begins as a caper laced with dark humour gradually darkens into a thriller and, finally, a tragedy, with the architecture of the two homes — one sunk below street level, the other perched on a hill — serving as a constant visual metaphor for social hierarchy. Its portrait of inequality resonated far beyond Korea, which partly explains how a film so rooted in a specific place found such a broad audience.</p>
<p>Its path to the Oscars was carefully built. Parasite won the Palme d'Or at the Cannes Film Festival in May 2019 by a unanimous jury, the first Korean film to do so, and went on to become a commercial success in many markets. During the awards campaign, Bong became a memorable presence, remarking at the Golden Globes that audiences who overcome the "one-inch tall barrier of subtitles" would find a world of films waiting for them. The film also won the top prize from the Screen Actors Guild for its ensemble cast, an important signal of support within the industry.</p>
<p>The victory has been read as part of a broader shift. Streaming platforms have made foreign-language films and series far more accessible, and the global rise of South Korean popular culture created a receptive audience. At the same time, the Academy itself had been expanding and diversifying its membership internationally. Parasite did not single-handedly change viewing habits, but it crystallized a change that was already under way and made it impossible to ignore.</p>`,
      vocab: [["monopoly", "monopólio"], ["statuette", "estatueta"], ["astonishment", "espanto"], ["landmark", "marco"], ["to defy", "desafiar"], ["categorization", "categorização"], ["to scrape by", "sobreviver com dificuldade"], ["cramped", "apertado"], ["to infiltrate", "infiltrar-se"], ["affluent", "abastado"], ["to pose as", "fingir ser"], ["caper", "trama de golpe (cômica)"], ["laced with", "com toques de"], ["perched", "empoleirado"], ["hierarchy", "hierarquia"], ["to resonate", "ressoar"], ["ensemble cast", "elenco"], ["receptive", "receptivo"], ["membership", "quadro de membros"], ["single-handedly", "sozinho"], ["to crystallize", "cristalizar"]],
      task: {
        pt: `<p>Escreva de 150 a 200 palavras em inglês, em dois parágrafos.</p><ol><li>Explique, como num artigo de revista de cinema, por que Parasita conseguiu conquistar o público internacional.</li><li>Discuta o papel das legendas, do streaming e da cultura pop na circulação de filmes estrangeiros hoje.</li></ol>`,
        en: `<p>Write 150 to 200 words in English, in two paragraphs.</p><ol><li>Explain, as in a film magazine article, why Parasite managed to win over international audiences.</li><li>Discuss the role of subtitles, streaming and pop culture in the circulation of foreign films today.</li></ol>` },
      ex: [
        [
          ["Parasite's Best Picture win ended a monopoly that had lasted ___.", ["more than nine decades", "about ten years", "since 2000"], "Mais de nove décadas.", "More than nine decades."],
          ["The two homes in the film serve as a metaphor for ___.", ["social hierarchy", "family love", "modern design"], "A hierarquia social.", "Social hierarchy."],
          ["The film found a broad audience partly because ___.", ["its portrait of inequality resonated widely", "it was in English", "it had famous American actors"], "Seu retrato da desigualdade ressoou amplamente.", "Its portrait of inequality resonated widely."],
          ["The Screen Actors Guild award was important as ___.", ["a signal of industry support", "a financial prize", "a Korean award"], "Um sinal de apoio da indústria.", "A signal of industry support."],
          ["According to the author, Parasite ___ a change in viewing habits.", ["crystallized", "single-handedly created", "prevented"], "Cristalizou.", "Crystallized."]
        ],
        { lines: [
            "It ended an English-language monopoly [[1]] the top prize.",
            "Its victory was greeted [[2]] astonishment and delight.",
            "The film defies easy [[3]].",
            "The Kims infiltrate the household by posing, one [[4]] another, as staff.",
            "The comedy is laced [[5]] dark humour.",
            "One home is sunk below street level, the other perched [[6]] a hill.",
            "Its portrait of inequality resonated far [[7]] Korea.",
            "It crystallized a change that was already [[8]] way."
          ],
          answers: { 1: "on", 2: "with", 3: "categorization", 4: "after", 5: "with", 6: "on", 7: "beyond", 8: "under" },
          why: {
            1: ["Monopoly on.", "Monopoly on."],
            2: ["Greeted with.", "Greeted with."],
            3: ["Defy easy categorization.", "Defy easy categorization."],
            4: ["One after another.", "One after another."],
            5: ["Laced with.", "Laced with."],
            6: ["Perched on.", "Perched on."],
            7: ["Far beyond.", "Far beyond."],
            8: ["Under way — em andamento.", "Under way."]
          } },
        { lines: [
            "The win was met with [[1]] in Hollywood.",
            "The Parks are an [[2]] family.",
            "The Kims live in a small, [[3]] apartment.",
            "The film's themes [[4]] with viewers worldwide.",
            "Streaming created a more [[5]] audience.",
            "The Academy has [[6]] its membership."
          ],
          hint: { 1: "ASTONISH", 2: "AFFLUENCE", 3: "CRAMP", 4: "RESONANCE", 5: "RECEIVE", 6: "DIVERSE" },
          answers: { 1: "astonishment", 2: "affluent", 3: "cramped", 4: "resonated", 5: "receptive", 6: "diversified" },
          why: {
            1: ["Substantivo — astonishment.", "Noun — astonishment."],
            2: ["Adjetivo — affluent.", "Adjective — affluent."],
            3: ["Adjetivo — cramped.", "Adjective — cramped."],
            4: ["Verbo no passado — resonated.", "Past verb — resonated."],
            5: ["Adjetivo — receptive.", "Adjective — receptive."],
            6: ["Verbo — diversified.", "Verb — diversified."]
          } },
        { lines: [
            ["The film is hard to categorize.", "DEFIES", "The film [[1]] categorization."],
            ["The Kims pretend to be tutors and drivers.", "POSE", "The Kims [[2]] tutors and drivers."],
            ["The family barely survives in a small apartment.", "SCRAPING", "The family is [[3]] in a small apartment."],
            ["Parasite did not change viewing habits all by itself.", "SINGLE-HANDEDLY", "Parasite did not [[4]] viewing habits."],
            ["The change was already happening.", "UNDER", "The change was [[5]]."]
          ],
          answers: {
            1: ["defies easy"],
            2: ["pose as"],
            3: ["scraping by"],
            4: ["single-handedly change", "change single-handedly"],
            5: ["already under way"]
          },
          why: {
            1: ["Defy easy categorization.", "Defy easy categorization."],
            2: ["Pose as — fingir ser.", "Pose as."],
            3: ["Scrape by.", "Scrape by."],
            4: ["Single-handedly + verbo.", "Single-handedly + verb."],
            5: ["Under way.", "Under way."]
          } }
      ]
    },
    C1: {
      text: `
<h2>Parasite and the globalization of cinema</h2>
<p>Institutions reveal their assumptions most clearly when those assumptions are overturned. For more than nine decades, the Academy Awards had reserved their highest honour exclusively for films in English, relegating cinema in other languages to a separate category whose very name — Best Foreign Language Film, renamed Best International Feature Film shortly before 2020 — marked it as other. When Bong Joon-ho's Parasite was named Best Picture on 9 February 2020, alongside awards for Best Director, Best Original Screenplay and Best International Feature Film, it exposed how contingent that hierarchy had always been.</p>
<p>The film's achievement rested first on its craftsmanship. Parasite chronicles the Kims, an impoverished family in a Seoul semi-basement, as they insinuate themselves into the household of the affluent Parks through a succession of deceptions. Bong modulates its tone with exceptional control, moving from caper comedy through suspense to violence, while the film's spatial design — the descent from the Parks' hillside villa to the Kims' flooded half-underground dwelling — renders class hierarchy as physical geography. Its critique of inequality is pointed yet unschematic, which helps explain why audiences in markedly different societies recognized their own circumstances in it.</p>
<p>Its ascent was also the product of institutional momentum and strategy. The Palme d'Or, awarded unanimously at Cannes in May 2019, conferred critical legitimacy; commercial success across many territories demonstrated popular appeal; and an energetic awards campaign, enlivened by Bong's wit — notably his remark at the Golden Globes about the "one-inch tall barrier of subtitles" — sustained attention through the season. Recognition from the Screen Actors Guild for its ensemble signalled that support extended well beyond critics.</p>
<p>Yet it would be simplistic to attribute the shift to a single film. Parasite's triumph coincided with, and was enabled by, broader structural changes: streaming platforms that normalized subtitled viewing for vast audiences, the global ascendancy of South Korean popular culture, and the Academy's own effort to internationalize and diversify its membership. The film's significance lies in having made these developments visible and irreversible. After Parasite, the question was no longer whether a non-English film could win the Oscars' top prize, but why it had taken so long — a reframing that says as much about the history of the institution as about the merits of the film.</p>`,
      vocab: [["to overturn", "derrubar"], ["to relegate", "relegar"], ["contingent", "contingente, circunstancial"], ["craftsmanship", "domínio técnico"], ["to chronicle", "narrar"], ["impoverished", "empobrecido"], ["to insinuate oneself", "infiltrar-se sutilmente"], ["deception", "engano"], ["to modulate", "modular"], ["spatial", "espacial"], ["dwelling", "moradia"], ["pointed", "incisivo"], ["unschematic", "não esquemático"], ["momentum", "impulso"], ["to confer", "conferir"], ["legitimacy", "legitimidade"], ["enlivened", "animado"], ["wit", "espirituosidade"], ["simplistic", "simplista"], ["ascendancy", "ascendência, predomínio"], ["reframing", "reenquadramento"]],
      task: {
        pt: `<p>Escreva um ensaio curto, de 250 a 300 palavras, em inglês. Pergunta: a vitória de Parasita deve ser vista principalmente como mérito do filme ou como resultado de mudanças maiores na indústria e no público?</p><p>Apresente os dois lados, use exemplos do texto, considere ao menos um contra-argumento e conclua com uma posição clara. Use registro formal.</p>`,
        en: `<p>Write a short essay of 250 to 300 words in English. Question: should Parasite's victory be seen mainly as the film's own merit or as the result of broader changes in the industry and in audiences?</p><p>Present both sides, use examples from the text, address at least one counterargument and end with a clear position. Use a formal register.</p>` },
      about: "on whether Parasite's win was due to its merit or to broader changes",
      ex: [
        [
          ["The author says the old category name marked non-English films as ___.", ["other", "superior", "commercial"], "\"Outros\".", "Other."],
          ["The film's spatial design ___.", ["turns class hierarchy into physical geography", "is purely decorative", "copies Hollywood films"], "Transforma a hierarquia de classes em geografia.", "Turns class hierarchy into geography."],
          ["The film's critique of inequality is described as ___.", ["pointed yet unschematic", "simple and obvious", "absent"], "Incisiva, mas não esquemática.", "Pointed yet unschematic."],
          ["The Palme d'Or gave the film ___.", ["critical legitimacy", "commercial success", "a Hollywood distributor"], "Legitimidade crítica.", "Critical legitimacy."],
          ["The author warns that attributing the shift to one film would be ___.", ["simplistic", "accurate", "unfair to Korea"], "Simplista.", "Simplistic."],
          ["After Parasite, the main question became ___.", ["why it had taken so long", "whether it could happen", "who would win next"], "Por que tinha demorado tanto.", "Why it had taken so long."]
        ],
        { lines: [
            "Institutions reveal their assumptions when those assumptions are [[1]].",
            "The Academy reserved its highest honour exclusively [[2]] English-language films.",
            "Other films were relegated [[3]] a separate category.",
            "The Kims insinuate [[4]] into the Parks' household.",
            "Its critique is pointed [[5]] unschematic.",
            "Support extended well beyond [[6]].",
            "The triumph coincided [[7]] broader structural changes.",
            "The reframing says as much about the institution [[8]] about the film."
          ],
          answers: { 1: "overturned", 2: "for", 3: "to", 4: "themselves", 5: "yet", 6: "critics", 7: "with", 8: "as" },
          why: {
            1: ["Overturned — derrubadas.", "Overturned."],
            2: ["Reserve for.", "Reserve for."],
            3: ["Relegate to.", "Relegate to."],
            4: ["Insinuate oneself.", "Insinuate oneself."],
            5: ["X yet Y.", "X yet Y."],
            6: ["Beyond critics.", "Beyond critics."],
            7: ["Coincide with.", "Coincide with."],
            8: ["As much X as Y.", "As much X as Y."]
          } },
        { lines: [
            "The old hierarchy proved [[1]].",
            "The film showed great technical [[2]].",
            "The Kims are an [[3]] family.",
            "Bong's [[4]] enlivened the campaign.",
            "Explaining the shift by one film would be [[5]].",
            "Korean pop culture achieved global [[6]]."
          ],
          hint: { 1: "CONTINGENCY", 2: "CRAFT", 3: "POVERTY", 4: "WITTY", 5: "SIMPLE", 6: "ASCEND" },
          answers: { 1: "contingent", 2: "craftsmanship", 3: "impoverished", 4: "wit", 5: "simplistic", 6: "ascendancy" },
          why: {
            1: ["Adjetivo — contingent.", "Adjective — contingent."],
            2: ["Substantivo — craftsmanship.", "Noun — craftsmanship."],
            3: ["Adjetivo — impoverished.", "Adjective — impoverished."],
            4: ["Substantivo — wit.", "Noun — wit."],
            5: ["Adjetivo — simplistic.", "Adjective — simplistic."],
            6: ["Substantivo — ascendancy.", "Noun — ascendancy."]
          } },
        { lines: [
            ["Non-English films were placed in a separate, lower category.", "RELEGATED", "Non-English films [[1]] a separate category."],
            ["The Kims gradually work their way into the Parks' household.", "INSINUATE", "The Kims [[2]] the Parks' household."],
            ["The Palme d'Or gave the film critical legitimacy.", "CONFERRED", "The Palme d'Or [[3]] the film."],
            ["It would be too simple to explain the shift by one film.", "SIMPLISTIC", "It would [[4]] the shift to one film."],
            ["The triumph happened at the same time as structural changes.", "COINCIDED", "The triumph [[5]] structural changes."]
          ],
          answers: {
            1: ["were relegated to"],
            2: ["insinuate themselves into"],
            3: ["conferred critical legitimacy on", "conferred legitimacy on"],
            4: ["be simplistic to attribute"],
            5: ["coincided with broader"]
          },
          why: {
            1: ["Passiva — be relegated to.", "Passive — be relegated to."],
            2: ["Insinuate oneself into.", "Insinuate oneself into."],
            3: ["Confer X on Y.", "Confer X on Y."],
            4: ["It would be + adjetivo + to.", "It would be + adjective + to."],
            5: ["Coincide with.", "Coincide with."]
          } }
      ]
    }
  }
};
