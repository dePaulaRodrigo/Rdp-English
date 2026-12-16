export default {
  set: "eight-glasses", area: "saude", icon: "💧", order: 441, year: 1945,
  title: "Eight Glasses a Day?",
  sub: { pt: "De onde veio a regra dos oito copos de água — e o que a ciência diz", en: "Where the eight-glasses-of-water rule came from — and what science says" },
  sum: { pt: "\"Beba pelo menos oito copos de água por dia\" é um dos conselhos de saúde mais repetidos do mundo. Em 2002, um especialista em rins procurou a origem da regra e encontrou uma recomendação de 1945 lida pela metade: a frase seguinte dizia que a maior parte dessa água já vem dos alimentos. O texto mostra o que se sabe hoje sobre hidratação — e em que situações é preciso beber mais.", en: "\"Drink at least eight glasses of water a day\" is one of the most repeated health tips in the world. In 2002, a kidney specialist looked for the origin of the rule and found a 1945 recommendation that had been read only halfway: the next sentence said most of that water already comes from food. The text shows what is known today about hydration — and when people do need to drink more." },
  tags: ["health", "saúde", "hydration", "hidratação", "water", "água", "nutrition", "nutrição", "eating habits", "hábitos alimentares", "health myths", "mitos de saúde", "8x8", "personal trainer"],
  pro: "nutritionist or personal trainer",
  about: "about hydration and the eight-glasses-of-water rule",
  vocabCheck: "Check my health and nutrition vocabulary: tell me if any term would sound wrong or unusual to an English-speaking nutritionist, and suggest the standard term.",
  styleCheck: "Comment on register and style: point out phrases that sound unnatural, too informal or translated from Portuguese, and suggest how a health publication would phrase them.",
  sources: [
    ["Valtin, H. — \"Drink at least eight glasses of water a day.\" Really? Is there scientific evidence for \"8 x 8\"? (American Journal of Physiology, 2002)", "https://geiselmed.dartmouth.edu/news/2002_h2/pdf/8x8.pdf"],
    ["Dartmouth Professor Finds No Scientific Evidence for '8 x 8' (Dartmouth Medical School, 2002)", "https://geiselmed.dartmouth.edu/news/2002_h2/08aug2002_water.shtml"],
    ["Fact or Fiction?: You Must Drink 8 Glasses of Water Daily (Scientific American)", "https://www.scientificamerican.com/article/fact-or-fiction-you-must-drink-8-glasses-of-water-daily/"],
    ["The Science of Hydration (The Physiologist Magazine, American Physiological Society, 2021)", "https://physiology.org/publications/news/the-physiologist-magazine/2021/july/the-science-of-hydration"],
  ],
  levels: {
    A2: {
      text: `
<h2>Do you really need eight glasses?</h2>
<p>Many people say: "Drink eight glasses of water every day." You can see this advice in magazines, on social media and on water bottles. But where does it come from?</p>
<p>In 2002, an American doctor, Heinz Valtin, decided to look for the answer. He was a specialist in kidneys. He read many studies and talked to nutritionists. He didn't find any scientific study that said healthy people need exactly eight glasses of water a day.</p>
<p>He found something interesting from 1945. An American group of experts said that people need about 2.5 liters of water a day. But the next sentence said that most of this water is already in our food. Many people forgot that second sentence! Fruit, vegetables, soup, milk, coffee and tea also give us water.</p>
<p>So, how much should you drink? For most healthy people, thirst is a good guide: drink when you are thirsty. But some people need more water: people who exercise a lot, people who work in hot places, and older people, who don't always feel thirsty. If you are sick, ask a doctor.</p>`,
      vocab: [["advice", "conselho"], ["bottle", "garrafa"], ["specialist", "especialista"], ["kidney", "rim"], ["study", "estudo"], ["nutritionist", "nutricionista"], ["healthy", "saudável"], ["exactly", "exatamente"], ["expert", "especialista, perito"], ["liter", "litro"], ["vegetables", "legumes, verduras"], ["thirst", "sede"], ["thirsty", "com sede"], ["guide", "guia"], ["sick", "doente"]],
      task: {
        pt: `<p>Escreva de 3 a 5 frases em inglês sobre o texto. Responda: de onde veio a regra dos oito copos? Que alimentos e bebidas também nos dão água? Quanta água você bebe por dia? Você sente sede com frequência?</p><p>Use o presente simples e <i>some / most / many</i>.</p>`,
        en: `<p>Write 3 to 5 sentences in English about the text. Answer: where did the eight-glasses rule come from? What food and drinks also give us water? How much water do you drink a day? Do you often feel thirsty?</p><p>Use the present simple and <i>some / most / many</i>.</p>` },
      ex: [
        [
          ["Heinz Valtin was a specialist in ___.", ["kidneys", "teeth", "eyes"], "Rins.", "Kidneys."],
          ["Valtin found ___ study saying people need exactly eight glasses.", ["no", "one famous", "many"], "Nenhum estudo.", "No study."],
          ["In 1945, experts said that most of the water we need ___.", ["is already in our food", "must come from bottles", "comes from coffee only"], "Já está nos alimentos.", "Is already in our food."],
          ["For most healthy people, a good guide is ___.", ["thirst", "the clock", "a phone app"], "A sede.", "Thirst."],
          ["Older people may need to pay attention because they ___.", ["don't always feel thirsty", "can't drink water", "need no water"], "Nem sempre sentem sede.", "They don't always feel thirsty."]
        ],
        [
          ["The feeling that you need to drink is ___.", ["thirst", "advice", "guide"], "Thirst — sede.", "Thirst."],
          ["A person who knows a lot about food and diet is a ___.", ["nutritionist", "kidney", "bottle"], "Nutritionist — nutricionista.", "Nutritionist."],
          ["Not sick, in good health, means ___.", ["healthy", "thirsty", "exactly"], "Healthy — saudável.", "Healthy."],
          ["Carrots and lettuce are ___.", ["vegetables", "liters", "studies"], "Vegetables — legumes e verduras.", "Vegetables."],
          ["When someone tells you what to do, they give you ___.", ["advice", "a kidney", "a liter"], "Advice — conselho.", "Advice."]
        ],
        { lines: [
            "Many people believe we need eight [[1]] of water a day.",
            "A doctor looked for [[2]] studies, but he didn't find any.",
            "A 1945 text said most of our water is already in our [[3]].",
            "For healthy people, [[4]] is a good guide. People who [[5]] a lot or work in [[6]] places need more water."
          ],
          bank: ["glasses", "scientific", "food", "thirst", "exercise", "hot", "plates", "cold", "sleep"],
          answers: { 1: "glasses", 2: "scientific", 3: "food", 4: "thirst", 5: "exercise", 6: "hot" },
          why: {
            1: ["Glasses — copos.", "Glasses."],
            2: ["Scientific studies.", "Scientific studies."],
            3: ["In our food.", "In our food."],
            4: ["Thirst — sede.", "Thirst."],
            5: ["Exercise a lot.", "Exercise a lot."],
            6: ["Hot places — lugares quentes.", "Hot places."]
          } },
        { id: "countable-uncountable", title: "How Much or How Many?",
          ipt: "Escolha a forma correta. Incontáveis (water, food, advice): how much, a lot of, a little. Contáveis no plural (glasses, liters): how many, many, a few.",
          ien: "Choose the correct form. Uncountable (water, food, advice): how much, a lot of, a little. Countable plurals (glasses, liters): how many, many, a few.",
          lines: [
            "[[1]] water do you drink every day?",
            "[[2]] glasses do you drink?",
            "Fruit contains [[3]] water.",
            "The doctor read [[4]] studies.",
            "He gave us some good [[5]]."
          ],
          opts: { 1: ["How much", "How many", "How"], 2: ["How many", "How much", "How lot"], 3: ["a lot of", "many", "a few"], 4: ["many", "much", "a little"], 5: ["advice", "advices", "an advice"] },
          answers: { 1: "How much", 2: "How many", 3: "a lot of", 4: "many", 5: "advice" },
          why: {
            1: ["Water é incontável: how much.", "Water is uncountable: how much."],
            2: ["Glasses é contável: how many.", "Glasses is countable: how many."],
            3: ["A lot of serve para incontáveis.", "A lot of works with uncountables."],
            4: ["Studies é contável: many.", "Studies is countable: many."],
            5: ["Advice é incontável: sem -s, sem an.", "Advice is uncountable: no -s, no an."]
          } }
      ]
    },
    B1: {
      text: `
<h2>The eight-glasses rule: a misunderstanding?</h2>
<p>"Drink at least eight glasses of water a day" — often called the "8 x 8" rule, for eight 8-ounce glasses, or roughly two liters — is repeated by fitness coaches, magazines and even some health professionals. In 2002, Heinz Valtin, a kidney specialist at Dartmouth Medical School in the United States, decided to find out whether the advice had any scientific basis. After searching the research literature and consulting nutritionists who specialize in thirst and drinking, he concluded that he could find no scientific studies supporting it for healthy adults living in a mild climate and doing little physical activity.</p>
<p>Valtin suggested that the rule might have started with a misreading. In 1945, the Food and Nutrition Board of the US National Research Council recommended about one milliliter of water for every calorie of food, which adds up to around two to two and a half liters a day. However, the following sentence stated that most of this quantity is contained in prepared foods. That sentence seems to have been forgotten, and the recommendation was repeated as if all of it had to come from drinking water.</p>
<p>In reality, our water comes from many sources. Fruits and vegetables are mostly water, and drinks such as milk, juice, tea and even coffee contribute to our daily intake. The body is also very good at regulating its water balance: when we need fluid, we feel thirsty, and the kidneys adjust how much water they eliminate.</p>
<p>This does not mean hydration is unimportant. Athletes, people working in hot environments, pregnant or breastfeeding women and older adults, whose sense of thirst can weaken, may need to pay closer attention to their fluid intake, and some medical conditions require specific guidance from a doctor. But for most healthy people, the simple advice is to drink when thirsty and with meals, rather than to count glasses.</p>`,
      vocab: [["roughly", "aproximadamente"], ["basis", "fundamento, base"], ["research literature", "literatura científica"], ["mild climate", "clima ameno"], ["misreading", "leitura equivocada"], ["to add up to", "somar"], ["quantity", "quantidade"], ["prepared foods", "alimentos preparados"], ["source", "fonte"], ["to contribute", "contribuir"], ["intake", "ingestão, consumo"], ["to regulate", "regular"], ["fluid", "líquido"], ["to adjust", "ajustar"], ["to eliminate", "eliminar"], ["breastfeeding", "que amamenta"], ["guidance", "orientação"]],
      task: {
        pt: `<p>Escreva um parágrafo de 80 a 120 palavras em inglês. Explique, com as suas palavras, como a regra dos oito copos pode ter surgido e por que a maioria das pessoas saudáveis não precisa contar copos. Depois cite dois grupos que precisam de mais atenção à hidratação e explique por quê.</p><p>Dica: use conectores como <i>however, in fact, as a result, for example</i>.</p>`,
        en: `<p>Write a paragraph of 80 to 120 words in English. Explain, in your own words, how the eight-glasses rule may have started and why most healthy people don't need to count glasses. Then mention two groups that need to pay more attention to hydration and explain why.</p><p>Tip: use linking words such as <i>however, in fact, as a result, for example</i>.</p>` },
      ex: [
        [
          ["\"8 x 8\" refers to ___.", ["eight 8-ounce glasses", "eight liters in eight hours", "eight meals a day"], "Oito copos de 8 onças.", "Eight 8-ounce glasses."],
          ["Valtin concluded that for healthy adults in a mild climate ___.", ["there was no scientific support for the rule", "the rule was essential", "they should drink four liters"], "Não havia base científica.", "There was no scientific support."],
          ["The 1945 recommendation was based on ___.", ["one milliliter per calorie of food", "body weight", "eight glasses"], "Um mililitro por caloria.", "One ml per calorie."],
          ["The forgotten sentence said that most of the water ___.", ["is contained in prepared foods", "must be mineral water", "should be drunk in the morning"], "Está nos alimentos preparados.", "Is in prepared foods."],
          ["Older adults may need closer attention because ___.", ["their sense of thirst can weaken", "their kidneys stop working", "they eat more fruit"], "A sensação de sede pode enfraquecer.", "Their thirst can weaken."]
        ],
        { title: "Nutrition Vocabulary in Context",
          lines: [
            "Valtin found no scientific [[1]] for the rule.",
            "The 1945 figure [[2]] up to about two and a half liters.",
            "Fruits and vegetables are important [[3]] of water.",
            "Tea and coffee also count toward our daily [[4]].",
            "The kidneys [[5]] how much water they eliminate.",
            "Some medical conditions need specific [[6]] from a doctor."
          ],
          bank: ["basis", "adds", "sources", "intake", "adjust", "guidance", "flavor", "takes", "prices"],
          answers: { 1: "basis", 2: "adds", 3: "sources", 4: "intake", 5: "adjust", 6: "guidance" },
          why: {
            1: ["Scientific basis — base científica.", "Scientific basis."],
            2: ["Add up to — somar.", "Add up to."],
            3: ["Sources — fontes.", "Sources."],
            4: ["Daily intake — consumo diário.", "Daily intake."],
            5: ["Adjust — ajustar.", "Adjust."],
            6: ["Guidance — orientação.", "Guidance."]
          } },
        { lines: [
            "The rule may have started with a [[1]] of the text.",
            "Valtin consulted nutritionists who [[2]] in thirst.",
            "Most people are [[3]] hydrated without counting glasses.",
            "Good [[4]] is important for athletes.",
            "The body [[5]] its water balance well.",
            "Thirst can become [[6]] in older adults."
          ],
          hint: { 1: "READ", 2: "SPECIAL", 3: "ADEQUATE", 4: "HYDRATE", 5: "REGULATION", 6: "WEAK" },
          answers: { 1: "misreading", 2: "specialize", 3: "adequately", 4: "hydration", 5: "regulates", 6: "weaker" },
          why: {
            1: ["Mis- + read + -ing — misreading.", "Mis- + read + -ing — misreading."],
            2: ["Verbo de special — specialize.", "Verb from special — specialize."],
            3: ["Advérbio de adequate — adequately.", "Adverb — adequately."],
            4: ["Substantivo de hydrate — hydration.", "Noun from hydrate — hydration."],
            5: ["Verbo regulate, 3ª pessoa — regulates.", "Verb regulate, 3rd person — regulates."],
            6: ["Comparativo de weak — weaker.", "Comparative of weak — weaker."]
          } },
        [
          ["The text suggests the 8 x 8 rule spread because ___.", ["people repeated half of a recommendation", "doctors tested it carefully", "it was a law"], "Repetiram metade de uma recomendação.", "Half a recommendation was repeated."],
          ["Valtin's conclusion was limited to healthy adults in a mild climate because ___.", ["heat and exercise increase water needs", "sick people need no water", "he only studied children"], "Calor e exercício aumentam a necessidade.", "Heat and exercise raise needs."],
          ["Coffee is mentioned to show that ___.", ["many drinks contribute to hydration", "coffee is unhealthy", "only water counts"], "Muitas bebidas contribuem.", "Many drinks contribute."],
          ["The main message for most healthy people is to ___.", ["drink when thirsty and with meals", "drink as much as possible", "avoid water during meals"], "Beber com sede e nas refeições.", "Drink when thirsty and with meals."]
        ]
      ]
    },
    B2: {
      text: `
<h2>Eight by eight: anatomy of a health myth</h2>
<p>Few pieces of health advice are as ubiquitous as the instruction to drink at least eight 8-ounce glasses of water a day. It appears on fitness apps and bottled-water labels, is repeated by trainers and wellness influencers, and has spawned an industry of reusable bottles marked with hourly targets. Yet when the physiologist Heinz Valtin of Dartmouth Medical School set out in 2002 to trace its origins and evaluate the evidence, he came up largely empty-handed. After an extensive search of the literature and consultations with specialists in thirst and fluid balance, he reported finding no scientific studies demonstrating that healthy adults in temperate climates, with modest levels of activity, needed to drink that amount.</p>
<p>Valtin's best guess about the rule's origin is instructive. In 1945 the US Food and Nutrition Board advised roughly one milliliter of water per calorie of food — about two to two and a half liters a day for a typical adult. Crucially, the very next sentence noted that most of this quantity is contained in prepared foods. Somewhere along the way, that qualification appears to have been dropped, and a figure for total water intake was reinterpreted as a minimum for drinking water alone. Later commentators added their own embellishments, including the claim that caffeinated drinks do not count — a view that more recent research has largely undermined, at least for habitual coffee and tea drinkers.</p>
<p>The physiology behind Valtin's skepticism is well established. Water reaches us not only from beverages but from food — fruit and vegetables can be more than 80 percent water — and from metabolism itself. Meanwhile, a finely tuned system involving thirst, hormones and the kidneys keeps the concentration of body fluids within a narrow range, prompting us to drink before any meaningful dehydration occurs and excreting the surplus when we drink more than we need.</p>
<p>None of this makes hydration trivial, and the myth's debunking should not be misread as advice to drink less. Requirements rise sharply with heat, altitude and prolonged exercise; thirst becomes a less reliable signal in older adults; and certain conditions, such as kidney stones, call for deliberately higher intake, while others, such as some heart and kidney diseases, require restriction under medical supervision. For athletes, overdrinking during long events can itself be dangerous, diluting blood sodium. The lesson for professionals is less "ignore water" than "individualize": general rules travel well, but bodies and circumstances differ.</p>`,
      vocab: [["ubiquitous", "onipresente"], ["to spawn", "gerar, dar origem a"], ["empty-handed", "de mãos vazias"], ["temperate", "temperado (clima)"], ["qualification", "ressalva"], ["along the way", "no caminho, ao longo do tempo"], ["embellishment", "enfeite, exagero"], ["to undermine", "minar, enfraquecer"], ["habitual", "habitual"], ["beverage", "bebida"], ["metabolism", "metabolismo"], ["finely tuned", "bem ajustado"], ["to prompt", "incentivar, provocar"], ["dehydration", "desidratação"], ["to excrete", "excretar"], ["surplus", "excedente"], ["debunking", "desmistificação"], ["altitude", "altitude"], ["kidney stone", "cálculo renal, pedra no rim"], ["to dilute", "diluir"], ["sodium", "sódio"]],
      task: {
        pt: `<p>Escreva de 150 a 200 palavras em inglês, em dois parágrafos.</p><ol><li>Explique como a regra dos oito copos parece ter surgido e por que a fisiologia não a sustenta para a maioria das pessoas saudáveis.</li><li>O texto termina com a ideia de \"individualizar\". Como um personal trainer ou nutricionista deveria orientar a hidratação de clientes diferentes?</li></ol>`,
        en: `<p>Write 150 to 200 words in English, in two paragraphs.</p><ol><li>Explain how the eight-glasses rule seems to have started and why physiology does not support it for most healthy people.</li><li>The text ends with the idea of "individualizing". How should a personal trainer or nutritionist advise different clients about hydration?</li></ol>` },
      ex: [
        [
          ["Valtin's search for evidence ended ___.", ["largely empty-handed", "with strong proof", "with a new rule"], "Praticamente de mãos vazias.", "Largely empty-handed."],
          ["The 1945 figure was reinterpreted as ___.", ["a minimum for drinking water alone", "total water from all sources", "a maximum limit"], "Um mínimo só de água bebida.", "A minimum of drinking water alone."],
          ["The claim that caffeinated drinks don't count has been ___.", ["largely undermined by recent research", "proven correct", "never studied"], "Enfraquecida por pesquisas recentes.", "Undermined by research."],
          ["The body's fluid balance is maintained by ___.", ["thirst, hormones and the kidneys", "willpower", "only the stomach"], "Sede, hormônios e rins.", "Thirst, hormones and kidneys."],
          ["For athletes in long events, a risk mentioned is ___.", ["overdrinking that dilutes blood sodium", "too much sleep", "eating fruit"], "Beber demais e diluir o sódio.", "Overdrinking diluting sodium."]
        ],
        { lines: [
            "Few pieces of advice are as ubiquitous [[1]] this one.",
            "Valtin set [[2]] in 2002 to trace its origins.",
            "He came [[3]] largely empty-handed.",
            "Somewhere [[4]] the way, that qualification was dropped.",
            "Fruit can be [[5]] than 80 percent water.",
            "The system prompts us to drink [[6]] any meaningful dehydration occurs.",
            "The debunking should not be misread [[7]] advice to drink less.",
            "The lesson is [[8]] \"ignore water\" than \"individualize\"."
          ],
          answers: { 1: "as", 2: "out", 3: "up", 4: "along", 5: "more", 6: "before", 7: "as", 8: "less" },
          why: {
            1: ["As ubiquitous as.", "As ubiquitous as."],
            2: ["Set out — propor-se.", "Set out."],
            3: ["Come up empty-handed.", "Come up empty-handed."],
            4: ["Along the way.", "Along the way."],
            5: ["More than.", "More than."],
            6: ["Before — antes que.", "Before."],
            7: ["Misread as.", "Misread as."],
            8: ["Less X than Y.", "Less X than Y."]
          } },
        { lines: [
            "The advice is [[1]] repeated.",
            "Later commentators added their own [[2]].",
            "Coffee drinkers are often [[3]] consumers.",
            "Thirst prompts us before [[4]] occurs.",
            "For healthy people, counting glasses is often [[5]].",
            "Thirst becomes a less [[6]] signal in older adults."
          ],
          hint: { 1: "WIDE", 2: "EMBELLISH", 3: "HABIT", 4: "HYDRATE", 5: "NECESSARY", 6: "RELY" },
          answers: { 1: "widely", 2: "embellishments", 3: "habitual", 4: "dehydration", 5: "unnecessary", 6: "reliable" },
          why: {
            1: ["Advérbio de wide — widely.", "Adverb from wide — widely."],
            2: ["Substantivo plural — embellishments.", "Plural noun — embellishments."],
            3: ["Adjetivo de habit — habitual.", "Adjective from habit — habitual."],
            4: ["De- + hydrate + -ion — dehydration.", "De- + hydrate + -ion — dehydration."],
            5: ["Un- + necessary — unnecessary.", "Un- + necessary — unnecessary."],
            6: ["Rely + -able — reliable.", "Rely + -able — reliable."]
          } },
        { lines: [
            ["Valtin found almost no evidence.", "EMPTY-HANDED", "Valtin [[1]]."],
            ["At some point, that qualification was dropped.", "ALONG", "Somewhere [[2]], that qualification was dropped."],
            ["Recent research has largely weakened that claim.", "UNDERMINED", "That claim [[3]] recent research."],
            ["People should not interpret the debunking as advice to drink less.", "MISREAD", "The debunking should not [[4]] advice to drink less."],
            ["Kidney stones require a deliberately higher intake.", "CALL", "Kidney stones [[5]] higher intake."]
          ],
          answers: {
            1: ["came up empty-handed", "came away empty-handed"],
            2: ["along the way"],
            3: ["has been largely undermined by", "has been undermined by"],
            4: ["be misread as"],
            5: ["call for a deliberately", "call for deliberately"]
          },
          why: {
            1: ["Come up empty-handed.", "Come up empty-handed."],
            2: ["Along the way.", "Along the way."],
            3: ["Passiva: has been undermined by.", "Passive: has been undermined by."],
            4: ["Be misread as.", "Be misread as."],
            5: ["Call for — exigir.", "Call for."]
          } }
      ]
    },
    C1: {
      text: `
<h2>Counting glasses: how a qualified recommendation became a universal rule</h2>
<p>Public health messaging favours rules that are simple, memorable and easy to follow, and few have achieved the cultural penetration of "8 x 8" — eight 8-ounce glasses of water a day. Its very precision lends it an air of scientific authority. When the physiologist Heinz Valtin examined that authority in a 2002 review, however, it proved strikingly hollow. Having combed the literature and consulted nutritionists specializing in thirst and fluid balance, he found no studies establishing that healthy adults in temperate conditions, engaged in light activity, required such a volume of drinking water, and some evidence suggesting that the advice could be counterproductive for particular groups.</p>
<p>The most plausible genealogy of the rule is a cautionary tale about the loss of qualifications in transmission. In 1945 the US Food and Nutrition Board proposed approximately one milliliter of water per calorie consumed, a figure that translates into two to two and a half liters a day for most adults. The recommendation was immediately followed by the observation that most of this quantity is contained in prepared foods. Detached from that sentence, the figure was recast as a target for drinking water, and in subsequent retellings it hardened into a minimum, acquired the stipulation that caffeinated beverages should be excluded, and became attached to an array of unproven benefits, from clearer skin to the "flushing out" of toxins.</p>
<p>The physiological picture that emerges from decades of research is less dramatic and more reassuring. Total water intake derives from beverages of all kinds, from food — which, in typical diets, supplies a substantial share — and from the oxidation of nutrients. Plasma osmolality is regulated within remarkably narrow limits by an integrated system of osmoreceptors, antidiuretic hormone and renal handling, with thirst serving as a sensitive behavioural trigger. For the healthy individual with access to water, the system is robust; habitual coffee and tea, contrary to popular belief, contribute meaningfully to hydration rather than depleting it.</p>
<p>The critique of "8 x 8" is nonetheless easily overextended. Fluid requirements vary widely with climate, altitude, body size and exertion; the thirst response blunts with age, making older adults vulnerable to dehydration; and clinical contexts range from conditions in which generous intake is protective, such as recurrent kidney stones, to those in which it must be restricted, such as advanced heart failure. In endurance sport, the excessive drinking once encouraged by the very culture of hydration has been linked to exercise-associated hyponatraemia, a potentially fatal dilution of blood sodium. The appropriate response for health professionals is therefore not to replace one universal rule with another, but to restore the qualifications that the original recommendation contained — and to recognize that what is lost when advice is simplified may be precisely what made it true.</p>`,
      vocab: [["penetration", "penetração, alcance"], ["hollow", "vazio, oco"], ["to comb", "vasculhar"], ["counterproductive", "contraproducente"], ["genealogy", "genealogia"], ["transmission", "transmissão"], ["detached from", "separado de"], ["to recast", "reformular"], ["to harden into", "endurecer, cristalizar-se em"], ["stipulation", "estipulação, exigência"], ["array", "conjunto, variedade"], ["to flush out", "eliminar, \"limpar\""], ["oxidation", "oxidação"], ["plasma osmolality", "osmolalidade plasmática"], ["osmoreceptor", "osmorreceptor"], ["antidiuretic hormone", "hormônio antidiurético"], ["renal", "renal"], ["to deplete", "esgotar, reduzir"], ["to overextend", "estender demais"], ["exertion", "esforço físico"], ["to blunt", "enfraquecer, embotar"], ["hyponatraemia", "hiponatremia"]],
      task: {
        pt: `<p>Escreva um ensaio curto, de 250 a 300 palavras, em inglês. Pergunta: \"O que se perde quando um conselho é simplificado pode ser justamente o que o tornava verdadeiro.\" Você concorda? Use o caso dos oito copos e pelo menos outro exemplo de conselho de saúde ou de treino simplificado demais.</p><p>Considere a vantagem das regras simples para a comunicação, discuta ao menos um contra-argumento e conclua com uma recomendação para profissionais de saúde. Use registro formal.</p>`,
        en: `<p>Write a short essay of 250 to 300 words in English. Question: "What is lost when advice is simplified may be precisely what made it true." Do you agree? Use the eight-glasses case and at least one other example of oversimplified health or training advice.</p><p>Consider the advantage of simple rules for communication, address at least one counterargument and end with a recommendation for health professionals. Use a formal register.</p>` },
      about: "on whether simplifying health advice can make it untrue",
      ex: [
        [
          ["The rule's precision gives it ___.", ["an air of scientific authority", "a commercial purpose", "legal force"], "Ar de autoridade científica.", "An air of scientific authority."],
          ["The author calls the rule's genealogy a cautionary tale about ___.", ["the loss of qualifications in transmission", "bottled water companies", "bad kidneys"], "A perda de ressalvas na transmissão.", "Lost qualifications in transmission."],
          ["Over time, the rule acquired ___.", ["unproven benefits like flushing out toxins", "stronger evidence", "official approval in 2002"], "Benefícios não comprovados.", "Unproven benefits."],
          ["According to the text, habitual coffee and tea ___.", ["contribute meaningfully to hydration", "cause dehydration", "should be excluded"], "Contribuem para a hidratação.", "Contribute to hydration."],
          ["Exercise-associated hyponatraemia is linked to ___.", ["excessive drinking in endurance sport", "too little salt in food", "drinking coffee"], "Beber em excesso em provas longas.", "Excessive drinking in endurance sport."],
          ["The author recommends that professionals ___.", ["restore the original qualifications", "create a new universal rule", "stop talking about water"], "Restaurar as ressalvas originais.", "Restore the qualifications."]
        ],
        { lines: [
            "Few rules have achieved the cultural penetration [[1]] \"8 x 8\".",
            "[[2]] combed the literature, he found no supporting studies.",
            "The recommendation was immediately followed [[3]] an important observation.",
            "Detached [[4]] that sentence, the figure was recast as a target.",
            "In later retellings it hardened [[5]] a minimum.",
            "Plasma osmolality is regulated [[6]] remarkably narrow limits.",
            "Coffee contributes to hydration rather [[7]] depleting it.",
            "The critique is, [[8]], easily overextended."
          ],
          answers: { 1: "of", 2: "Having", 3: "by", 4: "from", 5: "into", 6: "within", 7: "than", 8: ["nonetheless", "nevertheless", "however"] },
          why: {
            1: ["The penetration of.", "The penetration of."],
            2: ["Having + particípio.", "Having + participle."],
            3: ["Passiva: followed by.", "Passive: followed by."],
            4: ["Detached from.", "Detached from."],
            5: ["Harden into.", "Harden into."],
            6: ["Within limits.", "Within limits."],
            7: ["Rather than.", "Rather than."],
            8: ["Nonetheless — ainda assim.", "Nonetheless."]
          } },
        { lines: [
            "The advice could be [[1]] for some groups.",
            "Its authority proved [[2]] hollow.",
            "The rule acquired a [[3]] that caffeinated drinks did not count.",
            "The physiological picture is more [[4]].",
            "The thirst response becomes [[5]] with age.",
            "Excessive drinking can cause a [[6]] fatal condition."
          ],
          hint: { 1: "PRODUCE", 2: "STRIKE", 3: "STIPULATE", 4: "ASSURE", 5: "BLUNT", 6: "POTENTIAL" },
          answers: { 1: "counterproductive", 2: "strikingly", 3: "stipulation", 4: "reassuring", 5: "blunted", 6: "potentially" },
          why: {
            1: ["Counter- + productive — counterproductive.", "Counter- + productive — counterproductive."],
            2: ["Advérbio de striking — strikingly.", "Adverb — strikingly."],
            3: ["Substantivo de stipulate — stipulation.", "Noun from stipulate — stipulation."],
            4: ["Re- + assure + -ing — reassuring.", "Re- + assure + -ing — reassuring."],
            5: ["Particípio de blunt — blunted.", "Participle of blunt — blunted."],
            6: ["Advérbio de potential — potentially.", "Adverb — potentially."]
          } },
        { lines: [
            ["After he had searched the literature thoroughly, he found no studies.", "COMBED", "Having [[1]], he found no studies."],
            ["Once separated from that sentence, the figure became a target.", "DETACHED", "[[2]] sentence, the figure became a target."],
            ["Over time, the figure turned into a fixed minimum.", "HARDENED", "Over time, the figure [[3]] minimum."],
            ["It is easy to take the criticism too far.", "OVEREXTENDED", "The criticism [[4]]."],
            ["Habitual coffee helps hydration instead of reducing it.", "RATHER", "Habitual coffee contributes to hydration [[5]] it."]
          ],
          answers: {
            1: ["combed the literature"],
            2: ["Detached from that"],
            3: ["hardened into a fixed", "hardened into a"],
            4: ["is easily overextended", "can easily be overextended"],
            5: ["rather than reducing", "rather than depleting"]
          },
          why: {
            1: ["Comb the literature.", "Comb the literature."],
            2: ["Detached from.", "Detached from."],
            3: ["Harden into.", "Harden into."],
            4: ["Is easily overextended.", "Is easily overextended."],
            5: ["Rather than + -ing.", "Rather than + -ing."]
          } }
      ]
    }
  }
};
