export default {
  set: "grant-finches", area: "ciencia", icon: "🐦", order: 481, year: 1977,
  title: "Evolution in Real Time",
  sub: { pt: "Peter e Rosemary Grant e os tentilhões de Daphne Major", en: "Peter and Rosemary Grant and the finches of Daphne Major" },
  sum: { pt: "Darwin achava que a evolução era lenta demais para ser vista. A partir de 1973, o casal Peter e Rosemary Grant passou parte de cada ano numa pequena ilha vulcânica das Galápagos, medindo o bico de quase todos os tentilhões. Depois de uma seca em 1977, eles viram a seleção natural mudar o tamanho médio dos bicos em uma única geração — e, décadas depois, mudá-lo de novo na direção oposta.", en: "Darwin thought evolution was too slow to be seen. Starting in 1973, Peter and Rosemary Grant spent part of every year on a small volcanic island in the Galápagos, measuring the beaks of almost every finch. After a drought in 1977, they saw natural selection change the average beak size in a single generation — and, decades later, change it again in the opposite direction." },
  tags: ["science", "ciência", "nature", "natureza", "biology", "biologia", "evolution", "evolução", "natural selection", "seleção natural", "Darwin's finches", "tentilhões de Darwin", "Galápagos", "Grant", "ecology", "ecologia", "fieldwork", "trabalho de campo"],
  pro: "scientist or biology teacher",
  about: "about the Grants' study of Darwin's finches",
  vocabCheck: "Check my biology vocabulary: tell me if any term would sound wrong or unusual to an English-speaking biologist, and suggest the standard term.",
  styleCheck: "Comment on register and style: point out phrases that sound unnatural, too informal or translated from Portuguese, and suggest how a science magazine would phrase them.",
  sources: [
    ["Finch Beak Data Sheet and backgrounder (PBS, Evolution)", "https://www.pbs.org/wgbh/evolution/library/01/6/l_016_01.html"],
    ["Zimmer, C. — A Career Among the Finches (National Geographic, 2008)", "https://www.nationalgeographic.com/science/article/a-career-among-the-finches"],
    ["Grant, P. R. & Grant, B. R. — Evolution of Character Displacement in Darwin's Finches (Science, 2006)", "https://eeb.tamu.edu/wp-content/uploads/sites/141/2015/01/Science-2006-Grant-224-6.pdf"],
    ["Natural selection in the medium ground finch (The Open University, OpenLearn)", "https://www.open.edu/openlearn/science-maths-technology/migration/content-section-3.4"],
  ],
  levels: {
    A2: {
      text: `
<h2>Watching birds change</h2>
<p>In the Galápagos Islands, in the Pacific Ocean, there are small birds called finches. Charles Darwin saw them in 1835. Different finches have different beaks: some are big and strong, some are small and thin. Each beak is good for a different kind of food.</p>
<p>Darwin thought that animals change very slowly, over thousands of years. Nobody could watch it happen. But two scientists, Peter and Rosemary Grant, a married couple, wanted to try. From 1973, they went every year to Daphne Major, a tiny island with no trees and no water. They caught almost all the finches, measured their beaks and put colored rings on their legs.</p>
<p>In 1977, there was a terrible drought. It didn't rain, and there were very few small, soft seeds. Only big, hard seeds were left. Birds with bigger beaks could open them; many birds with small beaks died. Most of the finches on the island died that year.</p>
<p>The next year, the Grants measured the young birds. Their beaks were bigger, on average, than before the drought, because their parents had big beaks. The Grants saw evolution happen in just one generation! Years later, when the weather changed again, the beaks changed again too.</p>`,
      vocab: [["island", "ilha"], ["finch", "tentilhão"], ["beak", "bico"], ["thin", "fino"], ["slowly", "lentamente"], ["married couple", "casal"], ["tiny", "minúsculo"], ["to catch", "capturar"], ["to measure", "medir"], ["ring", "anel"], ["drought", "seca"], ["seed", "semente"], ["hard", "duro"], ["on average", "em média"], ["generation", "geração"]],
      task: {
        pt: `<p>Escreva de 3 a 5 frases em inglês sobre o texto. Responda: o que os Grant fizeram em Daphne Major? O que aconteceu em 1977? Por que os filhotes tinham bicos maiores? Você conhece outro animal que mudou por causa do ambiente?</p><p>Use o passado simples e <i>because</i>.</p>`,
        en: `<p>Write 3 to 5 sentences in English about the text. Answer: what did the Grants do on Daphne Major? What happened in 1977? Why did the young birds have bigger beaks? Do you know another animal that changed because of its environment?</p><p>Use the past simple and <i>because</i>.</p>` },
      ex: [
        [
          ["Darwin saw the finches in ___.", ["1835", "1973", "1977"], "1835.", "1835."],
          ["The Grants started their work in ___.", ["1973", "1835", "2004"], "1973.", "1973."],
          ["Daphne Major has ___.", ["no trees and no water", "big forests", "many people"], "Nem árvores nem água.", "No trees and no water."],
          ["In the 1977 drought, only ___ were left.", ["big, hard seeds", "small, soft seeds", "fruits"], "Sementes grandes e duras.", "Big, hard seeds."],
          ["The young birds after the drought had ___.", ["bigger beaks on average", "smaller beaks", "no beaks"], "Bicos maiores, em média.", "Bigger beaks on average."]
        ],
        [
          ["A long time without rain is a ___.", ["drought", "beak", "ring"], "Drought — seca.", "Drought."],
          ["The hard mouth of a bird is its ___.", ["beak", "seed", "island"], "Beak — bico.", "Beak."],
          ["Land with water all around it is an ___.", ["island", "average", "generation"], "Island — ilha.", "Island."],
          ["A plant grows from a ___.", ["seed", "finch", "ring"], "Seed — semente.", "Seed."],
          ["Parents, then children, then grandchildren: each is a ___.", ["generation", "drought", "couple"], "Generation — geração.", "Generation."]
        ],
        { lines: [
            "Peter and Rosemary Grant [[1]] the beaks of almost all the finches.",
            "In 1977, there was a terrible [[2]].",
            "Only big, hard [[3]] were left.",
            "Birds with bigger [[4]] survived. Their young had bigger beaks on [[5]]. The Grants saw evolution in one [[6]]."
          ],
          bank: ["measured", "drought", "seeds", "beaks", "average", "generation", "painted", "party", "wings"],
          answers: { 1: "measured", 2: "drought", 3: "seeds", 4: "beaks", 5: "average", 6: "generation" },
          why: {
            1: ["Measured — mediram.", "Measured."],
            2: ["Drought — seca.", "Drought."],
            3: ["Seeds — sementes.", "Seeds."],
            4: ["Beaks — bicos.", "Beaks."],
            5: ["On average — em média.", "On average."],
            6: ["Generation — geração.", "Generation."]
          } },
        { id: "irregular-past", title: "Irregular Past Verbs",
          ipt: "Escolha a forma correta do passado. Muitos verbos comuns são irregulares: go → went, catch → caught, see → saw.",
          ien: "Choose the correct past form. Many common verbs are irregular: go → went, catch → caught, see → saw.",
          lines: [
            "Darwin [[1]] the finches in 1835.",
            "The Grants [[2]] to the island every year.",
            "They [[3]] almost all the finches.",
            "Many small-beaked birds [[4]] in the drought.",
            "The weather changed, and the beaks [[5]] smaller again."
          ],
          opts: { 1: ["saw", "seed", "seen"], 2: ["went", "goed", "gone"], 3: ["caught", "catched", "caughted"], 4: ["died", "dead", "dyed"], 5: ["became", "becomed", "become"] },
          answers: { 1: "saw", 2: "went", 3: "caught", 4: "died", 5: "became" },
          why: {
            1: ["See → saw.", "See → saw."],
            2: ["Go → went.", "Go → went."],
            3: ["Catch → caught.", "Catch → caught."],
            4: ["Die → died (regular). Dead é adjetivo.", "Die → died. Dead is an adjective."],
            5: ["Become → became.", "Become → became."]
          } }
      ]
    },
    B1: {
      text: `
<h2>The beak of the finch: natural selection in action</h2>
<p>When Charles Darwin visited the Galápagos Islands in 1835, he collected several small birds that later became famous as "Darwin's finches". Each species has a beak adapted to a particular diet: thick, crushing beaks for hard seeds, slender ones for insects or cactus flowers. Darwin believed such differences arose through natural selection, but he assumed the process was far too slow to be observed in a human lifetime.</p>
<p>In 1973, two biologists from Britain, Peter and Rosemary Grant, began a project that would prove him wrong on that point. They chose Daphne Major, a small, steep volcanic island where the medium ground finch lived with few competitors. Year after year, they caught, weighed and measured almost every bird, put colored bands on their legs, recorded who mated with whom and counted the seeds available to eat.</p>
<p>Their patience was rewarded in 1977, when a severe drought hit the island. Plants produced few seeds, and the small, soft ones were eaten first. What remained were large, hard seeds, especially those of a plant called <i>Tribulus</i>, which only birds with deep, powerful beaks could crack. The population of medium ground finches crashed — most of the birds died — and the survivors had, on average, noticeably larger beaks than the population before the drought. Because beak size is largely inherited, the next generation also had larger beaks: evolution had happened in a single year.</p>
<p>The story did not end there. After the very wet years of the early 1980s, small seeds became abundant and smaller beaks were favored. Then, during another drought in 2004, beaks became smaller, not larger, because a bigger competitor, the large ground finch, had arrived and was taking most of the large seeds. The Grants' decades of fieldwork showed that natural selection can be fast, measurable and able to change direction when the environment changes.</p>`,
      vocab: [["species", "espécie"], ["adapted", "adaptado"], ["diet", "dieta, alimentação"], ["crushing", "esmagador"], ["slender", "delgado"], ["to assume", "supor"], ["steep", "íngreme"], ["competitor", "competidor"], ["to weigh", "pesar"], ["band", "anel, faixa"], ["to mate", "acasalar"], ["to reward", "recompensar"], ["to crack", "quebrar (casca)"], ["to crash", "despencar"], ["noticeably", "visivelmente"], ["inherited", "herdado"], ["abundant", "abundante"], ["fieldwork", "trabalho de campo"]],
      task: {
        pt: `<p>Escreva um parágrafo de 80 a 120 palavras em inglês. Explique, com as suas palavras, por que os bicos ficaram maiores depois da seca de 1977 e menores depois da seca de 2004. Use pelo menos duas vezes <i>because</i> ou <i>as a result</i>.</p><p>Termine dizendo o que você acha mais impressionante no trabalho dos Grant.</p>`,
        en: `<p>Write a paragraph of 80 to 120 words in English. Explain, in your own words, why beaks became larger after the 1977 drought and smaller after the 2004 drought. Use <i>because</i> or <i>as a result</i> at least twice.</p><p>End by saying what you find most impressive about the Grants' work.</p>` },
      ex: [
        [
          ["Darwin believed natural selection was ___.", ["too slow to be observed in a lifetime", "fast and easy to see", "impossible"], "Lenta demais para ser observada.", "Too slow to observe."],
          ["The Grants chose Daphne Major partly because the medium ground finch ___.", ["had few competitors there", "was the only bird in the world", "was very large"], "Tinha poucos competidores.", "Had few competitors."],
          ["During the 1977 drought, ___ seeds were eaten first.", ["small, soft", "large, hard", "Tribulus"], "As pequenas e macias.", "Small, soft seeds."],
          ["The next generation had larger beaks because ___.", ["beak size is largely inherited", "they ate more", "the Grants fed them"], "O tamanho do bico é herdado.", "Beak size is inherited."],
          ["In 2004, beaks became smaller because ___.", ["a larger competitor took most of the large seeds", "it rained a lot", "the Grants left"], "Um competidor maior pegava as sementes grandes.", "A larger competitor took the large seeds."]
        ],
        { title: "Biology Vocabulary in Context",
          lines: [
            "Each [[1]] has a beak adapted to its diet.",
            "Some finches have [[2]] beaks for insects.",
            "The Grants recorded which birds [[3]] with each other.",
            "Only deep beaks could [[4]] the hard seeds.",
            "Beak size is largely [[5]] from parents.",
            "Their decades of [[6]] produced unique data."
          ],
          bank: ["species", "slender", "mated", "crack", "inherited", "fieldwork", "colorful", "danced", "homework"],
          answers: { 1: "species", 2: "slender", 3: "mated", 4: "crack", 5: "inherited", 6: "fieldwork" },
          why: {
            1: ["Species — espécie.", "Species."],
            2: ["Slender — delgado.", "Slender."],
            3: ["Mated — acasalaram.", "Mated."],
            4: ["Crack — quebrar.", "Crack."],
            5: ["Inherited — herdado.", "Inherited."],
            6: ["Fieldwork — trabalho de campo.", "Fieldwork."]
          } },
        { lines: [
            "The island was a [[1]] rock with few plants.",
            "The Grants showed great [[2]].",
            "The drought was very [[3]].",
            "The survivors had [[4]] larger beaks.",
            "Small seeds became [[5]] after the wet years.",
            "The environment can change the [[6]] of selection."
          ],
          hint: { 1: "VOLCANO", 2: "PATIENT", 3: "SEVERITY", 4: "NOTICE", 5: "ABUNDANCE", 6: "DIRECT" },
          answers: { 1: "volcanic", 2: "patience", 3: "severe", 4: "noticeably", 5: "abundant", 6: "direction" },
          why: {
            1: ["Adjetivo de volcano — volcanic.", "Adjective — volcanic."],
            2: ["Substantivo de patient — patience.", "Noun — patience."],
            3: ["Adjetivo de severity — severe.", "Adjective — severe."],
            4: ["Advérbio — noticeably.", "Adverb — noticeably."],
            5: ["Adjetivo de abundance — abundant.", "Adjective — abundant."],
            6: ["Substantivo de direct — direction.", "Noun — direction."]
          } },
        [
          ["Putting bands on the birds' legs allowed the Grants to ___.", ["identify individual birds over time", "help them fly", "decorate them"], "Identificar cada ave ao longo do tempo.", "Identify individuals over time."],
          ["The 1977 result shows that natural selection acts on ___.", ["differences between individuals", "the island itself", "the weather only"], "Diferenças entre indivíduos.", "Differences between individuals."],
          ["The 2004 result shows that competition between species ___.", ["can change which traits are favored", "has no effect", "always makes beaks bigger"], "Pode mudar quais traços são favorecidos.", "Can change favored traits."],
          ["Long-term studies are valuable because ___.", ["rare events like droughts can be observed", "they are cheap", "they need no patience"], "Permitem observar eventos raros.", "Rare events can be observed."]
        ]
      ]
    },
    B2: {
      text: `
<h2>Forty years on Daphne Major: watching natural selection happen</h2>
<p>Charles Darwin's theory of natural selection rested on a powerful but, for a long time, largely indirect argument. Variation exists within populations; some of it is heritable; and individuals whose traits suit their environment leave more offspring. Darwin himself assumed that the resulting changes accumulated too slowly to be witnessed directly. Among the most compelling evidence that he was too pessimistic on this point comes, fittingly, from the finches of the Galápagos that bear his name.</p>
<p>In 1973, Peter and Rosemary Grant, a husband-and-wife team of evolutionary biologists, began working on Daphne Major, a barren volcanic cone of less than half a square kilometre. Its small size and isolation made it ideal: virtually every bird could be caught, banded, weighed and measured, and its offspring traced from one generation to the next. The Grants and their students also catalogued the island's seeds — their abundance, size and hardness — so that changes in the birds could be linked to changes in their food supply.</p>
<p>The decisive test came in 1977. A severe drought sharply reduced seed production, and the medium ground finches quickly exhausted the small, soft seeds. What remained were large, woody seeds, notably those of <i>Tribulus cistoides</i>, which only birds with deep, powerful beaks could crack open. The population collapsed — by some estimates, around 85 percent of the birds died — and the survivors were disproportionately large-beaked. Because the Grants had measured parents and offspring for years, they knew that beak depth is strongly heritable. Sure enough, the generation hatched after the drought had beaks measurably deeper than the pre-drought average, very close to what the strength of selection had predicted.</p>
<p>Subsequent decades added important nuances. Unusually wet years in the early 1980s favoured small seeds, and selection shifted towards smaller beaks. Most strikingly, during a drought in 2003–2005, the medium ground finch evolved smaller beaks — the opposite of 1977 — because the large ground finch, which had colonized the island in 1982, now monopolized the biggest seeds, leaving the medium species to depend on smaller ones. This shift, known as character displacement, had long been inferred from comparisons between species; on Daphne Major it was observed as it happened. The Grants' work, popularized in Jonathan Weiner's Pulitzer Prize-winning book <i>The Beak of the Finch</i>, showed that evolution is not only a historical process but an ongoing, measurable one, capable of reversing course as conditions change.</p>`,
      vocab: [["heritable", "hereditário, herdável"], ["trait", "traço, característica"], ["offspring", "prole, descendentes"], ["to witness", "testemunhar"], ["compelling", "convincente"], ["fittingly", "apropriadamente"], ["barren", "árido, estéril"], ["cone", "cone"], ["isolation", "isolamento"], ["to trace", "rastrear"], ["to catalogue", "catalogar"], ["to exhaust", "esgotar"], ["woody", "lenhoso"], ["disproportionately", "desproporcionalmente"], ["to hatch", "eclodir, nascer (do ovo)"], ["to colonize", "colonizar"], ["to monopolize", "monopolizar"], ["character displacement", "deslocamento de caráter"], ["to infer", "inferir"], ["ongoing", "contínuo, em curso"]],
      task: {
        pt: `<p>Escreva de 150 a 200 palavras em inglês, em dois parágrafos.</p><ol><li>Explique por que os resultados de 1977 e de 2004 foram em direções opostas.</li><li>O trabalho dos Grant durou décadas. Por que estudos de longo prazo são tão valiosos — na ciência ou na sua área profissional? Dê um exemplo.</li></ol>`,
        en: `<p>Write 150 to 200 words in English, in two paragraphs.</p><ol><li>Explain why the results of 1977 and 2004 went in opposite directions.</li><li>The Grants' work lasted decades. Why are long-term studies so valuable — in science or in your professional field? Give an example.</li></ol>` },
      ex: [
        [
          ["Darwin's argument for natural selection was, for a long time, mostly ___.", ["indirect", "experimental", "mathematical"], "Indireto.", "Indirect."],
          ["Daphne Major was ideal because ___.", ["almost every bird could be caught and measured", "it had many species", "it was easy to reach"], "Quase toda ave podia ser medida.", "Almost every bird could be measured."],
          ["The Grants knew beak depth was strongly heritable because ___.", ["they had measured parents and offspring for years", "Darwin said so", "they guessed"], "Mediram pais e filhos por anos.", "They measured parents and offspring."],
          ["The new generation's beaks were very close to ___.", ["what the strength of selection had predicted", "the pre-drought average", "the large ground finch"], "O que a seleção previa.", "What selection predicted."],
          ["Character displacement on Daphne Major was ___.", ["observed as it happened", "only inferred", "never confirmed"], "Observado em tempo real.", "Observed as it happened."]
        ],
        { lines: [
            "Darwin's theory rested [[1]] a powerful argument.",
            "Individuals whose traits suit their environment leave [[2]] offspring.",
            "Some of the strongest evidence comes, fittingly, [[3]] the finches that bear his name.",
            "Its small size made it ideal: virtually every bird [[4]] be caught.",
            "Changes in the birds could be linked [[5]] changes in their food supply.",
            "Only birds with deep beaks could crack them [[6]].",
            "[[7]] enough, the next generation had deeper beaks.",
            "Evolution is capable [[8]] reversing course."
          ],
          answers: { 1: "on", 2: "more", 3: "from", 4: "could", 5: "to", 6: "open", 7: "Sure", 8: "of" },
          why: {
            1: ["Rest on.", "Rest on."],
            2: ["More offspring.", "More offspring."],
            3: ["Come from.", "Come from."],
            4: ["Could be caught.", "Could be caught."],
            5: ["Linked to.", "Linked to."],
            6: ["Crack open.", "Crack open."],
            7: ["Sure enough — como esperado.", "Sure enough."],
            8: ["Capable of.", "Capable of."]
          } },
        { lines: [
            "Beak depth is strongly [[1]].",
            "The Grants offered the most [[2]] evidence.",
            "Daphne Major is a [[3]] volcanic cone.",
            "The survivors were [[4]] large-beaked.",
            "The large ground finch [[5]] the island in 1982.",
            "Evolution is an [[6]] process."
          ],
          hint: { 1: "HERITAGE", 2: "COMPEL", 3: "BARRENNESS", 4: "PROPORTION", 5: "COLONY", 6: "GO" },
          answers: { 1: "heritable", 2: "compelling", 3: "barren", 4: "disproportionately", 5: "colonized", 6: "ongoing" },
          why: {
            1: ["Adjetivo — heritable.", "Adjective — heritable."],
            2: ["Adjetivo -ing: compelling.", "-ing adjective: compelling."],
            3: ["Adjetivo — barren.", "Adjective — barren."],
            4: ["Dis- + proportion + -ately.", "Dis- + proportion + -ately."],
            5: ["Verbo colonize, passado — colonized.", "Verb — colonized."],
            6: ["On + going — ongoing.", "On + going — ongoing."]
          } },
        { lines: [
            ["Darwin's theory was based on a powerful argument.", "RESTED", "Darwin's theory [[1]] a powerful argument."],
            ["Darwin thought the changes were too slow to see directly.", "WITNESSED", "Darwin assumed the changes were too slow [[2]] directly."],
            ["The finches quickly used up all the small, soft seeds.", "EXHAUSTED", "The finches quickly [[3]], soft seeds."],
            ["As expected, the new generation had deeper beaks.", "SURE", "[[4]], the new generation had deeper beaks."],
            ["Evolution can reverse course.", "CAPABLE", "Evolution [[5]] reversing course."]
          ],
          answers: {
            1: ["rested on"],
            2: ["to be witnessed"],
            3: ["exhausted the small"],
            4: ["Sure enough"],
            5: ["is capable of"]
          },
          why: {
            1: ["Rest on.", "Rest on."],
            2: ["Too slow to be + particípio.", "Too slow to be + participle."],
            3: ["Exhaust — esgotar.", "Exhaust."],
            4: ["Sure enough.", "Sure enough."],
            5: ["Be capable of + -ing.", "Be capable of + -ing."]
          } }
      ]
    },
    C1: {
      text: `
<h2>The patience of evolution's observers: the Grants on Daphne Major</h2>
<p>Natural selection was, for most of its first century, a theory supported more by inference than by direct observation. Darwin marshalled an extraordinary range of evidence — from comparative anatomy and biogeography to the practices of pigeon breeders — but he regarded the process itself as imperceptibly gradual, visible only in its cumulative results. The twentieth century brought striking cases of rapid change, such as industrial melanism in moths, yet many were reconstructed after the fact. What the study of evolution lacked was a long-term, quantitative record of selection acting on a wild population, with the ecological causes measured alongside the biological effects.</p>
<p>Peter and Rosemary Grant supplied precisely that. Beginning in 1973, they returned annually to Daphne Major, a small, arid volcanic island in the Galápagos whose resident population of medium ground finches (<i>Geospiza fortis</i>) was small enough to be censused almost exhaustively. Each bird was banded and measured; pedigrees were assembled from nesting records; and the island's seed bank was quantified by size and hardness. These data allowed the Grants not only to document changes in morphology but to estimate the heritability of traits and the intensity of selection acting on them — the two quantities needed to predict an evolutionary response.</p>
<p>The drought of 1977 provided the first natural experiment. As small seeds ran out, survival came to depend on the ability to exploit the large, spiny fruits of <i>Tribulus cistoides</i>, which demand a deep, powerful beak. Mortality was severe, and it fell disproportionately on smaller-beaked individuals. Because beak dimensions proved highly heritable, the offspring of the survivors showed a measurable increase in mean beak depth — a shift close to that predicted from the heritability and selection estimates. Subsequent episodes complicated and enriched the picture. Exceptionally wet conditions in the early 1980s reversed the advantage, and during the drought of 2003–2005 the medium ground finch evolved smaller beaks, a change the Grants attributed to competition with the large ground finch, which had established a breeding population in 1982 and now dominated the supply of large seeds. Character displacement, previously inferred from static comparisons among island communities, had been observed in real time.</p>
<p>The broader significance of the project is methodological as much as substantive. It demonstrated that selection in nature can be strong, fluctuating and contingent on rare events — droughts, El Niño years, the arrival of a competitor — that only sustained observation can capture. It also underlined the value of a form of science that is increasingly difficult to fund: unglamorous, decades-long fieldwork, in which the decisive data may arrive only after years of apparently uneventful measurement. Evolution, the Grants showed, is not merely a story about the deep past but a process unfolding continuously, and visibly, to those patient enough to watch.</p>`,
      vocab: [["inference", "inferência"], ["to marshal", "reunir"], ["comparative anatomy", "anatomia comparada"], ["biogeography", "biogeografia"], ["imperceptibly", "imperceptivelmente"], ["industrial melanism", "melanismo industrial"], ["after the fact", "depois do ocorrido"], ["quantitative", "quantitativo"], ["arid", "árido"], ["to census", "recensear"], ["exhaustively", "exaustivamente"], ["pedigree", "genealogia"], ["seed bank", "banco de sementes"], ["morphology", "morfologia"], ["heritability", "herdabilidade"], ["spiny", "espinhoso"], ["mortality", "mortalidade"], ["mean", "média"], ["fluctuating", "flutuante"], ["contingent on", "dependente de"], ["uneventful", "sem acontecimentos"]],
      task: {
        pt: `<p>Escreva um ensaio curto, de 250 a 300 palavras, em inglês. Pergunta: a ciência de longo prazo, como o trabalho dos Grant, está cada vez mais difícil de financiar. Por que ela vale a pena? Como convencer financiadores (governos, empresas, universidades)?</p><p>Use o caso dos tentilhões, discuta ao menos um contra-argumento (por exemplo, custo e incerteza) e conclua com uma recomendação clara. Use registro formal.</p>`,
        en: `<p>Write a short essay of 250 to 300 words in English. Question: long-term science like the Grants' work is increasingly hard to fund. Why is it worthwhile? How would you persuade funders (governments, companies, universities)?</p><p>Use the finch case, address at least one counterargument (for example, cost and uncertainty) and end with a clear recommendation. Use a formal register.</p>` },
      about: "on why long-term scientific fieldwork is worth funding",
      ex: [
        [
          ["For most of its first century, natural selection was supported mainly by ___.", ["inference", "direct observation", "laboratory experiments"], "Inferência.", "Inference."],
          ["According to the author, many 20th-century cases of rapid change were ___.", ["reconstructed after the fact", "observed daily", "invented"], "Reconstruídos depois.", "Reconstructed after the fact."],
          ["The Grants could predict an evolutionary response because they estimated ___.", ["heritability and the intensity of selection", "only beak length", "the island's temperature"], "Herdabilidade e intensidade da seleção.", "Heritability and selection intensity."],
          ["In 1977, mortality fell disproportionately on ___.", ["smaller-beaked birds", "larger-beaked birds", "young birds only"], "Aves de bico menor.", "Smaller-beaked birds."],
          ["Before the Grants, character displacement had been inferred from ___.", ["static comparisons among communities", "laboratory finches", "fossils only"], "Comparações estáticas entre comunidades.", "Static comparisons."],
          ["The author suggests long-term fieldwork is ___.", ["valuable but increasingly hard to fund", "no longer necessary", "glamorous and well funded"], "Valiosa, mas difícil de financiar.", "Valuable but hard to fund."]
        ],
        { lines: [
            "It was a theory supported more by inference [[1]] by direct observation.",
            "He regarded the process [[2]] imperceptibly gradual.",
            "Many cases were reconstructed [[3]] the fact.",
            "The population was small enough [[4]] be censused almost exhaustively.",
            "Survival came [[5]] depend on exploiting large fruits.",
            "Mortality fell disproportionately [[6]] smaller-beaked individuals.",
            "The significance is methodological [[7]] much as substantive.",
            "Evolution is visible to those patient [[8]] to watch."
          ],
          answers: { 1: "than", 2: "as", 3: "after", 4: "to", 5: "to", 6: "on", 7: "as", 8: "enough" },
          why: {
            1: ["More X than Y.", "More X than Y."],
            2: ["Regard X as Y.", "Regard X as Y."],
            3: ["After the fact.", "After the fact."],
            4: ["Small enough to.", "Small enough to."],
            5: ["Come to + verbo — passar a.", "Come to + verb."],
            6: ["Fall on — recair sobre.", "Fall on."],
            7: ["As much as.", "As much as."],
            8: ["Patient enough to.", "Patient enough to."]
          } },
        { lines: [
            "Darwin saw the process as [[1]] gradual.",
            "The population was censused almost [[2]].",
            "They documented changes in [[3]].",
            "Beak dimensions proved highly [[4]].",
            "Selection in nature can be strong and [[5]].",
            "The decisive data may come after years of [[6]] measurement."
          ],
          hint: { 1: "PERCEIVE", 2: "EXHAUST", 3: "MORPHOLOGICAL", 4: "HERITABILITY", 5: "FLUCTUATE", 6: "EVENT" },
          answers: { 1: "imperceptibly", 2: "exhaustively", 3: "morphology", 4: "heritable", 5: "fluctuating", 6: "uneventful" },
          why: {
            1: ["Im- + percept + -ibly — imperceptibly.", "Im- + percept + -ibly."],
            2: ["Advérbio — exhaustively.", "Adverb — exhaustively."],
            3: ["Substantivo — morphology.", "Noun — morphology."],
            4: ["Adjetivo — heritable.", "Adjective — heritable."],
            5: ["Adjetivo -ing: fluctuating.", "-ing adjective: fluctuating."],
            6: ["Un- + event + -ful — uneventful.", "Un- + event + -ful."]
          } },
        { lines: [
            ["The theory relied more on inference than on direct observation.", "SUPPORTED", "The theory was [[1]] than by direct observation."],
            ["Darwin thought the process was imperceptibly gradual.", "REGARDED", "Darwin [[2]] imperceptibly gradual."],
            ["Smaller-beaked birds died at a much higher rate.", "FELL", "Mortality [[3]] smaller-beaked birds."],
            ["Selection depends on rare events.", "CONTINGENT", "Selection [[4]] rare events."],
            ["Only patient observers can see evolution happening.", "ENOUGH", "Evolution is visible only to those [[5]] watch."]
          ],
          answers: {
            1: ["supported more by inference"],
            2: ["regarded the process as"],
            3: ["fell disproportionately on"],
            4: ["is contingent on"],
            5: ["patient enough to"]
          },
          why: {
            1: ["Supported more by X than by Y.", "Supported more by X than by Y."],
            2: ["Regard X as Y.", "Regard X as Y."],
            3: ["Fall disproportionately on.", "Fall disproportionately on."],
            4: ["Be contingent on.", "Be contingent on."],
            5: ["Adjetivo + enough to.", "Adjective + enough to."]
          } }
      ]
    }
  }
};
