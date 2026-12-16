export default {
  set: "steps-study", area: "saude", icon: "👟", order: 971, year: 2019,
  title: "Do You Really Need 10,000 Steps?",
  sub: { pt: "O estudo de 2019 que questionou a meta dos 10 mil passos", en: "The 2019 study that questioned the 10,000-step goal" },
  sum: { pt: "Quase todo relógio inteligente sugere 10 mil passos por dia. Mas de onde vem esse número? Em 2019, uma pesquisadora de Harvard descobriu que ele nasceu de uma campanha de marketing japonesa dos anos 1960. Seu estudo com quase 17 mil mulheres mostrou benefícios já a partir de cerca de 4.400 passos, com ganhos que se estabilizavam por volta de 7.500. O texto explica o estudo, seus limites e o que ele significa para quem quer se mexer mais.", en: "Almost every smartwatch suggests 10,000 steps a day. But where does that number come from? In 2019, a Harvard researcher found that it was born in a Japanese marketing campaign in the 1960s. Her study of almost 17,000 women showed benefits from about 4,400 steps, with gains levelling off at around 7,500. The text explains the study, its limits and what it means for anyone who wants to move more." },
  tags: ["health", "saúde", "walking", "caminhada", "steps", "passos", "physical activity", "atividade física", "research", "pesquisa", "wearables", "fitness", "exercise", "exercício", "public health"],
  pro: "health professional",
  about: "about the 10,000-steps study",
  vocabCheck: "Check my health and fitness vocabulary: tell me if any term would sound wrong or unusual to an English-speaking health professional, and suggest the standard term.",
  styleCheck: "Comment on register and style: point out phrases that sound unnatural, too informal or translated from Portuguese, and suggest how a health publication would phrase them.",
  sources: [
    ["JAMA Internal Medicine — Lee et al., Association of step volume and intensity with all-cause mortality in older women (2019)", "https://jamanetwork.com/journals/jamainternalmedicine/article-abstract/2734709"],
    ["Harvard Gazette — For older women, just 7,500 steps a day lowers mortality (2019)", "https://news.harvard.edu/gazette/story/2019/06/for-older-women-just-7500-steps-a-day-lowers-mortality"],
    ["Harvard Health Blog — 10,000 steps a day, or fewer? (2019)", "https://www.health.harvard.edu/blog/10000-steps-a-day-or-fewer-2019071117305"],
    ["NPR — 10,000 steps a day? How many you really need to boost longevity (2019)", "https://www.npr.org/sections/health-shots/2019/05/29/727943418/do-you-really-need-10-000-steps-per-day"],
  ],
  levels: {
    A2: {
      text: `
<h2>The magic number</h2>
<p>Many phones and smartwatches count your steps, and many of them say your goal is 10,000 steps a day. But who decided that number? I-Min Lee, a researcher at Harvard, wanted to know. She found that the number came from Japan in 1965. A company made a step counter called "manpo-kei", which means "10,000-steps meter". It was a good name for selling a product, but it was not based on science.</p>
<p>So Dr. Lee did a study. Almost 17,000 women, with an average age of 72, wore a small device for one week. It counted all their steps. Then the researchers followed the women for about four years.</p>
<p>The results, published in 2019, were good news. Women who walked about 4,400 steps a day lived longer than women who walked about 2,700 steps. More steps were better — but only up to about 7,500. After that, more steps did not seem to help these women live longer.</p>
<p>The message is simple: you don't need a magic number. Every extra walk helps. And if you like walking 10,000 steps, that's great too!</p>`,
      vocab: [["to count", "contar"], ["step", "passo"], ["smartwatch", "relógio inteligente"], ["goal", "meta"], ["researcher", "pesquisador"], ["step counter", "contador de passos"], ["to be based on", "ser baseado em"], ["science", "ciência"], ["study", "estudo"], ["average age", "idade média"], ["to wear", "usar (no corpo)"], ["device", "aparelho"], ["to follow", "acompanhar"], ["to live longer", "viver mais"], ["extra", "a mais"], ["to help", "ajudar"]],
      task: {
        pt: `<p>Escreva de 3 a 5 frases em inglês sobre o texto. Explique de onde veio o número 10 mil e o que o estudo descobriu. Diga quantos passos você costuma dar por dia (mais ou menos).</p><p>Use: <i>I usually walk..., I think...</i></p>`,
        en: `<p>Write 3 to 5 sentences in English about the text. Explain where the number 10,000 came from and what the study found. Say how many steps you usually walk a day (more or less).</p><p>Use: <i>I usually walk..., I think...</i></p>` },
      ex: [
        [
          ["The number 10,000 came from ___.", ["a Japanese step counter in 1965", "a Harvard study", "the World Health Organization"], "Um contador de passos japonês de 1965.", "A Japanese step counter in 1965."],
          ["\"Manpo-kei\" means ___.", ["10,000-steps meter", "healthy walking", "long life"], "Medidor de 10 mil passos.", "10,000-steps meter."],
          ["The women in the study were ___.", ["about 72 years old on average", "about 27 years old", "all athletes"], "Cerca de 72 anos em média.", "About 72 on average."],
          ["Women who walked about 4,400 steps ___.", ["lived longer than those who walked 2,700", "had no benefit", "walked too much"], "Viveram mais do que as que andavam 2.700.", "Lived longer than those who walked 2,700."],
          ["After about 7,500 steps, ___.", ["more steps did not seem to help these women live longer", "the benefits doubled", "walking became dangerous"], "Mais passos não pareciam ajudar a viver mais.", "More steps did not seem to help."]
        ],
        [
          ["A small machine you can carry is a ___.", ["device", "goal", "study"], "Device — aparelho.", "Device."],
          ["Something you want to reach is a ___.", ["goal", "step", "science"], "Goal — meta.", "Goal."],
          ["To put clothes or a watch on your body is to ___.", ["wear", "count", "follow"], "Wear — usar.", "Wear."],
          ["A person who does research is a ___.", ["researcher", "seller", "walker"], "Researcher — pesquisador.", "Researcher."],
          ["More than usual is ___.", ["extra", "average", "simple"], "Extra — a mais.", "Extra."]
        ],
        { lines: [
            "Many smartwatches [[1]] your steps.",
            "The number 10,000 was not based on [[2]].",
            "The women wore a small [[3]] for a week.",
            "The researchers [[4]] the women for four years.",
            "Women who walked more lived [[5]].",
            "Every [[6]] walk helps."
          ],
          bank: ["count", "science", "device", "followed", "longer", "extra", "music", "shorter", "forgot"],
          answers: { 1: "count", 2: "science", 3: "device", 4: "followed", 5: "longer", 6: "extra" },
          why: {
            1: ["Count — contar.", "Count."],
            2: ["Science — ciência.", "Science."],
            3: ["Device — aparelho.", "Device."],
            4: ["Followed — acompanharam.", "Followed."],
            5: ["Live longer — viver mais.", "Live longer."],
            6: ["Extra — a mais.", "Extra."]
          } },
        { id: "comparatives-adverbs", title: "More, Fewer, Less",
          ipt: "Escolha a forma certa: more (mais), fewer (menos, com contáveis) ou less (menos, com incontáveis).",
          ien: "Choose the correct form: more, fewer (with countable nouns) or less (with uncountable nouns).",
          lines: [
            "Women who walked [[1]] steps lived longer.",
            "You can walk [[2]] than 10,000 steps and still be healthy.",
            "Sitting all day means [[3]] movement.",
            "Older people often take [[4]] steps than young people.",
            "I want to spend [[5]] time on the sofa."
          ],
          opts: { 1: ["more", "much", "less"], 2: ["fewer", "less", "little"], 3: ["less", "fewer", "few"], 4: ["fewer", "less", "little"], 5: ["less", "fewer", "few"] },
          answers: { 1: "more", 2: "fewer", 3: "less", 4: "fewer", 5: "less" },
          why: {
            1: ["Mais passos — more.", "More steps — more."],
            2: ["Steps (contável) — fewer.", "Steps (countable) — fewer."],
            3: ["Movement (incontável) — less.", "Movement (uncountable) — less."],
            4: ["Steps (contável) — fewer.", "Steps (countable) — fewer."],
            5: ["Time (incontável) — less.", "Time (uncountable) — less."]
          } }
      ]
    },
    B1: {
      text: `
<h2>Where did 10,000 steps come from?</h2>
<p>If you wear a fitness tracker, there is a good chance its daily goal is 10,000 steps. The number is so familiar that many people assume it comes from medical research. It doesn't. When I-Min Lee, an epidemiologist at Brigham and Women's Hospital and Harvard Medical School, looked for its origin, she traced it back to 1965, when a Japanese company sold a pedometer called "manpo-kei", or "10,000-steps meter". In her words, the name was a marketing tool, not a scientific recommendation.</p>
<p>Lee and her colleagues decided to test the idea. They studied 16,741 women with an average age of 72 who wore a research-grade device on the hip for seven days. The device measured not only how many steps they took but also how fast they walked. The researchers then followed the women for an average of 4.3 years, during which 504 of them died.</p>
<p>The results, published in JAMA Internal Medicine in 2019, were encouraging. Women who averaged about 4,400 steps a day had a significantly lower death rate than the least active women, who took about 2,700. The risk continued to fall as the number of steps increased, but it levelled off at around 7,500 steps a day. Interestingly, walking speed did not seem to matter once the total number of steps was taken into account.</p>
<p>The study had limits. It included only older women, most of them white, and it showed an association, not proof that walking caused the longer lives. Healthier people may simply walk more. Still, the message was useful, especially for people who find 10,000 steps discouraging: even a modest increase in daily movement is linked to real benefits. As Lee said, if walking 10,000 steps makes you feel good, go for it — but you don't need to reach it to gain something.</p>`,
      vocab: [["fitness tracker", "monitor de atividade física"], ["familiar", "conhecido"], ["to assume", "supor"], ["epidemiologist", "epidemiologista"], ["to trace back to", "remontar a"], ["pedometer", "pedômetro"], ["recommendation", "recomendação"], ["research-grade", "de nível científico"], ["hip", "quadril"], ["death rate", "taxa de mortalidade"], ["to average", "ter média de"], ["significantly", "significativamente"], ["to level off", "estabilizar-se"], ["to take into account", "levar em conta"], ["association", "associação, correlação"], ["proof", "prova"], ["to cause", "causar"], ["discouraging", "desanimador"], ["modest", "modesto"], ["benefit", "benefício"]],
      task: {
        pt: `<p>Escreva um parágrafo de 80 a 120 palavras em inglês. Explique, com as suas palavras, o que o estudo descobriu e quais são os seus limites. Termine com a sua opinião: metas numéricas, como 10 mil passos, ajudam ou atrapalham as pessoas a se exercitar?</p><p>Dica: use conectores como <i>however, although, for example, as a result</i>.</p>`,
        en: `<p>Write a paragraph of 80 to 120 words in English. Explain, in your own words, what the study found and what its limits are. End with your opinion: do number goals, like 10,000 steps, help or hinder people who want to exercise?</p><p>Tip: use linking words such as <i>however, although, for example, as a result</i>.</p>` },
      ex: [
        [
          ["The 10,000-step goal originally came from ___.", ["a marketing name for a pedometer", "a medical study", "a government guideline"], "Um nome de marketing de um pedômetro.", "A marketing name for a pedometer."],
          ["The device in the study measured ___.", ["steps and walking speed", "heart rate only", "sleep"], "Passos e velocidade.", "Steps and walking speed."],
          ["The death rate stopped falling at around ___ steps.", ["7,500", "4,400", "10,000"], "Cerca de 7.500.", "Around 7,500."],
          ["Walking speed ___.", ["did not seem to matter once steps were counted", "was the most important factor", "was not measured"], "Não parecia importar depois de contar os passos.", "Did not seem to matter."],
          ["One limit of the study is that it ___.", ["showed an association, not proof of cause", "included only young men", "lasted one day"], "Mostrou uma associação, não prova de causa.", "Showed an association, not proof."]
        ],
        { title: "Health Vocabulary in Context",
          lines: [
            "Many people wear a fitness [[1]].",
            "Lee [[2]] the number back to 1965.",
            "The women wore the device on the [[3]].",
            "The risk [[4]] off at around 7,500 steps.",
            "The study showed an [[5]], not proof.",
            "Even a [[6]] increase in movement helps."
          ],
          bank: ["tracker", "traced", "hip", "levelled", "association", "modest", "wrist", "proof", "huge"],
          answers: { 1: "tracker", 2: "traced", 3: "hip", 4: "levelled", 5: "association", 6: "modest" },
          why: {
            1: ["Fitness tracker — monitor de atividade.", "Fitness tracker."],
            2: ["Trace back to — remontar a.", "Trace back to."],
            3: ["Hip — quadril.", "Hip."],
            4: ["Level off — estabilizar-se.", "Level off."],
            5: ["Association — associação.", "Association."],
            6: ["Modest — modesto.", "Modest."]
          } },
        { lines: [
            "The 10,000 goal was not a [[1]] recommendation.",
            "The women had a [[2]] lower death rate.",
            "The results were [[3]] for older people.",
            "The study found a link, but not [[4]].",
            "Some people find big goals [[5]].",
            "Small changes can bring real [[6]]."
          ],
          hint: { 1: "SCIENCE", 2: "SIGNIFICANT", 3: "ENCOURAGE", 4: "CAUSE", 5: "COURAGE", 6: "BENEFIT" },
          answers: { 1: "scientific", 2: "significantly", 3: "encouraging", 4: "causation", 5: "discouraging", 6: "benefits" },
          why: {
            1: ["Adjetivo — scientific.", "Adjective — scientific."],
            2: ["Advérbio — significantly.", "Adverb — significantly."],
            3: ["Adjetivo -ing — encouraging.", "-ing adjective — encouraging."],
            4: ["Substantivo — causation.", "Noun — causation."],
            5: ["Dis- + couraging — discouraging.", "Dis- + couraging."],
            6: ["Plural — benefits.", "Plural — benefits."]
          } },
        [
          ["Lee's discovery about the origin of 10,000 suggests that ___.", ["popular health goals are not always scientific", "Japanese science is wrong", "pedometers are useless"], "Metas populares nem sempre são científicas.", "Popular health goals are not always scientific."],
          ["\"Healthier people may simply walk more\" explains why ___.", ["the study cannot prove cause", "walking is dangerous", "the study was perfect"], "O estudo não pode provar causa.", "The study cannot prove cause."],
          ["Because the study included only older women, its results ___.", ["may not apply to everyone", "apply to all ages", "are useless"], "Podem não valer para todos.", "May not apply to everyone."],
          ["The main message for most people is that ___.", ["any extra movement is worth it", "10,000 steps is the minimum", "walking fast is essential"], "Qualquer movimento extra vale a pena.", "Any extra movement is worth it."]
        ]
      ]
    },
    B2: {
      text: `
<h2>Questioning a magic number</h2>
<p>Few health targets are as widely recognized as 10,000 steps a day. It is the default goal on countless wearables, the basis of office challenges and, for many people, a daily source of guilt. When I-Min Lee, an epidemiologist at Brigham and Women's Hospital and Harvard Medical School, set out to find the evidence behind it, she discovered there was none to speak of. The figure dates back to 1965, when a Japanese firm marketed a pedometer named "manpo-kei" — literally "10,000-steps meter". The number was catchy; it was never derived from data.</p>
<p>To provide some, Lee's team analysed 16,741 women with an average age of 72 who wore research-grade accelerometers on the hip during waking hours for a week. Unlike earlier studies, which relied on people remembering how active they had been, this approach measured both the volume and the intensity of stepping objectively. The women were then followed for a mean of 4.3 years.</p>
<p>The findings, published in JAMA Internal Medicine in 2019, challenged the conventional target. Women averaging around 4,400 steps a day had a markedly lower mortality rate than the least active group, who managed about 2,700. Mortality continued to decline with more steps but plateaued at roughly 7,500 — well short of 10,000. Stepping intensity, meanwhile, showed no clear additional benefit once total volume was accounted for.</p>
<p>The authors were careful about what their results could and could not show. The sample consisted of older, mostly white women, so the threshold might differ for younger people or men, and the observational design cannot rule out reverse causation: people in poorer health naturally walk less. Later research in more diverse populations has broadly supported the idea that benefits begin well below 10,000 steps. For public health, the significance lies in the message. A goal that feels unattainable can discourage the least active, who stand to gain the most; showing that modest increases matter may do more to get people moving than any round number.</p>`,
      vocab: [["target", "meta"], ["default", "padrão"], ["countless", "inúmeros"], ["guilt", "culpa"], ["none to speak of", "praticamente nenhuma"], ["catchy", "fácil de lembrar"], ["to derive from", "derivar de"], ["accelerometer", "acelerômetro"], ["waking hours", "horas em que se está acordado"], ["to rely on", "depender de"], ["volume", "volume, quantidade"], ["intensity", "intensidade"], ["mean", "média"], ["markedly", "acentuadamente"], ["mortality rate", "taxa de mortalidade"], ["to plateau", "estabilizar"], ["well short of", "bem abaixo de"], ["threshold", "limiar"], ["observational", "observacional"], ["reverse causation", "causalidade reversa"], ["unattainable", "inatingível"]],
      task: {
        pt: `<p>Escreva de 150 a 200 palavras em inglês, em dois parágrafos.</p><ol><li>Resuma, como num artigo de divulgação científica, o que o estudo de 2019 descobriu e quais são os seus limites.</li><li>Sugira como uma campanha de saúde pública poderia usar esses resultados para incentivar pessoas sedentárias.</li></ol>`,
        en: `<p>Write 150 to 200 words in English, in two paragraphs.</p><ol><li>Summarize, as in a popular science article, what the 2019 study found and what its limits are.</li><li>Suggest how a public health campaign could use these results to encourage sedentary people.</li></ol>` },
      ex: [
        [
          ["The author says the 10,000 target is for many people a source of ___.", ["guilt", "income", "confusion about food"], "Culpa.", "Guilt."],
          ["Unlike earlier studies, Lee's study ___.", ["measured activity objectively", "relied on memory", "studied only men"], "Mediu a atividade de forma objetiva.", "Measured activity objectively."],
          ["Mortality plateaued at roughly ___ steps.", ["7,500", "10,000", "2,700"], "Cerca de 7.500.", "Roughly 7,500."],
          ["\"Reverse causation\" here means that ___.", ["poor health may cause people to walk less", "walking causes illness", "steps reverse ageing"], "Problemas de saúde podem fazer as pessoas andarem menos.", "Poor health may cause less walking."],
          ["The author suggests an unattainable goal may ___.", ["discourage the least active", "motivate everyone", "have no effect"], "Desanimar os menos ativos.", "Discourage the least active."]
        ],
        { lines: [
            "Few targets are as widely recognized [[1]] 10,000 steps.",
            "She discovered there was no evidence to speak [[2]].",
            "The figure dates back [[3]] 1965.",
            "Earlier studies relied [[4]] people's memories.",
            "Mortality plateaued well short [[5]] 10,000 steps.",
            "Intensity showed no benefit once volume was accounted [[6]].",
            "The design cannot rule [[7]] reverse causation.",
            "The least active stand [[8]] gain the most."
          ],
          answers: { 1: "as", 2: "of", 3: "to", 4: "on", 5: "of", 6: "for", 7: "out", 8: "to" },
          why: {
            1: ["As ... as.", "As ... as."],
            2: ["None to speak of — praticamente nenhuma.", "None to speak of."],
            3: ["Date back to.", "Date back to."],
            4: ["Rely on.", "Rely on."],
            5: ["Well short of.", "Well short of."],
            6: ["Account for.", "Account for."],
            7: ["Rule out — descartar.", "Rule out."],
            8: ["Stand to gain — ter a ganhar.", "Stand to gain."]
          } },
        { lines: [
            "The number 10,000 is [[1]] and easy to remember.",
            "The study measured activity [[2]].",
            "The least active group had a higher [[3]] rate.",
            "The design of the study was [[4]], not experimental.",
            "For many people, 10,000 steps seems [[5]].",
            "The benefit appeared at a lower [[6]] than expected."
          ],
          hint: { 1: "CATCH", 2: "OBJECT", 3: "MORTAL", 4: "OBSERVE", 5: "ATTAIN", 6: "THRESH" },
          answers: { 1: "catchy", 2: "objectively", 3: "mortality", 4: "observational", 5: "unattainable", 6: "threshold" },
          why: {
            1: ["Adjetivo — catchy.", "Adjective — catchy."],
            2: ["Advérbio — objectively.", "Adverb — objectively."],
            3: ["Substantivo — mortality.", "Noun — mortality."],
            4: ["Adjetivo — observational.", "Adjective — observational."],
            5: ["Un- + attainable.", "Un- + attainable."],
            6: ["Substantivo — threshold.", "Noun — threshold."]
          } },
        { lines: [
            ["The figure first appeared in 1965.", "DATES", "The figure [[1]] 1965."],
            ["The number was never based on data.", "DERIVED", "The number was never [[2]] data."],
            ["Mortality stopped falling far below 10,000 steps.", "SHORT", "Mortality plateaued [[3]] 10,000 steps."],
            ["The design cannot exclude reverse causation.", "RULE", "The design cannot [[4]] reverse causation."],
            ["The least active people have the most to gain.", "STAND", "The least active people [[5]] the most."]
          ],
          answers: {
            1: ["dates back to"],
            2: ["derived from"],
            3: ["well short of"],
            4: ["rule out"],
            5: ["stand to gain"]
          },
          why: {
            1: ["Date back to.", "Date back to."],
            2: ["Derive from.", "Derive from."],
            3: ["Well short of.", "Well short of."],
            4: ["Rule out.", "Rule out."],
            5: ["Stand to gain.", "Stand to gain."]
          } }
      ]
    },
    C1: {
      text: `
<h2>Numbers, nudges and the 10,000-step myth</h2>
<p>Public health messages tend to favour round numbers, and few have been as successful as the injunction to walk 10,000 steps a day. Embedded as the default target in an entire generation of wearable devices, it has shaped how millions of people judge whether they have been active enough. Its provenance, however, is commercial rather than clinical. Investigating its origin, the Harvard epidemiologist I-Min Lee traced it to a pedometer marketed in Japan in 1965 under the name "manpo-kei", or "10,000-steps meter" — a figure chosen, as she put it, as a marketing tool.</p>
<p>Lee's 2019 study, published in JAMA Internal Medicine, sought to replace intuition with measurement. Her team equipped 16,741 women, with a mean age of 72, with research-grade accelerometers worn throughout waking hours for seven days, thereby sidestepping the unreliability of self-reported activity, and tracked mortality over a mean follow-up of 4.3 years. Women averaging approximately 4,400 steps a day exhibited significantly lower mortality than the least active, who averaged around 2,700. The association strengthened with additional steps before plateauing at roughly 7,500 a day. Measures of stepping intensity added no clear benefit once total volume was controlled for.</p>
<p>The study's methodological strengths were matched by acknowledged constraints. Its participants were older and predominantly white women, limiting generalizability; and as an observational analysis it could establish association but not causation. Reverse causation is a particular concern in such research, since undiagnosed illness can depress activity levels and independently raise mortality. Subsequent studies across broader populations have nonetheless tended to corroborate the central finding that substantial benefits accrue well below 10,000 steps, though the precise threshold appears to vary with age.</p>
<p>The finding's significance is as much communicative as epidemiological. A target pitched too high risks alienating precisely those who stand to benefit most — the sedentary, for whom the gap between their current activity and an arbitrary goal can make effort seem futile. Reframing the message around incremental gains, as the WHO's subsequent "every move counts" guidance also did, aligns public health communication more closely with the dose–response evidence. The episode is a reminder that a number's persuasive power and its scientific basis are separate questions, and that the former can long outlive scrutiny of the latter.</p>`,
      vocab: [["injunction", "recomendação, ordem"], ["embedded", "incorporado"], ["provenance", "procedência, origem"], ["clinical", "clínico"], ["to sidestep", "contornar"], ["self-reported", "autodeclarado"], ["follow-up", "acompanhamento"], ["to exhibit", "apresentar"], ["to control for", "controlar (estatisticamente)"], ["acknowledged", "reconhecido"], ["predominantly", "predominantemente"], ["generalizability", "generalização (dos resultados)"], ["to depress", "reduzir"], ["to corroborate", "corroborar"], ["to accrue", "acumular-se"], ["to pitch", "fixar (num nível)"], ["to alienate", "afastar"], ["futile", "inútil"], ["dose–response", "dose-resposta"], ["scrutiny", "escrutínio"]],
      task: {
        pt: `<p>Escreva um ensaio curto, de 250 a 300 palavras, em inglês. Pergunta: mensagens de saúde pública devem usar metas simples e fáceis de lembrar, mesmo que não sejam exatas, ou devem sempre refletir as evidências científicas com precisão?</p><p>Apresente os dois lados, use o caso dos 10 mil passos como exemplo, considere ao menos um contra-argumento e conclua com uma posição clara. Use registro formal.</p>`,
        en: `<p>Write a short essay of 250 to 300 words in English. Question: should public health messages use simple, memorable targets even if they are not exact, or should they always reflect scientific evidence precisely?</p><p>Present both sides, use the 10,000-step case as an example, address at least one counterargument and end with a clear position. Use a formal register.</p>` },
      about: "on whether health messages should use simple targets",
      ex: [
        [
          ["The author says the origin of the 10,000 target is ___.", ["commercial rather than clinical", "clinical rather than commercial", "unknown"], "Comercial, não clínica.", "Commercial rather than clinical."],
          ["Using accelerometers allowed the study to avoid ___.", ["the unreliability of self-reported activity", "following the women", "measuring steps"], "A falta de confiabilidade do autorrelato.", "Unreliable self-reports."],
          ["Stepping intensity ___.", ["added no clear benefit once volume was controlled for", "was the main factor", "was not measured"], "Não acrescentou benefício claro.", "Added no clear benefit."],
          ["Reverse causation is a concern because ___.", ["undiagnosed illness can reduce activity and raise mortality", "walking causes illness", "the sample was too large"], "Doenças não diagnosticadas podem reduzir atividade e aumentar mortalidade.", "Undiagnosed illness affects both."],
          ["The author argues that a target pitched too high may ___.", ["alienate sedentary people", "motivate athletes only", "improve the science"], "Afastar pessoas sedentárias.", "Alienate sedentary people."],
          ["The final sentence suggests that a number's persuasive power ___.", ["can outlive criticism of its scientific basis", "depends on science", "disappears quickly"], "Pode sobreviver às críticas à sua base científica.", "It can outlive criticism of its basis."]
        ],
        { lines: [
            "Public health messages tend to favour round [[1]].",
            "The target is embedded [[2]] the default in many devices.",
            "Its provenance is commercial rather [[3]] clinical.",
            "The study sought to replace intuition [[4]] measurement.",
            "Intensity added no benefit once volume was controlled [[5]].",
            "Its strengths were matched [[6]] acknowledged constraints.",
            "Substantial benefits accrue well [[7]] 10,000 steps.",
            "A number's power can long outlive scrutiny [[8]] its basis."
          ],
          answers: { 1: "numbers", 2: "as", 3: "than", 4: "with", 5: "for", 6: "by", 7: "below", 8: "of" },
          why: {
            1: ["Round numbers — números redondos.", "Round numbers."],
            2: ["Embedded as.", "Embedded as."],
            3: ["Rather than.", "Rather than."],
            4: ["Replace X with Y.", "Replace X with Y."],
            5: ["Control for.", "Control for."],
            6: ["Matched by.", "Matched by."],
            7: ["Well below.", "Well below."],
            8: ["Scrutiny of.", "Scrutiny of."]
          } },
        { lines: [
            "The target's [[1]] lies in a 1965 marketing campaign.",
            "Participants were [[2]] older white women.",
            "The study's limited [[3]] was acknowledged.",
            "Later studies [[4]] the central finding.",
            "An arbitrary goal can make effort seem [[5]].",
            "The power of a number can survive scientific [[6]]."
          ],
          hint: { 1: "PROVENANT", 2: "PREDOMINANT", 3: "GENERAL", 4: "CORROBORATION", 5: "FUTILITY", 6: "SCRUTINIZE" },
          answers: { 1: "provenance", 2: "predominantly", 3: "generalizability", 4: "corroborated", 5: "futile", 6: "scrutiny" },
          why: {
            1: ["Substantivo — provenance.", "Noun — provenance."],
            2: ["Advérbio — predominantly.", "Adverb — predominantly."],
            3: ["Substantivo — generalizability.", "Noun — generalizability."],
            4: ["Verbo no passado — corroborated.", "Past verb — corroborated."],
            5: ["Adjetivo — futile.", "Adjective — futile."],
            6: ["Substantivo — scrutiny.", "Noun — scrutiny."]
          } },
        { lines: [
            ["The target comes from commerce, not from clinical research.", "RATHER", "The target's provenance is [[1]] clinical."],
            ["The accelerometers avoided the problem of unreliable self-reports.", "SIDESTEPPING", "The accelerometers were used, [[2]] of self-reports."],
            ["Intensity gave no benefit after total volume was taken into account.", "CONTROLLED", "Intensity added no benefit once total volume [[3]]."],
            ["Later research has generally confirmed the central finding.", "CORROBORATE", "Later research has tended [[4]] central finding."],
            ["A number's persuasive power can last long after its basis is questioned.", "OUTLIVE", "A number's persuasive power can [[5]] of its basis."]
          ],
          answers: {
            1: ["commercial rather than"],
            2: ["sidestepping the unreliability"],
            3: ["was controlled for"],
            4: ["to corroborate the"],
            5: ["long outlive scrutiny"]
          },
          why: {
            1: ["Rather than.", "Rather than."],
            2: ["Oração com -ing.", "-ing clause."],
            3: ["Passiva — be controlled for.", "Passive — be controlled for."],
            4: ["Tend to + verbo.", "Tend to + verb."],
            5: ["Outlive — sobreviver a.", "Outlive."]
          } }
      ]
    }
  }
};
