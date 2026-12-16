export default {
  set: "who-activity", area: "saude", icon: "🏃", order: 991, year: 2020,
  title: "Every Move Counts",
  sub: { pt: "As diretrizes da OMS sobre atividade física e comportamento sedentário (2020)", en: "The WHO guidelines on physical activity and sedentary behaviour (2020)" },
  sum: { pt: "Em novembro de 2020, em plena pandemia, a Organização Mundial da Saúde publicou novas diretrizes sobre atividade física. A mensagem principal era \"cada movimento conta\": subir escadas, limpar a casa ou caminhar até o mercado também ajudam. A OMS recomendou de 150 a 300 minutos de atividade moderada por semana para adultos e, pela primeira vez, falou diretamente do tempo que passamos sentados. O texto explica as recomendações e por que elas mudaram.", en: "In November 2020, in the middle of the pandemic, the World Health Organization published new guidelines on physical activity. The main message was \"every move counts\": climbing stairs, cleaning the house or walking to the shop also help. The WHO recommended 150 to 300 minutes of moderate activity a week for adults and, for the first time, spoke directly about the time we spend sitting. The text explains the recommendations and why they changed." },
  tags: ["health", "saúde", "physical activity", "atividade física", "exercise", "exercício", "WHO", "OMS", "sedentary behaviour", "sedentarismo", "guidelines", "diretrizes", "public health", "saúde pública", "wellbeing"],
  pro: "health professional",
  about: "about the WHO physical activity guidelines",
  vocabCheck: "Check my health and exercise vocabulary: tell me if any term would sound wrong or unusual to an English-speaking health professional, and suggest the standard term.",
  styleCheck: "Comment on register and style: point out phrases that sound unnatural, too informal or translated from Portuguese, and suggest how a health publication would phrase them.",
  sources: [
    ["World Health Organization — Every move counts towards better health (2020)", "https://www.who.int/news/item/25-11-2020-every-move-counts-towards-better-health-says-who"],
    ["Bull et al. — World Health Organization 2020 guidelines on physical activity and sedentary behaviour, British Journal of Sports Medicine (2020)", "https://pmc.ncbi.nlm.nih.gov/articles/7719906/"],
    ["University of Sydney — New global guidelines on physical activity and sedentary behaviour (2020)", "https://www.sydney.edu.au/news-opinion/news/2020/11/26/new-global-guidelines-on-physical-activity-and-sedentary-behavio.html"],
  ],
  levels: {
    A2: {
      text: `
<h2>Move more, sit less</h2>
<p>The World Health Organization (WHO) gives advice to all the countries of the world about health. In November 2020, during the COVID-19 pandemic, it published new advice about physical activity. Many people were at home, and many were moving less than before.</p>
<p>The WHO said that adults should do 150 to 300 minutes of moderate activity every week. Moderate activity is when your heart beats faster and you breathe faster, but you can still talk — for example, walking quickly or cycling. You can also do less time of more intense activity, like running. Adults should also make their muscles stronger two or more days a week.</p>
<p>The most important message was "every move counts". Walking to the bus, climbing the stairs, dancing, gardening and cleaning the house are all good. Even ten minutes is better than nothing. For the first time, the WHO also said: sit less! Too much time on a chair or a sofa is bad for our health.</p>
<p>According to the WHO, one in four adults in the world does not move enough. If people were more active, up to five million deaths a year could be avoided.</p>`,
      vocab: [["advice", "conselho, orientação"], ["physical activity", "atividade física"], ["to move", "mexer-se"], ["moderate", "moderado"], ["heart", "coração"], ["to beat", "bater"], ["to breathe", "respirar"], ["cycling", "ciclismo, andar de bicicleta"], ["intense", "intenso"], ["muscle", "músculo"], ["stairs", "escadas"], ["gardening", "jardinagem"], ["to sit", "sentar"], ["sofa", "sofá"], ["death", "morte"], ["to avoid", "evitar"]],
      task: {
        pt: `<p>Escreva de 3 a 5 frases em inglês sobre o texto. Explique a recomendação da OMS e diga que atividades físicas você faz na sua semana, inclusive as do dia a dia.</p><p>Use advérbios de frequência: <i>I usually..., I sometimes..., I never...</i></p>`,
        en: `<p>Write 3 to 5 sentences in English about the text. Explain the WHO's recommendation and say what physical activities you do during your week, including everyday ones.</p><p>Use adverbs of frequency: <i>I usually..., I sometimes..., I never...</i></p>` },
      ex: [
        [
          ["The WHO published the new advice in ___.", ["November 2020", "November 2010", "January 2025"], "Novembro de 2020.", "November 2020."],
          ["Adults should do ___ of moderate activity a week.", ["150 to 300 minutes", "15 to 30 minutes", "1,500 minutes"], "150 a 300 minutos.", "150 to 300 minutes."],
          ["During moderate activity, you ___.", ["breathe faster but can still talk", "cannot talk at all", "sit still"], "Respira mais rápido, mas ainda consegue falar.", "Breathe faster but can still talk."],
          ["\"Every move counts\" means that ___.", ["everyday activities also help", "only sports count", "you must go to a gym"], "Atividades do dia a dia também ajudam.", "Everyday activities also help."],
          ["According to the WHO, ___ adults does not move enough.", ["one in four", "one in ten", "every"], "Um em cada quatro.", "One in four."]
        ],
        [
          ["Steps that go up in a building are ___.", ["stairs", "muscles", "sofas"], "Stairs — escadas.", "Stairs."],
          ["To take air into your body is to ___.", ["breathe", "beat", "sit"], "Breathe — respirar.", "Breathe."],
          ["Riding a bicycle is ___.", ["cycling", "gardening", "dancing"], "Cycling — andar de bicicleta.", "Cycling."],
          ["Not too much and not too little is ___.", ["moderate", "intense", "lazy"], "Moderate — moderado.", "Moderate."],
          ["To stop something from happening is to ___ it.", ["avoid", "count", "move"], "Avoid — evitar.", "Avoid."]
        ],
        { lines: [
            "During the pandemic, many people were [[1]] less.",
            "Adults should do 150 to 300 minutes of [[2]] activity.",
            "During this activity, your heart [[3]] faster.",
            "Adults should make their [[4]] stronger.",
            "Climbing the [[5]] is good exercise.",
            "The WHO also said: [[6]] less!"
          ],
          bank: ["moving", "moderate", "beats", "muscles", "stairs", "sit", "sleeping", "slow", "eat"],
          answers: { 1: "moving", 2: "moderate", 3: "beats", 4: "muscles", 5: "stairs", 6: "sit" },
          why: {
            1: ["Were moving — estavam se mexendo.", "Were moving."],
            2: ["Moderate — moderada.", "Moderate."],
            3: ["Beats — bate.", "Beats."],
            4: ["Muscles — músculos.", "Muscles."],
            5: ["Stairs — escadas.", "Stairs."],
            6: ["Sit less — sente-se menos.", "Sit less."]
          } },
        { id: "should-imperative", title: "Should and the Imperative",
          ipt: "Escolha a forma certa para dar conselhos: should + verbo, ou o imperativo (verbo sem sujeito).",
          ien: "Choose the correct form to give advice: should + verb, or the imperative (verb without a subject).",
          lines: [
            "Adults [[1]] do 150 minutes of activity a week.",
            "[[2]] the stairs, not the elevator!",
            "You [[3]] sit for many hours without a break.",
            "[[4]] for ten minutes after lunch.",
            "Children [[5]] be active for an hour every day."
          ],
          opts: { 1: ["should", "should to", "shoulds"], 2: ["Take", "Takes", "You should to take"], 3: ["shouldn't", "should", "don't should"], 4: ["Walk", "Walks", "To walk"], 5: ["should", "should to", "shoulding"] },
          answers: { 1: "should", 2: "Take", 3: "shouldn't", 4: "Walk", 5: "should" },
          why: {
            1: ["Should + verbo.", "Should + verb."],
            2: ["Imperativo — Take.", "Imperative — Take."],
            3: ["Conselho negativo — shouldn't.", "Negative advice — shouldn't."],
            4: ["Imperativo — Walk.", "Imperative — Walk."],
            5: ["Should + verbo.", "Should + verb."]
          } }
      ]
    },
    B1: {
      text: `
<h2>The WHO's new advice on moving</h2>
<p>On November 25, 2020, the World Health Organization released new guidelines on physical activity and sedentary behaviour, replacing recommendations it had published in 2010. The timing was significant: millions of people were spending more time at home because of the COVID-19 pandemic, and many had become less active.</p>
<p>For adults aged 18 to 64, the guidelines recommend at least 150 to 300 minutes of moderate-intensity aerobic activity a week, or 75 to 150 minutes of vigorous activity, or a combination of both. Moderate activity, such as brisk walking or cycling, raises your heart rate and breathing; vigorous activity, such as running or fast swimming, makes it hard to say more than a few words. Adults should also do muscle-strengthening activities on two or more days a week. Children and teenagers are advised to do an average of 60 minutes of activity a day.</p>
<p>The most important change was in the message. Earlier advice suggested that activity counted only in sessions of at least ten minutes. The new guidelines removed that condition and emphasized that "every move counts": climbing stairs, walking to work, playing with children or cleaning the house all contribute. For the first time, the WHO also made specific recommendations about sedentary behaviour, advising people to limit the time they spend sitting and to replace it with activity of any intensity. The guidelines also included specific advice for pregnant women and for people living with chronic conditions or disabilities.</p>
<p>The reasons are serious. According to the WHO, one in four adults and four out of five adolescents do not get enough physical activity, and up to five million deaths a year could be prevented if the world's population were more active. The organization hoped that a more flexible and inclusive message would encourage people who find formal exercise difficult or intimidating to start with small, achievable changes in their daily lives.</p>`,
      vocab: [["to release", "publicar, lançar"], ["sedentary behaviour", "comportamento sedentário"], ["to replace", "substituir"], ["timing", "momento"], ["aerobic", "aeróbico"], ["vigorous", "vigoroso"], ["combination", "combinação"], ["brisk walking", "caminhada acelerada"], ["heart rate", "frequência cardíaca"], ["muscle-strengthening", "fortalecimento muscular"], ["to advise", "aconselhar"], ["session", "sessão"], ["condition", "condição"], ["to contribute", "contribuir"], ["chronic condition", "doença crônica"], ["disability", "deficiência"], ["adolescent", "adolescente"], ["flexible", "flexível"], ["inclusive", "inclusivo"], ["achievable", "alcançável"]],
      task: {
        pt: `<p>Escreva um parágrafo de 80 a 120 palavras em inglês. Explique, com as suas palavras, o que mudou nas diretrizes da OMS em 2020. Termine com a sua opinião: a mensagem "cada movimento conta" é eficaz para convencer pessoas sedentárias? Por quê?</p><p>Dica: use conectores como <i>for example, also, however, as a result</i>.</p>`,
        en: `<p>Write a paragraph of 80 to 120 words in English. Explain, in your own words, what changed in the WHO guidelines in 2020. End with your opinion: is the message "every move counts" effective for convincing sedentary people? Why?</p><p>Tip: use linking words such as <i>for example, also, however, as a result</i>.</p>` },
      ex: [
        [
          ["The 2020 guidelines replaced recommendations from ___.", ["2010", "2000", "2019"], "2010.", "2010."],
          ["Vigorous activity makes it hard to ___.", ["say more than a few words", "walk", "sleep"], "Dizer mais do que algumas palavras.", "Say more than a few words."],
          ["Children and teenagers should do about ___ of activity a day.", ["60 minutes", "10 minutes", "3 hours"], "60 minutos.", "60 minutes."],
          ["The new guidelines removed the idea that activity counts only ___.", ["in sessions of at least ten minutes", "in gyms", "outdoors"], "Em sessões de pelo menos dez minutos.", "In sessions of at least ten minutes."],
          ["For the first time, the WHO gave specific advice about ___.", ["sitting time", "diet", "sleep"], "O tempo sentado.", "Sitting time."]
        ],
        { title: "Health Vocabulary in Context",
          lines: [
            "Brisk walking is a [[1]] activity.",
            "Running is a [[2]] activity.",
            "Adults should do muscle-[[3]] exercises twice a week.",
            "People should limit [[4]] behaviour.",
            "The guidelines include people with [[5]] conditions.",
            "The WHO wanted small, [[6]] changes."
          ],
          bank: ["moderate", "vigorous", "strengthening", "sedentary", "chronic", "achievable", "lazy", "impossible", "weak"],
          answers: { 1: "moderate", 2: "vigorous", 3: "strengthening", 4: "sedentary", 5: "chronic", 6: "achievable" },
          why: {
            1: ["Moderate — moderada.", "Moderate."],
            2: ["Vigorous — vigorosa.", "Vigorous."],
            3: ["Muscle-strengthening — fortalecimento.", "Muscle-strengthening."],
            4: ["Sedentary — sedentário.", "Sedentary."],
            5: ["Chronic — crônica.", "Chronic."],
            6: ["Achievable — alcançável.", "Achievable."]
          } },
        { lines: [
            "The guidelines were a [[1]] for the 2010 version.",
            "The timing of the guidelines was [[2]].",
            "Children should be active [[3]].",
            "The new message is more [[4]].",
            "Small changes are more [[5]] for most people.",
            "Formal exercise can feel [[6]] for beginners."
          ],
          hint: { 1: "REPLACE", 2: "SIGNIFY", 3: "DAY", 4: "INCLUDE", 5: "ACHIEVE", 6: "INTIMIDATE" },
          answers: { 1: "replacement", 2: "significant", 3: "daily", 4: "inclusive", 5: "achievable", 6: "intimidating" },
          why: {
            1: ["Substantivo — replacement.", "Noun — replacement."],
            2: ["Adjetivo — significant.", "Adjective — significant."],
            3: ["Advérbio — daily.", "Adverb — daily."],
            4: ["Adjetivo — inclusive.", "Adjective — inclusive."],
            5: ["Adjetivo — achievable.", "Adjective — achievable."],
            6: ["Adjetivo -ing — intimidating.", "-ing adjective — intimidating."]
          } },
        [
          ["Publishing the guidelines during the pandemic was important because ___.", ["many people were less active at home", "gyms were full", "people were exercising more"], "Muitos estavam menos ativos em casa.", "Many people were less active at home."],
          ["Removing the ten-minute rule makes the advice ___.", ["easier to follow", "harder to follow", "less scientific"], "Mais fácil de seguir.", "Easier to follow."],
          ["Including advice on sitting suggests that ___.", ["sitting has its own health risks", "sitting is healthy", "only sport matters"], "Ficar sentado tem riscos próprios.", "Sitting has its own risks."],
          ["The WHO's main hope was to ___.", ["get inactive people to start moving", "close gyms", "create new sports"], "Fazer pessoas inativas começarem a se mexer.", "Get inactive people moving."]
        ]
      ]
    },
    B2: {
      text: `
<h2>From exercise to active living</h2>
<p>When the World Health Organization launched its updated guidelines on physical activity and sedentary behaviour on November 25, 2020, the backdrop could hardly have been more apt. Lockdowns and remote work had confined millions of people to their homes, and daily movement — the walk to the station, the stairs at the office — had quietly disappeared from many lives. The new guidelines, replacing those issued in 2010, sought not only to update the evidence but to change the tone of the conversation.</p>
<p>The headline figures were broadly familiar. Adults are advised to accumulate at least 150 to 300 minutes of moderate-intensity aerobic activity per week, or 75 to 150 minutes of vigorous activity, or an equivalent combination, together with muscle-strengthening activities on two or more days. Children and adolescents should average 60 minutes a day. What changed was the framing. The earlier requirement that activity occur in bouts of at least ten minutes was dropped, reflecting evidence that shorter episodes also confer benefits, and the slogan "every move counts" signalled a shift in emphasis from structured exercise towards active living.</p>
<p>For the first time, the guidelines also addressed sedentary behaviour directly, recommending that people limit time spent sitting and replace it with physical activity of any intensity. The evidence was not yet sufficient to specify a safe threshold of sitting time, but it was strong enough to suggest that higher levels of activity can offset some of the risks associated with long sedentary periods. The guidelines also included, for the first time, specific recommendations for pregnant and postpartum women and for people living with chronic conditions or disabilities.</p>
<p>The stakes are considerable. The WHO estimates that one in four adults and more than three-quarters of adolescents fail to meet recommended levels of activity, and that four to five million deaths a year could be averted if the global population were more active. By lowering the psychological barrier to getting started — presenting household chores, gardening or a short walk as legitimate contributions rather than poor substitutes for the gym — the organization hoped to reach precisely those people for whom formal exercise had always seemed out of reach.</p>`,
      vocab: [["backdrop", "pano de fundo"], ["apt", "apropriado"], ["lockdown", "confinamento"], ["remote work", "trabalho remoto"], ["to confine", "confinar"], ["headline figure", "número principal"], ["to accumulate", "acumular"], ["equivalent", "equivalente"], ["framing", "enquadramento"], ["bout", "sessão, período"], ["to confer", "conferir"], ["to signal", "sinalizar"], ["structured exercise", "exercício estruturado"], ["active living", "vida ativa"], ["to specify", "especificar"], ["to offset", "compensar"], ["postpartum", "pós-parto"], ["stakes", "o que está em jogo"], ["to avert", "evitar"], ["household chores", "tarefas domésticas"], ["out of reach", "fora de alcance"]],
      task: {
        pt: `<p>Escreva de 150 a 200 palavras em inglês, em dois parágrafos.</p><ol><li>Explique, como num informativo para funcionários de uma empresa, as principais recomendações da OMS de 2020.</li><li>Proponha três medidas que a empresa poderia adotar para reduzir o tempo que os funcionários passam sentados.</li></ol>`,
        en: `<p>Write 150 to 200 words in English, in two paragraphs.</p><ol><li>Explain, as in a newsletter for a company's employees, the main WHO recommendations of 2020.</li><li>Propose three measures the company could adopt to reduce the time employees spend sitting.</li></ol>` },
      ex: [
        [
          ["The author says the backdrop to the guidelines was \"apt\" because ___.", ["people were moving less during lockdowns", "gyms had just opened", "the WHO was celebrating"], "As pessoas se mexiam menos nos confinamentos.", "People were moving less during lockdowns."],
          ["The ten-minute rule was dropped because ___.", ["shorter episodes also bring benefits", "people disliked it", "it was too easy"], "Episódios mais curtos também trazem benefícios.", "Shorter episodes also bring benefits."],
          ["The shift in emphasis was from ___.", ["structured exercise to active living", "walking to running", "children to adults"], "Exercício estruturado para vida ativa.", "Structured exercise to active living."],
          ["Regarding sitting time, the evidence ___.", ["could not yet specify a safe threshold", "showed sitting is safe", "set a limit of two hours"], "Ainda não permitia definir um limite seguro.", "Could not yet specify a threshold."],
          ["Presenting chores as legitimate activity aims to ___.", ["lower the barrier to getting started", "replace sport", "sell gym memberships"], "Reduzir a barreira para começar.", "Lower the barrier to starting."]
        ],
        { lines: [
            "The backdrop could hardly have been [[1]] apt.",
            "Lockdowns had confined millions of people [[2]] their homes.",
            "Adults should accumulate at [[3]] 150 minutes a week.",
            "Activity no longer had to occur [[4]] bouts of ten minutes.",
            "Shorter episodes also confer [[5]].",
            "Activity can offset some of the risks associated [[6]] sitting.",
            "Many adolescents fail [[7]] meet recommended levels.",
            "For some, formal exercise had always seemed out [[8]] reach."
          ],
          answers: { 1: "more", 2: "to", 3: "least", 4: "in", 5: "benefits", 6: "with", 7: "to", 8: "of" },
          why: {
            1: ["Could hardly have been more — não poderia ser mais.", "Could hardly have been more."],
            2: ["Confine to.", "Confine to."],
            3: ["At least.", "At least."],
            4: ["In bouts.", "In bouts."],
            5: ["Confer benefits.", "Confer benefits."],
            6: ["Associated with.", "Associated with."],
            7: ["Fail to.", "Fail to."],
            8: ["Out of reach.", "Out of reach."]
          } },
        { lines: [
            "Adults should [[1]] at least 150 minutes a week.",
            "75 minutes of vigorous activity is roughly [[2]] to 150 minutes of moderate activity.",
            "The new [[3]] of the message was more positive.",
            "Too much sitting is a [[4]] lifestyle.",
            "Activity can partly [[5]] the risks of sitting.",
            "Millions of deaths could be [[6]]."
          ],
          hint: { 1: "ACCUMULATION", 2: "EQUAL", 3: "FRAME", 4: "SEDENTARINESS", 5: "SET", 6: "AVERSION" },
          answers: { 1: "accumulate", 2: "equivalent", 3: "framing", 4: "sedentary", 5: "offset", 6: "averted" },
          why: {
            1: ["Verbo — accumulate.", "Verb — accumulate."],
            2: ["Adjetivo — equivalent.", "Adjective — equivalent."],
            3: ["Substantivo — framing.", "Noun — framing."],
            4: ["Adjetivo — sedentary.", "Adjective — sedentary."],
            5: ["Off + set — offset.", "Off + set — offset."],
            6: ["Particípio de avert — averted.", "Past participle of avert — averted."]
          } },
        { lines: [
            ["The backdrop was extremely appropriate.", "HARDLY", "The backdrop could [[1]] more apt."],
            ["Shorter episodes of activity also bring benefits.", "CONFER", "Shorter episodes also [[2]]."],
            ["More activity can compensate for some risks of sitting.", "OFFSET", "More activity can [[3]] the risks of sitting."],
            ["Many adolescents do not reach the recommended levels.", "FAIL", "Many adolescents [[4]] recommended levels."],
            ["For some people, formal exercise had always seemed impossible.", "REACH", "For some people, formal exercise had always seemed [[5]]."]
          ],
          answers: {
            1: ["hardly have been"],
            2: ["confer benefits"],
            3: ["offset some of"],
            4: ["fail to meet", "fail to reach"],
            5: ["out of reach"]
          },
          why: {
            1: ["Could hardly have been.", "Could hardly have been."],
            2: ["Confer benefits.", "Confer benefits."],
            3: ["Offset some of.", "Offset some of."],
            4: ["Fail to + verbo.", "Fail to + verb."],
            5: ["Out of reach.", "Out of reach."]
          } }
      ]
    },
    C1: {
      text: `
<h2>Reframing physical activity: the WHO guidelines of 2020</h2>
<p>Public health recommendations are, among other things, exercises in persuasion, and their framing can matter as much as their content. The World Health Organization's guidelines on physical activity and sedentary behaviour, released on November 25, 2020, illustrate the point. Their quantitative core was largely continuous with the recommendations they replaced from 2010; their rhetoric, however, marked a deliberate departure, one that was all the more pertinent at a moment when pandemic restrictions had sharply curtailed everyday movement across much of the world.</p>
<p>For adults, the guidelines recommend at least 150 to 300 minutes of moderate-intensity aerobic activity weekly, or 75 to 150 minutes of vigorous activity, or an equivalent combination, supplemented by muscle-strengthening activities on two or more days; children and adolescents should average 60 minutes daily. The substantive revision lay elsewhere. The earlier stipulation that activity be accumulated in bouts of at least ten minutes was abandoned in light of evidence that shorter episodes also confer health benefits. Coupled with the slogan "every move counts", this signalled a reorientation from prescribed exercise towards active living, in which incidental movement — stair climbing, active commuting, domestic tasks — is treated as a legitimate contribution rather than a negligible one.</p>
<p>The guidelines also broke new ground in two respects. They addressed sedentary behaviour as a distinct concern, recommending that time spent sitting be limited and replaced with activity of any intensity, while candidly acknowledging that the evidence did not yet permit a quantified safe threshold; and they extended specific recommendations, for the first time, to pregnant and postpartum women and to people living with chronic conditions or disabilities, populations that earlier guidance had largely overlooked.</p>
<p>The rationale for this inclusive reframing is grounded in the scale of the problem. According to the WHO, roughly one in four adults and more than three-quarters of adolescents do not meet recommended levels, at an estimated cost of four to five million preventable deaths annually. Messages built around demanding thresholds risk alienating the very people furthest from them, for whom the gap between current behaviour and the ideal can make any effort seem pointless. By validating modest, incremental change, the 2020 guidelines align communication with the dose–response relationship observed in the research: the largest relative gains accrue to those who move from inactivity to some activity. Whether rhetoric of this kind translates into measurable behavioural change remains, inevitably, an empirical question — but it reflects a more realistic understanding of how health advice is received.</p>`,
      vocab: [["persuasion", "persuasão"], ["quantitative core", "núcleo quantitativo"], ["continuous with", "em continuidade com"], ["rhetoric", "retórica"], ["departure", "mudança, afastamento"], ["pertinent", "pertinente"], ["to curtail", "reduzir, restringir"], ["to supplement", "complementar"], ["substantive", "substancial"], ["stipulation", "exigência, estipulação"], ["in light of", "à luz de"], ["incidental movement", "movimento incidental (do dia a dia)"], ["active commuting", "deslocamento ativo"], ["negligible", "insignificante"], ["to break new ground", "inovar, abrir caminho"], ["candidly", "francamente"], ["to overlook", "negligenciar"], ["preventable", "evitável"], ["to validate", "validar"], ["incremental", "gradual"], ["empirical", "empírico"]],
      task: {
        pt: `<p>Escreva um ensaio curto, de 250 a 300 palavras, em inglês. Pergunta: mensagens de saúde pública devem enfatizar metas exigentes, para mostrar o ideal, ou pequenos passos, para incluir quem está mais longe dele? Use as diretrizes da OMS de 2020 como exemplo.</p><p>Apresente os dois lados, use exemplos do texto, considere ao menos um contra-argumento e conclua com uma posição clara. Use registro formal.</p>`,
        en: `<p>Write a short essay of 250 to 300 words in English. Question: should public health messages emphasize demanding targets, to show the ideal, or small steps, to include those furthest from it? Use the 2020 WHO guidelines as your example.</p><p>Present both sides, use examples from the text, address at least one counterargument and end with a clear position. Use a formal register.</p>` },
      about: "on whether health messages should emphasize demanding targets or small steps",
      ex: [
        [
          ["The author says the 2020 guidelines' quantitative core was ___.", ["largely continuous with 2010", "completely new", "much stricter"], "Em grande parte contínuo com 2010.", "Largely continuous with 2010."],
          ["The substantive revision was ___.", ["dropping the ten-minute bout requirement", "doubling the minutes", "banning sitting"], "Abandonar a exigência de sessões de dez minutos.", "Dropping the ten-minute requirement."],
          ["Incidental movement is now treated as ___.", ["a legitimate contribution", "negligible", "dangerous"], "Uma contribuição legítima.", "A legitimate contribution."],
          ["On sedentary behaviour, the WHO candidly admitted that ___.", ["no safe threshold could yet be quantified", "sitting is harmless", "the evidence was complete"], "Ainda não era possível quantificar um limite seguro.", "No safe threshold could yet be quantified."],
          ["Demanding thresholds risk ___.", ["alienating those furthest from them", "motivating everyone", "reducing deaths"], "Afastar quem está mais longe deles.", "Alienating those furthest from them."],
          ["The author's final point is that the guidelines' effect on behaviour ___.", ["remains an empirical question", "is already proven", "is clearly negative"], "Continua uma questão empírica.", "It remains an empirical question."]
        ],
        { lines: [
            "Their framing can matter as much [[1]] their content.",
            "Their core was largely continuous [[2]] the 2010 recommendations.",
            "Restrictions had sharply curtailed movement [[3]] much of the world.",
            "The stipulation was abandoned in light [[4]] new evidence.",
            "Incidental movement is treated as legitimate rather [[5]] negligible.",
            "The guidelines broke new ground in two [[6]].",
            "The rationale is grounded [[7]] the scale of the problem.",
            "The largest gains accrue [[8]] those who move from inactivity to some activity."
          ],
          answers: { 1: "as", 2: "with", 3: "across", 4: "of", 5: "than", 6: "respects", 7: "in", 8: "to" },
          why: {
            1: ["As much as.", "As much as."],
            2: ["Continuous with.", "Continuous with."],
            3: ["Across much of the world.", "Across much of the world."],
            4: ["In light of.", "In light of."],
            5: ["Rather than.", "Rather than."],
            6: ["In two respects — em dois aspectos.", "In two respects."],
            7: ["Grounded in.", "Grounded in."],
            8: ["Accrue to.", "Accrue to."]
          } },
        { lines: [
            "The message was all the more [[1]] during the pandemic.",
            "Pandemic restrictions [[2]] everyday movement.",
            "Earlier guidance included a ten-minute [[3]].",
            "The WHO [[4]] admitted the limits of the evidence.",
            "Millions of deaths each year are [[5]].",
            "The guidelines value [[6]] change."
          ],
          hint: { 1: "PERTAIN", 2: "CURTAIL", 3: "STIPULATE", 4: "CANDID", 5: "PREVENT", 6: "INCREMENT" },
          answers: { 1: "pertinent", 2: "curtailed", 3: "stipulation", 4: "candidly", 5: "preventable", 6: "incremental" },
          why: {
            1: ["Adjetivo — pertinent.", "Adjective — pertinent."],
            2: ["Verbo no passado — curtailed.", "Past verb — curtailed."],
            3: ["Substantivo — stipulation.", "Noun — stipulation."],
            4: ["Advérbio — candidly.", "Adverb — candidly."],
            5: ["Adjetivo — preventable.", "Adjective — preventable."],
            6: ["Adjetivo — incremental.", "Adjective — incremental."]
          } },
        { lines: [
            ["The way a message is framed can be as important as what it says.", "MUCH", "Framing can matter [[1]] content."],
            ["The rule was dropped because of evidence that short episodes help.", "LIGHT", "The rule was dropped [[2]] evidence that short episodes help."],
            ["The guidelines were innovative in two ways.", "GROUND", "The guidelines [[3]] in two respects."],
            ["Earlier guidance had mostly ignored these populations.", "OVERLOOKED", "These populations [[4]] by earlier guidance."],
            ["People who go from inactivity to some activity gain the most.", "ACCRUE", "The largest gains [[5]] who move from inactivity to some activity."]
          ],
          answers: {
            1: ["as much as"],
            2: ["in light of"],
            3: ["broke new ground"],
            4: ["had largely been overlooked", "had been largely overlooked", "had mostly been overlooked"],
            5: ["accrue to those"]
          },
          why: {
            1: ["As much as.", "As much as."],
            2: ["In light of.", "In light of."],
            3: ["Break new ground.", "Break new ground."],
            4: ["Passiva no past perfect.", "Past perfect passive."],
            5: ["Accrue to.", "Accrue to."]
          } }
      ]
    }
  }
};
