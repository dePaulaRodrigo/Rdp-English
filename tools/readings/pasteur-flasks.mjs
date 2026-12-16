export default {
  set: "pasteur-flasks", area: "ciencia", icon: "🧪", order: 471, year: 1859,
  title: "The Flask with a Swan's Neck",
  sub: { pt: "Pasteur e o fim da geração espontânea (1859–1864)", en: "Pasteur and the end of spontaneous generation (1859–1864)" },
  sum: { pt: "Durante séculos, muita gente acreditou que a vida microscópica surgia sozinha em caldos e alimentos estragados. Por volta de 1860, Louis Pasteur criou um frasco de gargalo curvo, como o pescoço de um cisne, que deixava o ar entrar mas prendia a poeira. O caldo dentro dele não estragava. O experimento, simples e elegante, mudou a biologia e preparou o caminho para a teoria dos germes.", en: "For centuries, many people believed that microscopic life appeared on its own in broths and spoiled food. Around 1860, Louis Pasteur created a flask with a curved neck, like a swan's, that let air in but trapped dust. The broth inside did not spoil. The simple, elegant experiment changed biology and prepared the way for germ theory." },
  tags: ["science", "ciência", "biology", "biologia", "microbiology", "microbiologia", "Pasteur", "spontaneous generation", "geração espontânea", "experiment", "experimento", "germ theory", "teoria dos germes", "scientific method", "método científico"],
  pro: "scientist or science teacher",
  about: "about Pasteur's swan-neck flask experiment",
  vocabCheck: "Check my science vocabulary: tell me if any term would sound wrong or unusual to an English-speaking biologist, and suggest the standard term.",
  styleCheck: "Comment on register and style: point out phrases that sound unnatural, too informal or translated from Portuguese, and suggest how a science magazine would phrase them.",
  sources: [
    ["The middle years 1862–1877 (Institut Pasteur)", "https://www.pasteur.fr/en/institut-pasteur/history/middle-years-1862-1877"],
    ["Louis Pasteur — Spontaneous generation (Encyclopaedia Britannica)", "https://www.britannica.com/biography/Louis-Pasteur/Spontaneous-generation"],
    ["Pasteur Swan-Neck flask experiment (Memorial University of Newfoundland, Department of Biology)", "https://mun.ca/biology/scarr/4270_Pasteur_experiment.html"],
  ],
  levels: {
    A2: {
      text: `
<h2>Where do the little living things come from?</h2>
<p>If you leave soup on the table for a few days, it goes bad. Under a microscope, you can see millions of tiny living things in it. But where do they come from? For a long time, many scientists thought they appeared by themselves from the soup. This idea was called "spontaneous generation".</p>
<p>A French scientist, Louis Pasteur, didn't agree. He thought the tiny organisms came from the air, on small pieces of dust. Around 1860, he did a famous experiment to test his idea.</p>
<p>He put some broth, a kind of soup, in glass flasks. Then he heated the glass necks and bent them into a long S shape, like the neck of a swan. He boiled the broth to kill any living things inside. The end of the neck stayed open, so air could go in. But dust from the air stopped in the curve of the neck and didn't reach the broth.</p>
<p>The result? The broth stayed clean for a long time. But when Pasteur broke the neck, or tipped the flask so the broth touched the dust, the broth went bad quickly. This showed that the living things came from outside, not from the broth itself. Pasteur's experiment helped doctors understand germs and why cleaning is so important.</p>`,
      vocab: [["to go bad", "estragar"], ["microscope", "microscópio"], ["tiny", "minúsculo"], ["by themselves", "sozinhos"], ["to agree", "concordar"], ["organism", "organismo"], ["dust", "poeira"], ["broth", "caldo"], ["flask", "frasco"], ["neck", "pescoço, gargalo"], ["to bend", "curvar"], ["swan", "cisne"], ["to boil", "ferver"], ["curve", "curva"], ["germ", "germe, micróbio"]],
      task: {
        pt: `<p>Escreva de 3 a 5 frases em inglês sobre o texto. Responda: o que era a \"geração espontânea\"? O que Pasteur fez no experimento? O que você faz em casa para a comida não estragar?</p><p>Use o passado simples para o experimento e o presente simples para os seus hábitos.</p>`,
        en: `<p>Write 3 to 5 sentences in English about the text. Answer: what was "spontaneous generation"? What did Pasteur do in his experiment? What do you do at home to stop food from going bad?</p><p>Use the past simple for the experiment and the present simple for your habits.</p>` },
      ex: [
        [
          ["\"Spontaneous generation\" was the idea that tiny living things ___.", ["appeared by themselves", "came from the Moon", "came from animals only"], "Surgiam sozinhos.", "Appeared by themselves."],
          ["Pasteur thought the organisms came from ___.", ["dust in the air", "the glass", "the heat"], "Da poeira no ar.", "Dust in the air."],
          ["The flasks had necks shaped like ___.", ["a swan's neck", "a straight line", "a circle"], "Pescoço de cisne.", "A swan's neck."],
          ["Pasteur boiled the broth to ___.", ["kill living things inside", "make it tasty", "close the flask"], "Matar os seres vivos dentro.", "Kill living things inside."],
          ["When he broke the neck, the broth ___.", ["went bad quickly", "stayed clean forever", "turned into water"], "Estragou rápido.", "Went bad quickly."]
        ],
        [
          ["An instrument for seeing very small things is a ___.", ["microscope", "flask", "swan"], "Microscope — microscópio.", "Microscope."],
          ["Very, very small means ___.", ["tiny", "bent", "clean"], "Tiny — minúsculo.", "Tiny."],
          ["Small dry particles in the air are ___.", ["dust", "broth", "germs"], "Dust — poeira.", "Dust."],
          ["To heat water until it bubbles is to ___ it.", ["boil", "bend", "agree"], "Boil — ferver.", "Boil."],
          ["A glass bottle used in a laboratory is a ___.", ["flask", "neck", "curve"], "Flask — frasco.", "Flask."]
        ],
        { lines: [
            "Many people thought life appeared by [[1]] in soup.",
            "Pasteur put broth in glass [[2]] with curved necks.",
            "He [[3]] the broth to kill living things.",
            "Air could go in, but [[4]] stopped in the curve. The broth stayed [[5]]. When he broke the neck, it went [[6]]."
          ],
          bank: ["itself", "flasks", "boiled", "dust", "clean", "bad", "cups", "froze", "sweet"],
          answers: { 1: "itself", 2: "flasks", 3: "boiled", 4: "dust", 5: "clean", 6: "bad" },
          why: {
            1: ["By itself — sozinha.", "By itself."],
            2: ["Flasks — frascos.", "Flasks."],
            3: ["Boiled — ferveu.", "Boiled."],
            4: ["Dust — poeira.", "Dust."],
            5: ["Stayed clean — ficou limpo.", "Stayed clean."],
            6: ["Go bad — estragar.", "Go bad."]
          } },
        { id: "so-because", title: "Cause and Result: because, so",
          ipt: "Escolha a palavra correta. Because introduz a causa; so introduz o resultado.",
          ien: "Choose the correct word. Because introduces the cause; so introduces the result.",
          lines: [
            "The end of the neck was open, [[1]] air could go in.",
            "The broth stayed clean [[2]] dust stopped in the curve.",
            "He boiled the broth [[3]] he wanted to kill the organisms.",
            "The neck was broken, [[4]] dust reached the broth.",
            "Cleaning is important [[5]] germs are everywhere."
          ],
          opts: { 1: ["so", "because", "but"], 2: ["because", "so", "and"], 3: ["because", "so", "or"], 4: ["so", "because", "although"], 5: ["because", "so", "then"] },
          answers: { 1: "so", 2: "because", 3: "because", 4: "so", 5: "because" },
          why: {
            1: ["Resultado: so air could go in.", "Result: so."],
            2: ["Causa: because dust stopped.", "Cause: because."],
            3: ["Causa: because he wanted.", "Cause: because."],
            4: ["Resultado: so dust reached.", "Result: so."],
            5: ["Causa: because germs are everywhere.", "Cause: because."]
          } }
      ]
    },
    B1: {
      text: `
<h2>Pasteur's swan-neck flasks</h2>
<p>For more than two thousand years, people believed that some living things could arise from non-living matter. Flies seemed to come from rotting meat, and microscopic organisms appeared in any broth left exposed to the air. This idea, known as spontaneous generation, had been challenged before — the Italian scientists Francesco Redi and Lazzaro Spallanzani had shown that sealed or protected containers remained free of life — but its defenders always had a reply. Perhaps, they said, boiling and sealing destroyed some "vital force" in the air that life needed in order to form.</p>
<p>In 1859, Louis Pasteur, a French chemist who had been studying fermentation, decided to settle the question. He was convinced that microorganisms came from other microorganisms, carried on dust. To answer his critics, he needed an experiment in which the broth was exposed to ordinary air but not to dust.</p>
<p>His solution was the swan-neck flask. He placed a nutrient broth in a flask, heated the glass neck and drew it out into a long, downward-curving S shape, then boiled the broth to sterilize it. As it cooled, air flowed back in freely, but dust and microbes settled in the lowest bend of the neck and never reached the liquid. The broth remained clear. When he broke off the neck, or tilted the flask so that the broth touched the dirty bend, it quickly filled with microorganisms.</p>
<p>The experiment was so convincing that in 1862 the French Academy of Sciences awarded Pasteur the Alhumbert Prize. His main opponent, the naturalist Félix Pouchet, continued to report contradictory results, partly because the hay infusions he used contained heat-resistant spores — something that was only fully understood a few years later. Pasteur's work strengthened the idea that microbes cause fermentation, spoilage and many diseases, and it influenced practices such as pasteurization and antiseptic surgery.</p>`,
      vocab: [["to arise", "surgir"], ["matter", "matéria"], ["rotting", "em decomposição"], ["exposed", "exposto"], ["to challenge", "contestar"], ["sealed", "lacrado, selado"], ["vital force", "força vital"], ["chemist", "químico"], ["fermentation", "fermentação"], ["to settle a question", "resolver uma questão"], ["nutrient broth", "caldo nutritivo"], ["to sterilize", "esterilizar"], ["to settle", "assentar, depositar-se"], ["to tilt", "inclinar"], ["opponent", "oponente"], ["infusion", "infusão"], ["spore", "esporo"], ["spoilage", "deterioração"]],
      task: {
        pt: `<p>Escreva um parágrafo de 80 a 120 palavras em inglês. Explique, com as suas palavras, por que o gargalo curvo era a parte mais inteligente do experimento. Depois diga como o resultado de Pasteur ainda afeta o nosso dia a dia (cozinha, saúde, indústria).</p><p>Dica: use a voz passiva (\"the broth was boiled\", \"dust was trapped\").</p>`,
        en: `<p>Write a paragraph of 80 to 120 words in English. Explain, in your own words, why the curved neck was the cleverest part of the experiment. Then say how Pasteur's result still affects our daily lives (cooking, health, industry).</p><p>Tip: use the passive voice ("the broth was boiled", "dust was trapped").</p>` },
      ex: [
        [
          ["Defenders of spontaneous generation argued that boiling and sealing ___.", ["destroyed a vital force in the air", "were too expensive", "created new organisms"], "Destruíam uma força vital no ar.", "Destroyed a vital force."],
          ["Pasteur needed an experiment where the broth was exposed to ___.", ["air but not dust", "dust but not air", "neither air nor dust"], "Ar, mas não poeira.", "Air but not dust."],
          ["Dust and microbes settled ___.", ["in the lowest bend of the neck", "in the broth", "outside the flask"], "Na curva mais baixa do gargalo.", "In the lowest bend."],
          ["In 1862, Pasteur received ___.", ["the Alhumbert Prize", "the Nobel Prize", "a medal from Italy"], "O Prêmio Alhumbert.", "The Alhumbert Prize."],
          ["Pouchet got contradictory results partly because ___.", ["his hay infusions had heat-resistant spores", "he never boiled anything", "he used swan-neck flasks"], "Suas infusões tinham esporos resistentes.", "His infusions had resistant spores."]
        ],
        { title: "Laboratory Vocabulary in Context",
          lines: [
            "Microorganisms appeared in any broth left [[1]] to the air.",
            "Earlier scientists used [[2]] containers.",
            "Pasteur boiled the broth to [[3]] it.",
            "When he [[4]] the flask, the broth touched the dirty bend.",
            "Pouchet's hay infusions contained heat-resistant [[5]].",
            "Microbes cause fermentation and food [[6]]."
          ],
          bank: ["exposed", "sealed", "sterilize", "tilted", "spores", "spoilage", "decorate", "painted", "seeds"],
          answers: { 1: "exposed", 2: "sealed", 3: "sterilize", 4: "tilted", 5: "spores", 6: "spoilage" },
          why: {
            1: ["Exposed to — exposto a.", "Exposed to."],
            2: ["Sealed — lacrados.", "Sealed."],
            3: ["Sterilize — esterilizar.", "Sterilize."],
            4: ["Tilted — inclinou.", "Tilted."],
            5: ["Spores — esporos.", "Spores."],
            6: ["Spoilage — deterioração.", "Spoilage."]
          } },
        { lines: [
            "Some thought life could come from [[1]] matter.",
            "Pasteur was a [[2]] who studied fermentation.",
            "The broth remained [[3]] for months.",
            "The experiment was very [[4]].",
            "Pouchet's results were [[5]].",
            "Pasteur's work led to [[6]], a method of heating food."
          ],
          hint: { 1: "LIVE", 2: "CHEMISTRY", 3: "STERILIZE", 4: "CONVINCE", 5: "CONTRADICT", 6: "PASTEUR" },
          answers: { 1: "non-living", 2: "chemist", 3: "sterile", 4: "convincing", 5: "contradictory", 6: "pasteurization" },
          why: {
            1: ["Non- + living — non-living.", "Non- + living — non-living."],
            2: ["Pessoa: chemist.", "Person: chemist."],
            3: ["Adjetivo — sterile.", "Adjective — sterile."],
            4: ["Adjetivo -ing: convincing.", "-ing adjective: convincing."],
            5: ["Adjetivo de contradict — contradictory.", "Adjective — contradictory."],
            6: ["Substantivo — pasteurization.", "Noun — pasteurization."]
          } },
        [
          ["Leaving the neck open was important because ___.", ["critics could not say air was excluded", "it made the flask cheaper", "it let dust in"], "Os críticos não podiam dizer que o ar foi excluído.", "Critics couldn't say air was excluded."],
          ["Breaking the neck worked as ___.", ["a control showing the broth could still support life", "a way to clean the flask", "an accident"], "Um controle mostrando que o caldo ainda sustentava vida.", "A control."],
          ["The story of Pouchet shows that ___.", ["unknown factors can produce misleading results", "Pasteur was wrong", "hay is sterile"], "Fatores desconhecidos podem enganar.", "Unknown factors can mislead."],
          ["Pasteur's result supported practices like antiseptic surgery because it showed that ___.", ["microbes come from outside sources", "microbes are harmless", "air is dangerous"], "Micróbios vêm de fontes externas.", "Microbes come from outside."]
        ]
      ]
    },
    B2: {
      text: `
<h2>A bend in the glass: Pasteur and the end of spontaneous generation</h2>
<p>The belief that life could arise spontaneously from non-living matter had a long and respectable pedigree. Aristotle had endorsed it, and for centuries it seemed confirmed by everyday experience: maggots in meat, mould on bread, swarms of "animalcules" in any infusion left standing. Experimental challenges accumulated slowly. In the seventeenth century Francesco Redi showed that meat protected by gauze did not produce maggots, and in the eighteenth Lazzaro Spallanzani found that broths boiled and hermetically sealed remained lifeless. Yet defenders of spontaneous generation had a ready rejoinder: excluding air, they argued, might simply deprive matter of an essential ingredient for generating life.</p>
<p>By the late 1850s the controversy had sharpened. The naturalist Félix Pouchet published a vigorous defence of spontaneous generation in 1859, and the French Academy of Sciences offered a prize for experiments that would cast new light on the question. Louis Pasteur, a chemist whose work on fermentation had convinced him that microorganisms were the agents rather than the products of decay, took up the challenge. His task was to design an experiment that left the broth in contact with ordinary air while preventing airborne particles from reaching it.</p>
<p>The swan-neck flask achieved precisely that. Pasteur softened the neck of each flask in a flame and drew it into a long, sinuous curve, boiled the nutrient liquid inside, and left the end open. As the flask cooled, air was drawn back in, but dust and the microbes it carried were deposited on the moist walls of the lowest bend. The broth stayed clear indefinitely. If the neck was snapped off, or the flask tipped so that the liquid washed into the contaminated bend, microbial growth followed within days. The design neutralized his opponents' central objection, since air had never been excluded, while the controls showed that the broth itself remained perfectly capable of sustaining life.</p>
<p>Pasteur received the Academy's Alhumbert Prize in 1862, and in a celebrated lecture at the Sorbonne in 1864 he declared that the doctrine of spontaneous generation would never recover from the blow of this simple experiment. The debate did not end overnight: Pouchet's hay infusions, which contained bacterial spores able to survive boiling, kept producing apparently contradictory results until John Tyndall and others clarified the role of heat-resistant spores in the 1870s. But the logic of the swan-neck flask — isolate a single variable, anticipate the strongest objection, include the right controls — has made it one of the most admired experiments in the history of biology.</p>`,
      vocab: [["pedigree", "linhagem, tradição"], ["maggot", "larva de mosca"], ["mould", "mofo"], ["animalcule", "animálculo (microrganismo)"], ["gauze", "gaze"], ["hermetically sealed", "hermeticamente fechado"], ["rejoinder", "réplica"], ["to deprive", "privar"], ["vigorous", "vigoroso"], ["to cast light on", "esclarecer"], ["decay", "decomposição"], ["airborne", "transportado pelo ar"], ["sinuous", "sinuoso"], ["moist", "úmido"], ["indefinitely", "indefinidamente"], ["to snap off", "quebrar (com estalo)"], ["contaminated", "contaminado"], ["to neutralize", "neutralizar"], ["to sustain", "sustentar"], ["blow", "golpe"]],
      task: {
        pt: `<p>Escreva de 150 a 200 palavras em inglês, em dois parágrafos.</p><ol><li>Explique como o frasco de pescoço de cisne respondeu à principal objeção dos defensores da geração espontânea.</li><li>O texto resume a lógica do experimento em três regras (isolar uma variável, antecipar a objeção mais forte, usar controles). Aplique essas regras a um problema da sua área ou do dia a dia.</li></ol>`,
        en: `<p>Write 150 to 200 words in English, in two paragraphs.</p><ol><li>Explain how the swan-neck flask answered the main objection of the defenders of spontaneous generation.</li><li>The text sums up the experiment's logic in three rules (isolate a variable, anticipate the strongest objection, include controls). Apply these rules to a problem from your field or from everyday life.</li></ol>` },
      ex: [
        [
          ["Defenders of spontaneous generation argued that excluding air might ___.", ["remove an essential ingredient for life", "kill all microbes", "make broth taste better"], "Remover um ingrediente essencial.", "Remove an essential ingredient."],
          ["Pasteur believed microorganisms were ___ of decay.", ["the agents rather than the products", "the products rather than the agents", "unrelated to"], "Os agentes, não os produtos.", "The agents, not the products."],
          ["Dust was deposited ___.", ["on the moist walls of the lowest bend", "in the broth", "at the top of the flask"], "Nas paredes úmidas da curva mais baixa.", "On the moist walls of the bend."],
          ["The design neutralized the central objection because ___.", ["air had never been excluded", "the broth was frozen", "Pasteur used gauze"], "O ar nunca foi excluído.", "Air was never excluded."],
          ["Tyndall and others later clarified the role of ___.", ["heat-resistant spores", "swan necks", "vital forces"], "Esporos resistentes ao calor.", "Heat-resistant spores."]
        ],
        { lines: [
            "The belief had [[1]] long and respectable pedigree.",
            "Meat protected [[2]] gauze did not produce maggots.",
            "Excluding air might deprive matter [[3]] an essential ingredient.",
            "The Academy offered a prize for experiments that would cast new light [[4]] the question.",
            "Pasteur took [[5]] the challenge.",
            "The broth was left in contact [[6]] ordinary air.",
            "The broth remained perfectly capable [[7]] sustaining life.",
            "The doctrine would never recover [[8]] the blow of this experiment."
          ],
          answers: { 1: "a", 2: "by", 3: "of", 4: "on", 5: "up", 6: "with", 7: "of", 8: "from" },
          why: {
            1: ["Artigo indefinido: a long pedigree.", "Indefinite article: a long pedigree."],
            2: ["Passiva: protected by.", "Passive: protected by."],
            3: ["Deprive X of Y.", "Deprive X of Y."],
            4: ["Cast light on.", "Cast light on."],
            5: ["Take up a challenge.", "Take up a challenge."],
            6: ["In contact with.", "In contact with."],
            7: ["Capable of.", "Capable of."],
            8: ["Recover from.", "Recover from."]
          } },
        { lines: [
            "Spallanzani's broths were [[1]] sealed.",
            "Pouchet published a [[2]] defence of the idea.",
            "Pasteur drew the neck into a [[3]] curve.",
            "The broth stayed clear [[4]].",
            "Growth followed in the [[5]] flasks.",
            "The design [[6]] his opponents' objection."
          ],
          hint: { 1: "HERMETIC", 2: "VIGOUR", 3: "SINUOSITY", 4: "DEFINITE", 5: "CONTAMINATE", 6: "NEUTRAL" },
          answers: { 1: "hermetically", 2: ["vigorous", "vigourous"], 3: "sinuous", 4: "indefinitely", 5: "contaminated", 6: "neutralized" },
          why: {
            1: ["Advérbio — hermetically.", "Adverb — hermetically."],
            2: ["Adjetivo de vigour — vigorous.", "Adjective — vigorous."],
            3: ["Adjetivo — sinuous.", "Adjective — sinuous."],
            4: ["In- + definite + -ly — indefinitely.", "In- + definite + -ly."],
            5: ["Particípio — contaminated.", "Participle — contaminated."],
            6: ["Verbo neutralize, passado — neutralized.", "Verb neutralize, past — neutralized."]
          } },
        { lines: [
            ["Excluding air might take away an essential ingredient from matter.", "DEPRIVE", "Excluding air might [[1]] an essential ingredient."],
            ["The Academy wanted experiments that would clarify the question.", "LIGHT", "The Academy wanted experiments that would [[2]] the question."],
            ["Pasteur accepted the challenge.", "TOOK", "Pasteur [[3]] the challenge."],
            ["The broth could still sustain life perfectly well.", "CAPABLE", "The broth remained perfectly [[4]] life."],
            ["The doctrine would never get over the blow.", "RECOVER", "The doctrine would [[5]] the blow."]
          ],
          answers: {
            1: ["deprive matter of"],
            2: ["cast new light on", "cast light on", "throw light on", "shed light on"],
            3: ["took up"],
            4: ["capable of sustaining"],
            5: ["never recover from"]
          },
          why: {
            1: ["Deprive X of Y.", "Deprive X of Y."],
            2: ["Cast light on.", "Cast light on."],
            3: ["Take up.", "Take up."],
            4: ["Capable of + -ing.", "Capable of + -ing."],
            5: ["Recover from.", "Recover from."]
          } }
      ]
    },
    C1: {
      text: `
<h2>Designing out the objection: the swan-neck flask as a model experiment</h2>
<p>Scientific controversies are rarely settled by a single experiment, but some experiments acquire that reputation because of how decisively they reframe a debate. Louis Pasteur's swan-neck flasks belong in that category. Their importance lies less in any novel observation — that boiled broth protected from contamination remains sterile had been shown, in various forms, by Lazzaro Spallanzani a century earlier — than in the precision with which they disarmed the most persuasive argument of Pasteur's opponents.</p>
<p>By 1859, when the naturalist Félix Pouchet published a substantial treatise in favour of heterogenesis, the debate had reached an impasse. Advocates of spontaneous generation conceded that sealed, boiled infusions remained lifeless, but contended that sealing deprived the liquid of something in ordinary air — oxygen, or some subtler vital principle — without which generation could not occur. Every negative result could thus be attributed to the experimental conditions rather than to the absence of a phenomenon. The French Academy of Sciences, recognizing the stalemate, offered the Alhumbert Prize for work that might resolve it.</p>
<p>Pasteur's response was to redesign the apparatus so that the objection no longer applied. By heating the necks of his flasks and drawing them into long, downward-sloping curves, he created vessels open to the atmosphere yet effectively shielded from airborne particles, which settled in the moist lowest bend. After the contents were boiled, unheated air circulated freely, but the infusion remained clear for as long as the flask was left undisturbed. Crucially, the system contained its own controls: snapping off the neck, or tilting the flask so that the sterile liquid contacted the trapped dust, reliably produced microbial growth, demonstrating that the broth had lost none of its capacity to support life. The variable under test — the presence of particulate matter — had been isolated from the variable the opposition cared about, namely access to air.</p>
<p>The aftermath complicates the triumphal narrative. Pouchet and his allies continued to report growth in boiled hay infusions, and in this they were not merely mistaken: such infusions harbour bacterial spores capable of surviving prolonged boiling, a phenomenon clarified in the 1870s by John Tyndall and Ferdinand Cohn. Pasteur's success with other media was therefore real but partial, and the Academy's commission, sympathetic to his views, has been criticized for not pursuing the discrepancies more rigorously. Nevertheless, the conceptual achievement endures. In anticipating the strongest counterargument and building its refutation into the design, the swan-neck flask exemplifies what philosophers of science would later describe as a severe test — an experiment whose outcome would have been genuinely embarrassing had the hypothesis been false.</p>`,
      vocab: [["to reframe", "reformular"], ["to disarm", "desarmar"], ["heterogenesis", "heterogênese (geração espontânea)"], ["impasse", "impasse"], ["to concede", "admitir"], ["to contend", "sustentar, argumentar"], ["stalemate", "empate, impasse"], ["apparatus", "aparato"], ["vessel", "recipiente"], ["shielded", "protegido"], ["particulate matter", "material particulado"], ["triumphal", "triunfal"], ["to harbour", "abrigar"], ["prolonged", "prolongado"], ["medium (pl. media)", "meio de cultura"], ["commission", "comissão"], ["discrepancy", "discrepância"], ["to exemplify", "exemplificar"], ["severe test", "teste severo"], ["refutation", "refutação"]],
      task: {
        pt: `<p>Escreva um ensaio curto, de 250 a 300 palavras, em inglês. Pergunta: o que faz um experimento (ou um argumento) ser realmente convincente? Use o frasco de Pasteur e a ideia de \"antecipar a objeção mais forte\".</p><p>Considere a ressalva do texto sobre os esporos e a comissão simpática a Pasteur, discuta ao menos um contra-argumento e conclua com uma posição clara. Use registro formal.</p>`,
        en: `<p>Write a short essay of 250 to 300 words in English. Question: what makes an experiment (or an argument) truly convincing? Use Pasteur's flask and the idea of "anticipating the strongest objection".</p><p>Consider the text's caveat about spores and the sympathetic commission, address at least one counterargument and end with a clear position. Use a formal register.</p>` },
      about: "on what makes an experiment or argument truly convincing",
      ex: [
        [
          ["According to the author, the flasks' importance lies mainly in ___.", ["how precisely they disarmed the opponents' best argument", "a completely new observation", "their beauty"], "Desarmar o melhor argumento oposto.", "Disarming the best counterargument."],
          ["The impasse existed because negative results could be blamed on ___.", ["the experimental conditions", "Pasteur's nationality", "the Academy"], "As condições experimentais.", "The experimental conditions."],
          ["The system \"contained its own controls\" because ___.", ["breaking or tilting the flask produced growth", "it had two necks", "Pasteur repeated it daily"], "Quebrar ou inclinar produzia crescimento.", "Breaking or tilting produced growth."],
          ["Pouchet's hay infusions were problematic because ___.", ["they contained spores that survive boiling", "they were never boiled", "they had no nutrients"], "Tinham esporos resistentes à fervura.", "They had boil-resistant spores."],
          ["The Academy's commission has been criticized for ___.", ["not pursuing discrepancies rigorously", "rejecting Pasteur", "being too slow"], "Não investigar discrepâncias com rigor.", "Not pursuing discrepancies."],
          ["A \"severe test\" is one whose outcome would be ___ if the hypothesis were false.", ["genuinely embarrassing", "irrelevant", "identical"], "Realmente constrangedor.", "Genuinely embarrassing."]
        ],
        { lines: [
            "Controversies are rarely settled [[1]] a single experiment.",
            "Their importance lies less in any novel observation [[2]] in their precision.",
            "Advocates contended [[3]] sealing deprived the liquid of something.",
            "Negative results could [[4]] be attributed to the conditions.",
            "The infusion remained clear [[5]] long as the flask was undisturbed.",
            "The broth had lost none [[6]] its capacity to support life.",
            "In this they were not [[7]] mistaken.",
            "The outcome would have been embarrassing [[8]] the hypothesis been false."
          ],
          answers: { 1: "by", 2: "than", 3: "that", 4: "thus", 5: "as", 6: "of", 7: "merely", 8: "had" },
          why: {
            1: ["Passiva: settled by.", "Passive: settled by."],
            2: ["Less X than Y.", "Less X than Y."],
            3: ["Contend that.", "Contend that."],
            4: ["Thus — assim.", "Thus."],
            5: ["As long as.", "As long as."],
            6: ["None of.", "None of."],
            7: ["Not merely — não simplesmente.", "Not merely."],
            8: ["Condicional invertida: had the hypothesis been.", "Inverted conditional: had the hypothesis been."]
          } },
        { lines: [
            "The flasks reframed the debate [[1]].",
            "The debate had reached an [[2]].",
            "The vessels were [[3]] shielded from particles.",
            "His success was real but [[4]].",
            "The commission did not pursue the [[5]] rigorously.",
            "The flask [[6]] a severe test."
          ],
          hint: { 1: "DECISIVE", 2: "PASS", 3: "EFFECT", 4: "PART", 5: "DISCREPANT", 6: "EXAMPLE" },
          answers: { 1: "decisively", 2: "impasse", 3: "effectively", 4: "partial", 5: "discrepancies", 6: "exemplifies" },
          why: {
            1: ["Advérbio — decisively.", "Adverb — decisively."],
            2: ["Im- + passe — impasse.", "Im- + passe — impasse."],
            3: ["Advérbio — effectively.", "Adverb — effectively."],
            4: ["Adjetivo — partial.", "Adjective — partial."],
            5: ["Substantivo plural — discrepancies.", "Plural noun — discrepancies."],
            6: ["Verbo exemplify — exemplifies.", "Verb — exemplifies."]
          } },
        { lines: [
            ["Advocates admitted that sealed infusions remained lifeless.", "CONCEDED", "Advocates [[1]] infusions remained lifeless."],
            ["Every negative result could be blamed on the experimental conditions.", "ATTRIBUTED", "Every negative result [[2]] the experimental conditions."],
            ["The infusion stayed clear while the flask was not disturbed.", "LONG", "The infusion remained clear [[3]] the flask was left undisturbed."],
            ["The broth was still fully able to support life.", "NONE", "The broth had lost [[4]] capacity to support life."],
            ["If the hypothesis had been false, the outcome would have been embarrassing.", "HAD", "The outcome would have been embarrassing [[5]] false."]
          ],
          answers: {
            1: ["conceded that sealed", "conceded that sealed, boiled"],
            2: ["could be attributed to"],
            3: ["for as long as", "as long as"],
            4: ["none of its"],
            5: ["had the hypothesis been"]
          },
          why: {
            1: ["Concede that.", "Concede that."],
            2: ["Passiva: could be attributed to.", "Passive: could be attributed to."],
            3: ["For as long as.", "For as long as."],
            4: ["None of its.", "None of its."],
            5: ["Inversão: had the hypothesis been.", "Inversion: had the hypothesis been."]
          } }
      ]
    }
  }
};
