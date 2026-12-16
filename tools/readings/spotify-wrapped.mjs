export default {
  set: "spotify-wrapped", area: "marketing", icon: "🎁", order: 891, year: 2016,
  title: "Your Year, Wrapped",
  sub: { pt: "Spotify Wrapped: dados pessoais transformados em campanha anual (desde 2016)", en: "Spotify Wrapped: personal data turned into a yearly campaign (since 2016)" },
  sum: { pt: "Todo início de dezembro, milhões de pessoas compartilham nas redes as músicas e os artistas que mais ouviram no ano. É o Spotify Wrapped, lançado com esse nome em 2016. A campanha transforma os dados de cada usuário numa história pessoal e faz dos próprios clientes a principal propaganda da marca. O texto explica como a ideia evoluiu, por que funciona e por que concorrentes passaram a copiá-la.", en: "Every early December, millions of people share on social media the songs and artists they listened to most during the year. This is Spotify Wrapped, launched under that name in 2016. The campaign turns each user's data into a personal story and makes customers themselves the brand's main advertising. The text explains how the idea evolved, why it works and why competitors started copying it." },
  tags: ["marketing", "Spotify", "Wrapped", "data", "dados", "personalization", "personalização", "social media", "redes sociais", "brand", "marca", "user-generated content", "streaming", "campaign", "campanha"],
  pro: "marketing professional",
  about: "about Spotify Wrapped",
  vocabCheck: "Check my marketing vocabulary: tell me if any term would sound wrong or unusual to an English-speaking marketer, and suggest the standard term.",
  styleCheck: "Comment on register and style: point out phrases that sound unnatural, too informal or translated from Portuguese, and suggest how a marketing case study would phrase them.",
  sources: [
    ["Spotify Newsroom — We're commemorating a decade of Spotify Wrapped (2024)", "https://newsroom.spotify.com/?p=32167"],
    ["SlashGear — The untold story of Spotify Wrapped", "https://www.slashgear.com/1731101/spotify-wrapped-history-untold-story-creator-no-credit"],
    ["Merca 2.0 — Why Spotify named its campaign Wrapped", "https://www.merca20.com/?p=12623161"],
  ],
  levels: {
    A2: {
      text: `
<h2>Your music, your story</h2>
<p>Spotify is an app for listening to music and podcasts. Every year, at the beginning of December, Spotify gives each user a special present: a short, colorful story about their year in music. It shows their favorite songs, their favorite artists and how many minutes they listened. It is called Spotify Wrapped.</p>
<p>The idea started in 2015 with the name "Year in Music". About 5 million people looked at it. In 2016, Spotify changed the name to "Wrapped", like a present in gift paper, and made it more personal.</p>
<p>The best part, for Spotify, is what people do next. They love sharing their Wrapped on Instagram, TikTok and WhatsApp. Their friends see it, compare their own music and talk about it. In this way, users do the advertising for Spotify, for free!</p>
<p>Wrapped grew every year. In 2023, more than 220 million people used it. Today, other music apps make similar summaries, but Wrapped is still the most famous.</p>`,
      vocab: [["to listen to", "ouvir"], ["present", "presente"], ["colorful", "colorido"], ["favorite", "favorito"], ["artist", "artista"], ["minute", "minuto"], ["to change", "mudar"], ["gift paper", "papel de presente"], ["personal", "pessoal"], ["to share", "compartilhar"], ["to compare", "comparar"], ["advertising", "propaganda, publicidade"], ["for free", "de graça"], ["similar", "parecido"], ["summary", "resumo"]],
      task: {
        pt: `<p>Escreva de 3 a 5 frases em inglês sobre o texto. Explique o que é o Spotify Wrapped e por que ele é bom para o Spotify. Diga se você já viu ou compartilhou um resumo como esse.</p><p>Use o presente simples: <i>shows, share, compare, see</i>.</p>`,
        en: `<p>Write 3 to 5 sentences in English about the text. Explain what Spotify Wrapped is and why it is good for Spotify. Say if you have ever seen or shared a summary like this.</p><p>Use the present simple: <i>shows, share, compare, see</i>.</p>` },
      ex: [
        [
          ["Spotify Wrapped appears ___.", ["at the beginning of December", "in January", "every week"], "No início de dezembro.", "At the beginning of December."],
          ["Wrapped shows users ___.", ["their favorite songs and artists", "their bank account", "new phones"], "Suas músicas e artistas favoritos.", "Their favorite songs and artists."],
          ["In 2015, the idea was called ___.", ["Year in Music", "Wrapped", "Top Songs"], "Year in Music.", "Year in Music."],
          ["The name \"Wrapped\" comes from ___.", ["a present in gift paper", "a type of music", "a city"], "Um presente embrulhado.", "A present in gift paper."],
          ["Wrapped is good for Spotify because ___.", ["users share it with friends", "it is expensive", "it stops the music"], "Os usuários compartilham.", "Users share it."]
        ],
        [
          ["Something you give someone on a special day is a ___.", ["present", "minute", "summary"], "Present — presente.", "Present."],
          ["A short version of something longer is a ___.", ["summary", "song", "present"], "Summary — resumo.", "Summary."],
          ["To give something to other people to see is to ___.", ["share", "listen", "change"], "Share — compartilhar.", "Share."],
          ["Without paying is for ___.", ["free", "sale", "ever"], "For free — de graça.", "For free."],
          ["Almost the same is ___.", ["similar", "personal", "colorful"], "Similar — parecido.", "Similar."]
        ],
        { lines: [
            "Wrapped shows your [[1]] songs of the year.",
            "It also shows how many [[2]] you listened.",
            "In 2016, Spotify made it more [[3]].",
            "People love [[4]] their Wrapped online.",
            "Their friends [[5]] their own music.",
            "Users do the [[6]] for Spotify."
          ],
          bank: ["favorite", "minutes", "personal", "sharing", "compare", "advertising", "worst", "hiding", "kilometers"],
          answers: { 1: "favorite", 2: "minutes", 3: "personal", 4: "sharing", 5: "compare", 6: "advertising" },
          why: {
            1: ["Favorite songs — músicas favoritas.", "Favorite songs."],
            2: ["Minutes — minutos.", "Minutes."],
            3: ["Personal — pessoal.", "Personal."],
            4: ["Love + -ing — sharing.", "Love + -ing — sharing."],
            5: ["Compare — comparam.", "Compare."],
            6: ["Advertising — propaganda.", "Advertising."]
          } },
        { id: "present-simple-3rd", title: "Present Simple: He, She, It",
          ipt: "Escolha a forma certa do presente simples. Lembre-se: he, she e it levam -s.",
          ien: "Choose the correct present simple form. Remember: he, she and it take -s.",
          lines: [
            "Wrapped [[1]] your favorite artists.",
            "People [[2]] their Wrapped on Instagram.",
            "My sister [[3]] to music every day.",
            "Spotify [[4]] Wrapped every December.",
            "Many apps [[5]] similar summaries now."
          ],
          opts: { 1: ["shows", "show", "showing"], 2: ["share", "shares", "sharing"], 3: ["listens", "listen", "listening"], 4: ["releases", "release", "releasing"], 5: ["make", "makes", "making"] },
          answers: { 1: "shows", 2: "share", 3: "listens", 4: "releases", 5: "make" },
          why: {
            1: ["It — shows.", "It — shows."],
            2: ["They — share.", "They — share."],
            3: ["She — listens.", "She — listens."],
            4: ["It — releases.", "It — releases."],
            5: ["They — make.", "They — make."]
          } }
      ]
    },
    B1: {
      text: `
<h2>How Spotify turned data into a party</h2>
<p>Most companies collect data about their customers and keep it hidden. Spotify decided to give it back to them — beautifully designed. Every year, in late November or early December, the music streaming service releases Wrapped, a personalized summary of each user's year: top songs, top artists, favorite genres and total minutes of listening, presented in a series of colorful, phone-sized screens.</p>
<p>The idea began in 2015 as "Year in Music", which attracted about 5 million users. In 2016, Spotify renamed it "Wrapped" to make it different from other companies' year-end reviews, and added a personal "Your Top Songs" playlist. Over the following years, it became more interactive and was designed especially for sharing on social media, with formats similar to Instagram stories.</p>
<p>That focus on sharing is the key to its success. When people post their Wrapped, they are not only talking about themselves; they are also showing the Spotify brand to all their friends. Each post works like a free advertisement, and because it comes from a real person, it feels more trustworthy than a normal ad. The campaign also creates "fear of missing out": people who use other services cannot join the conversation, and some of them decide to switch to Spotify.</p>
<p>The numbers have grown every year. According to Spotify, a record 227 million monthly active users engaged with Wrapped in 2023. Artists also receive their own Wrapped, which they share with their fans. Competitors have noticed: Apple Music, YouTube Music and others now offer their own year-end summaries. However, Wrapped remains the most recognized, partly because Spotify was first and partly because it has turned the end of the year into a cultural event that people wait for.</p>`,
      vocab: [["to collect", "coletar"], ["hidden", "escondido"], ["to release", "lançar, divulgar"], ["personalized", "personalizado"], ["genre", "gênero (musical)"], ["year-end review", "retrospectiva de fim de ano"], ["playlist", "playlist"], ["interactive", "interativo"], ["brand", "marca"], ["advertisement", "anúncio"], ["trustworthy", "confiável"], ["fear of missing out", "medo de ficar de fora"], ["to switch to", "mudar para"], ["monthly active user", "usuário ativo mensal"], ["to engage with", "interagir com"], ["competitor", "concorrente"], ["to notice", "perceber"], ["recognized", "reconhecido"], ["cultural event", "evento cultural"]],
      task: {
        pt: `<p>Escreva um parágrafo de 80 a 120 palavras em inglês. Explique, com as suas palavras, por que o Spotify Wrapped é uma boa estratégia de marketing. Termine com a sua opinião: você se sente confortável quando uma empresa usa os seus dados dessa forma? Por quê?</p><p>Dica: use conectores como <i>because, also, however, as a result</i>.</p>`,
        en: `<p>Write a paragraph of 80 to 120 words in English. Explain, in your own words, why Spotify Wrapped is a good marketing strategy. End with your opinion: do you feel comfortable when a company uses your data in this way? Why?</p><p>Tip: use linking words such as <i>because, also, however, as a result</i>.</p>` },
      ex: [
        [
          ["Unlike most companies, Spotify ___.", ["gives users their data back", "hides all its data", "sells music CDs"], "Devolve os dados aos usuários.", "It gives users their data back."],
          ["Spotify renamed the campaign in 2016 to ___.", ["make it different from other year-end reviews", "save money", "attract artists only"], "Diferenciá-la de outras retrospectivas.", "Make it different from other reviews."],
          ["Posts from real users work well because they ___.", ["feel more trustworthy than ads", "are very long", "are paid"], "Parecem mais confiáveis que anúncios.", "They feel more trustworthy than ads."],
          ["\"Fear of missing out\" can make some people ___.", ["switch to Spotify", "stop listening to music", "delete social media"], "Mudar para o Spotify.", "Switch to Spotify."],
          ["Competitors reacted by ___.", ["creating their own summaries", "suing Spotify", "ignoring Wrapped"], "Criando seus próprios resumos.", "Creating their own summaries."]
        ],
        { title: "Marketing Vocabulary in Context",
          lines: [
            "Most companies [[1]] data about their customers.",
            "Wrapped is a [[2]] summary of each user's year.",
            "Each post works like a free [[3]].",
            "Posts from friends feel more [[4]] than ads.",
            "Some people decide to [[5]] to Spotify.",
            "Apple Music and other [[6]] copied the idea."
          ],
          bank: ["collect", "personalized", "advertisement", "trustworthy", "switch", "competitors", "delete", "boring", "partners"],
          answers: { 1: "collect", 2: "personalized", 3: "advertisement", 4: "trustworthy", 5: "switch", 6: "competitors" },
          why: {
            1: ["Collect — coletar.", "Collect."],
            2: ["Personalized — personalizado.", "Personalized."],
            3: ["Advertisement — anúncio.", "Advertisement."],
            4: ["Trustworthy — confiável.", "Trustworthy."],
            5: ["Switch to — mudar para.", "Switch to."],
            6: ["Competitors — concorrentes.", "Competitors."]
          } },
        { lines: [
            "Wrapped is a highly [[1]] campaign.",
            "Over the years, it became more [[2]].",
            "Users love the [[3]] of their data.",
            "Spotify was the first to do this, which gives it an [[4]].",
            "The campaign's [[5]] grows every year.",
            "Wrapped is now the most [[6]] year-end summary."
          ],
          hint: { 1: "SUCCEED", 2: "INTERACT", 3: "PRESENT", 4: "ADVANTAGEOUS", 5: "POPULAR", 6: "RECOGNIZE" },
          answers: { 1: "successful", 2: "interactive", 3: "presentation", 4: "advantage", 5: "popularity", 6: "recognized" },
          why: {
            1: ["Adjetivo — successful.", "Adjective — successful."],
            2: ["Adjetivo — interactive.", "Adjective — interactive."],
            3: ["Substantivo — presentation.", "Noun — presentation."],
            4: ["Substantivo — advantage.", "Noun — advantage."],
            5: ["Substantivo — popularity.", "Noun — popularity."],
            6: ["Particípio — recognized.", "Past participle — recognized."]
          } },
        [
          ["Designing Wrapped like Instagram stories was probably meant to ___.", ["make sharing easy", "make it private", "save battery"], "Facilitar o compartilhamento.", "Make sharing easy."],
          ["Giving artists their own Wrapped helps Spotify because ___.", ["artists promote it to their fans", "artists pay for it", "it replaces music"], "Artistas divulgam para os fãs.", "Artists promote it to their fans."],
          ["The text suggests that being first gave Spotify ___.", ["a lasting advantage", "legal problems", "fewer users"], "Uma vantagem duradoura.", "A lasting advantage."],
          ["Turning Wrapped into a \"cultural event\" means that people ___.", ["look forward to it every year", "forget it quickly", "pay to see it"], "Esperam por ele todo ano.", "They look forward to it every year."]
        ]
      ]
    },
    B2: {
      text: `
<h2>Data as a gift</h2>
<p>Customer data is usually discussed in terms of risk — breaches, surveillance, regulation. Spotify Wrapped is a reminder that the same data, presented with care, can become something customers actively look forward to. Each year, at the end of November or the beginning of December, the streaming service presents every user with a personalized retrospective: their most-played songs, artists and genres, the number of minutes they listened, and a series of playful labels describing their taste, all delivered in vertical, story-style screens designed to be shared.</p>
<p>The concept evolved gradually. A non-personalized "Year in Music" in 2015 reached around 5 million users. The following year, Spotify rebranded the experience as "Wrapped", partly to distinguish it from the many generic year-in-review features other brands were producing, and introduced individual playlists of each listener's top songs. Subsequent editions made the format more interactive and more explicitly social, and artists began receiving their own versions to share with their audiences.</p>
<p>The commercial logic is elegant. Wrapped converts private behavior into public self-expression: by posting their results, users signal their identity and taste, and in doing so they distribute Spotify's branding across every major social platform at no cost to the company. Because these posts come from friends rather than advertisers, they carry a credibility that conventional campaigns struggle to buy. The annual timing also generates a collective moment — a shared ritual that people discuss, compare and even joke about — and it can make users of competing services feel excluded from the conversation.</p>
<p>The results have kept growing: Spotify reported that a record 227 million monthly active users engaged with Wrapped in 2023. Rival services, including Apple Music and YouTube Music, now produce their own summaries, which suggests that the format itself is easy to imitate. What is harder to copy is the cultural position Wrapped has earned. Some commentators have also observed that the campaign quietly normalizes extensive data collection by making it feel like a gift — a reminder that clever marketing and careful thinking about privacy should go hand in hand.</p>`,
      vocab: [["breach", "vazamento, violação"], ["surveillance", "vigilância"], ["regulation", "regulamentação"], ["retrospective", "retrospectiva"], ["playful", "divertido, lúdico"], ["vertical", "vertical"], ["to evolve", "evoluir"], ["to rebrand", "mudar a marca/nome"], ["generic", "genérico"], ["subsequent", "subsequente"], ["explicitly", "explicitamente"], ["self-expression", "autoexpressão"], ["to signal", "sinalizar"], ["credibility", "credibilidade"], ["collective", "coletivo"], ["excluded", "excluído"], ["rival", "rival, concorrente"], ["to imitate", "imitar"], ["to normalize", "normalizar"], ["to go hand in hand", "andar de mãos dadas"]],
      task: {
        pt: `<p>Escreva de 150 a 200 palavras em inglês, em dois parágrafos.</p><ol><li>Explique, como num estudo de caso, por que o Spotify Wrapped é eficaz como marketing.</li><li>Proponha uma campanha parecida para outro tipo de empresa (um banco, uma academia, uma livraria) e comente os cuidados com privacidade.</li></ol>`,
        en: `<p>Write 150 to 200 words in English, in two paragraphs.</p><ol><li>Explain, as in a case study, why Spotify Wrapped is effective marketing.</li><li>Propose a similar campaign for another type of business (a bank, a gym, a bookshop) and comment on the privacy precautions.</li></ol>` },
      ex: [
        [
          ["The first paragraph contrasts Wrapped with the usual view of data as ___.", ["a risk", "a gift", "a product"], "Um risco.", "A risk."],
          ["Spotify rebranded the campaign partly to ___.", ["distinguish it from generic reviews", "reduce costs", "meet a legal rule"], "Diferenciá-la de retrospectivas genéricas.", "Distinguish it from generic reviews."],
          ["Wrapped converts private behavior into ___.", ["public self-expression", "private data sales", "paid advertising"], "Autoexpressão pública.", "Public self-expression."],
          ["The author suggests the format is ___.", ["easy to imitate, but its cultural position is not", "impossible to copy", "losing popularity"], "Fácil de imitar, mas a posição cultural não.", "Easy to imitate, but not its cultural position."],
          ["Some commentators worry that Wrapped ___.", ["normalizes extensive data collection", "is too expensive", "excludes artists"], "Normaliza a coleta extensa de dados.", "It normalizes extensive data collection."]
        ],
        { lines: [
            "Customer data is usually discussed [[1]] terms of risk.",
            "Users actively look forward [[2]] Wrapped.",
            "The concept evolved [[3]] several years.",
            "Spotify wanted to distinguish it [[4]] generic features.",
            "In [[5]] so, users distribute Spotify's branding.",
            "Posts come from friends rather [[6]] advertisers.",
            "It can make users of other services feel excluded [[7]] the conversation.",
            "Marketing and privacy should go hand [[8]] hand."
          ],
          answers: { 1: "in", 2: "to", 3: "over", 4: "from", 5: "doing", 6: "than", 7: "from", 8: "in" },
          why: {
            1: ["In terms of.", "In terms of."],
            2: ["Look forward to.", "Look forward to."],
            3: ["Over several years.", "Over several years."],
            4: ["Distinguish X from Y.", "Distinguish X from Y."],
            5: ["In doing so — ao fazer isso.", "In doing so."],
            6: ["Rather than.", "Rather than."],
            7: ["Excluded from.", "Excluded from."],
            8: ["Hand in hand.", "Hand in hand."]
          } },
        { lines: [
            "Wrapped presents a [[1]] of each user's year.",
            "The labels describing users' taste are [[2]].",
            "Later editions were more [[3]] social.",
            "Posts from friends carry great [[4]].",
            "Users of rival apps can feel [[5]].",
            "Wrapped makes data collection seem [[6]]."
          ],
          hint: { 1: "RETROSPECT", 2: "PLAY", 3: "EXPLICIT", 4: "CREDIBLE", 5: "EXCLUDE", 6: "HARM" },
          answers: { 1: "retrospective", 2: "playful", 3: "explicitly", 4: "credibility", 5: "excluded", 6: "harmless" },
          why: {
            1: ["Substantivo — retrospective.", "Noun — retrospective."],
            2: ["Adjetivo — playful.", "Adjective — playful."],
            3: ["Advérbio — explicitly.", "Adverb — explicitly."],
            4: ["Substantivo — credibility.", "Noun — credibility."],
            5: ["Particípio — excluded.", "Past participle — excluded."],
            6: ["Harm + -less — harmless.", "Harm + -less — harmless."]
          } },
        { lines: [
            ["People usually talk about customer data as a risk.", "TERMS", "Customer data is usually discussed [[1]] risk."],
            ["Customers are excited about Wrapped before it arrives.", "FORWARD", "Customers actively [[2]] Wrapped."],
            ["Spotify gave the experience a new name: Wrapped.", "REBRANDED", "Spotify [[3]] as Wrapped."],
            ["By doing this, users spread Spotify's branding.", "SO", "In [[4]], users spread Spotify's branding."],
            ["Clever marketing and careful thinking about privacy should come together.", "HAND", "Clever marketing and privacy should [[5]]."]
          ],
          answers: {
            1: ["in terms of"],
            2: ["look forward to"],
            3: ["rebranded the experience", "rebranded it"],
            4: ["doing so"],
            5: ["go hand in hand"]
          },
          why: {
            1: ["In terms of.", "In terms of."],
            2: ["Look forward to.", "Look forward to."],
            3: ["Rebrand X as Y.", "Rebrand X as Y."],
            4: ["In doing so.", "In doing so."],
            5: ["Go hand in hand.", "Go hand in hand."]
          } }
      ]
    },
    C1: {
      text: `
<h2>Spotify Wrapped and the conversion of data into identity</h2>
<p>Much of the contemporary debate about consumer data is framed defensively, around breaches, surveillance and regulatory compliance. Spotify Wrapped approaches the same raw material from the opposite direction. Since its launch under that name in 2016, the annual campaign has transformed the behavioral records a streaming service inevitably accumulates — every song played, skipped or repeated — into a personalized narrative that users not only consume but eagerly broadcast. In doing so, it has become one of the most studied examples of how a company can make its customers the principal medium of its marketing.</p>
<p>The format matured incrementally. Its precursor, "Year in Music" in 2015, offered largely aggregate lists and reached around 5 million users. The 2016 rebranding as "Wrapped" was explicitly intended to differentiate the experience from the proliferating year-end retrospectives of other brands, and it introduced individualized playlists. Later iterations adopted the vertical, sequential grammar of social media stories, added playful descriptive categories and extended the concept to artists, who now receive their own statistics to share with fans. By 2023, Spotify reported that a record 227 million monthly active users had engaged with the campaign.</p>
<p>Its effectiveness rests on a well-understood mechanism executed with unusual discipline. Musical taste functions as a marker of identity, and Wrapped supplies users with a polished, quantified version of that identity at precisely the moment when retrospection is culturally expected. Sharing it is therefore an act of self-presentation, but it is simultaneously an act of distribution: each post carries Spotify's design language into feeds the company could not otherwise reach, endowed with the credibility of personal endorsement. The synchronized timing converts millions of individual disclosures into a collective event, and the conversation it generates imposes a subtle social cost on those who use rival services.</p>
<p>Competitors' imitations confirm that the template is easily reproduced, yet none has achieved comparable cultural salience, which suggests that the first mover's advantage lies in ritual rather than technology. The campaign also raises a question marketers would do well not to evade. By framing extensive behavioral tracking as a gift, Wrapped renders data collection not merely acceptable but desirable. That is a considerable commercial achievement; whether it should also make us more reflective about what we consent to is a question the campaign, understandably, does not ask.</p>`,
      vocab: [["to frame", "enquadrar, apresentar"], ["defensively", "defensivamente"], ["regulatory compliance", "conformidade regulatória"], ["raw material", "matéria-prima"], ["inevitably", "inevitavelmente"], ["to broadcast", "transmitir, divulgar"], ["incrementally", "gradualmente"], ["precursor", "precursor"], ["aggregate", "agregado"], ["to proliferate", "proliferar"], ["iteration", "versão, iteração"], ["marker of identity", "marca de identidade"], ["quantified", "quantificado"], ["self-presentation", "autoapresentação"], ["to endow with", "dotar de"], ["disclosure", "revelação"], ["salience", "proeminência, destaque"], ["first mover", "pioneiro (no mercado)"], ["to evade", "evitar, fugir de"], ["to render", "tornar"]],
      task: {
        pt: `<p>Escreva um ensaio curto, de 250 a 300 palavras, em inglês. Pergunta: campanhas que transformam dados pessoais em entretenimento, como o Spotify Wrapped, são um exemplo de marketing inteligente e inofensivo ou uma forma de tornar a coleta de dados aceitável sem reflexão?</p><p>Apresente os dois lados, use exemplos do texto, considere ao menos um contra-argumento e conclua com uma posição clara. Use registro formal.</p>`,
        en: `<p>Write a short essay of 250 to 300 words in English. Question: are campaigns that turn personal data into entertainment, like Spotify Wrapped, an example of clever and harmless marketing, or a way of making data collection acceptable without reflection?</p><p>Present both sides, use examples from the text, address at least one counterargument and end with a clear position. Use a formal register.</p>` },
      about: "on whether data-based campaigns like Wrapped are harmless",
      ex: [
        [
          ["The author says most debate about consumer data is ___.", ["defensive", "enthusiastic", "nonexistent"], "Defensivo.", "Defensive."],
          ["The 2016 rebranding aimed to ___.", ["differentiate Wrapped from other retrospectives", "reduce data collection", "attract advertisers"], "Diferenciar o Wrapped de outras retrospectivas.", "Differentiate Wrapped from other retrospectives."],
          ["According to the text, musical taste functions as ___.", ["a marker of identity", "a source of revenue", "a legal record"], "Uma marca de identidade.", "A marker of identity."],
          ["Sharing Wrapped is described as both self-presentation and ___.", ["distribution", "payment", "censorship"], "Distribuição.", "Distribution."],
          ["The first mover's advantage lies in ___.", ["ritual rather than technology", "patents", "lower prices"], "Ritual, não tecnologia.", "Ritual rather than technology."],
          ["The final paragraph suggests the campaign makes data collection seem ___.", ["desirable", "dangerous", "illegal"], "Desejável.", "Desirable."]
        ],
        { lines: [
            "The debate is framed defensively, [[1]] breaches and surveillance.",
            "Users not only consume the narrative [[2]] eagerly broadcast it.",
            "The rebranding was intended to differentiate the experience [[3]] other retrospectives.",
            "Wrapped supplies a polished version of identity at precisely the moment [[4]] retrospection is expected.",
            "Each post is endowed [[5]] the credibility of personal endorsement.",
            "It imposes a subtle social cost [[6]] users of rival services.",
            "The advantage lies in ritual rather [[7]] technology.",
            "It is a question marketers would do well not [[8]] evade."
          ],
          answers: { 1: "around", 2: "but", 3: "from", 4: "when", 5: "with", 6: "on", 7: "than", 8: "to" },
          why: {
            1: ["Framed around.", "Framed around."],
            2: ["Not only ... but.", "Not only ... but."],
            3: ["Differentiate from.", "Differentiate from."],
            4: ["The moment when.", "The moment when."],
            5: ["Endowed with.", "Endowed with."],
            6: ["Impose on.", "Impose on."],
            7: ["Rather than.", "Rather than."],
            8: ["Would do well not to.", "Would do well not to."]
          } },
        { lines: [
            "A streaming service [[1]] accumulates behavioral records.",
            "The format matured [[2]].",
            "Year-end retrospectives [[3]] among brands.",
            "Each post is an act of [[4]].",
            "No rival has achieved comparable cultural [[5]].",
            "Wrapped makes data collection seem [[6]]."
          ],
          hint: { 1: "INEVITABLE", 2: "INCREMENT", 3: "PROLIFERATION", 4: "DISTRIBUTE", 5: "SALIENT", 6: "DESIRE" },
          answers: { 1: "inevitably", 2: "incrementally", 3: "proliferated", 4: "distribution", 5: "salience", 6: "desirable" },
          why: {
            1: ["Advérbio — inevitably.", "Adverb — inevitably."],
            2: ["Advérbio — incrementally.", "Adverb — incrementally."],
            3: ["Verbo no passado — proliferated.", "Past verb — proliferated."],
            4: ["Substantivo — distribution.", "Noun — distribution."],
            5: ["Substantivo — salience.", "Noun — salience."],
            6: ["Adjetivo — desirable.", "Adjective — desirable."]
          } },
        { lines: [
            ["Users don't just consume the narrative; they eagerly broadcast it.", "ONLY", "Users [[1]] the narrative but eagerly broadcast it."],
            ["Each post has the credibility of personal endorsement.", "ENDOWED", "Each post [[2]] the credibility of personal endorsement."],
            ["The conversation creates a subtle social cost for users of rivals.", "IMPOSES", "The conversation [[3]] cost on users of rivals."],
            ["Marketers should not avoid this question.", "WELL", "Marketers [[4]] to evade this question."],
            ["Wrapped makes data collection seem not just acceptable but desirable.", "MERELY", "Wrapped renders data collection [[5]] but desirable."]
          ],
          answers: {
            1: ["not only consume"],
            2: ["is endowed with"],
            3: ["imposes a subtle social", "imposes a social"],
            4: ["would do well not"],
            5: ["not merely acceptable"]
          },
          why: {
            1: ["Not only ... but.", "Not only ... but."],
            2: ["Be endowed with.", "Be endowed with."],
            3: ["Impose X on Y.", "Impose X on Y."],
            4: ["Would do well (not) to.", "Would do well (not) to."],
            5: ["Not merely X but Y.", "Not merely X but Y."]
          } }
      ]
    }
  }
};
