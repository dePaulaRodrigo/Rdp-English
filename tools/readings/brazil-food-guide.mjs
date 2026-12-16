export default {
  set: "brazil-food-guide", area: "saude", icon: "🥗", order: 981, year: 2014,
  title: "Real Food First",
  sub: { pt: "O Guia Alimentar para a População Brasileira (2014) e os ultraprocessados", en: "The Dietary Guidelines for the Brazilian Population (2014) and ultra-processed foods" },
  sum: { pt: "Em 2014, o Ministério da Saúde publicou um guia alimentar diferente da maioria: em vez de falar de calorias e nutrientes, ele classifica os alimentos pelo grau de processamento e dá uma regra de ouro — preferir sempre alimentos in natura ou minimamente processados e preparações culinárias a alimentos ultraprocessados. O guia também fala de comer com atenção e em companhia. Ele foi elogiado no mundo todo e influenciou pesquisas e políticas públicas. O texto explica suas ideias principais.", en: "In 2014, Brazil's Ministry of Health published a dietary guide unlike most others: instead of talking about calories and nutrients, it classifies foods by their degree of processing and gives a golden rule — always prefer natural or minimally processed foods and home-made meals to ultra-processed products. The guide also talks about eating with attention and in company. It was praised around the world and influenced research and public policy. The text explains its main ideas." },
  tags: ["health", "saúde", "food", "alimentação", "nutrition", "nutrição", "ultra-processed foods", "ultraprocessados", "Brazil", "Brasil", "dietary guidelines", "guia alimentar", "NOVA", "cooking", "public health"],
  pro: "health professional",
  about: "about Brazil's dietary guidelines",
  vocabCheck: "Check my food and nutrition vocabulary: tell me if any term would sound wrong or unusual to an English-speaking nutritionist, and suggest the standard term.",
  styleCheck: "Comment on register and style: point out phrases that sound unnatural, too informal or translated from Portuguese, and suggest how a health publication would phrase them.",
  sources: [
    ["Monteiro et al. — Dietary guidelines to nourish humanity and the planet in the twenty-first century. A blueprint from Brazil, Public Health Nutrition (2015)", "https://resolve.cambridge.org/core/product/FDD994F83D72D8620C16C1956D08BB32/core-reader"],
    ["Epidemiologia e Serviços de Saúde — Ten years of the Dietary Guidelines for the Brazilian Population: history, science and policy (2025)", "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11970360/"],
    ["Georgetown Global Food Laws — Dietary Guidelines for the Brazilian Population", "https://globalfoodlaws.georgetown.edu/documents/dietary-guidelines-for-the-brazilian-population/"],
    ["Louzada & Gabe — Nova food classification system: a contribution from Brazilian epidemiology (2025)", "https://pmc.ncbi.nlm.nih.gov/articles/PMC12129239"],
  ],
  levels: {
    A2: {
      text: `
<h2>A different kind of food guide</h2>
<p>Many countries have official food guides. Usually, they talk about calories, proteins and vitamins. In 2014, Brazil's Ministry of Health published a new guide that was very different. Instead of numbers, it talked about real food and how people eat.</p>
<p>The guide puts food into groups. Some food is natural or almost natural, like rice, beans, fruit, vegetables, eggs and milk. Some food is "processed", like cheese, bread from a bakery or fish in a can. And some products are "ultra-processed": they are made in factories with many ingredients you don't have in your kitchen. Examples are soft drinks, packaged snacks, instant noodles and many sweets.</p>
<p>The guide's golden rule is simple: always prefer natural or minimally processed food and meals made at home to ultra-processed products. It also gives other advice: eat at regular times, eat slowly, eat with other people when you can, and learn to cook.</p>
<p>Experts around the world liked the guide. They said it was easy to understand and that it respected Brazilian food culture, like rice and beans. Many other countries now talk about ultra-processed food too.</p>`,
      vocab: [["official", "oficial"], ["food guide", "guia alimentar"], ["calorie", "caloria"], ["vitamin", "vitamina"], ["Ministry of Health", "Ministério da Saúde"], ["group", "grupo"], ["natural", "in natura, natural"], ["beans", "feijão"], ["vegetable", "legume, verdura"], ["bakery", "padaria"], ["can", "lata"], ["factory", "fábrica"], ["ingredient", "ingrediente"], ["soft drink", "refrigerante"], ["packaged snack", "salgadinho de pacote"], ["golden rule", "regra de ouro"], ["advice", "conselho"], ["to cook", "cozinhar"]],
      task: {
        pt: `<p>Escreva de 3 a 5 frases em inglês sobre o texto. Explique a regra de ouro do guia e dê exemplos de alimentos naturais e ultraprocessados que você conhece. Diga se você cozinha em casa.</p><p>Use o presente simples: <i>I eat, I cook, I prefer</i>.</p>`,
        en: `<p>Write 3 to 5 sentences in English about the text. Explain the guide's golden rule and give examples of natural and ultra-processed foods you know. Say if you cook at home.</p><p>Use the present simple: <i>I eat, I cook, I prefer</i>.</p>` },
      ex: [
        [
          ["Most food guides talk about ___.", ["calories, proteins and vitamins", "restaurants", "food prices"], "Calorias, proteínas e vitaminas.", "Calories, proteins and vitamins."],
          ["Brazil's 2014 guide talks mainly about ___.", ["real food and how people eat", "numbers", "sports"], "Comida de verdade e como as pessoas comem.", "Real food and how people eat."],
          ["Ultra-processed products are ___.", ["made in factories with many industrial ingredients", "fruit and vegetables", "made at home"], "Feitos em fábricas com muitos ingredientes industriais.", "Made in factories with many ingredients."],
          ["The guide's golden rule is to prefer ___.", ["natural food and home-made meals", "packaged snacks", "soft drinks"], "Comida natural e refeições caseiras.", "Natural food and home-made meals."],
          ["Experts liked that the guide ___.", ["respected Brazilian food culture", "banned all sweets", "was very long"], "Respeitava a cultura alimentar brasileira.", "It respected Brazilian food culture."]
        ],
        [
          ["A place where bread is made and sold is a ___.", ["bakery", "factory", "can"], "Bakery — padaria.", "Bakery."],
          ["A sweet drink with bubbles is a ___.", ["soft drink", "vitamin", "meal"], "Soft drink — refrigerante.", "Soft drink."],
          ["To prepare food with heat is to ___.", ["cook", "pack", "buy"], "Cook — cozinhar.", "Cook."],
          ["A recommendation about what to do is ___.", ["advice", "a calorie", "an ingredient"], "Advice — conselho.", "Advice."],
          ["A building where products are made is a ___.", ["factory", "kitchen", "bakery"], "Factory — fábrica.", "Factory."]
        ],
        { lines: [
            "Brazil's guide talks about real food, not [[1]].",
            "Rice and [[2]] are natural foods.",
            "Ultra-processed products are made in [[3]].",
            "They have many [[4]] you don't have at home.",
            "The guide's golden [[5]] is simple.",
            "It also says: learn to [[6]]."
          ],
          bank: ["calories", "beans", "factories", "ingredients", "rule", "cook", "cars", "kitchens", "drive"],
          answers: { 1: "calories", 2: "beans", 3: "factories", 4: "ingredients", 5: "rule", 6: "cook" },
          why: {
            1: ["Calories — calorias.", "Calories."],
            2: ["Rice and beans — arroz e feijão.", "Rice and beans."],
            3: ["Factories — fábricas.", "Factories."],
            4: ["Ingredients — ingredientes.", "Ingredients."],
            5: ["Golden rule — regra de ouro.", "Golden rule."],
            6: ["Cook — cozinhar.", "Cook."]
          } },
        { id: "countable-food", title: "Some, Any, A Lot Of",
          ipt: "Escolha a forma certa: some (afirmativas), any (negativas e perguntas) ou a lot of (muito/muitos).",
          ien: "Choose the correct form: some (positive sentences), any (negatives and questions) or a lot of (a large amount).",
          lines: [
            "I bought [[1]] fruit at the market.",
            "Do you have [[2]] beans at home?",
            "Soft drinks have [[3]] sugar.",
            "There isn't [[4]] milk in the fridge.",
            "We need [[5]] vegetables for dinner."
          ],
          opts: { 1: ["some", "any", "a"], 2: ["any", "some", "a"], 3: ["a lot of", "any", "a"], 4: ["any", "some", "a lot"], 5: ["some", "any", "an"] },
          answers: { 1: "some", 2: "any", 3: "a lot of", 4: "any", 5: "some" },
          why: {
            1: ["Afirmativa — some.", "Positive — some."],
            2: ["Pergunta — any.", "Question — any."],
            3: ["Grande quantidade — a lot of.", "Large amount — a lot of."],
            4: ["Negativa — any.", "Negative — any."],
            5: ["Afirmativa — some.", "Positive — some."]
          } }
      ]
    },
    B1: {
      text: `
<h2>Brazil's guide to eating well</h2>
<p>Most official dietary guidelines focus on nutrients: how much fat, sugar, protein or salt people should eat. Brazil took a different approach. The second edition of its Dietary Guidelines for the Brazilian Population, published by the Ministry of Health in 2014, organizes advice around the degree of processing of foods and around the way people eat.</p>
<p>The guide is based on a classification called NOVA, developed by researchers at the University of São Paulo led by Carlos Monteiro. It divides food into four groups. The first is natural or minimally processed foods, such as rice, beans, fruit, vegetables, meat, eggs and milk. The second is culinary ingredients, such as oil, salt and sugar, used to prepare meals. The third is processed foods, such as cheese, canned vegetables and fresh bread, which are made by adding salt, sugar or oil to natural foods. The fourth is ultra-processed products — industrial formulations such as soft drinks, packaged snacks, instant noodles and many ready meals, which often contain additives and ingredients rarely used in home cooking.</p>
<p>The guide summarizes its advice in a golden rule: always prefer natural or minimally processed foods and freshly made dishes and meals to ultra-processed foods. It also goes beyond food itself. It recommends eating regularly and with attention, in appropriate places and, whenever possible, in company. It encourages people to develop cooking skills, to plan their time for food and to be critical of food advertising.</p>
<p>The guide was widely praised by nutrition experts in other countries for being clear, practical and respectful of local food culture. Its focus on processing has influenced research around the world, where many studies have linked high consumption of ultra-processed foods with health problems. In Brazil, it has shaped public policies, including the rules for food served in public schools. Ten years after its publication, it is still considered one of the most innovative dietary guides in the world.</p>`,
      vocab: [["dietary guidelines", "guia alimentar"], ["nutrient", "nutriente"], ["approach", "abordagem"], ["edition", "edição"], ["degree of processing", "grau de processamento"], ["classification", "classificação"], ["minimally processed", "minimamente processado"], ["culinary ingredient", "ingrediente culinário"], ["canned", "enlatado"], ["industrial formulation", "formulação industrial"], ["ready meal", "refeição pronta"], ["additive", "aditivo"], ["freshly made", "feito na hora"], ["in company", "em companhia"], ["cooking skills", "habilidades culinárias"], ["food advertising", "publicidade de alimentos"], ["to praise", "elogiar"], ["consumption", "consumo"], ["public policy", "política pública"], ["innovative", "inovador"]],
      task: {
        pt: `<p>Escreva um parágrafo de 80 a 120 palavras em inglês. Explique, com as suas palavras, o que torna o guia brasileiro diferente dos outros. Termine com a sua opinião: qual recomendação do guia é a mais difícil de seguir no dia a dia de uma cidade grande? Por quê?</p><p>Dica: use conectores como <i>instead of, because, however, for example</i>.</p>`,
        en: `<p>Write a paragraph of 80 to 120 words in English. Explain, in your own words, what makes the Brazilian guide different from others. End with your opinion: which recommendation is the hardest to follow in everyday life in a big city? Why?</p><p>Tip: use linking words such as <i>instead of, because, however, for example</i>.</p>` },
      ex: [
        [
          ["Most dietary guidelines focus on ___.", ["nutrients", "cooking skills", "eating in company"], "Nutrientes.", "Nutrients."],
          ["The NOVA classification groups foods by ___.", ["degree of processing", "colour", "price"], "Grau de processamento.", "Degree of processing."],
          ["Cheese and fresh bread belong to the group of ___.", ["processed foods", "ultra-processed products", "culinary ingredients"], "Alimentos processados.", "Processed foods."],
          ["Besides food, the guide gives advice about ___.", ["how and where people eat", "exercise routines", "sleep"], "Como e onde as pessoas comem.", "How and where people eat."],
          ["In Brazil, the guide has influenced ___.", ["the rules for food in public schools", "car manufacturing", "tax rates"], "As regras da alimentação escolar.", "The rules for school food."]
        ],
        { title: "Food Vocabulary in Context",
          lines: [
            "The guide organizes advice around the degree of [[1]].",
            "Oil, salt and sugar are culinary [[2]].",
            "Ultra-processed products often contain [[3]].",
            "The guide recommends eating in [[4]] whenever possible.",
            "It encourages people to be critical of food [[5]].",
            "High [[6]] of ultra-processed foods is linked to health problems."
          ],
          bank: ["processing", "ingredients", "additives", "company", "advertising", "consumption", "price", "silence", "vitamins"],
          answers: { 1: "processing", 2: "ingredients", 3: "additives", 4: "company", 5: "advertising", 6: "consumption" },
          why: {
            1: ["Degree of processing.", "Degree of processing."],
            2: ["Culinary ingredients.", "Culinary ingredients."],
            3: ["Additives — aditivos.", "Additives."],
            4: ["In company — em companhia.", "In company."],
            5: ["Food advertising.", "Food advertising."],
            6: ["Consumption — consumo.", "Consumption."]
          } },
        { lines: [
            "The guide groups foods by how [[1]] they are.",
            "Its advice is clear and [[2]].",
            "Ultra-processed products are industrial [[3]].",
            "The guide [[4]] people to cook more.",
            "Experts gave the guide great [[5]].",
            "It is one of the most [[6]] guides in the world."
          ],
          hint: { 1: "PROCESS", 2: "PRACTICE", 3: "FORMULATE", 4: "COURAGE", 5: "PRAISE", 6: "INNOVATE" },
          answers: { 1: "processed", 2: "practical", 3: "formulations", 4: "encourages", 5: "praise", 6: "innovative" },
          why: {
            1: ["Particípio — processed.", "Past participle — processed."],
            2: ["Adjetivo — practical.", "Adjective — practical."],
            3: ["Substantivo plural — formulations.", "Plural noun — formulations."],
            4: ["En- + courages — encourages.", "En- + courages."],
            5: ["Substantivo — praise.", "Noun — praise."],
            6: ["Adjetivo — innovative.", "Adjective — innovative."]
          } },
        [
          ["Focusing on processing instead of nutrients makes the guide ___.", ["easier for ordinary people to use", "more technical", "only for doctors"], "Mais fácil para as pessoas comuns.", "Easier for ordinary people to use."],
          ["Advice about eating in company suggests that the guide sees food as ___.", ["also social and cultural", "only fuel", "a medicine"], "Também social e cultural.", "Also social and cultural."],
          ["Being critical of food advertising is important because ___.", ["ads often promote ultra-processed products", "ads are always false", "ads are illegal"], "Anúncios costumam promover ultraprocessados.", "Ads often promote ultra-processed products."],
          ["The guide's influence on research suggests that it ___.", ["introduced a useful new idea", "was ignored abroad", "contained errors"], "Introduziu uma ideia nova e útil.", "It introduced a useful new idea."]
        ]
      ]
    },
    B2: {
      text: `
<h2>Classifying food by processing</h2>
<p>For decades, official dietary advice in most countries has been framed in the language of nutrients — grams of fat, milligrams of sodium, percentages of daily energy. The approach is scientifically grounded but notoriously hard to apply at the supermarket or the dinner table. When Brazil's Ministry of Health published the second edition of its Dietary Guidelines for the Brazilian Population in 2014, it took a markedly different path, organizing its recommendations around the extent and purpose of food processing.</p>
<p>The guidelines draw on the NOVA classification developed by Carlos Monteiro and colleagues at the University of São Paulo. NOVA sorts foods into four groups: unprocessed or minimally processed foods, such as grains, legumes, fruit, vegetables, meat and milk; processed culinary ingredients, such as oils, salt and sugar; processed foods, made by adding those ingredients to natural foods, such as cheese, canned fish or freshly baked bread; and ultra-processed products — industrial formulations made largely from substances extracted or derived from foods, often combined with additives such as flavourings, colourings and emulsifiers, and designed to be convenient, durable and highly palatable.</p>
<p>From this framework comes the guide's golden rule: always prefer natural or minimally processed foods and freshly prepared dishes and meals to ultra-processed foods. Equally distinctive are its recommendations on how to eat — regularly, attentively, in appropriate environments and, where possible, with others — and its attention to the obstacles people face, from lack of time and cooking skills to the influence of advertising. Rather than prescribing quantities, it seeks to strengthen people's autonomy in making food choices.</p>
<p>The guide attracted international attention, and its classification has since been used in a large body of research, much of which has associated high consumption of ultra-processed foods with a range of chronic conditions. Not all scientists accept NOVA uncritically; some argue that its categories can be imprecise and that processing is only one dimension of food quality. Nonetheless, the Brazilian guidelines have shaped domestic policy, including school meal programmes, and have encouraged other countries to consider processing in their own advice — an unusual degree of influence for a national public health document.</p>`,
      vocab: [["to frame", "enquadrar, formular"], ["sodium", "sódio"], ["daily energy", "energia diária"], ["grounded", "fundamentado"], ["notoriously", "notoriamente"], ["extent", "grau, extensão"], ["to draw on", "basear-se em"], ["grain", "grão, cereal"], ["legume", "leguminosa"], ["substance", "substância"], ["to extract", "extrair"], ["flavouring", "aromatizante"], ["colouring", "corante"], ["emulsifier", "emulsificante"], ["durable", "durável"], ["palatable", "saboroso, palatável"], ["framework", "estrutura conceitual"], ["attentively", "com atenção"], ["to prescribe", "prescrever"], ["chronic condition", "doença crônica"], ["uncritically", "sem crítica"]],
      task: {
        pt: `<p>Escreva de 150 a 200 palavras em inglês, em dois parágrafos.</p><ol><li>Explique, como num artigo para estrangeiros, a classificação NOVA e a regra de ouro do guia.</li><li>Discuta as vantagens de orientar as pessoas por grau de processamento, e não por nutrientes, e mencione ao menos uma crítica a essa abordagem.</li></ol>`,
        en: `<p>Write 150 to 200 words in English, in two paragraphs.</p><ol><li>Explain, as in an article for foreigners, the NOVA classification and the guide's golden rule.</li><li>Discuss the advantages of guiding people by degree of processing rather than by nutrients, and mention at least one criticism of this approach.</li></ol>` },
      ex: [
        [
          ["Nutrient-based advice is described as ___.", ["scientific but hard to apply", "easy but unscientific", "outdated and wrong"], "Científica, mas difícil de aplicar.", "Scientific but hard to apply."],
          ["NOVA was developed by ___.", ["researchers at the University of São Paulo", "a food company", "the WHO"], "Pesquisadores da USP.", "Researchers at the University of São Paulo."],
          ["Ultra-processed products are designed to be ___.", ["convenient, durable and highly palatable", "home-made", "unprocessed"], "Práticos, duráveis e muito saborosos.", "Convenient, durable and palatable."],
          ["Rather than prescribing quantities, the guide aims to ___.", ["strengthen people's autonomy", "ban certain foods", "count calories"], "Fortalecer a autonomia das pessoas.", "Strengthen people's autonomy."],
          ["Some scientists criticize NOVA because ___.", ["its categories can be imprecise", "it is too long", "it ignores processing"], "Suas categorias podem ser imprecisas.", "Its categories can be imprecise."]
        ],
        { lines: [
            "Advice has been framed [[1]] the language of nutrients.",
            "The approach is notoriously hard [[2]] apply.",
            "The guidelines draw [[3]] the NOVA classification.",
            "Processed foods are made by adding ingredients [[4]] natural foods.",
            "Ultra-processed products are made largely [[5]] substances extracted from foods.",
            "Prefer natural foods [[6]] ultra-processed foods.",
            "Not all scientists accept NOVA [[7]].",
            "Processing is only one dimension [[8]] food quality."
          ],
          answers: { 1: "in", 2: "to", 3: "on", 4: "to", 5: "from", 6: "to", 7: "uncritically", 8: "of" },
          why: {
            1: ["Framed in.", "Framed in."],
            2: ["Hard to + verbo.", "Hard to + verb."],
            3: ["Draw on.", "Draw on."],
            4: ["Add X to Y.", "Add X to Y."],
            5: ["Made from.", "Made from."],
            6: ["Prefer X to Y.", "Prefer X to Y."],
            7: ["Uncritically — sem crítica.", "Uncritically."],
            8: ["Dimension of.", "Dimension of."]
          } },
        { lines: [
            "The nutrient approach is [[1]] difficult to use.",
            "The guide focuses on the [[2]] of processing.",
            "Ultra-processed foods are highly [[3]].",
            "The guide recommends eating [[4]].",
            "It does not [[5]] exact quantities.",
            "Many studies link these foods to [[6]] conditions."
          ],
          hint: { 1: "NOTORIOUS", 2: "EXTEND", 3: "PALATE", 4: "ATTENTION", 5: "PRESCRIPTION", 6: "CHRONICLE" },
          answers: { 1: "notoriously", 2: "extent", 3: "palatable", 4: "attentively", 5: "prescribe", 6: "chronic" },
          why: {
            1: ["Advérbio — notoriously.", "Adverb — notoriously."],
            2: ["Substantivo — extent.", "Noun — extent."],
            3: ["Adjetivo — palatable.", "Adjective — palatable."],
            4: ["Advérbio — attentively.", "Adverb — attentively."],
            5: ["Verbo — prescribe.", "Verb — prescribe."],
            6: ["Adjetivo — chronic.", "Adjective — chronic."]
          } },
        { lines: [
            ["The guidelines are based on the NOVA classification.", "DRAW", "The guidelines [[1]] the NOVA classification."],
            ["Choose natural foods instead of ultra-processed ones.", "PREFER", "Always [[2]] to ultra-processed ones."],
            ["The guide does not tell people exact quantities.", "PRESCRIBING", "Rather [[3]], the guide strengthens autonomy."],
            ["Some scientists are critical of NOVA.", "UNCRITICALLY", "Not all scientists [[4]]."],
            ["Processing is only one aspect of food quality.", "DIMENSION", "Processing is only [[5]] food quality."]
          ],
          answers: {
            1: ["draw on"],
            2: ["prefer natural foods"],
            3: ["than prescribing quantities"],
            4: ["accept NOVA uncritically"],
            5: ["one dimension of"]
          },
          why: {
            1: ["Draw on.", "Draw on."],
            2: ["Prefer X to Y.", "Prefer X to Y."],
            3: ["Rather than + -ing.", "Rather than + -ing."],
            4: ["Accept X uncritically.", "Accept X uncritically."],
            5: ["One dimension of.", "One dimension of."]
          } }
      ]
    },
    C1: {
      text: `
<h2>Beyond nutrients: the Brazilian dietary guidelines</h2>
<p>Dietary guidance has long been dominated by what critics call "nutritionism": the reduction of food to its constituent nutrients and of healthy eating to the management of their quantities. Whatever its scientific merits, this paradigm sits awkwardly with how people actually shop, cook and eat, and it has proved poorly equipped to address the rapid displacement of traditional diets by industrially manufactured products. The second edition of the Dietary Guidelines for the Brazilian Population, issued by the Ministry of Health in 2014, is notable for departing from it almost entirely.</p>
<p>Its conceptual foundation is NOVA, a classification devised by Carlos Monteiro and colleagues at the University of São Paulo, which groups foods not by nutrient content but by the nature, extent and purpose of the processing they undergo. Four categories result: unprocessed or minimally processed foods; processed culinary ingredients such as oils, salt and sugar; processed foods, which combine the first two; and ultra-processed products — industrial formulations assembled largely from substances derived from foods and frequently containing cosmetic additives, engineered for convenience, long shelf life and intense palatability. The guidelines distil this framework into a single golden rule: always prefer natural or minimally processed foods and freshly prepared dishes and meals to ultra-processed foods.</p>
<p>No less distinctive is the guide's treatment of eating as a social and cultural practice. It counsels regular, attentive meals, eaten in suitable settings and preferably in company; it values culinary skills and traditional food cultures, such as the Brazilian combination of rice and beans; and it explicitly addresses barriers to healthy eating, including cost, time constraints and the persuasive power of marketing. Its stated purpose is not to prescribe but to expand people's autonomy in making informed choices.</p>
<p>The document's influence has been considerable. NOVA has since underpinned a large and growing international literature, much of it associating diets high in ultra-processed foods with adverse health outcomes, and the guidelines informed Brazilian policy on school meals and the national basic food basket. The framework is not beyond dispute: some researchers contend that NOVA's categories are insufficiently precise and that processing should complement rather than replace nutrient-based assessment. Yet even its critics acknowledge that the Brazilian guide reframed an international conversation, demonstrating that dietary advice can be at once evidence-based, culturally grounded and intelligible to the people it is meant to serve.</p>`,
      vocab: [["nutritionism", "nutricionismo"], ["constituent", "constituinte"], ["paradigm", "paradigma"], ["to sit awkwardly with", "combinar mal com"], ["poorly equipped", "mal preparado"], ["displacement", "substituição, deslocamento"], ["to depart from", "afastar-se de"], ["to devise", "conceber"], ["to undergo", "passar por"], ["cosmetic additive", "aditivo cosmético"], ["shelf life", "prazo de validade"], ["palatability", "palatabilidade"], ["to distil", "destilar, condensar"], ["to counsel", "aconselhar"], ["barrier", "barreira"], ["informed choice", "escolha informada"], ["to underpin", "fundamentar"], ["adverse", "adverso"], ["basic food basket", "cesta básica"], ["to contend", "sustentar, argumentar"], ["intelligible", "inteligível"]],
      task: {
        pt: `<p>Escreva um ensaio curto, de 250 a 300 palavras, em inglês. Pergunta: guias alimentares oficiais devem se basear em nutrientes, como a maioria faz, ou no grau de processamento e na forma de comer, como o guia brasileiro?</p><p>Apresente os dois lados, use exemplos do texto, considere ao menos um contra-argumento e conclua com uma posição clara. Use registro formal.</p>`,
        en: `<p>Write a short essay of 250 to 300 words in English. Question: should official dietary guidelines be based on nutrients, as most are, or on degree of processing and ways of eating, like the Brazilian guide?</p><p>Present both sides, use examples from the text, address at least one counterargument and end with a clear position. Use a formal register.</p>` },
      about: "on whether dietary guidelines should focus on nutrients or processing",
      ex: [
        [
          ["\"Nutritionism\" is described as ___.", ["reducing food to its nutrients", "promoting traditional diets", "a type of cooking"], "Reduzir o alimento a seus nutrientes.", "Reducing food to its nutrients."],
          ["The author says the nutrient paradigm ___.", ["fits poorly with how people actually eat", "is scientifically wrong", "was invented in Brazil"], "Combina mal com como as pessoas comem.", "Fits poorly with how people eat."],
          ["NOVA groups foods by ___.", ["the nature, extent and purpose of processing", "nutrient content", "price"], "Natureza, grau e propósito do processamento.", "Nature, extent and purpose of processing."],
          ["The guide's stated purpose is to ___.", ["expand people's autonomy", "prescribe exact diets", "ban ultra-processed foods"], "Ampliar a autonomia das pessoas.", "Expand people's autonomy."],
          ["Some critics argue that processing should ___.", ["complement nutrient-based assessment", "be ignored", "replace all science"], "Complementar a avaliação por nutrientes.", "Complement nutrient-based assessment."],
          ["The author concludes that the guide ___.", ["reframed an international conversation", "failed to influence anyone", "was purely cultural"], "Reformulou uma conversa internacional.", "Reframed an international conversation."]
        ],
        { lines: [
            "This paradigm sits awkwardly [[1]] how people eat.",
            "It has proved poorly equipped [[2]] address new diets.",
            "The guide is notable for departing [[3]] it almost entirely.",
            "Foods are grouped by the processing they [[4]].",
            "The guidelines distil this framework [[5]] a single golden rule.",
            "No [[6]] distinctive is its treatment of eating as a social practice.",
            "The framework is not beyond [[7]].",
            "Processing should complement rather [[8]] replace nutrient-based assessment."
          ],
          answers: { 1: "with", 2: "to", 3: "from", 4: "undergo", 5: "into", 6: "less", 7: "dispute", 8: "than" },
          why: {
            1: ["Sit awkwardly with.", "Sit awkwardly with."],
            2: ["Equipped to.", "Equipped to."],
            3: ["Depart from.", "Depart from."],
            4: ["Undergo processing.", "Undergo processing."],
            5: ["Distil into.", "Distil into."],
            6: ["No less — não menos.", "No less."],
            7: ["Beyond dispute — indiscutível.", "Beyond dispute."],
            8: ["Rather than.", "Rather than."]
          } },
        { lines: [
            "Food is reduced to its [[1]] nutrients.",
            "Traditional diets are being [[2]] by industrial products.",
            "Ultra-processed foods are engineered for intense [[3]].",
            "The guide [[4]] regular, attentive meals.",
            "NOVA has [[5]] a large body of research.",
            "The guide's advice is clear and [[6]]."
          ],
          hint: { 1: "CONSTITUTE", 2: "PLACE", 3: "PALATE", 4: "COUNSEL", 5: "PIN", 6: "INTELLIGENCE" },
          answers: { 1: "constituent", 2: "displaced", 3: "palatability", 4: "counsels", 5: "underpinned", 6: "intelligible" },
          why: {
            1: ["Adjetivo — constituent.", "Adjective — constituent."],
            2: ["Dis- + placed — displaced.", "Dis- + placed."],
            3: ["Substantivo — palatability.", "Noun — palatability."],
            4: ["Verbo, 3ª pessoa — counsels.", "Verb, third person — counsels."],
            5: ["Under- + pinned — underpinned.", "Under- + pinned."],
            6: ["Adjetivo — intelligible.", "Adjective — intelligible."]
          } },
        { lines: [
            ["The nutrient paradigm does not fit well with how people eat.", "AWKWARDLY", "The nutrient paradigm [[1]] how people eat."],
            ["The guide moves away from this paradigm almost entirely.", "DEPARTS", "The guide [[2]] almost entirely."],
            ["The guidelines reduce this framework to one golden rule.", "DISTIL", "The guidelines [[3]] a single golden rule."],
            ["Its treatment of eating as a social practice is equally distinctive.", "LESS", "[[4]] is its treatment of eating as a social practice."],
            ["Some people still dispute the framework.", "BEYOND", "The framework [[5]] dispute."]
          ],
          answers: {
            1: ["sits awkwardly with"],
            2: ["departs from this paradigm", "departs from it", "departs from the paradigm"],
            3: ["distil this framework into", "distil the framework into"],
            4: ["No less distinctive"],
            5: ["is not beyond"]
          },
          why: {
            1: ["Sit awkwardly with.", "Sit awkwardly with."],
            2: ["Depart from.", "Depart from."],
            3: ["Distil X into Y.", "Distil X into Y."],
            4: ["Inversão — No less + adjetivo.", "Inversion — No less + adjective."],
            5: ["Not beyond dispute.", "Not beyond dispute."]
          } }
      ]
    }
  }
};
