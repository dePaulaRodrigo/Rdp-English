export default {
  set: "beethoven-ninth", area: "cultura", icon: "🎼", order: 531, year: 1824,
  title: "The Applause He Couldn't Hear",
  sub: { pt: "A estreia da Nona Sinfonia de Beethoven (Viena, 1824)", en: "The premiere of Beethoven's Ninth Symphony (Vienna, 1824)" },
  sum: { pt: "Em 7 de maio de 1824, uma sinfonia com coro e solistas — algo quase inédito — estreou em Viena. O compositor, já praticamente surdo, ficou no palco marcando o andamento. No fim, segundo um relato famoso, uma cantora o virou para que ele visse o público aplaudindo. O texto conta a história da estreia e por que a \"Ode à Alegria\" se tornou uma das músicas mais conhecidas do mundo.", en: "On May 7, 1824, a symphony with a choir and soloists — something almost unheard of — premiered in Vienna. The composer, by then almost completely deaf, stood on stage marking the tempo. At the end, according to a famous account, a singer turned him around so he could see the audience applauding. The text tells the story of the premiere and why the \"Ode to Joy\" became one of the best-known pieces of music in the world." },
  tags: ["culture", "cultura", "music", "música", "classical music", "música clássica", "Beethoven", "Ninth Symphony", "Nona Sinfonia", "Ode to Joy", "Ode à Alegria", "Vienna", "Viena", "symphony", "sinfonia", "deafness", "surdez"],
  pro: "musician or music teacher",
  about: "about the premiere of Beethoven's Ninth Symphony",
  vocabCheck: "Check my music vocabulary: tell me if any term would sound wrong or unusual to an English-speaking musician, and suggest the standard term.",
  styleCheck: "Comment on register and style: point out phrases that sound unnatural, too informal or translated from Portuguese, and suggest how a music magazine would phrase them.",
  sources: [
    ["Beethoven's Ninth Symphony premieres — This Day in World History (Oxford University Press Blog)", "https://blog.oup.com/2012/05/beethovens-ninth-symphony-premieres/"],
    ["May 7, 1824: 200th Anniversary of the Premiere of Beethoven's Symphony No. 9 (WETA Classical)", "https://weta.org/fm/classical-score/may-7-1824-200th-anniversary-premiere-beethovens-symphony-no-9"],
    ["Why is Beethoven's 9th Symphony so significant? (Southbank Centre)", "https://southbankcentre.co.uk/blog/articles/why-beethoven-9th-symphony-so-significant"],
    ["Beethoven's Symphony No. 9 debuts (HISTORY)", "https://www.history.com/this-day-in-history/may-7/beethoven-ninth-symphony-debuts-vienna"],
  ],
  levels: {
    A2: {
      text: `
<h2>A concert in Vienna</h2>
<p>Ludwig van Beethoven was one of the greatest composers in history. He was born in Germany in 1770 and lived most of his life in Vienna, in Austria. When he was still young, he started to lose his hearing. By his fifties, he was almost completely deaf. But he didn't stop writing music.</p>
<p>On May 7, 1824, his Ninth Symphony was played for the first time in a theater in Vienna. It was very long — more than an hour — and it had something new. In the last part, a choir and four singers joined the orchestra and sang a poem by Friedrich Schiller, called "Ode to Joy". Before that, symphonies were usually only for instruments.</p>
<p>Beethoven stood on the stage next to the conductor. He moved his arms and followed the music in his head, but he couldn't hear the orchestra. When the music ended, the audience applauded and waved their hats and handkerchiefs. Beethoven, still facing the musicians, didn't know. According to a famous story, one of the singers, Caroline Unger, gently turned him around so he could see the people clapping.</p>
<p>Today, the melody of the "Ode to Joy" is famous all over the world. It is played at celebrations and big events, and many people can hum it, even if they don't know who wrote it.</p>`,
      vocab: [["composer", "compositor"], ["to lose", "perder"], ["hearing", "audição"], ["deaf", "surdo"], ["symphony", "sinfonia"], ["choir", "coro"], ["singer", "cantor"], ["orchestra", "orquestra"], ["poem", "poema"], ["instrument", "instrumento"], ["conductor", "maestro"], ["audience", "plateia, público"], ["to applaud", "aplaudir"], ["handkerchief", "lenço"], ["to hum", "cantarolar (de boca fechada)"]],
      task: {
        pt: `<p>Escreva de 3 a 5 frases em inglês sobre o texto. Responda: o que havia de novo na Nona Sinfonia? O que aconteceu no fim do concerto? Que música você conhece que \"todo mundo\" consegue cantarolar? Por que ela é tão popular?</p><p>Use o passado simples e <i>couldn't</i>.</p>`,
        en: `<p>Write 3 to 5 sentences in English about the text. Answer: what was new about the Ninth Symphony? What happened at the end of the concert? What piece of music do you know that "everybody" can hum? Why is it so popular?</p><p>Use the past simple and <i>couldn't</i>.</p>` },
      ex: [
        [
          ["Beethoven lived most of his life in ___.", ["Vienna", "Berlin", "Paris"], "Viena.", "Vienna."],
          ["By his fifties, Beethoven was ___.", ["almost completely deaf", "blind", "retired"], "Quase totalmente surdo.", "Almost completely deaf."],
          ["The new thing in the Ninth Symphony was ___.", ["a choir and singers in the last part", "electric instruments", "no orchestra"], "Coro e cantores no final.", "A choir and singers at the end."],
          ["The \"Ode to Joy\" is a poem by ___.", ["Friedrich Schiller", "Beethoven", "Caroline Unger"], "Friedrich Schiller.", "Friedrich Schiller."],
          ["At the end, Caroline Unger ___.", ["turned Beethoven around to see the audience", "conducted the orchestra", "left the stage"], "Virou Beethoven para ver o público.", "Turned Beethoven to face the audience."]
        ],
        [
          ["A person who writes music is a ___.", ["composer", "conductor", "singer"], "Composer — compositor.", "Composer."],
          ["A group of people who sing together is a ___.", ["choir", "audience", "orchestra"], "Choir — coro.", "Choir."],
          ["The people watching a concert are the ___.", ["audience", "choir", "conductors"], "Audience — plateia.", "Audience."],
          ["Unable to hear means ___.", ["deaf", "blind", "famous"], "Deaf — surdo.", "Deaf."],
          ["The person who leads an orchestra is the ___.", ["conductor", "composer", "poet"], "Conductor — maestro.", "Conductor."]
        ],
        { lines: [
            "Beethoven was almost completely [[1]], but he continued to write music.",
            "In his Ninth Symphony, a [[2]] sang a poem in the last part.",
            "At the premiere, he couldn't hear the [[3]].",
            "When the music ended, the [[4]] applauded. A singer turned him [[5]]. Today, the \"Ode to Joy\" is famous all over the [[6]]."
          ],
          bank: ["deaf", "choir", "orchestra", "audience", "around", "world", "blind", "teacher", "away"],
          answers: { 1: "deaf", 2: "choir", 3: "orchestra", 4: "audience", 5: "around", 6: "world" },
          why: {
            1: ["Deaf — surdo.", "Deaf."],
            2: ["Choir — coro.", "Choir."],
            3: ["Orchestra — orquestra.", "Orchestra."],
            4: ["Audience — plateia.", "Audience."],
            5: ["Turn around — virar.", "Turn around."],
            6: ["All over the world.", "All over the world."]
          } },
        { id: "past-continuous", title: "Background Actions: Past Continuous",
          ipt: "Escolha a forma correta. Use o past continuous (was/were + -ing) para uma ação em andamento no passado, e o past simple para a ação curta que acontece no meio dela.",
          ien: "Choose the correct form. Use the past continuous (was/were + -ing) for an action in progress in the past, and the past simple for the short action that happens during it.",
          lines: [
            "The audience [[1]] when the music ended.",
            "Beethoven was still [[2]] the musicians.",
            "While the people were clapping, Beethoven [[3]] the orchestra.",
            "A singer [[4]] him around while the audience was cheering.",
            "The musicians [[5]] when Beethoven moved his arms."
          ],
          opts: { 1: ["applauded", "was applauding", "applauding"], 2: ["facing", "faced", "face"], 3: ["was looking at", "looked at", "looks at"], 4: ["turned", "was turning", "turns"], 5: ["were playing", "was playing", "played to"] },
          answers: { 1: "applauded", 2: "facing", 3: "was looking at", 4: "turned", 5: "were playing" },
          why: {
            1: ["Ação completa: applauded.", "Completed action: applauded."],
            2: ["Was still + -ing: facing.", "Was still + -ing: facing."],
            3: ["Ação em andamento: was looking at.", "Action in progress: was looking at."],
            4: ["Ação curta: turned.", "Short action: turned."],
            5: ["Plural em andamento: were playing.", "Plural in progress: were playing."]
          } }
      ]
    },
    B1: {
      text: `
<h2>Beethoven's Ninth: a premiere to remember</h2>
<p>By the early 1820s, Ludwig van Beethoven was the most admired composer in Europe — and almost completely deaf. His hearing had been getting worse since his late twenties, and by now he communicated mainly through "conversation books", in which friends and visitors wrote their questions. He had not presented a new symphony in Vienna for more than a decade, and there were rumors that he planned to premiere his latest work in Berlin. Worried, a group of Viennese musicians and patrons wrote him a public letter asking him to keep the premiere in their city. He agreed.</p>
<p>The concert took place on May 7, 1824, at the Theater am Kärntnertor. The orchestra was unusually large, there was a choir of about eighty singers, and four soloists, including two young stars: the soprano Henriette Sontag, aged eighteen, and the contralto Caroline Unger, aged twenty. Because of the difficulty of the music, there were only two full rehearsals, and some witnesses later said the performance was far from perfect.</p>
<p>The symphony itself broke the rules. It lasted over an hour, and in its final movement Beethoven did something no major composer had done before in a symphony: he added voices. After a dramatic introduction, a bass soloist sings words that Beethoven himself wrote — "O friends, not these sounds!" — and the choir then sings verses from Friedrich Schiller's poem "An die Freude" ("Ode to Joy"), a hymn to joy and human brotherhood.</p>
<p>The official conductor was Michael Umlauf, who had told the musicians to follow him, not Beethoven, who stood beside him beating time. When the symphony ended, the hall exploded with applause. According to accounts from people who were there, Beethoven, unable to hear it, remained facing the orchestra until Unger turned him around. Seeing hats and handkerchiefs waving, he bowed. Two centuries later, the Ninth is performed all over the world, and its main melody has become a symbol of unity, used as the anthem of the European Union and played at celebrations everywhere.</p>`,
      vocab: [["admired", "admirado"], ["to communicate", "comunicar-se"], ["conversation book", "caderno de conversação"], ["rumor", "boato"], ["to premiere", "estrear"], ["patron", "mecenas, patrono"], ["soloist", "solista"], ["contralto", "contralto"], ["rehearsal", "ensaio"], ["witness", "testemunha"], ["movement", "movimento (de uma obra)"], ["verse", "verso"], ["hymn", "hino"], ["brotherhood", "fraternidade"], ["to beat time", "marcar o compasso"], ["to bow", "fazer reverência"], ["anthem", "hino"]],
      task: {
        pt: `<p>Escreva um parágrafo de 80 a 120 palavras em inglês. Explique, com as suas palavras, por que a Nona Sinfonia foi revolucionária e o que aconteceu no fim da estreia. Depois reflita: como você acha que Beethoven conseguiu compor uma obra tão grande sem ouvir?</p><p>Dica: use <i>although, even though, despite</i>.</p>`,
        en: `<p>Write a paragraph of 80 to 120 words in English. Explain, in your own words, why the Ninth Symphony was revolutionary and what happened at the end of the premiere. Then reflect: how do you think Beethoven managed to compose such a great work without hearing?</p><p>Tip: use <i>although, even though, despite</i>.</p>` },
      ex: [
        [
          ["Beethoven communicated mainly through ___.", ["conversation books", "sign language", "letters to newspapers"], "Cadernos de conversação.", "Conversation books."],
          ["Viennese musicians wrote to Beethoven because ___.", ["he was thinking of premiering the work in Berlin", "he owed them money", "they wanted to cancel the concert"], "Ele pensava em estrear em Berlim.", "He considered Berlin."],
          ["The premiere had only ___ full rehearsals.", ["two", "twenty", "ten"], "Dois.", "Two."],
          ["The first words sung in the finale were written by ___.", ["Beethoven himself", "Schiller", "Umlauf"], "O próprio Beethoven.", "Beethoven himself."],
          ["The official conductor was ___.", ["Michael Umlauf", "Beethoven", "Caroline Unger"], "Michael Umlauf.", "Michael Umlauf."]
        ],
        { title: "Music Vocabulary in Context",
          lines: [
            "Viennese musicians and [[1]] wrote him a public letter.",
            "There were four [[2]], including two young stars.",
            "There were only two full [[3]].",
            "In the final [[4]], Beethoven added voices.",
            "The choir sings [[5]] from Schiller's poem.",
            "The melody is now the [[6]] of the European Union."
          ],
          bank: ["patrons", "soloists", "rehearsals", "movement", "verses", "anthem", "doctors", "meetings", "recipe"],
          answers: { 1: "patrons", 2: "soloists", 3: "rehearsals", 4: "movement", 5: "verses", 6: "anthem" },
          why: {
            1: ["Patrons — mecenas.", "Patrons."],
            2: ["Soloists — solistas.", "Soloists."],
            3: ["Rehearsals — ensaios.", "Rehearsals."],
            4: ["Movement — movimento.", "Movement."],
            5: ["Verses — versos.", "Verses."],
            6: ["Anthem — hino.", "Anthem."]
          } },
        { lines: [
            "Beethoven was the most [[1]] composer in Europe.",
            "There were [[2]] about a Berlin premiere.",
            "The orchestra was [[3]] large.",
            "The [[4]] was far from perfect.",
            "The poem celebrates human [[5]].",
            "The melody is a symbol of [[6]]."
          ],
          hint: { 1: "ADMIRE", 2: "RUMOR", 3: "USUAL", 4: "PERFORM", 5: "BROTHER", 6: "UNITE" },
          answers: { 1: "admired", 2: "rumors", 3: "unusually", 4: "performance", 5: "brotherhood", 6: "unity" },
          why: {
            1: ["Particípio como adjetivo — admired.", "Participle — admired."],
            2: ["Plural — rumors.", "Plural — rumors."],
            3: ["Un- + usual + -ly.", "Un- + usual + -ly."],
            4: ["Substantivo — performance.", "Noun — performance."],
            5: ["Brother + -hood.", "Brother + -hood."],
            6: ["Substantivo — unity.", "Noun — unity."]
          } },
        [
          ["The public letter suggests that Vienna ___.", ["was proud of Beethoven and wanted his music", "disliked Beethoven", "had no orchestra"], "Tinha orgulho dele.", "Was proud of him."],
          ["Umlauf told the musicians to follow him because ___.", ["Beethoven could not hear the orchestra", "Beethoven was absent", "Beethoven was too slow"], "Beethoven não ouvia a orquestra.", "Beethoven couldn't hear."],
          ["Adding voices to a symphony was surprising because ___.", ["symphonies were usually only for instruments", "singers were expensive", "Schiller forbade it"], "Sinfonias eram só instrumentais.", "Symphonies were usually instrumental."],
          ["The waving hats and handkerchiefs were important because ___.", ["Beethoven could see the applause even if he couldn't hear it", "it was a Viennese law", "the theater was dark"], "Ele podia ver o aplauso.", "He could see the applause."]
        ]
      ]
    },
    B2: {
      text: `
<h2>"Freude!": the premiere of Beethoven's Ninth Symphony</h2>
<p>When Beethoven's Ninth Symphony was first performed in Vienna on May 7, 1824, its composer had not presented a new symphony to the public in twelve years. In the meantime, his deafness had become almost total, his health was precarious, and musical taste in Vienna had swung towards the operas of Rossini. Disillusioned, Beethoven had reportedly considered giving the premiere in Berlin, prompting a group of prominent Viennese musicians and patrons to publish a petition imploring him to keep it in their city. He relented, and after protracted negotiations over venues and costs, the concert was scheduled at the Theater am Kärntnertor.</p>
<p>The performance was, by most accounts, under-rehearsed. The orchestra and a chorus of around eighty singers, reinforced by amateurs, had only two full rehearsals for a work of unprecedented length and difficulty. The programme also included an overture and three movements of the <i>Missa solemnis</i>. Beethoven stood on stage beside the conductor, Michael Umlauf, indicating tempos from the score he could see but not hear, while the performers had been instructed to follow Umlauf's beat.</p>
<p>What the audience heard was a symphony that expanded the genre in almost every direction. Its sombre opening emerges from an indistinct shimmer of strings; its scherzo is propelled by obsessive rhythmic energy; its slow movement is among Beethoven's most serene. The finale then does something radical: it recalls fragments of the previous movements and rejects each in turn, until a bass soloist intervenes with words of Beethoven's own — "O friends, not these sounds!" — and introduces Schiller's "An die Freude". Soloists and chorus join the orchestra in a sequence of variations on a deceptively simple melody, celebrating joy and the brotherhood of humankind.</p>
<p>According to the testimony of several participants, including the violinist Joseph Böhm, the audience erupted at the end — and Beethoven, who had lost track of the performance, remained turned towards the orchestra until the contralto Caroline Unger gently turned him to face the hall, where people were waving hats and handkerchiefs so that he could see the ovation he could not hear. Like many celebrated anecdotes, the details vary between sources. The work's afterlife, however, is undisputed: the Ninth has been performed at countless commemorations, its theme was adopted in 1972 as the anthem of the Council of Europe and later of the European Union, and its manuscript has been inscribed on UNESCO's Memory of the World Register.</p>`,
      vocab: [["precarious", "precário"], ["to swing towards", "pender para"], ["disillusioned", "desiludido"], ["petition", "petição"], ["to implore", "implorar"], ["to relent", "ceder"], ["protracted", "prolongado"], ["venue", "local (de evento)"], ["under-rehearsed", "com poucos ensaios"], ["score", "partitura"], ["sombre", "sombrio"], ["shimmer", "brilho trêmulo"], ["scherzo", "scherzo"], ["to propel", "impulsionar"], ["serene", "sereno"], ["deceptively", "enganosamente"], ["testimony", "testemunho"], ["to lose track of", "perder o fio de"], ["ovation", "ovação"], ["afterlife", "vida póstuma, legado"], ["commemoration", "comemoração"]],
      task: {
        pt: `<p>Escreva de 150 a 200 palavras em inglês, em dois parágrafos.</p><ol><li>Explique o que tornou a Nona Sinfonia tão inovadora, em especial o último movimento.</li><li>O texto observa que os detalhes das anedotas famosas variam entre as fontes. Por que histórias como a de Caroline Unger sobrevivem mesmo com incertezas? Isso é um problema para quem ensina história ou música?</li></ol>`,
        en: `<p>Write 150 to 200 words in English, in two paragraphs.</p><ol><li>Explain what made the Ninth Symphony so innovative, especially its final movement.</li><li>The text notes that the details of famous anecdotes vary between sources. Why do stories like Caroline Unger's survive despite uncertainty? Is this a problem for people who teach history or music?</li></ol>` },
      ex: [
        [
          ["Musical taste in Vienna had moved toward ___.", ["Rossini's operas", "Beethoven's symphonies", "folk songs"], "As óperas de Rossini.", "Rossini's operas."],
          ["The petition asked Beethoven to ___.", ["keep the premiere in Vienna", "stop composing", "move to Berlin"], "Manter a estreia em Viena.", "Keep the premiere in Vienna."],
          ["The performance was described as ___.", ["under-rehearsed", "perfectly prepared", "cancelled"], "Com poucos ensaios.", "Under-rehearsed."],
          ["In the finale, the bass soloist ___.", ["rejects the previous music and introduces the poem", "sings the whole poem alone", "replaces the orchestra"], "Rejeita a música anterior e apresenta o poema.", "Rejects earlier music and introduces the poem."],
          ["The text says the details of the Unger anecdote ___.", ["vary between sources", "are completely invented", "were filmed"], "Variam entre as fontes.", "Vary between sources."]
        ],
        { lines: [
            "He had not presented a new symphony [[1]] twelve years.",
            "Beethoven had reportedly considered giving the premiere [[2]] Berlin.",
            "Musicians published a petition imploring him [[3]] keep it in their city.",
            "Beethoven stood on stage beside the conductor, indicating tempos [[4]] the score.",
            "The opening emerges [[5]] an indistinct shimmer of strings.",
            "The finale rejects each movement [[6]] turn.",
            "Beethoven remained turned [[7]] the orchestra.",
            "Like many anecdotes, the details vary [[8]] sources."
          ],
          answers: { 1: "in", 2: "in", 3: "to", 4: "from", 5: "from", 6: "in", 7: ["towards", "toward"], 8: "between" },
          why: {
            1: ["In twelve years (negativa) — havia doze anos.", "In twelve years (negative)."],
            2: ["In Berlin.", "In Berlin."],
            3: ["Implore someone to.", "Implore someone to."],
            4: ["From the score.", "From the score."],
            5: ["Emerge from.", "Emerge from."],
            6: ["In turn — um de cada vez.", "In turn."],
            7: ["Turned towards.", "Turned towards."],
            8: ["Vary between.", "Vary between."]
          } },
        { lines: [
            "Beethoven's health was [[1]].",
            "He was [[2]] with Vienna.",
            "The work had [[3]] length.",
            "The slow movement is very [[4]].",
            "The melody is [[5]] simple.",
            "Several participants gave [[6]]."
          ],
          hint: { 1: "PRECARIOUSNESS", 2: "ILLUSION", 3: "PRECEDENT", 4: "SERENITY", 5: "DECEIVE", 6: "TESTIFY" },
          answers: { 1: "precarious", 2: "disillusioned", 3: "unprecedented", 4: "serene", 5: "deceptively", 6: "testimony" },
          why: {
            1: ["Adjetivo — precarious.", "Adjective — precarious."],
            2: ["Dis- + illusion + -ed.", "Dis- + illusion + -ed."],
            3: ["Un- + precedent + -ed.", "Un- + precedent + -ed."],
            4: ["Adjetivo — serene.", "Adjective — serene."],
            5: ["Advérbio — deceptively.", "Adverb — deceptively."],
            6: ["Substantivo — testimony.", "Noun — testimony."]
          } },
        { lines: [
            ["Beethoven finally agreed to keep the premiere in Vienna.", "RELENTED", "Beethoven [[1]] the premiere in Vienna."],
            ["The musicians had been told to follow Umlauf's beat.", "INSTRUCTED", "The musicians [[2]] Umlauf's beat."],
            ["Beethoven no longer knew where the performance was.", "TRACK", "Beethoven had [[3]] the performance."],
            ["The finale rejects the earlier movements one by one.", "TURN", "The finale rejects each earlier movement [[4]]."],
            ["Nobody disputes the work's afterlife.", "UNDISPUTED", "The work's afterlife [[5]]."]
          ],
          answers: {
            1: ["relented and kept"],
            2: ["had been instructed to follow", "were instructed to follow"],
            3: ["lost track of"],
            4: ["in turn"],
            5: ["is undisputed"]
          },
          why: {
            1: ["Relent — ceder.", "Relent."],
            2: ["Passiva: had been instructed to.", "Passive: had been instructed to."],
            3: ["Lose track of.", "Lose track of."],
            4: ["In turn.", "In turn."],
            5: ["Be undisputed.", "Be undisputed."]
          } }
      ]
    },
    C1: {
      text: `
<h2>Joy against the odds: the Ninth Symphony and its afterlives</h2>
<p>Few works of art have accumulated as many meanings as Beethoven's Ninth Symphony. Composed between 1822 and 1824 and first performed in Vienna on May 7, 1824, it has since served as a hymn to universal brotherhood, a ritual of national celebration, a soundtrack for commemorations of both triumph and catastrophe, and the anthem of the European Union. That this single score could bear such diverse appropriations says something about its music and something about the circumstances of its birth, which have themselves become part of its mythology.</p>
<p>The premiere was an act of considerable risk. Beethoven had not unveiled a symphony for over a decade, his deafness was effectively complete, and Viennese fashion had turned towards Italian opera. A public petition from local musicians and patrons persuaded him to abandon thoughts of a Berlin premiere, but the practical arrangements were fraught. The performers, a mixture of professionals and capable amateurs, had only two full rehearsals; the soprano and contralto parts lay uncomfortably high; and the sheer length of the programme, which also included parts of the <i>Missa solemnis</i>, tested both musicians and audience. Contemporary reactions were enthusiastic but not uncritical, and some reviewers found the choral finale overwhelming or incoherent.</p>
<p>That finale remains the work's most audacious gesture. Having built three instrumental movements of unprecedented scale, Beethoven stages, in effect, a debate within the music: the orchestra cites the themes of each preceding movement only to dismiss them, until a bass voice demands "more pleasant and more joyful" sounds and leads into Schiller's ode. The ensuing variations — by turns martial, sacred and ecstatic — subject a folk-like tune to transformations that culminate in a vision of a humanity united "beneath the starry canopy". The tension between the simplicity of the melody and the complexity of its treatment is central to the symphony's power, and to its capacity to be heard as both populist and profound.</p>
<p>The famous anecdote of the deaf composer turned by Caroline Unger to see the ovation he could not hear derives from participants' recollections recorded after the event, and, as with many cherished stories, its details differ between versions. Its persistence is nonetheless revealing. It crystallizes a narrative of creativity triumphing over adversity that has shaped the reception of Beethoven for two centuries — sometimes at the expense of the music itself. The symphony's subsequent career has shown how easily such universality can be enlisted for purposes the composer could not have foreseen, some of them deeply troubling. Perhaps the most defensible reading is the one the text of the finale invites: joy not as a possession but as an aspiration, proclaimed precisely because it is not yet achieved.</p>`,
      vocab: [["to accumulate", "acumular"], ["appropriation", "apropriação"], ["to unveil", "apresentar, revelar"], ["fraught", "tenso, problemático"], ["uncritical", "acrítico"], ["incoherent", "incoerente"], ["audacious", "audacioso"], ["to stage", "encenar"], ["to cite", "citar"], ["ensuing", "seguinte, subsequente"], ["martial", "marcial"], ["ecstatic", "extático"], ["to culminate", "culminar"], ["canopy", "abóbada, dossel"], ["populist", "popular, populista"], ["recollection", "lembrança, recordação"], ["cherished", "querido, estimado"], ["to crystallize", "cristalizar"], ["adversity", "adversidade"], ["reception", "recepção (crítica)"], ["to enlist", "recrutar, usar"], ["aspiration", "aspiração"]],
      task: {
        pt: `<p>Escreva um ensaio curto, de 250 a 300 palavras, em inglês. Pergunta: a narrativa do \"gênio que vence a adversidade\" ajuda ou atrapalha a nossa compreensão da música de Beethoven? Use o texto e outro exemplo de artista cuja biografia ofusca (ou ilumina) a obra.</p><p>Considere ao menos um contra-argumento e conclua com uma posição clara. Use registro formal.</p>`,
        en: `<p>Write a short essay of 250 to 300 words in English. Question: does the narrative of "genius triumphing over adversity" help or hinder our understanding of Beethoven's music? Use the text and another example of an artist whose biography overshadows (or illuminates) their work.</p><p>Address at least one counterargument and end with a clear position. Use a formal register.</p>` },
      about: "on whether the narrative of genius overcoming adversity helps or hinders our understanding of music",
      ex: [
        [
          ["The author says the Ninth has accumulated ___.", ["many diverse meanings and uses", "a single fixed meaning", "no audience"], "Muitos significados diversos.", "Many diverse meanings."],
          ["Contemporary reactions to the premiere were ___.", ["enthusiastic but not uncritical", "entirely negative", "silent"], "Entusiasmadas, mas não acríticas.", "Enthusiastic but critical."],
          ["In the finale, the orchestra cites earlier themes ___.", ["only to dismiss them", "to repeat them forever", "without changes"], "Só para rejeitá-los.", "Only to dismiss them."],
          ["The symphony's power comes partly from the tension between ___.", ["a simple melody and its complex treatment", "two orchestras", "German and Italian lyrics"], "Melodia simples e tratamento complexo.", "Simple melody, complex treatment."],
          ["The Unger anecdote ___.", ["comes from later recollections and varies between versions", "was filmed", "was invented in 1972"], "Vem de lembranças e varia.", "Comes from recollections; varies."],
          ["The author's preferred reading presents joy as ___.", ["an aspiration not yet achieved", "a possession", "an illusion"], "Uma aspiração ainda não alcançada.", "An unachieved aspiration."]
        ],
        { lines: [
            "Few works have accumulated [[1]] many meanings as the Ninth.",
            "[[2]] this single score could bear such diverse appropriations says something about its music.",
            "A petition persuaded him to abandon thoughts [[3]] a Berlin premiere.",
            "Reactions were enthusiastic [[4]] not uncritical.",
            "[[5]] built three instrumental movements, Beethoven stages a debate.",
            "The orchestra cites each theme only [[6]] dismiss it.",
            "Its details differ [[7]] versions.",
            "Universality can be enlisted for purposes the composer could not [[8]] foreseen."
          ],
          answers: { 1: "as", 2: "That", 3: "of", 4: "but", 5: "Having", 6: "to", 7: "between", 8: "have" },
          why: {
            1: ["As many as.", "As many as."],
            2: ["Oração-sujeito: That...", "That-clause as subject."],
            3: ["Thoughts of.", "Thoughts of."],
            4: ["X but not Y.", "X but not Y."],
            5: ["Having + particípio.", "Having + participle."],
            6: ["Only to + verbo.", "Only to + verb."],
            7: ["Differ between.", "Differ between."],
            8: ["Could not have + particípio.", "Could not have + participle."]
          } },
        { lines: [
            "The rehearsal time was [[1]].",
            "Some reviewers found the finale [[2]].",
            "The finale is the work's most [[3]] gesture.",
            "The variations [[4]] in a vision of unity.",
            "The anecdote [[5]] a narrative of triumph.",
            "Joy is presented as an [[6]]."
          ],
          hint: { 1: "SUFFICE", 2: "COHERENT", 3: "AUDACITY", 4: "CULMINATION", 5: "CRYSTAL", 6: "ASPIRE" },
          answers: { 1: "insufficient", 2: "incoherent", 3: "audacious", 4: "culminate", 5: ["crystallizes", "crystallises"], 6: "aspiration" },
          why: {
            1: ["In- + suffic + -ient — insufficient.", "In- + suffic + -ient — insufficient."],
            2: ["In- + coherent.", "In- + coherent."],
            3: ["Adjetivo de audacity — audacious.", "Adjective — audacious."],
            4: ["Verbo de culmination — culminate.", "Verb — culminate."],
            5: ["Verbo — crystallizes.", "Verb — crystallizes."],
            6: ["Substantivo — aspiration.", "Noun — aspiration."]
          } },
        { lines: [
            ["A public petition convinced him to give up the idea of a Berlin premiere.", "THOUGHTS", "A public petition persuaded him to [[1]] a Berlin premiere."],
            ["The orchestra quotes each earlier theme but then rejects it.", "ONLY", "The orchestra cites each earlier theme [[2]] it."],
            ["The variations end in a vision of a united humanity.", "CULMINATE", "The variations [[3]] of a united humanity."],
            ["The narrative has sometimes been more important than the music itself.", "EXPENSE", "The narrative has shaped reception, sometimes [[4]] the music itself."],
            ["The composer could not possibly have predicted these purposes.", "FORESEEN", "These are purposes the composer [[5]]."]
          ],
          answers: {
            1: ["abandon thoughts of"],
            2: ["only to dismiss", "only to reject"],
            3: ["culminate in a vision"],
            4: ["at the expense of"],
            5: ["could not have foreseen", "couldn't have foreseen"]
          },
          why: {
            1: ["Abandon thoughts of.", "Abandon thoughts of."],
            2: ["Only to + verbo.", "Only to + verb."],
            3: ["Culminate in.", "Culminate in."],
            4: ["At the expense of.", "At the expense of."],
            5: ["Could not have + particípio.", "Could not have + participle."]
          } }
      ]
    }
  }
};
