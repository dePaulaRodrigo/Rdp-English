export default {
  set: "eratosthenes", area: "ciencia", icon: "🌍", order: 461, year: -240,
  title: "Measuring the World with a Shadow",
  sub: { pt: "Eratóstenes e o tamanho da Terra (c. 240 a.C.)", en: "Eratosthenes and the size of the Earth (c. 240 BC)" },
  sum: { pt: "Por volta de 240 a.C., o bibliotecário de Alexandria, Eratóstenes, soube que em Siena, ao meio-dia do solstício de verão, o Sol iluminava o fundo de um poço. Comparando com a sombra de uma vara em Alexandria, ele calculou a circunferência da Terra com uma precisão impressionante — usando só geometria, uma distância e um ângulo.", en: "Around 240 BC, Eratosthenes, the librarian of Alexandria, learned that in Syene, at noon on the summer solstice, the Sun lit the bottom of a well. By comparing this with the shadow of a stick in Alexandria, he calculated the Earth's circumference with impressive accuracy — using only geometry, a distance and an angle." },
  tags: ["science", "ciência", "astronomy", "astronomia", "geography", "geografia", "Eratosthenes", "Eratóstenes", "Earth", "Terra", "circumference", "circunferência", "geometry", "geometria", "Alexandria", "ancient Greece", "Grécia antiga"],
  pro: "scientist or science teacher",
  about: "about Eratosthenes and the measurement of the Earth",
  vocabCheck: "Check my science vocabulary: tell me if any term would sound wrong or unusual to an English-speaking scientist, and suggest the standard term.",
  styleCheck: "Comment on register and style: point out phrases that sound unnatural, too informal or translated from Portuguese, and suggest how a science magazine would phrase them.",
  sources: [
    ["June, ca. 240 B.C.: Eratosthenes Measures the Earth (APS News, American Physical Society)", "https://www.aps.org/apsnews/2006/06/eratosthenes-measures-earth"],
    ["Eratosthenes of Cyrene — Scientist of the Day (Linda Hall Library)", "https://www.lindahall.org/about/news/scientist-of-the-day/eratosthenes-of-cyrene"],
    ["Eratosthenes and the Circumference of the Earth (MacTutor, University of St Andrews)", "https://mathshistory.st-andrews.ac.uk/SH/eratosthenes_sh.pdf"],
  ],
  levels: {
    A2: {
      text: `
<h2>A stick, a well and the size of the Earth</h2>
<p>More than 2,200 years ago, in about 240 BC, a Greek scholar called Eratosthenes lived in Alexandria, in Egypt. He was the head of the city's famous library, with thousands of books. Like many educated Greeks of his time, he knew that the Earth was round. But how big was it?</p>
<p>Eratosthenes heard an interesting story. In Syene, a city in the south of Egypt, there was a deep well. At noon on the longest day of the year, the Sun was directly above the well, and its light reached the water at the bottom. There were no shadows.</p>
<p>On the same day, at noon, Eratosthenes looked at a vertical stick in Alexandria. It had a small shadow. He measured the angle of the shadow: about 7 degrees, or one fiftieth (1/50) of a full circle. He also knew the distance between the two cities: about 5,000 "stadia", an old unit of distance. So he did a simple calculation: 5,000 × 50 = 250,000 stadia. That was the distance around the whole Earth.</p>
<p>We don't know the exact length of his "stadion", but many historians think his result was very close to the real number — about 40,000 kilometers. He did it with no telescopes and no satellites: only a stick, a shadow and a good idea.</p>`,
      vocab: [["scholar", "estudioso"], ["head", "chefe, diretor"], ["library", "biblioteca"], ["educated", "instruído"], ["round", "redondo"], ["well", "poço"], ["noon", "meio-dia"], ["directly above", "bem acima"], ["shadow", "sombra"], ["vertical", "vertical"], ["stick", "vara"], ["angle", "ângulo"], ["degree", "grau"], ["calculation", "cálculo"], ["satellite", "satélite"]],
      task: {
        pt: `<p>Escreva de 3 a 5 frases em inglês sobre o texto. Responda: o que Eratóstenes queria descobrir? O que ele mediu? Por que a ideia dele foi tão inteligente? Que outra pergunta científica você gostaria de responder com um experimento simples?</p><p>Use o passado simples.</p>`,
        en: `<p>Write 3 to 5 sentences in English about the text. Answer: what did Eratosthenes want to find out? What did he measure? Why was his idea so clever? What other scientific question would you like to answer with a simple experiment?</p><p>Use the past simple.</p>` },
      ex: [
        [
          ["Eratosthenes was the head of ___.", ["the library of Alexandria", "a school in Athens", "the army of Egypt"], "A biblioteca de Alexandria.", "The library of Alexandria."],
          ["In Syene, at noon on the longest day, ___.", ["there were no shadows in the well", "it was night", "it rained"], "Não havia sombras no poço.", "No shadows in the well."],
          ["In Alexandria, the stick's shadow made an angle of about ___.", ["7 degrees", "70 degrees", "1 degree"], "Cerca de 7 graus.", "About 7 degrees."],
          ["7 degrees is about ___ of a full circle.", ["1/50", "1/5", "1/500"], "Um cinquenta avos.", "One fiftieth."],
          ["Eratosthenes used ___.", ["a stick, a shadow and a calculation", "a telescope", "a satellite"], "Vara, sombra e cálculo.", "A stick, a shadow and a calculation."]
        ],
        [
          ["A deep hole with water at the bottom is a ___.", ["well", "stick", "library"], "Well — poço.", "Well."],
          ["12 o'clock in the middle of the day is ___.", ["noon", "midnight", "evening"], "Noon — meio-dia.", "Noon."],
          ["A dark shape made when something blocks the light is a ___.", ["shadow", "degree", "circle"], "Shadow — sombra.", "Shadow."],
          ["A person who studies and knows a lot is a ___.", ["scholar", "satellite", "stick"], "Scholar — estudioso.", "Scholar."],
          ["A full circle has 360 ___.", ["degrees", "stadia", "angles"], "Degrees — graus.", "Degrees."]
        ],
        { lines: [
            "Eratosthenes knew the Earth was [[1]].",
            "In Syene, at noon, there were no [[2]] in the well.",
            "In Alexandria, he measured the [[3]] of a stick's shadow.",
            "He multiplied the [[4]] between the cities by 50. His [[5]] was very close to the real size of the Earth, and he used no [[6]]."
          ],
          bank: ["round", "shadows", "angle", "distance", "result", "telescopes", "flat", "trees", "price"],
          answers: { 1: "round", 2: "shadows", 3: "angle", 4: "distance", 5: "result", 6: "telescopes" },
          why: {
            1: ["Round — redonda.", "Round."],
            2: ["Shadows — sombras.", "Shadows."],
            3: ["The angle of the shadow.", "The angle of the shadow."],
            4: ["Distance — distância.", "Distance."],
            5: ["Result — resultado.", "Result."],
            6: ["Telescopes — telescópios.", "Telescopes."]
          } },
        { id: "numbers-measurements", title: "Numbers and Measurements",
          ipt: "Escolha a forma correta. Em inglês, usamos vírgula para milhares (5,000) e falamos \"one fiftieth\" para 1/50. Unidades vão para o plural depois de números maiores que um (7 degrees).",
          ien: "Choose the correct form. In English, we use a comma for thousands (5,000) and say \"one fiftieth\" for 1/50. Units are plural after numbers greater than one (7 degrees).",
          lines: [
            "The angle was about seven [[1]].",
            "The distance was about [[2]] stadia.",
            "Seven degrees is one [[3]] of a circle.",
            "The Earth is about 40,000 [[4]] around.",
            "Eratosthenes lived more than 2,200 years [[5]]."
          ],
          opts: { 1: ["degrees", "degree", "degreeses"], 2: ["5,000", "5.000", "5'000"], 3: ["fiftieth", "fifty", "fiftith"], 4: ["kilometers", "kilometer", "kilometres of"], 5: ["ago", "before", "past"] },
          answers: { 1: "degrees", 2: "5,000", 3: "fiftieth", 4: "kilometers", 5: "ago" },
          why: {
            1: ["Plural: seven degrees.", "Plural: seven degrees."],
            2: ["Vírgula separa milhares: 5,000.", "Comma for thousands: 5,000."],
            3: ["Fração: one fiftieth.", "Fraction: one fiftieth."],
            4: ["Plural: 40,000 kilometers.", "Plural: kilometers."],
            5: ["Years ago — anos atrás.", "Years ago."]
          } }
      ]
    },
    B1: {
      text: `
<h2>Eratosthenes: how to measure a planet without leaving home</h2>
<p>By the third century BC, most Greek thinkers accepted that the Earth was a sphere. They had good reasons: ships disappeared hull first over the horizon, and the Earth's shadow on the Moon during an eclipse was always curved. What nobody knew was how large the sphere was. Around 240 BC, Eratosthenes of Cyrene, a mathematician, geographer and poet who had been appointed chief librarian of the great Library of Alexandria, found a way to find out.</p>
<p>He had heard that in Syene (today's Aswan, in southern Egypt), at noon on the summer solstice, the Sun shone straight down into a deep well, lighting the water at the bottom. In other words, the Sun was directly overhead. In Alexandria, further north, a vertical stick — called a gnomon — still cast a short shadow at the same moment. Eratosthenes measured the angle between the stick and the Sun's rays and found it was about 7.2 degrees, or one fiftieth of a full circle.</p>
<p>Here geometry did the rest. Because the Sun is so far away, its rays arrive at the Earth practically parallel. That means the angle of the shadow in Alexandria is the same as the angle between the two cities measured from the center of the Earth. If the distance from Syene to Alexandria is one fiftieth of the way around the planet, then the circumference must be fifty times that distance. Using a figure of about 5,000 stadia for the distance, he obtained 250,000 stadia.</p>
<p>How accurate was he? It depends on the length of the stadion he used, which historians still debate. Depending on the conversion, his result was within a few percent to about 15% of the modern value of roughly 40,000 kilometers. Either way, it was an extraordinary achievement, and the method is still repeated by schoolchildren around the world.</p>`,
      vocab: [["sphere", "esfera"], ["hull", "casco (de navio)"], ["horizon", "horizonte"], ["eclipse", "eclipse"], ["curved", "curvo"], ["to be appointed", "ser nomeado"], ["summer solstice", "solstício de verão"], ["straight down", "diretamente para baixo"], ["overhead", "acima da cabeça, a pino"], ["further north", "mais ao norte"], ["to cast a shadow", "projetar uma sombra"], ["ray", "raio"], ["parallel", "paralelo"], ["circumference", "circunferência"], ["to obtain", "obter"], ["conversion", "conversão"], ["achievement", "realização, feito"]],
      task: {
        pt: `<p>Escreva um parágrafo de 80 a 120 palavras em inglês. Explique, passo a passo e com as suas palavras, o método de Eratóstenes. Depois diga por que não sabemos exatamente quão preciso ele foi.</p><p>Dica: use <i>first, then, because, so</i> para organizar a explicação.</p>`,
        en: `<p>Write a paragraph of 80 to 120 words in English. Explain, step by step and in your own words, Eratosthenes's method. Then say why we don't know exactly how accurate he was.</p><p>Tip: use <i>first, then, because, so</i> to organize your explanation.</p>` },
      ex: [
        [
          ["One reason Greeks believed the Earth was round was that ___.", ["its shadow on the Moon was always curved", "they had flown around it", "the Bible said so"], "A sombra na Lua era sempre curva.", "Its shadow on the Moon was curved."],
          ["In Syene at noon on the solstice, the Sun was ___.", ["directly overhead", "behind the clouds", "low on the horizon"], "A pino.", "Directly overhead."],
          ["A gnomon is ___.", ["a vertical stick", "a kind of well", "a unit of distance"], "Uma vara vertical.", "A vertical stick."],
          ["The method works because the Sun's rays are ___.", ["practically parallel", "curved", "stronger in Alexandria"], "Praticamente paralelos.", "Practically parallel."],
          ["We don't know his exact accuracy because ___.", ["the length of his stadion is debated", "his book was in Latin", "he lied"], "O tamanho do estádio é debatido.", "The stadion's length is debated."]
        ],
        { title: "Science Vocabulary in Context",
          lines: [
            "Most Greek thinkers accepted that the Earth was a [[1]].",
            "Ships disappeared over the [[2]].",
            "In Alexandria, a stick cast a short [[3]].",
            "The Sun's [[4]] arrive almost parallel.",
            "The Earth's [[5]] is about 40,000 kilometers.",
            "It was an extraordinary [[6]]."
          ],
          bank: ["sphere", "horizon", "shadow", "rays", "circumference", "achievement", "cube", "mountain", "mistake"],
          answers: { 1: "sphere", 2: "horizon", 3: "shadow", 4: "rays", 5: "circumference", 6: "achievement" },
          why: {
            1: ["Sphere — esfera.", "Sphere."],
            2: ["Horizon — horizonte.", "Horizon."],
            3: ["Cast a shadow.", "Cast a shadow."],
            4: ["Rays — raios.", "Rays."],
            5: ["Circumference — circunferência.", "Circumference."],
            6: ["Achievement — feito.", "Achievement."]
          } },
        { lines: [
            "He was a mathematician and a [[1]].",
            "Geometry did the rest: the calculation was [[2]] simple.",
            "His result was surprisingly [[3]].",
            "The [[4]] of his stadion is uncertain.",
            "Historians still [[5]] about the conversion.",
            "Schoolchildren [[6]] repeat the experiment."
          ],
          hint: { 1: "GEOGRAPHY", 2: "MATHEMATICS", 3: "ACCURACY", 4: "LONG", 5: "DISAGREEMENT", 6: "FREQUENT" },
          answers: { 1: "geographer", 2: "mathematically", 3: "accurate", 4: "length", 5: "disagree", 6: "frequently" },
          why: {
            1: ["Pessoa: geographer.", "Person: geographer."],
            2: ["Advérbio — mathematically.", "Adverb — mathematically."],
            3: ["Adjetivo de accuracy — accurate.", "Adjective — accurate."],
            4: ["Substantivo de long — length.", "Noun from long — length."],
            5: ["Verbo de disagreement — disagree.", "Verb from disagreement — disagree."],
            6: ["Advérbio — frequently.", "Adverb — frequently."]
          } },
        [
          ["Eratosthenes's method needed the measurements to be taken ___.", ["at the same moment in both places", "on different days", "at night"], "No mesmo momento nos dois lugares.", "At the same moment."],
          ["If the angle had been 1/25 of a circle, the circumference would be ___ the distance.", ["25 times", "50 times", "half"], "25 vezes a distância.", "25 times the distance."],
          ["The story shows that good science can ___.", ["use simple tools and clever reasoning", "only happen with expensive machines", "ignore measurements"], "Usar ferramentas simples e bom raciocínio.", "Use simple tools and reasoning."],
          ["Schoolchildren repeat the method because it ___.", ["is simple and shows how geometry works", "is required by law", "gives a perfect result"], "É simples e mostra a geometria.", "It's simple and shows geometry."]
        ]
      ]
    },
    B2: {
      text: `
<h2>A shadow in Alexandria: Eratosthenes and the size of the Earth</h2>
<p>It is a persistent myth that educated people before Columbus believed the Earth was flat. In fact, by the third century BC, Greek natural philosophers had accepted its sphericity on the basis of several observations: the curved shadow it casts on the Moon during lunar eclipses, the way ships vanish hull-first over the horizon, and the fact that different stars become visible as one travels north or south. The open question was not the Earth's shape but its size, and the first convincing answer came from Eratosthenes of Cyrene, a polymath whose range extended from mathematics and geography to chronology and poetry, and who served as chief librarian at Alexandria.</p>
<p>His work on the subject has been lost, but later authors such as Cleomedes preserved an account of his method. Eratosthenes had learned that at Syene, near the modern city of Aswan, the noon Sun on the summer solstice stood directly overhead, so that it illuminated the bottom of a deep well and vertical objects cast no shadow. At Alexandria, roughly due north, a gnomon at the same moment cast a shadow corresponding to an angle of about one fiftieth of a circle, or 7.2 degrees. Assuming that the Sun's rays reach the Earth effectively parallel, Eratosthenes reasoned that this angle was equal to the arc separating the two cities as seen from the Earth's center. The circumference, therefore, had to be fifty times the distance between them. Taking that distance as 5,000 stadia — perhaps based on the measurements of professional surveyors who paced out routes — he arrived at 250,000 stadia, later adjusted to 252,000.</p>
<p>Assessing his accuracy is complicated by uncertainty over the length of the stadion, which varied across the Greek world. Depending on which value is adopted, the result falls anywhere from within about two percent of the true polar circumference to some fifteen percent too large. Several of his assumptions were also approximations: Syene is not exactly on the Tropic of Cancer, nor precisely due south of Alexandria.</p>
<p>Yet the significance of the measurement lies less in its precision than in its reasoning. Eratosthenes combined a reported observation, a simple instrument, a geometric model and an explicit set of assumptions to estimate something no one could measure directly. That combination remains the essence of scientific method, which is why his experiment is still reenacted in classrooms on both sides of the equator.</p>`,
      vocab: [["persistent", "persistente"], ["sphericity", "esfericidade"], ["on the basis of", "com base em"], ["lunar eclipse", "eclipse lunar"], ["to vanish", "desaparecer"], ["polymath", "polímata"], ["chronology", "cronologia"], ["account", "relato"], ["to illuminate", "iluminar"], ["due north", "exatamente ao norte"], ["effectively", "efetivamente, na prática"], ["arc", "arco"], ["surveyor", "agrimensor"], ["to pace out", "medir a passos"], ["to assess", "avaliar"], ["Tropic of Cancer", "Trópico de Câncer"], ["approximation", "aproximação"], ["explicit", "explícito"], ["to reenact", "reencenar, refazer"]],
      task: {
        pt: `<p>Escreva de 150 a 200 palavras em inglês, em dois parágrafos.</p><ol><li>Explique o raciocínio de Eratóstenes e as suposições que ele precisou fazer.</li><li>O texto diz que a importância está mais no raciocínio do que na precisão. Você concorda? Dê um exemplo atual (científico ou profissional) em que um bom raciocínio com dados imperfeitos foi útil.</li></ol>`,
        en: `<p>Write 150 to 200 words in English, in two paragraphs.</p><ol><li>Explain Eratosthenes's reasoning and the assumptions he had to make.</li><li>The text says the significance lies more in the reasoning than in the precision. Do you agree? Give a current example (scientific or professional) in which good reasoning with imperfect data was useful.</li></ol>` },
      ex: [
        [
          ["The text says the belief in a flat Earth before Columbus is ___.", ["a persistent myth", "historically accurate", "a Greek idea"], "Um mito persistente.", "A persistent myth."],
          ["We know Eratosthenes's method because ___.", ["later authors preserved an account of it", "his book survived", "he left drawings in the library"], "Autores posteriores relataram.", "Later authors preserved it."],
          ["The key assumption was that the Sun's rays are ___.", ["effectively parallel", "curved by the atmosphere", "stronger at noon"], "Efetivamente paralelos.", "Effectively parallel."],
          ["The distance of 5,000 stadia may have come from ___.", ["professional surveyors pacing out routes", "a satellite", "a guess with no data"], "Agrimensores que mediam a passos.", "Surveyors pacing out routes."],
          ["One of his approximations was that Syene ___.", ["is not exactly due south of Alexandria", "was too far away", "had no well"], "Não fica exatamente ao sul.", "Is not exactly due south."]
        ],
        { lines: [
            "It is a persistent myth [[1]] educated people believed the Earth was flat.",
            "They accepted its sphericity on the basis [[2]] several observations.",
            "The open question was not the Earth's shape [[3]] its size.",
            "The Sun stood directly overhead, [[4]] that vertical objects cast no shadow.",
            "This angle was equal to the arc separating the two cities as seen [[5]] the Earth's center.",
            "He arrived [[6]] 250,000 stadia.",
            "Syene is not exactly on the Tropic of Cancer, [[7]] precisely due south of Alexandria.",
            "The significance lies less in its precision [[8]] in its reasoning."
          ],
          answers: { 1: "that", 2: "of", 3: "but", 4: "so", 5: "from", 6: "at", 7: "nor", 8: "than" },
          why: {
            1: ["Myth that + oração.", "Myth that + clause."],
            2: ["On the basis of.", "On the basis of."],
            3: ["Not X but Y.", "Not X but Y."],
            4: ["So that — de modo que.", "So that."],
            5: ["Seen from.", "Seen from."],
            6: ["Arrive at a result.", "Arrive at a result."],
            7: ["Not X, nor Y.", "Not X, nor Y."],
            8: ["Less X than Y.", "Less X than Y."]
          } },
        { lines: [
            "The Greeks had accepted the Earth's [[1]].",
            "Eratosthenes was a [[2]] with many interests.",
            "The noon Sun [[3]] the bottom of the well.",
            "Assessing his [[4]] is complicated.",
            "Several of his assumptions were [[5]].",
            "His experiment is still [[6]] in classrooms."
          ],
          hint: { 1: "SPHERE", 2: "MATH", 3: "LIGHT", 4: "ACCURATE", 5: "APPROXIMATE", 6: "ACT" },
          answers: { 1: "sphericity", 2: "polymath", 3: ["illuminated", "lit", "lighted"], 4: "accuracy", 5: "approximations", 6: "reenacted" },
          why: {
            1: ["Substantivo de sphere — sphericity.", "Noun from sphere — sphericity."],
            2: ["Poly- + math — polymath.", "Poly- + math — polymath."],
            3: ["Verbo: illuminated / lit.", "Verb: illuminated / lit."],
            4: ["Substantivo de accurate — accuracy.", "Noun — accuracy."],
            5: ["Substantivo plural — approximations.", "Plural noun — approximations."],
            6: ["Re- + en- + act + -ed — reenacted.", "Re- + en- + act + -ed — reenacted."]
          } },
        { lines: [
            ["The Greeks accepted that the Earth was round because of several observations.", "BASIS", "The Greeks accepted its sphericity [[1]] several observations."],
            ["The question was about its size, not its shape.", "BUT", "The open question was [[2]] its size."],
            ["He calculated a result of 250,000 stadia.", "ARRIVED", "He [[3]] 250,000 stadia."],
            ["Uncertainty about the stadion makes it hard to assess his accuracy.", "COMPLICATED", "Assessing his accuracy [[4]] uncertainty about the stadion."],
            ["The reasoning matters more than the precision.", "LESS", "Its significance lies [[5]] in its reasoning."]
          ],
          answers: {
            1: ["on the basis of"],
            2: ["not its shape but"],
            3: ["arrived at"],
            4: ["is complicated by"],
            5: ["less in its precision than", "less in precision than"]
          },
          why: {
            1: ["On the basis of.", "On the basis of."],
            2: ["Not X but Y.", "Not X but Y."],
            3: ["Arrive at.", "Arrive at."],
            4: ["Passiva: is complicated by.", "Passive: is complicated by."],
            5: ["Less in X than in Y.", "Less in X than in Y."]
          } }
      ]
    },
    C1: {
      text: `
<h2>Geometry as an instrument: Eratosthenes and the art of indirect measurement</h2>
<p>Few episodes in the history of science are retold as often, or as tidily, as Eratosthenes' measurement of the Earth. The tidy version — a librarian, a well, a stick and a flash of geometric insight — is broadly accurate, but it obscures how much the achievement depended on an accumulation of prior knowledge and on assumptions that Eratosthenes had to make explicit. By the third century BC, the sphericity of the Earth was no longer seriously disputed among Greek astronomers; Aristotle had already marshalled the evidence of lunar eclipses and the shifting visibility of stars with latitude. What remained elusive was scale, and it was this problem that Eratosthenes of Cyrene, polymath and chief librarian of Alexandria, set out to solve around 240 BC.</p>
<p>His treatise is lost, and our principal source, the astronomer Cleomedes, wrote some centuries later, so the details have inevitably been smoothed in transmission. The essential argument, however, is clear. At Syene, on or near the Tropic of Cancer, the noon Sun at the summer solstice stood at the zenith, illuminating the bottom of a well. At Alexandria, at the same instant, a gnomon's shadow indicated that the Sun stood about one fiftieth of a circle away from the vertical. Treating the solar rays as parallel — a defensible approximation given the Sun's distance — and the two cities as lying on the same meridian, Eratosthenes inferred that the arc between them subtended an angle of one fiftieth of a circle at the Earth's centre. Multiplying the overland distance, estimated at 5,000 stadia, by fifty gave a circumference of 250,000 stadia, a figure he later refined to 252,000, conveniently divisible into sixty parts.</p>
<p>The accuracy of the result has generated a literature of its own. The length of the stadion varied between Greek cities, and scholars disagree about which unit Eratosthenes used; plausible conversions place his estimate anywhere from within a couple of percent of the modern value to roughly fifteen percent too large. His inputs were themselves imperfect: Syene lies slightly north of the tropic and somewhat east of Alexandria's meridian, and the distance between them was difficult to determine. Some of these errors may well have partially cancelled one another out — a reminder that a close answer is not necessarily evidence of a flawless method.</p>
<p>What makes the measurement enduringly instructive is its structure. Eratosthenes converted an inaccessible quantity into accessible ones by means of a model: an angle anyone could observe, a distance that could be paced, and a geometric relation linking them under stated assumptions. That move — measuring what cannot be reached by reasoning from what can — underlies much of modern science, from the parallax distances of stars to the inference of the Earth's interior from seismic waves. It is also why the experiment travels so well into classrooms. Students who reproduce it learn not only a fact about the planet but a way of thinking: that knowledge often advances by making assumptions explicit and then testing how much the conclusion depends on them.</p>`,
      vocab: [["tidily", "de forma arrumada, simplificada"], ["to obscure", "obscurecer"], ["to marshal (evidence)", "reunir (provas)"], ["latitude", "latitude"], ["elusive", "difícil de alcançar"], ["treatise", "tratado"], ["transmission", "transmissão"], ["zenith", "zênite"], ["defensible", "defensável"], ["meridian", "meridiano"], ["to infer", "inferir"], ["to subtend", "subtender"], ["overland", "por terra"], ["divisible", "divisível"], ["plausible", "plausível"], ["to cancel out", "anular-se"], ["flawless", "impecável"], ["inaccessible", "inacessível"], ["parallax", "paralaxe"], ["seismic wave", "onda sísmica"]],
      task: {
        pt: `<p>Escreva um ensaio curto, de 250 a 300 palavras, em inglês. Pergunta: \"Uma resposta próxima do valor real não prova que o método foi perfeito.\" Discuta essa ideia usando Eratóstenes e um exemplo da sua área (pesquisa, negócios, educação, esportes).</p><p>Explique por que é importante tornar as suposições explícitas, considere ao menos um contra-argumento e conclua com uma posição clara. Use registro formal.</p>`,
        en: `<p>Write a short essay of 250 to 300 words in English. Question: "An answer close to the true value does not prove the method was flawless." Discuss this idea using Eratosthenes and an example from your field (research, business, education, sport).</p><p>Explain why making assumptions explicit matters, address at least one counterargument and end with a clear position. Use a formal register.</p>` },
      about: "on whether a correct answer proves a method was flawless",
      ex: [
        [
          ["The author says the \"tidy version\" of the story ___.", ["obscures the prior knowledge and assumptions involved", "is completely false", "exaggerates Eratosthenes's errors"], "Esconde conhecimentos e suposições anteriores.", "Obscures prior knowledge and assumptions."],
          ["By Eratosthenes's time, what remained elusive was ___.", ["the scale of the Earth", "its shape", "the existence of stars"], "A escala da Terra.", "The Earth's scale."],
          ["Our main source on his method ___.", ["wrote centuries later", "was Eratosthenes himself", "was Aristotle"], "Escreveu séculos depois.", "Wrote centuries later."],
          ["The figure of 252,000 was convenient because it ___.", ["was divisible into sixty parts", "matched the modern value exactly", "was easy to pace"], "Era divisível em sessenta partes.", "Was divisible into sixty parts."],
          ["The author warns that his close result ___.", ["may partly reflect errors cancelling out", "proves his method was perfect", "was a lucky guess"], "Pode refletir erros que se anularam.", "May reflect cancelling errors."],
          ["The enduring lesson concerns ___.", ["measuring the inaccessible through models and explicit assumptions", "the importance of libraries", "Greek religion"], "Medir o inacessível com modelos e suposições.", "Measuring the inaccessible with models."]
        ],
        { lines: [
            "Few episodes are retold as often, [[1]] as tidily, as this one.",
            "It obscures how much the achievement depended [[2]] prior knowledge.",
            "Aristotle had already marshalled the evidence [[3]] lunar eclipses.",
            "It was this problem [[4]] Eratosthenes set out to solve.",
            "The details have inevitably been smoothed [[5]] transmission.",
            "He refined the figure to 252,000, conveniently divisible [[6]] sixty parts.",
            "Some errors may well have cancelled one [[7]] out.",
            "Knowledge advances by making assumptions explicit and testing how much the conclusion depends [[8]] them."
          ],
          answers: { 1: "or", 2: "on", 3: "of", 4: "that", 5: "in", 6: "into", 7: "another", 8: "on" },
          why: {
            1: ["As often, or as tidily.", "As often, or as tidily."],
            2: ["Depend on.", "Depend on."],
            3: ["The evidence of.", "The evidence of."],
            4: ["Frase clivada: It was X that...", "Cleft: It was X that..."],
            5: ["In transmission.", "In transmission."],
            6: ["Divisible into.", "Divisible into."],
            7: ["One another — uns aos outros.", "One another."],
            8: ["Depend on.", "Depend on."]
          } },
        { lines: [
            "Scale remained [[1]] for Greek astronomers.",
            "Parallel rays are a [[2]] approximation.",
            "Scholars find several conversions [[3]].",
            "A close answer is not evidence of a [[4]] method.",
            "The measurement is [[5]] instructive.",
            "He converted an [[6]] quantity into accessible ones."
          ],
          hint: { 1: "ELUDE", 2: "DEFEND", 3: "PLAUSIBILITY", 4: "FLAW", 5: "ENDURE", 6: "ACCESS" },
          answers: { 1: "elusive", 2: "defensible", 3: "plausible", 4: "flawless", 5: "enduringly", 6: "inaccessible" },
          why: {
            1: ["Adjetivo de elude — elusive.", "Adjective from elude — elusive."],
            2: ["Adjetivo de defend — defensible.", "Adjective — defensible."],
            3: ["Adjetivo de plausibility — plausible.", "Adjective — plausible."],
            4: ["Flaw + -less — flawless.", "Flaw + -less — flawless."],
            5: ["Advérbio de enduring — enduringly.", "Adverb — enduringly."],
            6: ["In- + access + -ible — inaccessible.", "In- + access + -ible — inaccessible."]
          } },
        { lines: [
            ["Aristotle had already gathered the evidence of lunar eclipses.", "MARSHALLED", "Aristotle [[1]] the evidence of lunar eclipses."],
            ["Eratosthenes tried to solve precisely this problem.", "SET", "It was this problem that Eratosthenes [[2]] solve."],
            ["The details have been simplified as they were passed on.", "SMOOTHED", "The details have [[3]] transmission."],
            ["Some errors probably neutralized each other.", "CANCELLED", "Some errors may well have [[4]] out."],
            ["The conclusion's dependence on the assumptions must be tested.", "DEPENDS", "We must test how much the conclusion [[5]] assumptions."]
          ],
          answers: {
            1: ["had already marshalled", "had already marshaled"],
            2: ["set out to"],
            3: ["been smoothed in"],
            4: ["cancelled one another", "cancelled each other"],
            5: ["depends on the"]
          },
          why: {
            1: ["Past perfect: had already marshalled.", "Past perfect: had already marshalled."],
            2: ["Set out to — propor-se a.", "Set out to."],
            3: ["Passiva: have been smoothed in.", "Passive: have been smoothed in."],
            4: ["Cancel one another out.", "Cancel one another out."],
            5: ["Depend on.", "Depend on."]
          } }
      ]
    }
  }
};
