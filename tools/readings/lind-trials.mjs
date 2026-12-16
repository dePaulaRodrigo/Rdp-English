export default {
  set: "lind-trials", area: "medicina", icon: "🍋", order: 141, year: 1747,
  title: "Lemons at Sea: The First Clinical Trial",
  sub: { pt: "James Lind, o escorbuto (1747) e o nascimento do ensaio clínico", en: "James Lind, scurvy (1747) and the birth of the clinical trial" },
  sum: { pt: "Em 1747, a bordo do navio Salisbury, o cirurgião James Lind dividiu doze marinheiros com escorbuto em seis pares e deu um tratamento diferente a cada um. Só os que comeram laranjas e limões melhoraram depressa. O texto mostra por que esse experimento é considerado o primeiro ensaio clínico controlado e o que faltava nele para chegar ao ensaio randomizado moderno, de 1948.", en: "In 1747, aboard HMS Salisbury, the surgeon James Lind divided twelve sailors with scurvy into six pairs and gave each pair a different treatment. Only those who ate oranges and lemons recovered quickly. The text shows why this experiment is considered the first controlled clinical trial and what it lacked compared with the modern randomized trial of 1948." },
  tags: ["medicine", "medicina", "clinical trial", "ensaio clínico", "scurvy", "escorbuto", "James Lind", "randomized controlled trial", "evidence-based medicine", "medicina baseada em evidências", "vitamin C"],
  pro: "doctor",
  about: "about James Lind's scurvy experiment and clinical trials",
  vocabCheck: "Check my medical and research vocabulary: tell me if any term would sound wrong or unusual to an English-speaking doctor or researcher, and suggest the standard term.",
  styleCheck: "Comment on register and style: point out phrases that sound unnatural, too informal or translated from Portuguese, and suggest how a medical journal would phrase them.",
  sources: [
    ["The James Lind Library — Lind J (1753). A treatise of the scurvy", "https://www.jameslindlibrary.org/lind-j-1753/"],
    ["Tröhler, U. — Lind and scurvy: 1747 to 1795 (Journal of the Royal Society of Medicine, PMC)", "https://pmc.ncbi.nlm.nih.gov/articles/PMC1276007/"],
    ["CMAJ — Legumes, lemons and streptomycin: a short history of the clinical trial (PMC)", "https://pmc.ncbi.nlm.nih.gov/articles/PMC2612069/"],
    ["Chalmers, I. et al. — The advent of fair treatment allocation schedules in clinical trials (PMC)", "https://pmc.ncbi.nlm.nih.gov/articles/PMC3360533/"],
  ],
  levels: {
    A2: {
      text: `
<h2>Twelve sailors and some lemons</h2>
<p>Three hundred years ago, long journeys by ship were very dangerous. Many sailors got a disease called scurvy. Their gums bled, they felt very tired, and many of them died.</p>
<p>In 1747, James Lind was a surgeon on a British ship called the Salisbury. Many sailors on the ship had scurvy. Lind wanted to find the best treatment, so he did an experiment. He chose twelve sick sailors and put them in six pairs. All of them ate the same food, but each pair got a different extra treatment: cider, vinegar, sea water, a weak acid, a spicy paste, or two oranges and a lemon every day.</p>
<p>After six days, one of the sailors who ate the fruit was well enough to work again. The other sailors improved very little. Lind wrote a book about his experiment in 1753.</p>
<p>Today, we know that scurvy happens when people do not get enough vitamin C, and that oranges and lemons have a lot of it. Lind's experiment was very simple, but many doctors call it the first clinical trial: a test that compares treatments in groups of patients.</p>`,
      vocab: [["journey by ship", "viagem de navio"], ["sailor", "marinheiro"], ["disease", "doença"], ["scurvy", "escorbuto"], ["gums", "gengivas"], ["to bleed (bled)", "sangrar"], ["surgeon", "cirurgião"], ["treatment", "tratamento"], ["experiment", "experimento"], ["pair", "par, dupla"], ["to improve", "melhorar"], ["clinical trial", "ensaio clínico"]],
      task: {
        pt: `<p>Escreva de 3 a 5 frases em inglês sobre o texto. Responda: quem era James Lind? O que ele fez com os doze marinheiros? Qual tratamento funcionou?</p><p>Use o passado: <i>was, chose, ate, improved</i>.</p>`,
        en: `<p>Write 3 to 5 sentences in English about the text. Answer: who was James Lind? What did he do with the twelve sailors? Which treatment worked?</p><p>Use the past: <i>was, chose, ate, improved</i>.</p>` },
      ex: [
        [
          ["Scurvy was a common disease among ___.", ["sailors", "farmers", "children"], "O texto fala de marinheiros em viagens longas.", "The text talks about sailors on long journeys."],
          ["James Lind worked on a ship as a ___.", ["surgeon", "captain", "cook"], "Ele era o cirurgião do navio.", "He was the ship's surgeon."],
          ["Lind put the twelve sailors in six ___.", ["pairs", "rooms", "ships"], "Seis pares de dois marinheiros.", "Six pairs of two sailors."],
          ["All the sailors ate the same ___.", ["food", "fruit", "medicine"], "A comida era igual; só o tratamento extra mudava.", "The food was the same; only the extra treatment changed."],
          ["Oranges and lemons have a lot of ___.", ["vitamin C", "salt", "acid from the sea"], "Hoje sabemos que o escorbuto é falta de vitamina C.", "Today we know scurvy is a lack of vitamin C."]
        ],
        [
          ["A doctor who does operations is a ___.", ["surgeon", "sailor", "patient"], "Surgeon — cirurgião.", "Surgeon — a doctor who operates."],
          ["When a sick person gets better, he or she ___.", ["improves", "bleeds", "chooses"], "Improve — melhorar.", "Improve — get better."],
          ["A test to learn something new is an ___.", ["experiment", "illness", "journey"], "Experiment — experimento.", "Experiment — a scientific test."],
          ["The pink part of the mouth around the teeth is the ___.", ["gums", "lips", "tongue"], "Gums — gengivas.", "Gums — the skin around your teeth."],
          ["Something you give a patient to make him or her better is a ___.", ["treatment", "trial", "pair"], "Treatment — tratamento.", "Treatment — care to cure a disease."]
        ],
        { lines: [
            "Many [[1]] on long journeys got scurvy. In 1747, James Lind, a [[2]], did an experiment on a ship.",
            "He divided twelve sick sailors into six [[3]] and gave each pair a different [[4]].",
            "The sailors who ate oranges and [[5]] improved quickly. Today we know that scurvy is caused by a lack of vitamin [[6]]."
          ],
          bank: ["sailors", "surgeon", "pairs", "treatment", "lemons", "C", "doctors", "apples", "D"],
          answers: { 1: "sailors", 2: "surgeon", 3: "pairs", 4: "treatment", 5: "lemons", 6: "C" },
          why: {
            1: ["Os doentes eram marinheiros (sailors).", "The patients were sailors."],
            2: ["Lind era cirurgião (surgeon).", "Lind was a surgeon."],
            3: ["Seis pares (pairs) de dois.", "Six pairs of two."],
            4: ["Cada par recebia um tratamento diferente.", "Each pair got a different treatment."],
            5: ["Laranjas e limões — oranges and lemons.", "Oranges and lemons."],
            6: ["O escorbuto é falta de vitamina C.", "Scurvy is a lack of vitamin C."]
          } },
        { id: "comparatives", title: "Comparing the Treatments",
          ipt: "Escolha a forma certa do comparativo ou do superlativo em cada lacuna.",
          ien: "Choose the correct comparative or superlative form in each blank.",
          lines: [
            "The sailors who ate fruit got better [[1]] than the others.",
            "Oranges and lemons were the [[2]] treatment in the experiment.",
            "Sea water was [[3]] than fruit.",
            "Long journeys were [[4]] dangerous than short ones.",
            "Today, scurvy is much [[5]] than in Lind's time."
          ],
          opts: { 1: ["faster", "more fast", "fastest"], 2: ["best", "better", "goodest"], 3: ["worse", "badder", "worst"], 4: ["more", "most", "much"], 5: ["rarer", "more rare than", "rarest"] },
          answers: { 1: "faster", 2: "best", 3: "worse", 4: "more", 5: "rarer" },
          why: {
            1: ["Adjetivo curto: -ER — faster.", "Short adjective: -ER — faster."],
            2: ["Superlativo irregular de good — the best.", "Irregular superlative of good — the best."],
            3: ["Comparativo irregular de bad — worse.", "Irregular comparative of bad — worse."],
            4: ["Adjetivo longo: more + adjetivo — more dangerous.", "Long adjective: more + adjective — more dangerous."],
            5: ["Rare é curto: rarer (than vem depois).", "Rare is short: rarer (than comes after)."]
          } }
      ]
    },
    B1: {
      text: `
<h2>James Lind and the experiment that changed medicine</h2>
<p>For centuries, scurvy was the nightmare of long sea voyages. After a few weeks at sea, sailors became weak, their gums swelled and bled, old wounds opened again, and many died. Some historians believe that scurvy killed more sailors than all the naval battles of the age.</p>
<p>In 1747, the Scottish surgeon James Lind was serving on HMS Salisbury, a British warship. During a ten-week cruise, about 80 of its 350 sailors developed scurvy. Doctors at the time had many theories and many treatments, but nobody knew which ones worked. So, on 20 May 1747, Lind tried something new.</p>
<p>He chose twelve sailors whose cases were as similar as possible and divided them into six pairs. They all slept in the same place and ate the same basic diet. In addition, each pair received one of the treatments that were popular at the time: cider, a few drops of a weak acid, vinegar, sea water, a paste of spices, or two oranges and a lemon a day. The results were clear. The two sailors who ate citrus fruit recovered fastest, and one of them was fit for duty after only six days. The others improved little or not at all.</p>
<p>Lind published his results in 1753, but the Royal Navy did not give lemon juice to all its sailors until 1795. Lind himself did not fully understand why the fruit worked; vitamin C was only identified in the 1930s.</p>
<p>Still, his method was revolutionary. By comparing treatments in similar patients under the same conditions, he created a controlled trial. Today, 20 May is celebrated as International Clinical Trials Day.</p>`,
      vocab: [["nightmare", "pesadelo"], ["sea voyage", "viagem marítima"], ["to swell", "inchar"], ["wound", "ferida"], ["naval battle", "batalha naval"], ["warship", "navio de guerra"], ["cruise", "missão, cruzeiro (de um navio)"], ["basic diet", "dieta básica"], ["citrus fruit", "fruta cítrica"], ["to recover", "recuperar-se"], ["fit for duty", "apto para o serviço"], ["Royal Navy", "Marinha Real britânica"], ["controlled trial", "ensaio controlado"]],
      task: {
        pt: `<p>Escreva um parágrafo de 80 a 120 palavras em inglês. Explique, com as suas palavras, o que Lind fez de novo e por que o experimento dele é considerado o primeiro ensaio clínico controlado. Termine com a sua opinião: por que a Marinha demorou tanto para adotar o suco de limão?</p><p>Dica: use conectores como <i>because, so, however, as a result</i>.</p>`,
        en: `<p>Write a paragraph of 80 to 120 words in English. Explain, in your own words, what was new about Lind's experiment and why it is considered the first controlled clinical trial. End with your opinion: why did the Navy take so long to adopt lemon juice?</p><p>Tip: use linking words such as <i>because, so, however, as a result</i>.</p>` },
      ex: [
        [
          ["During the cruise, about ___ sailors developed scurvy.", ["80", "12", "350"], "Cerca de 80 dos 350 marinheiros.", "About 80 of the 350 sailors."],
          ["Lind chose sailors whose cases were ___.", ["as similar as possible", "very different", "the most serious"], "Ele escolheu casos parecidos, para comparar.", "He chose similar cases, so he could compare them."],
          ["One sailor who ate citrus fruit was fit for duty after ___.", ["six days", "six weeks", "one day"], "Um deles estava apto em seis dias.", "One was fit for duty after six days."],
          ["The Royal Navy gave lemon juice to all its sailors from ___.", ["1795", "1747", "1753"], "Só em 1795, quase 50 anos depois.", "Only in 1795, almost 50 years later."],
          ["Vitamin C was identified in the ___.", ["1930s", "1750s", "1790s"], "A vitamina C só foi identificada nos anos 1930.", "Vitamin C was only identified in the 1930s."]
        ],
        { title: "Research Vocabulary in Context",
          lines: [
            "Lind wanted to [[1]] six popular treatments.",
            "All the patients lived under the same [[2]] and ate the same diet.",
            "The two sailors who ate fruit [[3]] fastest.",
            "Lind [[4]] his results in a book in 1753.",
            "Because he compared similar patients, his experiment was a [[5]] trial.",
            "Today, clinical trials are the basis of [[6]] medicine."
          ],
          bank: ["compare", "conditions", "recovered", "published", "controlled", "evidence-based", "prescribe", "symptoms", "experimental"],
          answers: { 1: "compare", 2: "conditions", 3: "recovered", 4: "published", 5: "controlled", 6: "evidence-based" },
          why: {
            1: ["Compare treatments — comparar tratamentos.", "Compare treatments."],
            2: ["Under the same conditions — nas mesmas condições.", "Under the same conditions."],
            3: ["Recover — recuperar-se.", "Recover — get better."],
            4: ["Publish results — publicar resultados.", "Publish results."],
            5: ["Controlled trial — ensaio controlado.", "Controlled trial."],
            6: ["Evidence-based medicine — medicina baseada em evidências.", "Evidence-based medicine."]
          } },
        { lines: [
            "Scurvy made sailors very [[1]].",
            "Doctors had many theories, but there was no [[2]] about which treatment worked.",
            "The results of the experiment were very [[3]].",
            "The sailors who drank sea water showed no [[4]].",
            "Lind's method was truly [[5]].",
            "Clinical trials help doctors choose the most [[6]] treatment."
          ],
          hint: { 1: "WEAKNESS", 2: "AGREE", 3: "CLEARLY", 4: "IMPROVE", 5: "REVOLUTION", 6: "EFFECT" },
          answers: { 1: "weak", 2: "agreement", 3: "clear", 4: "improvement", 5: "revolutionary", 6: "effective" },
          why: {
            1: ["Adjetivo de weakness — weak.", "Adjective from weakness — weak."],
            2: ["Substantivo de agree: -MENT — agreement.", "Noun from agree: -MENT — agreement."],
            3: ["Adjetivo de clearly — clear.", "Adjective from clearly — clear."],
            4: ["Substantivo de improve: -MENT — improvement.", "Noun from improve: -MENT — improvement."],
            5: ["Adjetivo de revolution: -ARY — revolutionary.", "Adjective from revolution: -ARY — revolutionary."],
            6: ["Adjetivo de effect: -IVE — effective.", "Adjective from effect: -IVE — effective."]
          } },
        [
          ["The comparison between scurvy and naval battles shows that ___.", ["disease was a bigger danger than the enemy", "the Navy fought very few battles", "sailors were not afraid of scurvy"], "Mais mortes por escorbuto do que em batalhas.", "More deaths from scurvy than in battles."],
          ["Lind made all the patients sleep in the same place and eat the same diet so that ___.", ["only the treatment would be different", "they would not escape", "the experiment would be cheaper"], "Ele controlou as outras variáveis.", "He controlled the other variables."],
          ["The gap between 1753 and 1795 suggests that ___.", ["good evidence did not change practice quickly", "Lind's book was lost", "lemons were not available"], "Quatro décadas entre a publicação e a adoção.", "Four decades between publication and adoption."],
          ["The author calls the method \"revolutionary\" mainly because ___.", ["it compared treatments in a fair way", "it discovered vitamin C", "it used expensive fruit"], "O mérito está na comparação justa, não na explicação.", "The merit is the fair comparison, not the explanation."]
        ]
      ]
    },
    B2: {
      text: `
<h2>From the Salisbury to the randomized trial</h2>
<p>On 20 May 1747, aboard the British warship HMS Salisbury, the naval surgeon James Lind began an experiment that is now widely regarded as the first controlled clinical trial. Scurvy had broken out among the crew, as it did on most long voyages, and the medical literature offered a bewildering range of remedies, each backed by theory rather than evidence.</p>
<p>Lind selected twelve men whose symptoms were, in his words, as similar as he could have them. He housed them together, gave them a common diet and divided them into six pairs, each receiving a different daily supplement: a quart of cider, drops of "elixir of vitriol" (dilute sulfuric acid), vinegar, half a pint of sea water, a paste of garlic, mustard seed and other spices, or two oranges and one lemon. The citrus pair improved dramatically — one man was fit for duty within six days — while the remaining sailors showed little or no change, the cider drinkers faring slightly better than the rest.</p>
<p>What made the experiment remarkable was not its size but its logic. By holding the patients' conditions constant and varying only the treatment, Lind isolated the effect of each remedy. Nevertheless, the trial had obvious limitations by modern standards. It involved only two patients per arm, allocation was decided by Lind himself, and neither patients nor investigator were blinded. Nor did Lind grasp the full significance of his findings: in his 1753 <i>Treatise of the Scurvy</i>, citrus was one recommendation among many, and his attempt to preserve the juice by boiling it destroyed much of its active ingredient. The Royal Navy only issued lemon juice routinely in 1795.</p>
<p>The decisive methodological step came two centuries later. In 1948, the British Medical Research Council published a trial of streptomycin for pulmonary tuberculosis in which patients were allocated by random numbers kept concealed from the doctors enrolling them. Randomization removed the possibility that a doctor's judgment would determine who got the new drug. Together with blinding and adequate sample sizes, it became the foundation of the randomized controlled trial — the gold standard of evidence-based medicine.</p>`,
      vocab: [["to break out", "surgir, irromper (doença)"], ["bewildering", "desconcertante"], ["remedy", "remédio, tratamento"], ["to house", "alojar"], ["supplement", "suplemento"], ["dilute sulfuric acid", "ácido sulfúrico diluído"], ["to fare", "sair-se"], ["to hold constant", "manter constante"], ["arm (of a trial)", "braço (de um ensaio)"], ["allocation", "alocação"], ["blinded", "cego (mascarado)"], ["active ingredient", "princípio ativo"], ["to issue", "fornecer, distribuir"], ["pulmonary tuberculosis", "tuberculose pulmonar"], ["concealed", "ocultado, sigiloso"], ["to enroll", "recrutar, incluir (pacientes)"], ["sample size", "tamanho da amostra"], ["gold standard", "padrão-ouro"]],
      task: {
        pt: `<p>Escreva de 150 a 200 palavras em inglês, em dois parágrafos.</p><ol><li>Explique o que o experimento de Lind tinha de científico e quais eram as suas limitações.</li><li>Dê a sua opinião: na sua prática ou na sua formação, que tipo de evidência pesa mais nas decisões clínicas? Ensaios randomizados, experiência pessoal ou opinião de especialistas?</li></ol>`,
        en: `<p>Write 150 to 200 words in English, in two paragraphs.</p><ol><li>Explain what was scientific about Lind's experiment and what its limitations were.</li><li>Give your opinion: in your practice or training, what kind of evidence weighs most in clinical decisions? Randomized trials, personal experience or expert opinion?</li></ol>` },
      ex: [
        [
          ["In 1747, the treatments for scurvy were based mainly on ___.", ["theory", "large trials", "laboratory tests"], "Remedies backed by theory rather than evidence.", "Remedies backed by theory rather than evidence."],
          ["Lind chose men with similar symptoms in order to ___.", ["make the comparison fair", "save money", "please the captain"], "Casos parecidos tornam a comparação justa.", "Similar cases make the comparison fair."],
          ["Among the other treatments, the best results came from ___.", ["cider", "sea water", "vinegar"], "Os que tomaram sidra se saíram um pouco melhor que o resto.", "The cider drinkers fared slightly better than the rest."],
          ["One limitation of the trial was that ___.", ["Lind decided which patient got which treatment", "it lasted too long", "it had too many patients"], "A alocação foi decidida pelo próprio Lind.", "Allocation was decided by Lind himself."],
          ["Boiling the juice was a mistake because ___.", ["it destroyed much of the active ingredient", "it made the juice too sweet", "it was too expensive"], "A fervura destruiu boa parte do princípio ativo (vitamina C).", "Boiling destroyed much of the active ingredient (vitamin C)."],
          ["The main contribution of the 1948 trial was ___.", ["concealed random allocation", "the discovery of tuberculosis", "the use of citrus fruit"], "Alocação aleatória e sigilosa.", "Random, concealed allocation."]
        ],
        { lines: [
            "Lind's experiment is now widely regarded [[1]] the first controlled clinical trial.",
            "Scurvy had broken [[2]] among the crew.",
            "Each remedy was backed by theory rather [[3]] evidence.",
            "The cider drinkers fared slightly better [[4]] the rest.",
            "What made the experiment remarkable was not its size [[5]] its logic.",
            "[[6]] patients nor investigator were blinded.",
            "[[7]] did Lind grasp the full significance of his findings.",
            "Randomization removed the possibility that a doctor's judgment would determine who got the new drug, [[8]] made the comparison fairer."
          ],
          answers: { 1: "as", 2: "out", 3: "than", 4: "than", 5: "but", 6: "Neither", 7: "Nor", 8: "which" },
          why: {
            1: ["Be regarded as — ser considerado.", "Be regarded as — be considered."],
            2: ["Break out — surgir (doença, guerra, incêndio).", "Break out — start suddenly."],
            3: ["Rather than — em vez de.", "Rather than — instead of."],
            4: ["Comparativo + than.", "Comparative + than."],
            5: ["Not X but Y — não X, mas Y.", "Not X but Y."],
            6: ["Neither... nor — nem... nem.", "Neither... nor."],
            7: ["Nor no início da frase com inversão — nem.", "Nor at the start of a sentence, with inversion."],
            8: ["Which referindo-se à oração inteira.", "Which referring to the whole clause."]
          } },
        { lines: [
            "The range of remedies on offer was [[1]].",
            "Lind's [[2]] was to compare the remedies under identical conditions.",
            "The citrus pair improved [[3]].",
            "The trial had obvious [[4]] by modern standards.",
            "Patient [[5]] was decided by Lind himself.",
            "Random allocation became the [[6]] of the modern trial."
          ],
          hint: { 1: "BEWILDER", 2: "INTEND", 3: "DRAMA", 4: "LIMIT", 5: "ALLOCATE", 6: "FOUND" },
          answers: { 1: "bewildering", 2: "intention", 3: "dramatically", 4: "limitations", 5: "allocation", 6: "foundation" },
          why: {
            1: ["Adjetivo de bewilder: -ING — bewildering.", "Adjective from bewilder: -ING — bewildering."],
            2: ["Substantivo de intend: -TION — intention.", "Noun from intend: -TION — intention."],
            3: ["Advérbio de drama: -ATICALLY — dramatically.", "Adverb from drama: -ATICALLY — dramatically."],
            4: ["Substantivo plural de limit — limitations.", "Plural noun from limit — limitations."],
            5: ["Substantivo de allocate: -ION — allocation.", "Noun from allocate: -ION — allocation."],
            6: ["Substantivo de found (fundar) — foundation.", "Noun from found — foundation."]
          } },
        { lines: [
            ["Most experts consider Lind's experiment the first controlled trial.", "WIDELY", "Lind's experiment [[1]] the first controlled trial."],
            ["The other sailors hardly improved at all.", "LITTLE", "The other sailors showed [[2]] improvement."],
            ["The Navy did not issue lemon juice routinely until 1795.", "ONLY", "The Navy [[3]] lemon juice routinely in 1795."],
            ["Lind did not realize how important his findings were.", "SIGNIFICANCE", "Lind did not realize [[4]] his findings."],
            ["The doctors did not know the allocation in advance.", "KEPT", "The allocation [[5]] the doctors."]
          ],
          answers: {
            1: ["is widely regarded as", "is widely considered", "is widely seen as", "is widely considered to be"],
            2: ["little or no", "very little"],
            3: ["only issued", "only began to issue", "only started to issue", "only started issuing"],
            4: ["the significance of"],
            5: ["was kept secret from", "was kept hidden from", "was kept from"]
          },
          why: {
            1: ["Passiva com advérbio — is widely regarded as.", "Passive with an adverb — is widely regarded as."],
            2: ["Little or no + substantivo — pouca ou nenhuma.", "Little or no + noun."],
            3: ["Only + verbo + data substitui not... until.", "Only + verb + date replaces not... until."],
            4: ["The significance of — a importância de.", "The significance of — the importance of."],
            5: ["Keep something (secret) from someone — esconder de alguém.", "Keep something (secret) from someone."]
          } }
      ]
    },
    C1: {
      text: `
<h2>Fair tests of treatments: what Lind got right, and what he missed</h2>
<p>Few episodes in the history of medicine are invoked as often as James Lind's scurvy experiment, begun aboard HMS Salisbury on 20 May 1747. It is routinely cited as the first controlled clinical trial and commemorated each year on International Clinical Trials Day. Yet the episode is instructive less as a triumph than as a case study in how evidence is generated, interpreted and, all too often, ignored.</p>
<p>Lind's design was strikingly modern in one respect. Faced with a profusion of remedies for scurvy, each grounded in humoral theory, he selected twelve sailors whose cases were "as similar as I could have them", housed them together on a common diet and assigned pairs to six treatments then in vogue: cider, elixir of vitriol, vinegar, sea water, a spiced electuary and citrus fruit. By standardizing everything except the intervention, he ensured that any difference in outcome could plausibly be attributed to the treatment itself. The result was unambiguous: the two men given oranges and lemons recovered so rapidly that one was fit for duty within a week.</p>
<p>By contemporary standards, however, the trial would scarcely pass peer review. With two subjects per arm, it was grossly underpowered; allocation was at the investigator's discretion, leaving room for conscious or unconscious selection; and there was no blinding of either patients or assessor. More striking still is what Lind did with his result. His <i>Treatise of the Scurvy</i> (1753) buried the citrus finding among a mass of other observations, he continued to attribute scurvy partly to damp air and poor digestion, and the concentrated "rob" of lemon juice he devised was prepared by heating, which degraded the very substance responsible for the cure. The Admiralty did not make lemon juice a standard ration until 1795, the year after his death.</p>
<p>The methodological gap Lind left open was closed only in the twentieth century. The Medical Research Council's 1948 trial of streptomycin in pulmonary tuberculosis allocated patients according to random numbers held in sealed envelopes, so that no clinician could influence who received the drug. Concealed randomization, combined with blinding and samples large enough to detect plausible effects, now underpins the randomized controlled trial. Lind's legacy, then, is double-edged: he showed that treatments can be tested fairly, and his own career showed that a fair test, on its own, does not guarantee that its lesson will be learned.</p>`,
      vocab: [["to invoke", "invocar, citar"], ["to commemorate", "comemorar, homenagear"], ["case study", "estudo de caso"], ["profusion", "profusão, abundância"], ["humoral theory", "teoria humoral"], ["in vogue", "em voga"], ["electuary", "eletuário (pasta medicinal)"], ["to standardize", "padronizar"], ["outcome", "desfecho"], ["unambiguous", "inequívoco"], ["peer review", "revisão por pares"], ["underpowered", "com poder estatístico insuficiente"], ["at someone's discretion", "a critério de alguém"], ["assessor", "avaliador"], ["to degrade", "degradar"], ["ration", "ração"], ["sealed envelope", "envelope lacrado"], ["to underpin", "sustentar, embasar"], ["double-edged", "ambíguo, de dois gumes"]],
      task: {
        pt: `<p>Escreva um ensaio curto, de 250 a 300 palavras, em inglês. Pergunta: o experimento de Lind deve ser lembrado como o primeiro ensaio clínico ou como um alerta sobre a distância entre evidência e prática?</p><p>Apresente os méritos e as limitações do experimento, considere ao menos um contra-argumento e conclua com uma posição clara. Use registro formal.</p>`,
        en: `<p>Write a short essay of 250 to 300 words in English. Question: should Lind's experiment be remembered as the first clinical trial or as a warning about the gap between evidence and practice?</p><p>Present the strengths and limitations of the experiment, address at least one counterargument and end with a clear position. Use a formal register.</p>` },
      about: "on whether James Lind's experiment should be remembered as the first clinical trial or as a warning about the gap between evidence and practice",
      ex: [
        [
          ["The author suggests the episode is most valuable as ___.", ["a lesson about how evidence is produced and used", "a story of a heroic success", "proof that citrus cures every disease"], "Instructive less as a triumph than as a case study.", "Instructive less as a triumph than as a case study."],
          ["Lind's design was \"modern\" because ___.", ["only the intervention varied", "it used random numbers", "it was published in a journal"], "Ele padronizou tudo, menos a intervenção.", "He standardized everything except the intervention."],
          ["\"Grossly underpowered\" means that the trial ___.", ["had far too few patients to be reliable", "lacked electricity on board", "was led by an inexperienced doctor"], "Dois pacientes por braço: poder estatístico muito baixo.", "Two subjects per arm: very low statistical power."],
          ["According to the text, Lind's own interpretation of his result was ___.", ["confused and incomplete", "immediately accepted by the Admiralty", "identical to modern theory"], "Ele enterrou o achado e manteve outras causas.", "He buried the finding and kept other causes."],
          ["The 1948 trial used sealed envelopes so that ___.", ["clinicians could not influence allocation", "patients would feel safer", "the results would stay secret"], "Os médicos não podiam influenciar quem recebia o remédio.", "Clinicians could not influence who received the drug."],
          ["The author describes Lind's legacy as \"double-edged\" because ___.", ["his method was sound but his findings were not properly applied", "he made two discoveries", "his experiment harmed some sailors"], "Ele mostrou o teste justo, mas a lição não foi aprendida.", "He showed a fair test, but its lesson was not learned."]
        ],
        { lines: [
            "The episode is instructive less as a triumph [[1]] as a case study.",
            "Lind was faced [[2]] a profusion of remedies for scurvy.",
            "Any difference in outcome could plausibly be attributed [[3]] the treatment itself.",
            "The two men recovered [[4]] rapidly that one was fit for duty within a week.",
            "By contemporary standards, the trial would [[5]] pass peer review.",
            "More striking [[6]] is what Lind did with his result.",
            "Heating degraded the [[7]] substance responsible for the cure.",
            "A fair test, on [[8]] own, does not guarantee that its lesson will be learned."
          ],
          answers: { 1: "than", 2: "with", 3: "to", 4: "so", 5: ["scarcely", "hardly", "barely"], 6: "still", 7: "very", 8: "its" },
          why: {
            1: ["Less X than Y — menos X do que Y.", "Less X than Y."],
            2: ["Be faced with — deparar-se com.", "Be faced with — be confronted by."],
            3: ["Attribute something to — atribuir algo a.", "Attribute something to."],
            4: ["So + advérbio + that — tão... que.", "So + adverb + that."],
            5: ["Scarcely, hardly — mal, dificilmente.", "Scarcely, hardly — almost not."],
            6: ["More striking still — mais notável ainda.", "More striking still — even more striking."],
            7: ["The very + substantivo — justamente, exatamente.", "The very + noun — exactly that one."],
            8: ["On its own — por si só.", "On its own — by itself."]
          } },
        { lines: [
            "Lind's experiment is [[1]] cited as the first controlled trial.",
            "The result was [[2]]: citrus worked.",
            "Allocation left room for [[3]] selection.",
            "There was no blinding of the patients or the [[4]].",
            "Lind tried to [[5]] the conditions of all his patients.",
            "Concealed randomization now forms the [[6]] of the randomized controlled trial."
          ],
          hint: { 1: "ROUTINE", 2: "AMBIGUOUS", 3: "CONSCIOUS", 4: "ASSESS", 5: "STANDARD", 6: "BASE" },
          answers: { 1: "routinely", 2: "unambiguous", 3: "unconscious", 4: "assessor", 5: ["standardize", "standardise"], 6: "basis" },
          why: {
            1: ["Advérbio de routine: -LY — routinely.", "Adverb from routine: -LY — routinely."],
            2: ["Prefixo un- — unambiguous.", "The prefix un- — unambiguous."],
            3: ["Prefixo un- — unconscious (inconsciente).", "The prefix un- — unconscious."],
            4: ["Substantivo de pessoa: assess + -OR — assessor.", "Person noun: assess + -OR — assessor."],
            5: ["Verbo de standard: -IZE — standardize.", "Verb from standard: -IZE — standardize."],
            6: ["Substantivo de base — basis (form the basis of).", "Noun from base — basis (form the basis of)."]
          } },
        { lines: [
            ["People often cite Lind's experiment as the first controlled trial.", "ROUTINELY", "Lind's experiment [[1]] the first controlled trial."],
            ["Lind made sure that only the intervention differed.", "EXCEPT", "Lind standardized [[2]] intervention."],
            ["The investigator decided the allocation.", "DISCRETION", "Allocation was [[3]] the investigator."],
            ["Lind still believed damp air partly caused scurvy.", "CONTINUED", "Lind [[4]] scurvy partly to damp air."],
            ["Lemon juice became a standard ration only in 1795.", "UNTIL", "Lemon juice [[5]] a standard ration until 1795."]
          ],
          answers: {
            1: ["is routinely cited as"],
            2: ["everything except the", "everything except for the"],
            3: ["at the discretion of", "left to the discretion of"],
            4: ["continued to attribute", "continued attributing"],
            5: ["did not become", "didn't become", "was not made", "wasn't made"]
          },
          why: {
            1: ["Passiva com advérbio — is routinely cited as.", "Passive with an adverb — is routinely cited as."],
            2: ["Everything except — tudo menos.", "Everything except."],
            3: ["At the discretion of — a critério de.", "At the discretion of."],
            4: ["Continue to + verbo — continuar a.", "Continue to + verb."],
            5: ["Not... until — só (em uma data).", "Not... until — only at that date."]
          } }
      ]
    }
  }
};
